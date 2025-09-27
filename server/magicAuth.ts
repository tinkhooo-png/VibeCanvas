// Magic link authentication system
import { randomBytes } from 'crypto';
import type { Express, RequestHandler } from 'express';
import { storage } from './storage';
import { sendEmail, generateMagicLinkEmail } from './sendgrid';
import session from 'express-session';

// Generate a secure random token
function generateMagicToken(): string {
  return randomBytes(32).toString('hex');
}

// Session configuration
export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  
  return session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: sessionTtl,
    },
  });
}

// Magic link authentication setup
export async function setupMagicAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());

  // Request magic link endpoint
  app.post('/api/auth/request-magic-link', async (req, res) => {
    const { email, autoLogin } = req.body;
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    try {
      // Generate magic link token
      const token = generateMagicToken();
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes
      
      // Store token in database
      await storage.createMagicLinkToken({
        email: email.toLowerCase(),
        token,
        expiresAt,
        autoLogin: autoLogin ? 'true' : 'false',
      });

      // Generate magic link URL
      const protocol = req.secure ? 'https' : 'http';
      const magicLinkUrl = `${protocol}://${req.get('host')}/api/auth/magic-login?token=${token}`;
      
      // Generate and send email
      const emailContent = generateMagicLinkEmail(email, magicLinkUrl, autoLogin);
      
      const emailSent = await sendEmail({
        to: email,
        from: 'noreply@vibecanvas.com', // You'll need to verify this domain in SendGrid
        subject: emailContent.subject,
        html: emailContent.html,
        text: emailContent.text,
      });

      if (emailSent) {
        res.json({ 
          success: true, 
          message: '매직링크가 이메일로 전송되었습니다. 이메일을 확인해 주세요.' 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: '이메일 전송에 실패했습니다. 잠시 후 다시 시도해 주세요.' 
        });
      }
    } catch (error) {
      console.error('Magic link request error:', error);
      res.status(500).json({ 
        success: false, 
        message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' 
      });
    }
  });

  // Magic link login endpoint
  app.get('/api/auth/magic-login', async (req, res) => {
    const { token } = req.query;
    
    if (!token || typeof token !== 'string') {
      return res.redirect('/?error=invalid-token');
    }

    try {
      // Get token from database
      const magicToken = await storage.getMagicLinkToken(token);
      
      if (!magicToken) {
        return res.redirect('/?error=invalid-token');
      }

      // Check if token is already used
      if (magicToken.used) {
        return res.redirect('/?error=token-used');
      }

      // Check if token is expired
      if (new Date() > magicToken.expiresAt) {
        return res.redirect('/?error=token-expired');
      }

      // Mark token as used
      await storage.useMagicLinkToken(token);

      // Find or create user
      let user = await storage.getUserByEmail(magicToken.email);
      if (!user) {
        // Auto-create user account
        user = await storage.upsertUser({
          email: magicToken.email,
          autoLoginEnabled: magicToken.autoLogin,
          lastLoginAt: new Date(),
        });
      } else {
        // Update existing user
        user = await storage.upsertUser({
          ...user,
          autoLoginEnabled: magicToken.autoLogin,
          lastLoginAt: new Date(),
        });
      }

      // Create session
      req.session.userId = user.id;
      req.session.userEmail = user.email;
      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err);
          return res.redirect('/?error=session-error');
        }
        res.redirect('/');
      });

    } catch (error) {
      console.error('Magic login error:', error);
      res.redirect('/?error=server-error');
    }
  });

  // Quick login endpoint (for auto-login users)
  app.post('/api/auth/quick-login', async (req, res) => {
    const { email } = req.body;
    
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Valid email is required' });
    }

    try {
      // Find user with auto-login enabled
      const user = await storage.getUserByEmail(email.toLowerCase());
      
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: '등록되지 않은 이메일입니다. 매직링크를 요청해 주세요.' 
        });
      }

      if (user.autoLoginEnabled !== 'true') {
        return res.status(403).json({ 
          success: false, 
          message: '자동 로그인이 활성화되지 않았습니다. 매직링크를 요청해 주세요.' 
        });
      }

      // Update last login time
      await storage.upsertUser({
        ...user,
        lastLoginAt: new Date(),
      });

      // Create session
      req.session.userId = user.id;
      req.session.userEmail = user.email;
      
      res.json({ 
        success: true, 
        message: '로그인되었습니다.',
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          profileImageUrl: user.profileImageUrl,
        }
      });

    } catch (error) {
      console.error('Quick login error:', error);
      res.status(500).json({ 
        success: false, 
        message: '서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' 
      });
    }
  });

  // Logout endpoint
  app.post('/api/auth/logout', (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error('Logout error:', err);
        return res.status(500).json({ message: 'Logout failed' });
      }
      res.clearCookie('connect.sid');
      res.json({ success: true, message: '로그아웃되었습니다.' });
    });
  });
}

// Authentication middleware
export const isAuthenticated: RequestHandler = async (req, res, next) => {
  if (!req.session.userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      req.session.destroy(() => {});
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Attach user to request
    (req as any).user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Extend session types
declare module 'express-session' {
  interface SessionData {
    userId: string;
    userEmail: string;
  }
}
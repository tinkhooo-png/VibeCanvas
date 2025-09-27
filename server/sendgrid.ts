// SendGrid integration for magic link email sending
import { MailService } from '@sendgrid/mail';

if (!process.env.SENDGRID_API_KEY) {
  throw new Error("SENDGRID_API_KEY environment variable must be set");
}

const mailService = new MailService();
mailService.setApiKey(process.env.SENDGRID_API_KEY);

interface EmailParams {
  to: string;
  from: string;
  subject: string;
  text?: string;
  html?: string;
}

export async function sendEmail(params: EmailParams): Promise<boolean> {
  try {
    await mailService.send({
      to: params.to,
      from: params.from,
      subject: params.subject,
      text: params.text || '',
      html: params.html || '',
    });
    console.log(`Email sent successfully to ${params.to}`);
    return true;
  } catch (error) {
    console.error('SendGrid email error:', error);
    return false;
  }
}

export function generateMagicLinkEmail(
  email: string, 
  magicLinkUrl: string, 
  autoLogin: boolean
): { subject: string; html: string; text: string } {
  const subject = "바이브 캔버스 로그인 링크";
  
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { 
          font-family: 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif; 
          line-height: 1.6; 
          color: #333; 
          max-width: 600px; 
          margin: 0 auto; 
          padding: 20px; 
        }
        .header { 
          background: linear-gradient(135deg, #ff6b6b, #ffa726); 
          color: white; 
          padding: 30px; 
          text-align: center; 
          border-radius: 12px 12px 0 0; 
        }
        .content { 
          background: white; 
          padding: 30px; 
          border: 1px solid #e0e0e0; 
          border-radius: 0 0 12px 12px; 
        }
        .magic-link-btn { 
          display: inline-block; 
          background: linear-gradient(135deg, #ff6b6b, #ffa726); 
          color: white; 
          padding: 15px 30px; 
          text-decoration: none; 
          border-radius: 8px; 
          font-weight: bold; 
          margin: 20px 0; 
        }
        .auto-login-info { 
          background: #f8f9fa; 
          padding: 15px; 
          border-left: 4px solid #ff6b6b; 
          margin: 20px 0; 
        }
        .footer { 
          text-align: center; 
          color: #666; 
          font-size: 12px; 
          margin-top: 30px; 
        }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>🎨 VIBE CANVAS</h1>
        <p>바이브 캔버스에 오신 것을 환영합니다</p>
      </div>
      
      <div class="content">
        <h2>안녕하세요!</h2>
        <p>바이브 캔버스 로그인을 위한 매직링크를 요청하셨습니다.</p>
        
        <p>아래 버튼을 클릭하시면 자동으로 로그인됩니다:</p>
        
        <div style="text-align: center;">
          <a href="${magicLinkUrl}" class="magic-link-btn">
            🚀 바이브 캔버스 시작하기
          </a>
        </div>
        
        ${autoLogin ? `
        <div class="auto-login-info">
          <strong>✅ 자동 로그인이 활성화되었습니다</strong><br>
          다음번에는 이메일 주소만 입력하시면 바로 로그인할 수 있습니다.
        </div>
        ` : ''}
        
        <p><strong>📧 바이브 디자인 정보와 뉴스레터</strong><br>
        앞으로 새로운 디자인 트렌드와 바이브 캔버스의 업데이트 소식을 받아보실 수 있습니다.</p>
        
        <p style="color: #666; font-size: 14px;">
          * 이 링크는 30분 후에 만료됩니다.<br>
          * 본인이 요청하지 않았다면 이 이메일을 무시해 주세요.
        </p>
      </div>
      
      <div class="footer">
        <p>VIBE CANVAS | 당신만의 디자인 시스템을 만들어보세요</p>
      </div>
    </body>
    </html>
  `;
  
  const text = `
바이브 캔버스 로그인 링크

안녕하세요!
바이브 캔버스 로그인을 위한 매직링크를 요청하셨습니다.

로그인 링크: ${magicLinkUrl}

${autoLogin ? '✅ 자동 로그인이 활성화되었습니다. 다음번에는 이메일 주소만 입력하시면 바로 로그인할 수 있습니다.' : ''}

📧 바이브 디자인 정보와 뉴스레터
앞으로 새로운 디자인 트렌드와 바이브 캔버스의 업데이트 소식을 받아보실 수 있습니다.

* 이 링크는 30분 후에 만료됩니다.
* 본인이 요청하지 않았다면 이 이메일을 무시해 주세요.

VIBE CANVAS | 당신만의 디자인 시스템을 만들어보세요
  `;
  
  return { subject, html, text };
}
import { DesignSystem } from '@shared/schema';

interface GeneratedWebsite {
  files: Array<{
    path: string;
    content: string;
  }>;
}

export class WebsiteGenerator {
  static generateWebsite(designSystem: DesignSystem, projectDescription: string): GeneratedWebsite {
    const selections = designSystem.selections;
    
    // Extract design choices
    const websiteType = selections['1']?.value || 'portfolio';
    const colorTheme = selections['2']?.value || 'simple';
    const interactionStyle = selections['3']?.value || 'drawing';
    const menuStyle = selections['4']?.value || 'menu-bar';
    const layoutSystem = selections['5']?.value || 'grid';
    const effects = selections['6']?.value || 'minimal';
    const responsiveStrategy = selections['7']?.value || 'universal';

    // Generate HTML
    const htmlContent = this.generateHTML(projectDescription, {
      websiteType,
      colorTheme,
      interactionStyle,
      menuStyle,
      layoutSystem,
      effects,
      responsiveStrategy
    });

    // Generate CSS
    const cssContent = this.generateCSS({
      websiteType,
      colorTheme,
      interactionStyle,
      menuStyle,
      layoutSystem,
      effects,
      responsiveStrategy
    });

    // Generate JavaScript
    const jsContent = this.generateJS({
      websiteType,
      colorTheme,
      interactionStyle,
      menuStyle,
      layoutSystem,
      effects,
      responsiveStrategy
    });

    return {
      files: [
        {
          path: 'index.html',
          content: htmlContent
        },
        {
          path: 'style.css',
          content: cssContent
        },
        {
          path: 'script.js',
          content: jsContent
        },
        {
          path: 'README.md',
          content: this.generateReadme(projectDescription, designSystem)
        }
      ]
    };
  }

  private static generateHTML(projectDescription: string, choices: any): string {
    const { websiteType, menuStyle, layoutSystem } = choices;
    
    const getMenuHTML = () => {
      switch (menuStyle) {
        case 'menu-bar':
          return `
            <nav class="navbar">
              <div class="nav-brand">나의 웹사이트</div>
              <ul class="nav-menu">
                <li><a href="#home">홈</a></li>
                <li><a href="#about">소개</a></li>
                <li><a href="#services">서비스</a></li>
                <li><a href="#contact">연락처</a></li>
              </ul>
            </nav>`;
        case 'hamburger-menu':
          return `
            <nav class="navbar">
              <div class="nav-brand">나의 웹사이트</div>
              <button class="hamburger" onclick="toggleMenu()">
                <span></span>
                <span></span>
                <span></span>
              </button>
              <ul class="nav-menu" id="navMenu">
                <li><a href="#home">홈</a></li>
                <li><a href="#about">소개</a></li>
                <li><a href="#services">서비스</a></li>
                <li><a href="#contact">연락처</a></li>
              </ul>
            </nav>`;
        default:
          return `
            <nav class="navbar">
              <div class="nav-brand">나의 웹사이트</div>
            </nav>`;
      }
    };

    const getMainContent = () => {
      if (websiteType === 'store') {
        return `
          <section id="home" class="hero">
            <div class="container">
              <h1>온라인 스토어</h1>
              <p>${projectDescription}</p>
              <button class="cta-button">쇼핑하기</button>
            </div>
          </section>
          
          <section id="products" class="products">
            <div class="container">
              <h2>인기 상품</h2>
              <div class="product-grid">
                <div class="product-card">
                  <div class="product-image"></div>
                  <h3>상품 1</h3>
                  <p class="price">₩50,000</p>
                  <button class="add-to-cart">장바구니 추가</button>
                </div>
                <div class="product-card">
                  <div class="product-image"></div>
                  <h3>상품 2</h3>
                  <p class="price">₩75,000</p>
                  <button class="add-to-cart">장바구니 추가</button>
                </div>
                <div class="product-card">
                  <div class="product-image"></div>
                  <h3>상품 3</h3>
                  <p class="price">₩30,000</p>
                  <button class="add-to-cart">장바구니 추가</button>
                </div>
              </div>
            </div>
          </section>`;
      } else if (websiteType === 'portfolio') {
        return `
          <section id="home" class="hero">
            <div class="container">
              <h1>포트폴리오</h1>
              <p>${projectDescription}</p>
              <button class="cta-button">작품 보기</button>
            </div>
          </section>
          
          <section id="portfolio" class="portfolio">
            <div class="container">
              <h2>주요 작품</h2>
              <div class="portfolio-grid">
                <div class="portfolio-item">
                  <div class="portfolio-image"></div>
                  <h3>프로젝트 1</h3>
                  <p>프로젝트 설명</p>
                </div>
                <div class="portfolio-item">
                  <div class="portfolio-image"></div>
                  <h3>프로젝트 2</h3>
                  <p>프로젝트 설명</p>
                </div>
                <div class="portfolio-item">
                  <div class="portfolio-image"></div>
                  <h3>프로젝트 3</h3>
                  <p>프로젝트 설명</p>
                </div>
              </div>
            </div>
          </section>`;
      } else {
        return `
          <section id="home" class="hero">
            <div class="container">
              <h1>나의 웹사이트</h1>
              <p>${projectDescription}</p>
              <button class="cta-button">더 알아보기</button>
            </div>
          </section>
          
          <section id="about" class="about">
            <div class="container">
              <h2>소개</h2>
              <p>여기에 소개 내용을 작성하세요.</p>
            </div>
          </section>`;
      }
    };

    return `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>나의 웹사이트</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    ${getMenuHTML()}
    
    <main>
        ${getMainContent()}
    </main>
    
    <footer>
        <div class="container">
            <p>&copy; 2024 나의 웹사이트. 모든 권리 보유.</p>
        </div>
    </footer>
    
    <script src="script.js"></script>
</body>
</html>`;
  }

  private static generateCSS(choices: any): string {
    const { colorTheme, effects, responsiveStrategy, layoutSystem } = choices;
    
    const getColorVariables = () => {
      switch (colorTheme) {
        case 'colorful':
          return `
            --primary-color: #ff6b6b;
            --secondary-color: #4ecdc4;
            --accent-color: #45b7d1;
            --background-color: #f8f9fa;
            --text-color: #2c3e50;`;
        case 'retro':
          return `
            --primary-color: #ff9f43;
            --secondary-color: #10ac84;
            --accent-color: #ee5a24;
            --background-color: #2f3640;
            --text-color: #f1f2f6;`;
        case 'futuristic':
          return `
            --primary-color: #00d2d3;
            --secondary-color: #ff9ff3;
            --accent-color: #54a0ff;
            --background-color: #0c0c0c;
            --text-color: #ffffff;`;
        default:
          return `
            --primary-color: #3498db;
            --secondary-color: #2ecc71;
            --accent-color: #e74c3c;
            --background-color: #ffffff;
            --text-color: #2c3e50;`;
      }
    };

    const getEffectsCSS = () => {
      if (effects === 'parallax') {
        return `
          .parallax-section {
            background-attachment: fixed;
            background-position: center;
            background-repeat: no-repeat;
            background-size: cover;
          }`;
      } else if (effects === 'smooth-transition') {
        return `
          * {
            transition: all 0.3s ease;
          }
          
          .page-transition {
            transform: translateX(0);
            transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          }`;
      } else {
        return `
          .subtle-hover:hover {
            transform: translateY(-2px);
            transition: transform 0.2s ease;
          }`;
      }
    };

    const getLayoutCSS = () => {
      if (layoutSystem === 'grid') {
        return `
          .grid-layout {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 2rem;
          }`;
      } else if (layoutSystem === 'card') {
        return `
          .card-layout {
            display: flex;
            flex-wrap: wrap;
            gap: 1.5rem;
          }
          
          .card {
            background: white;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            padding: 1.5rem;
            flex: 1 1 300px;
          }`;
      } else {
        return `
          .center-layout {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
          }`;
      }
    };

    return `
:root {
    ${getColorVariables()}
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background-color: var(--background-color);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1rem;
}

/* Navigation */
.navbar {
    background: var(--primary-color);
    padding: 1rem 0;
    position: sticky;
    top: 0;
    z-index: 1000;
}

.navbar .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.nav-brand {
    color: white;
    font-size: 1.5rem;
    font-weight: bold;
}

.nav-menu {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav-menu a {
    color: white;
    text-decoration: none;
    transition: opacity 0.3s ease;
}

.nav-menu a:hover {
    opacity: 0.8;
}

/* Hamburger Menu */
.hamburger {
    display: none;
    flex-direction: column;
    background: none;
    border: none;
    cursor: pointer;
}

.hamburger span {
    width: 25px;
    height: 3px;
    background: white;
    margin: 3px 0;
    transition: 0.3s;
}

/* Hero Section */
.hero {
    background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
    color: white;
    padding: 4rem 0;
    text-align: center;
}

.hero h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.hero p {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
}

.cta-button {
    background: var(--accent-color);
    color: white;
    padding: 1rem 2rem;
    border: none;
    border-radius: 5px;
    font-size: 1.1rem;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.cta-button:hover {
    transform: translateY(-2px);
}

/* Content Sections */
section {
    padding: 4rem 0;
}

h2 {
    font-size: 2.5rem;
    margin-bottom: 2rem;
    text-align: center;
}

/* Grid Layouts */
.product-grid,
.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    margin-top: 2rem;
}

.product-card,
.portfolio-item {
    background: white;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 1.5rem;
    text-align: center;
    transition: transform 0.3s ease;
}

.product-card:hover,
.portfolio-item:hover {
    transform: translateY(-5px);
}

.product-image,
.portfolio-image {
    width: 100%;
    height: 200px;
    background: var(--secondary-color);
    border-radius: 8px;
    margin-bottom: 1rem;
}

.price {
    font-size: 1.5rem;
    font-weight: bold;
    color: var(--primary-color);
    margin: 0.5rem 0;
}

.add-to-cart {
    background: var(--primary-color);
    color: white;
    padding: 0.5rem 1rem;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background 0.3s ease;
}

.add-to-cart:hover {
    background: var(--accent-color);
}

/* Footer */
footer {
    background: var(--primary-color);
    color: white;
    padding: 2rem 0;
    text-align: center;
}

${getLayoutCSS()}
${getEffectsCSS()}

/* Responsive Design */
@media (max-width: 768px) {
    .hamburger {
        display: flex;
    }
    
    .nav-menu {
        display: none;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: var(--primary-color);
        flex-direction: column;
        padding: 1rem;
    }
    
    .nav-menu.active {
        display: flex;
    }
    
    .hero h1 {
        font-size: 2rem;
    }
    
    .hero p {
        font-size: 1rem;
    }
    
    .container {
        padding: 0 0.5rem;
    }
}

@media (max-width: 480px) {
    .hero {
        padding: 2rem 0;
    }
    
    .hero h1 {
        font-size: 1.5rem;
    }
    
    section {
        padding: 2rem 0;
    }
    
    h2 {
        font-size: 1.8rem;
    }
}`;
  }

  private static generateJS(choices: any): string {
    const { effects, menuStyle } = choices;
    
    const getMenuJS = () => {
      if (menuStyle === 'hamburger-menu') {
        return `
function toggleMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Close menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        const navMenu = document.getElementById('navMenu');
        navMenu.classList.remove('active');
    });
});`;
      }
      return '';
    };

    const getEffectsJS = () => {
      if (effects === 'parallax') {
        return `
// Parallax scrolling effect
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax-section');
    
    parallaxElements.forEach(element => {
        const speed = 0.5;
        element.style.transform = \`translateY(\${scrolled * speed}px)\`;
    });
});`;
      } else if (effects === 'interaction-button') {
        return `
// Interactive button effects
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
    
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.95)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = 'scale(1.05)';
    });
});`;
      } else if (effects === 'smooth-transition') {
        return `
// Smooth page transitions
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});`;
      }
      return '';
    };

    return `
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add loading animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

${getMenuJS()}
${getEffectsJS()}

// Add to cart functionality for store type
document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.parentElement.querySelector('h3').textContent;
        alert(\`\${productName}이(가) 장바구니에 추가되었습니다!\`);
        
        // Add visual feedback
        this.textContent = '추가됨!';
        this.style.background = '#27ae60';
        setTimeout(() => {
            this.textContent = '장바구니 추가';
            this.style.background = '';
        }, 2000);
    });
});

// Contact form handling (if exists)
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('메시지가 전송되었습니다! 빠른 시일 내에 답변드리겠습니다.');
        this.reset();
    });
}`;
  }

  private static generateReadme(projectDescription: string, designSystem: DesignSystem): string {
    return `# 나의 웹사이트

${projectDescription}

## 프로젝트 설명

이 웹사이트는 바이브 캔버스(Vibe Canvas)를 통해 생성된 맞춤형 웹사이트입니다.

## 디자인 선택사항

- **웹사이트 유형**: ${designSystem.selections['1']?.title || '포트폴리오'}
- **색상 테마**: ${designSystem.selections['2']?.title || '단순한'}
- **인터랙션 스타일**: ${designSystem.selections['3']?.title || '스케치'}
- **메뉴 스타일**: ${designSystem.selections['4']?.title || '메뉴바'}
- **레이아웃 시스템**: ${designSystem.selections['5']?.title || '격자형'}
- **효과**: ${designSystem.selections['6']?.title || '미니멀'}
- **반응형 전략**: ${designSystem.selections['7']?.title || '모바일 웹 범용형'}

## 사용 방법

1. \`index.html\` 파일을 웹 브라우저에서 열어 웹사이트를 확인할 수 있습니다.
2. GitHub Pages를 통해 온라인으로 배포됩니다.
3. 필요에 따라 HTML, CSS, JavaScript 파일을 수정하여 커스터마이징할 수 있습니다.

## 파일 구조

- \`index.html\` - 메인 HTML 파일
- \`style.css\` - 스타일시트
- \`script.js\` - JavaScript 기능
- \`README.md\` - 프로젝트 설명서

## 기술 스택

- HTML5
- CSS3
- JavaScript (ES6+)
- 반응형 웹 디자인

---

*이 웹사이트는 [바이브 캔버스](https://vibecanvas.com)로 생성되었습니다.*`;
  }
}
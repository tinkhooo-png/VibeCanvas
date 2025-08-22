export interface DesignOption {
  id: string;
  title: string;
  description: string;
  recommendation: string;
  motionType: string;
}

export interface DesignCategory {
  id: string;
  title: string;
  description: string;
  options: DesignOption[];
}

export const designCategories: DesignCategory[] = [
  {
    id: "1",
    title: "핵심 아이덴티티 (Core Identity & Vibe)",
    description: "당신의 브랜드가 전달하고 싶은 핵심 감성을 선택하세요",
    options: [
      {
        id: "minimalist-zen",
        title: "미니멀리스트 젠",
        description: "불필요한 장식을 모두 걷어낸 평온하고 정적인 무드",
        recommendation: "포트폴리오, 작가 개인 홈페이지, 명상 앱",
        motionType: "zen-circle"
      },
      {
        id: "techno-futurism",
        title: "테크노 퓨처리즘",
        description: "네온, 글리치 효과 등 미래지향적이고 사이버네틱한 감성",
        recommendation: "IT 기술 블로그, 스타트업 소개, 게임 커뮤니티",
        motionType: "tech-grid"
      },
      {
        id: "natural-organic",
        title: "내추럴 오가닉",
        description: "흙, 나무, 식물 등 자연의 색감과 질감을 살린 편안한 느낌",
        recommendation: "친환경 제품 쇼핑몰, 요가 스튜디오, 비건 레스토랑",
        motionType: "growing-plant"
      },
      {
        id: "luxury-elegance",
        title: "럭셔리 엘레강스",
        description: "깊은 색감, 세리프 폰트, 넓은 여백을 활용한 우아하고 고급스러운 분위기",
        recommendation: "명품 브랜드, 파인 다이닝, 고급 부동산",
        motionType: "luxury-text"
      },
      {
        id: "playful-vivid",
        title: "플레이풀 & 비비드",
        description: "밝고 채도 높은 색상과 귀여운 그래픽으로 즐겁고 활기찬 느낌",
        recommendation: "키즈 플랫폼, 이벤트/축제, 캐릭터 상품몰",
        motionType: "bouncing-shapes"
      },
      {
        id: "corporate-professional",
        title: "코퍼레이트 & 프로페셔널",
        description: "정돈된 레이아웃과 신뢰감 있는 색상으로 전문적이고 안정적인 인상",
        recommendation: "기업 홈페이지, 금융/법률 서비스, B2B 솔루션",
        motionType: "building-blocks"
      }
    ]
  },
  {
    id: "2",
    title: "레이아웃 시스템 (Layout System)",
    description: "콘텐츠를 어떻게 배치하고 구성할지 결정하세요",
    options: [
      {
        id: "dashboard-layout",
        title: "대시보드 레이아웃",
        description: "사이드바와 메인 콘텐츠 영역으로 구성된 정보 중심의 구조",
        recommendation: "관리자 페이지, 데이터 시각화, SaaS 서비스",
        motionType: "dashboard-animation"
      },
      {
        id: "magazine-layout",
        title: "매거진 레이아웃",
        description: "다양한 크기의 이미지와 텍스트 블록이 조화된 다이나믹한 그리드",
        recommendation: "뉴스 사이트, 콘텐츠가 많은 블로그, 웹 매거진",
        motionType: "magazine-grid"
      },
      {
        id: "single-column",
        title: "싱글 컬럼 스토리텔링",
        description: "사용자의 시선을 중앙에 집중시켜 순차적인 정보 전달에 유리한 구조",
        recommendation: "랜딩 페이지, 캠페인 사이트, 긴 글을 다루는 페이지",
        motionType: "scrolling-text"
      },
      {
        id: "modular-grid",
        title: "모듈형 그리드",
        description: "반복되는 카드 형태의 콘텐츠를 바둑판처럼 깔끔하게 정리하는 구조",
        recommendation: "이커머스 상품 목록, 커뮤니티 게시판, 레시피 앱",
        motionType: "grid-formation"
      },
      {
        id: "split-screen",
        title: "스플릿 스크린",
        description: "화면을 둘로 분할하여 두 개의 독립적인 콘텐츠를 동시에 보여주는 구조",
        recommendation: "두 가지 선택지 제시, 비교 사이트",
        motionType: "split-animation"
      },
      {
        id: "fullscreen-hero",
        title: "풀스크린 히어로",
        description: "첫 화면을 이미지나 영상으로 가득 채워 강렬한 첫인상을 주는 구조",
        recommendation: "호텔/리조트, 영화 프로모션, 브랜드 쇼케이스",
        motionType: "hero-expand"
      }
    ]
  },
  {
    id: "3",
    title: "내비게이션 스타일 (Navigation Style)",
    description: "사용자가 웹사이트를 탐색하는 방식을 정의하세요",
    options: [
      {
        id: "top-bar",
        title: "클래식 탑 바",
        description: "화면 상단에 위치한 가장 표준적이고 익숙한 메뉴 바",
        recommendation: "기업 홈페이지, 블로그 등 대부분의 웹사이트",
        motionType: "top-nav"
      },
      {
        id: "hamburger-menu",
        title: "히든 메뉴 (햄버거 메뉴)",
        description: "아이콘을 클릭해야 메뉴가 나타나는 방식으로 화면을 넓게 사용",
        recommendation: "모바일 중심 웹, 미니멀리즘 디자인, 포트폴리오",
        motionType: "hamburger-slide"
      },
      {
        id: "mega-menu",
        title: "메가 메뉴",
        description: "메뉴 항목에 마우스를 올리면 방대한 하위 카테고리가 펼쳐지는 방식",
        recommendation: "대형 쇼핑몰, 뉴스 포털 등 콘텐츠가 매우 많은 사이트",
        motionType: "mega-dropdown"
      },
      {
        id: "vertical-sidebar",
        title: "수직 사이드바",
        description: "화면 좌측 또는 우측에 세로로 고정된 메뉴",
        recommendation: "웹 애플리케이션, 관리자 대시보드, 문서 사이트",
        motionType: "sidebar-fixed"
      },
      {
        id: "tab-bar",
        title: "탭 바",
        description: "화면 하단에 고정되어 앱처럼 느껴지는 메뉴 바",
        recommendation: "모바일 웹앱, 커뮤니티, 콘텐츠 소비 서비스",
        motionType: "bottom-tabs"
      },
      {
        id: "dot-navigation",
        title: "닷 내비게이션",
        description: "화면 측면에 점(Dot)으로 섹션을 표시하는 단일 페이지용 메뉴",
        recommendation: "인터랙티브 웹, 포트폴리오, 스크롤 기반 스토리텔링",
        motionType: "dot-scroll"
      }
    ]
  },
  {
    id: "4",
    title: "컬러 시스템 (Color System)",
    description: "브랜드의 시각적 아이덴티티를 결정하는 색상 조합을 선택하세요",
    options: [
      {
        id: "monochrome",
        title: "모노크롬",
        description: "단일 색상의 명도와 채도를 조절하여 차분하고 세련된 느낌",
        recommendation: "건축 사무소, 흑백 사진 갤러리, 미니멀 브랜드",
        motionType: "color-variations"
      },
      {
        id: "analogous",
        title: "아날로그",
        description: "색상환에서 인접한 3가지 색상을 사용하여 조화롭고 안정적인 인상",
        recommendation: "웰니스, 교육, 라이프스타일 서비스",
        motionType: "color-wheel"
      },
      {
        id: "complementary",
        title: "보색 대비",
        description: "색상환에서 마주보는 두 색상을 사용하여 강렬하고 역동적인 느낌",
        recommendation: "이벤트, 스포츠, 엔터테인먼트 플랫폼",
        motionType: "split-colors"
      },
      {
        id: "pastel",
        title: "파스텔 톤",
        description: "부드럽고 채도가 낮은 색상들로 구성되어 편안하고 친근한 분위기",
        recommendation: "유아용품, 디저트 카페, 핸드메이드 소품샵",
        motionType: "soft-gradient"
      },
      {
        id: "earth-tones",
        title: "얼스 톤",
        description: "브라운, 베이지 등 흙과 자연에서 온 색상으로 편안하고 안정적",
        recommendation: "가구, 아웃도어, 유기농 제품 브랜드",
        motionType: "earthy-texture"
      },
      {
        id: "high-contrast",
        title: "하이 컨트라스트",
        description: "주로 흑백 대비를 통해 명확하고 가독성 높은 디자인",
        recommendation: "정부/공공기관, 문서 중심 사이트, 개발자 도구",
        motionType: "contrast-text"
      }
    ]
  },
  {
    id: "5",
    title: "타이포그래피 시스템 (Typography System)",
    description: "텍스트로 전달하는 브랜드의 톤앤매너를 설정하세요",
    options: [
      {
        id: "classic-serif",
        title: "클래식 세리프",
        description: "명조 계열의 폰트로 신뢰감 있고 전통적인 느낌",
        recommendation: "출판사, 법률 사무소, 연구 기관",
        motionType: "typewriter"
      },
      {
        id: "modern-sans",
        title: "모던 산세리프",
        description: "고딕 계열의 폰트로 명료하고 현대적인 느낌",
        recommendation: "테크 기업, 스타트업, 정보 제공 웹사이트",
        motionType: "clean-text"
      },
      {
        id: "monospace",
        title: "고정폭 폰트",
        description: "모든 글자의 폭이 동일하여 기술적이고 레트로한 느낌",
        recommendation: "개발자 블로그, 코딩 포트폴리오, 터미널 컨셉 사이트",
        motionType: "terminal-typing"
      },
      {
        id: "bold-display",
        title: "무게감 있는 디스플레이",
        description: "제목에 아주 굵은 폰트를 사용하여 시선을 사로잡는 스타일",
        recommendation: "페스티벌, 브랜드 캠페인, 포스터 스타일의 웹",
        motionType: "bold-expand"
      },
      {
        id: "geometric-sans",
        title: "기하학적 산세리프",
        description: "원, 삼각형 등 도형을 기반으로 한 깔끔하고 정돈된 폰트",
        recommendation: "건축, 디자인, 기술 분야의 미니멀한 웹사이트",
        motionType: "geometric-formation"
      },
      {
        id: "humanist-sans",
        title: "휴머니스트 산세리프",
        description: "손글씨의 자연스러운 획을 닮아 친근하고 가독성이 높은 폰트",
        recommendation: "교육, 비영리 단체, 긴 글을 읽어야 하는 블로그",
        motionType: "handwritten"
      }
    ]
  },
  {
    id: "6",
    title: "공간 설계 (Spatial Design)",
    description: "요소들 간의 간격과 여백을 통한 시각적 위계를 설정하세요",
    options: [
      {
        id: "compact",
        title: "컴팩트",
        description: "조밀하고 촘촘한 간격으로 한 화면에 많은 정보를 보여줌",
        recommendation: "데이터가 많은 대시보드, 뉴스 포털, 관리자 툴",
        motionType: "dense-grid"
      },
      {
        id: "airy",
        title: "에어리",
        description: "넓고 시원한 여백을 활용하여 개방적이고 편안한 느낌",
        recommendation: "미니멀 포트폴리오, 감성적인 블로그, 명상 앱",
        motionType: "spacious-layout"
      },
      {
        id: "luxury-wide",
        title: "럭셔리 와이드",
        description: "극도로 넓은 여백을 통해 콘텐츠에 대한 집중도를 높이는 고급스러운 설계",
        recommendation: "하이엔드 브랜드, 갤러리, 프리미엄 서비스",
        motionType: "minimal-focus"
      },
      {
        id: "overlap-layered",
        title: "오버랩 레이어드",
        description: "이미지와 텍스트 등의 요소들을 겹쳐 깊이감과 입체감을 표현",
        recommendation: "디자인 에이전시, 아티스트 포트폴리오, 잡지 스타일 웹",
        motionType: "layered-depth"
      },
      {
        id: "centered-box",
        title: "정돈된 박스형",
        description: "모든 콘텐츠가 중앙의 일정한 너비 안에 갇혀 안정감을 주는 구조",
        recommendation: "블로그, 뉴스 사이트, 콘텐츠 중심의 웹",
        motionType: "container-scroll"
      },
      {
        id: "full-width",
        title: "꽉 찬 화면 너비",
        description: "이미지, 배경색 등이 화면 양 끝까지 확장되어 몰입감을 높이는 구조",
        recommendation: "사진 포트폴리오, 여행, 자동차 브랜드 사이트",
        motionType: "edge-to-edge"
      }
    ]
  },
  {
    id: "7",
    title: "컴포넌트 스타일 (Component Style)",
    description: "버튼, 카드 등 UI 요소들의 시각적 표현 방식을 결정하세요",
    options: [
      {
        id: "flat-design",
        title: "플랫 2.0",
        description: "그림자나 그라데이션이 없는 순수한 색면으로 구성된 깔끔한 스타일",
        recommendation: "대부분의 모던 웹, 모바일 앱 UI",
        motionType: "flat-click"
      },
      {
        id: "material-design",
        title: "머티리얼 디자인",
        description: "현실 세계의 그림자와 깊이를 디지털에 적용한 직관적인 구글 스타일",
        recommendation: "안드로이드 앱, 구글 서비스와 연동되는 웹",
        motionType: "material-ripple"
      },
      {
        id: "glassmorphism",
        title: "글래스모피즘",
        description: "반투명한 유리 질감을 통해 깊이감과 미래적인 느낌을 표현",
        recommendation: "금융 앱, OS UI, 데이터 시각화 대시보드",
        motionType: "glass-blur"
      },
      {
        id: "neumorphism",
        title: "뉴모피즘",
        description: "배경과 같은 색의 양각/음각 효과로 부드럽고 미니멀한 입체감",
        recommendation: "계산기, 오디오 플레이어 등 미니멀한 기능성 앱",
        motionType: "soft-press"
      },
      {
        id: "claymorphism",
        title: "클레이모피즘",
        description: "찰흙처럼 부풀어 오른 둥근 3D 형태로 친근하고 귀여운 인상",
        recommendation: "어린이 대상 서비스, 캐릭터 IP 사이트, 메타버스",
        motionType: "clay-inflate"
      },
      {
        id: "brutalism",
        title: "볼드 브루탈리즘",
        description: "의도적으로 거칠고 투박하게 디자인하여 강렬한 개성을 표현",
        recommendation: "실험적인 아트 프로젝트, 인디 매거진, 펑크 문화",
        motionType: "rough-click"
      }
    ]
  },
  {
    id: "8",
    title: "인터랙션 & 애니메이션 (Interaction & Animation)",
    description: "사용자와의 상호작용을 통한 경험의 깊이를 설정하세요",
    options: [
      {
        id: "minimal-static",
        title: "정적 & 미세 효과",
        description: "기본적으로 움직임이 없되, 마우스 호버 등 최소한의 피드백만 제공",
        recommendation: "정보 중심의 아카이브, 블로그, 학술 사이트",
        motionType: "subtle-hover"
      },
      {
        id: "scroll-based",
        title: "스크롤 기반 동적 효과",
        description: "사용자의 스크롤에 반응하여 콘텐츠가 나타나거나 움직이는 경험",
        recommendation: "브랜드 스토리텔링, 제품 소개, 인터랙티브 웹페이지",
        motionType: "scroll-reveal"
      },
      {
        id: "physics-based",
        title: "물리 기반 반응 효과",
        description: "사용자의 클릭이나 드래그에 탄성, 관성 등 실제 물리처럼 반응",
        recommendation: "모바일 앱, 게임화 요소가 포함된 웹, 기능성 툴",
        motionType: "elastic-bounce"
      },
      {
        id: "state-transitions",
        title: "상태 & 페이지 전환 효과",
        description: "페이지가 바뀌거나 컴포넌트 상태가 변할 때 부드럽게 전환되는 경험",
        recommendation: "포트폴리오, 웹 애플리케이션, SPA(단일 페이지 앱)",
        motionType: "smooth-transition"
      },
      {
        id: "micro-interactions",
        title: "마이크로 인터랙션",
        description: "작은 디테일들에 세심한 애니메이션을 적용하여 사용성을 높임",
        recommendation: "프리미엄 앱, 브랜드 사이트, 사용자 경험이 중요한 서비스",
        motionType: "detailed-feedback"
      },
      {
        id: "immersive-3d",
        title: "몰입형 3D 인터랙션",
        description: "3차원 공간에서의 직관적인 조작과 탐험이 가능한 경험",
        recommendation: "제품 쇼케이스, 부동산, 교육용 시뮬레이션",
        motionType: "3d-exploration"
      }
    ]
  },
  {
    id: "9",
    title: "성능 최적화 (Performance Optimization)",
    description: "웹사이트의 로딩 속도와 사용자 경험 최적화 전략을 선택하세요",
    options: [
      {
        id: "speed-first",
        title: "속도 우선",
        description: "최소한의 리소스와 초고속 로딩에 집중한 최적화",
        recommendation: "뉴스 사이트, 이커머스, 정보 검색 서비스",
        motionType: "lightning-fast"
      },
      {
        id: "progressive-loading",
        title: "점진적 로딩",
        description: "핵심 콘텐츠부터 우선 로딩하고 점진적으로 기능을 추가",
        recommendation: "콘텐츠가 많은 미디어 사이트, 소셜 플랫폼",
        motionType: "progressive-reveal"
      },
      {
        id: "image-optimized",
        title: "이미지 최적화 중심",
        description: "이미지 압축, 지연 로딩 등 비주얼 콘텐츠 최적화에 특화",
        recommendation: "포토 갤러리, 패션/뷰티 쇼핑몰, 여행 사이트",
        motionType: "image-cascade"
      },
      {
        id: "mobile-first",
        title: "모바일 퍼스트",
        description: "모바일 환경에서의 성능과 사용성을 최우선으로 고려",
        recommendation: "모바일 앱, 소셜 서비스, 라이프스타일 플랫폼",
        motionType: "mobile-optimize"
      },
      {
        id: "cache-heavy",
        title: "캐시 중심",
        description: "적극적인 캐싱 전략으로 재방문 시 극도로 빠른 로딩",
        recommendation: "자주 방문하는 도구 사이트, 업무용 웹앱",
        motionType: "instant-load"
      },
      {
        id: "balanced",
        title: "균형 최적화",
        description: "성능과 기능성의 적절한 균형을 맞춘 표준적인 최적화",
        recommendation: "대부분의 비즈니스 웹사이트, 포트폴리오",
        motionType: "balanced-flow"
      }
    ]
  },
  {
    id: "10",
    title: "반응형 전략 (Responsive Strategy)",
    description: "다양한 디바이스에서의 사용자 경험 전략을 설정하세요",
    options: [
      {
        id: "desktop-first",
        title: "데스크톱 퍼스트",
        description: "데스크톱 환경을 기준으로 설계하고 모바일로 축소 적용",
        recommendation: "B2B 도구, 업무용 대시보드, 데이터 중심 사이트",
        motionType: "scale-down"
      },
      {
        id: "mobile-first-responsive",
        title: "모바일 퍼스트",
        description: "모바일 환경을 기준으로 설계하고 점진적으로 확장",
        recommendation: "소셜 미디어, 개인 블로그, 라이프스타일 앱",
        motionType: "scale-up"
      },
      {
        id: "adaptive-breakpoints",
        title: "적응형 중단점",
        description: "특정 디바이스별로 완전히 다른 레이아웃과 기능 제공",
        recommendation: "복잡한 이커머스, 미디어 플랫폼, 다기능 서비스",
        motionType: "device-morph"
      },
      {
        id: "fluid-flexible",
        title: "유동형 플렉서블",
        description: "모든 화면 크기에서 연속적으로 부드럽게 변화하는 디자인",
        recommendation: "아트 갤러리, 창작 플랫폼, 시각적 포트폴리오",
        motionType: "fluid-stretch"
      },
      {
        id: "touch-optimized",
        title: "터치 최적화",
        description: "터치 인터페이스에 특화된 크기와 간격으로 설계",
        recommendation: "태블릿 앱, 키오스크, 터치스크린 인터페이스",
        motionType: "touch-friendly"
      },
      {
        id: "cross-platform",
        title: "크로스 플랫폼 통합",
        description: "웹, 모바일 앱, 데스크톱 앱 간 일관된 경험 제공",
        recommendation: "브랜드 통합 플랫폼, 멀티 채널 서비스",
        motionType: "unified-experience"
      }
    ]
  }
];

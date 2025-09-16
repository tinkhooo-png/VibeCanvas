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
    title: "핵심기능",
    description: "이 웹사이트의 가장 중요한 목적, 정체성은 무엇인가요?",
    options: [
      {
        id: "portfolio",
        title: "포트폴리오",
        description: "내 작업물과 정보를 보여주는 온라인 갤러리",
        recommendation: "개인 작가, 디자이너, 프리랜서의 작업물 전시",
        motionType: "zen-circle"
      },
      {
        id: "store",
        title: "스토어",
        description: "고객이 상품을 직접 구매할 수 있는 24시간 온라인 상점",
        recommendation: "이커머스, 온라인 쇼핑몰, 브랜드 직판매",
        motionType: "bouncing-shapes"
      },
      {
        id: "community",
        title: "커뮤니티",
        description: "공통의 관심사를 가진 사람들이 모여 소통하는 공간",
        recommendation: "포럼, 소셜 플랫폼, 사용자 커뮤니티",
        motionType: "tech-grid"
      },
      {
        id: "media",
        title: "미디어",
        description: "다양한 콘텐츠를 카테고리에 따라 분류하고 시청할 수 있는 극장",
        recommendation: "동영상 플랫폼, 온라인 매거진, 콘텐츠 스트리밍",
        motionType: "progressive-reveal"
      },
      {
        id: "survey",
        title: "서베이",
        description: "사람들의 생각이 모여서 데이터를 만드는 공간",
        recommendation: "설문조사, 여론조사, 데이터 수집 플랫폼",
        motionType: "building-blocks"
      },
      {
        id: "play",
        title: "플레이",
        description: "사용자가 직접 참여하며 즐기는 재미있는 체험형 콘텐츠",
        recommendation: "인터랙티브 게임, 체험형 웹사이트, 에듀테인먼트",
        motionType: "elastic-bounce"
      }
    ]
  },
  {
    id: "2",
    title: "디자인 컨셉",
    description: "방문객에게 어떤 첫인상과 분위기를 주고 싶으신가요?",
    options: [
      {
        id: "simple",
        title: "심플",
        description: "장식은 최소화하고, 내용 자체에만 집중하는 미니멀리즘 스타일",
        recommendation: "포트폴리오, 블로그, 전문 서비스 사이트",
        motionType: "zen-circle"
      },
      {
        id: "colorful",
        title: "컬러풀",
        description: "다채롭고 생생한 색상을 활용해 활기찬 에너지를 전달",
        recommendation: "어린이 대상 서비스, 창작 플랫폼, 축제 사이트",
        motionType: "bouncing-shapes"
      },
      {
        id: "retro",
        title: "레트로",
        description: "옛 시절의 그래픽으로 향수를 자극하는, 개성 넘치는 스타일",
        recommendation: "빈티지 브랜드, 음악 플랫폼, 문화 콘텐츠",
        motionType: "typewriter"
      },
      {
        id: "futuristic",
        title: "퓨처리스틱",
        description: "미래적인 느낌의 기계적인 스타일",
        recommendation: "테크 스타트업, 게임, AI/로봇 관련 서비스",
        motionType: "tech-grid"
      },
      {
        id: "organic",
        title: "오가닉",
        description: "자연의 색과 질감을 사용해 편안하고 따뜻한 느낌",
        recommendation: "친환경 브랜드, 웰니스, 라이프스타일 서비스",
        motionType: "growing-plant"
      },
      {
        id: "drawing",
        title: "드로잉",
        description: "손으로 그린 듯한 그림으로 친근하고 감성적인 분위기",
        recommendation: "핸드메이드 브랜드, 아트 갤러리, 개인 블로그",
        motionType: "handwritten"
      },
      {
        id: "3d",
        title: "3D",
        description: "입체감 있는 그래픽을 통해 현실처럼 생생한 경험",
        recommendation: "제품 쇼케이스, 부동산, 교육 플랫폼",
        motionType: "3d-exploration"
      },
      {
        id: "luxury",
        title: "럭셔리",
        description: "고급스러운 소재와 금색 중심의 화려함",
        recommendation: "명품 브랜드, 고급 호텔, 프리미엄 서비스",
        motionType: "luxury-text"
      }
    ]
  },
  {
    id: "3",
    title: "사이트 구조",
    description: "웹사이트의 전체적인 구성과 정보 전달 방식을 선택하세요",
    options: [
      {
        id: "scroll",
        title: "스크롤형",
        description: "모든 정보가 하나의 긴 페이지에 담겨있어서 스크롤로 내리면서 보는 방식",
        recommendation: "랜딩 페이지, 브랜드 스토리, 캠페인 사이트",
        motionType: "scroll-reveal"
      },
      {
        id: "blog",
        title: "블로그형",
        description: "여러 페이지를 메뉴로 자유롭게 이동하는 가장 보편적인 방식",
        recommendation: "기업 홈페이지, 블로그, 뉴스 사이트",
        motionType: "smooth-transition"
      },
      {
        id: "slide",
        title: "슬라이드형",
        description: "프레젠테이션처럼, 버튼을 눌러 한 화면씩 차례대로 넘겨보는 방식",
        recommendation: "포트폴리오, 제품 소개, 스토리텔링 사이트",
        motionType: "slide-animation"
      },
      {
        id: "interactive",
        title: "인터랙티브형",
        description: "게임처럼 사용자의 클릭과 행동에 따라 콘텐츠가 재생되는 방식",
        recommendation: "체험형 콘텐츠, 교육 플랫폼, 브랜드 경험 사이트",
        motionType: "elastic-bounce"
      }
    ]
  },
  {
    id: "4",
    title: "메뉴 스타일",
    description: "사이트의 지도 역할을 하는 메뉴는 어떤 모양으로 보여줄까요?",
    options: [
      {
        id: "menu-bar",
        title: "메뉴 바",
        description: "화면 상단에 항상 메뉴가 보이는 보편적인 스타일",
        recommendation: "기업 홈페이지, 블로그, 포트폴리오",
        motionType: "top-nav"
      },
      {
        id: "bento-menu",
        title: "벤토 메뉴",
        description: "여러 메뉴를 사각형 블록 안에 모아 보여주는 깔끔한 스타일",
        recommendation: "대시보드, 모바일 앱, 현대적인 웹사이트",
        motionType: "grid-formation"
      },
      {
        id: "hamburger-menu",
        title: "햄버거 메뉴",
        description: "'≡' 아이콘을 누르면 메뉴가 나타나는 공간 활용에 좋은 방식",
        recommendation: "모바일 퍼스트 사이트, 미니멀 디자인",
        motionType: "hamburger-slide"
      },
      {
        id: "filter-menu",
        title: "도너 메뉴",
        description: "필터를 선택해서 원하는 콘텐츠만 볼 수 있는 방식",
        recommendation: "이커머스, 갤러리, 콘텐츠 플랫폼",
        motionType: "filter-animation"
      }
    ]
  },
  {
    id: "5",
    title: "레이아웃 시스템",
    description: "화면에서 콘텐츠들을 어떻게 보기 좋게 배열할까요?",
    options: [
      {
        id: "grid",
        title: "격자형",
        description: "잡지처럼 내용을 눈에 보이지 않는 선에 맞춰 반듯하게 정돈",
        recommendation: "뉴스 사이트, 포트폴리오, 매거진",
        motionType: "magazine-grid"
      },
      {
        id: "card",
        title: "카드형",
        description: "정보를 네모난 카드에 담아 한눈에 여러 개를 보기 좋게 배치",
        recommendation: "소셜 미디어, 이커머스, 블로그",
        motionType: "card-flip"
      },
      {
        id: "fullscreen",
        title: "풀스크린",
        description: "콘텐츠를 화면에 꽉 채워 시원하고 강렬한 인상",
        recommendation: "포토 갤러리, 브랜드 사이트, 아트 포트폴리오",
        motionType: "hero-expand"
      },
      {
        id: "center",
        title: "가운데 정렬",
        description: "모든 내용을 중앙에 모아 콘텐츠에 집중시키는 방식",
        recommendation: "블로그, 문서 사이트, 읽기 중심 웹사이트",
        motionType: "container-scroll"
      }
    ]
  },
  {
    id: "6",
    title: "효과",
    description: "사이트에 어떤 움직임을 더해 생동감을 불어넣을까요?",
    options: [
      {
        id: "parallax",
        title: "패럴랙스 스크롤",
        description: "스크롤할 때 배경과 이미지가 다른 속도로 움직여 입체감을 주는 효과",
        recommendation: "브랜드 사이트, 스토리텔링, 제품 소개",
        motionType: "parallax-scroll"
      },
      {
        id: "interaction-button",
        title: "인터랙션 버튼",
        description: "마우스를 올리거나 클릭하면, 버튼이 재미있게 반응하는 효과",
        recommendation: "게임 사이트, 인터랙티브 콘텐츠, 어린이 사이트",
        motionType: "detailed-feedback"
      },
      {
        id: "smooth-transition",
        title: "자연스러운 페이지 전환",
        description: "페이지가 넘어갈 때 부드럽게 전환되어 고급스러운 느낌",
        recommendation: "포트폴리오, 프리미엄 브랜드, 웹 애플리케이션",
        motionType: "smooth-transition"
      },
      {
        id: "minimal",
        title: "미니멀",
        description: "불필요한 움직임은 모두 빼고 콘텐츠 자체에만 집중",
        recommendation: "블로그, 문서 사이트, 미니멀 포트폴리오",
        motionType: "subtle-hover"
      }
    ]
  },
  {
    id: "7",
    title: "반응형 전략",
    description: "주로 어떤 기기에서 접속하는 사용자를 가장 중요하게 생각할까요?",
    options: [
      {
        id: "universal",
        title: "모바일 웹 범용형",
        description: "어떤 기기에서 접속해도 최적의 화면을 보여주는 만능 전략",
        recommendation: "대부분의 비즈니스 웹사이트, 범용 서비스",
        motionType: "device-morph"
      },
      {
        id: "mobile-first",
        title: "모바일 전용",
        description: "스마트폰 사용자를 최우선으로 고려하는 모바일 퍼스트 전략",
        recommendation: "소셜 미디어, 라이프스타일 앱, 개인 블로그",
        motionType: "scale-up"
      },
      {
        id: "desktop-first",
        title: "웹 전용",
        description: "PC의 큰 화면 사용자를 최우선으로 고려하는 데스크톱 퍼스트 전략",
        recommendation: "업무용 도구, 데이터 시각화, 복잡한 인터페이스",
        motionType: "scale-down"
      }
    ]
  }
];
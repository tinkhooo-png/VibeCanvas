import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { DesignSelection } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface SelectionContextType {
  selections: Record<string, DesignSelection>;
  updateSelection: (category: string, value: string, title: string, description: string) => Promise<void>;
  clearSelection: (category: string) => void;
  getProgress: () => number;
  getProgressPercentage: () => number;
  isComplete: () => boolean;
  generateMarkdown: () => string;
  totalCategories: number;
  projectDescription: string;
  updateProjectDescription: (description: string) => void;
  previousProjectDescription: string;
  undoProjectDescription: () => void;
}

const SelectionContext = createContext<SelectionContextType | undefined>(undefined);

const STORAGE_KEY = "vibe-canvas-selections";

interface SelectionProviderProps {
  children: ReactNode;
}

export function SelectionProvider({ children }: SelectionProviderProps) {
  const [selections, setSelections] = useState<Record<string, DesignSelection>>({});
  const [projectDescription, setProjectDescription] = useState<string>("");
  const [previousProjectDescription, setPreviousProjectDescription] = useState<string>("");
  const totalCategories = 8;

  // Load selections from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsedSelections = JSON.parse(saved);
        setSelections(parsedSelections);
      }
      
      const savedDescription = localStorage.getItem(STORAGE_KEY + "-description");
      if (savedDescription) {
        setProjectDescription(savedDescription);
      }
    } catch (error) {
      console.error("Failed to load selections from localStorage:", error);
    }
  }, []);

  // Save selections to localStorage whenever selections change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));
    } catch (error) {
      console.error("Failed to save selections to localStorage:", error);
    }
  }, [selections]);

  // Save project description to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY + "-description", projectDescription);
    } catch (error) {
      console.error("Failed to save project description to localStorage:", error);
    }
  }, [projectDescription]);

  const updateSelection = async (category: string, value: string, title: string, description: string) => {
    setSelections(prev => ({
      ...prev,
      [category]: {
        category,
        value,
        title,
        description
      }
    }));
    
    // Track the selection for analytics
    try {
      await apiRequest("POST", "/api/analytics/selection", {
        category,
        optionId: value,
        title,
        description,
      });
    } catch (error) {
      console.error("Failed to track selection:", error);
      // Don't block the UI if analytics fails
    }
  };

  const clearSelection = (category: string) => {
    setSelections(prev => {
      const newSelections = { ...prev };
      delete newSelections[category];
      return newSelections;
    });
  };

  const updateProjectDescription = (description: string) => {
    setPreviousProjectDescription(projectDescription); // Save current before updating
    setProjectDescription(description);
  };

  const undoProjectDescription = () => {
    if (previousProjectDescription !== projectDescription) {
      const temp = projectDescription;
      setProjectDescription(previousProjectDescription);
      setPreviousProjectDescription(temp);
    }
  };

  const getProgress = () => {
    return Object.keys(selections).length;
  };

  const getProgressPercentage = () => {
    // Progress is based on the 7 selectable categories, not including the description page
    const selectableCategories = totalCategories - 1; // 7 categories
    return (getProgress() / selectableCategories) * 100;
  };

  const isComplete = () => {
    return getProgress() >= 1; // 최소 1개 선택하면 완료
  };

  // 상세한 프롬프트 매핑
  const getDetailedPrompt = (optionId: string): string => {
    const prompts: Record<string, string> = {
      // 핵심기능
      'portfolio': `### 기능: 포트폴리오
- **레이아웃 중심:** 시각적 결과물(이미지, 영상)을 담는 '갤러리 모듈'을 페이지의 핵심 요소로 배치합니다.
- **컴포넌트 설계:**
    - **갤러리 모듈:** 그리드(격자), 캐러셀(슬라이더), 메이슨리(높이가 다른 벽돌) 형태로 구현합니다. 각 아이템은 썸네일 이미지를 포함합니다.
    - **텍스트 모듈:** 작업물 설명, 프로필 등을 위한 가독성 높은 텍스트 블록을 제공합니다.
    - **연락처 모듈:** 클릭 가능한 이메일, 소셜 미디어 아이콘 링크, 간단한 입력 필드를 가진 연락 양식을 포함합니다.
- **핵심 상호작용:** 갤러리의 썸네일 클릭 시, 상세 내용을 보여주는 모달(Modal) 창이 뜨거나 별도의 상세 페이지로 전환되는 동작을 구현합니다.`,
      
      'store': `### 기능: 스토어
- **레이아웃 중심:** 상품 이미지가 강조된 '상품 카드'를 반복적으로 배열하는 목록 페이지를 핵심으로 구성합니다.
- **컴포넌트 설계:**
    - **상품 카드:** 상품 이미지, 상품명, 가격, '장바구니 담기' 아이콘 버튼을 포함하는 독립적인 모듈.
    - **필터/정렬 바:** 카테고리, 가격 범위, 출시일 등을 기준으로 상품 목록을 재정렬하는 UI.
    - **장바구니 아이콘:** 헤더에 위치하며, 담긴 상품의 숫자를 표시하는 뱃지(Badge)를 포함합니다.
- **핵심 상호작용:** '장바구니 담기' 버튼 클릭 시, 상품이 즉시 담기고 장바구니 아이콘의 숫자가 업데이트되는 시각적 피드백을 제공합니다. 결제 과정은 단계별(장바구니 -> 배송지 -> 결제)로 명확히 구분된 페이지로 설계합니다.`,
      
      'community': `### 기능: 커뮤니티
- **레이아웃 중심:** 제목, 작성자, 날짜, 조회수 등의 항목을 가진 '게시물 목록' 테이블 또는 리스트를 핵심으로 구성합니다.
- **컴포넌트 설계:**
    - **게시물 리스트:** 테이블 형태의 목록으로, 클릭 시 상세 페이지로 이동합니다.
    - **댓글 모듈:** 사용자 프로필 이미지, 아이디, 댓글 내용, 작성 시간이 포함되며, 대댓글을 위한 들여쓰기 구조를 지원합니다.
    - **텍스트 에디터:** 사용자가 텍스트 서식(굵게, 기울임 등)과 이미지 첨부를 할 수 있는 WYSIWYG 에디터를 제공합니다.
- **핵심 상호작용:** 사용자가 글, 댓글을 작성하면 페이지 새로고침 없이 해당 내용이 목록이나 댓글 창에 즉시 추가되는 비동기 통신(AJAX)을 구현합니다.`,
      
      'media': `### 기능: 미디어
- **레이아웃 중심:** 영상이나 이미지를 보여주는 '뷰어' 영역을 화면의 가장 큰 비중으로 배치합니다.
- **컴포넌트 설계:**
    - **미디어 플레이어/뷰어:** 재생/정지, 볼륨 조절, 전체 화면 보기 컨트롤이 포함된 인터페이스.
    - **콘텐츠 썸네일 리스트:** 다른 콘텐츠로 바로 이동할 수 있는 썸네일 목록을 뷰어의 옆이나 아래에 배치합니다.
    - **콘텐츠 정보 블록:** 제목, 설명, 태그 등 현재 콘텐츠의 메타데이터를 표시하는 영역.
- **핵심 상호작용:** 하나의 콘텐츠 재생이 끝나면 '다음 콘텐츠 자동 재생' 기능을 활성화하고, 사용자가 이 기능을 켜고 끌 수 있는 옵션을 제공합니다.`,
      
      'survey': `### 기능: 서베이
- **레이아웃 중심:** 한 번에 하나의 질문에만 집중할 수 있도록 화면을 단순하게 구성합니다.
- **컴포넌트 설계:**
    - **질문 카드:** 질문 텍스트와 응답 옵션(라디오 버튼, 체크박스, 입력 필드 등)으로 구성된 모듈.
    - **진행 상태 바 (Progress Bar):** 설문의 전체 단계 중 현재 위치를 시각적으로 표시하는 UI를 상단에 고정합니다.
    - **결과 시각화:** 응답 데이터를 원형 차트, 막대그래프 등의 형태로 변환하여 보여주는 컴포넌트.
- **핵심 상호작용:** 사용자가 응답을 선택하면 자동으로 다음 질문으로 넘어가는 '자동 넘김' 기능을 구현하고, '이전'/'다음' 버튼으로 수동 조작도 가능하게 합니다.`,
      
      'play': `### 기능: 플레이
- **레이아웃 중심:** 사용자가 상호작용할 수 있는 '캔버스(Canvas)' 영역을 화면 전체에 배치합니다.
- **컴포넌트 설계:**
    - **조작 인터페이스:** 사용자가 클릭하거나 드래그할 수 있는 버튼, 슬라이더, 오브젝트.
    - **상태 표시줄:** 점수, 남은 시간, 생명력 등 현재 상태를 보여주는 정보 UI.
    - **결과 창:** 미션 성공/실패 시 나타나는 메시지와 '다시하기', '공유하기' 버튼이 포함된 모달 창.
- **핵심 상호작용:** 사용자의 입력(클릭, 키보드 등)에 0.1초 이내로 즉각적인 시각적/청각적 피드백(소리, 애니메이션)을 제공하여 반응성을 극대화합니다.`,
      
      // 디자인 컨셉
      'simple': `### 디자인: 심플
- **컬러:** 배경 #FFFFFF, 텍스트 #000000. 하이라이트 색상은 단 하나(#3498DB 등)만 지정하여 링크와 버튼에만 사용합니다.
- **폰트:** 본문과 제목 모두 하나의 산세리프 폰트(예: Inter)를 사용하고, 굵기(weight)로만 위계를 구분합니다.
- **여백:** 요소와 요소 사이의 간격을 넓게 설정하여 시각적으로 분리합니다. 그리드 시스템의 컬럼 사이 여백(gutter)은 32px 이상으로 합니다.
- **요소:** 모든 버튼과 입력창은 테두리(border) 없이 배경색으로만 구분하고, 아이콘은 얇은 선(thin-line) 스타일을 사용합니다.`,
      
      'colorful': `### 디자인: 컬러풀
- **컬러:** 2~3개의 강렬한 보색(예: 보라 #8E44AD, 노랑 #F1C40F)을 주조색으로 사용하거나, 선명한 그라데이션을 배경에 적용합니다.
- **폰트:** 제목은 굵고 둥근 형태의 산세리프 폰트(예: Montserrat Bold)를 사용하여 주목도를 높입니다.
- **여백:** 여백을 활용하기보다, 색상이 다른 배경 블록을 겹치거나 맞붙여 화면을 다채롭게 채웁니다.
- **요소:** 버튼은 채도가 높은 배경색과 굵은 폰트를 사용해 명확하게 만듭니다. 아이콘은 색상이 채워진 '솔리드(Solid)' 스타일을 사용합니다.`,
      
      'retro': `### 디자인: 레트로
- **컬러:** 오래된 인쇄물처럼 약간 바랜 듯한 색감(채도를 5-10% 낮춘 색)을 사용하거나, 8비트 게임기의 제한된 색상 팔레트(16색 또는 32색)를 재현합니다.
- **폰트:** 도트가 보이는 비트맵 폰트나, 타자기에서 사용된 세리프 폰트(예: Courier New)를 사용합니다.
- **질감:** 화면 전체에 미세한 노이즈(noise)나 스캔라인(scanline) 텍스처를 오버레이하여 아날로그 느낌을 추가합니다.
- **요소:** 버튼, 창 등의 UI 요소는 각진 사각형과 1px짜리 실선 테두리를 사용하여 옛날 운영체제(OS) 스타일을 흉내 냅니다.`,
      
      'futuristic': `### 디자인: 퓨처리스틱
- **컬러:** 어두운 네이비(#0A192F) 또는 블랙을 배경으로, 사이버 펑크 네온 색상(청록 #64FFDA, 마젠타 #FF00FF)을 광선처럼 사용합니다.
- **폰트:** 각지고 기계적인 느낌의 산세리프 폰트나 코딩용 모노스페이스(monospace) 폰트를 사용합니다.
- **요소:** UI 요소에 투명도(opacity)를 적용하여 반투명한 유리(glassmorphism) 효과를 주거나, 미세한 회로도 패턴을 배경에 사용합니다. 버튼과 프레임은 대각선으로 잘린 형태를 적용할 수 있습니다.`,
      
      'organic': `### 디자인: 오가닉
- **컬러:** 베이지(#F5F5DC), 웜 그레이(#D3D3D3), 톤 다운된 그린(#556B2F) 등 흙, 나무, 식물에서 따온 저채도 색상을 사용합니다.
- **폰트:** 부드러운 인상의 세리프 폰트(예: Lora)와 손글씨 느낌의 스크립트 폰트를 조합하여 사용합니다.
- **질감:** 거친 재활용 종이나 나뭇결 같은 이미지를 배경에 낮은 투명도로 오버레이합니다.
- **요소:** 완벽한 직선 대신 미세한 곡선과 비정형적인 모양을 사용하고, 구분선은 손으로 그린 듯한 브러시 스타일을 적용합니다.`,
      
      'drawing': `### 디자인: 드로잉
- **컬러:** 수채화처럼 맑고 투명한 느낌의 색상이나, 색연필 같은 부드러운 파스텔톤을 사용합니다.
- **폰트:** 손으로 직접 쓴 듯한 자연스러운 스크립트 폰트를 사용합니다.
- **질감:** 모든 아이콘, 버튼, 구분선 등을 연필이나 펜으로 그린 듯한 스타일로 표현합니다. 테두리는 약간 삐뚤빼뚤하게 처리합니다.
- **요소:** 핵심 메시지나 비주얼은 손 그림 일러스트레이션으로 표현하고, 이를 중심으로 레이아웃을 구성합니다.`,
      
      '3d': `### 디자인: 3D
- **컬러:** 3D 오브젝트의 재질(금속, 플라스틱, 유리 등)을 사실적으로 표현할 수 있는 색상과 조명(lighting)을 사용합니다.
- **폰트:** 3D 그래픽의 복잡성을 고려하여, 내용은 깔끔하고 현대적인 산세리프 폰트를 사용합니다.
- **요소:** 페이지의 핵심 비주얼로 인터랙티브 3D 모델(마우스로 회전, 확대 가능)을 배치합니다. 버튼이나 아이콘에도 그림자를 강하게 주어 입체적인 느낌을 부여합니다.`,
      
      'luxury': `### 디자인: 럭셔리
- **컬러:** #000000(블랙)과 #FFFFFF(화이트)를 80% 이상 사용하고, 포인트로 #D4AF37 계열의 골드 컬러를 10% 미만으로 사용합니다.
- **폰트:** 제목은 클래식한 세리프 폰트(예: Playfair Display), 본문은 깔끔한 산세리프 폰트를 사용합니다. 자간(letter-spacing)을 평균보다 10% 넓게 설정합니다.
- **여백:** 컴포넌트 사이의 여백을 일반 사이트보다 1.5배 크게 설정하여 시각적인 여유로움을 강조합니다.
- **요소:** 모든 시각 요소(아이콘, 선)는 최소한으로, 그리고 매우 얇게 사용합니다. 고품질의 전문 사진을 크게 배치합니다.`,
      
      // 사이트 구조  
      'scroll': `### 구조: 스크롤형
- **기술:** 단일 페이지 애플리케이션(SPA) 구조로, 페이지 새로고침이 없습니다.
- **네비게이션:** 메뉴의 링크는 페이지 내부의 특정 섹션 ID(#about, #services 등)를 가리키는 앵커(Anchor) 링크로 작동합니다.
- **스크롤 동작:** 메뉴 링크 클릭 시, \`scroll-behavior: smooth\` CSS 속성을 적용하여 해당 섹션으로 부드럽게 자동 스크롤됩니다. 현재 보이는 섹션에 해당하는 메뉴 항목은 시각적으로 활성화(active) 처리됩니다.`,
      
      'blog': `### 구조: 블로그형
- **기술:** 다중 페이지 애플리케이션(MPA) 구조로, 각 메뉴는 별개의 HTML 파일을 가리킵니다.
- **네비게이션:** 페이지를 이동할 때마다 브라우저는 새 페이지를 요청하고 전체를 다시 렌더링합니다. 헤더, 푸터 등 공통 요소는 모든 페이지에 일관되게 유지됩니다.
- **상태 유지:** 현재 접속한 페이지에 해당하는 메뉴 항목은 다른 항목과 구별되는 시각적 스타일(예: 다른 색상, 굵은 텍스트)을 유지합니다.`,
      
      'slide': `### 구조: 슬라이드형
- **기술:** 화면 전체를 차지하는 풀페이지(Full-page) 섹션 단위로 구성됩니다. 마우스 휠이나 키보드 방향키 이벤트에 따라 섹션이 전환됩니다.
- **시각적 표현:** 하나의 섹션이 화면을 가득 채우고, 다음 섹션으로 넘어갈 때 기존 섹션이 위나 아래로 슬라이드되어 사라지고 새 섹션이 나타납니다.
- **UI 요소:** 화면 한쪽에는 현재 전체 섹션 중 몇 번째에 위치하는지 알려주는 점 형태의 인디케이터(Indicator)를 배치하고, 현재 위치를 시각적으로 표시합니다.`,
      
      'interactive': `### 구조: 인터랙티브형
- **기술:** 전통적인 페이지 이동 개념이 없습니다. JavaScript 이벤트 리스너(click, mousemove 등)가 사용자의 행동을 감지하여 DOM 요소를 동적으로 변경, 생성, 제거합니다.
- **네비게이션:** 사용자는 메뉴가 아닌, 화면 내의 특정 그래픽 오브젝트나 캐릭터를 클릭하거나 드래그하여 다음 상태(view state)로 전환합니다.
- **상태 관리:** 모든 콘텐츠와 상태 변화는 하나의 페이지 내에서 JavaScript에 의해 관리됩니다.`,
      
      // 메뉴 스타일
      'menu-bar': `### 메뉴: 메뉴 바
- **위치 및 형태:** 화면 상단에 고정된 가로 막대 형태로, 스크롤해도 사라지지 않습니다 (\`position: fixed\`).
- **구성:** 로고(좌측), 메뉴 링크 목록(중앙 또는 우측)으로 구성됩니다.
- **상호작용:** 각 메뉴 링크에 마우스를 올리면(hover), 텍스트 밑줄이 생기거나 배경색이 미세하게 변경되는 효과를 적용합니다. \`transition\` 속성을 추가하여 0.2초 동안 부드럽게 변하도록 합니다.`,
      
      'bento-menu': `### 메뉴: 벤토 메뉴
- **위치 및 형태:** 특정 페이지 또는 모달 창 내에서, 동일한 크기의 사각형 블록들을 격자 형태로 배열합니다.
- **구성:** 각 사각형 블록은 아이콘과 그 아래에 메뉴 이름을 포함합니다.
- **상호작용:** 각 블록에 마우스를 올리면, 블록이 미세하게 커지거나(\`transform: scale(1.05)\`) 그림자(box-shadow)가 짙어지는 효과를 적용합니다.`,
      
      'hamburger-menu': `### 메뉴: 햄버거 메뉴
- **위치 및 형태:** 화면 우측 상단에 가로선 3개(≡) 모양의 아이콘 버튼만 노출됩니다.
- **구성:** 아이콘 클릭 시, 화면의 왼쪽 또는 오른쪽에서 메뉴 링크 목록을 담은 패널이 부드럽게 슬라이드되어 나타납니다.
- **상호작용:** 메뉴 패널이 열리면, 기존 페이지 콘텐츠 위에는 반투명한 검은색 오버레이(overlay)를 덮어 메뉴에 시각적으로 집중시킵니다. 메뉴 항목을 클릭하거나 X 버튼을 누르면 패널이 다시 사라집니다.`,
      
      'filter-menu': `### 메뉴: 도너 메뉴 (필터 시스템)
- **위치 및 형태:** 콘텐츠 목록의 상단이나 좌측 사이드바에 위치하는 필터링 UI 시스템입니다.
- **구성:** 사용자가 선택할 수 있는 여러 조건 그룹(예: '카테고리', '가격대')으로 이루어집니다. 각 그룹은 체크박스, 라디오 버튼, 가격 범위 슬라이더 등의 UI 요소로 구성됩니다.
- **상호작용:** 사용자가 필터 조건을 하나라도 변경하면, 페이지 새로고침 없이 해당 조건에 맞는 콘텐츠 목록만 비동기적으로 다시 렌더링하여 보여줍니다.`,
      
      // 레이아웃 시스템
      'grid': `### 레이아웃: 격자형
- **규칙:** 화면을 논리적으로 12개의 세로 컬럼으로 나눕니다. 모든 텍스트, 이미지 등의 콘텐츠는 이 컬럼의 경계에 맞춰 배치됩니다.
- **간격:** 컬럼과 컬럼 사이의 간격(gutter)을 24px 등으로 일정하게 유지합니다.
- **적용:** 예를 들어, 3개의 이미지를 나란히 놓을 경우 각각 4개의 컬럼 너비를 차지하도록 설정합니다.`,
      
      'card': `### 레이아웃: 카드형
- **규칙:** 모든 개별 콘텐츠(게시물, 상품 등)를 동일한 크기의 사각형 '카드' 컴포넌트 안에 담습니다.
- **구성:** 각 카드에는 이미지, 제목, 간단한 설명 등의 요소가 정해진 순서와 여백 규칙에 따라 배치됩니다. 카드 자체에는 옅은 그림자(box-shadow)나 1px의 실선 테두리(border)를 적용하여 구분합니다.
- **배열:** 여러 개의 카드를 가로, 세로 간격을 동일하게 유지하며 격자 형태로 배열합니다.`,
      
      'fullscreen': `### 레이아웃: 풀스크린
- **규칙:** 의미 단위가 되는 각 섹션(section)의 최소 높이(min-height)를 \`100vh\`(화면 높이의 100%)로 설정합니다.
- **배경:** 섹션의 배경 이미지는 항상 화면을 가득 채우도록 \`background-size: cover\` 속성을 적용합니다.
- **콘텐츠:** 각 섹션 안의 텍스트나 버튼 등의 콘텐츠는 Flexbox나 Grid를 사용하여 수직, 수평 중앙에 정렬하는 것을 기본으로 합니다.`,
      
      'center': `### 레이아웃: 가운데 정렬
- **규칙:** 페이지의 모든 텍스트와 이미지 콘텐츠를 담는 메인 컨테이너의 최대 너비(max-width)를 700px 등으로 제한하고, \`margin: 0 auto\` 속성을 적용하여 화면 중앙에 위치시킵니다.
- **텍스트:** 컨테이너 안의 모든 텍스트는 \`text-align: center\` 속성을 적용하여 가운데 정렬합니다.
- **적용:** 주로 텍스트의 양이 많지 않은 랜딩 페이지나, 메시지를 간결하게 전달해야 할 때 사용합니다.`,
      
      // 효과
      'parallax': `### 효과: 패럴랙스 스크롤
- **구현:** CSS \`transform\` 속성과 원근감(perspective)을 이용합니다. 배경 이미지는 스크롤 시 콘텐츠보다 느리게 움직이도록 \`translateY\` 값을 스크롤 위치에 비례하여 조정합니다.
- **규칙:** 최소 2개 이상의 레이어(배경, 콘텐츠)를 사용하고, 배경 레이어의 스크롤 속도를 콘텐츠 스크롤 속도의 50% 정도로 설정하여 효과를 구현합니다.`,
      
      'interaction-button': `### 효과: 인터랙션 버튼
- **구현:** CSS \`:hover\` 가상 클래스를 사용합니다. 마우스를 올렸을 때 적용될 스타일(예: \`background-color\`, \`transform: scale(1.05)\`)을 정의합니다.
- **규칙:** 버튼의 기본 스타일에 \`transition: all 0.3s ease-in-out\` 속성을 추가하여, 마우스를 올리거나 뗐을 때 0.3초 동안 부드럽게 스타일이 변하도록 합니다.`,
      
      'smooth-transition': `### 효과: 자연스러운 페이지 전환
- **구현:** 페이지를 떠날 때 \`<body>\` 태그에 fade-out 클래스를 추가하고, 새 페이지가 로드될 때 fade-in 클래스를 추가하는 스크립트를 사용합니다.
- **규칙:** fade-out 클래스는 \`opacity\`를 1에서 0으로, fade-in 클래스는 0에서 1로 0.4초 동안 변화시키는 CSS 애니메이션을 정의합니다.`,
      
      'minimal': `### 효과: 미니멀
- **규칙:** \`animation\`, \`transition\`과 같은 움직임을 유발하는 CSS 속성을 사용하지 않는 것을 원칙으로 합니다.
- **예외:** 링크 텍스트에 마우스를 올렸을 때 색상이 즉시 변하는 것과 같이, 상태 변화를 알리기 위한 최소한의 시각적 피드백만 허용합니다.`,
      
      // 반응형 전략
      'universal': `### 반응형: 모바일 웹 범용형
- **규칙:** 표준 해상도(576px, 768px, 992px, 1200px)를 중단점(breakpoint)으로 설정하는 CSS 미디어 쿼리(@media)를 사용합니다.
- **레이아웃 변경:** 화면 너비 768px 이하에서는 PC에서 가로로 배열되었던 2개 이상의 컬럼들을 모두 세로 1열로 쌓이는(stack) 구조로 변경합니다.
- **폰트 크기:** 화면 너비에 따라 글자 크기가 유동적으로 변하도록 \`clamp()\` 함수나 \`vw\` 단위를 사용합니다.`,
      
      'mobile-first': `### 반응형: 모바일 전용
- **규칙:** 360px 너비의 화면을 기준으로 기본 CSS를 작성하는 '모바일 퍼스트' 방식을 따릅니다.
- **UI:** 모든 버튼과 링크의 최소 높이를 44px 이상으로 설정하여 터치하기 쉽게 만듭니다. PC에서만 가능한 마우스 호버(:hover) 기능은 사용하지 않습니다.
- **확장:** \`min-width: 768px\` 와 같이 더 큰 화면을 위한 미디어 쿼리를 사용하여, 모바일 레이아웃을 태블릿이나 PC 환경에 맞게 확장합니다.`,
      
      'desktop-first': `### 반응형: 웹 전용
- **규칙:** 1200px 이상의 넓은 화면을 기준으로 레이아웃을 고정(fixed)하거나 최소 너비(min-width)를 설정합니다.
- **처리:** 화면 너비가 768px 이하로 줄어들 경우, "이 사이트는 데스크톱 화면에 최적화되어 있습니다."라는 안내 메시지를 화면 전체에 표시하고, 본문 내용은 숨깁니다.
- **기능:** 마우스를 정교하게 사용할 수 있다는 전제 하에, 호버 시 나타나는 메뉴나 작은 아이콘 버튼 등을 적극적으로 사용합니다.`
    };
    
    return prompts[optionId] || '';
  };

  const generateMarkdown = () => {
    if (getProgress() === 0) {
      throw new Error("최소 하나의 카테고리를 선택해야 마크다운을 생성할 수 있습니다");
    }

    const now = new Date();
    const dateStr = now.toLocaleDateString('ko-KR');
    const timeStr = now.toLocaleTimeString('ko-KR');
    
    const selectionCount = getProgress();
    let markdown = `# UI 마크다운 - ${dateStr} ${timeStr}\n\n`;
    markdown += `## 선택된 UI 디자인 시스템 (${selectionCount}/${totalCategories})\n\n`;
    markdown += `--- \n\n`;
    
    Object.entries(selections).forEach(([category, selection]) => {
      const detailedPrompt = getDetailedPrompt(selection.value);
      if (detailedPrompt) {
        markdown += `${detailedPrompt}\n\n`;
      } else {
        // 기본 형식으로 폴백
        markdown += `### ${selection.title}\n\n`;
        markdown += `${selection.description}\n\n`;
      }
    });
    
    // Add project description if provided
    if (projectDescription.trim()) {
      markdown += `### 프로젝트 설명\n\n${projectDescription.trim()}\n\n`;
    }
    
    // Track project creation for analytics
    try {
      apiRequest("POST", "/api/analytics/project", {
        projectDescription: projectDescription.trim() || "프로젝트 설명 없음",
        selectionCount,
      }).catch((error) => {
        console.error("Failed to track project creation:", error);
        // Don't block the UI if analytics fails
      });
    } catch (error) {
      console.error("Failed to track project creation:", error);
    }
    
    return markdown;
  };

  const value: SelectionContextType = {
    selections,
    updateSelection,
    clearSelection,
    getProgress,
    getProgressPercentage,
    isComplete,
    generateMarkdown,
    totalCategories,
    projectDescription,
    updateProjectDescription,
    previousProjectDescription,
    undoProjectDescription
  };

  return (
    <SelectionContext.Provider value={value}>
      {children}
    </SelectionContext.Provider>
  );
}

export function useSelectionContext() {
  const context = useContext(SelectionContext);
  if (context === undefined) {
    throw new Error("useSelectionContext must be used within a SelectionProvider");
  }
  return context;
}
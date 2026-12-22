// 회사 포트폴리오(/about) 콘텐츠.
//
// 지금은 한국어 한 벌만 둔다. 화면 컴포넌트는 아래 접근자(getProjects 등)로만 읽으므로,
// 언어를 늘릴 때는 같은 모양의 데이터를 하나 더 만들고 접근자에서 골라 주면 된다.
//
// 이미지 키는 design-src/portfolio/ 의 원본에서 `npm run images:portfolio`로 생성된다.
// 수치·수상 내역을 고칠 때는 출처 문서(회사소개서, 사업소개서, 신청서)와 맞는지 확인할 것.

import type { PortfolioImageKey } from "./portfolioImages.gen";

export type ProjectKind = "own-service" | "client-work";
export type ProjectStatus = "live" | "in-development" | "delivered";

export const KIND_LABEL: Record<ProjectKind, string> = {
  "own-service": "자체 서비스",
  "client-work": "클라이언트 프로젝트",
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "운영 중",
  "in-development": "개발 중",
  delivered: "납품 완료",
};

export type ProjectImage = {
  key: PortfolioImageKey;
  alt: string;
  caption?: string;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectLink = {
  /** 분석 이벤트 식별자로도 쓴다 */
  id: string;
  label: string;
  href: string;
  /** 사이트 안의 다른 화면으로 가는 링크 */
  internal?: boolean;
};

export type ProjectSection = {
  id: string;
  title: string;
  /** 항목 전체 상태와 다를 때만 적는다 (예: 웹은 운영 중, 키오스크는 개발 중) */
  status?: ProjectStatus;
  summary: string;
  features?: string[];
  /** 처리 단계를 순서대로 */
  flow?: string[];
  images?: ProjectImage[];
};

export type PortfolioProject = {
  /** URL(/about/:slug)과 분석 식별자. 공개한 뒤에는 바꾸지 않는다 */
  slug: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** 상태가 한 단어로 설명되지 않을 때의 보충 */
  statusNote?: string;
  name: string;
  tagline: string;
  summary: string;
  client?: string;
  partners?: string[];
  period?: string;
  role: string[];
  metrics?: ProjectMetric[];
  metricsNote?: string;
  highlights?: string[];
  /** 기술·연동 태그. 고유명사 위주 */
  stack: string[];
  logo: PortfolioImageKey;
  /** 카드 커버. 아직 보여 줄 화면이 없으면 비워 둔다(카드가 로고와 첫 섹션의 흐름으로 대신 그린다) */
  cover?: {
    /** contain: 여백을 두고 전체를 보여 줌(목업), cover: 위쪽 기준으로 채움(화면 캡처) */
    fit: "cover" | "contain";
    images: Array<{
      key: PortfolioImageKey;
      alt: string;
    }>;
  };
  sections: ProjectSection[];
  links?: ProjectLink[];
};

export const COMPANY = {
  name: "스테이블 퓨전",
  nameEn: "stable fusion",
  slogan: "안정적 융합으로 빛나는 결과물을 만듭니다",
  intro:
    "흩어져 있는 비정형 데이터를 모아 쓸 수 있는 형태로 가공하고, 사람이 손으로 하던 일을 반자동화합니다. 자체 서비스를 직접 만들어 운영하고, 같은 방식으로 클라이언트의 문제를 풉니다.",
  founded: "2026년 4월 창업",
  foundedShort: "2026.04",
  representative: "박지훈",
  email: "contact@stan.ai.kr",
} as const;

export type CompanyHighlight = {
  date: string;
  text: string;
  /** 관련 기사·공지. 있으면 이력 옆에 링크를 붙인다 */
  link?: ProjectLink;
};

const KAKAO_CLASS_AWARD_ARTICLE_URL = "https://www.kakaocorp.com/page/detail/12213";

export const COMPANY_HIGHLIGHTS: CompanyHighlight[] = [
  {
    date: "2026.12",
    text: "모두의 AI 실험실 AI 서비스 개발 프로젝트 Top-Tier 선정 (과학기술정보통신부 · 팜어시)",
  },
  {
    date: "2026.12",
    text: "카카오 클래스 AI 비즈니스 실전 과정 우수상",
    link: { id: "about_kakao_class_award_article", label: "기사 보기", href: KAKAO_CLASS_AWARD_ARTICLE_URL },
  },
  { date: "2026.10", text: "모두의 AI 실험실 AI 서비스 개발 프로젝트 선정 (과학기술정보통신부)" },
  { date: "2026.06", text: "학생 창업유망팀 300+ (U300+) 선정 (교육부)" },
  { date: "2026", text: "NH 애그테크 청년창업 캠퍼스 4기 최종 합격" },
  { date: "2026", text: "하나 소셜벤처 유니버시티 최종합격" },
  { date: "2026", text: "ICT 중소기업 정보보호 지원사업 선정" },
  { date: "2026", text: "서귀포시 지능형 여행산업 서포터즈" },
  { date: "2026", text: "제주창조경제혁신센터 입주·보육" },
  { date: "2026", text: "특허 출원 1건, 상표 출원 2건 (stan · 팜어시 Farmassi)" },
];

const PROJECTS: PortfolioProject[] = [
  {
    slug: "farmassi",
    kind: "own-service",
    status: "live",
    name: "팜어시 (Farmassi)",
    tagline: "농가 직거래 주문·배송·고객 관리 플랫폼",
    summary:
      "전화·문자·카카오톡으로 양식 없이 들어오는 농가 직거래 주문을 정리해 송장까지 이어 주는 서비스입니다. ‘농가의 불편함을 위한 약국’이라는 뜻으로, 사장님은 농사에 집중하고 주문 정리·주소 확인·배송 안내는 팜어시가 맡습니다.",
    period: "2026.08 ~ 운영 중",
    role: ["기획", "개발", "농가 주문 대행 운영"],
    metrics: [
      { value: "4곳", label: "서비스 적용 농가" },
      { value: "162건", label: "주문·송장 접수 유료 대행 (2026.08~09)" },
      { value: "1~2시간 → 5~10분", label: "주문 20건 처리 시간" },
    ],
    metricsNote:
      "처리 시간은 수기로 대행하던 때(적용 전)와 팜어시로 대행 운영한 때(적용 후)를 비교한 값입니다. 2026년 12월 기준.",
    highlights: [
      "모두의 AI 실험실 AI 서비스 개발 프로젝트 Top-Tier 선정 (과학기술정보통신부, 2026.12)",
      "카카오 클래스 AI 비즈니스 실전 과정 우수상 (2026.12)",
      "NH 애그테크 청년창업 캠퍼스 4기 최종 합격 (2026)",
      "‘팜어시 Farmassi’ 상표 출원 (2026.08)",
    ],
    stack: ["LLM 주문 분리·병합", "주소 검증 API", "카카오톡 채널", "알림톡", "채널 챗봇"],
    logo: "farmassi/logo/farmassi",
    cover: {
      fit: "cover",
      images: [{ key: "farmassi/wide/dashboard", alt: "팜어시 농가 관리자 대시보드" }],
    },
    sections: [
      {
        id: "orders",
        title: "주문 정리와 검수",
        summary:
          "한 메시지에 여러 건이 섞여 있거나 여러 메시지로 나뉜 주문을 AI가 건별로 나누고 합칩니다. 항목 정리는 규칙에 따라 처리하고, 최종 송장은 사람이 확인한 뒤 확정합니다.",
        flow: ["주문 분리·병합", "주소 검수", "입금 확인", "송장 엑셀", "알림톡 안내", "누락 정보 재요청", "재주문 관리"],
        features: [
          "문자·카카오톡 원문에서 수령인·연락처·주소·상품·수량을 찾아 색으로 표시",
          "주소 API로 도로명과 우편번호를 맞추고 동·호수 누락 확인",
          "택배 접수에 쓰는 송장 엑셀 생성",
        ],
        images: [
          { key: "farmassi/wide/dashboard", alt: "주문·출고·매출 현황을 보여 주는 농가 대시보드", caption: "농가 관리자 대시보드" },
          {
            key: "farmassi/wide/order-review",
            alt: "원본 메시지와 추출 결과를 나란히 보여 주는 주문 검수 화면",
            caption: "주문 문자 검수 — 원본과 추출 결과 (예시 데이터)",
          },
        ],
      },
      {
        id: "customers",
        title: "고객 안내와 재주문",
        summary:
          "주문이 접수되면 카카오톡 알림톡으로 진행 상황을 알리고, 빠진 정보는 채널 챗봇이 다시 묻습니다. 농가별 주문 페이지와 고객별 주문 이력으로 재주문을 관리합니다.",
        features: [
          "주문 완료·택배 번호·배송 완료 등 알림톡 4종",
          "농가별 주문 페이지와 카카오톡·전화 문의 연결",
          "PC와 모바일 모두에서 주문·배송·고객 확인",
        ],
        images: [
          { key: "farmassi/tall/dashboard-mobile", alt: "모바일에서 본 농가 대시보드", caption: "모바일 대시보드" },
          { key: "farmassi/tall/store-page", alt: "농가별 상품 주문 페이지", caption: "농가 주문 페이지" },
          { key: "farmassi/tall/alimtalk", alt: "주문 완료와 발송을 알리는 카카오톡 알림톡", caption: "알림톡 안내 (개인정보 가림)" },
        ],
      },
    ],
    links: [
      { id: "farmassi_site", label: "바로가기", href: "https://farmassi.kr/demo" },
      { id: "farmassi_video", label: "기능 소개 영상", href: "https://youtu.be/ngx5-FdYqqs" },
      { id: "farmassi_kakao_class_award_article", label: "수상 기사 보기", href: KAKAO_CLASS_AWARD_ARTICLE_URL },
    ],
  },
  {
    slug: "stan",
    kind: "own-service",
    status: "in-development",
    name: "Stan 올인원 솔루션",
    tagline: "지역 특화 관광·할인·쿠폰 올인원 솔루션",
    summary:
      "쿠폰 발급부터 사용처와 관광 추천, 매장·메뉴 안내, 주문과 결제까지 여행자의 동선을 하나로 잇는 ‘나만의 AI 여행 비서’입니다. 제주 원도심 쿠폰 사용처 안내 서비스를 만들고 운영하며 쌓은 매장 데이터와 다국어 경험을 바탕으로 자체 개발하고 있습니다.",
    role: ["기획", "개발"],
    highlights: ["‘stan’ 상표 출원 (2026.08)"],
    stack: ["OCR", "RAG 기반 AI 챗봇", "다국어 번역", "이용자 데이터 분석"],
    logo: "stan/logo/stan",
    cover: {
      fit: "contain",
      images: [
        { key: "stan/wide/all-in-one", alt: "쿠폰 발급부터 결제까지 이어지는 Stan 올인원 솔루션 구성도" },
      ],
    },
    sections: [
      {
        id: "journey",
        title: "쿠폰 발급에서 결제까지",
        summary:
          "여행자가 쿠폰을 받고, 쓸 곳을 찾고, 매장과 메뉴를 고르고, 주문·결제하는 과정을 한 서비스 안에서 잇습니다. 단계마다 AI 챗봇이 안내하고 전 과정을 여러 언어로 제공합니다.",
        flow: ["쿠폰 발급", "사용처·관광 추천", "매장·메뉴 안내", "주문·결제"],
        features: [
          "OCR을 활용한 모바일 쿠폰 자동 발급·안내",
          "쿠폰을 쓸 수 있는 매장과 관광지를 AI(RAG) 챗봇이 추천",
          "매장 정보와 메뉴를 AI(RAG) 챗봇이 안내",
          "QR 촬영 없이 주문·결제하고 쿠폰 사용",
          "쿠폰·지역화폐·온누리상품권·정부지원금 정보를 한곳에 통합",
          "검수된 최신 정보로 답하는 챗봇 문의·FAQ·설문조사",
          "메뉴·상품 기반 키워드 AI 검색, 앱 안에서 길안내",
          "전 과정 다국어 번역, 국가·언어별 화면 구성",
        ],
        images: [
          {
            key: "stan/wide/all-in-one",
            alt: "Stan 올인원 솔루션 — 쿠폰 발급·추천·주문·결제 흐름",
            caption: "서비스 올인원 솔루션",
          },
        ],
      },
      {
        id: "operators",
        title: "매장과 운영 기관을 위한 기능",
        summary: "쿠폰을 운영하는 기관과 매장이 정보를 직접 관리하고 이용 현황을 확인할 수 있게 합니다.",
        features: [
          "쿠폰 자동 정산",
          "매장 정보 등록·수정·관리, 다른 서비스와 연동",
          "이용자 데이터 분석과 전환율 확인",
          "타게팅, 배너·상단 노출 광고",
        ],
      },
    ],
  },
  {
    slug: "jeju-onedosim",
    kind: "client-work",
    status: "live",
    statusNote: "웹 운영 중 · 키오스크 개발 중",
    name: "제주 원도심 상권 활성화",
    tagline: "쿠폰 사용처 안내 웹서비스와 통합이정표(키오스크)",
    summary:
      "제주원도심활성화자율상권조합의 의뢰로, 원도심(칠성로·중앙로·지하상가)에서 여행자 소비쿠폰, 지역화폐, 온누리상품권, 고유가 지원금을 쓸 수 있는 매장을 목록과 지도로 안내하는 웹서비스를 만들어 운영하고 있습니다. 같은 매장 데이터를 쓰는 현장 안내 키오스크도 개발하고 있습니다.",
    client: "제주원도심활성화자율상권조합",
    period: "2026.05 ~ 운영 중",
    role: ["기획", "개발", "매장 데이터 구축·검수", "운영·유지보수"],
    metrics: [
      { value: "약 2,000명", label: "월 이용자 (MAU)" },
      { value: "약 40%", label: "외국인 이용자 비율" },
      { value: "440곳", label: "구축·검수한 매장 데이터" },
      { value: "218곳", label: "지하상가 벡터맵 매장" },
    ],
    metricsNote: "2026년 하반기 사업소개서 기준",
    highlights: ["제주원도심활성화자율상권조합 업무협약 (2026.05)"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Naver Maps", "PWA", "Google Analytics", "Microsoft Clarity"],
    logo: "jeju-onedosim/logo/association",
    cover: {
      fit: "contain",
      images: [
        { key: "jeju-onedosim/wide/overview", alt: "쿠폰 사용처 안내 웹서비스의 카드뷰와 지도뷰 화면" },
        { key: "jeju-onedosim/kiosk/01-center", alt: "원도심 통합이정표 키오스크의 제주여행자센터 안내 화면" },
      ],
    },
    sections: [
      {
        id: "web",
        title: "쿠폰 사용처 안내 웹서비스",
        status: "live",
        summary:
          "QR이나 링크로 접속하면 설치 없이 바로 쓰는 모바일 웹입니다. 현재 위치에서 가까운 매장부터 보여 주고, 매장을 누르면 네이버 지도 길안내로 이어집니다.",
        features: [
          "여행자 소비쿠폰·지역화폐·온누리상품권·고유가 지원금 사용처 안내",
          "혜택 종류와 업종(음식점·카페·쇼핑)별 필터, 거리순 정렬",
          "카드뷰와 지도뷰 전환, 지도 위 매장 묶음 표시",
          "접속 언어를 자동으로 인식해 한국어·영어·중국어·일본어로 표시",
          "매장을 누르면 네이버 지도 길안내로 연결",
          "홈 화면에 추가해 앱처럼 쓰는 PWA",
        ],
        images: [
          { key: "jeju-onedosim/wide/overview", alt: "카드뷰와 지도뷰를 나란히 놓은 사용처 안내 화면", caption: "카드뷰와 지도뷰" },
          { key: "jeju-onedosim/tall/card-view", alt: "혜택과 업종 필터가 있는 매장 카드 목록", caption: "카드뷰 — 혜택·업종 필터" },
          { key: "jeju-onedosim/tall/map-view", alt: "원도심 지도 위에 매장이 묶음으로 표시된 화면", caption: "지도뷰 — 매장 묶음 표시" },
          { key: "jeju-onedosim/tall/lang-en", alt: "영어로 표시된 사용처 안내 화면", caption: "영어" },
          { key: "jeju-onedosim/tall/lang-zh", alt: "중국어로 표시된 사용처 안내 화면", caption: "중국어" },
          { key: "jeju-onedosim/tall/lang-ja", alt: "일본어로 표시된 사용처 안내 화면", caption: "일본어" },
          {
            key: "jeju-onedosim/wide/underground-map",
            alt: "제주중앙지하상가 점포를 벡터로 그린 지도 편집 화면",
            caption: "지하상가 벡터맵 구축 도구",
          },
        ],
      },
      {
        id: "kiosk",
        title: "원도심 통합이정표 (키오스크)",
        status: "in-development",
        summary:
          "제주여행자센터 안내용으로 개발 중인 세로형 대화면 키오스크입니다. 웹서비스와 같은 매장 데이터를 쓰고, 여행자가 현장에서 자주 찾는 교통·관광·편의시설 정보를 한 화면 구성 안에 모았습니다.",
        features: [
          "왼쪽 내비게이션으로 메뉴를 바로 전환하고, 어느 화면에서나 언어 변경",
          "주변 매장 지도와 목록, QR로 모바일에서 이어 보기",
          "공영 화장실·주차장 등 편의시설 지도",
          "제주 관광지 정보와 버스·택시 교통 정보",
          "여행자 소비쿠폰 FAQ, 원도심 지도",
        ],
        images: [
          { key: "jeju-onedosim/kiosk/01-center", alt: "키오스크의 제주여행자센터 안내 화면", caption: "제주여행자센터" },
          { key: "jeju-onedosim/kiosk/02-stores", alt: "키오스크의 주변 매장 지도와 목록 화면", caption: "매장 정보" },
          { key: "jeju-onedosim/kiosk/08-store-popup", alt: "키오스크에서 매장을 눌렀을 때 뜨는 QR 안내 팝업", caption: "매장 상세 — QR로 이어 보기" },
          { key: "jeju-onedosim/kiosk/03-facilities", alt: "키오스크의 화장실·주차장 지도 화면", caption: "편의시설" },
          { key: "jeju-onedosim/kiosk/04-tourism", alt: "키오스크의 제주 지역별 관광지 화면", caption: "관광 정보" },
          { key: "jeju-onedosim/kiosk/05-transport", alt: "키오스크의 버스 노선 안내 화면", caption: "교통 정보" },
          { key: "jeju-onedosim/kiosk/06-faq", alt: "키오스크의 여행자 소비쿠폰 FAQ 화면", caption: "FAQ" },
          { key: "jeju-onedosim/kiosk/07-downtown-map", alt: "키오스크의 원도심 일러스트 지도 화면", caption: "원도심 지도" },
        ],
      },
    ],
    links: [{ id: "onedosim_service", label: "서비스 열기", href: "/main", internal: true }],
  },
  {
    slug: "ods",
    kind: "client-work",
    status: "live",
    name: "ODS",
    tagline: "드론 촬영 시계열 분석 프로그램",
    summary:
      "드론으로 촬영한 시설물 영상을 시기별로 비교해 균열과 변화를 찾아내는 데스크톱 프로그램입니다. 오디에스(ODS)의 의뢰로 개발해 운영하고 있습니다.",
    client: "오디에스 (ODS)",
    period: "2026.06 ~ 운영 중",
    role: ["요구사항 분석", "분석 알고리즘·데스크톱 프로그램 개발", "운영·유지보수"],
    stack: ["Windows 데스크톱", "GeoTIFF 입출력", "정사영상 · DSM · 포인트클라우드", "GPU 연산"],
    logo: "ods/logo/ods",
    cover: {
      fit: "cover",
      images: [
        { key: "ods/wide/crack-survey-2d", alt: "항만 정사영상 위에 균열 위치를 표시한 균열 조사 화면" },
      ],
    },
    sections: [
      {
        id: "analysis",
        title: "균열 조사와 변화 탐지",
        summary:
          "원본 영상에서는 선형 특징을 검출해 균열을 찾고, 정사영상·수치표면모델(DSM)·포인트클라우드로 표면과 높이, 옆면의 변화를 탐지합니다. 결과는 2D·2.5D 지도에서 사람이 검수한 뒤 보고서로 정리합니다.",
        flow: ["드론 촬영분", "균열 조사 · 변화 탐지", "2D·2.5D 지도 검수", "보고서 · 3D 균열 관리"],
        features: [
          "균열별 심각도·길이·폭·관측 횟수를 목록과 지도로 확인",
          "촬영 시기별 정사영상·지형(표고 편차)·원본 사진을 나란히 비교",
          "3D 균열 지도와 균열조사보고서 출력",
        ],
        images: [
          { key: "ods/wide/crack-survey-2d", alt: "균열 목록과 정사영상 지도를 함께 보여 주는 화면", caption: "균열 조사 — 2D 지도" },
          { key: "ods/wide/time-comparison", alt: "두 촬영 시기의 정사영상·지형·원본 사진을 비교하는 화면", caption: "시기 비교" },
          { key: "ods/wide/crack-map-3d", alt: "방파제 3D 모델 위에 균열을 표시한 화면", caption: "3D 균열 지도" },
          { key: "ods/wide/report", alt: "3D 조감도가 들어간 균열조사보고서 표지", caption: "균열조사보고서" },
        ],
      },
    ],
  },
  {
    slug: "crustory",
    kind: "client-work",
    status: "live",
    statusNote: "웹사이트 운영 중 · 앱 개발 중",
    name: "크러스토리 (Crustory)",
    tagline: "제주 F&B 브랜드의 웹사이트·관리자 콘솔·앱 제작",
    summary:
      "제주를 혼자 여행하는 사람을 위한 1인 피자와 굿즈 브랜드, 크러스토리의 공식 웹사이트를 만들었습니다. 브랜드 이야기와 상품·피자 메뉴를 4개 언어로 보여 주고, 운영자가 콘텐츠를 직접 고칠 수 있는 관리자 콘솔을 함께 제공합니다.",
    client: "크러스토리",
    period: "2026.10 ~",
    role: ["웹사이트·관리자 콘솔 개발", "안드로이드 앱 개발", "유지보수"],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL (Supabase)", "Capacitor", "Vercel"],
    logo: "crustory/logo/crustory",
    cover: {
      fit: "cover",
      images: [{ key: "crustory/wide/home", alt: "크러스토리 웹사이트 첫 화면" }],
    },
    sections: [
      {
        id: "website",
        title: "브랜드 웹사이트",
        status: "live",
        summary:
          "브랜드 소개, 캐릭터 러니 이야기, 굿즈 숍, 피자 메뉴로 구성했습니다. 화면 폭이 좁은 폴더블 기기까지 맞췄고, 상품과 매장 정보에는 검색엔진용 구조화 데이터를 넣었습니다.",
        features: [
          "한국어·영어·중국어·일본어 4개 언어",
          "카카오 로그인과 회원 계정",
          "굿즈 숍과 상품 상세, 피자 메뉴 페이지",
          "검색엔진용 구조화 데이터 (SEO)",
        ],
        images: [
          { key: "crustory/wide/home", alt: "크러스토리 웹사이트 첫 화면", caption: "첫 화면" },
          { key: "crustory/wide/shop", alt: "러니 굿즈 상품 목록 화면", caption: "굿즈 숍" },
          { key: "crustory/wide/pizza", alt: "8인치 1인 피자 메뉴 화면", caption: "피자 메뉴" },
        ],
      },
      {
        id: "admin",
        title: "관리자 콘솔",
        status: "live",
        summary:
          "개발자 도움 없이 운영자가 상품·배너·공지·피자 메뉴를 직접 관리합니다. 방문자 통계와 카카오 알림톡 템플릿도 같은 콘솔에서 다룹니다.",
        features: [
          "상품 공개·추천·재고 관리",
          "배너 이미지 자르기와 노출 관리",
          "GA4 기반 방문자 통계",
          "카카오 알림톡 발송",
        ],
        images: [
          {
            key: "crustory/wide/admin-products",
            alt: "관리자 콘솔의 상품 관리 화면",
            caption: "상품 관리 (운영 매뉴얼 화면 — 빨간 번호는 매뉴얼의 안내 표시)",
          },
          {
            key: "crustory/wide/admin-pizza",
            alt: "관리자 콘솔의 피자 메뉴 관리 화면",
            caption: "피자 메뉴 관리 (운영 매뉴얼 화면)",
          },
        ],
      },
      {
        id: "app",
        title: "안드로이드 앱",
        status: "in-development",
        summary:
          "웹사이트를 감싼 Capacitor 기반 안드로이드 앱입니다. 시작 화면, 오프라인 안내, 푸시 알림을 더했습니다.",
      },
    ],
    links: [{ id: "crustory_site", label: "crustory.co.kr", href: "https://www.crustory.co.kr" }],
  },
];

export function getProjects(): PortfolioProject[] {
  return PROJECTS;
}

export function getProject(slug: string | undefined): PortfolioProject | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}

/** 상세 페이지 아래의 이전/다음 이동용. 끝에서는 처음으로 돈다 */
export function getAdjacentProjects(slug: string): { prev: PortfolioProject; next: PortfolioProject } {
  const index = PROJECTS.findIndex((project) => project.slug === slug);
  const count = PROJECTS.length;
  return {
    prev: PROJECTS[(index - 1 + count) % count],
    next: PROJECTS[(index + 1) % count],
  };
}

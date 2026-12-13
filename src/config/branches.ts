
export type BranchHours = {
  day: string; // "월~토" | "일"
  open: string; // "10:00"
  close: string; // "22:00" (휴무면 open=close="-")
};

export type BranchDirector = {
  name: string; // "신 예 나"
  title?: string; // "대표원장"
  photo?: string; // "/branches/dunchon/director.jpg" (대표 1장, 하위 호환용)
  photos?: string[]; // 자료 추가되면 이 배열에 더 넣으면 됨(0-11-7-1)
  quote?: string; // 대표원장 한마디
  bio?: string[]; // 이력·자격 목록(한국어 원문, 번역 키가 없는 지점의 기본값으로 사용)
  bioIsSample?: boolean; // true면 bio가 실제 확인 전 샘플 문구 — main 머지 금지(0-11-7-4)
  greetingPhoto?: string; // 0-20-2-2: 대표원장 한마디 섹션 사진. 헤드라인·본문은 i18nKey 네임스페이스(messages)에서 가져옴
  careerPhoto?: string; // 0-20-2-3: 이력·자격 섹션 사진
};

export type BranchHands = {
  media: string[]; // 손 사진/영상 경로. 비어 있으면 브랜드 손 스케치를 기본값으로 표시(0-21-1)
  caption?: string;
  // 0-20-2-4: 둔촌점처럼 실사가 준비된 지점의 손 섹션 배치(손 문안 A안 아래 bridge→main→pinky 순서).
  // 이 필드들이 있으면 위 media/caption 대신 이 레이아웃을 쓴다.
  bridge?: string; // 얼굴→손 연결 컷
  main?: string; // 두 손 메인(새끼손가락 보이는 컷), 세로 원본
  mainSquare?: string; // PC용 정사각 크롭(같은 사진)
  pinky?: string; // 새끼손가락 확대(스크롤 줌인), 설명은 HandStory.pinkyCaption
  texture?: string; // 보조 컷(질감)
};

export type BranchInstagram = {
  label: string; // "대표원장" | "부원장" 등 표시용
  handle: string; // "wemd_dunchon" (@ 없이)
  role: "director" | "vice" | "branch";
};

export type BranchSocials = {
  instagram?: BranchInstagram[]; // 순서 = 표시 순서
  kakaoChannel?: string; // 지점 카카오 채널 홈 URL
  naverBlog?: string;
  youtube?: string;
};

// 0-10c: 지점 사업자 표기(푸터)와 개인정보 보호책임자(지점 처리방침 제8조).
// 새 지점이 생기면 이 두 칸만 그 지점 값으로 채우면 됨(본사 직영이면 생략 가능 — 본사 표기 따름).
export type BranchBusiness = {
  name: string; // "위엠디에스테틱 둔촌본점"
  owner: string; // "신예나"
  regNo: string; // 사업자등록번호
};

export type BranchPrivacyOfficer = {
  name: string;
  title?: string; // "원장"
  phone: string;
  email: string;
};

export type Branch = {
  slug: string;
  name: string;
  short?: string;
  address?: string;
  phone?: string;
  hours?: string; // 화면에 바로 쓰는 문자열(기존 호환용)
  mapUrl?: string; // 네이버 지도(기존 호환용, naverMapUrl과 동일 값 유지)

  status: "open" | "coming";

  // 예약/상담 — 지점별로 분리(0-11-3)
  bookingUrl?: string;
  consultUrl?: string;
  naverMapUrl?: string;
  kakaoMapUrl?: string;

  // 영업시간(요일별) — 화면 표용. 없으면 hours 문자열만 사용.
  businessHours?: BranchHours[];
  holidayNote?: string;
  parking?: boolean; // true면 BranchDetail.parkingSupport(번역됨) 노출(0-20-2-6)

  // 추가 필드
  photos?: string[];
  director?: BranchDirector;
  hands?: BranchHands;
  mapEmbedUrl?: string; // iframe용 embed URL (있으면 최우선 사용)
  // 0-20-2-2: 대표원장 한마디 섹션 헤드라인·본문, 이력(bio)을 messages의 이 네임스페이스에서 가져옴.
  // 없으면 director.bio(한국어 원문)만 쓰고 한마디 섹션은 숨김.
  i18nKey?: string;

  // 이 지점의 대표 관리 4개(programs 데이터의 slug를 재사용, 새 문구 작성 금지)
  featuredPrograms?: string[];
  // 지점별 가격이 다를 경우만 채움(프로그램 slug -> priceOnce). 비우면 기본가.
  priceOverrides?: Record<string, number>;

  // 0-14: 지점별 SNS. 값이 없는 항목은 화면에서 자동으로 숨김.
  socials?: BranchSocials;

  // 0-10c: 지점 처리방침·푸터 사업자 표기용. 본사 직영 지점은 생략하면 본사 표기를 따름.
  business?: BranchBusiness;
  privacyOfficer?: BranchPrivacyOfficer;
};

export const BRANCHES: Branch[] = [
  {
    slug: "dunchon",
    name: "위엠디에스테틱 본점",
    short: "본사 직영점, 둔촌동역 4번 출구 도보 2분",
    address: "서울특별시 강동구 양재대로 1371, 둔촌빌딩 307호",
    phone: "02-6959-8989",
    hours: "월~토 10:00 - 22:00 (일요일 휴무 · 공휴일은 별도 공지)",
    mapUrl: "https://naver.me/Gal4wfkv",

    status: "open",

    bookingUrl:
      "https://map.naver.com/p/entry/place/1063607602?placePath=/ticket?entry=plt&fromPanelNum=1&additionalHeight=76&timestamp=202601231203&locale=ko&svcName=map_pcv5&from=map&fromPanelNum=1&additionalHeight=76&timestamp=202601231203&locale=ko&svcName=map_pcv5&searchType=place&lng=127.1360654&lat=37.5287128&c=15.00,0,0,0,dh",
    consultUrl: "https://pf.kakao.com/_aLvhX/chat",
    naverMapUrl: "https://naver.me/Gal4wfkv",
    // kakaoMapUrl: 값 받기 전까지 비움 — 화면에서는 버튼 자체를 숨김(0-11-6 질문 항목)

    businessHours: [
      { day: "월~토", open: "10:00", close: "22:00" },
      { day: "일", open: "-", close: "-" },
    ],
    holidayNote: "공휴일은 별도 공지",
    parking: true,

    photos: [
      "/branches/dunchon/01.jpg",
      "/branches/dunchon/02.jpg",
      "/branches/dunchon/03.jpg",
      "/branches/dunchon/04.jpg",
    ],

    i18nKey: "BranchDunchon",

    director: {
      name: "신 예 나",
      title: "대표원장",
      photo: "/branches/dunchon/director-hero.jpg",
      photos: ["/branches/dunchon/director-hero.jpg"],
      quote: "15년 경력으로 고객님만의 황금비율을 찾아드립니다.",
      greetingPhoto: "/branches/dunchon/director-greeting.jpg",
      careerPhoto: "/branches/dunchon/director-career.jpg",
      bio: [
        "뷰티디자인과 졸업",
        "약손명가 전 원장",
        "결이고은 전 원장",
        "개인샵 4년 운영",
        "현 위엠디 에스테틱 대표원장",
      ],
      bioIsSample: false,
    },

    hands: {
      media: [],
      bridge: "/branches/dunchon/director-hands-bridge.jpg",
      main: "/branches/dunchon/hands-main.jpg",
      mainSquare: "/branches/dunchon/hands-main-square.jpg",
      pinky: "/branches/dunchon/hands-pinky.jpg",
      texture: "/branches/dunchon/hands-texture.jpg",
    },

    featuredPrograms: ["face-vline", "face-slimming", "face-balance", "wedding", "wellness-group"],
    priceOverrides: {},

    socials: {
      instagram: [
        { label: "대표원장", handle: "wemd_dunchon", role: "director" },
        { label: "부원장", handle: "wemd_goeun", role: "vice" },
      ],
      kakaoChannel: "https://pf.kakao.com/_aLvhX",
    },

    business: {
      name: "위엠디에스테틱 둔촌본점",
      owner: "신예나",
      regNo: "855-38-00965",
    },
    privacyOfficer: {
      name: "신예나",
      title: "원장",
      phone: "010-2115-6959",
      email: "admin@wemdibs.com",
    },

    // mapEmbedUrl: "https://www.google.com/maps?q=...&output=embed",
  },

  {
    slug: "jamsil",
    name: "위엠디에스테틱 잠실점",
    short: "잠실역 도보 5분, 프리미엄 샵",
    address: "준비중",
    status: "coming",
  },

  {
    slug: "yongsan",
    name: "위엠디에스테틱 한남점",
    short: "한강진역 도보 8분, 프리미엄 샵",
    address: "준비중",
    status: "coming",
  },
];

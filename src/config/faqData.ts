// /faq 페이지 전용 데이터.
// 프로그램별 steps/가격/시간은 각 *CareClient.tsx의 값과 동일하게 수기로 맞춰둔 것.
// (출처: src/app/{face,body,custom,skin}/*CareClient.tsx — 2026-12-09 기준)
// 효과·통증·「경락」 비교, 주차처럼 사이트에 근거 없는 질문은 만들지 않음(Q1·Q2 답 오면 추가).

export type FaqProgram = {
  slug: string;
  titleKo: string;
  durationMin: number;
  priceOnce: number;
  priceTen: number;
  steps: string[];
  // face-slimming처럼 이미 확정된 FAQ가 있으면 그대로 사용(새로 만들지 않음)
  customFaqs?: { q: string; a: string }[];
};

export type FaqCategory = {
  key: string;
  label: string;
  basePath: "/face" | "/body" | "/custom" | "/skin";
  programs: FaqProgram[];
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    key: "face",
    label: "얼굴 관리",
    basePath: "/face",
    programs: [
      {
        slug: "face-slimming",
        titleKo: "작은 얼굴 관리",
        durationMin: 80,
        priceOnce: 150000,
        priceTen: 120000,
        steps: ["클렌징", "어깨·목 (데콜테)", "두피", "탄력 관리", "골선 관리", "팩", "마무리"],
        customFaqs: [
          {
            q: "작은 얼굴 관리는 어떤 관리인가요?",
            a: "얼굴만이 아니라 어깨·목(데콜테)과 두피까지 함께 풀고, 탄력 관리와 골선 관리로 얼굴선을 정돈하는 80분 관리입니다.",
          },
          {
            q: "관리는 어떤 순서로 진행되나요?",
            a: "클렌징, 어깨·목(데콜테), 두피, 탄력 관리, 골선 관리, 팩, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
          },
          {
            q: "어떤 분께 맞는 관리인가요?",
            a: "사각턱이나 광대가 고민이신 분, 수술 없이 부드러운 얼굴형을 원하시는 분께 맞습니다.",
          },
          {
            q: "시간과 가격은 어떻게 되나요?",
            a: "관리 시간은 80분이며, 정상가 150,000원 · 회원가 120,000원입니다(VAT 포함).",
          },
          {
            q: "어디에서 받을 수 있나요?",
            a: "강동구 둔촌동역에서 1분 거리인 위엠디 에스테틱 본점에서 받을 수 있습니다.",
          },
        ],
      },
      {
        slug: "facial-lifting",
        titleKo: "얼굴 리프팅 관리",
        durationMin: 60,
        priceOnce: 110000,
        priceTen: 90000,
        steps: ["클렌징", "어깨·목 (데콜테)", "두피", "탄력관리", "팩", "마무리"],
      },
      {
        slug: "face-vline",
        titleKo: "얼굴 V라인 관리",
        durationMin: 70,
        priceOnce: 130000,
        priceTen: 110000,
        steps: ["클렌징", "데콜테", "두피", "페이스 라인 관리", "팩", "마무리"],
      },
      {
        slug: "face-balance",
        titleKo: "얼굴 균형 관리",
        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "골선 테라피", "비대칭 밸런스 관리", "팩", "마무리"],
      },
      {
        slug: "wedding",
        titleKo: "웨딩 관리",
        durationMin: 110,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "데콜테", "얼굴 리프팅", "골선 관리", "탄력 관리", "두피", "팩", "마무리"],
      },
    ],
  },
  {
    key: "body",
    label: "바디 관리",
    basePath: "/body",
    programs: [
      {
        slug: "body-upper",
        titleKo: "상체 관리",
        durationMin: 50,
        priceOnce: 130000,
        priceTen: 110000,
        steps: ["등 크림", "팔 크림", "어깨·목", "두피", "마무리"],
      },
      {
        slug: "body-lower",
        titleKo: "하체 관리",
        durationMin: 50,
        priceOnce: 130000,
        priceTen: 110000,
        steps: ["하체 라인 관리", "하체 근막 관리", "지방 분해 관리", "마무리"],
      },
      {
        slug: "body-sline",
        titleKo: "S라인 관리",
        durationMin: 100,
        priceOnce: 190000,
        priceTen: 170000,
        steps: ["등 크림", "팔 크림", "어깨·목", "두피 관리", "하체 라인 or 하체 근막 관리(지방 분해 관리)", "마무리"],
      },
      {
        slug: "round-shoulder",
        titleKo: "라운드 숄더 관리",
        durationMin: 70,
        priceOnce: 150000,
        priceTen: 130000,
        steps: ["등 크림", "어깨·목", "가슴 근막", "승모근 이완", "두피", "마무리"],
      },
    ],
  },
  {
    key: "custom",
    label: "집중 관리",
    basePath: "/custom",
    programs: [
      {
        slug: "apple-hip",
        titleKo: "애플 힙 관리",
        durationMin: 60,
        priceOnce: 120000,
        priceTen: 100000,
        steps: ["하체 밸런스 관리", "골반 집중 관리", "등 기립근 관리", "마무리(힙 크림 관리)"],
      },
      {
        slug: "runner-recovery",
        titleKo: "러닝 후 관리",
        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "등 크림", "애플 힙 관리", "종아리 관리", "어깨·목 관리(데콜테)", "두피", "탄력 관리", "마무리"],
      },
      {
        slug: "golf",
        titleKo: "골프 관리",
        durationMin: 60,
        priceOnce: 120000,
        priceTen: 100000,
        steps: ["애플 힙 관리", "등 크림 관리", "어깨·목(데콜테)"],
      },
    ],
  },
  {
    key: "skin",
    label: "스킨 솔루션",
    basePath: "/skin",
    programs: [
      {
        slug: "moisture",
        titleKo: "수분 채움",
        durationMin: 60,
        priceOnce: 100000,
        priceTen: 70000,
        steps: ["클렌징", "데콜테", "물방울 관리", "맞춤 팩"],
      },
      {
        slug: "trouble",
        titleKo: "트러블 케어",
        durationMin: 70,
        priceOnce: 130000,
        priceTen: 100000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "AC 케어", "피부 맞춤 앰플", "맞춤 팩"],
      },
      {
        slug: "glow",
        titleKo: "광채 채움",
        durationMin: 70,
        priceOnce: 150000,
        priceTen: 120000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "물방울 관리", "맞춤 팩"],
      },
      {
        slug: "ampoule",
        titleKo: "앰플 부스팅",
        durationMin: 80,
        priceOnce: 200000,
        priceTen: 170000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "MTS 앰플 침투", "맞춤 팩"],
      },
    ],
  },
];

// 이용 안내 — 사이트에 이미 있는 사실만(영업시간/주소/예약 방법/회원권 3종)
export const FAQ_GENERAL = {
  key: "info",
  label: "이용 안내",
  faqs: [
    {
      q: "영업시간이 어떻게 되나요?",
      a: "월~토 10:00 - 22:00이며, 일요일은 휴무입니다. 공휴일 운영은 별도로 공지됩니다.",
    },
    {
      q: "본점은 어디에 있나요?",
      a: "서울특별시 강동구 양재대로 1371, 둔촌빌딩 307호 위엠디 에스테틱 본점입니다. 전화 02-6959-8989.",
    },
    {
      q: "예약은 어떻게 하나요?",
      a: "네이버 예약으로 받고 있습니다. 각 프로그램 페이지의 '예약하기' 버튼을 누르면 네이버 예약 페이지로 바로 이동합니다.",
    },
    {
      q: "회원권 종류가 궁금해요.",
      a: "Classic 50 Membership(500,000원, 사용 기한 3개월), Premium 110 Membership(1,000,000원, 10% 추가 적립으로 총 110만원 사용 가능, 사용 기한 6개월), Royal 220 Membership(2,000,000원, 10% 추가 적립으로 총 220만원 사용 가능·프리미엄 화장품 증정, 사용 기한 12개월) 3종이 있습니다. 회원권은 결제일 기준 사용 기한이 적용되며, 자세한 사용 조건은 방문 상담 시 안내해 드립니다.",
    },
  ],
};

function formatKRW(n: number) {
  return `${n.toLocaleString("ko-KR")}원`;
}

// 프로그램별 FAQ: customFaqs가 있으면 그대로, 없으면 steps/시간/가격에서
// 두 개(순서, 시간과 가격)를 똑같은 규칙으로 만들어 화면·JSON-LD가 항상 같은 문구를 쓰게 한다.
export function getProgramFaqs(p: FaqProgram): { q: string; a: string }[] {
  if (p.customFaqs) return p.customFaqs;

  return [
    {
      q: `${p.titleKo}는 어떤 순서로 진행되나요?`,
      a: `${p.steps.join(", ")} 순서로 진행합니다. 관리 시간은 ${p.durationMin}분이며, 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.`,
    },
    {
      q: "시간과 가격은 어떻게 되나요?",
      a: `관리 시간은 ${p.durationMin}분이며, 정상가 ${formatKRW(p.priceOnce)} · 회원가 ${formatKRW(p.priceTen)}입니다(VAT 포함).`,
    },
  ];
}

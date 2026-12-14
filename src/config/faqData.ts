// FAQ 데이터 — 모든 프로그램 FAQ의 유일한 원본 (0-6-3).
// ①②번 문구는 지시서 0-6-4 확정본 글자 그대로(지어내지 않음).
// ③(시간과 가격)은 숫자를 직접 쓰지 않고 durationMin/priceOnce/priceTen에서 만든다.
// ④⑤는 모든 프로그램 공통 문구(영업시간/주소는 branches.ts와 동일한 사실).

export type FaqProgram = {
  slug: string;
  titleKo: string;
  durationMin: number;
  priceOnce: number;
  priceTen: number;
  steps: string[];
  // ① "~는 어떤 관리인가요?" 질문·답 (확정본 문구). customFaqs를 쓰는 프로그램은 생략
  faq1?: { q: string; a: string };
  // ② "관리는 어떤 순서로 진행되나요?" 답 (확정본 문구). customFaqs를 쓰는 프로그램은 생략
  faq2a?: string;
  // 작은 얼굴 관리처럼 이미 확정된 FAQ 세트가 있으면 전체를 그대로 사용(①②③④⑤ 생성 안 함)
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
        durationMin: 70,
        priceOnce: 150000,
        priceTen: 120000,
        steps: ["클렌징", "어깨·목 (데콜테)", "두피", "탄력 관리", "골선 관리", "팩", "마무리"],
        customFaqs: [
          {
            q: "작은 얼굴 관리는 어떤 관리인가요?",
            a: "얼굴만이 아니라 어깨·목(데콜테)과 두피까지 함께 풀고, 탄력 관리와 골선 관리로 얼굴선을 정돈하는 70분 관리입니다.",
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
            a: "관리 시간은 70분이며, 정상가 150,000원 · 회원가 120,000원입니다(VAT 포함).",
          },
          {
            q: "어디에서 받을 수 있나요?",
            a: "강동구 둔촌동역에서 1분 거리인 위엠디 에스테틱 본점에서 받을 수 있습니다.",
          },
          // 6번째: 0-6-4 지시대로 공통 질문 중 "예약과 상담"만 추가
          // 0-18-3: 실제 화면 문구는 messages/*.json의 FaqPrograms["face-slimming"]로 옮김(5개 언어).
          // 이 customFaqs 배열은 더 이상 렌더링에 쓰이지 않지만, 참고용 원본으로 남겨둔다.
          {
            q: "예약과 상담은 어떻게 하나요?",
            a: "네이버 예약에서 원하시는 시간을 신청하실 수 있고, 궁금한 점은 카카오톡 채널로 편하게 상담하실 수 있습니다. 영업시간은 평일 10:00-21:00 · 토요일 10:00-17:00이며 일요일은 쉽니다(공휴일은 별도 공지).",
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
        faq1: {
          q: "얼굴 리프팅 관리는 어떤 관리인가요?",
          a: "클렌징 후 어깨·목(데콜테)과 두피를 먼저 풀고, 얼굴 탄력 관리와 팩으로 마무리하는 60분 얼굴 관리입니다.",
        },
        faq2a:
          "클렌징, 어깨·목(데콜테), 두피, 탄력 관리, 팩, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "face-vline",
        titleKo: "얼굴 V라인 관리",
        durationMin: 70,
        priceOnce: 130000,
        priceTen: 110000,
        steps: ["클렌징", "데콜테", "두피", "페이스 라인 관리", "팩", "마무리"],
        faq1: {
          q: "얼굴 V라인 관리는 어떤 관리인가요?",
          a: "데콜테와 두피를 함께 풀고, 페이스 라인 관리에 시간을 들이는 70분 얼굴 관리입니다.",
        },
        faq2a:
          "클렌징, 데콜테, 두피, 페이스 라인 관리, 팩, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "face-balance",
        titleKo: "얼굴 균형 관리",
        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "골선 테라피", "비대칭 밸런스 관리", "팩", "마무리"],
        faq1: {
          q: "얼굴 균형 관리는 어떤 관리인가요?",
          a: "골선 테라피와 얼굴 좌우 밸런스 관리에 시간을 들이는 120분 얼굴 관리입니다.",
        },
        faq2a:
          "클렌징, 골선 테라피, 비대칭 밸런스 관리, 팩, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "wedding",
        titleKo: "웨딩 관리",
        durationMin: 110,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "데콜테", "얼굴 리프팅", "골선 관리", "탄력 관리", "두피", "팩", "마무리"],
        faq1: {
          q: "웨딩 관리는 어떤 관리인가요?",
          a: "결혼식이나 웨딩 촬영을 앞둔 분을 위한 110분 관리로, 데콜테, 얼굴 리프팅, 골선 관리, 탄력 관리, 두피 관리를 한 번에 받습니다.",
        },
        faq2a:
          "클렌징, 데콜테, 얼굴 리프팅, 골선 관리, 탄력 관리, 두피, 팩, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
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
        faq1: {
          q: "상체 관리는 어떤 관리인가요?",
          a: "등과 팔을 크림으로 관리하고 어깨·목과 두피까지 함께 푸는 50분 상체 관리입니다.",
        },
        faq2a:
          "등 크림, 팔 크림, 어깨·목, 두피, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "body-lower",
        titleKo: "하체 관리",
        durationMin: 50,
        priceOnce: 130000,
        priceTen: 110000,
        steps: ["하체 라인 관리", "하체 근막 관리", "지방 분해 관리", "마무리"],
        faq1: {
          q: "하체 관리는 어떤 관리인가요?",
          a: "하체 라인 관리, 하체 근막 관리, 지방 분해 관리로 구성된 50분 하체 관리입니다.",
        },
        faq2a:
          "하체 라인 관리, 하체 근막 관리, 지방 분해 관리, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "body-sline",
        titleKo: "S라인 관리",
        durationMin: 100,
        priceOnce: 190000,
        priceTen: 170000,
        steps: ["등 크림", "팔 크림", "어깨·목", "두피 관리", "하체 라인 or 하체 근막 관리(지방 분해 관리)", "마무리"],
        faq1: {
          q: "S라인 관리는 어떤 관리인가요?",
          a: "등·팔·어깨·목·두피의 상체 관리와 하체 관리를 함께 받는 100분 전신 관리입니다.",
        },
        faq2a:
          "등 크림, 팔 크림, 어깨·목, 두피 관리, 하체 라인 또는 하체 근막 관리(지방 분해 관리), 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "round-shoulder",
        titleKo: "라운드 숄더 관리",
        durationMin: 70,
        priceOnce: 150000,
        priceTen: 130000,
        steps: ["등 크림", "어깨·목", "가슴 근막", "승모근 이완", "두피", "마무리"],
        faq1: {
          q: "라운드 숄더 관리는 어떤 관리인가요?",
          a: "등, 어깨·목, 가슴 근막, 승모근 주변을 차례로 풀고 두피 관리로 마무리하는 70분 상체 집중 관리입니다.",
        },
        faq2a:
          "등 크림, 어깨·목, 가슴 근막, 승모근 이완, 두피, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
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
        faq1: {
          q: "애플 힙 관리는 어떤 관리인가요?",
          a: "하체 밸런스, 골반 주변, 등 기립근을 관리하고 힙 크림 관리로 마무리하는 60분 관리입니다.",
        },
        faq2a:
          "하체 밸런스 관리, 골반 집중 관리, 등 기립근 관리, 힙 크림 관리(마무리) 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "runner-recovery",
        titleKo: "러닝 후 관리",
        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,
        steps: ["클렌징", "등 크림", "애플 힙 관리", "종아리 관리", "어깨·목 관리(데콜테)", "두피", "탄력 관리", "마무리"],
        faq1: {
          q: "러닝 후 관리는 어떤 관리인가요?",
          a: "러닝·조깅 같은 운동 뒤에 얼굴과 바디를 함께 관리하는 120분 프로그램입니다. 등, 힙, 종아리, 어깨·목(데콜테), 두피, 얼굴 탄력 관리까지 포함됩니다.",
        },
        faq2a:
          "클렌징, 등 크림, 애플 힙 관리, 종아리 관리, 어깨·목(데콜테), 두피, 탄력 관리, 마무리 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "golf",
        titleKo: "골프 관리",
        durationMin: 60,
        priceOnce: 120000,
        priceTen: 100000,
        steps: ["애플 힙 관리", "등 크림 관리", "어깨·목(데콜테)"],
        faq1: {
          q: "골프 관리는 어떤 관리인가요?",
          a: "라운딩 전후에 받기 좋은 60분 관리로, 힙, 등, 어깨·목(데콜테)을 중심으로 관리합니다.",
        },
        faq2a:
          "애플 힙 관리, 등 크림 관리, 어깨·목(데콜테) 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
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
        faq1: {
          q: "수분 채움은 어떤 관리인가요?",
          a: "건조한 피부를 위한 60분 보습 관리로, 클렌징 후 데콜테, 물방울 관리, 맞춤 팩 순서로 진행합니다.",
        },
        faq2a:
          "클렌징, 데콜테, 물방울 관리, 맞춤 팩 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "trouble",
        titleKo: "트러블 케어",
        durationMin: 70,
        priceOnce: 130000,
        priceTen: 100000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "AC 케어", "피부 맞춤 앰플", "맞춤 팩"],
        faq1: {
          q: "트러블 케어는 어떤 관리인가요?",
          a: "피지와 묵은 각질이 고민인 피부를 위한 70분 관리로, 딥 클렌징, 얼굴 수기 관리, AC 케어, 피부 맞춤 앰플, 맞춤 팩으로 구성됩니다.",
        },
        faq2a:
          "클렌징, 딥 클렌징, 데콜테, 얼굴 수기 관리, AC 케어, 피부 맞춤 앰플, 맞춤 팩 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "glow",
        titleKo: "광채 채움",
        durationMin: 70,
        priceOnce: 150000,
        priceTen: 120000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "물방울 관리", "맞춤 팩"],
        faq1: {
          q: "광채 채움은 어떤 관리인가요?",
          a: "피부결과 톤을 가꾸는 70분 관리로, 딥 클렌징, 얼굴 수기 관리, 물방울 관리, 맞춤 팩으로 구성됩니다.",
        },
        faq2a:
          "클렌징, 딥 클렌징, 데콜테, 얼굴 수기 관리, 물방울 관리, 맞춤 팩 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
      {
        slug: "ampoule",
        titleKo: "앰플 부스팅",
        durationMin: 80,
        priceOnce: 200000,
        priceTen: 170000,
        steps: ["클렌징", "딥 클렌징", "데콜테", "MTS 앰플 침투", "맞춤 팩"],
        faq1: {
          q: "앰플 부스팅은 어떤 관리인가요?",
          a: "MTS로 앰플의 유효 성분을 피부에 전달하는 80분 집중 관리입니다. 딥 클렌징과 데콜테 관리 후 MTS 앰플 침투, 맞춤 팩으로 마무리합니다.",
        },
        faq2a:
          "클렌징, 딥 클렌징, 데콜테, MTS 앰플 침투, 맞춤 팩 순서로 진행합니다. 컨디션에 따라 순서와 구성이 일부 달라질 수 있습니다.",
      },
    ],
  },
];

// 0-18-3: 문구는 전부 src/messages/*.json의 "Faq"(공통 문구) · "FaqPrograms"(프로그램별 ①번 문답,
// 작은 얼굴 관리는 전체 세트) 네임스페이스로 옮김. 이 파일은 숫자(시간·가격)·slug 조회용 구조만 남긴다.
// ko 문구는 messages/ko.json에 기존 화면 그대로 옮겨져 있어 결과는 바뀌지 않는다(0-18-2 회귀 없음).

function formatKRW(n: number) {
  return `${n.toLocaleString("ko-KR")}원`;
}

type TFunc = {
  (key: string, params?: Record<string, string | number>): string;
  raw: (key: string) => any;
};

// 프로그램별 FAQ: FaqPrograms[slug]가 배열이면 그대로(작은 얼굴 관리),
// {q1}만 있으면 ①②③④⑤를 공통 문구 + 번역된 steps/가격으로 만든다.
export function getProgramFaqs(
  p: FaqProgram,
  steps: string[],
  tFaq: TFunc,
  tFaqPrograms: TFunc
): { q: string; a: string }[] {
  const data = tFaqPrograms.raw(p.slug);
  if (Array.isArray(data)) return data;
  if (!data?.q1) return [];

  return [
    data.q1,
    {
      q: tFaq("common.q2Question"),
      a: tFaq("common.q2AnswerTemplate", { steps: steps.join(tFaq("common.listSeparator")) }),
    },
    {
      q: tFaq("common.q3Question"),
      a: tFaq("common.q3AnswerTemplate", {
        min: p.durationMin,
        once: formatKRW(p.priceOnce),
        ten: formatKRW(p.priceTen),
      }),
    },
    tFaq.raw("common.q4"),
    tFaq.raw("common.q5"),
  ];
}

// slug 하나로 바로 찾기(프로그램 페이지에서 사용) — 사이트 전체에서 slug는 겹치지 않는다.
export function getFaqsBySlug(
  slug: string,
  steps: string[],
  tFaq: TFunc,
  tFaqPrograms: TFunc
): { q: string; a: string }[] | undefined {
  for (const cat of FAQ_CATEGORIES) {
    const p = cat.programs.find((x) => x.slug === slug);
    if (p) return getProgramFaqs(p, steps, tFaq, tFaqPrograms);
  }
  return undefined;
}

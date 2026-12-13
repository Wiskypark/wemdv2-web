// 지점 랜딩 페이지의 "대표 관리"/"전체 가격표"용 조회 테이블(0-11-2-4, 0-12-3).
// 이름·구성·소요시간·가격·설명은 각 카테고리 클라이언트 파일의 실제 값을 그대로 옮긴 것이며
// 새로 만든 문구가 아님. 원본: src/app/{face,body,custom,skin}/*CareClient.tsx.
export type ProgramCatalogEntry = {
  slug: string;
  titleKo: string;
  category: "face" | "body" | "custom" | "skin" | "wellness";
  durationMin: number;
  priceOnce: number;
  priceTen: number;
  steps: string[];
  introBody: string;
  href: string;
};

function entry(
  category: ProgramCatalogEntry["category"],
  e: Omit<ProgramCatalogEntry, "category" | "href">
): ProgramCatalogEntry {
  return { ...e, category, href: `/${category}?p=${e.slug}` };
}

export const PROGRAM_CATALOG: Record<string, ProgramCatalogEntry> = Object.fromEntries(
  [
    entry("face", {
      slug: "face-slimming",
      titleKo: "작은 얼굴 관리",
      durationMin: 80,
      priceOnce: 150000,
      priceTen: 120000,
      steps: ["클렌징", "어깨·목 (데콜테)", "두피", "탄력 관리", "골선 관리", "팩", "마무리"],
      introBody:
        "WeMD만의 독창적인 골선 테라피로 수술 없이 자연스럽게 얼굴형을 다듬어 동안 이미지와 다운사이징 효과를 연출합니다.",
    }),
    entry("face", {
      slug: "facial-lifting",
      titleKo: "얼굴 리프팅 관리",
      durationMin: 60,
      priceOnce: 110000,
      priceTen: 90000,
      steps: ["클렌징", "어깨·목 (데콜테)", "두피", "탄력관리", "팩", "마무리"],
      introBody: "수술 없이 자연스러운 리프팅 전문가의 섬세한 테크닉으로 고객님의 세련되고 정제된 인상을 만들어 드립니다.",
    }),
    entry("face", {
      slug: "face-vline",
      titleKo: "얼굴 V라인 관리",
      durationMin: 70,
      priceOnce: 130000,
      priceTen: 110000,
      steps: ["클렌징", "데콜테", "두피", "페이스 라인 관리", "팩", "마무리"],
      introBody: "얼굴 윤곽과 밸런스를 고려한 WeMD만의 테크닉으로 더욱 또렷하고 자연스러운 V라인을 완성하는 프리미엄 프로그램입니다.",
    }),
    entry("face", {
      slug: "face-balance",
      titleKo: "얼굴 균형 관리",
      durationMin: 120,
      priceOnce: 200000,
      priceTen: 180000,
      steps: ["클렌징", "골선 테라피", "비대칭 밸런스 관리", "팩", "마무리"],
      introBody: "얼굴과 골반의 황금비율까지 고려한 골선 테라피로 전체적인 얼굴과 체형의 균형을 조화롭게 완성합니다.",
    }),
    entry("face", {
      slug: "wedding",
      titleKo: "웨딩 관리",
      durationMin: 110,
      priceOnce: 200000,
      priceTen: 180000,
      steps: ["클렌징", "데콜테", "얼굴 리프팅", "골선 관리", "탄력 관리", "두피", "팩", "마무리"],
      introBody: "결혼식과 촬영을 앞둔 고객을 위한 프리미엄 프로그램으로 얼굴 라인과 탄력, 전체적인 인상을 가장 아름답게 완성해드립니다.",
    }),
    entry("body", {
      slug: "body-upper",
      titleKo: "상체 관리",
      durationMin: 50,
      priceOnce: 130000,
      priceTen: 110000,
      steps: ["등 크림", "팔 크림", "어깨·목", "두피", "마무리"],
      introBody: "등, 어깨, 목, 팔을 섬세하게 케어하여 수술 없이도 상체 라인을 자연스럽게 정리하고 탄력 있고 균형 있는 라인을 만들어드립니다.",
    }),
    entry("body", {
      slug: "body-lower",
      titleKo: "하체 관리",
      durationMin: 50,
      priceOnce: 130000,
      priceTen: 110000,
      steps: ["하체 라인 관리", "하체 근막 관리", "지방 분해 관리", "마무리"],
      introBody: "하체 라인을 섬세하게 관리하여 수술 없이도 자연스럽고 아름다운 하체 라인을 연출하고 탄력을 만들어드립니다.",
    }),
    entry("body", {
      slug: "body-sline",
      titleKo: "S라인 관리",
      durationMin: 100,
      priceOnce: 190000,
      priceTen: 170000,
      steps: ["등 크림", "팔 크림", "어깨·목", "두피 관리", "하체 라인 or 하체 근막 관리(지방 분해 관리)", "마무리"],
      introBody: "상체와 하체의 탄력과 라인을 함께 관리하여 수술 없이도 자연스러운 S라인을 연출하고 탄력을 개선해드립니다.",
    }),
    entry("body", {
      slug: "round-shoulder",
      titleKo: "라운드 숄더 관리",
      durationMin: 70,
      priceOnce: 150000,
      priceTen: 130000,
      steps: ["등 크림", "어깨·목", "가슴 근막", "승모근 이완", "두피", "마무리"],
      introBody: "굽고 말린 어깨 주변의 긴장을 섬세하게 관리하여 균형 있고 자연스러운 상체 라인을 만드는 집중 프로그램입니다.",
    }),
    entry("custom", {
      slug: "apple-hip",
      titleKo: "애플 힙 관리",
      durationMin: 60,
      priceOnce: 120000,
      priceTen: 100000,
      steps: ["하체 밸런스 관리", "골반 집중 관리", "등 기립근 관리", "마무리(힙 크림 관리)"],
      introBody: "골반을 바로 잡아 허리·힙·다리 라인을 고르게 정리하고, 하체 전체의 밸런스와 탄탄한 힙 라인을 만들어드립니다.",
    }),
    entry("custom", {
      slug: "runner-recovery",
      titleKo: "러닝 후 관리",
      durationMin: 120,
      priceOnce: 200000,
      priceTen: 180000,
      steps: ["클렌징", "등 크림", "애플 힙 관리", "종아리 관리", "어깨·목 관리(데콜테)", "두피", "탄력 관리", "마무리"],
      introBody: "런닝 후 얼굴 라인과 전신 밸런스가 무너지는 원인을 고려하여 얼굴과 바디를 동시에 관리해드리는 프리미엄 프로그램입니다.",
    }),
    entry("custom", {
      slug: "golf",
      titleKo: "골프 관리",
      durationMin: 60,
      priceOnce: 120000,
      priceTen: 100000,
      steps: ["애플 힙 관리", "등 크림 관리", "어깨·목(데콜테)"],
      introBody: "라운딩 전·후 사용이 많은 상체, 어깨, 등 라인의 긴장감을 부드럽게 가다듬어 플레이로 흐트러진 신체 밸런스를 자연스럽게 회복해드립니다.",
    }),
    entry("skin", {
      slug: "moisture",
      titleKo: "수분 채움",
      durationMin: 60,
      priceOnce: 100000,
      priceTen: 70000,
      steps: ["클렌징", "데콜테", "물방울 관리", "맞춤 팩"],
      introBody: "건조하고 수분이 부족한 피부에 깊은 보습을 공급하여 촉촉하고 건강한 피부 컨디션을 만들어주는 수분 집중 관리 프로그램입니다.",
    }),
    entry("skin", {
      slug: "trouble",
      titleKo: "트러블 케어",
      durationMin: 70,
      priceOnce: 130000,
      priceTen: 100000,
      steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "AC 케어", "피부 맞춤 앰플", "맞춤 팩"],
      introBody: "과다한 피지와 묵은 각질, 노폐물을 관리하여 깨끗하고 건강한 피부로 가꾸는 집중 트러블 관리 프로그램입니다.",
    }),
    entry("skin", {
      slug: "glow",
      titleKo: "광채 채움",
      durationMin: 70,
      priceOnce: 150000,
      priceTen: 120000,
      steps: ["클렌징", "딥 클렌징", "데콜테", "얼굴 수기 관리", "물방울 관리", "맞춤 팩"],
      introBody: "묵은 각질을 정리하고 피부 순환과 영양을 공급하여 맑고 생기 있는 피부 톤으로 가꾸는 광채 케어 프로그램입니다.",
    }),
    entry("skin", {
      slug: "ampoule",
      titleKo: "앰플 부스팅",
      durationMin: 80,
      priceOnce: 200000,
      priceTen: 170000,
      steps: ["클렌징", "딥 클렌징", "데콜테", "MTS 앰플 침투", "맞춤 팩"],
      introBody: "MTS를 이용해 유효 성분을 피부 깊숙이 전달하여 피부 재생과 탄력 개선을 돕는 프리미엄 집중 관리 프로그램입니다.",
    }),
    // 0-20-2-5: 둔촌점 "웰니스 관리" 모달용. 메뉴북(자료/본메뉴북_20261126.pdf) 값 그대로.
    // 상세 페이지(href)는 없음 — 대표 관리 카드에서 바로 표로 보여주고 끝.
    entry("wellness", {
      slug: "wellness-part",
      titleKo: "웰니스 부분 집중관리",
      durationMin: 60,
      priceOnce: 150000,
      priceTen: 130000,
      steps: ["등 or 팔 or 복부 크림관리(수기)", "기기관리", "어깨 목 관리(데콜테)", "마무리"],
      introBody: "등·팔·복부 중 원하는 부위를 수기와 기기 관리로 집중적으로 풀어주는 웰니스 프로그램입니다.",
    }),
    entry("wellness", {
      slug: "wellness-upper",
      titleKo: "웰니스 상체 관리",
      durationMin: 70,
      priceOnce: 160000,
      priceTen: 140000,
      steps: ["등 기기관리", "팔 기기관리", "복부 기기관리", "어깨 목 관리(데콜테)", "마무리"],
      introBody: "등·팔·복부 기기관리와 어깨 목 관리(데콜테)로 상체 전체의 순환과 이완을 돕는 웰니스 프로그램입니다.",
    }),
    entry("wellness", {
      slug: "wellness-lower",
      titleKo: "웰니스 하체 관리",
      durationMin: 70,
      priceOnce: 160000,
      priceTen: 140000,
      steps: ["하체 크림관리", "전면·후면 기기관리", "마무리"],
      introBody: "하체 크림관리와 전면·후면 기기관리로 다리의 무겁고 붓는 느낌을 가볍게 풀어주는 웰니스 프로그램입니다.",
    }),
    entry("wellness", {
      slug: "wellness-full",
      titleKo: "웰니스 전신 관리",
      durationMin: 120,
      priceOnce: 280000,
      priceTen: 250000,
      steps: ["등 기기관리", "팔 기기관리", "하체 기기관리", "복부 기기관리", "어깨 목 관리(데콜테)", "마무리"],
      introBody: "등·팔·하체·복부 기기관리와 어깨 목 관리(데콜테)까지, 몸 전체를 한 번에 이완하는 웰니스 프로그램입니다.",
    }),
  ].map((e) => [e.slug, e])
);

export const WELLNESS_SLUGS = ["wellness-part", "wellness-upper", "wellness-lower", "wellness-full"];

export const PROGRAM_CATALOG_LIST = Object.values(PROGRAM_CATALOG);

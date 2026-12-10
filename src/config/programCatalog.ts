// 지점 랜딩 페이지의 "대표 관리" 카드용 조회 테이블(0-11-2-4).
// 이름·소요시간·정상가(priceOnce)는 각 카테고리 클라이언트 파일의 실제 값을 그대로 옮긴 것이며
// 새로 만든 문구가 아님. 원본: src/app/face/FaceCareClient.tsx, src/app/custom/CustomCareClient.tsx.
export type ProgramCatalogEntry = {
  slug: string;
  titleKo: string;
  durationMin: number;
  priceOnce: number;
  href: string;
};

export const PROGRAM_CATALOG: Record<string, ProgramCatalogEntry> = {
  "face-slimming": {
    slug: "face-slimming",
    titleKo: "작은 얼굴 관리",
    durationMin: 80,
    priceOnce: 150000,
    href: "/face?p=face-slimming",
  },
  "face-vline": {
    slug: "face-vline",
    titleKo: "얼굴 V라인 관리",
    durationMin: 70,
    priceOnce: 130000,
    href: "/face?p=face-vline",
  },
  "runner-recovery": {
    slug: "runner-recovery",
    titleKo: "러닝 후 관리",
    durationMin: 120,
    priceOnce: 200000,
    href: "/custom?p=runner-recovery",
  },
  golf: {
    slug: "golf",
    titleKo: "골프 관리",
    durationMin: 60,
    priceOnce: 120000,
    href: "/custom?p=golf",
  },
};

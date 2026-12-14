export type Branch = {
  slug: string;
  name: string;
  short?: string;
  address?: string;
  phone?: string;
  hours?: string;
  mapUrl?: string;
};

export const DEFAULT_BRANCH_SLUG = "dunchon";

export const BRANCHES: Branch[] = [
  {
    slug: "dunchon",
    name: "위엠디에스테틱 본점",
    short: "본사 직영점, 둔촌동역 4번 출구 도보 2분",
    address: "서울특별시 강동구 양재대로 1371, 둔촌빌딩 307호",
    phone: "02-6959-8989",
    hours: "평일 10:00 - 21:00 · 토요일 10:00 - 17:00 (일요일 휴무 · 공휴일은 별도 공지)",
    mapUrl: "https://naver.me/Gal4wfkv",
  },
];
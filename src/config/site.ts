
export const SITE = {
  ACCENT: "#B71919",
  CONSULT_TEL: "02-6959-8989",
};

// 0-14-3a: 본사 공식 인스타그램. 하드코딩하지 말고 여기 한 곳만 바꾸면 되게.
export const HQ_INSTAGRAM = "wemd_official";

export function toTelHref(tel: string) {
  return `tel:${tel.replaceAll("-", "").replaceAll(" ", "")}`;
}
// 0-29: /careers 페이지는 Wisky가 2026-12-19 확정한 실제 채용 정보(직무 3개·00명·본사·면접 후 협의·수시 채용).
// 값이 실제 정보라 샘플 배지·noindex는 없다. 추후 공고 내용이 바뀌면 이 파일만 고치면 된다.
export const CAREERS_IS_SAMPLE = false;

// 메뉴·푸터 링크와 페이지 노출 여부. false면 실서비스에서 숨고(0-26 가맹과 같은 방식),
// 미리보기에서는 isCareersPreviewVisible()로 계속 볼 수 있다. 머지 시점에 Wisky가 결정.
export const CAREERS_ENABLED = true;

export function isCareersPreviewVisible() {
  return process.env.VERCEL_ENV === "preview" || process.env.NEXT_PUBLIC_SHOW_ALL_LOCALES === "1";
}

// 0-13-3: /franchise 페이지는 기획이 임의로 작성한 샘플 시안.
// 본부장 확인 전까지 true로 두고, 미리보기에서 빨간 "샘플" 배너를 띄운다.
export const FRANCHISE_IS_SAMPLE = true;

// 0-26: 교육·가맹 기능 전체 공개 여부. 아직 검토가 끝나지 않아 실서비스에서는 false로 둔다.
// false일 때: 상단 메뉴·모바일 드로어에서 숨김, 버튼은 비활성화("준비 중"), /franchise는
// 실서비스에서 notFound(미리보기에서는 계속 보임). 검토가 끝나면 이 값 하나만 true로 바꾸면 된다.
export const FRANCHISE_ENABLED = false;

// Vercel Preview 배포(또는 로컬에서 강제로 켠 경우)인지 — 이때는 FRANCHISE_ENABLED=false여도
// /franchise 페이지를 계속 보여줘서 검토할 수 있게 한다.
export function isFranchisePreviewVisible() {
  return process.env.VERCEL_ENV === "preview" || process.env.NEXT_PUBLIC_SHOW_ALL_LOCALES === "1";
}

// 0-21/0-22: 본사·모든 지점 공통 브랜드 손 스케치(대표원장 손을 그린 연필 소묘).
// 경로를 이 한 곳에 모아 두어 최종본이 오면 파일만 바꾸면 되게 한다.
export const HAND_SKETCH = {
  main: {
    jpg: "/brand/hand-sketch/hand-sketch-main.jpg",
    webp: "/brand/hand-sketch/hand-sketch-main.webp",
    width: 1199,
    height: 1312,
  },
  single: {
    jpg: "/brand/hand-sketch/hand-sketch-single.jpg",
    webp: "/brand/hand-sketch/hand-sketch-single.webp",
    width: 1000,
    height: 1000,
  },
} as const;

// 0-22: 기획이 만든 최종본(final/) 적용 완료 — 더 이상 draft가 아니므로 main 머지 차단 없음.
export const handSketchIsDraft = false;

// 0-21: 본사 홈 한 줄 문구("위엠디의 손은 대표원장의 손에서 시작되었습니다.")는
// Wisky 확인 전까지 숨김. true가 되기 전까지는 스케치 이미지만 노출한다.
export const hqHandLineApproved = false;

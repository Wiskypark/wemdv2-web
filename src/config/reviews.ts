// 고객 리뷰 데이터 — 유일한 원본(0-9-1). 직접 수정 방법은 docs/리뷰_추가방법.md 참고.
//
// source: "site"는 홈페이지에 직접 작성된 후기(기존 3개, 문구 수정 금지).
// source: "blog"는 네이버 블로그 후기에서 짧게 발췌한 것(0-8-2a → 0-9-1 갱신, 2026-12-09 Wisky 승인).
// 블로그 발췌문·이름(마스킹)·날짜는 기획이 준 표의 글자 그대로이며 새로 지어내지 않음.
//
// 협찬 표시된 글(mrsong325, "ITS*** 님")은 0-9-1 지시에 따라 완전히 삭제함(배지/고지 기능 자체도 제거).
//
// 블로그 19건(기존 12건 - mrsong325 + 신규 7건 - 비공개 1건) 중 1건(jknk4747/224414524248,
// "오늘*** 님", 2026.09.17)은 재확인 결과도 "비공개 게시물입니다"로 떠서 제외함(2026-12-09 재확인).
// 나머지 18건은 전부 200 응답 + og:title에 "위엠디" 관련 제목이 확인됨(2026-12-09 확인).

export type Review = {
  id: string;
  program: string;
  date: string; // 표시용 문자열, 그대로 사용
  stars?: number; // site 후기에만 있음(블로그는 별점 없음 — 지어내지 않음)
  text: string;
  author: string;
  source: "site" | "blog";
  meta?: string; // site 후기의 지점 표시
  url?: string; // blog 원문 링크
  title?: string; // blog 글 제목(관리 종류, 표 "관리(제목 기준)" 칼럼)
  branch: string; // 0-11-1: 지점 slug — 지점 페이지에서 걸러 보여주는 데 씀
};

// 최신 날짜가 먼저 오도록 정렬(site+blog 통합)
// 0-11-1: 전부 둔촌본점 후기(site 리뷰의 meta가 모두 "둔촌본점", 블로그 리뷰도 전부 둔촌 방문기)이므로
// 개별 객체마다 branch를 반복해서 쓰지 않고 매핑으로 한 번에 채움. 다른 지점 후기가 생기면
// 그 항목에만 branch를 다른 slug로 덮어쓰면 됨.
const RAW_REVIEWS: Omit<Review, "branch">[] = [
  {
    id: "blog-nayouz",
    source: "blog",
    date: "2026.11.21",
    author: "오늘하** 님",
    title: "브이라인 윤곽관리",
    program: "브이라인 윤곽관리",
    text: "얼굴 윤곽부터 목, 어깨까지 관리받고 왔는데 생각보다 개운해서 만족스러웠네요.",
    url: "https://blog.naver.com/nayouz_/224486181116",
  },
  {
    id: "blog-cheerdajung",
    source: "blog",
    date: "2026.11.17",
    author: "밍떠** 님",
    title: "예비신부 V라인·얼굴윤곽",
    program: "예비신부 V라인·얼굴윤곽",
    text: "여기원장님 부원장님 손맛 장난아니거든여",
    url: "https://blog.naver.com/cheerdajung/224480552644",
  },
  {
    id: "blog-standoutandshine",
    source: "blog",
    date: "2026.11.13",
    author: "RUB*** 님",
    title: "얼굴 V라인 관리",
    program: "얼굴 V라인 관리",
    text: "체중이 빠지면 유독 얼굴 살부터 빠져서 광대 아래가 살짝 패여 보이는 '땅콩형 얼굴라인'이 늘 고민인데요.",
    url: "https://blog.naver.com/standoutandshine/224476151413",
  },
  {
    id: "blog-all-yess",
    source: "blog",
    date: "2026.09.19",
    author: "혼자*** 님",
    title: "얼굴축소 경락",
    program: "얼굴축소 경락",
    text: "턱 근육이 자주 뻐근하고 아프기도 하고, 어느 순간부터 사진을 찍으면 예전보다 사각턱이 더",
    url: "https://blog.naver.com/all_yess/224417027671",
  },
  {
    id: "blog-soomang",
    source: "blog",
    date: "2026.09.19",
    author: "수망*** 님",
    title: "물방울 리프팅",
    program: "물방울 리프팅",
    text: "결론부터 말하면 저는 관리 받고 나서 피부가 촉촉해진 것도 좋았는데",
    url: "https://blog.naver.com/soomang-/224416895595",
  },
  {
    id: "blog-ria-kongju",
    source: "blog",
    date: "2026.09.18",
    author: "리아*** 님",
    title: "맞춤케어 피부관리",
    program: "맞춤케어 피부관리",
    text: "후기좋고, 관리 효과도 좋아보이는곳 예약해서 다녀왔어요 :)",
    url: "https://blog.naver.com/ria-kongju/224416103320",
  },
  // 2026.09.17 오늘*** 님 (피부 압출·데콜테 관리) — 원문이 "비공개 게시물"이라 제외함(2026-12-09 재확인)
  {
    id: "blog-t-toonii",
    source: "blog",
    date: "2026.08.26",
    author: "Too*** 님",
    title: "예신관리",
    program: "예신관리",
    text: "결혼 전 피부관리를 해보고싶어서 동네에서 찾아보고 위엠디에스테틱에 방문했습니다!",
    url: "https://blog.naver.com/t___toonii/224391392041",
  },
  {
    id: "blog-rajisuni",
    source: "blog",
    date: "2026.08.27",
    author: "러닝*** 님",
    title: "어깨·목 집중관리",
    program: "어깨·목 집중관리",
    text: "둔촌동역에서 가까운 위엠디에스테틱은 평일 늦게까지 예약이 가능하고 30분 어깨 목 집중관리도 있더라구요.",
    url: "https://blog.naver.com/rajisuni_/224392063799",
  },
  {
    id: "blog-iam-soohyun",
    source: "blog",
    date: "2026.08.27",
    author: "tha*** 님",
    title: "물광관리",
    program: "물광관리",
    text: "요즘 유독 피부가 푸석푸석하고 생기가 없어 보여서 고민이었어요.",
    url: "https://blog.naver.com/iam_soohyun/224391892553",
  },
  {
    id: "blog-tkfkdgodongil",
    source: "blog",
    date: "2026.08.20",
    author: "여름*** 님",
    title: "예비신부 작은얼굴",
    program: "예비신부 작은얼굴",
    text: "이미 둔촌동 사는 분들한테는 인기가 많은 곳이더라고요",
    url: "https://blog.naver.com/tkfkdgodongil/224384724894",
  },
  {
    id: "blog-hwiburi",
    source: "blog",
    date: "2026.08.10",
    author: "지나*** 님",
    title: "V라인 피부관리",
    program: "V라인 피부관리",
    text: "매장은 전체적으로 조용하고 프라이빗",
    url: "https://blog.naver.com/hwiburi/224374230081",
  },
  {
    id: "blog-cyr376",
    source: "blog",
    date: "2026.08.13",
    author: "Ror*** 님",
    title: "웰니스 상체관리",
    program: "웰니스 상체관리",
    text: "둔촌동역에서 100m도 채 되지않아 역세권에 위치한 이곳은, 방문하자마자 저를 감동시킨 요소가 있었는데요.",
    url: "https://blog.naver.com/cyr376/224377921649",
  },
  {
    id: "blog-zndn18",
    source: "blog",
    date: "2026.06.20",
    author: "영푸*** 님",
    title: "신부관리",
    program: "신부관리",
    text: "12월 결혼 예정으로 5월에 웨딩촬영을 하고 왔는데요.",
    url: "https://blog.naver.com/zndn18/224321811873",
  },
  {
    id: "blog-somi-330",
    source: "blog",
    date: "2026.06.11",
    author: "따스*** 님",
    title: "윤곽관리",
    program: "윤곽관리",
    text: "그래서 오늘은 둔총동역 근처 위치한 위엠디 에스테틱에서 윤곽 관리 다녀온 후기 자세히 남겨볼게요!",
    url: "https://blog.naver.com/somi_330/224312247281",
  },
  {
    id: "blog-goodbyealice",
    source: "blog",
    date: "2026.06.08",
    author: "세계*** 님",
    title: "작은얼굴관리",
    program: "작은얼굴관리",
    text: "요즘 거울 볼 때마다 예전과는 조금 달라진 듯한 얼굴 컨디션 탓에 계속 신경이 쓰이더라고요.",
    url: "https://blog.naver.com/goodbyealice/224309092376",
  },
  {
    id: "blog-yiary",
    source: "blog",
    date: "2026.03.26",
    author: "윤둥*** 님",
    title: "피부관리",
    program: "피부관리",
    text: "정말 너무너무 만족해서 조만간 내돈 내산으로 또 다녀올 예정이예요!",
    url: "https://blog.naver.com/yiary/224230153977",
  },
  {
    id: "blog-12131212",
    source: "blog",
    date: "2026.02.27",
    author: "유니*** 님",
    title: "작은얼굴관리",
    program: "작은얼굴관리",
    text: "피부관리가 넘 필요했던 상태라서 얼마전 둔촌동역 바로 앞에 있었던 강동구피부관리 위엠디에스테틱에 다녀왔어요 :)",
    url: "https://blog.naver.com/12131212/224197831074",
  },
  {
    id: "blog-heartu-j",
    source: "blog",
    date: "2026.02.12",
    author: "나* 님",
    title: "웨딩 윤곽관리",
    program: "웨딩 윤곽관리",
    text: "결혼식은 9개월 정도 남았거든요 근데 저는 얼굴 윤곽 때문에 일찌감치 관리 받을려고 알아봤답니다",
    url: "https://blog.naver.com/heartu_j/224181768420",
  },
  {
    id: "1",
    source: "site",
    program: "작은 얼굴 관리",
    date: "2026.01.26",
    stars: 5,
    text:
      "대표 원장님 손이 완전 금손..다른 유명 샵에서도 받아 봤지만,, 위엠디는 합리적인 가격으로 꼼꼼한 테크닉까지 완벽해요! 새로 생겨서 시설도 좋고 무엇보다 얼굴에 닿는 모든 스킨케어 제품들이 좋은 제품들오 케어해 주셔서 피부 관리샵 다닌거 처럼 얼굴이 맑아졌어요! 오늘도 눈물은 찔끔 흘렸지만,, 예뻐지기 위해 참을거예요!! 3회차 까지 받아보고 좋아서 내돈내산 후기 남깁니다!",
    author: "이소**** 고객님",
    meta: "둔촌본점",
  },
  {
    id: "2",
    source: "site",
    program: "웨딩 관리",
    date: "2026.01.23",
    stars: 5,
    text:
      "곧 결혼 예정이라 친구 추천으로 다녀왔습니다! 관리 처음 받아봤는데, 너무 좋네요.. 일단 매장 자체가 매우 청결하고 깔끔해서 좋았습니다. 관리 후에 파우더 룸에서 머리 정리나 화장도 할 수 있어서 더더욱 좋았어요! 두피도 싹싹 다 풀어주시고 광대도 뿌셔뿌셔 해주셔서 대만족입니다! 뭉친 뒷목과 어깨까지 하나하나 다 풀어주셔서 그런가..팩할 때 꿀잠잤네요ㅎ 관리 후 파우더룸에서 머리 정리하며 거울을 봤는데 확실히 붓기며 혈색이 달라졌더라구요! 여러번 받으면 더 확실한 효과가 있을 것 같아 기대가 됩니다!",
    author: "suj**** 고객님",
    meta: "둔촌본점",
  },
  {
    id: "3",
    source: "site",
    program: "얼굴 리프팅 관리",
    date: "2026.01.15",
    stars: 5,
    text:
      "받는 동안 압도 계속 체크해주셔서 아프기보다는 시원하게 받을 수 있었어요~ 관리 끝나고 거울 보니까 턱선이랑 얼굴 라인이 정리된 느낌이 바로 들었고, 붓기도 많이 빠져있었습니다! 확실히 받고나니 얼굴이 한결 가볍고 혈색도 좋아진 느낌이었어요ㅎㅎ 관리 후 스킨케어도 해주시고 헤어정돈 할 수 있는 공간도 따로 마련되어있어서 편하게 관리받고 왔습니다.",
    author: "lovem**** 고객님",
    meta: "둔촌본점",
  },
];

export const REVIEWS: Review[] = RAW_REVIEWS.map((r) => ({ ...r, branch: "dunchon" }));

// 네이버 플레이스 리뷰 탭 — 리뷰 전용 탭 URL은 확인이 안 돼서(네이버 접근 제한)
// 지시대로 플레이스 메인 URL로 둠(BOOKING_URL과 같은 플레이스 ID 1063607602)
export const NAVER_REVIEWS_URL = "https://map.naver.com/p/entry/place/1063607602";

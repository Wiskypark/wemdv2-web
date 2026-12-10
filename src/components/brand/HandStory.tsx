import HandMedia from "./HandMedia";
import HandCopy from "./HandCopy";
import HandWaysCards from "./HandWaysCards";

type Props = {
  media?: string[]; // 지점 손 사진/영상. 없으면 회색 "자료 대기" 박스
};

// 0-13-2: 지점 페이지 "손 구간"에서 쓰는 조합(사진/영상 + 문안 + 3카드를 한 구역에).
// 본사 홈은 0-15에 따라 이 세 조각을 서로 다른 섹션에 나눠서 쓴다(HandMedia/HandCopy/HandWaysCards 직접 사용).
export default function HandStory({ media = [] }: Props) {
  return (
    <div>
      <HandMedia media={media} />
      <div className="mt-10">
        <HandCopy />
      </div>
      <div className="mt-12">
        <HandWaysCards />
      </div>
    </div>
  );
}

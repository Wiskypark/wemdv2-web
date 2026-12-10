const ACCENT = "#AD161B";

// 0-15-1: "Brand Story" 큰 제목만 먼저 보여줌(부제·슬로건·CI는 "위엠디 미션" 섹션으로 내려감).
export default function BrandTitleHeader() {
  return (
    <div className="text-left md:text-center">
      <div
        className="font-['Pretendard'] font-bold text-[30px] leading-[36px] md:text-[46px] md:leading-[55px]"
        style={{ color: ACCENT }}
      >
        Brand Story
      </div>
    </div>
  );
}

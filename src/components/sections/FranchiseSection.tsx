const ACCENT = "#B71919";

// 0-11-1: 교육·가맹 섹션은 자리만 유지하고 문구는 "준비 중"(본부장 확인 전이라 새 내용 작성 안 함).
export default function FranchiseSection() {
  return (
    <section id="franchise" className="bg-white scroll-mt-[78px]">
      <div className="mx-auto max-w-6xl px-4 py-14 text-left md:py-28 md:text-center">
        <div
          className="font-['Pretendard'] font-bold text-[30px] leading-[36px] md:text-[46px] md:leading-[55px]"
          style={{ color: ACCENT }}
        >
          Contact
        </div>

        <div
          className="mt-2 font-['Pretendard'] font-light text-[20px] leading-[24px] md:text-[30px] md:leading-[36px]"
          style={{ color: "#404040" }}
        >
          교육·가맹 문의
        </div>

        <div className="mt-6 rounded-3xl bg-zinc-50 p-8 ring-1 ring-black/5 md:mx-auto md:max-w-xl">
          <p className="text-[15px] font-semibold text-zinc-500">준비 중</p>
        </div>
      </div>
    </section>
  );
}

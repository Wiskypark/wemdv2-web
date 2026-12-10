import HandStory from "@/components/brand/HandStory";

const ACCENT = "#B71919";

// 0-13-2: "위엠디 관리 방식" — 손 이야기(A안 확정). 문구는 src/config/brandCopy.ts 한 곳에서만 관리.
export default function CareApproachSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-left md:text-center">
          <div className="font-['Pretendard'] font-bold text-[13px] tracking-[0.28em]" style={{ color: ACCENT }}>
            APPROACH
          </div>
          <h2 className="mt-2 font-['Pretendard'] font-light text-[26px] leading-[32px] text-zinc-900 md:text-[34px] md:leading-[40px]">
            위엠디 관리 방식
          </h2>
        </div>

        <div className="mt-8">
          <HandStory />
        </div>
      </div>
    </section>
  );
}

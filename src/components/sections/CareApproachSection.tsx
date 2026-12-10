const ACCENT = "#B71919";

// 0-11-5: "위엠디 관리 방식(손·맞춤 케어)" 자리. 사이트에 기존 문구가 없어 지어내지 않고
// 자리만 마련함(작업지시서 0-11-5 "부족한 곳은 {{ }}로"). Wisky가 문구를 주면 바로 채움.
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

        <div className="mt-8 rounded-3xl bg-amber-50 p-8 text-center ring-1 ring-amber-200">
          <p className="text-[15px] leading-relaxed text-amber-800">
            {"{{ 위엠디 관리 방식(손·맞춤 케어) 소개 문구 — 기존 사이트에 해당 문구 없음, Wisky 문안 필요 }}"}
          </p>
        </div>
      </div>
    </section>
  );
}

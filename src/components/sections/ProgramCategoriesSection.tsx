import Link from "next/link";
import { NAV_ITEMS, type NavMega } from "@/config/nav";

const ACCENT = "#B71919";

// 0-11-5: 본사 홈에 "프로그램 카테고리 소개" 4장 카드. 새 문구를 쓰지 않고
// 기존 네비게이션 데이터(nav.ts의 카테고리명·링크)를 그대로 재배치.
export default function ProgramCategoriesSection() {
  const categories = NAV_ITEMS.filter((item): item is NavMega => item.type === "mega");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-left md:text-center">
          <div className="font-['Pretendard'] font-bold text-[13px] tracking-[0.28em]" style={{ color: ACCENT }}>
            PROGRAM
          </div>
          <h2 className="mt-2 font-['Pretendard'] font-light text-[26px] leading-[32px] text-zinc-900 md:text-[34px] md:leading-[40px]">
            위엠디 관리 카테고리
          </h2>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.label}
              href={c.promo?.href ?? "/"}
              className="group rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[0_18px_70px_rgba(15,23,42,0.08)] transition-transform duration-200 hover:-translate-y-[2px]"
            >
              <div className="text-[12px] font-semibold tracking-[0.22em] text-zinc-400">
                {c.sections[0]?.title}
              </div>
              <div className="mt-3 text-[18px] font-semibold tracking-tight text-zinc-900">{c.label}</div>
              <div className="mt-6 inline-flex items-center gap-2 text-[13px] font-semibold text-zinc-900 transition group-hover:text-[#B90E0A]">
                보러 가기
                <span aria-hidden className="transition group-hover:translate-x-[2px]">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import CtaButton from "@/components/booking/CtaButton";
import InstagramGlyph from "@/components/common/InstagramGlyph";
import { HQ_INSTAGRAM } from "@/config/site";

const ACCENT = "#B71919";

// 0-15-9: 컨택 구간 — 카카오톡 상담(지점 선택 시트)/전화/본사 인스타/교육·가맹 문의 버튼.
// 기존 FranchiseSection은 이 구간으로 흡수(별도 섹션으로 안 둠).
export default function ContactSection() {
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
          문의
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-start gap-3 md:justify-center">
          <CtaButton
            action="consult"
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
          >
            카카오톡 상담
          </CtaButton>
          <a
            href="tel:0269598989"
            className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-100 px-6 text-[14px] font-semibold text-zinc-800 hover:bg-zinc-200"
          >
            전화 02-6959-8989
          </a>
          <a
            href={`https://www.instagram.com/${HQ_INSTAGRAM}/`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 text-[14px] font-semibold text-zinc-800 hover:border-zinc-300"
          >
            <InstagramGlyph size={30} decorative />
            인스타그램
          </a>
          <Link
            href="/franchise"
            className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-[14px] font-semibold text-zinc-800 hover:border-zinc-400"
          >
            교육·가맹 문의
          </Link>
        </div>
      </div>
    </section>
  );
}

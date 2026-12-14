import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { CONSULT_CHAT_URL } from "@/config/nav";
import { FRANCHISE_IS_SAMPLE, FRANCHISE_ENABLED, isFranchisePreviewVisible } from "@/config/franchise";

const ACCENT = "#B71919";

// 0-26-1: 검토 전까지 실서비스에서는 noindex(미리보기에서는 계속 보임)
export const metadata: Metadata = {
  title: "교육·가맹 문의 | 위엠디에스테틱",
  description: "위엠디에스테틱 교육·가맹 문의. 상담을 통해 안내드립니다.",
  alternates: { canonical: "/franchise" },
  robots: FRANCHISE_ENABLED ? undefined : { index: false, follow: false },
};

export default async function FranchisePage() {
  // 0-26-1: FRANCHISE_ENABLED=false면 실서비스에서는 404, 미리보기에서는 계속 보여서 검토 가능하게
  if (!FRANCHISE_ENABLED && !isFranchisePreviewVisible()) {
    notFound();
  }

  const t = await getTranslations("Franchise");
  const tCommon = await getTranslations("Common");
  const WHY_CARDS = t.raw("whyCards") as { title: string; body: string }[];
  const COURSES = t.raw("courses") as { title: string; body: string }[];
  const SUPPORTS = t.raw("supports") as string[];
  const STEPS = t.raw("steps") as string[];
  const FAQS = t.raw("faqs") as { q: string; a: string }[];

  return (
    <>
      <MobileShell variant="manage" />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        {FRANCHISE_IS_SAMPLE ? (
          <div className="bg-red-600 px-4 py-3 text-center text-[13px] font-semibold text-white">
            {t("sampleBanner")}
          </div>
        ) : null}

        {/* 히어로 */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="text-[12px] font-semibold tracking-[0.30em]" style={{ color: ACCENT }}>
            FRANCHISE
          </div>
          <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-zinc-900 md:text-[52px]">
            {t("heroTitle")}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">
            {t("heroBody")}
          </p>
        </section>

        {/* 왜 위엠디인가 */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("whyTitle")}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {WHY_CARDS.map((c) => (
                <div key={c.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
                  <div className="text-[15px] font-semibold text-zinc-900">{c.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 교육 과정(샘플) */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("coursesTitle")}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {COURSES.map((c) => (
                <div key={c.title} className="rounded-3xl bg-zinc-50 p-6 ring-1 ring-black/5">
                  <div className="text-[15px] font-semibold text-zinc-900">{c.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-zinc-500">{t("durationNote")}</p>
          </div>
        </section>

        {/* 가맹 지원(샘플) */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("supportTitle")}</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {SUPPORTS.map((s) => (
                <li
                  key={s}
                  className="rounded-2xl bg-white px-5 py-4 text-[14px] text-zinc-800 ring-1 ring-black/5"
                >
                  · {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 진행 절차 */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("stepsTitle")}</h2>
            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex shrink-0 items-center gap-3">
                  <div className="flex h-12 items-center justify-center rounded-full bg-zinc-100 px-5 text-[14px] font-semibold text-zinc-800">
                    {i + 1}. {s}
                  </div>
                  {i < STEPS.length - 1 ? (
                    <span aria-hidden className="text-zinc-300">
                      →
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 자주 묻는 질문(샘플) */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("faqTitle")}</h2>
            <div className="mt-6 space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
                  <div className="text-[14px] font-semibold text-zinc-900">Q. {f.q}</div>
                  <div className="mt-2 text-[14px] text-zinc-600">A. {f.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 문의 */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("inquiryTitle")}</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONSULT_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
              >
                {tCommon("consultChat")}
              </a>
              <a
                href="tel:0269598989"
                className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-100 px-6 text-[14px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                {t("phoneCtaPrefix")} 02-6959-8989
              </a>
            </div>
          </div>
        </section>

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

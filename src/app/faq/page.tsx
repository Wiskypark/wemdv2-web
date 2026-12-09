import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { BOOKING_URL } from "@/config/nav";
import { FAQ_CATEGORIES, FAQ_GENERAL, getProgramFaqs } from "@/config/faqData";

const ACCENT = "#B71919";

export const metadata: Metadata = {
  title: "자주 묻는 질문 | 위엠디 에스테틱",
  description:
    "위엠디 에스테틱 얼굴·바디·집중·스킨 솔루션 프로그램과 영업시간, 예약, 회원권에 대해 자주 묻는 질문을 모았습니다.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      ...FAQ_CATEGORIES.flatMap((cat) =>
        cat.programs.flatMap((p) =>
          getProgramFaqs(p).map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          }))
        )
      ),
      ...FAQ_GENERAL.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <MobileShell variant="manage" bookingUrl={BOOKING_URL} />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div
            className="text-[12px] font-semibold tracking-[0.30em]"
            style={{ color: ACCENT }}
          >
            FAQ
          </div>
          <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-zinc-900 md:text-[52px]">
            자주 묻는 질문
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">
            프로그램 구성·시간·가격부터 영업시간·예약·회원권까지, 자주 묻는 질문을
            분류별로 모았습니다.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <a
                key={cat.key}
                href={`#${cat.key}`}
                className="rounded-full px-4 py-[10px] text-[14px] font-semibold text-zinc-900 ring-1 ring-black/5 transition hover:text-white hover:bg-[#B71919]"
              >
                {cat.label}
              </a>
            ))}
            <a
              href={`#${FAQ_GENERAL.key}`}
              className="rounded-full px-4 py-[10px] text-[14px] font-semibold text-zinc-900 ring-1 ring-black/5 transition hover:text-white hover:bg-[#B71919]"
            >
              {FAQ_GENERAL.label}
            </a>
          </div>
        </section>

        {FAQ_CATEGORIES.map((cat) => (
          <section
            key={cat.key}
            id={cat.key}
            className="scroll-mt-[90px] border-t border-zinc-100 bg-white"
          >
            <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
              <h2 className="text-[26px] font-semibold tracking-tight text-zinc-900 md:text-[36px]">
                {cat.label}
              </h2>

              <div className="mt-8 space-y-10">
                {cat.programs.map((p) => (
                  <div key={p.slug}>
                    <h3 className="text-[18px] font-semibold text-zinc-900 md:text-[20px]">
                      {p.titleKo}
                    </h3>

                    <div className="mt-3 divide-y divide-zinc-200 border-y border-zinc-200">
                      {getProgramFaqs(p).map((f) => (
                        <details key={f.q} className="group py-4">
                          <summary className="cursor-pointer list-none text-[15px] font-semibold text-zinc-900 marker:content-none md:text-[16px]">
                            <span className="mr-2" style={{ color: ACCENT }}>
                              Q.
                            </span>
                            {f.q}
                            <span
                              className="float-right text-zinc-300 transition group-open:rotate-45"
                              aria-hidden
                            >
                              +
                            </span>
                          </summary>
                          <p className="mt-3 text-[14px] leading-relaxed text-zinc-600 md:text-[15px]">
                            {f.a}
                          </p>
                        </details>
                      ))}
                    </div>

                    <a
                      href={`${cat.basePath}?p=${p.slug}`}
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-zinc-700 hover:text-[#B71919]"
                    >
                      이 프로그램 자세히 보기
                      <span aria-hidden>→</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}

        <section
          id={FAQ_GENERAL.key}
          className="scroll-mt-[90px] border-t border-zinc-100 bg-zinc-50"
        >
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-16">
            <h2 className="text-[26px] font-semibold tracking-tight text-zinc-900 md:text-[36px]">
              {FAQ_GENERAL.label}
            </h2>

            <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200 bg-white rounded-2xl px-5 md:px-6">
              {FAQ_GENERAL.faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="cursor-pointer list-none text-[15px] font-semibold text-zinc-900 marker:content-none md:text-[16px]">
                    <span className="mr-2" style={{ color: ACCENT }}>
                      Q.
                    </span>
                    {f.q}
                    <span
                      className="float-right text-zinc-300 transition group-open:rotate-45"
                      aria-hidden
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-relaxed text-zinc-600 md:text-[15px]">
                    {f.a}
                  </p>
                </details>
              ))}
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

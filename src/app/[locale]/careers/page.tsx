import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { CAREERS_IS_SAMPLE, CAREERS_ENABLED, isCareersPreviewVisible } from "@/config/careers";

const ACCENT = "#B71919";
const APPLY_EMAIL = "admin@wemdibs.com";

// 0-29: 실제 채용 정보라 실서비스에서는 noindex를 걸지 않는다(미리보기 숨김 여부는 CAREERS_ENABLED로만).
export const metadata: Metadata = {
  title: "인재채용 | 위엠디에스테틱",
  description: "위엠디에스테틱 인재채용 안내. 해외영업·교육담당·사무인력을 모집합니다.",
  alternates: { canonical: "/careers" },
  robots: CAREERS_ENABLED ? undefined : { index: false, follow: false },
};

export default async function CareersPage() {
  if (!CAREERS_ENABLED && !isCareersPreviewVisible()) {
    notFound();
  }

  const t = await getTranslations("Careers");
  const WAY_CARDS = t.raw("wayCards") as { title: string; body: string }[];
  const JOBS = t.raw("jobs") as {
    title: string;
    headcount: string;
    location: string;
    salary: string;
    schedule: string;
  }[];

  function mailHref(jobTitle: string) {
    const subject = `[${t("subjectPrefix")}] ${jobTitle}_${t("subjectNamePlaceholder")}`;
    return `mailto:${APPLY_EMAIL}?subject=${encodeURIComponent(subject)}`;
  }

  return (
    <>
      <MobileShell variant="manage" />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        {CAREERS_IS_SAMPLE ? (
          <div className="bg-red-600 px-4 py-3 text-center text-[13px] font-semibold text-white">
            {t("sampleBanner")}
          </div>
        ) : null}

        {/* 히어로 */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="text-[12px] font-semibold tracking-[0.30em]" style={{ color: ACCENT }}>
            CAREERS
          </div>
          <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-zinc-900 md:text-[52px]">
            {t("heroTitle")}
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">
            {t("heroBody")}
          </p>
        </section>

        {/* 위엠디가 일하는 방식 */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("wayTitle")}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {WAY_CARDS.map((c) => (
                <div key={c.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
                  <div className="text-[15px] font-semibold text-zinc-900">{c.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 모집 분야 */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("jobsTitle")}</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {JOBS.map((job) => (
                <div key={job.title} className="rounded-3xl bg-zinc-50 p-6 ring-1 ring-black/5">
                  <div className="text-[16px] font-semibold text-zinc-900">{job.title}</div>
                  <dl className="mt-4 space-y-2 text-[13px] text-zinc-600">
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-400">{t("colHeadcount")}</dt>
                      <dd className="text-right font-medium text-zinc-800">{job.headcount}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-400">{t("colLocation")}</dt>
                      <dd className="text-right font-medium text-zinc-800">{job.location}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-400">{t("colSalary")}</dt>
                      <dd className="text-right font-medium text-zinc-800">{job.salary}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-zinc-400">{t("colSchedule")}</dt>
                      <dd className="text-right font-medium text-zinc-800">{job.schedule}</dd>
                    </div>
                  </dl>
                  <a
                    href={mailHref(job.title)}
                    className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#B71919] px-5 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
                  >
                    {t("applyButton")}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 지원 방법 */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{t("applyTitle")}</h2>
            <p className="mt-4 text-[15px] leading-relaxed text-zinc-600">{t("applyBody")}</p>
            <a
              href={mailHref(t("jobTitlePlaceholder"))}
              className="mt-4 inline-flex items-center text-[22px] font-semibold md:text-[28px]"
              style={{ color: ACCENT }}
            >
              {APPLY_EMAIL}
            </a>
            <div>
              <a
                href={mailHref(t("jobTitlePlaceholder"))}
                className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
              >
                {t("applyButton")}
              </a>
            </div>
            <p className="mt-8 text-[12px] leading-relaxed text-zinc-500">{t("footnote")}</p>
          </div>
        </section>

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

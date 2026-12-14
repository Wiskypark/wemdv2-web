"use client";

import { useTranslations } from "next-intl";

export type LegalArticle = {
  id: string;
  title: string;
  body: React.ReactNode;
};

type Props = {
  title: string;
  subtitle?: string;
  intro?: React.ReactNode;
  effectiveDate: string;
  articles: LegalArticle[];
};

// 0-10c: 처리방침·약관 공용 레이아웃. 본문은 모든 언어에서 한국어 원문을 그대로 보여주고,
// 맨 위에 "이 문서는 한국어 원문이 기준입니다" 안내 1줄만 각 언어로 번역한다(0-18-6).
export default function LegalPage({ title, subtitle, intro, effectiveDate, articles }: Props) {
  const tLegal = useTranslations("Legal");

  return (
    <div className="mx-auto max-w-[720px] px-5 py-16 md:px-0 md:py-24">
      <div className="rounded-xl bg-amber-50 px-4 py-3 text-[13px] text-amber-900 ring-1 ring-amber-200">
        {tLegal("noticeLine")}
      </div>

      <h1 className="mt-6 text-[26px] font-semibold tracking-tight text-zinc-900 md:text-[34px]">
        {title}
      </h1>
      {subtitle ? <p className="mt-2 text-[15px] text-zinc-600">{subtitle}</p> : null}
      {intro ? <div className="mt-4 text-[14px] leading-relaxed text-zinc-700">{intro}</div> : null}

      <p className="mt-4 text-[13px] text-zinc-500">
        {tLegal("effectiveDateLabel")}: {effectiveDate}
      </p>

      <nav className="mt-6 rounded-2xl bg-zinc-50 p-4 ring-1 ring-black/5">
        <div className="text-[12px] font-semibold tracking-[0.2em] text-zinc-400">
          {tLegal("tocLabel")}
        </div>
        <ol className="mt-3 grid gap-1.5 text-[13px] text-zinc-700 sm:grid-cols-2">
          {articles.map((a) => (
            <li key={a.id}>
              <a href={`#${a.id}`} className="hover:text-[#B71919] hover:underline">
                {a.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 space-y-10">
        {articles.map((a) => (
          <section key={a.id} id={a.id} className="scroll-mt-[90px]">
            <h2 className="text-[16px] font-bold text-zinc-900 md:text-[18px]">{a.title}</h2>
            <div className="mt-3 text-[14px] leading-relaxed text-zinc-700 md:text-[15px]">
              {a.body}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

type Props = {
  photo: string;
  directorName: string;
};

// 0-20-2-2: 대표원장 한마디 섹션. 모바일은 첫 2문단만 보이고 "더 읽기"로 펼침.
export default function DirectorGreeting({ photo, directorName }: Props) {
  const t = useTranslations("BranchDunchon");
  const body = t.raw("greetingBody") as string[];
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-12">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo}
        alt={directorName}
        className="aspect-[3/4] w-full max-w-sm rounded-[24px] object-cover"
        draggable={false}
      />
      <div>
        <p className="text-[26px] font-semibold leading-tight text-zinc-900 md:text-[32px]">
          We Make Difference.
          <br />
          우리는 차이를 만듭니다.
        </p>
        <div className="mt-6 space-y-4">
          {body.map((line, i) => (
            <p
              key={i}
              className={`text-[15px] leading-relaxed text-zinc-700 md:block ${
                i >= 2 && !expanded ? "hidden md:block" : "block"
              }`}
            >
              {line}
            </p>
          ))}
        </div>
        {!expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="mt-4 text-[13px] font-semibold text-zinc-500 underline md:hidden"
          >
            {t("readMore")}
          </button>
        ) : null}
      </div>
    </div>
  );
}

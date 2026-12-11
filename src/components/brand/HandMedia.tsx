"use client";

import { useTranslations } from "next-intl";

type Props = {
  media?: string[]; // 손 사진/영상. 없으면 회색 "자료 대기" 박스
};

// 0-15-3, 0-13-2: 손 사진/영상 구역(전체 폭).
export default function HandMedia({ media = [] }: Props) {
  const t = useTranslations("HandStory");

  if (media.length === 0) {
    return (
      <div className="flex h-[180px] w-full items-center justify-center rounded-[20px] bg-zinc-100 text-[14px] text-zinc-500 md:h-[280px]">
        {t("mediaPlaceholder")}
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {media.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          src={src}
          alt={`${t("mediaAlt")} ${i + 1}`}
          className="aspect-[4/3] w-full rounded-[20px] object-cover grayscale"
        />
      ))}
    </div>
  );
}

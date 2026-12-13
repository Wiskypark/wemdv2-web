"use client";

import { useTranslations } from "next-intl";
import HandSketchImage from "./HandSketchImage";

type Props = {
  media?: string[]; // 손 사진/영상. 없으면 브랜드 손 스케치를 기본값으로 표시(0-21-1)
};

// 0-15-3, 0-13-2: 손 사진/영상 구역(전체 폭).
export default function HandMedia({ media = [] }: Props) {
  const t = useTranslations("HandStory");

  if (media.length === 0) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <HandSketchImage variant="main" className="w-full rounded-[20px] object-contain" />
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

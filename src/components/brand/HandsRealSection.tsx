"use client";

import { useTranslations } from "next-intl";
import HandCopy from "./HandCopy";
import HandWaysCards from "./HandWaysCards";
import HandsCollage from "./HandsCollage";

// 0-24-3: 실사가 준비된 지점(둔촌점)의 손 섹션. 왼쪽 손 문안 A안(5), 오른쪽 사진 콜라주(7).
export default function HandsRealSection() {
  const t = useTranslations("HandStory");

  return (
    <div>
      <div className="grid gap-10 md:grid-cols-[5fr_7fr] md:items-center md:gap-12">
        <HandCopy />
        <HandsCollage />
      </div>

      <p className="mt-8 text-center text-[14px] leading-relaxed text-zinc-600">{t("pinkyCaption")}</p>

      <div className="mt-12">
        <HandWaysCards />
      </div>
    </div>
  );
}

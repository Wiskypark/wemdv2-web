"use client";

import { useTranslations } from "next-intl";
import HandWaysCards from "@/components/brand/HandWaysCards";

const ACCENT = "#B71919";

// 0-15-6: "위엠디 관리 방식" 카드 3개만(손 문안은 0-15-2 섹션에 이미 있어서 여기서 반복 안 함).
export default function CareApproachSection() {
  const t = useTranslations("CareApproach");

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:px-8 md:py-24">
        <div className="text-left md:text-center">
          <div className="font-['Pretendard'] font-bold text-[13px] tracking-[0.28em]" style={{ color: ACCENT }}>
            {t("eyebrow")}
          </div>
          <h2 className="mt-2 font-['Pretendard'] font-light text-[26px] leading-[32px] text-zinc-900 md:text-[34px] md:leading-[40px]">
            {t("title")}
          </h2>
        </div>

        <div className="mt-8">
          <HandWaysCards />
        </div>
      </div>
    </section>
  );
}

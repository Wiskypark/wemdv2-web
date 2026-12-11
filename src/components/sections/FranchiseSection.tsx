"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const ACCENT = "#B71919";

// 0-13-3: /franchise 페이지가 생겨서 버튼으로 연결(문구는 0-13-3 히어로 한 줄만 재사용, 새로 짓지 않음).
export default function FranchiseSection() {
  const t = useTranslations("Franchise");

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
          {t("sectionLabel")}
        </div>

        <div className="mt-6 rounded-3xl bg-zinc-50 p-8 ring-1 ring-black/5 md:mx-auto md:max-w-xl">
          <p className="text-[16px] font-medium text-zinc-700">{t("heroTitle")}</p>
          <Link
            href="/franchise"
            className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
          >
            {t("viewGuideCta")}
          </Link>
        </div>
      </div>
    </section>
  );
}

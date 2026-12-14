"use client";

import { HelpCircle, MessageCircle, CalendarCheck } from "lucide-react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import CtaButton from "@/components/booking/CtaButton";
import InstagramGlyph from "@/components/common/InstagramGlyph";
import { cn } from "@/lib/cn";
import { HQ_INSTAGRAM } from "@/config/site";

// 0-6-1: 모든 페이지(홈/프로그램/지점/FAQ)에서 같은 위치에 뜨는 FAQ/상담/예약 버튼 3개.
// 데스크탑은 화면 오른쪽 가운데, 모바일은 오른쪽 아래에 작게(기존 "맨 위로" 버튼과 안 겹치게
// bottom-24로 올려서 둠 — 맨 위로 버튼은 각 페이지에 그대로 남아있음).
// 0-11-3: 상담/예약은 지점 선택 시트를 거침(지점 페이지 안에서는 그 지점으로 바로 연결).
const ITEM_CLASS =
  "group flex h-10 items-center overflow-hidden rounded-full px-[11px] shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-[padding-right] duration-200 md:h-12 md:hover:pr-4";

export default function FloatingActionButtons() {
  const pathname = usePathname();
  const t = useTranslations("FloatingButtons");
  // 0-11-2-9: 지점 페이지는 그 지점 전용 하단바/플로팅을 따로 두므로 전역 버튼을 숨긴다.
  if (pathname?.match(/^\/branches\/[^/]+/)) return null;

  return (
    <div
      className="
        fixed z-[3000] flex flex-col gap-2
        right-4 bottom-24
        md:right-6 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:gap-3
      "
    >
      <a
        href="/faq"
        aria-label="FAQ"
        className={cn(ITEM_CLASS, "bg-white text-zinc-800 ring-1 ring-black/10")}
      >
        <HelpCircle size={18} className="shrink-0" />
        <ButtonLabel>{t("faq")}</ButtonLabel>
      </a>

      <CtaButton action="consult" className={cn(ITEM_CLASS, "bg-white text-zinc-800 ring-1 ring-black/10")}>
        <MessageCircle size={18} className="shrink-0" />
        <ButtonLabel>{t("consult")}</ButtonLabel>
      </CtaButton>

      <CtaButton action="book" className={cn(ITEM_CLASS, "bg-[#B71919] text-white")}>
        <CalendarCheck size={18} className="shrink-0" />
        <ButtonLabel>{t("book")}</ButtonLabel>
      </CtaButton>

      {/* 0-14-3a, 0-16-3-1: 본사는 계정 1개라 목록 없이 바로 이동, 예약하기 아래 아이콘만(Meta 공식 컬러 glyph) */}
      <a
        href={`https://www.instagram.com/${HQ_INSTAGRAM}/`}
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram"
        aria-label={t("instagramAriaLabel")}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-[0_10px_30px_rgba(0,0,0,0.18)] outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 md:h-12 md:w-12"
      >
        <InstagramGlyph size={30} />
      </a>
    </div>
  );
}

function ButtonLabel({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="
        ml-0 max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-semibold
        opacity-0 transition-all duration-200
        md:group-hover:ml-2 md:group-hover:max-w-[88px] md:group-hover:opacity-100
      "
    >
      {children}
    </span>
  );
}

"use client";

import { useTranslations } from "next-intl";
import CtaButton from "@/components/booking/CtaButton";
import InstagramButton from "./InstagramButton";
import type { Branch } from "@/config/branches";

type Props = { branch: Branch };

const PILL_MOBILE = "inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-zinc-100 text-[14px] font-semibold text-zinc-900";
const PILL_PC = "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10";

// 0-12-1, 0-14-2: 본사 FloatingActionButtons 대신 쓰는 지점 전용 플로팅.
// 순서(위→아래, 모바일은 좌→우): 인스타그램 → 상담하기 → 예약하기.
export default function BranchFloatingButtons({ branch }: Props) {
  const tc = useTranslations("Common");

  if (branch.status !== "open") return null;

  const instagramAccounts = branch.socials?.instagram ?? [];

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-[4000] flex gap-2 bg-white p-3 shadow-[0_-10px_30px_rgba(0,0,0,0.12)] md:hidden">
        <InstagramButton accounts={instagramAccounts} className={PILL_MOBILE} listSide="bottom-sheet" />
        <CtaButton
          action="consult"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-zinc-100 text-[14px] font-semibold text-zinc-900"
        >
          {tc("consultShort")}
        </CtaButton>
        <CtaButton
          action="book"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#B71919] text-[14px] font-semibold text-white"
        >
          {tc("bookNow")}
        </CtaButton>
      </div>

      <div className="fixed right-6 top-1/2 z-[4000] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <InstagramButton accounts={instagramAccounts} className={PILL_PC} listSide="left" />
        <CtaButton
          action="consult"
          className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-[14px] font-semibold text-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
        >
          {tc("consultShort")}
        </CtaButton>
        <CtaButton
          action="book"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-5 text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
        >
          {tc("bookNow")}
        </CtaButton>
      </div>

      {/* 모바일 하단 고정바에 가려지는 부분만큼 본문 패딩 */}
      <div className="h-[88px] md:hidden" aria-hidden />
    </>
  );
}

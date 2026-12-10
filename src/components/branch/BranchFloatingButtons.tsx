"use client";

import CtaButton from "@/components/booking/CtaButton";
import type { Branch } from "@/config/branches";

type Props = { branch: Branch };

// 0-12-1: 본사 FloatingActionButtons 대신 쓰는 지점 전용 플로팅. 이 지점 예약/상담만, 다른 지점 링크 없음.
export default function BranchFloatingButtons({ branch }: Props) {
  if (branch.status !== "open") return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-[4000] flex gap-2 bg-white p-3 shadow-[0_-10px_30px_rgba(0,0,0,0.12)] md:hidden">
        <CtaButton
          action="consult"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-zinc-100 text-[14px] font-semibold text-zinc-900"
        >
          상담하기
        </CtaButton>
        <CtaButton
          action="book"
          className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#B71919] text-[14px] font-semibold text-white"
        >
          예약하기
        </CtaButton>
      </div>

      <div className="fixed right-6 top-1/2 z-[4000] hidden -translate-y-1/2 flex-col gap-3 md:flex">
        <CtaButton
          action="consult"
          className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-[14px] font-semibold text-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
        >
          상담하기
        </CtaButton>
        <CtaButton
          action="book"
          className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-5 text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
        >
          예약하기
        </CtaButton>
      </div>

      {/* 모바일 하단 고정바에 가려지는 부분만큼 본문 패딩 */}
      <div className="h-[88px] md:hidden" aria-hidden />
    </>
  );
}

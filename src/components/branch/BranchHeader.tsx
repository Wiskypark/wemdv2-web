"use client";

import { useEffect, useState } from "react";
import type { Branch } from "@/config/branches";
import CtaButton from "@/components/booking/CtaButton";
import { useCameFromHq } from "./useCameFromHq";

const ACCENT = "#B71919";

export const BRANCH_HEADER_H = 64;

export const BRANCH_ANCHORS = [
  { id: "director", label: "원장 소개" },
  { id: "care", label: "대표 관리" },
  { id: "pricehours", label: "가격·영업시간" },
  { id: "reviews", label: "후기" },
  { id: "store", label: "매장" },
  { id: "location", label: "오시는 길" },
] as const;

type Props = { branch: Branch };

// 0-12-1: 지점 전용 헤더 — 본사 메뉴 없음, 가운데는 이 페이지 안 구간 이동(앵커)만.
export default function BranchHeader({ branch }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(BRANCH_ANCHORS[0].id);
  const cameFromHq = useCameFromHq();

  useEffect(() => {
    const sections = BRANCH_ANCHORS.map((a) => document.getElementById(a.id)).filter(
      (el): el is HTMLElement => !!el
    );
    if (sections.length === 0) return;

    const onScroll = () => {
      const probe = window.scrollY + BRANCH_HEADER_H + 8;
      let current = sections[0].id;
      for (const el of sections) {
        if (el.offsetTop <= probe) current = el.id;
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const goAnchor = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-[5000] bg-white/95 backdrop-blur ring-1 ring-black/5"
        style={{ height: BRANCH_HEADER_H }}
      >
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
          <button type="button" onClick={scrollToTop} className="flex items-center gap-2" aria-label="페이지 맨 위로">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-main.png" alt="WeMD" className="h-7 w-auto object-contain" />
            <span className="text-[14px] font-semibold text-zinc-900">{branch.name}</span>
          </button>

          <nav className="hidden items-center gap-6 lg:flex">
            {BRANCH_ANCHORS.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => goAnchor(a.id)}
                className={
                  active === a.id
                    ? "text-[13px] font-semibold text-[#B71919]"
                    : "text-[13px] font-semibold text-zinc-600 hover:text-zinc-900"
                }
              >
                {a.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {cameFromHq ? (
              <a
                href="/"
                className="hidden text-[12px] font-medium text-zinc-400 underline-offset-2 hover:text-zinc-700 hover:underline md:inline"
              >
                위엠디 본사로
              </a>
            ) : null}

            <CtaButton
              action="consult"
              className="hidden h-10 items-center justify-center rounded-full bg-zinc-100 px-4 text-[13px] font-semibold text-zinc-900 lg:inline-flex"
            >
              상담하기
            </CtaButton>
            <CtaButton
              action="book"
              className="hidden h-10 items-center justify-center rounded-full bg-[#B71919] px-4 text-[13px] font-semibold text-white lg:inline-flex"
            >
              예약하기
            </CtaButton>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="메뉴 열기"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-900 lg:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 7h16M4 12h16M4 17h16" stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div aria-hidden style={{ height: BRANCH_HEADER_H }} />

      {open ? (
        <div className="fixed inset-0 z-[6000] lg:hidden">
          <button
            type="button"
            aria-label="메뉴 닫기"
            className="absolute inset-0 bg-black/35"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 flex h-dvh w-[80vw] max-w-[340px] flex-col bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
            <div className="flex items-center justify-between">
              <span className="text-[14px] font-semibold text-zinc-900">{branch.name}</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="닫기" className="text-[26px] text-zinc-500">
                ×
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1">
              {BRANCH_ANCHORS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => goAnchor(a.id)}
                  className="rounded-xl px-3 py-3 text-left text-[16px] font-semibold text-zinc-900 hover:bg-zinc-50"
                >
                  {a.label}
                </button>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-2 pb-[env(safe-area-inset-bottom)]">
              {cameFromHq ? (
                <a href="/" className="text-center text-[12px] text-zinc-400 underline-offset-2 hover:underline">
                  위엠디 본사로
                </a>
              ) : null}
              <CtaButton
                action="consult"
                className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-100 text-[14px] font-semibold text-zinc-900"
              >
                상담하기
              </CtaButton>
              <CtaButton
                action="book"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] text-[14px] font-semibold text-white"
              >
                예약하기
              </CtaButton>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

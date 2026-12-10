"use client";

import React from "react";

import Link from "next/link";
import Header from "@/components/header/Header";
import BrandStorySection from "@/components/brand/BrandStorySection";
import ProgramCategoriesSection from "@/components/sections/ProgramCategoriesSection";
import CareApproachSection from "@/components/sections/CareApproachSection";
import BranchesSection from "@/components/sections/BranchesSection";
import FranchiseSection from "@/components/sections/FranchiseSection";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { BOOKING_URL } from "@/config/nav";

const HEADER_H = 78;

export default function HomePage() {
  return (
    <>
      {/* Mobile UI (상단바/햄버거/드로어/FAB/TOP) */}
      <MobileShell
        variant="home"
        bookingUrl={BOOKING_URL}
        showReviewsLink
      />

      {/* PC에서만 Header */}
      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white">
        {/* ===== HERO ===== */}
        <section
          id="hero"
          className="
            relative w-full overflow-hidden bg-black
            h-[100svh]
            md:h-[100vh]
          "
        >
          <video
            className="
              absolute inset-0 h-full w-full
              object-cover
              scale-[1.08]
              md:scale-[1.04]
              origin-center
            "
            src="/intro/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          <div className="absolute inset-0 bg-transparent" />

          {/* 타이틀/서브문구 제거: 레이아웃 유지용 컨테이너만 */}
          <div
            className="
              relative z-10 mx-auto flex h-full
              max-w-6xl items-center
              px-4 pt-[88px]
              md:pt-[78px]
            "
          >
            <h1 className="sr-only">위엠디 에스테틱 공식 홈페이지</h1>
            <p className="sr-only">작은얼굴관리, 바디, 스킨 관리 에스테틱. 본점은 강동구 둔촌동역 1분.</p>
          </div>
        </section>

        {/* 섹션들 — 0-11-5: 히어로 → 브랜드 → 프로그램 카테고리 → 관리 방식 → 지점 찾기 → 가맹(준비 중) → 푸터 */}
        <div className="bg-white">
          <section
            id="brand"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <BrandStorySection />
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section
            id="programs"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <ProgramCategoriesSection />
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section
            id="approach"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <CareApproachSection />
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section
            id="branches"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <BranchesSection />
            <div className="mx-auto max-w-6xl px-4 pb-10 text-center md:px-8">
              <Link
                href="/branches/dunchon?from=hq"
                className="text-[13px] font-semibold text-zinc-500 underline-offset-2 hover:text-[#B71919] hover:underline"
              >
                지점별 후기 보기 →
              </Link>
            </div>
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section
            id="franchise"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <FranchiseSection />
          </section>
        </div>

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}
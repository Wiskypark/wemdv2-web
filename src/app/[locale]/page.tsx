"use client";

import React from "react";

import { useTranslations } from "next-intl";
import Header from "@/components/header/Header";
import BrandTitleHeader from "@/components/brand/BrandTitleHeader";
import HandCopy from "@/components/brand/HandCopy";
import HandSketchImage from "@/components/brand/HandSketchImage";
import { hqHandLineApproved } from "@/config/brand";
import BrandStorySection from "@/components/brand/BrandStorySection";
import ProgramCategoriesSection from "@/components/sections/ProgramCategoriesSection";
import CareApproachSection from "@/components/sections/CareApproachSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import BranchesSection from "@/components/sections/BranchesSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { BOOKING_URL } from "@/config/nav";

const HEADER_H = 78;

export default function HomePage() {
  const t = useTranslations("Meta");
  const tHand = useTranslations("HandSketch");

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
        {/* ===== 0. 히어로 ===== */}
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
            <h1 className="sr-only">{t("heroTitle")}</h1>
            <p className="sr-only">{t("heroDesc")}</p>
          </div>
        </section>

        {/* 섹션들 — 0-15: 히어로 → Brand Story 제목 → 손 문안 A → 손 사진/영상 → 미션 → 관리 카테고리 → 관리 방식 → 지점 → 전체 리뷰 → 컨택 → 푸터 */}
        <div className="bg-white">
          <section
            id="brand"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white pt-16 md:pt-24"
          >
            <div className="mx-auto max-w-6xl px-4">
              <BrandTitleHeader />
            </div>
          </section>

          {/* 0-23-1: Brand Story 손 구간 — PC는 왼쪽 글/오른쪽 스케치(좌우), 모바일은 위아래 */}
          <section className="bg-white">
            <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
              <div className="grid gap-10 md:grid-cols-2 md:items-stretch md:gap-12">
                <HandCopy leadLarge />
                <div className="flex flex-col items-center text-center md:h-full">
                  <HandSketchImage
                    variant="main"
                    className="aspect-[1199/1312] w-full max-w-md rounded-[20px] md:aspect-auto md:h-auto md:min-h-0 md:w-full md:max-w-none md:flex-1"
                  />
                  {hqHandLineApproved ? (
                    <p className="mt-6 shrink-0 text-[16px] leading-relaxed text-zinc-700 md:text-[18px]">
                      {tHand("hqLine")}
                    </p>
                  ) : null}
                </div>
              </div>
            </div>
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section className="bg-white">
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
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <section
            id="reviews"
            style={{ scrollMarginTop: HEADER_H }}
            className="bg-white"
          >
            <ReviewsSection />
          </section>

          <div className="h-px w-full bg-zinc-100/80" />

          <ContactSection />
        </div>

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import ProgramPage, {
  ProgramBase,
  ProgramPageConfig,
} from "@/components/program/ProgramPage";
import { BOOKING_URL } from "@/config/nav";

export default function FaceCareClient() {
  const tPrograms = useTranslations("Programs");
  const tDetails = useTranslations("ProgramDetails");
  const programs: ProgramBase[] = useMemo(
    () => [
      {
        slug: "face-slimming",
        titleKo: tPrograms("face-slimming"),
        titleEn: "Face Slimming Treatment",

        heroImgSrc: "/programs/face/face-slimming-hero.png",
        infoImgSrc: "/programs/face/face-slimming-info.png",

        durationMin: 80,
        priceOnce: 150000,
        priceTen: 120000,

        steps: tDetails.raw("face-slimming.steps"),

        introTitle: tDetails("face-slimming.introTitle"),

        introBody: tDetails("face-slimming.introBody"),

        recommendedTargets: tDetails.raw("face-slimming.recommendedTargets"),
        // FAQ는 src/config/faqData.ts로 이동(0-6-3, 중복 제거)
      },

      {
        slug: "facial-lifting",
        titleKo: tPrograms("facial-lifting"),
        titleEn: "Facial Lifting Treatment",

        heroImgSrc: "/programs/face/facial-lifting-hero.png",
        infoImgSrc: "/programs/face/facial-lifting-info.png",

        durationMin: 60,
        priceOnce: 110000,
        priceTen: 90000,

        steps: tDetails.raw("facial-lifting.steps"),

        introTitle: tDetails("facial-lifting.introTitle"),

        introBody: tDetails("facial-lifting.introBody"),

        recommendedTargets: tDetails.raw("facial-lifting.recommendedTargets"),
      },

      {
        slug: "face-vline",
        titleKo: tPrograms("face-vline"),
        titleEn: "Face V-Line Treatment",

        heroImgSrc: "/programs/face/ellazo-face-hero.png",
        infoImgSrc: "/programs/face/ellazo-face-info.png",

        durationMin: 70,
        priceOnce: 130000,
        priceTen: 110000,

        steps: tDetails.raw("face-vline.steps"),

        introTitle: tDetails("face-vline.introTitle"),

        introBody: tDetails("face-vline.introBody"),

        recommendedTargets: tDetails.raw("face-vline.recommendedTargets"),
      },

      {
        slug: "face-balance",
        titleKo: tPrograms("face-balance"),
        titleEn: "Facial Balance Treatment",

        heroImgSrc: "/programs/face/face-balance-hero.png",
        infoImgSrc: "/programs/face/face-balance-info.png",

        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,

        steps: tDetails.raw("face-balance.steps"),

        introTitle: tDetails("face-balance.introTitle"),

        introBody: tDetails("face-balance.introBody"),

        recommendedTargets: tDetails.raw("face-balance.recommendedTargets"),
      },

      {
        slug: "wedding",
        titleKo: tPrograms("wedding"),
        titleEn: "Wedding Care",

        heroImgSrc: "/programs/custom/wedding-hero.png",
        infoImgSrc: "/programs/custom/wedding-info.png",

        durationMin: 110,
        priceOnce: 200000,
        priceTen: 180000,

        steps: tDetails.raw("wedding.steps"),

        introTitle: tDetails("wedding.introTitle"),

        introBody: tDetails("wedding.introBody"),

        recommendedTargets: tDetails.raw("wedding.recommendedTargets"),
      },
    ],
    [tPrograms, tDetails]
  );

  const config: ProgramPageConfig = {
    basePath: "/face",

    heroImageSrc: "/programs/face/facial-lifting-hero.png",
    infoImageSrc: "/programs/face/facial-lifting-info.png",

    bookingUrl: BOOKING_URL,

    programs,
  };

  return <ProgramPage config={config} />;
}
"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import ProgramPage, {
  type ProgramBase,
  type ProgramPageConfig,
} from "@/components/program/ProgramPage";
import { BOOKING_URL } from "@/config/nav";

export default function CustomCareClient() {
  const tPrograms = useTranslations("Programs");
  const tDetails = useTranslations("ProgramDetails");
  const programs: ProgramBase[] = useMemo(
    () => [
      {
        slug: "apple-hip",
        titleKo: tPrograms("apple-hip"),
        titleEn: "Apple Hip & Pelvis Care",

        heroImgSrc: "/programs/custom/apple-hip-hero.png",
        infoImgSrc: "/programs/custom/apple-hip-info.png",

        durationMin: 60,
        priceOnce: 120000,
        priceTen: 100000,

        steps: tDetails.raw("apple-hip.steps"),

        introTitle: tDetails("apple-hip.introTitle"),

        introBody: tDetails("apple-hip.introBody"),

        recommendedTargets: tDetails.raw("apple-hip.recommendedTargets"),
      },

      {
        slug: "runner-recovery",
        titleKo: tPrograms("runner-recovery"),
        titleEn: "Running Recovery Care",

        heroImgSrc: "/programs/custom/runner-recovery-hero.png",
        infoImgSrc: "/programs/custom/runner-recovery-info.png",

        durationMin: 120,
        priceOnce: 200000,
        priceTen: 180000,

        steps: tDetails.raw("runner-recovery.steps"),

        introTitle: tDetails("runner-recovery.introTitle"),

        introBody: tDetails("runner-recovery.introBody"),

        recommendedTargets: tDetails.raw("runner-recovery.recommendedTargets"),
      },

      {
        slug: "golf",
        titleKo: tPrograms("golf"),
        titleEn: "Golf Care",

        heroImgSrc: "/programs/custom/golf-hero.png",
        infoImgSrc: "/programs/custom/golf-info.png",

        durationMin: 60,
        priceOnce: 120000,
        priceTen: 100000,

        steps: tDetails.raw("golf.steps"),

        introTitle: tDetails("golf.introTitle"),

        introBody: tDetails("golf.introBody"),

        recommendedTargets: tDetails.raw("golf.recommendedTargets"),
      },
    ],
    [tPrograms, tDetails]
  );

  const config: ProgramPageConfig = {
    basePath: "/custom",

    heroImageSrc: "/programs/custom/apple-hip-hero.png",
    infoImageSrc: "/programs/custom/apple-hip-info.png",

    bookingUrl: BOOKING_URL,

    programs,
  };

  return <ProgramPage config={config} />;
}
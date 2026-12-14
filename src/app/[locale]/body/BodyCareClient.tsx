"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import ProgramPage, {
  type ProgramBase,
  type ProgramPageConfig,
} from "@/components/program/ProgramPage";
import { BOOKING_URL } from "@/config/nav";

export default function BodyCareClient() {
  const tPrograms = useTranslations("Programs");
  const tDetails = useTranslations("ProgramDetails");
  const programs: ProgramBase[] = useMemo(
    () => [
      {
        slug: "body-upper",
        titleKo: tPrograms("body-upper"),
        titleEn: "Upper Body Treatment",

        heroImgSrc: "/programs/body/body-upper-hero.png",
        infoImgSrc: "/programs/body/body-upper-info.png",

        durationMin: 50,
        priceOnce: 130000,
        priceTen: 110000,

        steps: tDetails.raw("body-upper.steps"),

        introTitle: tDetails("body-upper.introTitle"),

        introBody: tDetails("body-upper.introBody"),

        recommendedTargets: tDetails.raw("body-upper.recommendedTargets"),
      },

      {
        slug: "body-lower",
        titleKo: tPrograms("body-lower"),
        titleEn: "Lower Body Treatment",

        heroImgSrc: "/programs/body/body-lower-hero.png",
        infoImgSrc: "/programs/body/body-lower-info.png",

        durationMin: 50,
        priceOnce: 130000,
        priceTen: 110000,

        steps: tDetails.raw("body-lower.steps"),

        introTitle: tDetails("body-lower.introTitle"),

        introBody: tDetails("body-lower.introBody"),

        recommendedTargets: tDetails.raw("body-lower.recommendedTargets"),
      },

      {
        slug: "body-sline",
        titleKo: tPrograms("body-sline"),
        titleEn: "S-Line Body Treatment",

        heroImgSrc: "/programs/body/body-sline-hero.png",
        infoImgSrc: "/programs/body/body-sline-info.png",

        durationMin: 100,
        priceOnce: 190000,
        priceTen: 170000,

        steps: tDetails.raw("body-sline.steps"),

        introTitle: tDetails("body-sline.introTitle"),

        introBody: tDetails("body-sline.introBody"),

        recommendedTargets: tDetails.raw("body-sline.recommendedTargets"),
      },

      {
        slug: "round-shoulder",
        titleKo: tPrograms("round-shoulder"),
        titleEn: "Round Shoulder Treatment",

        heroImgSrc: "/programs/custom/round-shoulder-hero.png",
        infoImgSrc: "/programs/custom/round-shoulder-info.png",

        durationMin: 70,
        priceOnce: 150000,
        priceTen: 130000,

        steps: tDetails.raw("round-shoulder.steps"),

        introTitle: tDetails("round-shoulder.introTitle"),

        introBody: tDetails("round-shoulder.introBody"),

        recommendedTargets: tDetails.raw("round-shoulder.recommendedTargets"),
      },
    ],
    [tPrograms, tDetails]
  );

  const config: ProgramPageConfig = {
    basePath: "/body",

    heroImageSrc: "/programs/body/body-upper-hero.png",
    infoImageSrc: "/programs/body/body-upper-info.png",

    bookingUrl: BOOKING_URL,
    programs,
  };

  return <ProgramPage config={config} />;
}
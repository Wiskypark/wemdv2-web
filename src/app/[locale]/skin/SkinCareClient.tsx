"use client";

import React, { useMemo } from "react";
import { useTranslations } from "next-intl";
import ProgramPage, {
  ProgramBase,
  ProgramPageConfig,
} from "@/components/program/ProgramPage";
import { BOOKING_URL } from "@/config/nav";

export default function SkinCareClient() {
  const tPrograms = useTranslations("Programs");
  const tDetails = useTranslations("ProgramDetails");
  const programs: ProgramBase[] = useMemo(
    () => [
      {
        slug: "moisture",
        titleKo: tPrograms("moisture"),
        titleEn: "Moisture Care",

        heroImgSrc: "/programs/skin/moisture-hero.png",
        infoImgSrc: "/programs/skin/moisture-info.png",

        durationMin: 60,
priceOnce: 100000,
priceTen: 70000,

steps: tDetails.raw("moisture.steps"),

introTitle: tDetails("moisture.introTitle"),

introBody: tDetails("moisture.introBody"),

recommendedTargets: tDetails.raw("moisture.recommendedTargets"),
      },

      {
        slug: "trouble",
        titleKo: tPrograms("trouble"),
        titleEn: "Trouble Care",

        heroImgSrc: "/programs/skin/trouble-hero.png",
        infoImgSrc: "/programs/skin/trouble-info.jpg",

        durationMin: 70,
priceOnce: 130000,
priceTen: 100000,

steps: tDetails.raw("trouble.steps"),

introTitle: tDetails("trouble.introTitle"),

introBody: tDetails("trouble.introBody"),

recommendedTargets: tDetails.raw("trouble.recommendedTargets"),
      },

      {
        slug: "glow",
        titleKo: tPrograms("glow"),
        titleEn: "Glow Care",

        heroImgSrc: "/programs/skin/glow-hero.jpg",
        infoImgSrc: "/programs/skin/glow-info.jpg",

        durationMin: 70,
priceOnce: 150000,
priceTen: 120000,

steps: tDetails.raw("glow.steps"),

introTitle: tDetails("glow.introTitle"),

introBody: tDetails("glow.introBody"),

recommendedTargets: tDetails.raw("glow.recommendedTargets"),
      },

      {
        slug: "ampoule",
        titleKo: tPrograms("ampoule"),
        titleEn: "Ampoule Boosting",

        heroImgSrc: "/programs/skin/ampoule-hero.png",
        infoImgSrc: "/programs/skin/ampoule-info.jpg",

        durationMin: 80,
priceOnce: 200000,
priceTen: 170000,

steps: tDetails.raw("ampoule.steps"),

introTitle: tDetails("ampoule.introTitle"),

introBody: tDetails("ampoule.introBody"),

recommendedTargets: tDetails.raw("ampoule.recommendedTargets"),
      },
    ],
    [tPrograms, tDetails]
  );

  const config: ProgramPageConfig = {
    basePath: "/skin",

    heroImageSrc: "/programs/skin/moisture-hero.png",
    infoImageSrc: "/programs/skin/moisture-info.png",

    bookingUrl: BOOKING_URL,

    programs,
  };

  return <ProgramPage config={config} />;
}
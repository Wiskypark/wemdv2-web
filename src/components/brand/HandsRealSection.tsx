"use client";

import { useTranslations } from "next-intl";
import HandCopy from "./HandCopy";
import HandWaysCards from "./HandWaysCards";
import PinkyZoomImage from "./PinkyZoomImage";

type Props = {
  bridge: string;
  main: string;
  mainSquare?: string;
  pinky: string;
  texture?: string;
};

// 0-20-2-4: 실사가 준비된 지점(둔촌점)의 손 섹션. 손 문안 A안 아래에
// director-hands-bridge → hands-main → hands-pinky(스크롤 줌) → hands-texture 순서로 배치.
export default function HandsRealSection({ bridge, main, mainSquare, pinky, texture }: Props) {
  const t = useTranslations("HandStory");

  return (
    <div>
      <HandCopy />
      <div className="mt-10 space-y-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bridge}
          alt={t("mediaAlt")}
          className="mx-auto aspect-[4/5] w-full max-w-xl rounded-[20px] object-cover"
          draggable={false}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={main}
          alt={t("mediaAlt")}
          className="mx-auto block w-full max-w-xl rounded-[20px] object-cover md:hidden"
          draggable={false}
        />
        {mainSquare ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mainSquare}
            alt={t("mediaAlt")}
            className="mx-auto hidden aspect-square w-full max-w-xl rounded-[20px] object-cover md:block"
            draggable={false}
          />
        ) : null}

        <div className="mx-auto max-w-xl">
          <PinkyZoomImage src={pinky} alt={t("mediaAlt")} className="aspect-square w-full rounded-[20px]" />
          <p className="mt-3 text-center text-[14px] leading-relaxed text-zinc-600">{t("pinkyCaption")}</p>
        </div>

        {texture ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={texture}
            alt={t("mediaAlt")}
            className="mx-auto aspect-square w-40 rounded-2xl object-cover md:w-56"
            draggable={false}
          />
        ) : null}
      </div>
      <div className="mt-12">
        <HandWaysCards />
      </div>
    </div>
  );
}

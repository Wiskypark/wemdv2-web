"use client";

import { useTranslations } from "next-intl";
import HandCopy from "./HandCopy";
import HandWaysCards from "./HandWaysCards";
import HandsPhotoStack from "./HandsPhotoStack";

type Props = {
  bridge: string;
  career: string;
  texture: string;
  main: string;
  mainSquare?: string;
};

// 0-23-4: 실사가 준비된 지점(둔촌점)의 손 섹션. 왼쪽 손 문안 A안, 오른쪽 사진 묶음(지그재그로 히어로와 반대 방향).
// 그 아래 두 손이 다 나온 메인 사진 + 캡션.
export default function HandsRealSection({ bridge, career, texture, main, mainSquare }: Props) {
  const t = useTranslations("HandStory");

  return (
    <div>
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
        <HandCopy />
        <HandsPhotoStack bridge={bridge} career={career} texture={texture} alt={t("mediaAlt")} />
      </div>

      <div className="mx-auto mt-12 max-w-xl">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={main}
          alt={t("mediaAlt")}
          className="mx-auto block w-full rounded-[20px] object-cover md:hidden"
          draggable={false}
        />
        {mainSquare ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={mainSquare}
            alt={t("mediaAlt")}
            className="mx-auto hidden aspect-square w-full rounded-[20px] object-cover md:block"
            draggable={false}
          />
        ) : null}
        <p className="mt-3 text-center text-[14px] leading-relaxed text-zinc-600">{t("pinkyCaption")}</p>
      </div>

      <div className="mt-12">
        <HandWaysCards />
      </div>
    </div>
  );
}

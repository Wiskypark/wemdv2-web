import { useTranslations } from "next-intl";
import { HAND_SKETCH } from "@/config/brand";

type Props = {
  variant?: "main" | "single";
  className?: string;
};

// 0-21/0-22: 본사·지점 공통 브랜드 손 스케치. 배경이 흰색(#FBFAF9)에 가까워
// mix-blend-mode: multiply로 섹션 배경과 경계가 보이지 않게 한다.
export default function HandSketchImage({ variant = "main", className = "" }: Props) {
  const t = useTranslations("HandSketch");
  const sketch = HAND_SKETCH[variant];

  return (
    <picture>
      <source srcSet={sketch.webp} type="image/webp" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={sketch.jpg}
        alt={t("alt")}
        width={sketch.width}
        height={sketch.height}
        draggable={false}
        className={className}
        style={{ backgroundColor: "#FBFAF9", mixBlendMode: "multiply" }}
      />
    </picture>
  );
}

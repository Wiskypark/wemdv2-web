import { useTranslations } from "next-intl";
import { HAND_SKETCH } from "@/config/brand";

type Props = {
  variant?: "main" | "single";
  className?: string; // 바깥 박스(크기·위치·모서리) 클래스
  fit?: "contain" | "cover"; // 생략하면 variant 기본값(main=contain, single=cover)
};

// 0-21/0-22: 본사·지점 공통 브랜드 손 스케치. 이미지 배경이 거의 흰색(#FBFAF9)이라
// 바깥 박스 배경도 같은 색으로 맞춰서 페이지 흰색과의 경계가 보이지 않게 한다(0-22 확인 반영).
export default function HandSketchImage({ variant = "main", className = "", fit: fitProp }: Props) {
  const t = useTranslations("HandSketch");
  const sketch = HAND_SKETCH[variant];
  const resolvedFit = fitProp ?? (variant === "main" ? "contain" : "cover");
  const fit = resolvedFit === "cover" ? "object-cover" : "object-contain";

  return (
    <div className={`overflow-hidden ${className}`} style={{ backgroundColor: "#FBFAF9" }}>
      <picture>
        <source srcSet={sketch.webp} type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={sketch.jpg}
          alt={t("alt")}
          width={sketch.width}
          height={sketch.height}
          draggable={false}
          className={`h-full w-full ${fit}`}
        />
      </picture>
    </div>
  );
}

import Image from "next/image";

type Props = {
  size?: number; // 표시 크기(px). Meta 가이드: 최소 29px
  className?: string;
  decorative?: boolean; // 옆에 "인스타그램" 글자가 이미 있으면 true(중복 안내 방지)
};

// 0-16: Meta 공식 브랜드 리소스의 멀티컬러 glyph만 사용(변형 금지).
// 원본 출처: _handoff/assets/instagram/01 Static Glyph/01 Gradient Glyph/
// 웹용(크기만 줄인 동일 파일): public/icons/instagram-glyph-gradient-{128,256}.png
// 이 컴포넌트 하나로 플로팅·컨택·지점 버튼·히어로·푸터 전부 재사용.
export default function InstagramGlyph({ size = 32, className, decorative = false }: Props) {
  const safeSize = Math.max(size, 29); // Meta 가이드: 최소 29×29px
  const src = safeSize >= 40 ? "/icons/instagram-glyph-gradient-256.png" : "/icons/instagram-glyph-gradient-128.png";

  return (
    <Image
      src={src}
      alt={decorative ? "" : "Instagram"}
      aria-hidden={decorative}
      width={safeSize}
      height={safeSize}
      className={className}
      style={{ width: safeSize, height: safeSize }}
    />
  );
}

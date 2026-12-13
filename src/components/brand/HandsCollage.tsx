"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type CollageItem = {
  img: string;
  cx: number;
  cy: number;
  w: number;
  rotate: number;
  z: number;
  kind: "director" | "hands" | "space";
};

// 0-24-3: 좌표·회전·겹침 순서는 Wemdibs/09_둔촌점_사진콜라주/layout.json 그대로.
const PC_LAYOUT: CollageItem[] = [
  { img: "space-01", cx: 20, cy: 17, w: 26, rotate: -9, z: 1, kind: "space" },
  { img: "director-hall", cx: 47, cy: 13, w: 20, rotate: 4, z: 2, kind: "director" },
  { img: "space-02", cx: 76, cy: 15, w: 24, rotate: 10, z: 1, kind: "space" },
  { img: "director-logo", cx: 82, cy: 42, w: 22, rotate: -6, z: 3, kind: "director" },
  { img: "hands-main", cx: 17, cy: 45, w: 25, rotate: 7, z: 3, kind: "hands" },
  { img: "cut-12", cx: 80, cy: 72, w: 22, rotate: 8, z: 2, kind: "director" },
  { img: "space-03", cx: 20, cy: 78, w: 22, rotate: -6, z: 2, kind: "space" },
  { img: "hands-overlap", cx: 43, cy: 84, w: 21, rotate: -3, z: 4, kind: "hands" },
  { img: "director-smile", cx: 63, cy: 80, w: 20, rotate: -10, z: 3, kind: "director" },
  { img: "director-hands", cx: 50, cy: 46, w: 36, rotate: 2, z: 6, kind: "director" },
];

const MOBILE_LAYOUT: CollageItem[] = [
  { img: "director-hall", cx: 20, cy: 17, w: 30, rotate: -6, z: 2, kind: "director" },
  { img: "director-logo", cx: 78, cy: 16, w: 34, rotate: 7, z: 3, kind: "director" },
  { img: "hands-main", cx: 19, cy: 70, w: 34, rotate: 5, z: 3, kind: "hands" },
  { img: "director-smile", cx: 78, cy: 82, w: 32, rotate: -6, z: 4, kind: "director" },
  { img: "hands-overlap", cx: 46, cy: 88, w: 28, rotate: 4, z: 5, kind: "hands" },
  { img: "director-hands", cx: 52, cy: 48, w: 46, rotate: 2, z: 6, kind: "director" },
];

function Photo({
  item,
  index,
  visible,
  alt,
}: {
  item: CollageItem;
  index: number;
  visible: boolean;
  alt: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="absolute cursor-pointer rounded-[4px] border-[10px] border-white bg-white shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-all duration-500 ease-out"
      style={{
        left: `${item.cx}%`,
        top: `${item.cy}%`,
        width: `${item.w}%`,
        zIndex: hovered ? 50 : item.z,
        opacity: visible ? 1 : 0,
        transitionDelay: visible ? `${index * 60}ms` : "0ms",
        transform: visible
          ? `translate(-50%, -50%) rotate(${hovered ? 0 : item.rotate}deg) scale(${hovered ? 1.04 : 1})`
          : `translate(-50%, calc(-50% - 24px)) rotate(${item.rotate}deg) scale(0.96)`,
      }}
    >
      <picture>
        <source srcSet={`/branches/dunchon/collage/${item.img}.webp`} type="image/webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/branches/dunchon/collage/${item.img}.jpg`} alt={alt} className="block w-full rounded-[2px]" draggable={false} />
      </picture>
    </div>
  );
}

// 0-24-3: 책상 위에 사진을 흩어 놓은 무드보드 느낌의 손 섹션 콜라주. PC 10장 / 모바일 6장.
export default function HandsCollage() {
  const t = useTranslations("HandStory");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const altFor = (kind: CollageItem["kind"]) => t(`collageAlt.${kind}`);

  // 뒤 장(z가 작은 것)부터 먼저 나타나도록 z 오름차순으로 애니메이션 순서를 매김
  const pcOrdered = [...PC_LAYOUT].sort((a, b) => a.z - b.z);
  const mobileOrdered = [...MOBILE_LAYOUT].sort((a, b) => a.z - b.z);

  return (
    <div ref={containerRef} className="mx-auto w-full max-w-[680px]">
      <div className="relative hidden aspect-square w-full md:block">
        {pcOrdered.map((item, i) => (
          <Photo key={item.img} item={item} index={i} visible={visible} alt={altFor(item.kind)} />
        ))}
      </div>
      <div className="relative aspect-[4/5] w-full md:hidden">
        {mobileOrdered.map((item, i) => (
          <Photo key={item.img} item={item} index={i} visible={visible} alt={altFor(item.kind)} />
        ))}
      </div>
    </div>
  );
}

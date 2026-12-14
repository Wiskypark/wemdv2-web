"use client";

import React, { useState } from "react";
import Image from "next/image";
import Modal from "@/components/common/Modal";

const ACCENT = "#B71919";

type Photo = { src: string; alt: string };

type Props = {
  photos: Photo[];
  title?: string;
  desc?: string;
};

// 0-11-2-7: 지점 페이지에서 재사용. photos는 호출하는 쪽(지점 config)에서 넘겨준다.
export default function StoreAmbienceSection({ photos, title = "매장은 이런 공간입니다", desc }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  if (photos.length === 0) {
    return (
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
          <SectionHeading title={title} desc={desc} />
          <div className="mt-8 flex h-[200px] items-center justify-center rounded-[20px] bg-zinc-100 text-[14px] text-zinc-500">
            매장 사진 준비중
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <SectionHeading title={title} desc={desc} />

        {/* PC: 2x2 그리드 / 모바일: 가로 스와이프 */}
        <div className="mt-8 hidden gap-4 md:grid md:grid-cols-2">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpenIdx(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-black/5"
              aria-label={`${p.alt} 크게 보기`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                sizes="(min-width: 768px) 46vw, 100vw"
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ))}
        </div>

        <div
          className="
            mt-8 flex gap-3 overflow-x-auto px-4 pb-2
            -mx-4 snap-x snap-mandatory
            [scrollbar-width:none] [-ms-overflow-style:none]
            md:hidden
          "
        >
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpenIdx(i)}
              className="relative aspect-[4/3] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[18px] ring-1 ring-black/5"
              aria-label={`${p.alt} 크게 보기`}
            >
              <Image src={p.src} alt={p.alt} fill loading="lazy" sizes="80vw" className="object-cover" />
            </button>
          ))}

          <style jsx global>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
        </div>
      </div>

      <Modal open={openIdx !== null} onClose={() => setOpenIdx(null)} labelledBy="store-ambience-modal-title">
        {openIdx !== null ? (
          <div className="p-3">
            <p id="store-ambience-modal-title" className="sr-only">
              {photos[openIdx].alt}
            </p>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px]">
              <Image
                src={photos[openIdx].src}
                alt={photos[openIdx].alt}
                fill
                sizes="(min-width: 768px) 560px, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

function SectionHeading({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="text-left md:text-center">
      <div className="font-['Pretendard'] font-bold text-[13px] tracking-[0.28em]" style={{ color: ACCENT }}>
        SPACE
      </div>
      <h2 className="mt-2 font-['Pretendard'] font-light text-[26px] leading-[32px] text-zinc-900 md:text-[34px] md:leading-[40px]">
        {title}
      </h2>
      {desc ? (
        <p className="mt-2 font-['Pretendard'] font-light text-[15px] text-zinc-500 md:text-[16px]">{desc}</p>
      ) : null}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Modal from "@/components/common/Modal";

const ACCENT = "#B71919";

const PHOTOS = [
  { src: "/branches/dunchon/01.jpg", alt: "위엠디 둔촌본점 내부 1" },
  { src: "/branches/dunchon/02.jpg", alt: "위엠디 둔촌본점 내부 2" },
  { src: "/branches/dunchon/03.jpg", alt: "위엠디 둔촌본점 내부 3" },
  { src: "/branches/dunchon/04.jpg", alt: "위엠디 둔촌본점 내부 4" },
];

export default function StoreAmbienceSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <div className="text-left md:text-center">
          <div
            className="font-['Pretendard'] font-bold text-[13px] tracking-[0.28em]"
            style={{ color: ACCENT }}
          >
            SPACE
          </div>
          <h2 className="mt-2 font-['Pretendard'] font-light text-[26px] leading-[32px] text-zinc-900 md:text-[34px] md:leading-[40px]">
            위엠디 둔촌본점, 이런 공간입니다
          </h2>
          <p className="mt-2 font-['Pretendard'] font-light text-[15px] text-zinc-500 md:text-[16px]">
            편안하게 쉬어 가실 수 있도록 준비했습니다.
          </p>
        </div>

        {/* PC: 2x2 그리드 / 모바일: 가로 스와이프 */}
        <div className="mt-8 hidden gap-4 md:grid md:grid-cols-2">
          {PHOTOS.map((p, i) => (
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
          {PHOTOS.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setOpenIdx(i)}
              className="relative aspect-[4/3] w-[78vw] shrink-0 snap-start overflow-hidden rounded-[18px] ring-1 ring-black/5"
              aria-label={`${p.alt} 크게 보기`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading="lazy"
                sizes="80vw"
                className="object-cover"
              />
            </button>
          ))}

          <style jsx global>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/branches/dunchon"
            className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 px-6 text-[14px] font-semibold text-zinc-800 hover:border-zinc-400"
          >
            지점 안내 보기
          </Link>
        </div>
      </div>

      <Modal open={openIdx !== null} onClose={() => setOpenIdx(null)} labelledBy="store-ambience-modal-title">
        {openIdx !== null ? (
          <div className="p-3">
            <p id="store-ambience-modal-title" className="sr-only">
              {PHOTOS[openIdx].alt}
            </p>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px]">
              <Image
                src={PHOTOS[openIdx].src}
                alt={PHOTOS[openIdx].alt}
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

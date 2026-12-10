"use client";

import { useEffect, useRef, useState } from "react";
import { HAND_STORY_PARAGRAPHS, HAND_WAYS } from "@/config/brandCopy";

type Props = {
  media?: string[]; // 지점 손 사진/영상. 없으면 회색 "자료 대기" 박스
};

// 0-13-2: 본사 홈 "위엠디 관리 방식"과 지점 페이지 "손 구간"이 공유하는 컴포넌트.
export default function HandStory({ media = [] }: Props) {
  return (
    <div>
      {media.length > 0 ? (
        <div className="grid gap-3 md:grid-cols-3">
          {media.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={`대표원장 손 ${i + 1}`}
              className="aspect-[4/3] w-full rounded-[20px] object-cover grayscale"
            />
          ))}
        </div>
      ) : (
        <div className="flex h-[180px] w-full items-center justify-center rounded-[20px] bg-zinc-100 text-[14px] text-zinc-500 md:h-[280px]">
          자료 대기: 대표원장 손 사진/영상
        </div>
      )}

      <div className="mx-auto mt-10 max-w-xl text-center">
        {HAND_STORY_PARAGRAPHS.map((block, i) => (
          <FadeBlock key={i} delay={i * 80}>
            <p className="mt-6 text-[16px] leading-relaxed text-zinc-800 md:text-[18px]">
              {block.map((line, j) => (
                <span key={j}>
                  {line}
                  {j < block.length - 1 ? <br /> : null}
                </span>
              ))}
            </p>
          </FadeBlock>
        ))}
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {HAND_WAYS.map((w) => (
          <div key={w.title} className="rounded-3xl bg-zinc-50 p-6 ring-1 ring-black/5">
            <div className="text-[15px] font-semibold text-zinc-900">{w.title}</div>
            <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{w.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function FadeBlock({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(10px)",
      }}
      className="transition-all duration-700 ease-out"
    >
      {children}
    </div>
  );
}

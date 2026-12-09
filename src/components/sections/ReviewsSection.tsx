"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Modal from "@/components/common/Modal";
import { REVIEWS, NAVER_REVIEWS_URL, SPONSORED_DISCLOSURE, type Review } from "@/config/reviews";

const ACCENT = "#B71919";

// 카드 톤(은은한 웜 베이지)
const CARD_BG = "#F4EEE8";
const CARD_BORDER = "rgba(0,0,0,0.06)";
const FADE_BG = "#FFFFFF";

const AUTOPLAY_MS = 4000;
const DRAG_START_THRESHOLD = 8; // px — 이 이상 움직여야 드래그로 판정, 그 전엔 버튼 클릭을 막지 않음

function Stars({ stars }: { stars: number }) {
  return (
    <div className="flex gap-[2px]">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="text-[13px] leading-none"
          style={{ color: i < stars ? ACCENT : "rgba(0,0,0,0.14)" }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

function ArrowIcon({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      {dir === "left" ? (
        <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

export default function ReviewsSection() {
  const count = REVIEWS.length;

  // 무한 루프: 리뷰 배열을 3번 이어 붙이고 가운데 구간(count ~ count*2-1)에서 시작.
  // index는 계속 늘어나기만 하다가(또는 줄기만 하다가) 가운데 구간을 벗어나면
  // 애니메이션 없이 count만큼 되돌려서 같은 자리처럼 보이게 한다.
  const extended = useMemo(() => [...REVIEWS, ...REVIEWS, ...REVIEWS], []);
  const [index, setIndex] = useState(count);
  const [skipTransition, setSkipTransition] = useState(false);

  const realIndex = ((index % count) + count) % count;

  // 반응형
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [vw, setVw] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const measure = () => {
      const w = wrapRef.current?.getBoundingClientRect().width ?? window.innerWidth;
      setVw(Math.round(w));
      setIsDesktop(window.matchMedia("(min-width: 768px)").matches);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // 카드 크기
  const gap = isDesktop ? 28 : 18;
  const cardW = isDesktop ? 360 : Math.min(Math.round(vw * 0.8), 340);
  const cardH = isDesktop ? 430 : 360;

  // 첫 카드를 콘텐츠 왼쪽 여백에 맞춰 시작(데스크탑은 섹션 좌측선과 동일, 모바일은 좌측 거터만큼만 inset)
  const leftInset = isDesktop ? 0 : 16;
  const baseTranslateX = -(index * (cardW + gap)) + leftInset;

  const goPrev = () => setIndex((p) => p - 1);
  const goNext = () => setIndex((p) => p + 1);

  // 가운데 구간을 벗어나면 다음 렌더에서 transition 없이 순간이동
  useEffect(() => {
    if (index >= count * 2) {
      requestAnimationFrame(() => {
        setSkipTransition(true);
        setIndex((p) => p - count);
      });
    } else if (index < count) {
      requestAnimationFrame(() => {
        setSkipTransition(true);
        setIndex((p) => p + count);
      });
    }
  }, [index, count]);

  useEffect(() => {
    if (!skipTransition) return;
    const id = requestAnimationFrame(() => setSkipTransition(false));
    return () => cancelAnimationFrame(id);
  }, [skipTransition]);

  // 스와이프
  const dragging = useRef(false);
  const didDrag = useRef(false);
  const startX = useRef(0);
  const startY = useRef(0);
  const lastX = useRef(0);
  const [dragX, setDragX] = useState(0);
  const [isPointerDown, setIsPointerDown] = useState(false);

  const onPointerDown = (e: React.PointerEvent) => {
    // 버튼·링크 위에서 누른 거면 드래그/포인터 캡처를 시작하지 않는다(0-8-1 — 더보기가 안 눌리던 원인)
    if ((e.target as HTMLElement).closest("button, a")) return;

    dragging.current = true;
    didDrag.current = false;
    startX.current = e.clientX;
    startY.current = e.clientY;
    lastX.current = e.clientX;
    setDragX(0);
    setIsPointerDown(true);
    // 여기서는 캡처하지 않음 — 실제로 8px 이상 움직였을 때만 아래에서 캡처한다
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;

    const dx = e.clientX - startX.current;
    const dy = e.clientY - startY.current;

    if (Math.abs(dy) > Math.abs(dx) * 1.15) return;

    if (!didDrag.current && Math.abs(dx) >= DRAG_START_THRESHOLD) {
      didDrag.current = true;
      try {
        (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
      } catch {}
    }

    if (didDrag.current) {
      lastX.current = e.clientX;
      setDragX(dx);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    setIsPointerDown(false);

    if (didDrag.current) {
      const dx = lastX.current - startX.current;
      const threshold = Math.max(40, Math.round(cardW * 0.18));

      if (dx <= -threshold) goNext();
      else if (dx >= threshold) goPrev();

      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
    }

    didDrag.current = false;
    setDragX(0);
  };

  // 데스크탑 키보드
  useEffect(() => {
    if (!isDesktop) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "ArrowLeft") goPrev();
      if (ev.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDesktop]);

  // 자동 재생 — hover/드래그/모달 열림/reduced-motion이면 멈춤
  const [hovering, setHovering] = useState(false);
  const [modalReview, setModalReview] = useState<Review | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const autoplayPaused = hovering || isPointerDown || !!modalReview || reducedMotion;

  useEffect(() => {
    if (autoplayPaused) return;
    const timer = setInterval(() => {
      setIndex((p) => p + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [autoplayPaused]);

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        {/* 타이틀 영역 유지 */}
        <div className="relative">
          <div className="text-left md:text-center">
            <div
              className="font-['Pretendard'] font-bold text-[30px] leading-[36px] md:text-[46px] md:leading-[55px]"
              style={{ color: ACCENT }}
            >
              Review
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[20px] leading-[24px] md:text-[30px] md:leading-[36px]"
              style={{ color: "#404040" }}
            >
              고객님의 Real 리뷰
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[18px] leading-[18px] md:text-[20px] md:leading-[24px]"
              style={{ color: "#9A9A9A" }}
            >
              WeMD에서 경험한 변화와 만족을 확인해보세요.
            </div>

            <div className="mt-3">
              <a
                href={NAVER_REVIEWS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-zinc-600 hover:text-[#B71919]"
              >
                네이버 리뷰 더 보기
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 캐러셀: 모바일 edge-to-edge / 데스크탑 페이드 */}
        <div
          ref={wrapRef}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="relative mt-10 -mx-4 md:mx-0 overflow-hidden"
          style={{
            WebkitMaskImage: isDesktop
              ? "linear-gradient(to right, black 0%, black 72%, transparent 100%)"
              : "linear-gradient(to right, black 0%, black 80%, transparent 100%)",
            maskImage: isDesktop
              ? "linear-gradient(to right, black 0%, black 72%, transparent 100%)"
              : "linear-gradient(to right, black 0%, black 80%, transparent 100%)",
          }}
        >
          {isDesktop ? (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="이전 리뷰"
                className="
                  hidden md:inline-flex
                  absolute left-0 top-1/2 -translate-y-1/2
                  h-11 w-11 items-center justify-center rounded-full
                  bg-white/70 backdrop-blur-md
                  ring-1 ring-black/5
                  text-zinc-800
                  hover:bg-white
                  active:scale-[0.98]
                  z-20
                "
                style={{ boxShadow: "0 10px 26px rgba(15,23,42,0.08)", transform: "translate(-110%, -50%)" }}
              >
                <ArrowIcon dir="left" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="다음 리뷰"
                className="
                  hidden md:inline-flex
                  absolute right-0 top-1/2 -translate-y-1/2
                  h-11 w-11 items-center justify-center rounded-full
                  bg-white/70 backdrop-blur-md
                  ring-1 ring-black/5
                  text-zinc-800
                  hover:bg-white
                  active:scale-[0.98]
                  z-20
                "
                style={{ boxShadow: "0 10px 26px rgba(15,23,42,0.08)", transform: "translate(110%, -50%)" }}
              >
                <ArrowIcon dir="right" />
              </button>
            </>
          ) : null}

          <div
            className="relative"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ touchAction: "pan-y", userSelect: "none", background: FADE_BG }}
          >
            <div
              className="flex items-stretch"
              style={{
                gap,
                transform: `translate3d(${baseTranslateX + dragX}px, 0, 0)`,
                transition: skipTransition || dragging.current ? "none" : "transform 420ms cubic-bezier(0.2,0.8,0.2,1)",
                willChange: "transform",
              }}
            >
              {extended.map((r, i) => {
                const copy = Math.floor(i / count);
                return (
                  <ReviewCard
                    key={`${r.id}-${copy}`}
                    review={r}
                    cardW={cardW}
                    cardH={cardH}
                    onOpenModal={() => setModalReview(r)}
                  />
                );
              })}
            </div>

            {/* 인디케이터(모바일) */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 md:hidden">
              {REVIEWS.map((r, i) => {
                const active = i === realIndex;
                return (
                  <span
                    key={r.id}
                    className="inline-block h-[8px] w-[8px] rounded-full"
                    style={{
                      background: active ? ACCENT : "rgba(0,0,0,0.14)",
                      transform: active ? "scale(1.05)" : "scale(1)",
                      transition: "transform 200ms ease",
                    }}
                    aria-hidden
                  />
                );
              })}
            </div>

            {isDesktop ? (
              <div
                className="pointer-events-none absolute inset-y-0 right-0 w-16"
                style={{ background: `linear-gradient(to left, ${FADE_BG} 0%, rgba(255,255,255,0) 100%)` }}
              />
            ) : null}
          </div>
        </div>

        <p className="mt-6 text-[12px] leading-relaxed text-zinc-400">{SPONSORED_DISCLOSURE}</p>
      </div>

      <Modal open={!!modalReview} onClose={() => setModalReview(null)} labelledBy="review-modal-title">
        {modalReview ? (
          <div className="px-6 py-8 md:px-8 md:py-10">
            <div className="flex items-start justify-between gap-4 pr-8">
              <div>
                <p id="review-modal-title" className="text-[17px] font-semibold text-zinc-900">
                  {modalReview.program}
                </p>
                {modalReview.stars ? (
                  <div className="mt-2">
                    <Stars stars={modalReview.stars} />
                  </div>
                ) : null}
              </div>
              <span className="text-[12px] text-zinc-500">{modalReview.date}</span>
            </div>

            <p className="mt-5 whitespace-pre-line text-[15.5px] leading-relaxed text-zinc-800">
              {modalReview.text}
            </p>

            <div className="mt-8 flex items-center gap-3">
              <div
                className="h-11 w-11 rounded-full flex items-center justify-center font-bold text-white"
                style={{ backgroundColor: ACCENT }}
              >
                W
              </div>
              <div>
                <div className="text-[13px] font-semibold text-zinc-900">{modalReview.author}</div>
                <div className="text-[12px] text-zinc-500">{modalReview.meta}</div>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

function ReviewCard({
  review: r,
  cardW,
  cardH,
  onOpenModal,
}: {
  review: Review;
  cardW: number;
  cardH: number;
  onOpenModal: () => void;
}) {
  const isBlog = r.source === "blog";

  return (
    <article
      className="shrink-0 rounded-[26px]"
      style={{
        width: cardW,
        minHeight: cardH,
        background: CARD_BG,
        border: `1px solid ${CARD_BORDER}`,
        boxShadow: "0 10px 30px rgba(15,23,42,0.05)",
        overflow: "hidden",
      }}
    >
      <div className="flex h-full flex-col justify-between p-6">
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[15px] font-semibold text-zinc-900">{r.program}</p>
              <div className="mt-2 flex items-center gap-2">
                {isBlog ? (
                  <span className="text-[11px] font-semibold text-zinc-500">블로그 후기</span>
                ) : (
                  <Stars stars={r.stars ?? 0} />
                )}
                {r.sponsored ? (
                  <span className="rounded-full bg-amber-100 px-2 py-[2px] text-[10px] font-semibold text-amber-800">
                    협찬
                  </span>
                ) : null}
              </div>
            </div>
            <span className="text-[12px] text-zinc-500">{r.date}</span>
          </div>

          <p className="mt-5 text-[15.5px] leading-relaxed text-zinc-800 line-clamp-6">{r.text}</p>

          {isBlog ? (
            <a
              href={r.url}
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="mt-3 inline-block text-[13px] font-medium text-zinc-700 hover:text-[#B71919]"
            >
              블로그 후기 · 원문 보기
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenModal}
              className="mt-3 text-[13px] font-medium text-zinc-700"
            >
              …더보기
            </button>
          )}
        </div>

        <div className="mt-8 flex items-center gap-3">
          <div
            className="h-11 w-11 rounded-full flex items-center justify-center font-bold text-white"
            style={{ backgroundColor: ACCENT }}
          >
            W
          </div>
          <div>
            <div className="text-[13px] font-semibold text-zinc-900">{r.author}</div>
            <div className="text-[12px] text-zinc-500">{r.meta ?? " "}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

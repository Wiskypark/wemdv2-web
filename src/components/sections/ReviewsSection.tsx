"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import Modal from "@/components/common/Modal";
import { REVIEWS, NAVER_REVIEWS_URL, type Review } from "@/config/reviews";

const ACCENT = "#B71919";

// 카드 톤(은은한 웜 베이지)
const CARD_BG = "#F4EEE8";
const CARD_BORDER = "rgba(0,0,0,0.06)";
const FADE_BG = "#FFFFFF";

const AUTOPLAY_MS = 4000;
const DRAG_START_THRESHOLD = 8; // px — 이 이상 움직여야 드래그로 판정, 그 전엔 버튼 클릭을 막지 않음
const DOT_WINDOW = 8; // 점 인디케이터 최대 표시 개수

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
        <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

type Props = {
  branch?: string; // 0-11-1: 지점 slug로 걸러서 보여줄 때 사용(지점 페이지)
};

export default function ReviewsSection({ branch }: Props) {
  const t = useTranslations("Reviews");
  const branchLabels = t.raw("branchLabels") as Record<string, string>;
  const reviews = useMemo(
    () => (branch ? REVIEWS.filter((r) => r.branch === branch) : REVIEWS),
    [branch]
  );
  const count = reviews.length;

  // 무한 루프: 리뷰 배열을 3번 이어 붙이고 가운데 구간(count ~ count*2-1)에서 시작.
  // index는 계속 늘어나기만 하다가(또는 줄기만 하다가) 가운데 구간을 벗어나면
  // 애니메이션 없이 count만큼 되돌려서 같은 자리처럼 보이게 한다.
  const extended = useMemo(() => [...reviews, ...reviews, ...reviews], [reviews]);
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

  // 수동 이동(화살표·점·드래그)이 있으면 자동 재생 타이머를 리셋하기 위한 값
  const [interactionNonce, setInteractionNonce] = useState(0);
  const bumpInteraction = () => setInteractionNonce((n) => n + 1);

  const goPrev = () => {
    setIndex((p) => p - 1);
    bumpInteraction();
  };
  const goNext = () => {
    setIndex((p) => p + 1);
    bumpInteraction();
  };
  const goToRealIndex = (target: number) => {
    let diff = target - realIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    if (diff === 0) return;
    setIndex((p) => p + diff);
    bumpInteraction();
  };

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

  const resetPointerState = () => {
    if (!dragging.current && !isPointerDown) return;
    dragging.current = false;
    didDrag.current = false;
    setIsPointerDown(false);
    setDragX(0);
  };

  // 영역 밖에서 손을 떼거나(onPointerLeave 못 받는 경우 포함) 취소되는 경우까지
  // window 레벨에서 확실히 풀어줘서 isPointerDown이 영구히 true로 남는 것을 막는다.
  useEffect(() => {
    const onWindowPointerUp = () => resetPointerState();
    window.addEventListener("pointerup", onWindowPointerUp);
    window.addEventListener("pointercancel", onWindowPointerUp);
    return () => {
      window.removeEventListener("pointerup", onWindowPointerUp);
      window.removeEventListener("pointercancel", onWindowPointerUp);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
      else bumpInteraction();

      try {
        (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {}
    } else {
      bumpInteraction();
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

  // 자동 재생 — 드래그 중/모달 열림/탭이 안 보일 때만 멈춤(hover는 멈추지 않음, 0-9-2)
  const [modalReview, setModalReview] = useState<Review | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.visibilityState === "hidden");
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const autoplayPaused = isPointerDown || !!modalReview || tabHidden;

  useEffect(() => {
    if (autoplayPaused) return;
    const timer = setInterval(() => {
      setIndex((p) => p + 1);
    }, AUTOPLAY_MS);
    return () => clearInterval(timer);
    // interactionNonce가 바뀌면(화살표/점/드래그) 타이머를 리셋해서 4초를 다시 센다
  }, [autoplayPaused, interactionNonce]);

  // prefers-reduced-motion이면 자동 재생은 유지하되 이동 애니메이션만 짧게(페이드 느낌으로)
  const transitionStyle = skipTransition || dragging.current
    ? "none"
    : reducedMotion
      ? "transform 160ms ease, opacity 160ms ease"
      : "transform 420ms cubic-bezier(0.2,0.8,0.2,1)";

  // 점 인디케이터 윈도잉(최대 8개만, 현재 위치 주변)
  const dotWindowSize = Math.min(DOT_WINDOW, count);
  const windowStart =
    count <= DOT_WINDOW ? 0 : Math.min(Math.max(realIndex - Math.floor(DOT_WINDOW / 2), 0), count - DOT_WINDOW);
  const dotIndices = Array.from({ length: dotWindowSize }, (_, k) => windowStart + k);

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
              {t("eyebrow")}
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[20px] leading-[24px] md:text-[30px] md:leading-[36px]"
              style={{ color: "#404040" }}
            >
              {t("title")}
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[18px] leading-[18px] md:text-[20px] md:leading-[24px]"
              style={{ color: "#9A9A9A" }}
            >
              {t("desc")}
            </div>

            <div className="mt-3">
              <a
                href={NAVER_REVIEWS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-zinc-600 hover:text-[#B71919]"
              >
                {t("moreOnNaver")}
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>

        {/* 캐러셀: 화살표는 마스크 밖(바깥 래퍼)에 둬서 오른쪽 페이드에 묻히지 않게 한다 */}
        <div ref={wrapRef} className="relative mt-10 -mx-4 md:mx-0">
          <div
            className="relative overflow-hidden"
            style={{
              WebkitMaskImage: isDesktop
                ? "linear-gradient(to right, black 0%, black 72%, transparent 100%)"
                : "linear-gradient(to right, black 0%, black 80%, transparent 100%)",
              maskImage: isDesktop
                ? "linear-gradient(to right, black 0%, black 72%, transparent 100%)"
                : "linear-gradient(to right, black 0%, black 80%, transparent 100%)",
            }}
          >
            <div
              className="relative"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={resetPointerState}
              style={{ touchAction: "pan-y", userSelect: "none", background: FADE_BG }}
            >
              <div
                className="flex items-stretch"
                style={{
                  gap,
                  transform: `translate3d(${baseTranslateX + dragX}px, 0, 0)`,
                  transition: transitionStyle,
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
                      t={t}
                      branchLabels={branchLabels}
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

          {/* 좌/우 화살표 — 카드 줄 양 끝에 살짝 겹치게, PC·모바일 모두 표시 */}
          <button
            type="button"
            onClick={goPrev}
            aria-label={t("prevAriaLabel")}
            className="group absolute left-0 top-1/2 z-20 flex items-center justify-center rounded-full bg-white outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B71919] active:scale-[0.96]"
            style={{
              width: isDesktop ? 56 : 40,
              height: isDesktop ? 56 : 40,
              transform: isDesktop ? "translate(-32%, -50%)" : "translate(-28%, -50%)",
              boxShadow: "0 12px 28px rgba(15,23,42,0.16)",
              color: "#4B4B4B",
            }}
          >
            <span className="transition-colors group-hover:text-[#B71919]" style={{ color: "inherit" }}>
              <ArrowIcon dir="left" />
            </span>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label={t("nextAriaLabel")}
            className="group absolute right-0 top-1/2 z-20 flex items-center justify-center rounded-full bg-white outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B71919] active:scale-[0.96]"
            style={{
              width: isDesktop ? 56 : 40,
              height: isDesktop ? 56 : 40,
              transform: isDesktop ? "translate(32%, -50%)" : "translate(28%, -50%)",
              boxShadow: "0 12px 28px rgba(15,23,42,0.16)",
              color: "#4B4B4B",
            }}
          >
            <span className="transition-colors group-hover:text-[#B71919]" style={{ color: "inherit" }}>
              <ArrowIcon dir="right" />
            </span>
          </button>

          {/* 점 인디케이터 — 현재 위치는 늘어난 빨간 막대, 최대 8개만 표시 */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {dotIndices.map((idx) => {
              const active = idx === realIndex;
              const isEdgeSmall =
                count > DOT_WINDOW &&
                ((idx === windowStart && windowStart > 0) ||
                  (idx === windowStart + dotWindowSize - 1 && windowStart + dotWindowSize - 1 < count - 1));
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => goToRealIndex(idx)}
                  aria-label={`${idx + 1}`}
                  className="flex items-center justify-center p-1"
                >
                  <span
                    className="inline-block rounded-full"
                    style={{
                      width: active ? 28 : isEdgeSmall ? 5 : 8,
                      height: 8,
                      background: active ? ACCENT : "rgba(0,0,0,0.16)",
                      transition: "width 220ms ease, background-color 220ms ease",
                    }}
                    aria-hidden
                  />
                </button>
              );
            })}
          </div>
        </div>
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
  t,
  branchLabels,
}: {
  review: Review;
  cardW: number;
  cardH: number;
  onOpenModal: () => void;
  t: ReturnType<typeof useTranslations>;
  branchLabels: Record<string, string>;
}) {
  const isBlog = r.source === "blog";
  const branchLabel = branchLabels[r.branch] ?? r.branch;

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
                  <span className="text-[11px] font-semibold text-zinc-500">{t("blogReview")}</span>
                ) : (
                  <Stars stars={r.stars ?? 0} />
                )}
                <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-semibold text-zinc-600">
                  {branchLabel}
                </span>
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
              {t("blogReadMore")}
            </a>
          ) : (
            <button
              type="button"
              onClick={onOpenModal}
              className="mt-3 text-[13px] font-medium text-zinc-700"
            >
              {t("readMore")}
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
            <div className="text-[12px] text-zinc-500">{r.meta ?? " "}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

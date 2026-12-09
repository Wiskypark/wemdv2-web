"use client";

import React, { useEffect } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  labelledBy?: string;
};

// 0-8-1에서 만든 공용 모달. 리뷰 전문 보기(0-8-1)·매장 사진 확대(0-8-4)에서 재사용.
export default function Modal({ open, onClose, children, labelledBy }: Props) {
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[99999]" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
      <button
        type="button"
        aria-label="닫기"
        className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="absolute inset-x-0 top-1/2 mx-auto w-full max-w-lg -translate-y-1/2 px-4">
        <div className="relative max-h-[85dvh] overflow-y-auto rounded-[24px] bg-white shadow-[0_30px_140px_rgba(0,0,0,0.45)]">
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="
              absolute right-4 top-4 z-10
              inline-flex h-10 w-10 items-center justify-center rounded-full
              bg-black/70 text-[22px] leading-none text-white
              hover:bg-black active:scale-[0.98]
            "
          >
            ×
          </button>

          {children}
        </div>
      </div>
    </div>
  );
}

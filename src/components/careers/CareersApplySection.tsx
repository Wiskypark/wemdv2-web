"use client";

import { useRef, useState } from "react";

const ACCENT = "#B71919";
const APPLY_EMAIL = "admin@wemdibs.com";

type Props = {
  title: string;
  applyButton: string;
  instruction: string;
  copyLabel: string;
  copiedLabel: string;
  resumeNote: string;
  footnote: string;
};

// 0-29-4: "지원하기" 버튼 1개 → 누르면 아래에 펼쳐서 안내 문구 + 이메일 + 복사 버튼을 보여준다(새 창/모달 없음).
export default function CareersApplySection({
  title,
  applyButton,
  instruction,
  copyLabel,
  copiedLabel,
  resumeNote,
  footnote,
}: Props) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLSpanElement | null>(null);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(APPLY_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = emailRef.current;
      if (el) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
  }

  return (
    <section className="bg-zinc-50">
      <div className="mx-auto max-w-6xl px-5 py-14 text-center md:px-8 md:py-20">
        <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">{title}</h2>

        <div className="mt-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
          >
            {applyButton}
          </button>
        </div>

        {open ? (
          <div className="mt-8 flex flex-col items-center">
            <p className="max-w-xl text-[15px] leading-relaxed text-zinc-600">{instruction}</p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <span
                ref={emailRef}
                className="text-[22px] font-semibold md:text-[28px]"
                style={{ color: ACCENT }}
              >
                {APPLY_EMAIL}
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex h-9 items-center justify-center rounded-full border border-zinc-300 px-4 text-[13px] font-semibold text-zinc-700 hover:border-zinc-400"
              >
                {copied ? copiedLabel : copyLabel}
              </button>
            </div>

            <p className="mt-3 text-[12px] text-zinc-500">{resumeNote}</p>
          </div>
        ) : null}

        <p className="mt-8 text-[12px] leading-relaxed text-zinc-500">{footnote}</p>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

// 0-19-4: 국기 대신 지구본 + 지금 언어 약자. 목록에는 각 언어를 그 언어로 표기.
const LANGUAGE_ABBR: Record<Locale, string> = {
  ko: "KO",
  en: "EN",
  zh: "中文",
  ja: "日本語",
  vi: "VI",
};

const LANGUAGE_NAMES: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  zh: "简体中文",
  ja: "日本語",
  vi: "Tiếng Việt",
};

type Props = {
  className?: string;
  /** 모바일 드로어처럼 버튼이 가로로 꽉 차야 하는 곳에서 true */
  fullWidth?: boolean;
};

export default function LanguageSwitcher({ className, fullWidth }: Props) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onClickOutside);
    };
  }, [open]);

  function onSelect(nextLocale: Locale) {
    setOpen(false);
    // routing.ts에 pathnames 맵이 없어 라우터는 단순 문자열 경로만 받는다(0-19-4에서 기존 타입 에러 같이 고침).
    router.replace(pathname, { locale: nextLocale });
  }

  return (
    <div ref={wrapRef} className={fullWidth ? "relative w-full" : "relative inline-block"}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Language"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-zinc-700 outline-none hover:border-zinc-300",
          className
        )}
      >
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden>🌐</span>
          <span>{LANGUAGE_ABBR[locale]}</span>
        </span>
        {fullWidth ? (
          <span aria-hidden className={cn("text-zinc-400 transition", open && "rotate-180")}>
            ▾
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="listbox"
          className={
            fullWidth
              ? "absolute left-0 right-0 top-full z-[9999] mt-2 overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
              : "absolute right-0 top-full z-[9999] mt-2 w-[180px] overflow-hidden rounded-2xl bg-white shadow-[0_18px_50px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
          }
        >
          {routing.locales.map((l) => {
            const active = l === locale;
            return (
              <button
                key={l}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => onSelect(l)}
                className={
                  active
                    ? "flex w-full items-center justify-between px-4 py-3 text-left text-[14px] font-semibold text-[#B71919]"
                    : "flex w-full items-center justify-between px-4 py-3 text-left text-[14px] font-medium text-zinc-800 hover:bg-zinc-50"
                }
              >
                <span>{LANGUAGE_NAMES[l]}</span>
                {active ? (
                  <span aria-hidden>✓</span>
                ) : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

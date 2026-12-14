"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import InstagramGlyph from "@/components/common/InstagramGlyph";
import type { BranchInstagram } from "@/config/branches";

type Props = {
  accounts: BranchInstagram[];
  className: string; // 호출하는 쪽(PC 플로팅/모바일 바)의 버튼 스타일을 그대로 맞춤
  listSide: "left" | "bottom-sheet";
};

// 0-14-2: 계정 1개면 바로 이동, 2개 이상이면 목록(PC는 왼쪽, 모바일은 하단 시트)을 펼침.
export default function InstagramButton({ accounts, className, listSide }: Props) {
  const t = useTranslations("BranchDetail");
  const tc = useTranslations("Common");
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

  if (accounts.length === 0) return null;

  const icon = <InstagramGlyph size={30} className="shrink-0" decorative />;

  if (accounts.length === 1) {
    return (
      <a
        href={`https://www.instagram.com/${accounts[0].handle}/`}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {icon}
        {t("instagramLabel")}
      </a>
    );
  }

  return (
    <div ref={wrapRef} className="relative">
      <button type="button" onClick={() => setOpen((v) => !v)} className={className} aria-expanded={open}>
        {icon}
        {t("instagramLabel")}
      </button>

      {open && listSide === "left" ? (
        <div className="absolute right-[calc(100%+10px)] top-1/2 w-[200px] -translate-y-1/2 rounded-2xl bg-white p-2 shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10">
          {accounts.map((a) => (
            <InstaRow key={a.handle} account={a} onClick={() => setOpen(false)} />
          ))}
        </div>
      ) : null}

      {open && listSide === "bottom-sheet" ? (
        <div className="fixed inset-0 z-[6000]">
          <button
            type="button"
            aria-label={tc("close")}
            className="absolute inset-0 bg-black/35"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 rounded-t-[24px] bg-white p-4 pb-[calc(env(safe-area-inset-bottom)+16px)] shadow-[0_-20px_60px_rgba(0,0,0,0.25)]">
            <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-zinc-200" />
            {accounts.map((a) => (
              <InstaRow key={a.handle} account={a} onClick={() => setOpen(false)} />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function InstaRow({ account, onClick }: { account: BranchInstagram; onClick: () => void }) {
  return (
    <a
      href={`https://www.instagram.com/${account.handle}/`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="flex items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-zinc-50"
    >
      <InstagramGlyph size={30} className="shrink-0" decorative />
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-zinc-900">{account.label}</span>
        <span className="block truncate text-[12px] text-zinc-500">@{account.handle}</span>
      </span>
    </a>
  );
}

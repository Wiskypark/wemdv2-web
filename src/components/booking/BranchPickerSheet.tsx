"use client";

import React, { useEffect } from "react";
import { useTranslations } from "next-intl";
import { BRANCHES } from "@/config/branches";
import type { PickerAction } from "./BranchPickerContext";

const ACCENT = "#B71919";

type Props = {
  action: PickerAction | null;
  onClose: () => void;
};

// 모바일: 하단 시트 / PC: 작은 중앙 팝업. 운영 지점이 1곳이어도 지점명을 확인시키기 위해 항상 띄움(0-11-3).
export default function BranchPickerSheet({ action, onClose }: Props) {
  const t = useTranslations("BranchPicker");
  const tCommon = useTranslations("Common");
  const open = action !== null;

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

  const title = action === "consult" ? t("consultTitle") : t("bookTitle");

  const pick = (url?: string) => {
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[99999]" role="dialog" aria-modal="true" aria-labelledby="branch-picker-title">
      <button
        type="button"
        aria-label={tCommon("close")}
        className="absolute inset-0 bg-black/55"
        onClick={onClose}
      />

      {/* 모바일: 하단 시트 */}
      <div className="absolute inset-x-0 bottom-0 md:hidden">
        <div className="rounded-t-[28px] bg-white p-5 pb-[calc(env(safe-area-inset-bottom)+20px)] shadow-[0_-20px_60px_rgba(0,0,0,0.25)]">
          <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-zinc-200" />
          <p id="branch-picker-title" className="text-[16px] font-semibold text-zinc-900">
            {title}
          </p>
          <div className="mt-4 space-y-2">
            {BRANCHES.map((b) => (
              <BranchOption key={b.slug} branch={b} action={action} onPick={pick} />
            ))}
          </div>
        </div>
      </div>

      {/* PC: 중앙 작은 팝업 */}
      <div className="absolute inset-0 hidden items-center justify-center md:flex">
        <div className="w-full max-w-[380px] rounded-[24px] bg-white p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)]">
          <p className="text-[17px] font-semibold text-zinc-900">{title}</p>
          <div className="mt-4 space-y-2">
            {BRANCHES.map((b) => (
              <BranchOption key={b.slug} branch={b} action={action} onPick={pick} />
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full rounded-full border border-zinc-200 py-2.5 text-[13px] font-semibold text-zinc-600 hover:bg-zinc-50"
          >
            {tCommon("close")}
          </button>
        </div>
      </div>
    </div>
  );
}

function BranchOption({
  branch,
  action,
  onPick,
}: {
  branch: (typeof BRANCHES)[number];
  action: PickerAction | null;
  onPick: (url?: string) => void;
}) {
  const t = useTranslations("BranchPicker");
  const url = action === "consult" ? branch.consultUrl : branch.bookingUrl;
  const enabled = branch.status === "open" && !!url;

  return (
    <button
      type="button"
      disabled={!enabled}
      onClick={() => onPick(url)}
      className={
        enabled
          ? "flex w-full items-center justify-between rounded-2xl bg-zinc-50 px-4 py-4 text-left transition hover:bg-zinc-100 active:scale-[0.99]"
          : "flex w-full items-center justify-between rounded-2xl bg-zinc-50 px-4 py-4 text-left opacity-50"
      }
    >
      <span>
        <span className="block text-[15px] font-semibold text-zinc-900">{branch.name}</span>
        <span className="mt-0.5 block text-[12px] text-zinc-500">{branch.short ?? branch.address}</span>
      </span>
      <span
        className={enabled ? "text-[12px] font-semibold" : "text-[12px] font-semibold text-zinc-400"}
        style={enabled ? { color: ACCENT } : undefined}
      >
        {enabled ? t("select") : t("openingSoon")}
      </span>
    </button>
  );
}

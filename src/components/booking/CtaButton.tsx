"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { BRANCHES } from "@/config/branches";
import { useBranchPicker, type PickerAction } from "./BranchPickerContext";

type Props = {
  action: PickerAction;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
} & Omit<React.HTMLAttributes<HTMLElement>, "className" | "style" | "children" | "onClick">;

// 0-11-3: 본사 홈·프로그램 페이지·FAQ에서는 지점 선택 시트를 띄우고,
// 지점 페이지(/branches/[slug]) 안에서는 그 지점 링크로 바로 연결한다.
export default function CtaButton({ action, className, style, children, ...rest }: Props) {
  const pathname = usePathname();
  const { openPicker } = useBranchPicker();

  const branchMatch = pathname?.match(/^\/branches\/([^/]+)/);
  const branch = branchMatch ? BRANCHES.find((b) => b.slug === branchMatch[1]) : null;

  if (branch) {
    const url = action === "consult" ? branch.consultUrl : branch.bookingUrl;
    if (url) {
      return (
        <a href={url} target="_blank" rel="noopener noreferrer" className={className} style={style} {...rest}>
          {children}
        </a>
      );
    }
  }

  return (
    <button type="button" onClick={() => openPicker(action)} className={className} style={style} {...rest}>
      {children}
    </button>
  );
}

"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import BranchPickerSheet from "./BranchPickerSheet";

export type PickerAction = "book" | "consult";

type Ctx = {
  openPicker: (action: PickerAction) => void;
};

const BranchPickerCtx = createContext<Ctx | null>(null);

// 0-11-3: 본사 홈·프로그램 페이지·FAQ의 예약/상담 버튼이 공통으로 쓰는 "지점 선택 시트".
export function BranchPickerProvider({ children }: { children: React.ReactNode }) {
  const [action, setAction] = useState<PickerAction | null>(null);

  const value = useMemo<Ctx>(
    () => ({
      openPicker: (a) => setAction(a),
    }),
    []
  );

  return (
    <BranchPickerCtx.Provider value={value}>
      {children}
      <BranchPickerSheet action={action} onClose={() => setAction(null)} />
    </BranchPickerCtx.Provider>
  );
}

export function useBranchPicker() {
  const ctx = useContext(BranchPickerCtx);
  if (!ctx) throw new Error("useBranchPicker는 BranchPickerProvider 내부에서만 사용합니다.");
  return ctx;
}

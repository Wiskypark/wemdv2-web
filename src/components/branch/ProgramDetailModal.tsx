"use client";

import { useTranslations } from "next-intl";
import Modal from "@/components/common/Modal";
import CtaButton from "@/components/booking/CtaButton";
import type { ProgramCatalogEntry } from "@/config/programCatalog";

const ACCENT = "#B71919";

function formatKRW(n: number) {
  return n.toLocaleString("ko-KR") + "원";
}

type Props = {
  program: (ProgramCatalogEntry & { priceOnce: number }) | null;
  onClose: () => void;
};

// 0-12-3: 대표 관리 카드를 눌러도 본사 프로그램 페이지로 나가지 않고, 지점 페이지 안에서 상세를 보여준다.
export default function ProgramDetailModal({ program, onClose }: Props) {
  const t = useTranslations("BranchDetail");

  return (
    <Modal open={!!program} onClose={onClose} labelledBy="program-detail-title">
      {program ? (
        <div className="px-6 py-8 md:px-8 md:py-10">
          <p id="program-detail-title" className="text-[20px] font-semibold text-zinc-900">
            {program.titleKo}
          </p>
          <p className="mt-1 text-[13px] text-zinc-500">{t("minutesSuffix", { min: program.durationMin })}</p>

          <p className="mt-5 text-[15px] leading-relaxed text-zinc-700">{program.introBody}</p>

          <div className="mt-6">
            <div className="text-[12px] font-semibold tracking-[0.2em] text-zinc-400">{t("programCompositionLabel")}</div>
            <ul className="mt-2 space-y-1.5">
              {program.steps.map((s) => (
                <li key={s} className="text-[14px] text-zinc-800">
                  · {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 text-[20px] font-semibold" style={{ color: ACCENT }}>
            {formatKRW(program.priceOnce)}
          </div>

          <CtaButton
            action="book"
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-[#B71919] text-[15px] font-semibold text-white active:scale-[0.99]"
          >
            {t("bookHereCta")}
          </CtaButton>
        </div>
      ) : null}
    </Modal>
  );
}

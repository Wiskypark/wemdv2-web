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
  open: boolean;
  items: ProgramCatalogEntry[];
  onClose: () => void;
};

// 0-20-2-5: "웰니스 관리" 카드는 단일 프로그램이 아니라 4종 메뉴를 표로 보여준다(상세 페이지 링크 없음).
export default function WellnessModal({ open, items, onClose }: Props) {
  const t = useTranslations("BranchDetail");

  return (
    <Modal open={open} onClose={onClose} labelledBy="wellness-modal-title">
      <div className="px-6 py-8 md:px-8 md:py-10">
        <p id="wellness-modal-title" className="text-[20px] font-semibold text-zinc-900">
          {t("wellnessTitle")}
        </p>
        <div className="mt-6 space-y-5">
          {items.map((item) => (
            <div key={item.slug} className="border-t border-zinc-100 pt-5 first:border-t-0 first:pt-0">
              <div className="flex items-baseline justify-between gap-3">
                <div className="text-[15px] font-semibold text-zinc-900">{item.titleKo}</div>
                <div className="text-[13px] text-zinc-500">{t("minutesSuffix", { min: item.durationMin })}</div>
              </div>
              <ul className="mt-2 space-y-1">
                {item.steps.map((s) => (
                  <li key={s} className="text-[13px] text-zinc-600">
                    · {s}
                  </li>
                ))}
              </ul>
              <div className="mt-2 text-[16px] font-semibold" style={{ color: ACCENT }}>
                {formatKRW(item.priceOnce)}
              </div>
            </div>
          ))}
        </div>

        <CtaButton
          action="book"
          className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-2xl bg-[#B71919] text-[15px] font-semibold text-white active:scale-[0.99]"
        >
          {t("bookHereCta")}
        </CtaButton>
      </div>
    </Modal>
  );
}

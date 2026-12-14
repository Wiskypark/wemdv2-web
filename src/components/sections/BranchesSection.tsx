"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { BRANCHES } from "@/config/branches";

const ACCENT = "#B71919";

export default function BranchesSection() {
  const t = useTranslations("Branches");
  const tCommon = useTranslations("Common");

  const mobileOptions = useMemo(
    () => [
      { slug: "dunchon", label: t("dunchonOption"), enabled: true },
      { slug: "jamsil", label: t("jamsilOption"), enabled: false },
      { slug: "yongsan", label: t("yongsanOption"), enabled: false },
    ],
    [t]
  );

  const [selectedSlug, setSelectedSlug] = useState<string>("dunchon");

  const selected = useMemo(() => {
    const opt = mobileOptions.find((o) => o.slug === selectedSlug) ?? mobileOptions[0];
    const branch = BRANCHES.find((b) => b.slug === opt.slug) ?? null;
    return { opt, branch };
  }, [selectedSlug, mobileOptions]);

  const isFlagship = selected.branch?.slug === "dunchon";
  const isReady =
    selected.opt.enabled && Boolean(selected.branch?.address && selected.branch.address !== "준비중");

  return (
    <section id="branches" className="bg-white scroll-mt-[78px]">
      {/* ===================== MOBILE ONLY (md 미만) ===================== */}
      <div className="md:hidden">
        <div className="relative px-4 pt-14 pb-16 overflow-hidden bg-white">
          <div className="relative z-10">
            <div className="mx-auto max-w-[520px]">
              {/* 새 섹션 타이틀 규격: 모바일 left / 데스크탑 center */}
              <div className="text-left">
                <div
                  className="font-['Pretendard'] font-bold text-[30px] leading-[36px]"
                  style={{ color: ACCENT }}
                >
                  {t("eyebrow")}
                </div>

                <div
                  className="mt-2 font-['Pretendard'] font-light text-[20px] leading-[24px]"
                  style={{ color: "#404040" }}
                >
                  {t("title")}
                </div>

                <div
                  className="mt-2 font-['Pretendard'] font-light text-[18px] leading-[18px]"
                  style={{ color: "#9A9A9A" }}
                >
                  {t("desc")}
                </div>
              </div>

              {/* 드롭다운 */}
              <div className="mt-6">
                <label className="sr-only" htmlFor="branchSelect">
                  {t("selectLabel")}
                </label>

                <div className="relative">
                  <select
                    id="branchSelect"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="
                      w-full appearance-none
                      rounded-2xl bg-white
                      px-4 py-4 pr-12
                      text-[15px] font-semibold text-zinc-900
                      shadow-[0_18px_60px_rgba(15,23,42,0.10)]
                      outline-none ring-1 ring-black/5
                    "
                  >
                    {mobileOptions.map((o) => (
                      <option key={o.slug} value={o.slug}>
                        {o.label}
                      </option>
                    ))}
                  </select>

                  <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path
                        d="M6 9l6 6 6-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* 선택 카드 */}
              <div className="mt-6">
                <div
                  className="
                    rounded-3xl bg-white p-6
                    shadow-[0_20px_70px_rgba(15,23,42,0.12)]
                    ring-1 ring-black/10
                  "
                >
                  <div className="flex items-center gap-2">
                    {isReady ? (
                      <>
                        <div
                          className={
                            isFlagship
                              ? "text-[12px] font-semibold tracking-[0.22em] text-[#B90E0A]"
                              : "text-[12px] font-semibold tracking-[0.22em] text-zinc-400"
                          }
                        >
                          {isFlagship ? t("flagship") : t("branchTag")}
                        </div>

                        {isFlagship ? (
                          <span className="rounded-full bg-[#B90E0A]/10 px-3 py-1 text-[12px] font-semibold text-[#B90E0A]">
                            {t("flagshipBadge")}
                          </span>
                        ) : null}
                      </>
                    ) : (
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-[12px] font-semibold text-zinc-500">
                        {tCommon("preparing")}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 text-[20px] font-semibold tracking-tight text-zinc-900">
                    {selected.branch?.name ?? t("branchPreparing")}
                  </div>

                  <div className="mt-5 space-y-3 text-[14px] leading-relaxed">
                    <InfoRowMobile
                      label={t("addressLabel")}
                      value={selected.branch?.address ?? tCommon("preparing")}
                      disabled={!isReady}
                    />
                    <InfoRowMobile
                      label={t("phoneLabel")}
                      value={selected.branch?.phone ?? tCommon("preparing")}
                      disabled={!isReady}
                    />
                  </div>

                  <div className="mt-6">
                    {isReady ? (
                      <Link
                        href={`/branches/${selected.branch!.slug}?from=hq`}
                        className="
                          inline-flex h-[52px] w-full items-center justify-center
                          rounded-2xl bg-[#B90E0A]
                          text-[15px] font-semibold text-white
                          transition active:scale-[0.99]
                        "
                      >
                        {t("viewBranch")}
                      </Link>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="
                          inline-flex h-[52px] w-full items-center justify-center
                          rounded-2xl bg-zinc-100
                          text-[15px] font-semibold text-zinc-400
                          cursor-not-allowed
                        "
                      >
                        {tCommon("preparing")}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-3 text-center text-[12px] text-zinc-400">
                  {t("selectHint")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================== PC ONLY (md 이상) ===================== */}
      <div className="hidden md:block">
        <div className="mx-auto max-w-6xl px-4 py-28">
          {/* 새 섹션 타이틀 규격: 데스크탑 center */}
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <div
              className="font-['Pretendard'] font-bold text-[46px] leading-[55px]"
              style={{ color: ACCENT }}
            >
              Branches
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[30px] leading-[36px]"
              style={{ color: "#404040" }}
            >
              {t("title")}
            </div>

            <div
              className="mt-2 font-['Pretendard'] font-light text-[20px] leading-[24px]"
              style={{ color: "#9A9A9A" }}
            >
              {t("desc")}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANCHES.map((b) => {
              const isReady = b.address && b.address !== "준비중";
              const isFlagship = b.slug === "dunchon";

              const thumb = b.photos?.[0];

              const CardInner = (
                <>
                  <div className="-mx-7 -mt-7 mb-5 aspect-[16/9] overflow-hidden rounded-t-3xl bg-zinc-100">
                    {thumb ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt={b.name} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[12px] text-zinc-400">
                        {t("photoPreparing")}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div
                      className={
                        isFlagship
                          ? "text-[12px] font-semibold tracking-[0.22em] text-[#B90E0A]"
                          : "text-[12px] font-semibold tracking-[0.22em] text-zinc-400"
                      }
                    >
                      {isFlagship ? t("flagship") : t("branchTag")}
                    </div>

                    {isFlagship && (
                      <span className="rounded-full border border-[#B90E0A]/20 px-3 py-1 text-[12px] font-semibold text-[#B90E0A]">
                        {t("flagshipBadge")}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 text-[18px] font-semibold tracking-tight text-zinc-900">{b.name}</div>

                  {b.short && <div className="mt-2 text-[13px] leading-relaxed text-zinc-600">{b.short}</div>}

                  <div className="mt-6 space-y-2 text-[13px] leading-relaxed text-zinc-600">
                    <div className="line-clamp-2">
                      <span className="text-zinc-400">{t("addressLabel")}</span>{" "}
                      <span className="text-zinc-700">{b.address || tCommon("preparing")}</span>
                    </div>
                    <div>
                      <span className="text-zinc-400">{t("phoneLabel")}</span>{" "}
                      <span className="text-zinc-700">{b.phone || tCommon("preparing")}</span>
                    </div>
                  </div>

                  <div
                    className={
                      isReady
                        ? "mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-zinc-900 transition group-hover:text-[#B90E0A]"
                        : "mt-7 text-[13px] font-semibold text-zinc-400"
                    }
                  >
                    {isReady ? (
                      <>
                        {t("viewBranch")}
                        <span aria-hidden className="transition group-hover:translate-x-[2px]">
                          →
                        </span>
                      </>
                    ) : (
                      tCommon("preparing")
                    )}
                  </div>
                </>
              );

            
              const cardBase =
                "rounded-3xl bg-white p-7 ring-1 ring-black/10 shadow-[0_18px_70px_rgba(15,23,42,0.08)]";

              if (!isReady) {
                return (
                  <div key={b.slug} className={`${cardBase} opacity-60 cursor-not-allowed`}>
                    {CardInner}
                  </div>
                );
              }

              return (
                <Link
                  key={b.slug}
                  href={`/branches/${b.slug}?from=hq`}
                  className={`${cardBase} group transition-transform duration-200 hover:-translate-y-[2px]`}
                >
                  {CardInner}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRowMobile({
  label,
  value,
  disabled,
}: {
  label: string;
  value: string;
  disabled?: boolean;
}) {
  return (
    <div className="grid grid-cols-[52px_1fr] gap-3">
      <div className={disabled ? "text-zinc-300" : "text-zinc-400"}>{label}</div>
      <div className={disabled ? "text-zinc-400" : "text-zinc-900"}>{value}</div>
    </div>
  );
}
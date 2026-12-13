// FILE: src/app/branches/[slug]/page.tsx
"use client";

import { useCallback, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { BRANCHES } from "@/config/branches";
import { PROGRAM_CATALOG, PROGRAM_CATALOG_LIST, WELLNESS_SLUGS, type ProgramCatalogEntry } from "@/config/programCatalog";
import { yeonwoo } from "@/app/fonts";
import ReviewsSection from "@/components/sections/ReviewsSection";
import StoreAmbienceSection from "@/components/sections/StoreAmbienceSection";
import CtaButton from "@/components/booking/CtaButton";
import ProgramDetailModal from "@/components/branch/ProgramDetailModal";
import WellnessModal from "@/components/branch/WellnessModal";
import DirectorGreeting from "@/components/branch/DirectorGreeting";
import HandStory from "@/components/brand/HandStory";
import HandsRealSection from "@/components/brand/HandsRealSection";
import HandSketchImage from "@/components/brand/HandSketchImage";
import InstagramGlyph from "@/components/common/InstagramGlyph";

const WELLNESS_GROUP_SLUG = "wellness-group";

const ACCENT = "#B71919";

type Props = { params: { slug: string } };

function formatKRW(n: number) {
  return n.toLocaleString("ko-KR") + "원";
}

export default function BranchDetailPage({ params }: Props) {
  const t = useTranslations("BranchDetail");
  const tc = useTranslations("Common");
  const tPrograms = useTranslations("Programs");
  const tDetails = useTranslations("ProgramDetails");
  const tBranch = useTranslations("BranchDunchon");
  const branch = useMemo(() => BRANCHES.find((b) => b.slug === params.slug) ?? null, [params.slug]);
  const isFlagship = branch?.slug === "dunchon";

  const director = branch?.director ?? null;
  const directorPhotos = useMemo(() => {
    if (!director) return [];
    if (director.photos && director.photos.length > 0) return director.photos;
    return director.photo ? [director.photo] : [];
  }, [director]);

  const storePhotos = useMemo(
    () => (branch?.photos ?? []).map((src, i) => ({ src, alt: `${branch?.name ?? ""} ${i + 1}` })),
    [branch]
  );

  const directorInstagram = useMemo(
    () => branch?.socials?.instagram?.find((a) => a.role === "director"),
    [branch]
  );

  const withOverride = useCallback(
    (p: ProgramCatalogEntry) => ({
      ...p,
      titleKo: tPrograms(p.slug),
      introBody: tDetails(`${p.slug}.introBody`),
      steps: tDetails.raw(`${p.slug}.steps`) as string[],
      priceOnce: branch?.priceOverrides?.[p.slug] ?? p.priceOnce,
    }),
    [branch, tPrograms, tDetails]
  );

  const showWellnessCard = (branch?.featuredPrograms ?? []).includes(WELLNESS_GROUP_SLUG);

  const featured = useMemo(() => {
    const slugs = (branch?.featuredPrograms ?? []).filter((s) => s !== WELLNESS_GROUP_SLUG);
    return slugs
      .map((slug) => PROGRAM_CATALOG[slug])
      .filter((p): p is ProgramCatalogEntry => !!p)
      .map(withOverride);
  }, [branch, withOverride]);

  const fullCatalog = useMemo(() => PROGRAM_CATALOG_LIST.map(withOverride), [withOverride]);

  const wellnessItems = useMemo(
    () => WELLNESS_SLUGS.map((slug) => fullCatalog.find((p) => p.slug === slug)).filter((p): p is ProgramCatalogEntry => !!p),
    [fullCatalog]
  );

  const [openProgramSlug, setOpenProgramSlug] = useState<string | null>(null);
  const openProgram = openProgramSlug ? fullCatalog.find((p) => p.slug === openProgramSlug) ?? null : null;
  const [wellnessOpen, setWellnessOpen] = useState(false);

  const [showFullPriceTable, setShowFullPriceTable] = useState(false);

  const telHref = useMemo(() => {
    if (!branch?.phone || branch.phone === "준비중") return null;
    return `tel:${branch.phone.replaceAll("-", "").replaceAll(" ", "")}`;
  }, [branch?.phone]);

  const mapEmbedUrl = useMemo(() => {
    if (!branch) return null;
    if (branch.mapEmbedUrl) return branch.mapEmbedUrl;
    const addr = branch.address;
    if (!addr || addr === "준비중") return null;
    return `https://www.google.com/maps?q=${encodeURIComponent(addr)}&output=embed`;
  }, [branch]);

  if (!branch) {
    return (
      <main className="bg-white">
        <section className="mx-auto max-w-6xl px-4 py-10 text-[16px] text-zinc-700">{t("notFound")}</section>
      </main>
    );
  }

  return (
    <main className="bg-white">
      {/* ===== 1) 대표원장 히어로 ===== */}
      <section id="hero" className="relative overflow-hidden bg-zinc-900">
        <div className="mx-auto grid max-w-6xl gap-0 md:grid-cols-2 md:gap-8 md:px-4">
          <div className="relative aspect-[4/5] w-full md:aspect-auto md:h-[520px] md:rounded-[28px]">
            {directorPhotos.length > 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={directorPhotos[0]}
                alt={`${director?.name ?? branch.name} ${t("defaultDirectorTitle")}`}
                className="h-full w-full object-cover md:rounded-[28px]"
                draggable={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-[13px] text-zinc-400 md:rounded-[28px]">
                {t("directorPhotoPreparing")}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent md:hidden" />

            {/* 모바일: 사진 위 글 겹침 */}
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:hidden">
              <div className="text-[12px] font-semibold tracking-[0.22em] text-white/70">
                {isFlagship ? "FLAGSHIP" : "BRANCH"}
              </div>
              <h1 className="mt-2 text-[26px] font-semibold tracking-tight">{branch.name}</h1>
              {director?.quote ? (
                <p className={`mt-3 text-[16px] leading-relaxed ${yeonwoo.className}`}>“{director.quote}”</p>
              ) : null}
              <div className="mt-3 flex items-center gap-2 text-[13px] text-white/80">
                {director?.title ?? t("defaultDirectorTitle")} {director?.name ?? ""}
                {directorInstagram ? (
                  <a
                    href={`https://www.instagram.com/${directorInstagram.handle}/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${director?.name ?? t("defaultDirectorTitle")} Instagram`}
                  >
                    <InstagramGlyph size={29} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* PC: 우측 글 */}
          <div className="hidden flex-col justify-center py-10 text-white md:flex">
            <div className="text-[12px] font-semibold tracking-[0.22em] text-white/60">
              {isFlagship ? "FLAGSHIP" : "BRANCH"}
            </div>
            <h1 className="mt-3 text-[40px] font-semibold tracking-tight">{branch.name}</h1>
            {branch.short ? <p className="mt-2 text-[15px] text-white/70">{branch.short}</p> : null}

            {director?.quote ? (
              <p className={`mt-8 max-w-md text-[26px] leading-relaxed ${yeonwoo.className}`}>“{director.quote}”</p>
            ) : null}

            <div className="mt-8 flex items-center gap-2 text-[14px] text-white/80">
              <span className="font-semibold text-white">{director?.name ?? t("defaultDirectorTitle")}</span>{" "}
              {director?.title ?? t("defaultDirectorTitle")}
              {directorInstagram ? (
                <a
                  href={`https://www.instagram.com/${directorInstagram.handle}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${director?.name ?? t("defaultDirectorTitle")} Instagram`}
                >
                  <InstagramGlyph size={29} />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2) 대표원장 한마디 (0-20-2-2) ===== */}
      {director?.greetingPhoto ? (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
            <SectionLabel text="GREETING" />
            <div className="mt-5">
              <DirectorGreeting photo={director.greetingPhoto} directorName={director.name} />
            </div>
          </div>
        </section>
      ) : null}

      {/* ===== 3) 원장 소개 ===== */}
      {director?.bio && director.bio.length > 0 ? (
        <section id="director" className="scroll-mt-[64px] bg-zinc-50">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
            <SectionLabel text="DIRECTOR" />
            {director.bioIsSample ? (
              <div className="mt-4 inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-[12px] font-semibold text-white">
                {t("sampleBadge")}
              </div>
            ) : null}
            <div className="mt-5 grid gap-8 md:grid-cols-[280px_1fr] md:items-start">
              {director.careerPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={director.careerPhoto}
                  alt={director.name}
                  className="aspect-[3/4] w-full max-w-xs rounded-[24px] object-cover"
                  draggable={false}
                />
              ) : null}
              <ul className="space-y-2">
                {(branch?.i18nKey === "BranchDunchon" ? tBranch.raw("bio") : director.bio).map((line: string) => (
                  <li key={line} className="text-[15px] leading-relaxed text-zinc-800">
                    · {line}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===== 2.5) 손 구간 (0-13-2: 본사 홈과 같은 문안 공유) ===== */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <div className="flex items-center gap-3">
            <SectionLabel text="HANDS" />
            <HandSketchImage
              variant="single"
              className="h-10 w-10 rounded-full object-cover md:h-12 md:w-12"
            />
          </div>
          <div className="mt-5">
            {branch.hands?.main ? (
              <HandsRealSection
                bridge={branch.hands.bridge!}
                main={branch.hands.main}
                mainSquare={branch.hands.mainSquare}
                pinky={branch.hands.pinky!}
                texture={branch.hands.texture}
              />
            ) : (
              <HandStory media={branch.hands?.media} />
            )}
          </div>
        </div>
      </section>

      {/* ===== 4) 대표 관리 (누르면 지점 안 모달) ===== */}
      {featured.length > 0 || showWellnessCard ? (
        <section id="care" className="scroll-mt-[64px] bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
            <SectionLabel text="SIGNATURE CARE" />
            {isFlagship ? (
              <p className="mt-2 text-[13px] text-zinc-500">{t("flagshipPriceNote")}</p>
            ) : null}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setOpenProgramSlug(p.slug)}
                  className="group rounded-3xl bg-white p-6 text-left ring-1 ring-black/10 shadow-[0_18px_70px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-[2px]"
                >
                  <div className="text-[16px] font-semibold text-zinc-900">{p.titleKo}</div>
                  <div className="mt-2 text-[13px] text-zinc-500">{t("minutesSuffix", { min: p.durationMin })}</div>
                  <div className="mt-4 text-[18px] font-semibold" style={{ color: ACCENT }}>
                    {formatKRW(p.priceOnce)}
                  </div>
                  <div className="mt-3 text-[12px] font-semibold text-zinc-400 group-hover:text-[#B71919]">{t("viewDetailArrow")}</div>
                </button>
              ))}
              {showWellnessCard ? (
                <button
                  type="button"
                  onClick={() => setWellnessOpen(true)}
                  className="group rounded-3xl bg-white p-6 text-left ring-1 ring-black/10 shadow-[0_18px_70px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-[2px]"
                >
                  <div className="text-[16px] font-semibold text-zinc-900">{t("wellnessTitle")}</div>
                  <div className="mt-3 text-[12px] font-semibold text-zinc-400 group-hover:text-[#B71919]">{t("viewDetailArrow")}</div>
                </button>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      {/* ===== 5) 가격·영업시간 ===== */}
      <section id="pricehours" className="scroll-mt-[64px] bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <SectionLabel text="HOURS & PRICE" />

          <div className="mt-5 max-w-md overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
            {(branch.businessHours ?? []).map((h, i) => (
              <div
                key={h.day}
                className={`flex items-center justify-between px-5 py-3 text-[14px] ${
                  i > 0 ? "border-t border-zinc-100" : ""
                }`}
              >
                <span className="font-semibold text-zinc-700">
                  {h.day === "월~토" ? t("dayMonSat") : h.day === "일" ? t("daySun") : h.day}
                </span>
                <span className="text-zinc-600">{h.open === "-" ? t("closedLabel") : `${h.open} - ${h.close}`}</span>
              </div>
            ))}
          </div>
          {branch.holidayNote ? <p className="mt-3 text-[13px] text-zinc-500">{branch.holidayNote}</p> : null}

          <div className="mt-6">
            <CtaButton
              action="book"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white transition hover:bg-[#9c1515]"
            >
              {t("liveBookingCta")}
            </CtaButton>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowFullPriceTable((v) => !v)}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-zinc-700 hover:text-[#B71919]"
            >
              {showFullPriceTable ? t("fullPriceCollapse") : t("fullPriceExpand")}
              <span aria-hidden>{showFullPriceTable ? "▲" : "▼"}</span>
            </button>

            {showFullPriceTable ? (
              <div className="mt-4 overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
                {fullCatalog.map((p, i) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setOpenProgramSlug(p.slug)}
                    className={`flex w-full items-center justify-between px-5 py-3 text-left text-[14px] hover:bg-zinc-50 ${
                      i > 0 ? "border-t border-zinc-100" : ""
                    }`}
                  >
                    <span className="text-zinc-800">{p.titleKo}</span>
                    <span className="flex items-center gap-3 text-zinc-600">
                      <span>{t("minutesSuffix", { min: p.durationMin })}</span>
                      <span className="font-semibold" style={{ color: ACCENT }}>
                        {formatKRW(p.priceOnce)}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* ===== 6) 고객 후기 ===== */}
      <section id="reviews" className="scroll-mt-[64px] bg-white">
        <ReviewsSection branch={branch.slug} />
      </section>

      {/* ===== 7) 매장 사진 ===== */}
      <section id="store" className="scroll-mt-[64px] bg-white">
        <StoreAmbienceSection photos={storePhotos} title={t("storeTitleTemplate", { name: branch.name })} />
      </section>

      {/* ===== 8) 오시는 길 ===== */}
      <section id="location" className="scroll-mt-[64px] bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <SectionLabel text="LOCATION" />

          <div className="mt-5 overflow-hidden rounded-3xl bg-white shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
            {mapEmbedUrl ? (
              <iframe
                title={t("anchorLocation")}
                src={mapEmbedUrl}
                className="h-[260px] w-full md:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-[260px] w-full items-center justify-center text-[14px] text-zinc-500 md:h-[380px]">
                {t("mapPreparing")}
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2 text-[15px] text-zinc-800">
            <div>{branch.address || tc("preparing")}</div>
            <div>{branch.phone || tc("preparing")}</div>
            {branch.parking ? <div className="text-zinc-600">{t("parkingSupport")}</div> : null}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {branch.naverMapUrl ? (
              <a
                href={branch.naverMapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                {t("naverMapLink")}
              </a>
            ) : null}
            {branch.kakaoMapUrl ? (
              <a
                href={branch.kakaoMapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                {t("kakaoMapLink")}
              </a>
            ) : null}
            {telHref ? (
              <a
                href={telHref}
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                {t("callCta")}
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <ProgramDetailModal program={openProgram} onClose={() => setOpenProgramSlug(null)} />
      <WellnessModal open={wellnessOpen} items={wellnessItems} onClose={() => setWellnessOpen(false)} />
    </main>
  );
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[12px] font-semibold tracking-[0.22em] text-zinc-400">{text}</div>;
}

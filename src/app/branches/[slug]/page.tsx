// FILE: src/app/branches/[slug]/page.tsx
"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRANCHES } from "@/config/branches";
import { PROGRAM_CATALOG } from "@/config/programCatalog";
import { yeonwoo } from "@/app/fonts";
import Header from "@/components/header/Header";
import MobileShell from "@/components/_legacy/MobileShell";
import Footer from "@/components/footer/Footer";
import ReviewsSection from "@/components/sections/ReviewsSection";
import StoreAmbienceSection from "@/components/sections/StoreAmbienceSection";
import CtaButton from "@/components/booking/CtaButton";

const ACCENT = "#B71919";

type Props = { params: { slug: string } };

function formatKRW(n: number) {
  return n.toLocaleString("ko-KR") + "원";
}

export default function BranchDetailPage({ params }: Props) {
  const router = useRouter();

  const branch = useMemo(() => BRANCHES.find((b) => b.slug === params.slug) ?? null, [params.slug]);
  const isFlagship = branch?.slug === "dunchon";
  const isOpen = branch?.status === "open";

  const director = branch?.director ?? null;
  const directorPhotos = useMemo(() => {
    if (!director) return [];
    if (director.photos && director.photos.length > 0) return director.photos;
    return director.photo ? [director.photo] : [];
  }, [director]);

  const storePhotos = useMemo(
    () => (branch?.photos ?? []).map((src, i) => ({ src, alt: `${branch?.name ?? ""} 사진 ${i + 1}` })),
    [branch]
  );

  const featured = useMemo(() => {
    const slugs = branch?.featuredPrograms ?? [];
    return slugs
      .map((slug) => PROGRAM_CATALOG[slug])
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => ({
        ...p,
        priceOnce: branch?.priceOverrides?.[p.slug] ?? p.priceOnce,
      }));
  }, [branch]);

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
        <div className="hidden md:block">
          <Header />
        </div>
        <div className="h-[78px]" aria-hidden />
        <section className="mx-auto max-w-6xl px-4 py-10">
          <BackButton onBack={() => router.back()} />
          <div className="mt-8 text-[16px] text-zinc-700">존재하지 않는 지점입니다.</div>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-white pb-[88px] md:pb-0">
      <div className="hidden md:block">
        <Header />
      </div>
      <MobileShell variant="manage" />
      <div className="h-[78px]" aria-hidden />

      <div className="mx-auto max-w-6xl px-4 pt-2">
        <BackButton onBack={() => router.back()} />
      </div>

      {/* ===== 1) 대표원장 히어로 ===== */}
      <section className="relative mt-4 overflow-hidden bg-zinc-900 md:mt-6">
        <div className="mx-auto grid max-w-6xl gap-0 md:grid-cols-2 md:gap-8 md:px-4">
          <div className="relative aspect-[4/5] w-full md:aspect-auto md:h-[520px] md:rounded-[28px]">
            {directorPhotos.length > 0 ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={directorPhotos[0]}
                alt={`${director?.name ?? branch.name} 대표원장`}
                className="h-full w-full object-cover md:rounded-[28px]"
                draggable={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-zinc-800 text-[13px] text-zinc-400 md:rounded-[28px]">
                대표원장 사진 준비중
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
              <div className="mt-3 text-[13px] text-white/80">
                {director?.title ?? "대표원장"} {director?.name ?? ""}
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

            <div className="mt-8 text-[14px] text-white/80">
              <span className="font-semibold text-white">{director?.name ?? "대표원장"}</span>{" "}
              {director?.title ?? "대표원장"}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2) 손 구간 ===== */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <SectionLabel text="HANDS" />
          {branch.hands && branch.hands.media.length > 0 ? (
            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {branch.hands.media.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={src}
                  src={src}
                  alt={`${director?.name ?? branch.name} 손 ${i + 1}`}
                  className="aspect-[4/3] w-full rounded-[20px] object-cover"
                />
              ))}
            </div>
          ) : (
            <div className="mt-5 flex h-[180px] w-full items-center justify-center rounded-[20px] bg-zinc-100 text-[14px] text-zinc-500 md:h-[240px]">
              자료 대기: 대표원장 손 사진/영상
            </div>
          )}
          {branch.hands?.caption ? (
            <p className="mt-4 text-center text-[14px] text-zinc-600">{branch.hands.caption}</p>
          ) : null}
        </div>
      </section>

      {/* ===== 3) 원장 소개 ===== */}
      {director?.bio && director.bio.length > 0 ? (
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
            <SectionLabel text="DIRECTOR" />
            {director.bioIsSample ? (
              <div className="mt-4 inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-[12px] font-semibold text-white">
                샘플 — 실제 이력으로 교체 예정
              </div>
            ) : null}
            <ul className="mt-5 space-y-2">
              {director.bio.map((line) => (
                <li key={line} className="text-[15px] leading-relaxed text-zinc-800">
                  · {line}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ===== 4) 대표 관리 & 가격 ===== */}
      {featured.length > 0 ? (
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
            <SectionLabel text="SIGNATURE CARE" />
            {isFlagship ? (
              <p className="mt-2 text-[13px] text-zinc-500">표시 가격은 둔촌본점 기준입니다.</p>
            ) : null}
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <Link
                  key={p.slug}
                  href={p.href}
                  className="group rounded-3xl bg-white p-6 ring-1 ring-black/10 shadow-[0_18px_70px_rgba(15,23,42,0.08)] transition-transform hover:-translate-y-[2px]"
                >
                  <div className="text-[16px] font-semibold text-zinc-900">{p.titleKo}</div>
                  <div className="mt-2 text-[13px] text-zinc-500">{p.durationMin}분</div>
                  <div className="mt-4 text-[18px] font-semibold" style={{ color: ACCENT }}>
                    {formatKRW(p.priceOnce)}
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link
                href="/face"
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-zinc-700 hover:text-[#B71919]"
              >
                전체 프로그램 보기 →
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {/* ===== 5) 영업시간 ===== */}
      <section className="bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <SectionLabel text="HOURS" />
          <div className="mt-5 max-w-md overflow-hidden rounded-2xl bg-white ring-1 ring-black/10">
            {(branch.businessHours ?? []).map((h, i) => (
              <div
                key={h.day}
                className={`flex items-center justify-between px-5 py-3 text-[14px] ${
                  i > 0 ? "border-t border-zinc-100" : ""
                }`}
              >
                <span className="font-semibold text-zinc-700">{h.day}</span>
                <span className="text-zinc-600">{h.open === "-" ? "휴무" : `${h.open} - ${h.close}`}</span>
              </div>
            ))}
          </div>
          {branch.holidayNote ? <p className="mt-3 text-[13px] text-zinc-500">{branch.holidayNote}</p> : null}

          <div className="mt-6">
            <CtaButton
              action="book"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white transition hover:bg-[#9c1515]"
            >
              실시간 예약 가능 시간 보기
            </CtaButton>
          </div>
        </div>
      </section>

      {/* ===== 6) 고객 후기 ===== */}
      <section id="reviews" className="scroll-mt-[78px] bg-white">
        <ReviewsSection branch={branch.slug} />
      </section>

      {/* ===== 7) 매장 사진 ===== */}
      <section className="bg-white">
        <StoreAmbienceSection photos={storePhotos} title={`${branch.name}, 이런 공간입니다`} />
      </section>

      {/* ===== 8) 오시는 길 ===== */}
      <section className="bg-zinc-50">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-16">
          <SectionLabel text="LOCATION" />

          <div className="mt-5 overflow-hidden rounded-3xl bg-white shadow-[0_18px_70px_rgba(15,23,42,0.08)]">
            {mapEmbedUrl ? (
              <iframe
                title={`${branch.name} 지도`}
                src={mapEmbedUrl}
                className="h-[260px] w-full md:h-[380px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="flex h-[260px] w-full items-center justify-center text-[14px] text-zinc-500 md:h-[380px]">
                지도 준비중
              </div>
            )}
          </div>

          <div className="mt-5 space-y-2 text-[15px] text-zinc-800">
            <div>{branch.address || "준비중"}</div>
            <div>{branch.phone || "준비중"}</div>
            {branch.parking ? <div className="text-zinc-600">{branch.parking}</div> : null}
          </div>

          <div className="mt-5 flex flex-wrap gap-3">
            {branch.naverMapUrl ? (
              <a
                href={branch.naverMapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                네이버 지도
              </a>
            ) : null}
            {branch.kakaoMapUrl ? (
              <a
                href={branch.kakaoMapUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                카카오맵
              </a>
            ) : null}
            {telHref ? (
              <a
                href={telHref}
                className="inline-flex h-11 items-center justify-center rounded-full bg-zinc-100 px-5 text-[13px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                전화하기
              </a>
            ) : null}
          </div>
        </div>
      </section>

      <div className="bg-[#1A1A1A]">
        <Footer />
      </div>

      {/* ===== 9) 하단 고정 바(모바일) / 오른쪽 플로팅(PC) — 이 지점 예약/상담만 ===== */}
      {isOpen ? (
        <>
          <div className="fixed inset-x-0 bottom-0 z-[4000] flex gap-2 bg-white p-3 shadow-[0_-10px_30px_rgba(0,0,0,0.12)] md:hidden">
            <CtaButton
              action="consult"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-zinc-100 text-[14px] font-semibold text-zinc-900"
            >
              상담하기
            </CtaButton>
            <CtaButton
              action="book"
              className="inline-flex h-12 flex-1 items-center justify-center rounded-full bg-[#B71919] text-[14px] font-semibold text-white"
            >
              예약하기
            </CtaButton>
          </div>

          <div className="fixed right-6 top-1/2 z-[4000] hidden -translate-y-1/2 flex-col gap-3 md:flex">
            <CtaButton
              action="consult"
              className="inline-flex h-12 items-center justify-center rounded-full bg-white px-5 text-[14px] font-semibold text-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/10"
            >
              상담하기
            </CtaButton>
            <CtaButton
              action="book"
              className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-5 text-[14px] font-semibold text-white shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            >
              예약하기
            </CtaButton>
          </div>
        </>
      ) : null}
    </main>
  );
}

function SectionLabel({ text }: { text: string }) {
  return <div className="text-[12px] font-semibold tracking-[0.22em] text-zinc-400">{text}</div>;
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      onClick={onBack}
      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-[13px] font-semibold text-zinc-800 shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition hover:bg-zinc-50"
      aria-label="뒤로가기"
    >
      <span aria-hidden className="text-[16px] leading-none">
        ←
      </span>
      뒤로
    </button>
  );
}

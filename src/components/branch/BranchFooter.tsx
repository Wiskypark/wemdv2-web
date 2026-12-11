"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import InstagramGlyph from "@/components/common/InstagramGlyph";
import type { Branch } from "@/config/branches";

type Props = { branch: Branch };

// 0-12-2, 0-14-3: 지점 전용 푸터 — 본문은 이 지점 정보 + SNS, 본사 링크는 맨 아래 한 줄만.
export default function BranchFooter({ branch }: Props) {
  const t = useTranslations("Footer");
  const tc = useTranslations("Common");
  const td = useTranslations("BranchDetail");
  const socials = branch.socials;
  const hasSocials =
    !!socials && ((socials.instagram?.length ?? 0) > 0 || socials.kakaoChannel || socials.naverBlog || socials.youtube);

  return (
    <footer className="bg-[#1A1A1A]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-zinc-200">
        <div className="text-[18px] font-semibold tracking-tight">{branch.name}</div>
        {branch.business ? (
          <div className="mt-2 text-[12px] text-zinc-400">
            {branch.business.name} · 대표 {branch.business.owner} · 사업자등록번호 {branch.business.regNo}
          </div>
        ) : null}
        <div className="mt-3 text-[13px] leading-relaxed text-zinc-300">
          {branch.address || tc("preparing")}
          <br />
          TEL: {branch.phone || tc("preparing")}
          {branch.hours ? (
            <>
              <br />
              {branch.hours}
            </>
          ) : null}
          {branch.parking ? (
            <>
              <br />
              {branch.parking}
            </>
          ) : null}
        </div>

        {hasSocials ? (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {socials?.instagram?.map((a) => (
              <a
                key={a.handle}
                href={`https://www.instagram.com/${a.handle}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 items-center gap-2 rounded-full bg-white/10 py-0.5 pl-0.5 pr-3 text-[12px] text-zinc-200 hover:bg-white/20"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white">
                  <InstagramGlyph size={29} decorative />
                </span>
                {a.label}
              </a>
            ))}
            {socials?.kakaoChannel ? (
              <a
                href={socials.kakaoChannel}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 items-center rounded-full bg-white/10 px-3 text-[12px] text-zinc-200 hover:bg-white/20"
              >
                {td("kakaoChannelLabel")}
              </a>
            ) : null}
            {socials?.naverBlog ? (
              <a
                href={socials.naverBlog}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 items-center rounded-full bg-white/10 px-3 text-[12px] text-zinc-200 hover:bg-white/20"
              >
                {td("blogLabel")}
              </a>
            ) : null}
            {socials?.youtube ? (
              <a
                href={socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 items-center rounded-full bg-white/10 px-3 text-[12px] text-zinc-200 hover:bg-white/20"
              >
                {td("youtubeLabel")}
              </a>
            ) : null}
          </div>
        ) : null}

        <div className="mt-10 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-6 text-[12px] text-zinc-400">
            <Link href={`/branches/${branch.slug}/privacy`} className="font-semibold transition hover:text-white">
              {t("privacyPolicy")}
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              {t("termsOfService")}
            </Link>
          </div>
          <Link href="/" className="text-[12px] text-zinc-500 underline-offset-2 hover:text-zinc-300 hover:underline">
            {td("hqLinkLabel")}
          </Link>
        </div>
      </div>
    </footer>
  );
}

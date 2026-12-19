"use client";

import Image from "next/image";
import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import InstagramGlyph from "@/components/common/InstagramGlyph";
import { HQ_INSTAGRAM } from "@/config/site";
import { CAREERS_ENABLED } from "@/config/careers";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="bg-[#1A1A1A]">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* LEFT: LOGO + TEXT */}
          <div className="flex items-start gap-6">
            <div className="shrink-0">
              <Image
                src="/logo-footer.svg"
                alt="WeMD"
                width={84}
                height={84}
                priority
                className="object-contain"
              />
            </div>

            <div className="text-zinc-200">
              <div className="text-[18px] font-semibold tracking-tight">
                {t("companyName")}
              </div>
              <div className="mt-3 text-[13px] leading-relaxed text-zinc-300">
                {t("addressLine")}
                <br />
                {t("telLabel")}
                <br />
                {t("businessLine")}
              </div>
            </div>
          </div>

          {/* RIGHT: SNS */}
          <div className="flex items-center gap-2 md:gap-3">
            {/* Instagram — 0-16-3-4: 어두운 배경이라 컬러 glyph를 흰 원 위에 */}
            <NextLink
              href={`https://www.instagram.com/${HQ_INSTAGRAM}/`}
              target="_blank"
              rel="noreferrer"
              className="grid h-12 w-12 place-items-center rounded-full bg-white transition active:scale-[0.98]"
              aria-label="Instagram"
            >
              <InstagramGlyph size={32} />
            </NextLink>

            {/* YouTube (비활성) */}
            <div
              className="grid h-12 w-12 place-items-center rounded-full opacity-40 cursor-not-allowed"
              aria-label="YouTube (준비중)"
            >
              <Image
                src="/icons/youtube.svg"
                alt="YouTube"
                width={44}
                height={44}
              />
            </div>

            {/* Naver */}
            <NextLink
              href="https://naver.me/Gal4wfkv"
              target="_blank"
              rel="noreferrer"
              className="grid h-12 w-12 place-items-center rounded-full transition hover:bg-white/10 active:scale-[0.98]"
              aria-label="Naver"
            >
              <Image
                src="/icons/naver.svg"
                alt="Naver"
                width={44}
                height={44}
              />
            </NextLink>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="text-[12px] text-zinc-400">
            {t("copyright")}
          </div>
          <div className="flex gap-6 text-[12px] text-zinc-400">
            <Link href="/privacy" className="font-semibold transition hover:text-white">
              {t("privacyPolicy")}
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              {t("termsOfService")}
            </Link>
            {CAREERS_ENABLED ? (
              <Link href="/careers" className="transition hover:text-white">
                {t("careersLink")}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  );
}
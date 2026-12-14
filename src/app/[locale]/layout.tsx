
import "../globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import FloatingActionButtons from "@/components/common/FloatingActionButtons";
import { BranchPickerProvider } from "@/components/booking/BranchPickerContext";
import { routing, type Locale } from "@/i18n/routing";

// 구글 애널리틱스(GA4) 측정 ID
const GA_ID = "G-BXEB96775L";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

const OG_LOCALES: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
  vi: "vi_VN",
};

const LOCALE_PATH_PREFIX: Record<Locale, string> = {
  ko: "",
  en: "/en",
  zh: "/zh",
  ja: "/ja",
  vi: "/vi",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Meta" });

  const languages = Object.fromEntries(
    routing.locales.map((l) => [l, LOCALE_PATH_PREFIX[l] || "/"])
  );

  return {
    metadataBase: new URL("https://www.wemdibs.com"),
    title: t("title"),
    description: t("description"),
    alternates: {
      languages,
    },
    verification: {
      other: {
        "naver-site-verification": "06d6585199e76ad057b3c30e5ee99f80a86fff80",
      },
    },
    openGraph: {
      siteName: t("ogSiteName"),
      locale: OG_LOCALES[locale as Locale] ?? "ko_KR",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: t("ogSiteName"),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["/og-image.png"],
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
  };
}

// 모바일 핀치 줌 완전 차단
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "위엠디에스테틱 본점",
  address: {
    "@type": "PostalAddress",
    streetAddress: "양재대로 1371, 둔촌빌딩 307호",
    addressLocality: "강동구",
    addressRegion: "서울특별시",
    addressCountry: "KR",
  },
  telephone: "02-6959-8989",
  url: "https://www.wemdibs.com",
  image: "https://www.wemdibs.com/branches/dunchon/01.jpg",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "10:00",
      closes: "17:00",
    },
  ],
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);

  return (
    <html lang={locale} className={pretendard.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <NextIntlClientProvider>
          <BranchPickerProvider>
            {children}
            <FloatingActionButtons />
          </BranchPickerProvider>
        </NextIntlClientProvider>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
      </body>
    </html>
  );
}

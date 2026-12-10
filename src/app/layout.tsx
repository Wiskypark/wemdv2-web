
import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import FloatingActionButtons from "@/components/common/FloatingActionButtons";
import { BranchPickerProvider } from "@/components/booking/BranchPickerContext";

// 구글 애널리틱스(GA4) 측정 ID
const GA_ID = "G-BXEB96775L";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wemdibs.com"),
  title: "작은얼굴관리, 바디, 스킨 관리 | 위엠디 에스테틱",
  description:
    "작은얼굴관리부터 바디, 스킨 관리까지 위엠디 에스테틱 공식 홈페이지. 본점은 강동구 둔촌동역에서 1분입니다.",
  verification: {
    // google: "", // TODO(소통보드 Q8): Wisky가 서치콘솔 인증 코드 주면 여기에 추가 (빈 값으로 먼저 넣지 않음 — 빈 메타태그 노출 방지)
    other: {
      "naver-site-verification": "06d6585199e76ad057b3c30e5ee99f80a86fff80",
    },
  },
  openGraph: {
    siteName: "위엠디 에스테틱",
    locale: "ko_KR",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "위엠디 에스테틱",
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
        "Saturday",
      ],
      opens: "10:00",
      closes: "22:00",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <BranchPickerProvider>
          {children}
          <FloatingActionButtons />
        </BranchPickerProvider>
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
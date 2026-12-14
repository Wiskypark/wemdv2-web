import type { Metadata } from "next";
import { BRANCHES } from "@/config/branches";
import BranchHeader from "@/components/branch/BranchHeader";
import BranchFooter from "@/components/branch/BranchFooter";
import BranchFloatingButtons from "@/components/branch/BranchFloatingButtons";

// 지점별 제목 · 설명 · og:image (주소 · 전화는 config/branches.ts 의 값을 그대로 사용, 0-12-4)
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const b = BRANCHES.find((x) => x.slug === params.slug);
  if (!b) return { title: "지점 안내 | 위엠디 에스테틱", robots: { index: false } };

  // 주소가 아직 '준비중'인 지점은 검색에 나오지 않게 한다
  if (!b.address || b.address === "준비중") {
    return {
      title: `${b.name} (준비중) | 위엠디 에스테틱`,
      description: `${b.name}은 오픈을 준비하고 있습니다.`,
      robots: { index: false, follow: true },
    };
  }

  const ogImage = b.photos?.[0] ?? b.director?.photo;

  if (b.slug === "dunchon") {
    return {
      title: "위엠디에스테틱 둔촌본점 | 둔촌동역 피부관리·작은얼굴관리",
      description: `${b.address}, ${b.name}. 작은 얼굴 관리·V라인 관리 등 대표 관리와 영업시간, 예약 안내.`,
      alternates: { canonical: `/branches/${b.slug}` },
      openGraph: ogImage ? { images: [{ url: ogImage, width: 1200, height: 900, alt: b.name }] } : undefined,
    };
  }
  return {
    title: `${b.name} | 위엠디 에스테틱`,
    description: `${b.address}${b.phone ? ` 전화 ${b.phone}` : ""}`,
    alternates: { canonical: `/branches/${b.slug}` },
    openGraph: ogImage ? { images: [{ url: ogImage, width: 1200, height: 900, alt: b.name }] } : undefined,
  };
}

// 0-27-1: businessHours의 한글 요일 표기를 schema.org dayOfWeek 값으로 변환
const DAY_OF_WEEK_MAP: Record<string, string[]> = {
  "월~금": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "월~토": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  토: ["Saturday"],
  일: ["Sunday"],
};

function branchJsonLd(b: NonNullable<ReturnType<typeof findBranch>>) {
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: b.name,
    address: b.address && b.address !== "준비중" ? { "@type": "PostalAddress", streetAddress: b.address } : undefined,
    telephone: b.phone && b.phone !== "준비중" ? b.phone : undefined,
    url: `https://www.wemdibs.com/branches/${b.slug}`,
    image: b.photos?.[0] ? `https://www.wemdibs.com${b.photos[0]}` : undefined,
    openingHoursSpecification: (b.businessHours ?? [])
      .filter((h) => h.open !== "-")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: DAY_OF_WEEK_MAP[h.day] ?? h.day,
        opens: h.open,
        closes: h.close,
      })),
  };
}

function findBranch(slug: string) {
  return BRANCHES.find((x) => x.slug === slug) ?? null;
}

export default function BranchLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { slug: string };
}) {
  const branch = findBranch(params.slug);

  if (!branch) return <>{children}</>;

  return (
    <>
      {/* 0-12-4: 지점 전용 BeautySalon JSON-LD(본사 홈 JSON-LD와는 별개 값) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchJsonLd(branch)) }}
      />
      <BranchHeader branch={branch} />
      {children}
      <BranchFloatingButtons branch={branch} />
      <BranchFooter branch={branch} />
    </>
  );
}

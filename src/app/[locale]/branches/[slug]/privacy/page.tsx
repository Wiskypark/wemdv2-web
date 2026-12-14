import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BRANCHES } from "@/config/branches";
import LegalPage from "@/components/legal/LegalPage";
import { DUNCHON_PRIVACY_ARTICLES, EFFECTIVE_DATE } from "@/content/legalDocs";

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const branch = BRANCHES.find((b) => b.slug === params.slug);
  return {
    title: branch ? `${branch.name} 개인정보처리방침 | 위엠디에스테틱` : "개인정보처리방침 | 위엠디에스테틱",
    alternates: { canonical: `/branches/${params.slug}/privacy` },
    robots: branch?.business ? undefined : { index: false },
  };
}

// 0-10c: 지점 처리방침은 지금은 둔촌본점만 운영(business/privacyOfficer 값이 있는 지점만).
// 다른 지점은 오픈하고 사업자·책임자 값이 채워지면 같은 문서를 그 지점 값으로 복제한다.
export default function BranchPrivacyPage({ params }: Props) {
  const branch = BRANCHES.find((b) => b.slug === params.slug);
  if (!branch || !branch.business || params.slug !== "dunchon") notFound();

  return (
    <main className="bg-white">
      <LegalPage
        title={`${branch.business.name} 개인정보처리방침`}
        intro={
          <p>
            {branch.business.name}(대표 {branch.business.owner}, 사업자등록번호 {branch.business.regNo}, 이하 &quot;매장&quot;)은
            「개인정보 보호법」에 따라 고객의 개인정보를 보호하고 관련 고충을 원활하게 처리하기 위해 다음과 같이
            개인정보처리방침을 공개합니다.
          </p>
        }
        effectiveDate={EFFECTIVE_DATE}
        articles={DUNCHON_PRIVACY_ARTICLES}
      />
    </main>
  );
}

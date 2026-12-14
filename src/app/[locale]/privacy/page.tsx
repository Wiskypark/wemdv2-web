import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import LegalPage from "@/components/legal/LegalPage";
import { HQ_PRIVACY_ARTICLES, EFFECTIVE_DATE } from "@/content/legalDocs";

export const metadata: Metadata = {
  title: "개인정보처리방침 | 위엠디에스테틱",
  description: "위엠디아이비에스 주식회사(홈페이지 운영) 개인정보처리방침.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <MobileShell variant="manage" />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        <LegalPage
          title="위엠디아이비에스 주식회사 개인정보처리방침"
          intro={
            <p>
              위엠디아이비에스 주식회사(이하 &quot;회사&quot;)는 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고
              관련 고충을 원활하게 처리하기 위해 다음과 같이 개인정보처리방침을 공개합니다. 매장(지점)에서 예약·관리
              과정에 처리하는 개인정보는 각 지점의 개인정보처리방침을 따릅니다.
            </p>
          }
          effectiveDate={EFFECTIVE_DATE}
          articles={HQ_PRIVACY_ARTICLES}
        />

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

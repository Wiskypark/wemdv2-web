import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import LegalPage from "@/components/legal/LegalPage";
import { TERMS_ARTICLES, EFFECTIVE_DATE } from "@/content/legalDocs";

export const metadata: Metadata = {
  title: "이용약관 | 위엠디에스테틱",
  description: "위엠디 홈페이지 이용약관.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <MobileShell variant="manage" />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        <LegalPage title="위엠디 홈페이지 이용약관" effectiveDate={EFFECTIVE_DATE} articles={TERMS_ARTICLES} />

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

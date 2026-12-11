import React, { Suspense } from "react";
import type { Metadata } from "next";
import CustomCareClient from "./CustomCareClient";

// ?p= 값에 따라 보여줄 프로그램이 달라지므로 요청마다 서버에서 렌더링한다.
// 정적 렌더링이면 첫 HTML의 <main>이 비어 검색엔진/AI가 내용을 못 읽는다(F4).
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "집중 관리 | 위엠디 에스테틱",
  description:
    "위엠디 에스테틱 집중 관리 프로그램. 애플 힙 관리, 러닝 후 관리, 골프 관리를 안내합니다.",
  alternates: { canonical: "/custom" },
};

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CustomCareClient />
    </Suspense>
  );
}

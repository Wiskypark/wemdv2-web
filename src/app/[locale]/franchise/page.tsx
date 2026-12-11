import type { Metadata } from "next";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import MobileShell from "@/components/_legacy/MobileShell";
import { CONSULT_CHAT_URL } from "@/config/nav";
import { FRANCHISE_IS_SAMPLE } from "@/config/franchise";

const ACCENT = "#B71919";

export const metadata: Metadata = {
  title: "교육·가맹 문의 | 위엠디에스테틱",
  description: "위엠디에스테틱 교육·가맹 문의. 상담을 통해 안내드립니다.",
  alternates: { canonical: "/franchise" },
};

const WHY_CARDS = [
  { title: "손 기술 중심의 관리", body: "장비보다 손의 숙련으로 차별화합니다." },
  { title: "작은 얼굴·윤곽 특화", body: "고객이 먼저 찾는 관리에 집중합니다." },
  { title: "1:1 맞춤 상담", body: "그날의 얼굴에 맞춘 관리 과정을 표준화했습니다." },
];

const COURSES = [
  { title: "기초 과정", body: "위엠디 관리 원칙과 기본 손기술" },
  { title: "심화 과정", body: "작은 얼굴·윤곽·데콜테" },
  { title: "원장 과정", body: "상담·고객 관리·매장 운영" },
];

const SUPPORTS = [
  "입지·상권 상담",
  "인테리어·공간 가이드",
  "오픈 전 교육과 현장 실습",
  "매장 운영 매뉴얼",
  "지점 전용 홈페이지·네이버 플레이스 세팅 지원",
];

const STEPS = ["문의", "상담", "본점 방문·관리 체험", "교육", "계약", "오픈 준비", "오픈"];

const FAQS = [
  {
    q: "피부미용 경력이 없어도 가능한가요?",
    a: "교육 과정과 지원 범위는 상담에서 경력에 맞춰 안내드립니다.",
  },
  {
    q: "교육만 따로 받을 수 있나요?",
    a: "교육 과정 운영 방식은 상담 시 안내드립니다.",
  },
  {
    q: "가맹 조건은 어디서 확인하나요?",
    a: "가맹 조건은 상담 시 관련 자료와 함께 안내드립니다.",
  },
];

export default function FranchisePage() {
  return (
    <>
      <MobileShell variant="manage" />

      <div className="hidden md:block">
        <Header />
      </div>

      <main className="bg-white pt-0 md:pt-[78px]">
        {FRANCHISE_IS_SAMPLE ? (
          <div className="bg-red-600 px-4 py-3 text-center text-[13px] font-semibold text-white">
            샘플 시안 — 본부장 확인 후 실제 내용으로 교체 예정
          </div>
        ) : null}

        {/* 히어로 */}
        <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="text-[12px] font-semibold tracking-[0.30em]" style={{ color: ACCENT }}>
            FRANCHISE
          </div>
          <h1 className="mt-3 text-[32px] font-semibold tracking-tight text-zinc-900 md:text-[52px]">
            위엠디의 손길을, 당신의 매장에서
          </h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">
            대표원장의 손 기술을 교육으로 정리해, 같은 기준의 관리를 전합니다.
          </p>
        </section>

        {/* 왜 위엠디인가 */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">왜 위엠디인가</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {WHY_CARDS.map((c) => (
                <div key={c.title} className="rounded-3xl bg-white p-6 ring-1 ring-black/5">
                  <div className="text-[15px] font-semibold text-zinc-900">{c.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 교육 과정(샘플) */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">교육 과정 (샘플)</h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {COURSES.map((c) => (
                <div key={c.title} className="rounded-3xl bg-zinc-50 p-6 ring-1 ring-black/5">
                  <div className="text-[15px] font-semibold text-zinc-900">{c.title}</div>
                  <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{c.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[13px] text-zinc-500">기간·인원 {"{{확인 필요}}"}</p>
          </div>
        </section>

        {/* 가맹 지원(샘플) */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">가맹 지원 (샘플)</h2>
            <ul className="mt-6 grid gap-3 md:grid-cols-2">
              {SUPPORTS.map((s) => (
                <li
                  key={s}
                  className="rounded-2xl bg-white px-5 py-4 text-[14px] text-zinc-800 ring-1 ring-black/5"
                >
                  · {s}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 진행 절차 */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">진행 절차</h2>
            <div className="mt-6 flex gap-3 overflow-x-auto pb-2">
              {STEPS.map((s, i) => (
                <div key={s} className="flex shrink-0 items-center gap-3">
                  <div className="flex h-12 items-center justify-center rounded-full bg-zinc-100 px-5 text-[14px] font-semibold text-zinc-800">
                    {i + 1}. {s}
                  </div>
                  {i < STEPS.length - 1 ? (
                    <span aria-hidden className="text-zinc-300">
                      →
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 자주 묻는 질문(샘플) */}
        <section className="bg-zinc-50">
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">자주 묻는 질문 (샘플)</h2>
            <div className="mt-6 space-y-4">
              {FAQS.map((f) => (
                <div key={f.q} className="rounded-2xl bg-white p-5 ring-1 ring-black/5">
                  <div className="text-[14px] font-semibold text-zinc-900">Q. {f.q}</div>
                  <div className="mt-2 text-[14px] text-zinc-600">A. {f.a}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 문의 */}
        <section>
          <div className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
            <h2 className="text-[20px] font-semibold text-zinc-900 md:text-[28px]">문의</h2>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONSULT_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#B71919] px-6 text-[14px] font-semibold text-white hover:bg-[#9c1515]"
              >
                카카오톡 상담
              </a>
              <a
                href="tel:0269598989"
                className="inline-flex h-12 items-center justify-center rounded-full bg-zinc-100 px-6 text-[14px] font-semibold text-zinc-800 hover:bg-zinc-200"
              >
                전화 02-6959-8989
              </a>
            </div>
          </div>
        </section>

        <div className="bg-[#1A1A1A]">
          <Footer />
        </div>
      </main>
    </>
  );
}

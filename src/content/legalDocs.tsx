import type { LegalArticle } from "@/components/legal/LegalPage";

// 0-10c: 문구는 _handoff/02_개인정보처리방침_이용약관_v0.3.md 기준 그대로(지어내지 않음).
// 【제안】 표시는 화면에 노출하지 않고 값만 표시. {{ }}는 아직 값이 없는 자리(노란 배경으로 남김).
// 본문은 모든 언어에서 이 한국어 원문 그대로 보여준다(0-18-6).

export const EFFECTIVE_DATE = "2026년 12월 17일";

export const HQ_PRIVACY_ARTICLES: LegalArticle[] = [
  {
    id: "a1",
    title: "제1조 (처리 항목과 목적)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>회사 홈페이지(www.wemdibs.com)는 회원가입, 로그인, 입력 양식 등 이용자가 개인정보를 직접 입력하는 기능을 운영하지 않습니다.</li>
        <li>홈페이지 이용 과정에서 자동으로 생성·수집되는 정보: 접속 일시, 방문 페이지, 브라우저·기기 종류, 대략적인 접속 지역, 쿠키 및 온라인 식별자, IP 주소 / 목적: 방문 통계 분석, 홈페이지 개선, 오류 확인</li>
        <li>교육·가맹 문의: 카카오톡 채널 또는 전화로 문의하실 때 회사는 문의 응대를 위해 카카오톡 닉네임(전화의 경우 전화번호)과 문의 내용을 확인합니다.</li>
        <li>예약·상담은 각 지점이 처리합니다. 예약·상담 정보의 처리는 해당 지점 개인정보처리방침을 확인해 주십시오.</li>
      </ol>
    ),
  },
  {
    id: "a2",
    title: "제2조 (처리 및 보유 기간)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>자동 수집 정보: 구글 애널리틱스 보존 기간 설정에 따라 14개월 보관 후 삭제됩니다.</li>
        <li>교육·가맹 문의 정보: 문의 응대 완료 후 1년</li>
      </ol>
    ),
  },
  {
    id: "a3",
    title: "제3조 (제3자 제공)",
    body: <p>회사는 이용자의 동의가 있거나 법률에 특별한 규정이 있는 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다.</p>,
  },
  {
    id: "a4",
    title: "제4조 (처리 위탁)",
    body: <p>회사는 현재 개인정보 처리 업무를 위탁하지 않습니다.</p>,
  },
  {
    id: "a5",
    title: "제5조 (국외 이전)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>이전받는 자: Google LLC(미국) / 연락처: https://support.google.com/policies</li>
        <li>이전 항목: 제1조 제2항의 자동 수집 정보 / 시기·방법: 홈페이지 접속 시 네트워크 전송</li>
        <li>목적·보유 기간: 방문 통계 분석 / 제2조 제1항</li>
        <li>
          거부 방법: 제7조 방법으로 쿠키를 거부하거나 구글 애널리틱스 차단 부가기능(https://tools.google.com/dlpage/gaoptout) 설치. 거부해도 홈페이지 이용에 제한이 없습니다.
        </li>
      </ul>
    ),
  },
  {
    id: "a6",
    title: "제6조 (파기)",
    body: <p>보유 기간이 지나거나 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제하고, 종이 문서는 분쇄하거나 소각합니다.</p>,
  },
  {
    id: "a7",
    title: "제7조 (쿠키)",
    body: (
      <p>
        회사는 방문 통계 분석을 위해 구글 애널리틱스 쿠키를 사용합니다. 브라우저 설정(Chrome: 설정 &gt; 개인정보 보호 및 보안 &gt; 서드 파티 쿠키 / Safari: 설정 &gt; Safari &gt; 고급 &gt; 모든 쿠키 차단 / Edge: 설정 &gt; 쿠키 및 사이트 권한)에서 거부·삭제할 수 있으며, 거부해도 이용에 제한이 없습니다.
      </p>
    ),
  },
  {
    id: "a8",
    title: "제8조 (정보주체의 권리)",
    body: <p>이용자는 언제든지 개인정보 열람·정정·삭제·처리정지를 요구할 수 있습니다. 제10조 연락처로 요청하시면 지체 없이 조치합니다. 대리인을 통한 요청은 위임장이 필요합니다.</p>,
  },
  {
    id: "a9",
    title: "제9조 (안전성 확보 조치)",
    body: <p>개인정보를 확인할 수 있는 직원을 최소한으로 지정하고, 관리 계정의 비밀번호를 관리합니다.</p>,
  },
  {
    id: "a10",
    title: "제10조 (개인정보 보호책임자)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>개인정보 보호책임자: 유경완</li>
        <li>연락처: 010-7446-0707 / admin@wemdibs.com</li>
      </ul>
    ),
  },
  {
    id: "a11",
    title: "제11조 (권익침해 구제)",
    body: <p>개인정보침해 신고센터 118(privacy.kisa.or.kr) · 개인정보 분쟁조정위원회 1833-6972(www.kopico.go.kr) · 대검찰청 1301(www.spo.go.kr) · 경찰청 182(ecrm.police.go.kr)</p>,
  },
  {
    id: "a12",
    title: "제12조 (변경)",
    body: <p>이 방침은 2026년 12월 17일부터 시행합니다. 내용이 바뀌면 시행 7일 전부터 홈페이지에 알립니다.</p>,
  },
];

const DUNCHON_TABLE_ROWS: { category: string; items: string; purpose: string }[] = [
  { category: "네이버 예약", items: "이름, 휴대전화번호, 예약 일시, 선택 관리", purpose: "예약 확인·변경 안내" },
  { category: "카카오톡 채널 상담", items: "카카오톡 닉네임, 상담 내용", purpose: "상담 응대" },
  {
    category: "고객 상담 일지(서면)",
    items: "성명, 생년월일, 연락처, 주소, 방문 경로, 결혼 여부·예정일, 출산 이력·예정, 얼굴·피부·바디 고민 사항",
    purpose: "맞춤 관리 계획 수립, 고객 관리",
  },
  {
    category: "고객 상담 일지 — 민감정보",
    items: "고혈압·저혈압, 피부 알레르기·아토피·민감성, 임신 가능성, 병원·피부과 진료 경험, 복용 약물, 이전 시술·수술 이력",
    purpose: "안전한 관리를 위한 확인 (별도 동의를 받은 경우에만)",
  },
  { category: "관리 기록", items: "관리 날짜, 관리 내용, 회원권 이용 내역", purpose: "서비스 제공, 회원권 관리" },
  { category: "비교 사진(선택)", items: "관리 전·후 얼굴·신체 사진", purpose: "관리 경과 비교 기록 (홍보 사용은 별도 서면 동의)" },
  { category: "결제", items: "결제 금액, 결제 수단, 결제일", purpose: "결제·환불 처리, 세무 신고" },
];

function DataTable({ rows }: { rows: typeof DUNCHON_TABLE_ROWS }) {
  return (
    <div className="-mx-1 overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-[13px]">
        <thead>
          <tr className="border-b border-zinc-200 text-left text-zinc-500">
            <th className="py-2 pr-3 font-semibold">구분</th>
            <th className="py-2 pr-3 font-semibold">항목</th>
            <th className="py-2 font-semibold">목적</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.category} className="border-b border-zinc-100 align-top">
              <td className="py-2 pr-3 font-medium text-zinc-800">{r.category}</td>
              <td className="py-2 pr-3 text-zinc-700">{r.items}</td>
              <td className="py-2 text-zinc-700">{r.purpose}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const DUNCHON_ENTRUST_ROWS = [
  { to: "아하소프트(사업자등록번호 138-81-29562)", task: "예약 안내·알림 문자 발송" },
  { to: "반석회계법인", task: "세무·회계 처리" },
];

export const DUNCHON_PRIVACY_ARTICLES: LegalArticle[] = [
  {
    id: "a1",
    title: "제1조 (처리 항목과 목적)",
    body: <DataTable rows={DUNCHON_TABLE_ROWS} />,
  },
  {
    id: "a2",
    title: "제2조 (처리 및 보유 기간)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>예약·상담 정보: 예약·상담 종료 후 1년</li>
        <li>고객 상담 일지·관리 기록(민감정보 포함): 마지막 관리일로부터 3년. 단, 회원권 잔여 횟수가 있는 동안은 보관합니다.</li>
        <li>비교 사진: 관리 종료 후 1년 또는 동의 철회 시까지</li>
        <li>결제·회원권 계약 기록: 「국세기본법」에 따라 5년</li>
      </ol>
    ),
  },
  {
    id: "a3",
    title: "제3조 (제3자 제공)",
    body: <p>매장은 고객의 동의가 있거나 법률에 특별한 규정이 있는 경우를 제외하고 개인정보를 제3자에게 제공하지 않습니다.</p>,
  },
  {
    id: "a4",
    title: "제4조 (처리 위탁)",
    body: (
      <div className="-mx-1 overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-[13px]">
          <thead>
            <tr className="border-b border-zinc-200 text-left text-zinc-500">
              <th className="py-2 pr-3 font-semibold">수탁자</th>
              <th className="py-2 font-semibold">위탁 업무</th>
            </tr>
          </thead>
          <tbody>
            {DUNCHON_ENTRUST_ROWS.map((r) => (
              <tr key={r.to} className="border-b border-zinc-100 align-top">
                <td className="py-2 pr-3 font-medium text-zinc-800">{r.to}</td>
                <td className="py-2 text-zinc-700">{r.task}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: "a5",
    title: "제5조 (파기)",
    body: <p>보유 기간이 지나거나 목적을 달성한 개인정보는 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 삭제하고, 서면 상담 일지는 분쇄하거나 소각합니다.</p>,
  },
  {
    id: "a6",
    title: "제6조 (정보주체의 권리)",
    body: <p>고객은 언제든지 개인정보 열람·정정·삭제·처리정지와 동의 철회를 요구할 수 있습니다. 제8조 연락처로 요청하시면 지체 없이 조치합니다.</p>,
  },
  {
    id: "a7",
    title: "제7조 (안전성 확보 조치)",
    body: <p>서면 상담 일지는 직원만 접근할 수 있는 곳에 보관하고, 개인정보를 볼 수 있는 직원을 최소한으로 정합니다.</p>,
  },
  {
    id: "a8",
    title: "제8조 (개인정보 보호책임자)",
    body: (
      <ul className="list-disc space-y-2 pl-5">
        <li>개인정보 보호책임자: 신예나 원장</li>
        <li>연락처: 010-2115-6959 / admin@wemdibs.com</li>
      </ul>
    ),
  },
  {
    id: "a9",
    title: "제9조 (권익침해 구제)",
    body: <p>개인정보침해 신고센터 118(privacy.kisa.or.kr) · 개인정보 분쟁조정위원회 1833-6972(www.kopico.go.kr) · 대검찰청 1301(www.spo.go.kr) · 경찰청 182(ecrm.police.go.kr)</p>,
  },
  {
    id: "a10",
    title: "제10조 (변경)",
    body: <p>이 방침은 2026년 12월 17일부터 시행합니다. 내용이 바뀌면 시행 7일 전부터 홈페이지에 알립니다.</p>,
  },
];

export const TERMS_ARTICLES: LegalArticle[] = [
  {
    id: "a1",
    title: "제1조 (목적)",
    body: <p>이 약관은 위엠디아이비에스 주식회사(이하 "회사")가 운영하는 홈페이지(www.wemdibs.com, 이하 "홈페이지")의 이용 조건과 절차, 회사와 이용자의 권리·의무를 정하는 것을 목적으로 합니다.</p>,
  },
  {
    id: "a2",
    title: "제2조 (정의)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>"이용자"란 홈페이지에 접속하여 이 약관에 따라 홈페이지가 제공하는 정보를 이용하는 사람을 말합니다.</li>
        <li>"콘텐츠"란 홈페이지에 게시된 글, 사진, 영상, 로고 등 일체의 자료를 말합니다.</li>
      </ol>
    ),
  },
  {
    id: "a3",
    title: "제3조 (약관의 효력과 변경)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>이 약관은 홈페이지에 게시함으로써 효력이 생깁니다.</li>
        <li>회사는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 변경 시 적용일과 변경 내용을 적용일 7일 전부터 홈페이지에 알립니다.</li>
      </ol>
    ),
  },
  {
    id: "a4",
    title: "제4조 (홈페이지가 제공하는 서비스)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>홈페이지는 관리 프로그램, 가격, 지점, 자주 묻는 질문 등 정보를 제공합니다.</li>
        <li>예약은 네이버 예약, 상담은 카카오톡 채널 등 외부 서비스로 연결되며, 해당 서비스의 이용에는 각 제공자의 약관이 적용됩니다.</li>
        <li>각 지점의 관리 이용(회원권 포함)에 관한 조건은 해당 지점에서 계약 시 안내합니다.</li>
        <li>홈페이지에 표시된 가격과 프로그램 구성은 매장 사정에 따라 바뀔 수 있으며, 실제 이용 조건은 예약 또는 상담 시 안내하는 내용을 따릅니다.</li>
        <li>홈페이지의 관리 설명은 일반적인 안내이며, 효과와 소요 시간은 개인의 피부·체형 상태에 따라 다를 수 있습니다.</li>
      </ol>
    ),
  },
  {
    id: "a5",
    title: "제5조 (서비스의 중단)",
    body: <p>회사는 설비 점검, 교체, 통신 장애 등 부득이한 사유가 있으면 홈페이지 제공을 일시적으로 중단할 수 있습니다.</p>,
  },
  {
    id: "a6",
    title: "제6조 (이용자의 의무)",
    body: (
      <>
        <p>이용자는 다음 행위를 해서는 안 됩니다.</p>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          <li>홈페이지의 운영을 방해하거나 정상적인 이용을 어렵게 하는 행위</li>
          <li>회사의 사전 동의 없이 콘텐츠를 복제, 배포, 상업적으로 이용하는 행위</li>
          <li>회사 또는 제3자의 권리나 명예를 침해하는 행위</li>
        </ol>
      </>
    ),
  },
  {
    id: "a7",
    title: "제7조 (저작권)",
    body: <p>홈페이지의 콘텐츠에 대한 저작권은 회사 또는 정당한 권리자에게 있습니다. 고객 후기 등 외부 글은 원 작성자에게 저작권이 있으며, 홈페이지에는 일부를 인용하고 원문 링크를 제공합니다.</p>,
  },
  {
    id: "a8",
    title: "제8조 (외부 링크)",
    body: <p>홈페이지에는 네이버, 카카오, 인스타그램 등 외부 사이트로 연결되는 링크가 있습니다. 외부 사이트의 내용과 개인정보 처리에 대해서는 해당 사이트의 정책이 적용됩니다.</p>,
  },
  {
    id: "a9",
    title: "제9조 (책임의 제한)",
    body: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>회사는 천재지변, 통신 장애 등 회사가 통제할 수 없는 사유로 홈페이지를 제공하지 못한 경우 책임을 지지 않습니다.</li>
        <li>회사는 이용자가 홈페이지 정보를 이용해 스스로 내린 판단에 대해 회사의 고의 또는 중대한 과실이 없는 한 책임을 지지 않습니다.</li>
      </ol>
    ),
  },
  {
    id: "a10",
    title: "제10조 (분쟁 해결과 관할)",
    body: <p>이 약관과 홈페이지 이용에 관한 분쟁은 대한민국 법을 따르며, 소송이 필요한 경우 「민사소송법」에 따른 관할 법원으로 합니다.</p>,
  },
  {
    id: "addendum",
    title: "부칙",
    body: <p>이 약관은 2026년 12월 17일부터 시행합니다.</p>,
  },
];

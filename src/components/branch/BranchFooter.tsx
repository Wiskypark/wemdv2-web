import Link from "next/link";
import type { Branch } from "@/config/branches";

type Props = { branch: Branch };

// 0-12-2: 지점 전용 푸터 — 본문은 이 지점 정보만, 본사 링크는 맨 아래 한 줄만.
export default function BranchFooter({ branch }: Props) {
  return (
    <footer className="bg-[#1A1A1A]">
      <div className="mx-auto max-w-6xl px-4 py-12 text-zinc-200">
        <div className="text-[18px] font-semibold tracking-tight">{branch.name}</div>
        <div className="mt-3 text-[13px] leading-relaxed text-zinc-300">
          {branch.address || "준비중"}
          <br />
          TEL: {branch.phone || "준비중"}
          {branch.hours ? (
            <>
              <br />
              {branch.hours}
            </>
          ) : null}
          {branch.parking ? (
            <>
              <br />
              {branch.parking}
            </>
          ) : null}
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-6 text-[12px] text-zinc-400">
            {/* 0-10(개인정보처리방침·이용약관 페이지)이 main에 없는 동안은 본사 푸터와 동일하게 "#" */}
            <Link href="#" className="font-semibold transition hover:text-white">
              개인정보처리방침
            </Link>
            <Link href="#" className="transition hover:text-white">
              이용약관
            </Link>
          </div>
          <Link href="/" className="text-[12px] text-zinc-500 underline-offset-2 hover:text-zinc-300 hover:underline">
            WeMD 위엠디에스테틱 본사 바로가기
          </Link>
        </div>
      </div>
    </footer>
  );
}

import { HelpCircle, MessageCircle, CalendarCheck } from "lucide-react";
import { BOOKING_URL, CONSULT_CHAT_URL } from "@/config/nav";
import { cn } from "@/lib/cn";

// 0-6-1: 모든 페이지(홈/프로그램/지점/FAQ)에서 같은 위치에 뜨는 FAQ/상담/예약 버튼 3개.
// 데스크탑은 화면 오른쪽 가운데, 모바일은 오른쪽 아래에 작게(기존 "맨 위로" 버튼과 안 겹치게
// bottom-24로 올려서 둠 — 맨 위로 버튼은 각 페이지에 그대로 남아있음).
const ITEMS = [
  { key: "faq", label: "FAQ", href: "/faq", Icon: HelpCircle, external: false },
  { key: "consult", label: "상담하기", href: CONSULT_CHAT_URL, Icon: MessageCircle, external: true },
  { key: "booking", label: "예약하기", href: BOOKING_URL, Icon: CalendarCheck, external: true },
] as const;

export default function FloatingActionButtons() {
  return (
    <div
      className="
        fixed z-[3000] flex flex-col gap-2
        right-4 bottom-24
        md:right-6 md:top-1/2 md:bottom-auto md:-translate-y-1/2 md:gap-3
      "
    >
      {ITEMS.map(({ key, label, href, Icon, external }) => {
        const isBooking = key === "booking";

        return (
          <a
            key={key}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            aria-label={label}
            className={cn(
              "group flex h-10 items-center overflow-hidden rounded-full px-[11px]",
              "shadow-[0_10px_30px_rgba(0,0,0,0.18)] transition-[padding-right] duration-200",
              "md:h-12 md:hover:pr-4",
              isBooking
                ? "bg-[#B71919] text-white"
                : "bg-white text-zinc-800 ring-1 ring-black/10"
            )}
          >
            <Icon size={18} className="shrink-0" />
            <span
              className="
                ml-0 max-w-0 overflow-hidden whitespace-nowrap text-[13px] font-semibold
                opacity-0 transition-all duration-200
                md:group-hover:ml-2 md:group-hover:max-w-[88px] md:group-hover:opacity-100
              "
            >
              {label}
            </span>
          </a>
        );
      })}
    </div>
  );
}

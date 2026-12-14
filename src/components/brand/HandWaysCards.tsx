import { useMessages } from "next-intl";

// 0-13-2, 0-15-6: "위엠디 관리 방식" 카드 3장.
export default function HandWaysCards() {
  const messages = useMessages() as unknown as {
    HandWays: { title: string; body: string }[];
  };
  const ways = messages.HandWays;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {ways.map((w) => (
        <div key={w.title} className="rounded-3xl bg-zinc-50 p-6 ring-1 ring-black/5">
          <div className="text-[15px] font-semibold text-zinc-900">{w.title}</div>
          <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">{w.body}</p>
        </div>
      ))}
    </div>
  );
}

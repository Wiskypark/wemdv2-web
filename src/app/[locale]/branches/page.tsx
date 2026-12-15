import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { BRANCHES } from "@/config/branches";
import { branchesGridClassName, countOpenBranches } from "@/lib/branchesGrid";

export const metadata = {
  title: "지점 안내 | 위엠디 에스테틱",
  description: "위엠디 에스테틱 지점 위치와 전화번호를 안내합니다.",
  alternates: { canonical: "/branches" },
};

export default async function BranchesPage() {
  const t = await getTranslations("Branches");

  return (
    <main className="bg-white">
      <section className="mx-auto max-w-6xl px-4 py-28">
        {/* 타이틀 */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h1 className="text-[40px] font-semibold tracking-tight text-zinc-900 md:text-[52px]">
            {t("title")}
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-zinc-600 md:text-[16px]">
            {t("listDesc")}
          </p>
        </div>

        {/* 카드 리스트 */}
        <div className={branchesGridClassName(countOpenBranches(BRANCHES), "page")}>
          {BRANCHES.map((b) => (
            <Link
              key={b.slug}
              href={`/branches/${b.slug}?from=hq`}
              className="
                group overflow-hidden rounded-3xl bg-white
                shadow-[0_18px_70px_rgba(15,23,42,0.10)]
                transition-transform duration-200 hover:-translate-y-[2px]
              "
            >
              <div className="aspect-[16/9] bg-zinc-100">
                {b.photos?.[0] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={b.photos[0]} alt={b.name} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[12px] text-zinc-400">
                    {t("photoPreparing")}
                  </div>
                )}
              </div>

              <div className="p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-[18px] font-semibold tracking-tight text-zinc-900">
                    {b.name}
                  </div>
                  <div className="mt-2 text-[13px] leading-relaxed text-zinc-600">
                    {b.short}
                  </div>
                </div>

                <span
                  className="
                    shrink-0 rounded-full border border-zinc-200 px-3 py-1
                    text-[12px] font-medium text-zinc-700
                    transition group-hover:border-zinc-300
                  "
                >
                  {t("viewBranch")} →
                </span>
              </div>

              <div className="mt-6 text-[13px] leading-relaxed text-zinc-600">
                <div className="text-zinc-500">{t("addressLabel")}</div>
                <div className="mt-1 text-zinc-800">{b.address}</div>
              </div>

              {(b.phone || b.hours) && (
                <div className="mt-5 grid gap-2 text-[13px] text-zinc-600">
                  {b.phone && (
                    <div>
                      <span className="text-zinc-500">{t("phoneLabel")}</span>{" "}
                      <span className="text-zinc-800">{b.phone}</span>
                    </div>
                  )}
                  {b.hours && (
                    <div>
                      <span className="text-zinc-500">{t("hoursLabel")}</span>{" "}
                      <span className="text-zinc-800">{b.hours}</span>
                    </div>
                  )}
                </div>
              )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
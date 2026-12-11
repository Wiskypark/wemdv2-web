"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  NAV_ITEMS,
  type NavItem,
  type NavMega,
} from "@/config/nav";
import { cn } from "@/lib/cn";
import MembershipModal from "@/components/membership/MembershipModal";
import CtaButton from "@/components/booking/CtaButton";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

type CategoryKey = "face" | "body" | "custom" | "skin";

function buildRoutes(tp: (slug: string) => string) {
  return {
    face: {
      default: "/face?p=face-slimming",
      items: [
        { label: tp("face-slimming"), href: "/face?p=face-slimming" },
        { label: tp("facial-lifting"), href: "/face?p=facial-lifting" },
        { label: tp("face-vline"), href: "/face?p=face-vline" },
        { label: tp("face-balance"), href: "/face?p=face-balance" },
        { label: tp("wedding"), href: "/face?p=wedding" },
      ],
    },
    body: {
      default: "/body?p=body-upper",
      items: [
        { label: tp("body-upper"), href: "/body?p=body-upper" },
        { label: tp("body-lower"), href: "/body?p=body-lower" },
        { label: tp("body-sline"), href: "/body?p=body-sline" },
        { label: tp("round-shoulder"), href: "/body?p=round-shoulder" },
      ],
    },
    custom: {
      default: "/custom?p=apple-hip",
      items: [
        { label: tp("apple-hip"), href: "/custom?p=apple-hip" },
        { label: tp("runner-recovery"), href: "/custom?p=runner-recovery" },
        { label: tp("golf"), href: "/custom?p=golf" },
      ],
    },
    skin: {
      default: "/skin?p=moisture",
      items: [
        { label: tp("moisture"), href: "/skin?p=moisture" },
        { label: tp("trouble"), href: "/skin?p=trouble" },
        { label: tp("glow"), href: "/skin?p=glow" },
        { label: tp("ampoule"), href: "/skin?p=ampoule" },
      ],
    },
  };
}

function isMega(item: NavItem): item is NavMega {
  return item.type === "mega";
}

function getItem(label: string) {
  return NAV_ITEMS.find((item) => item.label === label);
}

const CATEGORY_BY_KOREAN_LABEL: Record<string, CategoryKey> = {
  "얼굴 관리": "face",
  "바디 관리": "body",
  "맞춤 케어": "custom",
  "집중 관리": "custom",
  "스킨 솔루션 관리": "skin",
};

export default function Header() {
  const router = useRouter();
  const t = useTranslations("Common");
  const tc = useTranslations("Categories");
  const th = useTranslations("Header");
  const tProgram = useTranslations("Programs");

  const ROUTES = useMemo(
    () => buildRoutes((slug) => tProgram(slug)),
    [tProgram]
  );

  function displayLabel(label: string) {
    const key = CATEGORY_BY_KOREAN_LABEL[label];
    return key ? tc(`${key}.shortLabel`) : label;
  }

  const [activeMega, setActiveMega] = useState<string | null>(null);
  const [membershipOpen, setMembershipOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const megaPanelRef = useRef<HTMLDivElement | null>(null);

  const face = getItem("얼굴 관리");
  const body = getItem("바디 관리");
  const custom =
    getItem("집중 관리") ??
    getItem("맞춤 케어");
    const skin = getItem("스킨 솔루션 관리");

  const activeItem = useMemo(() => {
    if (!activeMega) return null;

    const found = NAV_ITEMS.find(
      (item) => isMega(item) && item.label === activeMega
    );

    return found && isMega(found) ? found : null;
  }, [activeMega]);

  useEffect(() => {
    function onClickOutside(event: MouseEvent) {
      if (!activeMega) return;

      if (!headerRef.current?.contains(event.target as Node)) {
        setActiveMega(null);
      }
    }

    window.addEventListener("mousedown", onClickOutside);

    return () => {
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [activeMega]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveMega(null);
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // 메가메뉴가 열려 있는 높이만큼 본문을 아래로 밀어낸다(0-3-6).
  // 헤더는 fixed라 자기 높이가 늘어나도 아래 콘텐츠를 자동으로 밀어내지 않으므로,
  // 실제 패널 높이를 측정해 CSS 변수(--mega-extra)로 전달하고
  // ProgramHero/ProgramTabs 쪽에서 그 변수만큼 상단 여백을 더 준다.
  useEffect(() => {
    if (!activeMega) {
      document.documentElement.style.setProperty("--mega-extra", "0px");
      return;
    }

    const el = megaPanelRef.current;
    if (!el) return;

    const apply = () => {
      document.documentElement.style.setProperty(
        "--mega-extra",
        `${el.offsetHeight}px`
      );
    };

    apply();

    const ro = new ResizeObserver(apply);
    ro.observe(el);

    return () => ro.disconnect();
  }, [activeMega]);

  const headerIsWhite = true;

  const topText = headerIsWhite
    ? "text-zinc-900"
    : "text-white";

  const topTextHover = headerIsWhite
    ? "hover:text-zinc-950"
    : "hover:text-white";

  const dividerColor = headerIsWhite
    ? "bg-zinc-300"
    : "bg-white/40";

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          "fixed left-0 top-0 z-50 w-full transition-colors duration-300",
          headerIsWhite ? "bg-white" : "bg-transparent",
          headerIsWhite
            ? "border-b border-zinc-200"
            : "border-b border-transparent"
        )}
        onMouseLeave={() => setActiveMega(null)}
      >
        <div className="mx-auto max-w-6xl px-4">
          <div className="hidden h-[78px] items-center justify-between md:flex">
            <div className="flex min-w-0 items-center">
              <Link
                href="/"
                className="flex shrink-0 items-center"
                aria-label={th("homeAriaLabel")}
              >
                <Image
                  src="/logo-main.png"
                  alt="WeMD"
                  width={74}
                  height={74}
                  priority
                />
              </Link>

              <a
                href="/#brand"
                className={cn(
                  "ml-12 shrink-0 whitespace-nowrap text-[15px] font-semibold transition-colors lg:ml-16 lg:text-[16px]",
                  topText,
                  topTextHover
                )}
              >
                {th("brandLink")}
              </a>

              <Divider
                className="mx-5 shrink-0 lg:mx-6"
                colorClass={dividerColor}
              />

              <nav className="hidden min-w-0 items-center gap-5 md:flex lg:gap-7">
                <MegaTopButton
                  item={face}
                  displayLabel={displayLabel}
                  open={activeMega === face?.label}
                  headerIsWhite={headerIsWhite}
                  onOpen={setActiveMega}
                  onClickDefault={() =>
                    router.push(ROUTES.face.default)
                  }
                />

                <MegaTopButton
                  item={body}
                  displayLabel={displayLabel}
                  open={activeMega === body?.label}
                  headerIsWhite={headerIsWhite}
                  onOpen={setActiveMega}
                  onClickDefault={() =>
                    router.push(ROUTES.body.default)
                  }
                />

                <MegaTopButton
                  item={custom}
                  displayLabel={displayLabel}
                  open={activeMega === custom?.label}
                  headerIsWhite={headerIsWhite}
                  onOpen={setActiveMega}
                  onClickDefault={() =>
                    router.push(ROUTES.custom.default)
                  }
                />

                <MegaTopButton
                  item={skin}
                  displayLabel={displayLabel}
                  open={activeMega === skin?.label}
                  headerIsWhite={headerIsWhite}
                  onOpen={setActiveMega}
                  onClickDefault={() =>
                    router.push(ROUTES.skin.default)
                  }
                />
              </nav>

              <Divider
                className="ml-5 hidden shrink-0 md:inline-block lg:ml-6"
                colorClass={dividerColor}
              />

              <CtaButton
                action="book"
                className="ml-5 hidden h-10 shrink-0 items-center whitespace-nowrap rounded-full bg-[#B71919] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#9c1515] md:inline-flex lg:ml-6 lg:text-[15px]"
              >
                {t("bookNow")}
              </CtaButton>
            </div>

            <div className="ml-6 flex shrink-0 items-center gap-5 lg:gap-7">
              <button
                type="button"
                onClick={() => setMembershipOpen(true)}
                className={cn(
                  "whitespace-nowrap text-[14px] font-semibold transition-colors",
                  topText,
                  topTextHover
                )}
              >
                {t("membership")}
              </button>

              <a
                href="/#branches"
                className={cn(
                  "whitespace-nowrap text-[14px] font-semibold transition-colors",
                  topText,
                  topTextHover
                )}
              >
                {t("branchInfo")}
              </a>

              <a
                href="/franchise"
                className={cn(
                  "whitespace-nowrap text-[14px] font-semibold transition-colors",
                  topText,
                  topTextHover
                )}
              >
                {t("franchiseInquiry")}
              </a>

              <LanguageSwitcher className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-[13px] font-semibold text-zinc-700 outline-none" />
            </div>
          </div>
        </div>

        <MegaMenuTossLike
          item={activeItem}
          panelRef={megaPanelRef}
          routes={ROUTES}
          displayLabel={displayLabel}
          t={t}
          tc={tc}
          th={th}
        />
      </header>

      <MembershipModal
        open={membershipOpen}
        onClose={() => setMembershipOpen(false)}
      />
    </>
  );
}

function Divider({
  className,
  colorClass,
}: {
  className?: string;
  colorClass?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block h-5 w-px",
        colorClass,
        className
      )}
      aria-hidden
    />
  );
}

function MegaTopButton({
  item,
  displayLabel,
  open,
  headerIsWhite,
  onOpen,
  onClickDefault,
}: {
  item?: NavItem;
  displayLabel: (label: string) => string;
  open: boolean;
  headerIsWhite: boolean;
  onOpen: (value: string | null) => void;
  onClickDefault: () => void;
}) {
  if (!item || !isMega(item)) return null;

  const base =
    "h-[68px] whitespace-nowrap text-[15px] font-semibold transition-colors lg:text-[17px]";

  const color = headerIsWhite
    ? open
      ? "text-[#B90E0A]"
      : "text-zinc-900 hover:text-[#B90E0A]"
    : open
      ? "text-white"
      : "text-white/90 hover:text-white";

  return (
    <button
      type="button"
      className={cn(base, color)}
      onMouseEnter={() => onOpen(item.label)}
      onFocus={() => onOpen(item.label)}
      onClick={onClickDefault}
    >
      {displayLabel(item.label)}
    </button>
  );
}

type Routes = ReturnType<typeof buildRoutes>;

function MegaMenuTossLike({
  item,
  panelRef,
  routes,
  displayLabel,
  t,
  tc,
  th,
}: {
  item: NavMega | null;
  panelRef: MutableRefObject<HTMLDivElement | null>;
  routes: Routes;
  displayLabel: (label: string) => string;
  t: (key: string) => string;
  tc: (key: string) => string;
  th: (key: string) => string;
}) {
  if (!item) return null;

  const meta = getMegaMeta(item.label, routes, displayLabel, tc);
  const normalized = normalizeMegaItem(item, routes);

  return (
    <div
      ref={panelRef}
      className="relative z-50 border-t border-zinc-200 bg-white shadow-[0_18px_40px_-28px_rgba(0,0,0,0.35)]"
    >
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-3">
            <div className="text-[28px] font-semibold tracking-tight text-zinc-900">
              {meta.title}
            </div>

            <p className="mt-3 text-[14px] leading-relaxed text-zinc-600">
              {meta.desc}
            </p>

            <div className="mt-6">
              <Link
                href={meta.allHref}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-zinc-800 hover:text-[#B90E0A]"
              >
                {t("viewAll")}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div
              className={cn(
                "grid gap-x-10 gap-y-10",
                normalized.sections.length <= 3
                  ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                  : normalized.sections.length === 4
                    ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
                    : "grid-cols-1 sm:grid-cols-2 md:grid-cols-5"
              )}
            >
              {normalized.sections.map((section) => (
                <div
                  key={`${item.label}-${section.title}`}
                  className="min-w-0"
                >
                  <div className="text-[12px] font-semibold tracking-[0.22em] text-zinc-400">
                    {section.title || "MENU"}
                  </div>

                  <div className="mt-4 flex flex-col gap-3">
                    {section.links.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group inline-flex min-w-0 items-center justify-between text-[15px] font-semibold text-zinc-900 hover:text-[#B90E0A]"
                      >
                        <span className="truncate">
                          {link.label}
                        </span>

                        <span
                          className="ml-3 shrink-0 text-zinc-300 transition group-hover:translate-x-[2px] group-hover:text-[#B90E0A]/50"
                          aria-hidden
                        >
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 h-px w-full bg-zinc-200" />

            <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="text-[13px] text-zinc-600">
                {th("programDetailNote")}
              </div>

              <div className="flex items-center gap-3">
                <CtaButton
                  action="consult"
                  className="inline-flex h-[44px] items-center justify-center gap-1.5 rounded-full border border-zinc-300 px-5 text-[14px] font-semibold text-zinc-800 hover:border-zinc-400"
                >
                  <MessageCircle size={16} />
                  {t("consultChat")}
                </CtaButton>

                <CtaButton
                  action="book"
                  className="inline-flex h-[44px] items-center justify-center rounded-full bg-[#B90E0A] px-6 text-[14px] font-semibold text-white hover:bg-[#a40c09]"
                >
                  {t("bookNow")}
                </CtaButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getMegaMeta(
  label: string,
  routes: Routes,
  displayLabel: (label: string) => string,
  tc: (key: string) => string
): {
  title: string;
  desc: string;
  allHref: string;
} {
  if (label === "얼굴 관리") {
    return {
      title: tc("face.shortLabel"),
      desc: tc("face.desc"),
      allHref: routes.face.default,
    };
  }

  if (label === "스킨 솔루션 관리") {
    return {
      title: tc("skin.label"),
      desc: tc("skin.desc"),
      allHref: routes.skin.default,
    };
  }

  if (label === "바디 관리") {
    return {
      title: tc("body.shortLabel"),
      desc: tc("body.desc"),
      allHref: routes.body.default,
    };
  }

  if (
    label === "맞춤 케어" ||
    label === "집중 관리"
  ) {
    return {
      title: tc("custom.shortLabel"),
      desc: tc("custom.desc"),
      allHref: routes.custom.default,
    };
  }

  return {
    title: displayLabel(label),
    desc: "",
    allHref: "/",
  };
}

function normalizeMegaItem(item: NavMega, routes: Routes): NavMega {
  if (item.label === "얼굴 관리") {
    return {
      ...item,
      sections: [
        {
          title:
            item.sections?.[0]?.title ||
            "FACE",
          links: routes.face.items,
        },
      ],
    };
  }

  if (item.label === "스킨 솔루션 관리") {
    return {
      ...item,
      sections: [
        {
          title:
            item.sections?.[0]?.title ||
            "SKIN CARE SOLUTION",
          links: routes.skin.items,
        },
      ],
    };
  }

  if (item.label === "바디 관리") {
    return {
      ...item,
      sections: [
        {
          title:
            item.sections?.[0]?.title ||
            "BODY",
          links: routes.body.items,
        },
      ],
    };
  }

  if (
    item.label === "맞춤 케어" ||
    item.label === "집중 관리"
  ) {
    return {
      ...item,
      sections: [
        {
          title:
            item.sections?.[0]?.title ||
            "FOCUSED CARE",
          links: routes.custom.items,
        },
      ],
    };
  }

  return item;
}
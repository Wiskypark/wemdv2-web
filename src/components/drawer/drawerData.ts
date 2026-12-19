export type DrawerSection =
  | "face"
  | "body"
  | "custom"
  | "skin"
  | null;

export function getDrawerRoutes(tp: (slug: string) => string) {
  return {
    face: {
      items: [
        { title: tp("face-slimming"), href: "/face?p=face-slimming" },
        { title: tp("facial-lifting"), href: "/face?p=facial-lifting" },
        { title: tp("face-vline"), href: "/face?p=face-vline" },
        { title: tp("face-balance"), href: "/face?p=face-balance" },
        { title: tp("wedding"), href: "/face?p=wedding" },
      ],
    },

    body: {
      items: [
        { title: tp("body-upper"), href: "/body?p=body-upper" },
        { title: tp("body-lower"), href: "/body?p=body-lower" },
        { title: tp("body-sline"), href: "/body?p=body-sline" },
        { title: tp("round-shoulder"), href: "/body?p=round-shoulder" },
      ],
    },

    custom: {
      items: [
        { title: tp("apple-hip"), href: "/custom?p=apple-hip" },
        { title: tp("runner-recovery"), href: "/custom?p=runner-recovery" },
        { title: tp("golf"), href: "/custom?p=golf" },
      ],
    },

    skin: {
      items: [
        { title: tp("moisture"), href: "/skin?p=moisture" },
        { title: tp("trouble"), href: "/skin?p=trouble" },
        { title: tp("glow"), href: "/skin?p=glow" },
        { title: tp("ampoule"), href: "/skin?p=ampoule" },
      ],
    },
  } as const;
}

/**
 * INFO 링크도 여기서 한 번에 관리
 */
export function getDrawerInfoLinks(t: (key: string) => string, tc: (key: string) => string) {
  return {
    reviews: { label: t("reviews"), href: "/#reviews" },
    brand: { label: t("brandStory"), href: "/#brand" },
    branches: { label: t("branchInfo"), href: "/branches/dunchon?from=hq" },
    franchise: { label: t("franchiseInquiry"), href: "/franchise" },
    careers: { label: t("careersLink"), href: "/careers" },
  } as const;
}

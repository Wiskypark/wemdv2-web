// 0-28: 지점 수(공개 지점만)에 따라 카드 묶음을 가운데(1~2개)로 모으거나
// 왼쪽부터 채우는 기존 반응형 그리드(3개 이상)로 전환. 카드 폭은 항상 3열 기준(≈360px)으로
// 유지하고, 지점이 적다고 카드를 넓히지 않는다. 홈 `BranchesSection`과 `/branches` 목록이 같이 쓴다.
export type BranchesGridKind = "section" | "page";

export function countOpenBranches(branches: { status: "open" | "coming" }[]): number {
  return branches.filter((b) => b.status === "open").length;
}

export function branchesGridClassName(count: number, kind: BranchesGridKind): string {
  if (kind === "section") {
    if (count >= 3) return "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";
    if (count === 2) return "grid gap-6 justify-center sm:grid-cols-[360px_360px]";
    return "grid gap-6 justify-center sm:grid-cols-[360px]";
  }

  if (count >= 3) return "grid gap-5 md:grid-cols-2 lg:grid-cols-3";
  if (count === 2) return "grid gap-5 justify-center md:grid-cols-[360px_360px]";
  return "grid gap-5 justify-center md:grid-cols-[360px]";
}

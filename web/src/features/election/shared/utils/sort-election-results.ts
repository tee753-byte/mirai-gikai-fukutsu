import type { Candidate2026 } from "../candidates-2026";

/** 得票数の多い順。同票の場合は届出順にする。元の一覧は並べ替えない。 */
export function sortElectionResults(
  candidates: Candidate2026[]
): Candidate2026[] {
  return [...candidates].sort((a, b) => b.votes - a.votes || a.order - b.order);
}

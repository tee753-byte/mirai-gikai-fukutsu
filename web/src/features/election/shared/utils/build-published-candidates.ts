import type {
  Candidate2026,
  ProspectiveCandidate2026,
} from "../candidates-2026";

export type PublishedCandidateEntry = Pick<
  Candidate2026,
  | "id"
  | "order"
  | "name"
  | "party"
  | "status"
  | "electionDotComUrl"
  | "votes"
  | "result"
> & { reuseExisting?: true };

/** 確定一覧の氏名・党派・届出順と、既存の確認済みリンクを組み合わせる。 */
export function buildPublishedCandidates(
  prospective: ProspectiveCandidate2026[],
  entries: PublishedCandidateEntry[]
): Candidate2026[] {
  const existingById = new Map(
    prospective.map((candidate) => [candidate.id, candidate])
  );

  return entries.map(({ reuseExisting, ...entry }) => {
    const existing = reuseExisting ? existingById.get(entry.id) : undefined;
    if (reuseExisting && !existing) {
      throw new Error(`既存の候補者データが見つかりません: ${entry.id}`);
    }
    return { ...existing, ...entry };
  });
}

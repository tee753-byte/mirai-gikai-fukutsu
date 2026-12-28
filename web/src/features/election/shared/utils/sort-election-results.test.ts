import { describe, expect, it } from "vitest";
import { CANDIDATES_2026_PUBLICATION } from "../candidates-2026";
import { sortElectionResults } from "./sort-election-results";

describe("sortElectionResults", () => {
  it("22人を得票順に並べ、届出順の元データを変更しない", () => {
    if (CANDIDATES_2026_PUBLICATION.publicationStatus !== "published") {
      throw new Error("候補者一覧が未公開です");
    }
    const candidates = CANDIDATES_2026_PUBLICATION.candidates;
    expect(candidates.map((candidate) => candidate.votes)).toEqual([
      886, 1097, 1065, 819, 1100, 677, 1111, 629, 603, 577, 909, 1113, 841,
      1334, 623, 1144, 890, 821, 1738, 864, 584, 855,
    ]);
    const sorted = sortElectionResults(candidates);
    expect(sorted).toHaveLength(22);
    expect(sorted[0]).toMatchObject({ name: "戸田 進一", votes: 1738 });
    expect(sorted[17]).toMatchObject({
      name: "なごや 孝樹",
      votes: 629,
      result: "当選",
    });
    expect(sorted[18]).toMatchObject({
      name: "くらもと 敏徳",
      votes: 623,
      result: "落選",
    });
    expect(sorted[21]).toMatchObject({ name: "はまち かつ治", votes: 577 });
    expect(
      sorted.filter((candidate) => candidate.result === "当選")
    ).toHaveLength(18);
    expect(candidates[0].name).toBe("平川 たかこ");
    expect(
      candidates.reduce((sum, candidate) => sum + candidate.votes, 0)
    ).toBe(20280);
  });
});

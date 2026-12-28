import { describe, expect, it } from "vitest";
import {
  CANDIDATES_2026_PUBLICATION,
  PROSPECTIVE_CANDIDATES_2026,
} from "../candidates-2026";
import { buildPublishedCandidates } from "./build-published-candidates";

describe("2026年福津市議選の確定候補者一覧", () => {
  it("選管の届出番号順に22人を掲載する", () => {
    expect(CANDIDATES_2026_PUBLICATION.publicationStatus).toBe("published");
    expect(CANDIDATES_2026_PUBLICATION.candidates).toHaveLength(22);
    expect(CANDIDATES_2026_PUBLICATION.candidates.map((c) => c.order)).toEqual(
      Array.from({ length: 22 }, (_, index) => index + 1)
    );
    expect(CANDIDATES_2026_PUBLICATION.candidates.map((c) => c.name)).toEqual([
      "平川 たかこ",
      "高山 けんじ",
      "佐伯 美保",
      "大山 たかゆき",
      "はまだ 孟士",
      "中野 かずみ",
      "いでぐち 忠信",
      "なごや 孝樹",
      "のぐち 健太郎",
      "はまち かつ治",
      "岩下 ゆたか",
      "はた ひろし",
      "石田 まなみ",
      "一木 のりこ",
      "くらもと 敏徳",
      "岩脇 ゆき",
      "林 チヨ",
      "西野 りょう",
      "戸田 進一",
      "中村 きよたか",
      "豊田 ゆうじ",
      "山本 ゆうへい",
    ]);
  });

  it("既存19人のリンクを保持し、追加3人の本人ページと確認済み区分を表示する", () => {
    const existingById = new Map(
      PROSPECTIVE_CANDIDATES_2026.map((candidate) => [candidate.id, candidate])
    );
    const newStatuses = new Map([
      ["takayama-kenji", "前職"],
      ["kuramoto-toshinori", "前職"],
      ["hayashi-chiyo", "新人"],
    ]);
    const newProfileUrls = new Map([
      ["takayama-kenji", "https://go2senkyo.com/seijika/168505"],
      ["kuramoto-toshinori", "https://go2senkyo.com/seijika/186078"],
      ["hayashi-chiyo", "https://go2senkyo.com/seijika/201853"],
    ]);

    for (const candidate of CANDIDATES_2026_PUBLICATION.candidates) {
      const existing = existingById.get(candidate.id);
      if (existing) {
        expect(candidate.electionDotComUrl).toBe(existing.electionDotComUrl);
        expect(candidate.officialUrl).toBe(existing.officialUrl);
        expect(candidate.socialLinks).toEqual(existing.socialLinks);
        expect(candidate.otherLinks).toEqual(existing.otherLinks);
        expect(candidate.status).toBe(existing.status);
      } else {
        expect(candidate.status).toBe(newStatuses.get(candidate.id));
        expect(candidate.electionDotComUrl).toBe(
          newProfileUrls.get(candidate.id)
        );
        expect(candidate.officialUrl).toBeUndefined();
        expect(candidate.socialLinks).toBeUndefined();
        expect(candidate.otherLinks).toBeUndefined();
      }
    }
    expect(
      [...newStatuses.keys()].every((id) =>
        CANDIDATES_2026_PUBLICATION.candidates.some((c) => c.id === id)
      )
    ).toBe(true);
  });

  it("存在しない既存IDなら公開用データを作らない", () => {
    expect(() =>
      buildPublishedCandidates(
        [],
        [
          {
            id: "missing",
            order: 1,
            name: "未登録",
            party: "無所属",
            votes: 0,
            result: "落選",
            reuseExisting: true,
          },
        ]
      )
    ).toThrow("既存の候補者データが見つかりません");
  });
});

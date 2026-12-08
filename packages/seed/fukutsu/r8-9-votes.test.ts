import { describe, expect, it } from "vitest";
import votes from "./data/r8-9-votes.json" with { type: "json" };

describe("議会だより87号の賛否データ", () => {
  it("公開表の17案件・議員17人を保持し、人事議案を含めない", () => {
    expect(votes).toHaveLength(17);
    expect(new Set(votes.map((row) => row.title)).size).toBe(17);
    for (const row of votes) {
      expect(Object.keys(row.votes)).toHaveLength(17);
      expect(row.title).not.toContain("農業委員会委員の任命");
      expect(row.votes["髙山賢二"]).toBeNull();
    }
  });

  it("意見が分かれた決算・条例の賛否を保持する", () => {
    const generalAccount = votes.find(
      (row) => row.title === "令和７年度一般会計決算の認定"
    );
    expect(generalAccount?.votes["岩下豊"]).toBe("反対");
    expect(generalAccount?.votes["戸田進一"]).toBe("反対");
    expect(generalAccount?.votes["佐伯美保"]).toBe("反対");

    const school = votes.find((row) => row.title === "市立学校設置条例を改正");
    expect(school?.votes["山本祐平"]).toBe("反対");
    expect(school?.votes["中村恵輔"]).toBe("賛成");
  });
});

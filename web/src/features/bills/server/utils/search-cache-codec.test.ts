import { describe, expect, it } from "vitest";
import { decodeSearchCache, encodeSearchCache } from "./search-cache-codec";

describe("search cache codec", () => {
  it("日本語を含む検索データを欠落なく復元する", () => {
    const original = [
      { id: "1", name: "福津市の補正予算", searchText: "福間南 体育館" },
      { id: "2", name: "議員提出議案", searchText: "" },
    ];
    expect(
      decodeSearchCache<typeof original>(encodeSearchCache(original))
    ).toEqual(original);
  });

  it("繰り返しが多い本文を小さく保存する", () => {
    const original = [{ searchText: "議会で審議しました。".repeat(1000) }];
    const encoded = encodeSearchCache(original);
    expect(encoded.length).toBeLessThan(JSON.stringify(original).length);
  });
});

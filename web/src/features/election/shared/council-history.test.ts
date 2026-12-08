import { describe, expect, it } from "vitest";
import {
  COUNCIL_2019_AGE_RATES,
  COUNCIL_2019_COUNTS,
  PAST_COUNCIL_TURNOUT,
} from "./council-history";
import { AGE_GROUPS } from "./turnout-data";

describe("2021年より前の市議選の投票率", () => {
  it("2019年の年代別は、サイトの年代区分と同じ数だけある", () => {
    expect(COUNCIL_2019_AGE_RATES).toHaveLength(AGE_GROUPS.length);
  });

  // 書き写しの誤りに気づけるよう、本文の人数と投票率が合うかを確かめる
  it("2019年の有権者数・投票者数から計算した投票率が、議会だよりの値と合う", () => {
    const rate =
      (COUNCIL_2019_COUNTS.voters / COUNCIL_2019_COUNTS.eligible) * 100;
    const listed = PAST_COUNCIL_TURNOUT.find((t) => t.yearMonth === "2019-01");
    expect(listed).toBeDefined();
    expect(Number(rate.toFixed(1))).toBe(listed?.rate);
  });

  it("古い順に並んでいる", () => {
    const months = PAST_COUNCIL_TURNOUT.map((t) => t.yearMonth);
    expect([...months].sort()).toEqual(months);
  });
});

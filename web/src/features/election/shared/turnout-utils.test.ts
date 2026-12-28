import { describe, expect, it } from "vitest";
import {
  AGE_GROUPS,
  ELECTION_SUMMARIES,
  TURNOUT_BY_AGE,
  TURNOUT_BY_PRECINCT,
} from "./turnout-data";
import { contrastRatio, heatCellColors, turnoutRate } from "./turnout-utils";

describe("turnoutRate", () => {
  it("投票者数÷当日有権者数を%で返す", () => {
    expect(turnoutRate({ el: 200, v: 50 })).toBe(25);
  });

  it("有権者数が0なら null", () => {
    expect(turnoutRate({ el: 0, v: 0 })).toBeNull();
  });
});

describe("heatCellColors", () => {
  it("どの濃さでも文字と背景のコントラストが4.5:1以上ある", () => {
    for (let i = 0; i <= 20; i++) {
      const { background, color } = heatCellColors(i, 0, 20);
      expect(contrastRatio(background, color)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("最小値と最大値が同じでも落ちない", () => {
    expect(heatCellColors(5, 5, 5).background).toMatch(/^#[0-9a-f]{6}$/);
  });
});

describe("投票率データ", () => {
  it("年代別の行数は年代の数と同じ", () => {
    for (const rows of Object.values(TURNOUT_BY_AGE)) {
      expect(rows).toHaveLength(AGE_GROUPS.length);
    }
  });

  it("投票区は13区そろっている", () => {
    for (const rows of Object.values(TURNOUT_BY_PRECINCT)) {
      expect(rows).toHaveLength(13);
    }
  });

  it("年代別・投票区別のある選挙は、すべて一覧にもある", () => {
    const ids = new Set(ELECTION_SUMMARIES.map((s) => s.id));
    for (const id of [
      ...Object.keys(TURNOUT_BY_AGE),
      ...Object.keys(TURNOUT_BY_PRECINCT),
    ]) {
      expect(ids.has(id)).toBe(true);
    }
  });

  // 年代別資料がある地方選挙では、全投票者を含むため合計が公表値と一致する
  it("年代別資料がある地方選挙では、合計が市の公表値と一致する", () => {
    const local = ELECTION_SUMMARIES.filter(
      (s) =>
        (s.type === "local_mayor" || s.type === "local_council") &&
        TURNOUT_BY_AGE[s.id]
    );
    expect(local.length).toBeGreaterThan(0);
    for (const s of local) {
      const rows = TURNOUT_BY_AGE[s.id];
      expect(rows.reduce((n, r) => n + r.el, 0)).toBe(s.eligible);
      expect(rows.reduce((n, r) => n + r.v, 0)).toBe(s.voters);
    }
  });

  it("投票区別の合計も、地方選挙では市の公表値と一致する", () => {
    const local = ELECTION_SUMMARIES.filter(
      (s) =>
        (s.type === "local_mayor" || s.type === "local_council") &&
        TURNOUT_BY_PRECINCT[s.id]
    );
    for (const s of local) {
      const rows = TURNOUT_BY_PRECINCT[s.id];
      expect(rows.reduce((n, r) => n + r.el, 0)).toBe(s.eligible);
      expect(rows.reduce((n, r) => n + r.v, 0)).toBe(s.voters);
    }
  });
});

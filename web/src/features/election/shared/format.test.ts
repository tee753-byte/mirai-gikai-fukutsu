import { describe, expect, it } from "vitest";
import { formatDateWithWeekday, shortElectionLabel } from "./format";
import { ELECTION_SUMMARIES } from "./turnout-data";

describe("formatDateWithWeekday", () => {
  it("曜日が前日にずれない", () => {
    expect(formatDateWithWeekday("2026-12-20")).toBe("12月20日（日）");
    expect(formatDateWithWeekday("2026-12-27")).toBe("12月27日（日）");
    expect(formatDateWithWeekday("2026-12-26")).toBe("12月26日（土）");
  });
  it("月日の先頭の0を付けない", () => {
    expect(formatDateWithWeekday("2027-01-05")).toBe("1月5日（火）");
  });
});

describe("shortElectionLabel", () => {
  it("年.月 と、選挙の種類の短い名前を返す", () => {
    expect(
      shortElectionLabel(ELECTION_SUMMARIES, "E2022-12-25_council")
    ).toEqual({ label: "2022.12", sub: "市議会" });
  });
  it("見つからないidはそのまま返す", () => {
    expect(shortElectionLabel(ELECTION_SUMMARIES, "x")).toEqual({
      label: "x",
      sub: "",
    });
  });
});

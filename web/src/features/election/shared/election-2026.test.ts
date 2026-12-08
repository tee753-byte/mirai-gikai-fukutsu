import { describe, expect, it } from "vitest";
import {
  daysBetween,
  getElectionPhase,
  isElectionStripVisible,
  shouldRaiseElectionBanner,
  todayInJapan,
} from "./election-2026";

describe("isElectionStripVisible", () => {
  it("投票日までは出し、翌日から自動で消える", () => {
    expect(isElectionStripVisible("2026-11-16", true)).toBe(true);
    expect(isElectionStripVisible("2026-12-27", true)).toBe(true);
    expect(isElectionStripVisible("2026-12-28", true)).toBe(false);
  });
  it("設定で止めたら出さない", () => {
    expect(isElectionStripVisible("2026-11-16", false)).toBe(false);
  });
});

describe("shouldRaiseElectionBanner", () => {
  it("告示日から投票日までだけ上げる", () => {
    expect(shouldRaiseElectionBanner("2026-12-19")).toBe(false);
    expect(shouldRaiseElectionBanner("2026-12-20")).toBe(true);
    expect(shouldRaiseElectionBanner("2026-12-27")).toBe(true);
    expect(shouldRaiseElectionBanner("2026-12-28")).toBe(false);
  });
});

describe("todayInJapan", () => {
  it("UTCで前日の15時以降は、日本時間では翌日になる", () => {
    expect(todayInJapan(new Date("2026-12-19T15:00:00Z"))).toBe("2026-12-20");
    expect(todayInJapan(new Date("2026-12-19T14:59:59Z"))).toBe("2026-12-19");
  });
});

describe("daysBetween", () => {
  it("月をまたいでも日数を数えられる", () => {
    expect(daysBetween("2026-11-16", "2026-12-27")).toBe(41);
    expect(daysBetween("2026-12-27", "2026-12-27")).toBe(0);
  });
});

describe("getElectionPhase", () => {
  it("告示日の前日までは告示前", () => {
    expect(getElectionPhase("2026-12-19")).toBe("before_kokuji");
  });
  it("告示日から投票日の前日までは選挙期間中", () => {
    expect(getElectionPhase("2026-12-20")).toBe("campaign");
    expect(getElectionPhase("2026-12-26")).toBe("campaign");
  });
  it("投票日と、その後", () => {
    expect(getElectionPhase("2026-12-27")).toBe("voting_day");
    expect(getElectionPhase("2026-12-28")).toBe("after_voting");
  });
});

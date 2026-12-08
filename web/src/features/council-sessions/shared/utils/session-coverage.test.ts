import { describe, expect, it } from "vitest";
import { sessionCoverageLabel } from "./session-coverage";

describe("sessionCoverageLabel", () => {
  const summary = {
    billCount: 17,
    splitVoteCount: 8,
    generalQuestionsCount: 0,
  };

  it("議員別賛否だけを先に反映した会期を、会議録まで反映済みと表示しない", () => {
    expect(
      sessionCoverageLabel({
        ...summary,
        hasMinutes: false,
        hasMemberVotes: true,
      })
    ).toContain("会議録の内容は確認後に追加");
  });

  it("会議録と賛否の両方を反映した会期を表示する", () => {
    expect(
      sessionCoverageLabel({
        ...summary,
        hasMinutes: true,
        hasMemberVotes: true,
      })
    ).toBe("会議録と議員別の賛否まで反映済み");
  });
});

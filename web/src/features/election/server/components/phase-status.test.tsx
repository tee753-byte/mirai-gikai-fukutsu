// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PhaseStatus } from "./phase-status";

describe("PhaseStatus", () => {
  it("告示日には告示前の表示を残さない", () => {
    render(<PhaseStatus today="2026-12-20" />);

    expect(screen.getByText("選挙期間中")).toBeTruthy();
    expect(screen.queryByText("現在は告示前")).toBeNull();
    expect(screen.getByText(/投票日まで あと7日/)).toBeTruthy();
  });

  it("投票日には本日が投票日と表示する", () => {
    render(<PhaseStatus today="2026-12-27" />);

    expect(screen.getByText("本日が投票日")).toBeTruthy();
    expect(screen.queryByText("投票日まで あと0日")).toBeNull();
  });
});

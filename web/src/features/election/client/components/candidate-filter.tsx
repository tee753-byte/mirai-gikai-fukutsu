"use client";

import { Fragment, type ReactNode, useState } from "react";
import { Button } from "@/components/ui/button";
import type { CandidateStatus } from "../../shared/candidates-2026";

type CandidateEntry = {
  id: string;
  status?: CandidateStatus;
  card: ReactNode;
};

const STATUS_OPTIONS: CandidateStatus[] = ["前職", "新人", "元職"];
type FilterStatus = CandidateStatus | "unconfirmed" | "all";

export function CandidateFilter({ entries }: { entries: CandidateEntry[] }) {
  const [selected, setSelected] = useState<FilterStatus>("all");
  const availableStatuses = STATUS_OPTIONS.filter((status) =>
    entries.some((entry) => entry.status === status)
  );
  const hasUnconfirmed = entries.some((entry) => entry.status == null);
  const options: FilterStatus[] = [
    "all",
    ...availableStatuses,
    ...(hasUnconfirmed ? (["unconfirmed"] as const) : []),
  ];
  const visibleEntries =
    selected === "all"
      ? entries
      : entries.filter((entry) =>
          selected === "unconfirmed"
            ? entry.status == null
            : entry.status === selected
        );

  return (
    <div>
      <div
        role="group"
        aria-label="区分で絞り込む"
        className="mt-4 flex flex-wrap gap-2"
      >
        {options.map((status) => {
          const count =
            status === "all"
              ? entries.length
              : entries.filter((entry) =>
                  status === "unconfirmed"
                    ? entry.status == null
                    : entry.status === status
                ).length;
          return (
            <Button
              key={status}
              type="button"
              variant="outline"
              size="sm"
              aria-pressed={selected === status}
              onClick={() => setSelected(status)}
              className={`min-h-11 border px-3 shadow-none focus-visible:ring-primary-accent/40 ${selected === status ? "border-primary-accent bg-mirai-surface text-primary-accent hover:bg-mirai-surface-light" : "border-mirai-border bg-white text-mirai-text-secondary hover:bg-mirai-surface"}`}
            >
              {status === "all"
                ? "すべて"
                : status === "unconfirmed"
                  ? "区分未確認"
                  : status}{" "}
              {count}人
            </Button>
          );
        })}
      </div>
      <p role="status" className="sr-only">
        {selected === "all"
          ? "すべて"
          : selected === "unconfirmed"
            ? "区分未確認"
            : selected}
        の{visibleEntries.length}
        人を表示しています
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-2 md:gap-4">
        {visibleEntries.map((entry) => (
          <Fragment key={entry.id}>{entry.card}</Fragment>
        ))}
      </ul>
    </div>
  );
}

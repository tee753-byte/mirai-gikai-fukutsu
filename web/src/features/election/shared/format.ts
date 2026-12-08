import type { ElectionSummary } from "./turnout-data";

/**
 * "2026-12-27" → "12月27日（日）"。
 *
 * 日付だけをUTCの0時として作って曜日を取る（日本時間の0時で作ると、
 * getUTCDay が前日の曜日を返してしまう）
 */
export function formatDateWithWeekday(iso: string): string {
  const [y, m, day] = iso.split("-").map(Number);
  const w = ["日", "月", "火", "水", "木", "金", "土"][
    new Date(Date.UTC(y, m - 1, day)).getUTCDay()
  ];
  return `${m}月${day}日（${w}）`;
}

/** 表の列見出し用の短い選挙名。"2025.2" ＋ "市長" のように2段で出す */
export function shortElectionLabel(
  summaries: ElectionSummary[],
  id: string
): { label: string; sub: string } {
  const s = summaries.find((e) => e.id === id);
  if (!s) return { label: id, sub: "" };
  return {
    label: `${s.date.slice(0, 4)}.${Number(s.date.slice(5, 7))}`,
    sub: s.typeLabel.replace("議員選挙", "").replace("選挙", ""),
  };
}

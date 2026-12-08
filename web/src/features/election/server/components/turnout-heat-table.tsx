import { HEAT_RAMP_COLORS, heatCellColors } from "../../shared/turnout-utils";

export type HeatColumn = { label: string; sub: string };
export type HeatRow = { label: string; sub?: string; rates: (number | null)[] };

type Props = {
  caption: string;
  rowHeader: string;
  columns: HeatColumn[];
  rows: HeatRow[];
  /** 表の最小幅。列が少ない表はスマホで横スクロールさせないよう狭くする */
  minWidthClass?: string;
};

/**
 * スマホで表が画面からはみ出すときの案内。はみ出さない幅（md以上）では出さない
 */
export function ScrollHint() {
  return (
    <p className="mb-1 text-right text-xs text-mirai-text-secondary md:hidden">
      横にスクロールできます →
    </p>
  );
}

/**
 * 投票率を色の濃さでも示す表。マスには必ず数字を書く（色だけに頼らない）。
 * 色の濃さは表の中の最小〜最大に対する位置で、他の表とは比べられない。
 */
export function TurnoutHeatTable({
  caption,
  rowHeader,
  columns,
  rows,
  minWidthClass = "min-w-[600px]",
}: Props) {
  const values = rows
    .flatMap((r) => r.rates)
    .filter((v): v is number => v !== null);
  const min = Math.min(...values);
  const max = Math.max(...values);

  return (
    <div>
      {minWidthClass === "min-w-[600px]" && <ScrollHint />}
      <div className="overflow-x-auto">
        <table
          className={`w-full ${minWidthClass} border-collapse text-sm tabular-nums`}
        >
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 z-[1] border-b border-mirai-border bg-white px-2 pb-2 text-left text-xs font-medium text-mirai-text-secondary whitespace-nowrap"
              >
                {rowHeader}
              </th>
              {columns.map((c) => (
                <th
                  key={c.label + c.sub}
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-center text-xs font-medium text-mirai-text-secondary whitespace-nowrap"
                >
                  {c.label}
                  <br />
                  <span className="font-normal">{c.sub}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th
                  scope="row"
                  // 横にスクロールしても、どの行か分かるよう左端の列を固定する
                  className="sticky left-0 z-[1] border-b border-mirai-surface-muted bg-white px-2 py-2 text-left font-medium text-mirai-text whitespace-nowrap"
                >
                  {r.label}
                  {r.sub && (
                    // スマホでは数字の列を見せるため、補足（投票所名）を2行目に回す
                    <span className="block text-xs font-normal text-mirai-text-secondary sm:ml-1.5 sm:inline">
                      {r.sub}
                    </span>
                  )}
                </th>
                {r.rates.map((rate, i) => {
                  if (rate === null) {
                    return (
                      <td
                        // biome-ignore lint/suspicious/noArrayIndexKey: 列の並びは固定
                        key={i}
                        className="border-b border-mirai-surface-muted px-2 py-2 text-center text-mirai-text-secondary"
                      >
                        ―
                      </td>
                    );
                  }
                  const colors = heatCellColors(rate, min, max);
                  return (
                    <td
                      // biome-ignore lint/suspicious/noArrayIndexKey: 列の並びは固定
                      key={i}
                      className="border-b border-white px-2 py-2 text-center font-medium"
                      style={colors}
                    >
                      {rate.toFixed(1)}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-mirai-text-secondary">
        <span>投票率（%）</span>
        <span>{min.toFixed(1)}</span>
        <span
          aria-hidden
          className="inline-block h-2.5 w-36 rounded-sm border border-mirai-border"
          style={{
            background: `linear-gradient(90deg, ${HEAT_RAMP_COLORS.join(",")})`,
          }}
        />
        <span>{max.toFixed(1)}</span>
      </div>
    </div>
  );
}

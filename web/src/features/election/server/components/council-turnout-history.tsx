import {
  COUNCIL_HISTORY_SOURCE,
  PAST_COUNCIL_TURNOUT,
} from "../../shared/council-history";
import type { ElectionSummary } from "../../shared/turnout-data";
import { ExtLink } from "./page-parts";

type Props = {
  /** 市の開票結果から取った直近の市議選（2022年12月） */
  lastCouncil: ElectionSummary;
};

/** "2019-01" や "2022-12-25" を、横軸に置くための年（小数）にする */
function toYear(ym: string) {
  return Number(ym.slice(0, 4)) + (Number(ym.slice(5, 7)) - 1) / 12;
}

/**
 * これまでの市議選の投票率の折れ線。同じ種類の選挙だけなので線でつなぐ。
 *
 * - 横軸は実際の投票時期の間隔どおりに置く（選挙の間隔は4年ちょうどではない）
 * - 縦軸は0〜80%に固定し、差を実際より大きく見せない
 * - 点ごとに数字を書き、グラフだけに頼らない
 * 2021年より前は議会だより第70号の値（小数第1位まで）。2026-11、棒グラフから変更。
 */
export function CouncilTurnoutHistory({ lastCouncil }: Props) {
  const points = [
    ...PAST_COUNCIL_TURNOUT.map((t) => ({
      key: t.yearMonth,
      year: toYear(t.yearMonth),
      label: t.label,
      text: `${t.rate.toFixed(1)}%`,
      rate: t.rate,
      latest: false,
    })),
    {
      key: lastCouncil.id,
      year: toYear(lastCouncil.date),
      label: `${lastCouncil.date.slice(0, 4)}年${Number(lastCouncil.date.slice(5, 7))}月`,
      text: `${lastCouncil.rate.toFixed(2)}%`,
      rate: lastCouncil.rate,
      latest: true,
    },
  ];

  const W = 440;
  const H = 240;
  const pad = { t: 30, r: 44, b: 38, l: 46 };
  const lo = 0;
  const hi = 80;
  const minYear = points[0].year;
  const maxYear = points[points.length - 1].year;
  const x = (year: number) =>
    pad.l + ((year - minYear) / (maxYear - minYear)) * (W - pad.l - pad.r);
  const y = (v: number) => pad.t + ((hi - v) / (hi - lo)) * (H - pad.t - pad.b);
  const ticks = [0, 20, 40, 60, 80];
  const color = "var(--color-election-council)";

  return (
    <div className="mb-6 max-w-[560px]">
      <h3 className="text-sm font-bold text-mirai-text">
        これまでの市議選の投票率
      </h3>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="mt-2 block h-auto w-full"
        role="img"
        aria-label={`福津市議会議員選挙の投票率の推移。${points.map((p) => `${p.label} ${p.text}`).join("、")}。`}
      >
        {ticks.map((v) => (
          <g key={v}>
            <line
              x1={pad.l}
              x2={W - pad.r}
              y1={y(v)}
              y2={y(v)}
              stroke={
                v === 0
                  ? "var(--color-mirai-border)"
                  : "var(--color-mirai-surface-muted)"
              }
            />
            <text
              x={pad.l - 8}
              y={y(v) + 4}
              textAnchor="end"
              fontSize={12.5}
              fill="var(--color-mirai-text-subtle)"
            >
              {v}%
            </text>
          </g>
        ))}
        <polyline
          points={points.map((p) => `${x(p.year)},${y(p.rate)}`).join(" ")}
          fill="none"
          stroke={color}
          strokeOpacity={0.6}
          strokeWidth={2.5}
        />
        {points.map((p) => {
          const cx = x(p.year);
          const cy = y(p.rate);
          const r = p.latest ? 6.5 : 5;
          return (
            <g key={p.key}>
              <rect
                x={cx - r}
                y={cy - r}
                width={r * 2}
                height={r * 2}
                fill={color}
                fillOpacity={p.latest ? 1 : 0.75}
                stroke="white"
                strokeWidth={2}
              />
              <text
                x={cx}
                y={cy - 14}
                textAnchor="middle"
                fontSize={p.latest ? 16 : 14}
                fontWeight={700}
                fill={
                  p.latest
                    ? "var(--color-election-council-text)"
                    : "var(--color-mirai-text)"
                }
              >
                {p.text}
              </text>
              <text
                x={cx}
                y={H - pad.b + 22}
                textAnchor="middle"
                fontSize={12.5}
                fill="var(--color-mirai-text-secondary)"
              >
                {p.label}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        横軸は投票した時期の間隔どおりです。2019年1月までは、
        <ExtLink href={COUNCIL_HISTORY_SOURCE.url}>
          {COUNCIL_HISTORY_SOURCE.label}
        </ExtLink>
        の値です（小数第1位まで。市の開票結果ページには2021年より前の結果が載っていないため）。2022年12月は市の開票結果の値です。
      </p>
    </div>
  );
}

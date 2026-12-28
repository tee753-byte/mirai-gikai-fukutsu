import type { ElectionSummary, ElectionType } from "../../shared/turnout-data";

/** 選挙の種類ごとの点の色。種類の見分けだけに使い、良し悪しの意味は持たせない */
const TYPE_COLORS: Record<ElectionType, string> = {
  local_mayor: "var(--color-election-mayor)",
  local_council: "var(--color-election-council)",
  national_house: "var(--color-election-house)",
  national_upper_house: "var(--color-election-upper-house)",
};

const SHORT_TYPE: Record<ElectionType, string> = {
  local_mayor: "市長",
  local_council: "市議会",
  national_house: "衆議院",
  national_upper_house: "参議院",
};

/**
 * 種類ごとの点の形。色が見分けにくい人でも種類が分かるよう、色と形の両方で区別する
 */
const TYPE_SHAPES: Record<
  ElectionType,
  "circle" | "square" | "diamond" | "triangle"
> = {
  local_mayor: "circle",
  local_council: "square",
  national_house: "diamond",
  national_upper_house: "triangle",
};

function Marker({
  type,
  cx,
  cy,
  r,
}: {
  type: ElectionType;
  cx: number;
  cy: number;
  r: number;
}) {
  const common = {
    fill: TYPE_COLORS[type],
    stroke: "white",
    strokeWidth: 2.5,
  };
  switch (TYPE_SHAPES[type]) {
    case "square":
      return (
        <rect x={cx - r} y={cy - r} width={r * 2} height={r * 2} {...common} />
      );
    case "diamond":
      return (
        <polygon
          points={`${cx},${cy - r * 1.3} ${cx + r * 1.3},${cy} ${cx},${cy + r * 1.3} ${cx - r * 1.3},${cy}`}
          {...common}
        />
      );
    case "triangle":
      return (
        <polygon
          points={`${cx},${cy - r * 1.3} ${cx + r * 1.2},${cy + r} ${cx - r * 1.2},${cy + r}`}
          {...common}
        />
      );
    default:
      return <circle cx={cx} cy={cy} r={r} {...common} />;
  }
}

type Props = {
  summaries: ElectionSummary[];
};

/**
 * 投票率の推移。点の横にも数字を書くので、色が見分けられなくても読める。
 * 同じ数字は下の表にもある（グラフだけに頼らない）。
 *
 * 種類の違う選挙を1本の線でつなぐと「増えた・減った」と読めてしまうため、
 * 線は同じ種類の選挙どうしだけでつなぐ（2026-11、Codexレビューで指摘）。
 * 前回の市議選の投票率は、今回と比べる基準として横線で示す。
 */
export function TurnoutTrendChart({ summaries }: Props) {
  const W = 700;
  const H = 300;
  const pad = { t: 28, r: 28, b: 58, l: 46 };
  const lo = 30;
  const hi = 65;
  const x = (i: number) =>
    pad.l + (i * (W - pad.l - pad.r)) / Math.max(1, summaries.length - 1);
  const y = (v: number) => pad.t + ((hi - v) / (hi - lo)) * (H - pad.t - pad.b);
  const ticks = [30, 35, 40, 45, 50, 55, 60, 65];
  const types = [...new Set(summaries.map((s) => s.type))];
  const previousCouncil = summaries.find((s) => s.id === "E2022-12-25_council");

  return (
    <div>
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block min-w-[560px] w-full h-auto"
          role="img"
          aria-label="福津市の投票率の推移。数値は下の表にもあります。"
        >
          {ticks.map((v) => (
            <g key={v}>
              <line
                x1={pad.l}
                x2={W - pad.r}
                y1={y(v)}
                y2={y(v)}
                stroke="var(--color-mirai-surface-muted)"
              />
              <text
                x={pad.l - 8}
                y={y(v) + 4}
                textAnchor="end"
                fontSize={11}
                fill="var(--color-mirai-text-subtle)"
              >
                {v}%
              </text>
            </g>
          ))}
          {previousCouncil && (
            <g>
              <line
                x1={pad.l}
                x2={W - pad.r}
                y1={y(previousCouncil.rate)}
                y2={y(previousCouncil.rate)}
                stroke={TYPE_COLORS.local_council}
                strokeWidth={1.5}
                strokeDasharray="6 4"
              />
              <text
                x={W - pad.r}
                y={y(previousCouncil.rate) + 16}
                textAnchor="end"
                fontSize={11.5}
                fontWeight={700}
                fill="var(--color-election-council-text)"
              >
                前回の市議選 {previousCouncil.rate.toFixed(2)}%
              </text>
            </g>
          )}
          {types.map((t) => {
            const points = summaries
              .map((s, i) => ({ s, i }))
              .filter(({ s }) => s.type === t);
            if (points.length < 2) return null;
            return (
              <polyline
                key={t}
                points={points
                  .map(({ s, i }) => `${x(i)},${y(s.rate)}`)
                  .join(" ")}
                fill="none"
                stroke={TYPE_COLORS[t]}
                strokeOpacity={0.45}
                strokeWidth={2}
              />
            );
          })}
          {summaries.map((s, i) => (
            <g key={s.id}>
              <Marker type={s.type} cx={x(i)} cy={y(s.rate)} r={7} />
              <text
                x={x(i)}
                y={y(s.rate) - 14}
                textAnchor="middle"
                fontSize={12}
                fontWeight={700}
                fill="var(--color-mirai-text)"
              >
                {s.rate.toFixed(2)}%
              </text>
              <text
                x={x(i)}
                y={H - pad.b + 20}
                textAnchor="middle"
                fontSize={11}
                fill="var(--color-mirai-text-subtle)"
              >
                {s.date.slice(0, 4)}年{Number(s.date.slice(5, 7))}月
              </text>
              <text
                x={x(i)}
                y={H - pad.b + 36}
                textAnchor="middle"
                fontSize={11.5}
                fill="var(--color-mirai-text-secondary)"
              >
                {SHORT_TYPE[s.type]}
              </text>
            </g>
          ))}
          <line
            x1={pad.l}
            x2={W - pad.r}
            y1={H - pad.b}
            y2={H - pad.b}
            stroke="var(--color-mirai-border)"
          />
        </svg>
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-mirai-text-secondary">
        {types.map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-3.5 w-3.5">
              <Marker type={t} cx={10} cy={10} r={6} />
            </svg>
            {summaries.find((s) => s.type === t)?.typeLabel}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        選挙の種類が違うため、点どうしを比べて「関心が増えた・減った」とは言えません。線は同じ種類の選挙だけをつないでいます。
      </p>
    </div>
  );
}

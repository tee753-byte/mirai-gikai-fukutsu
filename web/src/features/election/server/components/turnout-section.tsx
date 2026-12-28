import { COUNCIL_2019_AGE_RATES } from "../../shared/council-history";
import { shortElectionLabel } from "../../shared/format";
import {
  AGE_GROUPS,
  ELECTION_SUMMARIES,
  TURNOUT_BY_AGE,
  TURNOUT_BY_PRECINCT,
} from "../../shared/turnout-data";
import { turnoutRate } from "../../shared/turnout-utils";
import { CouncilTurnoutHistory } from "./council-turnout-history";
import { Fold, Section } from "./page-parts";
import { ScrollHint, TurnoutHeatTable } from "./turnout-heat-table";
import { TurnoutTrendChart } from "./turnout-trend-chart";

/**
 * 「投票率の推移」の章。今回の市議選の投票率を大きく出し、
 * 推移のグラフと表、年代別・投票区別（折りたたみ）を並べる。
 */
export function TurnoutSection() {
  const ageIds = Object.keys(TURNOUT_BY_AGE);
  const precinctIds = Object.keys(TURNOUT_BY_PRECINCT);
  const latestPrecinct =
    TURNOUT_BY_PRECINCT[precinctIds[precinctIds.length - 1]];
  const lastCouncil = ELECTION_SUMMARIES.findLast(
    (s) => s.type === "local_council"
  );
  const previousCouncil = ELECTION_SUMMARIES.find(
    (s) => s.id === "E2022-12-25_council"
  );
  const columnLabel = (id: string) =>
    shortElectionLabel(ELECTION_SUMMARIES, id);

  return (
    <Section id="turnout" title="投票率の推移">
      {lastCouncil && (
        <div className="mb-5 inline-flex flex-col rounded-lg border-l-4 border-election-council bg-mirai-surface-light px-4 py-3">
          <span className="text-xs text-mirai-text-secondary">
            今回の市議選（{lastCouncil.date.slice(0, 4)}年
            {Number(lastCouncil.date.slice(5, 7))}月）の投票率
          </span>
          <span className="text-3xl font-bold tabular-nums text-mirai-text">
            {lastCouncil.rate.toFixed(2)}%
          </span>
          {previousCouncil && (
            <span className="mt-1 text-xs text-mirai-text-secondary">
              前回（2022年12月）{previousCouncil.rate.toFixed(2)}％から＋
              {(lastCouncil.rate - previousCouncil.rate).toFixed(2)}ポイント
            </span>
          )}
        </div>
      )}
      {lastCouncil && <CouncilTurnoutHistory lastCouncil={lastCouncil} />}
      <h3 className="mb-1 text-sm font-bold text-mirai-text">
        2021年以降のすべての選挙
      </h3>
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        2021年以降に福津市で行われた選挙のうち、市が開票結果を公表している
        {ELECTION_SUMMARIES.length}
        件です。種類の違う選挙を並べています。争点や候補者の数、報道の量がちがうため、種類をまたいだ比較で市民の関心が増えた・減ったとは読み取れません。
      </p>
      <div className="mt-4">
        <ScrollHint />
        <TurnoutTrendChart summaries={ELECTION_SUMMARIES} />
      </div>
      <div className="mt-5">
        <ScrollHint />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm tabular-nums">
            <caption className="sr-only">選挙ごとの投票率</caption>
            <thead>
              <tr className="text-xs text-mirai-text-secondary">
                <th
                  scope="col"
                  className="sticky left-0 z-[1] border-b border-mirai-border bg-white px-2 pb-2 text-left font-medium"
                >
                  投票日
                </th>
                <th
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-left font-medium"
                >
                  選挙
                </th>
                <th
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-right font-medium"
                >
                  当日有権者数
                </th>
                <th
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-right font-medium"
                >
                  投票者数
                </th>
                <th
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-right font-medium"
                >
                  投票率
                </th>
                <th
                  scope="col"
                  className="border-b border-mirai-border px-2 pb-2 text-right font-medium"
                >
                  期日前の割合
                </th>
              </tr>
            </thead>
            <tbody>
              {ELECTION_SUMMARIES.map((s) => (
                <tr key={s.id}>
                  <td className="sticky left-0 z-[1] border-b border-mirai-surface-muted bg-white px-2 py-2 whitespace-nowrap">
                    {s.date}
                  </td>
                  <td className="border-b border-mirai-surface-muted px-2 py-2">
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-mirai-link underline underline-offset-2"
                    >
                      {s.name}
                    </a>
                  </td>
                  <td className="border-b border-mirai-surface-muted px-2 py-2 text-right">
                    {s.eligible.toLocaleString("ja-JP")}
                  </td>
                  <td className="border-b border-mirai-surface-muted px-2 py-2 text-right">
                    {s.voters.toLocaleString("ja-JP")}
                  </td>
                  <td className="border-b border-mirai-surface-muted px-2 py-2 text-right font-bold">
                    {s.rate.toFixed(2)}%
                  </td>
                  <td className="border-b border-mirai-surface-muted px-2 py-2 text-right">
                    {s.earlyShare === null ? (
                      <span className="text-mirai-text-secondary">非公表</span>
                    ) : (
                      `${(s.earlyShare * 100).toFixed(1)}%`
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        「期日前の割合」は、投票した人のうち期日前投票を使った人の割合です。年代別の資料から計算しています（国政選挙は在外投票の人を除いて計算）。
      </p>

      <Fold summary="年代別の投票率を詳しく見る">
        <p className="mb-3 max-w-[680px] text-xs leading-relaxed text-mirai-text-secondary">
          年代別の資料が公表されている{ageIds.length}
          件の選挙です。2026年2月の衆議院議員選挙と2026年12月の市議会議員選挙は、市が年代別の資料を公表していないため含みません（推計もしていません）。
        </p>
        <TurnoutHeatTable
          caption="年代別の投票率"
          rowHeader="年代"
          columns={ageIds.map(columnLabel)}
          rows={AGE_GROUPS.map((age, ai) => ({
            label: age,
            rates: ageIds.map((id) => turnoutRate(TURNOUT_BY_AGE[id][ai])),
          }))}
        />
        {previousCouncil && TURNOUT_BY_AGE[previousCouncil.id] && (
          <div className="mt-6">
            <h3 className="text-sm font-bold text-mirai-text">
              市議選どうしの比較（2019年・2022年）
            </h3>
            <p className="mt-1 mb-3 max-w-[680px] text-xs leading-relaxed text-mirai-text-secondary">
              同じ市議選の、年代別の投票率です。2019年1月は議会だよりの値（小数第1位まで）、2022年12月は市の年代別投票状況表から計算した値です。2019年の投票区別の数字は公表されていません。
            </p>
            <TurnoutHeatTable
              caption="市議選の年代別投票率（2019年・2022年）"
              rowHeader="年代"
              columns={[
                // 2022年の列（columnLabel）と同じ書き方にそろえる
                { label: "2019.01", sub: columnLabel(previousCouncil.id).sub },
                columnLabel(previousCouncil.id),
              ]}
              minWidthClass="min-w-0"
              rows={AGE_GROUPS.map((age, ai) => ({
                label: age,
                rates: [
                  COUNCIL_2019_AGE_RATES[ai],
                  turnoutRate(TURNOUT_BY_AGE[previousCouncil.id][ai]),
                ],
              }))}
            />
          </div>
        )}
      </Fold>

      <Fold summary="投票区別の投票率を詳しく見る">
        <p className="mb-3 max-w-[680px] text-xs leading-relaxed text-mirai-text-secondary">
          市内13の投票区それぞれの投票率です。2026年12月分の投票区別資料は公表されていないため含みません。投票所の名前は掲載対象の最新の選挙のときのものです。投票所は選挙によって変わったものがあり、2024年より前は、投票区の範囲が同じだったかを確かめられる公開資料がありません。期日前投票は、投票した場所ではなく、その人が住む投票区に数えられています。
        </p>
        <TurnoutHeatTable
          caption="投票区別の投票率"
          rowHeader="投票区"
          columns={precinctIds.map(columnLabel)}
          rows={latestPrecinct.map((p, pi) => ({
            label: `第${pi + 1}投票区`,
            sub: p.name,
            rates: precinctIds.map((id) =>
              turnoutRate(TURNOUT_BY_PRECINCT[id][pi])
            ),
          }))}
        />
      </Fold>
    </Section>
  );
}

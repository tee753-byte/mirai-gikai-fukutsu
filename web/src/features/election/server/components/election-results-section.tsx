import { CANDIDATES_2026_PUBLICATION } from "../../shared/candidates-2026";
import {
  ELECTION_2026,
  ELECTION_RESULTS_2026,
} from "../../shared/election-2026";
import { sortElectionResults } from "../../shared/utils/sort-election-results";
import { ExtLink, Section } from "./page-parts";
import { ScrollHint } from "./turnout-heat-table";

export function ElectionResultsSection() {
  if (CANDIDATES_2026_PUBLICATION.publicationStatus !== "published") {
    return null;
  }
  const candidates = sortElectionResults(
    CANDIDATES_2026_PUBLICATION.candidates
  );
  const electedLine = candidates[ELECTION_2026.seats - 1].votes;
  const nextLine = candidates[ELECTION_2026.seats].votes;

  return (
    <Section id="results" title="開票結果">
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        2026年12月27日（日）投票。定数{ELECTION_2026.seats}人、候補者
        {candidates.length}人。得票数の多い順に掲載しています。
      </p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-3">
        {[
          {
            label: "投票率",
            value: "37.22％",
            note: "前回37.02％から＋0.20ポイント",
          },
          {
            label: "当選ライン（18位）",
            value: `${electedLine.toLocaleString("ja-JP")}票`,
            note: "",
          },
          {
            label: "次点（19位）",
            value: `${nextLine.toLocaleString("ja-JP")}票`,
            note: `差は${electedLine - nextLine}票`,
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-mirai-border bg-mirai-surface-light px-4 py-3"
          >
            <dt className="text-xs text-mirai-text-secondary">{item.label}</dt>
            <dd className="mt-1 text-xl font-bold tabular-nums text-mirai-text">
              {item.value}
            </dd>
            {item.note && (
              <dd className="mt-1 text-xs text-mirai-text-secondary">
                {item.note}
              </dd>
            )}
          </div>
        ))}
      </dl>
      <div className="mt-6">
        <ScrollHint />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[610px] border-collapse text-sm">
            <caption className="sr-only">
              福津市議会議員選挙2026の候補者別得票結果
            </caption>
            <thead>
              <tr className="border-b border-mirai-border text-left text-xs text-mirai-text-secondary">
                <th scope="col" className="px-2 py-2">
                  順位
                </th>
                <th scope="col" className="px-2 py-2">
                  氏名
                </th>
                <th scope="col" className="px-2 py-2">
                  所属
                </th>
                <th scope="col" className="px-2 py-2">
                  区分
                </th>
                <th scope="col" className="px-2 py-2 text-right">
                  得票数
                </th>
                <th scope="col" className="px-2 py-2">
                  当落
                </th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((candidate, index) => (
                <tr
                  key={candidate.id}
                  className={`border-b border-mirai-surface-muted text-mirai-text ${index === ELECTION_2026.seats ? "border-t-2 border-t-primary-accent" : ""}`}
                >
                  <td className="px-2 py-2 tabular-nums">{index + 1}</td>
                  <td className="px-2 py-2 font-medium whitespace-nowrap">
                    {candidate.name}
                  </td>
                  <td className="px-2 py-2">{candidate.party}</td>
                  <td className="px-2 py-2 whitespace-nowrap">
                    {candidate.status}
                  </td>
                  <td className="px-2 py-2 text-right tabular-nums">
                    {candidate.votes.toLocaleString("ja-JP")}
                  </td>
                  <td className="px-2 py-2">{candidate.result}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="mt-3 text-xs text-mirai-text-secondary">
        結果掲載：{ELECTION_RESULTS_2026.updatedAt}
      </p>
      <p className="mt-2 text-xs text-mirai-text-secondary">
        出典：
        <ExtLink href={ELECTION_RESULTS_2026.sourceUrl}>
          福津市選挙管理委員会の開票結果
        </ExtLink>
      </p>
    </Section>
  );
}

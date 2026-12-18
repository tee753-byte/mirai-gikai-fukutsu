import { Info } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site.config";
import { MEMBER_ROSTER_URL } from "@/features/council-members/shared/member-profiles";
import { CANDIDATES_2026_PUBLICATION } from "../../shared/candidates-2026";
import { COUNCIL_HISTORY_SOURCE } from "../../shared/council-history";
import {
  ELECTION_2026,
  ELECTION_DOT_COM_LIST_LINK,
  getElectionPhase,
  PAST_RESULTS_SOURCE_URL,
  POLLING_PLACES_SOURCE_URL,
  todayInJapan,
} from "../../shared/election-2026";
import { formatDateWithWeekday } from "../../shared/format";
import { TURNOUT_SOURCE_DATE } from "../../shared/turnout-data";
import { CandidatesSection } from "./candidates-section";
import { MemberRecordsList } from "./member-records-list";
import { ExtLink, GroupLabel, Section } from "./page-parts";
import { PhaseStatus } from "./phase-status";
import { TurnoutSection } from "./turnout-section";
import { VotingSection } from "./voting-section";

export const ELECTION_2026_PAGE_TITLE = "福津市議会議員選挙2026 投票ガイド";

/**
 * 2026年12月の福津市議会議員選挙の特設ページ（投票ガイド）の本体。
 *
 * 設計は docs/fukutsu/20261114_1900_市議選特設ページ設計書.md（リポジトリ外）の4-1・4-2。
 * 選挙の時期に応じてページの主役を入れ替える「時期対応型」。告示前の今は
 * 「日程・投票の方法 → 候補者の情報 → 議会での記録 → 過去の投票率」の順。
 */
export function Election2026Page() {
  const today = todayInJapan();
  const hasPublishedCandidates =
    CANDIDATES_2026_PUBLICATION.publicationStatus === "published" &&
    CANDIDATES_2026_PUBLICATION.candidates.length > 0;

  return (
    <div className="bg-mirai-surface-light pb-12">
      <div className="bg-mirai-gradient">
        <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 lg:px-8">
          <p className="text-xs tracking-widest text-mirai-text-secondary">
            {formatDateWithWeekday(ELECTION_2026.votingDate)} 投票
          </p>
          <h1 className="mt-1 text-2xl font-bold leading-snug text-mirai-text">
            {ELECTION_2026_PAGE_TITLE}
          </h1>
          <p className="mt-2 max-w-[680px] text-sm leading-relaxed text-mirai-text-secondary">
            福津市議会議員選挙について、投票の方法と、これまでの議会での記録をまとめたページです。
          </p>
          <PhaseStatus today={today} />
          <div className="mt-5 grid grid-cols-2 gap-2 sm:max-w-[760px] sm:grid-cols-4">
            {[
              { href: "#voting", label: "投票の方法を見る" },
              {
                href: "#candidates",
                label:
                  getElectionPhase(today) === "before_kokuji"
                    ? "立候補予定者（参考）"
                    : hasPublishedCandidates
                      ? "立候補者一覧"
                      : "候補者情報（準備中）",
              },
              { href: "#records", label: "議会での記録" },
              { href: "#turnout", label: "過去の投票率" },
            ].map((b) => (
              <a
                key={b.href}
                href={b.href}
                className="rounded-lg border border-primary-accent bg-white px-4 py-3 text-center text-sm font-bold text-primary-accent transition-colors hover:bg-primary-accent hover:text-white"
              >
                {b.label}
              </a>
            ))}
          </div>
          <p className="mt-3 text-xs text-mirai-text-secondary">
            公式の情報：
            <ExtLink href={ELECTION_2026.sourceUrl}>
              福津市選挙管理委員会のページ
            </ExtLink>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-4 flex max-w-[1100px] flex-col gap-4 px-4 sm:px-6 lg:px-8">
        <GroupLabel>投票する</GroupLabel>

        <Section id="schedule" title="日程">
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-[1fr_2fr_1fr_0.7fr]">
            {[
              {
                k: "告示日",
                v: formatDateWithWeekday(ELECTION_2026.kokujiDate),
              },
              {
                k: "期日前投票",
                v: `${formatDateWithWeekday(ELECTION_2026.earlyVotingStart)}〜${formatDateWithWeekday(ELECTION_2026.earlyVotingEnd)}`,
              },
              {
                k: "投票日",
                v: formatDateWithWeekday(ELECTION_2026.votingDate),
              },
              { k: "議員の定数", v: `${ELECTION_2026.seats}人` },
            ].map((item) => (
              <div
                key={item.k}
                className={`border-l-4 border-mirai-info-blue pl-3 ${item.k === "期日前投票" ? "sm:col-span-2 md:col-span-1" : ""}`}
              >
                <dt className="text-xs text-mirai-text-secondary">{item.k}</dt>
                <dd className="whitespace-nowrap text-sm font-bold tracking-tight text-mirai-text sm:text-base sm:tracking-normal">
                  {item.v}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-4 space-y-1 rounded-lg border border-mirai-info-blue bg-mirai-surface-grouped px-3 py-3 text-sm leading-relaxed text-mirai-text-secondary">
            <p>期日前投票：12月21日（月）〜12月26日（土）8:30〜20:00</p>
            <p>
              会場：福津市役所別館1階大ホール／津屋崎郷づくり交流センター大会議室（市内のどちらの会場でも投票できます）
            </p>
            <p>入場券が届いていない・忘れたときも投票できます</p>
          </div>
          <p className="mt-4 rounded-lg border border-mirai-border bg-mirai-surface-light px-3 py-2 text-sm leading-relaxed text-mirai-text-secondary">
            12月8日に福津市議会が自主解散しました。告示12月20日・投票12月27日は市の案内どおりです。新議員の任期は投票日の12月27日から始まります。
          </p>
        </Section>

        <VotingSection />

        <GroupLabel>候補者を知る</GroupLabel>

        <CandidatesSection today={today} />

        <Section id="records" title="解散前の議員の、議会での記録">
          <MemberRecordsList />
          <p className="mt-4 text-xs leading-relaxed text-mirai-text-secondary">
            定例会ごとに誰が一般質問をしたかは、
            <Link
              href="/questions/members"
              className="text-mirai-link underline underline-offset-2"
            >
              議員から見る一般質問
            </Link>
            の「定例会ごとの登壇状況」でも見られます。一般質問の回数は、議員の活動の良し悪しを表すものではありません。
          </p>
        </Section>

        <GroupLabel>データを見る</GroupLabel>

        <TurnoutSection />

        <GroupLabel>このページについて</GroupLabel>

        <Section id="limits" title="このページで分からないこと">
          <ul className="list-disc pl-5 text-sm leading-relaxed text-mirai-text-secondary">
            <li>候補者の政策の比較はしていません。</li>
            <li>
              誰がどの候補者に投票したかは分かりません。年代別・投票区別の得票は公表されていないため、「この年代・この地域がこの候補を支持した」といったことは読み取れません。
            </li>
            <li>
              色の濃さは、それぞれの表の中での数字の大小を示すだけです。表どうしの比較や、良し悪しの意味はありません。
            </li>
            <li>
              国政選挙の年代別の集計は在外投票の人を含まないため、市が公表する総数とわずかに差があります。集計の範囲の違いで、誤りではありません。
            </li>
          </ul>
        </Section>

        <Section id="sources" title="出典">
          <ul className="space-y-2 text-xs leading-relaxed text-mirai-text-secondary">
            <li>
              日程・期日前投票・開票：
              <ExtLink href={ELECTION_2026.sourceUrl}>
                福津市「福津市議会議員一般選挙」
              </ExtLink>
            </li>
            <li>
              解散後の議員の任期：
              <ExtLink href="https://laws.e-gov.go.jp/law/325AC1000000100">
                公職選挙法第258条
              </ExtLink>
            </li>
            <li>
              投票日の投票所：
              <ExtLink href={POLLING_PLACES_SOURCE_URL}>
                福津市「投票区と投票所一覧」
              </ExtLink>
            </li>
            <li>
              {getElectionPhase(today) === "before_kokuji"
                ? "立候補が予想される顔ぶれ："
                : "立候補者："}
              {getElectionPhase(today) !== "before_kokuji" &&
              CANDIDATES_2026_PUBLICATION.publicationStatus === "published" &&
              CANDIDATES_2026_PUBLICATION.candidates.length > 0 ? (
                <ExtLink href={CANDIDATES_2026_PUBLICATION.sourceUrl}>
                  福津市選挙管理委員会の発表
                </ExtLink>
              ) : getElectionPhase(today) === "before_kokuji" ? (
                <>
                  <ExtLink href={ELECTION_DOT_COM_LIST_LINK.url}>
                    選挙ドットコム「福津市議会議員選挙」
                  </ExtLink>
                  （2026年12月18日確認）
                </>
              ) : (
                <ExtLink href={ELECTION_2026.sourceUrl}>
                  福津市選挙管理委員会のページ
                </ExtLink>
              )}
            </li>
            <li>
              解散前の議員数：
              <ExtLink href={MEMBER_ROSTER_URL}>福津市議会「議員名簿」</ExtLink>
              （2026年8月10日更新）
            </li>
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
            投票率：福津市「
            <ExtLink href={PAST_RESULTS_SOURCE_URL}>
              過去の開票結果（令和3年以降）
            </ExtLink>
            」の各開票結果ページと年代別投票状況表（{TURNOUT_SOURCE_DATE}
            取得）。投票率は市の公表値をそのまま使っています。年代は市の資料のいちばん細かい区分から集計し直したもので、合計が市の公表値と一致することを確かめています。
          </p>
          <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
            2019年1月以前の市議選の投票率と、2019年1月の年代別投票率：
            <ExtLink href={COUNCIL_HISTORY_SOURCE.url}>
              {COUNCIL_HISTORY_SOURCE.label}
            </ExtLink>
            （2026年11月16日確認）。
          </p>
          <p className="mt-4 text-xs leading-relaxed text-mirai-text-secondary">
            数字の誤りに気づいたら、
            <ExtLink href={siteConfig.operator.contactUrl}>
              お問い合わせフォーム
            </ExtLink>
            からお知らせください。直します。
          </p>
        </Section>

        {/* 本文を読む邪魔にならないよう、ページの一番下に置く（2026-11） */}
        <div className="rounded-lg border border-mirai-border bg-mirai-surface px-4 py-3">
          <p className="flex items-start gap-1.5 text-xs leading-relaxed text-mirai-text-secondary">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>
              このページは、福津市・福津市議会・福津市選挙管理委員会の公式ページではありません。候補者や議員の評価・推薦はしていません。特定の候補者への投票を呼びかけるものでもありません。日程や投票所は、必ず市の発表でもご確認ください。
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

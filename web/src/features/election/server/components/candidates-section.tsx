import { ChevronRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import {
  CANDIDATES_2026,
  CANDIDATES_2026_CHECKED_DATE,
  CANDIDATES_2026_SOURCE_URL,
} from "../../shared/candidates-2026";
import {
  ELECTION_2026,
  getElectionPhase,
  PRE_ANNOUNCEMENT_MEDIA_LINK,
} from "../../shared/election-2026";
import { formatDateWithWeekday } from "../../shared/format";
import { ExtLink, Section } from "./page-parts";

/**
 * 「候補者の情報」の章。時期と、立候補者データの有無で3つに出し分ける
 * （2026-11、Codexレビュー。告示日を過ぎても「正式な一覧はありません」が
 * 残る矛盾を防ぐ）。
 *
 * 1. 告示前: 正式な一覧はまだ無い、と書き、第三者メディアへの参考情報を明示する
 * 2. 告示日以降・データ未登録: 選管の発表を確認しだい載せる、と書き、公式ページへ案内
 * 3. データ登録後: 全員を同じ形のカードで、発表の順に出す
 */
export function CandidatesSection({ today }: { today: string }) {
  const phase = getElectionPhase(today);
  const kokuji = formatDateWithWeekday(ELECTION_2026.kokujiDate);

  return (
    <Section id="candidates" title="候補者の情報">
      {CANDIDATES_2026.length > 0 ? (
        <CandidateList />
      ) : phase === "before_kokuji" ? (
        <>
          <p className="text-sm leading-relaxed text-mirai-text-secondary">
            立候補の届出は告示日（{kokuji}
            ）に行われるため、今の時点では、立候補する人の正式な一覧はありません。告示日からは、ここに選挙管理委員会の発表にもとづく立候補者の一覧を、全員同じ形で載せます。
          </p>
          {/*
            市議選で選挙公報が出るかは、市のページで確認できていない（2026-11-18）。
            そのため「出た場合は」の条件つきで予告する
          */}
          <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
            市が選挙公報を出した場合は、一覧の近くに選挙公報へのリンクも載せます。
          </p>
          {/* 第三者サイトの内容は写さず、限界を併記して参考リンクを常時表示する */}
          <div className="mt-6 rounded-lg border border-mirai-border px-4 py-4">
            <h3 className="text-sm font-bold text-mirai-text">
              参考：告示前の立候補予定者情報（選挙ドットコム・外部サイト）
            </h3>
            <a
              href={PRE_ANNOUNCEMENT_MEDIA_LINK.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 rounded-lg border border-primary-accent px-4 py-2.5 text-sm font-bold text-primary-accent transition-colors hover:bg-primary-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent"
            >
              {PRE_ANNOUNCEMENT_MEDIA_LINK.label}
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
            </a>
            <ul className="mt-3 list-disc pl-5 text-xs leading-relaxed text-mirai-text-secondary">
              <li>
                このサイトが作った情報ではなく、立候補を予定している人がすべて載っているとは限りません。
              </li>
              <li>載っている人が実際に立候補するとは限りません。</li>
              <li>
                情報の量や並び順は、そのサイトの運用によるものです。候補者の評価や支持の多さを示すものではありません。
              </li>
            </ul>
          </div>
        </>
      ) : (
        <p className="text-sm leading-relaxed text-mirai-text-secondary">
          立候補者の一覧は、選挙管理委員会の発表を確認しだい、ここに全員同じ形で載せます（掲載の準備中です）。最新の情報は、
          <ExtLink href={ELECTION_2026.sourceUrl}>
            福津市選挙管理委員会のページ
          </ExtLink>
          をご確認ください。
        </p>
      )}
    </Section>
  );
}

/** 立候補者のカード一覧。全員同じ項目・同じ大きさ。写真は使わない（設計書4-2） */
function CandidateList() {
  const candidates = [...CANDIDATES_2026].sort((a, b) => a.order - b.order);

  return (
    <div>
      <p className="max-w-[680px] text-sm leading-relaxed text-mirai-text-secondary">
        立候補者{candidates.length}
        人です。並び順は選挙管理委員会の発表の順で、敬称は略しています。どの人も同じ項目だけを載せています。
      </p>
      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {candidates.map((c) => (
          <li
            key={c.order}
            className="flex flex-col rounded-lg border border-mirai-border px-4 py-3"
          >
            <p className="text-lg font-bold text-mirai-text">{c.name}</p>
            <p className="text-xs text-mirai-text-secondary">{c.kana}</p>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-sm">
              <dt className="text-mirai-text-secondary">年齢</dt>
              <dd className="text-mirai-text">{c.age}歳</dd>
              <dt className="text-mirai-text-secondary">区分</dt>
              <dd className="text-mirai-text">{c.status}</dd>
              <dt className="text-mirai-text-secondary">所属</dt>
              <dd className="text-mirai-text">{c.party}</dd>
              <dt className="text-mirai-text-secondary">職業</dt>
              <dd className="text-mirai-text">{c.occupation}</dd>
            </dl>
            <div className="mt-3 flex flex-col gap-1 text-sm">
              {c.officialUrl ? (
                <ExtLink href={c.officialUrl}>本人の公式サイト</ExtLink>
              ) : (
                <span className="text-xs text-mirai-text-secondary">
                  公式サイト：未確認
                </span>
              )}
              {c.memberSlug && (
                <Link
                  href={`/questions/members/${encodeURIComponent(c.memberSlug)}`}
                  className="inline-flex items-center gap-0.5 text-mirai-link underline underline-offset-2"
                >
                  解散前の任期の議会での記録
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
      {CANDIDATES_2026_SOURCE_URL && (
        <p className="mt-4 text-xs leading-relaxed text-mirai-text-secondary">
          出典：
          <ExtLink href={CANDIDATES_2026_SOURCE_URL}>
            福津市選挙管理委員会の発表
          </ExtLink>
          {CANDIDATES_2026_CHECKED_DATE &&
            `（${CANDIDATES_2026_CHECKED_DATE}確認）`}
        </p>
      )}
    </div>
  );
}

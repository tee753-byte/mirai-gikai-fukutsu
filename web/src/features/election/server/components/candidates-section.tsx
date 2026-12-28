import { ExternalLink } from "lucide-react";
import Image from "next/image";
import { CandidateFilter } from "../../client/components/candidate-filter";
import type {
  Candidate2026,
  CandidatePublication2026,
  CandidateSocialLinks,
  ProspectiveCandidate2026,
} from "../../shared/candidates-2026";
import {
  CANDIDATES_2026_PUBLICATION,
  PROSPECTIVE_CANDIDATES_2026,
} from "../../shared/candidates-2026";
import {
  ELECTION_2026,
  ELECTION_DOT_COM_LIST_LINK,
} from "../../shared/election-2026";
import { formatDateWithWeekday } from "../../shared/format";
import { Section } from "./page-parts";

/**
 * 「候補者の情報」の章。時期と、立候補者データの有無で3つに出し分ける
 *
 * 1. 告示前: 正式な一覧はまだ無い、と書き、第三者メディアへの参考情報を明示する
 * 2. 告示日以降・データ未登録: 選管の発表を確認しだい載せる、と書き、公式ページへ案内
 * 3. データ登録後: 全員を同じ形のカードで、発表の順に出す
 */
export function CandidatesSection({ today: _today }: { today: string }) {
  const kokuji = formatDateWithWeekday(ELECTION_2026.kokujiDate);
  const hasPublishedCandidates =
    CANDIDATES_2026_PUBLICATION.publicationStatus === "published" &&
    CANDIDATES_2026_PUBLICATION.candidates.length > 0;

  return (
    <Section
      id="candidates"
      title={
        hasPublishedCandidates
          ? "候補者一覧（届出順）"
          : "立候補が予想される顔ぶれ（参考）"
      }
    >
      {hasPublishedCandidates &&
      CANDIDATES_2026_PUBLICATION.publicationStatus === "published" ? (
        <CandidateList publication={CANDIDATES_2026_PUBLICATION} />
      ) : (
        <>
          <p className="text-sm leading-relaxed text-mirai-text-secondary">
            立候補の届出は告示日（{kokuji}
            ）に行われます。以下は選挙ドットコムの「予想される顔ぶれ」に掲載された人で、正式な立候補者一覧ではありません。告示後は選挙管理委員会の発表に基づく一覧へ切り替えます。
          </p>
          <a
            href={ELECTION_DOT_COM_LIST_LINK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary-accent px-4 py-2.5 text-sm font-bold text-primary-accent transition-colors hover:bg-primary-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent"
          >
            選挙ドットコム「福津市議会議員選挙」
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
          </a>
          <ProspectiveCandidateList />
          {/*
            市議選で選挙公報が出るかは、市のページで確認できていない（2026-11-18）。
            そのため「出た場合は」の条件つきで予告する
          */}
          <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
            市が選挙公報を出した場合は、一覧の近くに選挙公報へのリンクも載せます。
          </p>
          <p className="mt-3 text-xs leading-relaxed text-mirai-text-secondary">
            {PROSPECTIVE_CANDIDATES_2026.length}
            人を五十音順で掲載しています。選挙ドットコムに載っている人だけの一覧で、立候補予定者全員を示すものではありません。所属・区分は同サイトの掲載内容です。リンクは同サイトの本人ページに載っている媒体と、本人と確認できたThreadsに限ります。
          </p>
        </>
      )}
      {hasPublishedCandidates && (
        <div className="mt-6 rounded-lg border border-mirai-border px-4 py-4">
          <h3 className="text-sm font-bold text-mirai-text">
            選挙ドットコム（外部サイト）
          </h3>
          <a
            href={ELECTION_DOT_COM_LIST_LINK.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-primary-accent px-4 py-2.5 text-sm font-bold text-primary-accent transition-colors hover:bg-primary-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent"
          >
            選挙ドットコムで候補者を見る
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
          </a>
          <p className="mt-3 text-xs leading-relaxed text-mirai-text-secondary">
            第三者サイトの情報です。候補者の正式な一覧と届出順は、福津市選挙管理委員会の発表をご確認ください。
          </p>
        </div>
      )}
      <p className="mt-6 border-t border-mirai-border pt-4 text-xs leading-relaxed text-mirai-text-secondary">
        このサイトの運営者個人は、今回の選挙で候補者の支援活動に関わっています。
        {hasPublishedCandidates
          ? "候補者一覧は選挙管理委員会の届出順に並べ、全員同じ掲載基準を適用します。"
          : "参考カードは五十音順で、全員同じ掲載基準を適用します。"}
        このサイトは選挙管理委員会の公式サイトではありません。
      </p>
    </Section>
  );
}

const SOCIAL_MEDIA: {
  key: keyof CandidateSocialLinks;
  name: string;
  iconPath: string;
}[] = [
  { key: "x", name: "X", iconPath: "/icons/sns/icon_x.png" },
  {
    key: "instagram",
    name: "Instagram",
    iconPath: "/icons/sns/icon_instagram.png",
  },
  {
    key: "facebook",
    name: "Facebook",
    iconPath: "/icons/sns/icon_facebook.png",
  },
  {
    key: "threads",
    name: "Threads",
    iconPath: "/icons/sns/icon_threads.png",
  },
  {
    key: "youtube",
    name: "YouTube",
    iconPath: "/icons/sns/icon_youtube.png",
  },
  {
    key: "tiktok",
    name: "TikTok",
    iconPath: "/icons/sns/icon_tiktok.png",
  },
  { key: "line", name: "LINE", iconPath: "/icons/sns/icon_line.png" },
];

function ProspectiveCandidateList() {
  const people = [...PROSPECTIVE_CANDIDATES_2026].sort(
    (a, b) => a.order - b.order
  );

  return (
    <CandidateFilter
      key="prospective"
      entries={people.map((person) => ({
        id: person.id,
        status: person.status,
        card: <CandidateCard candidate={person} />,
      }))}
    />
  );
}

/** 発表順の候補者カード。写真や候補者ごとの色は使わない。 */
function CandidateList({
  publication,
}: {
  publication: Extract<
    CandidatePublication2026,
    { publicationStatus: "published" }
  >;
}) {
  const candidates = [...publication.candidates].sort(
    (a, b) => a.order - b.order
  );

  return (
    <div>
      <p className="max-w-[680px] text-sm leading-relaxed text-mirai-text-secondary">
        確認できた候補者について、公式ホームページや選挙ドットコムの議員ページ、SNSなどへのリンクを掲載しています。候補者の政策や活動を知るための参考情報としてご活用ください。
      </p>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        候補者{candidates.length}
        人を、選挙管理委員会の届出順に掲載しています。リンクは選挙ドットコムの本人ページに載っている媒体と、本人と確認できたThreadsに限ります。掲載は支持・推薦を意味しません。
      </p>
      <CandidateFilter
        key="published"
        entries={candidates.map((candidate) => ({
          id: candidate.id,
          status: candidate.status,
          card: <CandidateCard candidate={candidate} />,
        }))}
      />
      <p className="mt-5 text-xs leading-relaxed text-mirai-text-secondary">
        {`候補者の基本情報・リンクの最終確認：${publication.updatedAt}`}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        出典：
        <a
          href={publication.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-mirai-link underline underline-offset-2"
        >
          福津市選挙管理委員会「候補者一覧（12月20日午後5時確定）」
        </a>
      </p>
    </div>
  );
}

function CandidateCard({
  candidate,
}: {
  candidate: Candidate2026 | ProspectiveCandidate2026;
}) {
  const socialLinks = SOCIAL_MEDIA.filter(
    ({ key }) => candidate.socialLinks?.[key]
  );
  const hasPrimaryLinks =
    candidate.officialUrl ||
    candidate.electionDotComUrl ||
    candidate.otherLinks?.length;

  return (
    <li className="flex min-w-0 flex-col rounded-lg border border-mirai-border bg-white px-2 py-2.5 min-[360px]:px-2.5 md:p-5">
      <article
        className="min-w-0"
        aria-labelledby={`candidate-${candidate.id}`}
      >
        <h3
          id={`candidate-${candidate.id}`}
          className="break-words text-base font-bold leading-snug text-mirai-text md:text-xl"
        >
          {candidate.name}
        </h3>
        <p className="mt-1 break-words text-xs text-mirai-text-secondary md:text-sm">
          {candidate.party ?? "所属未確認"}
          {candidate.status && ` ／ ${candidate.status}`}
        </p>
        {"votes" in candidate && (
          <p className="mt-2 flex items-center gap-2 text-sm text-mirai-text">
            <span className="font-bold tabular-nums">
              {candidate.votes.toLocaleString("ja-JP")}票
            </span>
            <span className="rounded-full border border-mirai-border bg-mirai-surface-light px-2 py-0.5 text-xs">
              {candidate.result}
            </span>
          </p>
        )}
        {hasPrimaryLinks && (
          <div className="mt-3 flex min-w-0 flex-col gap-1.5 md:mt-4 md:flex-row md:flex-wrap md:gap-2">
            {candidate.electionDotComUrl && (
              <CandidateLink
                href={candidate.electionDotComUrl}
                label="選挙ドットコムの議員ページ"
                mobileLabel="選挙ドットコム"
                candidateName={candidate.name}
              />
            )}
            {candidate.officialUrl && (
              <CandidateLink
                href={candidate.officialUrl}
                label="公式ホームページ"
                mobileLabel="公式サイト"
                candidateName={candidate.name}
                tone="subtle"
              />
            )}
            {candidate.otherLinks?.map((link) => (
              <CandidateLink
                key={`${link.name}-${link.url}`}
                href={link.url}
                label={link.name}
                candidateName={candidate.name}
              />
            ))}
          </div>
        )}
        {socialLinks.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1 md:mt-4 md:gap-2">
            {socialLinks.map(({ key, name, iconPath }) => (
              <a
                key={key}
                href={candidate.socialLinks?.[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${candidate.name}の${name}（外部サイト）`}
                title={`${candidate.name}の${name}`}
                className="inline-flex size-11 items-center justify-center rounded-lg border border-mirai-border text-sm text-mirai-text transition-colors hover:border-primary-accent hover:bg-mirai-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent md:h-auto md:w-auto md:gap-2 md:px-3 md:py-2"
              >
                <Image src={iconPath} alt="" width={20} height={20} />
                <span className="hidden md:inline">{name}</span>
                <ExternalLink
                  className="hidden h-3.5 w-3.5 md:block"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        )}
      </article>
    </li>
  );
}

function CandidateLink({
  href,
  label,
  mobileLabel,
  candidateName,
  tone = "default",
}: {
  href: string;
  label: string;
  mobileLabel?: string;
  candidateName: string;
  tone?: "default" | "subtle";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${candidateName}の${label}（外部サイト）`}
      className={`inline-flex min-h-11 min-w-0 items-center justify-center gap-2 rounded-lg border px-2 py-2 text-center text-xs font-bold leading-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 md:px-4 md:text-sm ${tone === "subtle" ? "border-election-official-border bg-election-official-bg text-election-official-text hover:bg-election-official-hover focus-visible:outline-election-official-text" : "border-primary-accent bg-mirai-surface text-primary-accent hover:bg-mirai-surface-light focus-visible:outline-primary-accent"}`}
    >
      <span className="min-w-0 break-words md:hidden">
        {mobileLabel ?? label}
      </span>
      <span className="hidden md:inline">{label}</span>
      <ExternalLink className="hidden h-4 w-4 shrink-0 md:block" aria-hidden />
    </a>
  );
}

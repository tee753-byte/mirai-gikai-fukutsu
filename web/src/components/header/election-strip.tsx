import { ArrowRight, Vote } from "lucide-react";
import Link from "next/link";

const ELECTION_PAGE_PATH = "/election/2026";

/**
 * ヘッダーの下に付ける、市議選の期間限定の案内帯。
 * 市議選があることと、特設ページがあることを、どのページからでも分かるようにする。
 *
 * ヘッダーの中にボタンとして入れる案もあったが、スマホのトップページや
 * 幅1000〜1100pxでは、ヘッダーの横幅にもう余白が無かった（2026-11-16に実測）。
 * そのため、どの幅でも同じように出せる帯にしている。
 *
 * 表示期間は isElectionStripVisible（設定 showElection2026Banner と日付）で決める。
 * 帯の高さ（h-8）を変えたら、main-layout.tsx の上の余白と、ページ内リンクで
 * 飛んだときの余白（scroll-mt-32）も合わせて直すこと。
 */
export function ElectionStrip({ pathname }: { pathname: string }) {
  const isCurrent = pathname === ELECTION_PAGE_PATH;

  if (isCurrent) {
    // 特設ページを開いているときは淡い色にして、今いる場所を示す
    return (
      <div
        aria-current="page"
        className="flex h-8 rounded-b-2xl items-center justify-center gap-1.5 bg-mirai-gradient-start text-xs font-bold text-primary-accent"
      >
        <Vote className="h-4 w-4 shrink-0" aria-hidden />
        福津市議選2026 投票ガイドを表示しています
      </div>
    );
  }

  return (
    <Link
      href={ELECTION_PAGE_PATH}
      className="group flex h-8 rounded-b-2xl items-center justify-center gap-1.5 bg-primary-accent px-3 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-accent"
    >
      <Vote className="h-4 w-4 shrink-0" aria-hidden />
      <span className="sm:hidden">12/27（日）福津市議選</span>
      <span className="hidden sm:inline">
        12月27日（日）は福津市議会議員選挙
      </span>
      <span className="ml-1 inline-flex items-center gap-0.5 rounded-full bg-mirai-badge-yellow px-2.5 py-0.5 text-sm font-extrabold text-primary-accent transition-colors group-hover:bg-mirai-highlight">
        特集を見る
        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
      </span>
    </Link>
  );
}

import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import {
  COUNCIL_MEMBER_PROFILES,
  MEMBER_PROFILE_SOURCE_DATE,
} from "@/features/council-members/shared/member-profiles";
import { ELECTION_2026 } from "../../shared/election-2026";
import {
  FOLD_CHEVRON_CLASS,
  FOLD_CONTENT_CLASS,
  FOLD_DETAILS_CLASS,
  FOLD_SUMMARY_CLASS,
} from "./page-parts";

/**
 * このサイトに載せている一般質問の記録が、どの定例会の分までか。
 * 記録を開く前に「全部そろっている」と思われないよう、一覧の前に出す。
 * 定例会の一般質問を追加したら更新する。
 */
const RECORDS_THROUGH_LABEL = "令和8年9月定例会";

/**
 * 2026年12月8日の自主解散前に在籍した議員について、議会の記録への入口を並べる。
 *
 * 中立性の決まり（設計書4章の5・5章）:
 * - 五十音順で並べる。回数の多い順に並べ替えたり、数を出したりしない
 * - 全員に同じ1文・同じ形のリンクだけを出す。会派・党派・当選回数も出さない
 *   （候補者カードとは別のまとまりにして、記録のある現職だけ情報が増えないようにする）
 * - 立候補するかどうかとは関係のない一覧であることを明記する
 */
export function MemberRecordsList() {
  const members = [...COUNCIL_MEMBER_PROFILES].sort((a, b) =>
    a.kana.localeCompare(b.kana, "ja")
  );

  return (
    <div>
      <p className="text-sm leading-relaxed text-mirai-text-secondary">
        令和5年1月24日からの任期に在籍した議員{members.length}
        人について、このサイトに載せている一般質問・登壇の記録を見られます。どの議員も同じ基準で載せています。
      </p>
      <p className="mt-2 rounded-lg border border-mirai-border bg-mirai-surface-light px-3 py-2 text-xs leading-relaxed text-mirai-text-secondary">
        ※福津市議会は2026年12月8日に自主解散しました。以下は解散前の議員名簿にもとづく在任中の記録です。解散の議決結果は、市議会の公式発表を確認してから出典を追記します。
      </p>
      <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
        載せている記録は{RECORDS_THROUGH_LABEL}
        の分までです。それより後の定例会の分は、まだ載っていません。
      </p>
      {members.length !== ELECTION_2026.seats && (
        <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
          議員の定数は{ELECTION_2026.seats}
          人ですが、解散前の市の議員名簿（{MEMBER_PROFILE_SOURCE_DATE}
          更新）に載っていた議員は{members.length}人です。
        </p>
      )}
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        この一覧は、解散前の議員名簿にもとづくもので、今回の選挙に立候補するかどうかとは関係ありません。五十音順に並べています。
      </p>
      {/*
        一覧は折りたたんでおく。告示前に現職だけが大きく並ぶと露出の差に見えるうえ、
        スマホではページが長くなるため（2026-11、Codexレビューで指摘）
      */}
      <details className={`mt-4 ${FOLD_DETAILS_CLASS}`}>
        <summary className={FOLD_SUMMARY_CLASS}>
          解散前の議員{members.length}人の記録を開く
          <ChevronDown className={FOLD_CHEVRON_CLASS} aria-hidden />
        </summary>
        <ul
          className={`grid grid-cols-1 gap-2 px-3 pb-3 sm:grid-cols-2 lg:grid-cols-3 ${FOLD_CONTENT_CLASS}`}
        >
          {members.map((m) => (
            <li key={m.slug}>
              <Link
                href={`/questions/members/${encodeURIComponent(m.slug)}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-mirai-border bg-white px-4 py-3 hover:border-primary transition-colors"
              >
                <span>
                  <span className="block font-bold text-mirai-text">
                    {m.name}
                  </span>
                  <span className="block text-xs text-mirai-text-secondary">
                    {m.kana}
                  </span>
                </span>
                <span className="inline-flex shrink-0 items-center gap-0.5 text-xs text-mirai-text-secondary">
                  議会での記録
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

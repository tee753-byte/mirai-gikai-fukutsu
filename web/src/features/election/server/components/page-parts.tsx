import { ChevronDown, ExternalLink } from "lucide-react";
import type { ReactNode } from "react";

/**
 * 選挙特設ページの部品（章の枠・まとまりの小見出し・折りたたみ・外部リンク）。
 * どの章も同じ見た目にそろえるため、ここにまとめている。
 */

/**
 * 章のまとまりを示す小見出し。「投票する」「候補者を知る」「データを見る」の
 * 違いが、読み進めながら分かるようにする（色は区別のためだけで、意味は持たせない）
 */
export function GroupLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 flex items-center gap-2 px-1 text-sm font-bold text-primary-accent">
      <span aria-hidden className="h-4 w-1 rounded-full bg-primary-accent" />
      {children}
    </p>
  );
}

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      // 固定ヘッダー・案内帯の下に見出しが隠れないよう、飛んだときの余白を取る。
      // 文章は読みやすい幅（680px）に抑え、表とグラフだけ横いっぱいに使う
      className="scroll-mt-32 rounded-xl bg-white px-5 py-6 sm:px-6 [&>p]:max-w-[680px] [&>ul]:max-w-[680px]"
    >
      <h2 id={`${id}-title`} className="mb-3 text-lg font-bold text-mirai-text">
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * 折りたたみの見た目。押せることが分かるよう、マウスを乗せると枠と背景の色が変わり、
 * 矢印が少し下に動く。マウスの無いスマホ向けに、タップした瞬間に背景が色づき、
 * 開いている間は枠の色を保ち、中身はふわっと出す。
 * 1か所だけ目立たないよう、ページ内の折りたたみはすべてこれを使う（2026-11）。
 */
export const FOLD_DETAILS_CLASS =
  "group rounded-lg border border-mirai-border transition-colors hover:border-primary-accent open:border-primary-accent";
export const FOLD_SUMMARY_CLASS =
  "flex cursor-pointer list-none items-center justify-between gap-2 rounded-lg px-4 py-3 font-bold text-mirai-text transition-colors group-hover:bg-mirai-surface active:bg-mirai-surface [&::-webkit-details-marker]:hidden";
/** 開いた中身に付ける。動きを減らす設定の端末では動かさない */
export const FOLD_CONTENT_CLASS =
  "animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none";
export const FOLD_CHEVRON_CLASS =
  "h-5 w-5 shrink-0 text-mirai-text-secondary transition-transform group-hover:translate-y-0.5 group-hover:text-primary-accent group-open:rotate-180";

/** 「詳しく見る」で開く折りたたみ。長い表や補足をここに入れる */
export function Fold({
  summary,
  children,
}: {
  summary: string;
  children: ReactNode;
}) {
  return (
    <details className={`mt-6 ${FOLD_DETAILS_CLASS}`}>
      <summary className={`text-sm ${FOLD_SUMMARY_CLASS}`}>
        {summary}
        <ChevronDown className={FOLD_CHEVRON_CLASS} aria-hidden />
      </summary>
      <div className={`px-4 pb-4 ${FOLD_CONTENT_CLASS}`}>{children}</div>
    </details>
  );
}

export function ExtLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-0.5 text-mirai-link underline underline-offset-2"
    >
      {children}
      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden />
    </a>
  );
}

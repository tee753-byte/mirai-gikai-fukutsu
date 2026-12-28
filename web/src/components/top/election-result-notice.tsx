import { ArrowRight } from "lucide-react";
import Link from "next/link";

/** 投票終了後の結果ページへの入口。ほかの議会情報より目立たせないお知らせ形式。 */
export function ElectionResultNotice() {
  return (
    <section aria-labelledby="election-result-notice-title">
      <h2
        id="election-result-notice-title"
        className="mb-2 text-sm font-bold text-mirai-text"
      >
        お知らせ
      </h2>
      <Link
        href="/election/2026"
        className="flex flex-col gap-2 rounded-lg border border-mirai-border bg-white px-4 py-3 transition-colors hover:border-primary-accent sm:flex-row sm:items-center sm:gap-4"
      >
        <time
          dateTime="2026-12-27"
          className="shrink-0 text-xs tabular-nums text-mirai-text-secondary"
        >
          2026年12月27日
        </time>
        <span className="flex flex-1 items-center justify-between gap-3 text-sm text-mirai-text">
          <span>
            福津市議会議員選挙の投開票が行われました。開票結果と候補者情報を掲載しています。
          </span>
          <ArrowRight
            className="h-4 w-4 shrink-0 text-primary-accent"
            aria-hidden
          />
        </span>
      </Link>
    </section>
  );
}

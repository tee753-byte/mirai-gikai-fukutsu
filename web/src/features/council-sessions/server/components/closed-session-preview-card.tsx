import "server-only";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CouncilSession } from "../../shared/types";
import type { SessionPreviewData } from "../data/session-preview-data";

type ClosedSessionPreviewCardProps = {
  session: CouncilSession;
  preview: SessionPreviewData;
};

/** 閉会後の会期はトップで短く案内し、詳しい記録へつなぐ。 */
export function ClosedSessionPreviewCard({
  session,
  preview,
}: ClosedSessionPreviewCardProps) {
  return (
    <section
      aria-labelledby="closed-session-preview-title"
      className="rounded-xl border border-mirai-border bg-white px-5 py-4"
    >
      <p className="text-xs font-bold text-mirai-text-secondary">
        終了した会期
      </p>
      <h2
        id="closed-session-preview-title"
        className="mt-1 text-lg font-bold text-mirai-text"
      >
        {session.name}
      </h2>
      <p className="mt-2 text-sm text-mirai-text-secondary">
        {preview.headline}
      </p>
      <p className="mt-1 text-xs text-mirai-text-secondary">
        会期日程・一般質問・議案等一覧を掲載。議決結果は確認でき次第追記します。
      </p>
      <Link
        href={`/sessions/${session.slug}/preview`}
        className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-primary-accent hover:underline"
      >
        詳しい記録を見る
        <ArrowRight className="h-4 w-4" aria-hidden />
      </Link>
    </section>
  );
}

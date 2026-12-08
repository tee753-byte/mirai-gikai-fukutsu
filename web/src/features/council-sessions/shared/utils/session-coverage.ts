import type { SessionSummary } from "../types";

/** 会議録と賛否表は異なる順序で公開・反映される。 */
export function sessionCoverageLabel(summary: SessionSummary): string {
  if (summary.hasMinutes && summary.hasMemberVotes) {
    return "会議録と議員別の賛否まで反映済み";
  }
  if (summary.hasMemberVotes) {
    return "議決結果と議員別の賛否を掲載。会議録の内容は確認後に追加します";
  }
  if (summary.hasMinutes) {
    return "会議録まで反映済み。議員別の賛否は、市議会だよりを確認後に追加します";
  }
  return "議決結果まで掲載。討論と議員別の賛否は、公式資料を確認後に追加します";
}

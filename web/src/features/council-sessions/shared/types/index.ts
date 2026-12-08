export type CouncilSession = {
  id: string;
  name: string;
  slug: string | null;
  council_url: string | null;
  start_date: string;
  end_date: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

/** 会期一覧カードに出す簡易集計（議会ごとのまとめページ用） */
export type SessionSummary = {
  billCount: number;
  splitVoteCount: number;
  generalQuestionsCount: number;
  /**
   * 会議録まで入っているか。
   * 会議録は議会が終わってから公開され、反映後に提案理由の説明・討論・
   * 採決の方法を載せられる。
   * 採決の方法（vote_method）は会議録にしか記録がないので、それを目印にする。
   */
  hasMinutes: boolean;
  /**
   * 議員別の賛否まで入っているか。
   * 賛否は市議会だよりの一覧表から取得する。会議録より先に反映される場合もある。
   */
  hasMemberVotes: boolean;
};

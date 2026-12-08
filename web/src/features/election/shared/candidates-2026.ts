/**
 * 2026年市議選の立候補者（告示日に選挙管理委員会が発表したもの）。
 *
 * 告示日（12月20日）より前は空のまま。発表を確認したら、全員を同じ項目で、
 * 発表の順に入れる（設計書4-2）。こちらで項目を足したり、一部の人だけ
 * 情報を増やしたりしない。写真は使わない。
 *
 * 空のあいだは、時期に応じて「告示前」「掲載準備中」の文面を出す
 * （candidates-section.tsx）。
 */
export type CandidateStatus = "現職" | "新人" | "元職";

export type Candidate2026 = {
  /** 選管の発表の順（並び順の根拠） */
  order: number;
  name: string;
  kana: string;
  age: number;
  status: CandidateStatus;
  /** 所属（党派）。選管の発表どおり。無所属なら "無所属" */
  party: string;
  occupation: string;
  /** 現職のとき、このサイトの議員ページのslug（議会での記録へのリンク） */
  memberSlug?: string;
  /** 本人の公式サイト。全員同じ手順で確認できたものだけ。未確認は null */
  officialUrl: string | null;
};

/** 発表を確認した日（告示日以降に入れる） */
export const CANDIDATES_2026_CHECKED_DATE: string | null = null;

/** 出典（選管の発表ページ）。告示日以降に入れる */
export const CANDIDATES_2026_SOURCE_URL: string | null = null;

export const CANDIDATES_2026: Candidate2026[] = [];

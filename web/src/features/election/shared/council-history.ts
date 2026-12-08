/**
 * 2021年より前の市議選の投票率（市議選特設ページ用）。
 *
 * 市の「過去の開票結果」は令和3年以降しか載っていないため、福津市議会の
 * 「議会だより」第70号（令和4年9月1日発行）3ページの特集
 * 「データから見る福津市議会のこれまで」の数字を手で書き写している（2026-11-16確認）。
 * 議会だよりの値は小数第1位まで。選挙情報サイトの値（2010年 51.22%）とは
 * 食い違うが、公式の広報誌である議会だよりの値を使う。
 */

export const COUNCIL_HISTORY_SOURCE = {
  label: "福津市議会「議会だより」第70号（令和4年9月1日発行）3ページ",
  url: "https://www.city.fukutsu.lg.jp/material/files/group/20/02-03gikadayori70.pdf",
} as const;

export type PastCouncilTurnout = {
  /** 投票の年月（議会だよりに日付までは書かれていない） */
  yearMonth: string;
  label: string;
  /** 投票率（%）。小数第1位まで */
  rate: number;
};

/** 投票の古い順 */
export const PAST_COUNCIL_TURNOUT: PastCouncilTurnout[] = [
  { yearMonth: "2006-12", label: "2006年12月", rate: 60.0 },
  { yearMonth: "2010-12", label: "2010年12月", rate: 52.2 },
  { yearMonth: "2014-12", label: "2014年12月", rate: 47.1 },
  { yearMonth: "2019-01", label: "2019年1月", rate: 51.6 },
];

/** 2019年1月の市議選の有権者数・投票者数（議会だより本文より） */
export const COUNCIL_2019_COUNTS = { eligible: 51_875, voters: 26_774 };

/**
 * 2019年1月の市議選の年代別投票率（%）。並びは AGE_GROUPS と同じ
 * （議会だよりの「10代」はサイトの「18-19歳」、「80代以上」は「80歳以上」にあたる）。
 */
export const COUNCIL_2019_AGE_RATES = [
  42.2, 27.4, 38.5, 46.0, 53.5, 66.9, 72.4, 48.8,
] as const;

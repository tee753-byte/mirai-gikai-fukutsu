/**
 * 福津市の投票率の推移（市議選特設ページ用）。
 *
 * 出典は福津市選挙管理委員会の公表資料（各選挙の開票結果ページと年代別投票状況表）。
 * 全投票区・全年代を同じ基準で並べた集計だけを掲載する。
 *
 * 手で数字を書き換えない。元データを直したら書き出し直す。
 */

export type ElectionType =
  | "local_mayor"
  | "local_council"
  | "national_house"
  | "national_upper_house";

export type ElectionSummary = {
  id: string;
  /** 投票日 */
  date: string;
  name: string;
  type: ElectionType;
  typeLabel: string;
  /** 当日有権者数 */
  eligible: number;
  /** 投票者数 */
  voters: number;
  /** 市が公表している投票率（%） */
  rate: number;
  /** 投票した人のうち期日前投票を使った人の割合。年代別資料が無い選挙は null */
  earlyShare: number | null;
  /** 市の開票結果ページ */
  url: string;
};

/** 当日有権者数（el）と投票者数（v） */
export type TurnoutCount = { el: number; v: number };

export const TURNOUT_SOURCE_DATE = "2026-09-22";

export const AGE_GROUPS = [
  "18-19歳",
  "20代",
  "30代",
  "40代",
  "50代",
  "60代",
  "70代",
  "80歳以上",
] as const;

/** 投票日の古い順 */
export const ELECTION_SUMMARIES: ElectionSummary[] = [
  {
    id: "E2021-02-07_mayor",
    date: "2021-02-07",
    name: "福津市長選挙",
    type: "local_mayor",
    typeLabel: "市長選挙",
    eligible: 53471,
    voters: 27044,
    rate: 50.58,
    earlyShare: 0.3184,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/10417.html",
  },
  {
    id: "E2022-12-25_council",
    date: "2022-12-25",
    name: "福津市議会議員一般選挙",
    type: "local_council",
    typeLabel: "市議会議員選挙",
    eligible: 54154,
    voters: 20047,
    rate: 37.02,
    earlyShare: 0.3599,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/11743.html",
  },
  {
    id: "E2024-10-27_house_rep",
    date: "2024-10-27",
    name: "衆議院議員総選挙（小選挙区）",
    type: "national_house",
    typeLabel: "衆議院議員選挙",
    eligible: 54889,
    voters: 30570,
    rate: 55.69,
    earlyShare: 0.4064,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/16606.html",
  },
  {
    id: "E2025-02-09_mayor",
    date: "2025-02-09",
    name: "福津市長選挙",
    type: "local_mayor",
    typeLabel: "市長選挙",
    eligible: 54543,
    voters: 23936,
    rate: 43.88,
    earlyShare: 0.3173,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/17200.html",
  },
  {
    id: "E2025-07-20_house_councillors",
    date: "2025-07-20",
    name: "第27回参議院議員通常選挙（福岡県選挙区）",
    type: "national_upper_house",
    typeLabel: "参議院議員選挙",
    eligible: 55070,
    voters: 32389,
    rate: 58.81,
    earlyShare: 0.4619,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/18061.html",
  },
  {
    id: "E2026-02-08_house_rep",
    date: "2026-02-08",
    name: "第51回衆議院議員総選挙（小選挙区）",
    type: "national_house",
    typeLabel: "衆議院議員選挙",
    eligible: 55208,
    voters: 32315,
    rate: 58.53,
    earlyShare: null,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/19049.html",
  },
  {
    id: "E2026-12-27_council",
    date: "2026-12-27",
    name: "福津市議会議員一般選挙",
    type: "local_council",
    typeLabel: "市議会議員選挙",
    eligible: 55099,
    voters: 20510,
    rate: 37.22,
    earlyShare: null,
    url: "https://www.city.fukutsu.lg.jp/shisei/senkyo/21610.html",
  },
];

/** 年代別。並びは AGE_GROUPS と同じ。年代別資料が公表されている選挙だけ */
export const TURNOUT_BY_AGE: Record<string, TurnoutCount[]> = {
  "E2021-02-07_mayor": [
    { el: 1036, v: 408 },
    { el: 5175, v: 1505 },
    { el: 8743, v: 3530 },
    { el: 9300, v: 4306 },
    { el: 6970, v: 3653 },
    { el: 8031, v: 5068 },
    { el: 8499, v: 5930 },
    { el: 5717, v: 2644 },
  ],
  "E2022-12-25_council": [
    { el: 1082, v: 256 },
    { el: 5075, v: 838 },
    { el: 8504, v: 2087 },
    { el: 9642, v: 2896 },
    { el: 7490, v: 2801 },
    { el: 7587, v: 3883 },
    { el: 8601, v: 4923 },
    { el: 6173, v: 2363 },
  ],
  "E2024-10-27_house_rep": [
    { el: 1088, v: 499 },
    { el: 5190, v: 1820 },
    { el: 8137, v: 3908 },
    { el: 9986, v: 5271 },
    { el: 8108, v: 4764 },
    { el: 7211, v: 4929 },
    { el: 8659, v: 6205 },
    { el: 6478, v: 3170 },
  ],
  "E2025-02-09_mayor": [
    { el: 1105, v: 381 },
    { el: 5066, v: 1178 },
    { el: 7989, v: 3083 },
    { el: 9972, v: 4296 },
    { el: 8112, v: 3625 },
    { el: 7173, v: 3834 },
    { el: 8640, v: 5027 },
    { el: 6486, v: 2512 },
  ],
  "E2025-07-20_house_councillors": [
    { el: 1142, v: 553 },
    { el: 5206, v: 2494 },
    { el: 8008, v: 4703 },
    { el: 10019, v: 5776 },
    { el: 8300, v: 5142 },
    { el: 7167, v: 4859 },
    { el: 8692, v: 5988 },
    { el: 6502, v: 2867 },
  ],
};

/** 投票区別（第1〜第13投票区の順）。name はその選挙のときの投票所名 */
export const TURNOUT_BY_PRECINCT: Record<
  string,
  (TurnoutCount & { name: string })[]
> = {
  "E2021-02-07_mayor": [
    { el: 5539, v: 2988, name: "福津市役所本館" },
    { el: 2887, v: 1355, name: "福間会館" },
    { el: 3473, v: 1780, name: "福間小学校体育館" },
    { el: 4734, v: 2037, name: "福間中学校体育館" },
    { el: 8742, v: 4112, name: "福間南小学校体育館" },
    { el: 2282, v: 1156, name: "上西郷郷づくり交流センター" },
    { el: 5948, v: 3454, name: "神興東小学校体育館" },
    { el: 3667, v: 1757, name: "神興小学校体育館" },
    { el: 2364, v: 1384, name: "福津市中央公民館" },
    { el: 3977, v: 2107, name: "津屋崎行政センター" },
    { el: 3227, v: 1557, name: "津屋崎小学校多目的ホール" },
    { el: 5653, v: 2807, name: "宮司公民館" },
    { el: 978, v: 550, name: "勝浦郷づくり交流センター" },
  ],
  "E2022-12-25_council": [
    { el: 5511, v: 2286, name: "福津市役所本館" },
    { el: 2874, v: 976, name: "福間会館" },
    { el: 3585, v: 1115, name: "福間小学校体育館" },
    { el: 4824, v: 1514, name: "福間中学校図書室" },
    { el: 9066, v: 2844, name: "福間南小学校体育館" },
    { el: 2245, v: 967, name: "上西郷郷づくり交流センター" },
    { el: 5941, v: 2451, name: "神興東小学校体育館" },
    { el: 3679, v: 1400, name: "神興郷づくり交流センター" },
    { el: 2350, v: 1021, name: "福津市中央公民館" },
    { el: 3976, v: 1634, name: "津屋崎行政センター" },
    { el: 3351, v: 1223, name: "津屋崎小学校体育館" },
    { el: 5800, v: 2145, name: "宮司公民館" },
    { el: 952, v: 471, name: "勝浦郷づくり交流センター" },
  ],
  "E2024-10-27_house_rep": [
    { el: 5575, v: 3533, name: "福津市役所本館" },
    { el: 2907, v: 1626, name: "福間会館" },
    { el: 3610, v: 1968, name: "福間小学校体育館" },
    { el: 4942, v: 2538, name: "福間中学校図書室" },
    { el: 9303, v: 5128, name: "福間南小学校体育館" },
    { el: 2279, v: 1186, name: "上西郷郷づくり交流センター" },
    { el: 5875, v: 3652, name: "神興東小学校体育館" },
    { el: 3603, v: 1909, name: "神興郷づくり交流センター" },
    { el: 2443, v: 1556, name: "福津市中央公民館" },
    { el: 3944, v: 2077, name: "津屋崎郷づくり交流センター" },
    { el: 3450, v: 1690, name: "津屋崎小学校体育館" },
    { el: 6000, v: 3244, name: "宮司コミュニティセンター" },
    { el: 926, v: 459, name: "勝浦郷づくり交流センター" },
  ],
  "E2025-02-09_mayor": [
    { el: 5507, v: 2679, name: "福津市役所本館" },
    { el: 2897, v: 1209, name: "福間会館" },
    { el: 3591, v: 1638, name: "福間小学校体育館" },
    { el: 4899, v: 1895, name: "福間中学校図書室" },
    { el: 9248, v: 4033, name: "福間南小学校体育館" },
    { el: 2281, v: 1006, name: "上西郷郷づくり交流センター" },
    { el: 5853, v: 2978, name: "神興東小学校体育館" },
    { el: 3581, v: 1413, name: "神興郷づくり交流センター" },
    { el: 2425, v: 1219, name: "福津市中央公民館" },
    { el: 3945, v: 1707, name: "津屋崎郷づくり交流センター" },
    { el: 3427, v: 1243, name: "津屋崎小学校体育館" },
    { el: 5969, v: 2566, name: "宮司コミュニティセンター" },
    { el: 920, v: 350, name: "勝浦郷づくり交流センター" },
  ],
  "E2025-07-20_house_councillors": [
    { el: 5573, v: 3683, name: "福津市役所本館" },
    { el: 2933, v: 1739, name: "福間会館" },
    { el: 3604, v: 2131, name: "福間小学校体育館" },
    { el: 4944, v: 2768, name: "福間中学校図書室" },
    { el: 9345, v: 5554, name: "福間南小学校体育館" },
    { el: 2277, v: 1242, name: "上西郷郷づくり交流センター" },
    { el: 5890, v: 3740, name: "神興東小学校体育館" },
    { el: 3594, v: 1987, name: "神興郷づくり交流センター" },
    { el: 2419, v: 1564, name: "福津市中央公民館" },
    { el: 3995, v: 2182, name: "津屋崎郷づくり交流センター" },
    { el: 3468, v: 1818, name: "津屋崎小学校体育館" },
    { el: 6081, v: 3556, name: "宮司コミュニティセンター" },
    { el: 913, v: 418, name: "勝浦郷づくり交流センター" },
  ],
};

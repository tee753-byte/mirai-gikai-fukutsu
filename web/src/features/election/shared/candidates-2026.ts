import { buildPublishedCandidates } from "./utils/build-published-candidates";

/**
 * 2026年市議選の立候補者（告示日に選挙管理委員会が発表したもの）。
 *
 * 告示日（12月20日）より前は空のまま。発表を確認したら、全員を同じ項目で、
 * 発表の順に全員を入れる（設計書4-2）。基本情報は全員同じ項目で扱い、
 * 外部リンクは選挙ドットコムの本人ページに掲載された媒体だけを追加する。
 * Threadsは例外として、本人のアカウントと確認できたものを追加する。
 * 写真は使わない。
 * 候補者を追加するときは、下の publicationStatus を "published" にし、
 * 出典URL・最終更新日時も同時に記入する。欠けると型チェックで検知できる。
 *
 * 空のあいだは、時期に応じて「告示前」「掲載準備中」の文面を出す
 * （candidates-section.tsx）。
 */
export type CandidateStatus = "前職" | "元職" | "新人";
type HttpsUrl = `https://${string}`;

/** 上記の掲載基準で確認できた本人の媒体だけを入れる。未確認は省略する。 */
export type CandidateSocialLinks = Partial<
  Record<
    "x" | "instagram" | "facebook" | "threads" | "youtube" | "tiktok" | "line",
    HttpsUrl
  >
>;

export type Candidate2026 = {
  /** 氏名変更などがあっても変えない一意のID */
  id: string;
  /** 選管の発表の順（並び順の根拠） */
  order: number;
  name: string;
  /** 選管一覧に区分はなく、確認できない場合は省略する */
  status?: CandidateStatus;
  /** 所属（党派）。選管の発表どおり。無所属なら "無所属" */
  party: string;
  /** 市選挙管理委員会の確定開票結果 */
  votes: number;
  result: "当選" | "落選";
  /** 本人の公式サイトと選挙ドットコムの本人ページは別に管理する */
  officialUrl?: HttpsUrl;
  electionDotComUrl?: HttpsUrl;
  socialLinks?: CandidateSocialLinks;
  /** 上記以外の公式媒体。例：note。媒体名とURLを対で登録する */
  otherLinks?: { name: string; url: HttpsUrl }[];
};

/** 告示前の参考情報。正式な立候補者データとは分けて管理する。 */
export type ProspectiveCandidate2026 = Omit<
  Candidate2026,
  "party" | "status" | "votes" | "result"
> & {
  party?: string;
  status?: CandidateStatus;
};

/** 選挙ドットコムの「予想される顔ぶれ」（2026年12月18日確認）。五十音順。 */
export const PROSPECTIVE_CANDIDATES_2026: ProspectiveCandidate2026[] = [
  {
    id: "ishida-manami",
    order: 1,
    name: "石田 まなみ",
    party: "社会民主党",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/168501",
    socialLinks: {
      facebook: "https://www.facebook.com/manami.51016",
      x: "https://x.com/manami51016",
      line: "https://line.me/R/ti/p/@492dbcqu",
      instagram: "https://www.instagram.com/manami.ishida1972",
      tiktok: "https://www.tiktok.com/@manami_ishi",
      threads: "https://www.threads.com/@manami.ishida1972_yasu",
    },
  },
  {
    id: "ichiki-noriko",
    order: 2,
    name: "一木 のりこ",
    party: "公明党",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201652",
    socialLinks: {
      x: "https://x.com/noriko_ichiki",
      instagram: "https://www.instagram.com/noriko_ichiki",
      threads: "https://www.threads.com/@noriko_ichiki",
    },
  },
  {
    id: "ideguchi-tadanobu",
    order: 3,
    name: "いでぐち 忠信",
    party: "公明党",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/186077",
    socialLinks: {
      facebook: "https://www.facebook.com/tadanobu.ideguchi1",
      x: "https://twitter.com/ideguchi_t",
      instagram: "https://www.instagram.com/ideguchi_t",
      threads: "https://www.threads.com/@ideguchi_t",
    },
  },
  {
    id: "iwashita-yutaka",
    order: 4,
    name: "岩下 ゆたか",
    party: "日本共産党",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/186083",
    socialLinks: {
      facebook: "https://www.facebook.com/yutaka.iwashita.fukutsu",
      x: "https://x.com/yutaka_iwashita",
      instagram: "https://www.instagram.com/yutaka.iwashita.fukutsu",
      threads: "https://www.threads.com/@0615.yutaka",
    },
  },
  {
    id: "iwawaki-yuki",
    order: 5,
    name: "岩脇 ゆき",
    party: "参政党",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201564",
  },
  {
    id: "oyama-takayuki",
    order: 6,
    name: "大山 たかゆき",
    party: "無所属",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/186084",
    socialLinks: { x: "https://twitter.com/Taka19891116" },
  },
  {
    id: "saeki-miho",
    order: 7,
    name: "佐伯 美保",
    party: "無所属",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/186079",
    officialUrl: "https://saekimiho.com/",
    socialLinks: {
      facebook: "https://www.facebook.com/miho.saeki.94",
      x: "https://x.com/miho_saeki",
      youtube: "https://www.youtube.com/@saekimiho-2023",
      instagram: "https://www.instagram.com/miho_saeki_tp",
      threads: "https://www.threads.com/@miho_saeki_tp",
    },
  },
  {
    id: "toda-shinichi",
    order: 8,
    name: "戸田 進一",
    party: "日本共産党",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/139274",
    socialLinks: {
      facebook: "https://www.facebook.com/shinichi.toda.752",
      instagram: "https://www.instagram.com/todashinichi2026",
    },
  },
  {
    id: "toyoda-yuji",
    order: 9,
    name: "豊田 ゆうじ",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/200879",
    socialLinks: { instagram: "https://www.instagram.com/yujitoyoda_" },
  },
  {
    id: "nakano-kazumi",
    order: 10,
    name: "中野 かずみ",
    party: "ふくおか市民政治ネットワーク",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201653",
    socialLinks: {
      instagram: "https://www.instagram.com/kantyangaiku",
      threads: "https://www.threads.com/@kantyangaiku",
    },
  },
  {
    id: "nakamura-kiyotaka",
    order: 11,
    name: "中村 きよたか",
    party: "無所属",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/150780",
    socialLinks: {
      facebook: "https://www.facebook.com/kiyotaka.nakamura.33",
      youtube: "https://www.youtube.com/@mr.k.nakamura8631",
      instagram: "https://www.instagram.com/kiyotaka_nakamura",
    },
  },
  {
    id: "nagoya-koki",
    order: 12,
    name: "なごや 孝樹",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201575",
    officialUrl: "https://sites.google.com/view/nagoya-fukutsu/ホーム",
  },
  {
    id: "nishino-ryo",
    order: 13,
    name: "西野 りょう",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201304",
    socialLinks: {
      instagram: "https://www.instagram.com/ryo.nishino_fukutsu",
    },
  },
  {
    id: "noguchi-kentaro",
    order: 14,
    name: "のぐち 健太郎",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/199737",
    socialLinks: {
      facebook: "https://www.facebook.com/share/1WDjkHt7HJ/",
      instagram: "https://www.instagram.com/kentaronoguchi",
      threads: "https://www.threads.com/@kentaronoguchi",
    },
  },
  {
    id: "hata-hiroshi",
    order: 15,
    name: "はた ひろし",
    party: "無所属",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/168510",
    socialLinks: { facebook: "https://www.facebook.com/hiroshi.hata.33" },
  },
  {
    id: "hamada-takeshi",
    order: 16,
    name: "はまだ 孟士",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/201337",
    socialLinks: {
      line: "https://line.me/R/ti/p/@500jypsf",
      instagram: "https://www.instagram.com/politicswithcoffee.20261001",
    },
  },
  {
    id: "hamachi-katsuji",
    order: 17,
    name: "浜地 勝治",
    party: "無所属",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/200577",
    socialLinks: { x: "https://x.com/katsuji411217" },
  },
  {
    id: "hirakawa-takako",
    order: 18,
    name: "平川 たかこ",
    party: "国民民主党",
    status: "新人",
    electionDotComUrl: "https://go2senkyo.com/seijika/199736",
    socialLinks: {
      x: "https://x.com/TamiNPNL",
      line: "https://line.me/R/ti/p/@699duolt",
    },
  },
  {
    id: "yamamoto-yuhei",
    order: 19,
    name: "山本 ゆうへい",
    party: "無所属",
    status: "前職",
    electionDotComUrl: "https://go2senkyo.com/seijika/185859",
    officialUrl: "https://yamamotoyuhei.com/",
    socialLinks: {
      facebook: "https://www.facebook.com/profile.php?id=61597108950765",
      x: "https://twitter.com/yuhei_y_fukutsu",
      youtube: "https://www.youtube.com/channel/UCjIZ_H78zhXrv7ULeIt8EOw",
      instagram: "https://www.instagram.com/yuhei__yamamoto",
      tiktok: "https://www.tiktok.com/@yuhei__yamamoto",
      threads: "https://www.threads.com/@yuhei__yamamoto",
    },
  },
];

export type CandidatePublication2026 =
  | {
      publicationStatus: "preparing";
      sourceUrl: null;
      updatedAt: null;
      candidates: [];
    }
  | {
      publicationStatus: "published";
      /** 選管の発表ページ */
      sourceUrl: HttpsUrl;
      /** 一覧・リンクを最終確認した日時。例: "2026年12月20日 18:00" */
      updatedAt: string;
      /** 選管の届出順に全員を登録。リンクがなくても候補者を省略しない */
      candidates: Candidate2026[];
    };

export const CANDIDATES_2026_PUBLICATION: CandidatePublication2026 = {
  publicationStatus: "published",
  sourceUrl:
    "https://www.city.fukutsu.lg.jp/material/files/group/12/shigi_20261227_todokede.pdf",
  updatedAt: "2026年12月21日 11:18",
  candidates: buildPublishedCandidates(PROSPECTIVE_CANDIDATES_2026, [
    {
      id: "hirakawa-takako",
      order: 1,
      votes: 886,
      result: "当選",
      name: "平川 たかこ",
      party: "国民民主党",
      reuseExisting: true,
    },
    {
      id: "takayama-kenji",
      order: 2,
      votes: 1097,
      result: "当選",
      name: "高山 けんじ",
      party: "無所属",
      status: "前職",
      electionDotComUrl: "https://go2senkyo.com/seijika/168505",
    },
    {
      id: "saeki-miho",
      order: 3,
      votes: 1065,
      result: "当選",
      name: "佐伯 美保",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "oyama-takayuki",
      order: 4,
      votes: 819,
      result: "当選",
      name: "大山 たかゆき",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "hamada-takeshi",
      order: 5,
      votes: 1100,
      result: "当選",
      name: "はまだ 孟士",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "nakano-kazumi",
      order: 6,
      votes: 677,
      result: "当選",
      name: "中野 かずみ",
      party: "ふくおか市民政治ネットワーク",
      reuseExisting: true,
    },
    {
      id: "ideguchi-tadanobu",
      order: 7,
      votes: 1111,
      result: "当選",
      name: "いでぐち 忠信",
      party: "公明党",
      reuseExisting: true,
    },
    {
      id: "nagoya-koki",
      order: 8,
      votes: 629,
      result: "当選",
      name: "なごや 孝樹",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "noguchi-kentaro",
      order: 9,
      votes: 603,
      result: "落選",
      name: "のぐち 健太郎",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "hamachi-katsuji",
      order: 10,
      votes: 577,
      result: "落選",
      name: "はまち かつ治",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "iwashita-yutaka",
      order: 11,
      votes: 909,
      result: "当選",
      name: "岩下 ゆたか",
      party: "日本共産党",
      reuseExisting: true,
    },
    {
      id: "hata-hiroshi",
      order: 12,
      votes: 1113,
      result: "当選",
      name: "はた ひろし",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "ishida-manami",
      order: 13,
      votes: 841,
      result: "当選",
      name: "石田 まなみ",
      party: "社会民主党",
      reuseExisting: true,
    },
    {
      id: "ichiki-noriko",
      order: 14,
      votes: 1334,
      result: "当選",
      name: "一木 のりこ",
      party: "公明党",
      reuseExisting: true,
    },
    {
      id: "kuramoto-toshinori",
      order: 15,
      votes: 623,
      result: "落選",
      name: "くらもと 敏徳",
      party: "無所属",
      status: "前職",
      electionDotComUrl: "https://go2senkyo.com/seijika/186078",
    },
    {
      id: "iwawaki-yuki",
      order: 16,
      votes: 1144,
      result: "当選",
      name: "岩脇 ゆき",
      party: "参政党",
      reuseExisting: true,
    },
    {
      id: "hayashi-chiyo",
      order: 17,
      votes: 890,
      result: "当選",
      name: "林 チヨ",
      party: "無所属",
      status: "新人",
      electionDotComUrl: "https://go2senkyo.com/seijika/201853",
    },
    {
      id: "nishino-ryo",
      order: 18,
      votes: 821,
      result: "当選",
      name: "西野 りょう",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "toda-shinichi",
      order: 19,
      votes: 1738,
      result: "当選",
      name: "戸田 進一",
      party: "日本共産党",
      reuseExisting: true,
    },
    {
      id: "nakamura-kiyotaka",
      order: 20,
      votes: 864,
      result: "当選",
      name: "中村 きよたか",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "toyoda-yuji",
      order: 21,
      votes: 584,
      result: "落選",
      name: "豊田 ゆうじ",
      party: "無所属",
      reuseExisting: true,
    },
    {
      id: "yamamoto-yuhei",
      order: 22,
      votes: 855,
      result: "当選",
      name: "山本 ゆうへい",
      party: "無所属",
      reuseExisting: true,
    },
  ]),
};

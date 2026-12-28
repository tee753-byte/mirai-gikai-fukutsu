/**
 * 2026年12月の福津市議会議員選挙の基本情報（特設ページ /election/2026 用）。
 *
 * 載せるのは、市選挙管理委員会が公表した日程と、今回の期日前投票所。
 * 当日の投票所は区域によって異なるため、市のページへ案内する。
 *
 * 12月8日の自主解散については公式の議決結果の掲載待ち。
 * 選挙日程は市選挙管理委員会の発表にもとづき、変更があれば確認後に更新する。
 */

export const ELECTION_2026 = {
  name: "福津市議会議員一般選挙",
  /** 告示日（立候補の届出の日） */
  kokujiDate: "2026-12-20",
  earlyVotingStart: "2026-12-21",
  earlyVotingEnd: "2026-12-26",
  votingDate: "2026-12-27",
  seats: 18,
  /** 市選挙管理委員会の選挙ページ */
  sourceUrl: "https://www.city.fukutsu.lg.jp/shisei/senkyo/2027shigi.html",
} as const;

export const ELECTION_RESULTS_2026 = {
  sourceUrl: "https://www.city.fukutsu.lg.jp/shisei/senkyo/21610.html",
  updatedAt: "2026年12月28日",
} as const;

/**
 * 選挙の進み具合。ページの冒頭で「いまどの時期か」を出すのに使う。
 * 時期によってページの主役を入れ替える（設計書「時期対応型」の節）。
 */
export type ElectionPhase =
  | "before_kokuji"
  | "campaign"
  | "voting_day"
  | "after_voting";

/** 日本時間の今日を "YYYY-MM-DD" で返す（サーバーはUTCで動くため9時間ずらす） */
export function todayInJapan(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);
}

/** 2つの "YYYY-MM-DD" の日数差（to − from） */
export function daysBetween(from: string, to: string): number {
  const toUtc = (iso: string) => {
    const [y, m, d] = iso.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  return Math.round((toUtc(to) - toUtc(from)) / (24 * 60 * 60 * 1000));
}

export function getElectionPhase(today: string): ElectionPhase {
  if (today < ELECTION_2026.kokujiDate) return "before_kokuji";
  if (today < ELECTION_2026.votingDate) return "campaign";
  if (today === ELECTION_2026.votingDate) return "voting_day";
  return "after_voting";
}

/**
 * ヘッダー下の案内帯を出すか。期間限定の入口なので、投票日まで出して翌日から消す。
 * 設定（showElection2026Banner）で止めることもできる
 */
export function isElectionStripVisible(
  today: string,
  enabled: boolean
): boolean {
  return enabled && getElectionPhase(today) !== "after_voting";
}

/**
 * トップページの選挙バナーを、トピックスの直後へ上げる時期か。
 * 告示日から投票日までだけ上げ、それ以外は他の入口と同じ位置に置く
 * （選挙のためだけのサイトに見えないように。PROJECT_PRINCIPLES.md 1章）
 */
export function shouldRaiseElectionBanner(today: string): boolean {
  const phase = getElectionPhase(today);
  return phase === "campaign" || phase === "voting_day";
}

/** 今回の選挙について市選挙管理委員会が公表した期日前投票の時間 */
export const EARLY_VOTING_HOURS = "午前8時30分から午後8時まで";

/** 今回の選挙の期日前投票所。住所などの詳細は市の選挙案内にある */
export const EARLY_VOTING_PLACES = [
  "福津市役所別館1階大ホール",
  "津屋崎郷づくり交流センター大会議室",
] as const;

export const EARLY_VOTING_SOURCE_URL =
  "https://www.city.fukutsu.lg.jp/shisei/senkyo/2027shigi.html";

export const POLLING_PLACES_SOURCE_URL =
  "https://www.city.fukutsu.lg.jp/soshiki/somu/senkyo/shisei/1/seido/14274.html";

export const PAST_RESULTS_SOURCE_URL =
  "https://www.city.fukutsu.lg.jp/shisei/senkyo/past/index.html";

/**
 * 告示前後を通じて参考リンクとして案内する第三者メディアのページ。
 *
 * 告示前の顔ぶれは第三者情報として明示し、五十音順・同じ掲載基準で案内する。
 * 告示日以降、このサイトの候補者一覧は選管の発表に基づくものへ切り替える。
 *
 * 並び順は選挙ドットコムの「標準」につなぐ。標準は有料会員（ボネクタ）を優先し、
 * その中で情報発信に熱心な人を上に出す並び。50音順（?sort=k）も選べるが、発信を
 * していない人が名前の順で上に来るため、運営判断で標準にした（2026-11-18）。
 * 並び順がそのサイトの運用によることは、画面の注意書きで伝えている。
 */
export const ELECTION_DOT_COM_LIST_LINK = {
  url: "https://go2senkyo.com/local/senkyo/26009",
} as const;

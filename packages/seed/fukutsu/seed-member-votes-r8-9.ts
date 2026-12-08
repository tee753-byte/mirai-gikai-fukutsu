/** 令和8年9月定例会の議員別賛否。議会だより87号の賛否表を原本と照合して投入する。 */
import type { SupabaseClient } from "@supabase/supabase-js";
import votes from "./data/r8-9-votes.json" with { type: "json" };
import { findMemberParty } from "./members";

// biome-ignore lint/suspicious/noExplicitAny: seedスクリプト内でのみ使う簡易クライアント型
type Client = SupabaseClient<any, "public", any>;

const SOURCE_NOTE = "議会だより87号（令和8年12月1日発行）の賛否表より作成";

const TITLE_TO_BILL_NUMBER: Record<string, string> = {
  "令和８年度一般会計補正予算（第２号）": "議案第53号",
  "令和８年度国民健康保険事業特別会計補正予算（第１号）": "議案第54号",
  "令和８年度後期高齢者医療事業特別会計補正予算（第１号）": "議案第55号",
  "令和８年度介護保険事業特別会計補正予算（第２号）": "議案第56号",
  "令和８年度公共下水道事業会計補正予算（第１号）": "議案第57号",
  "令和７年度一般会計決算の認定": "認定第1号",
  "令和７年度国民健康保険事業特別会計決算の認定": "認定第2号",
  "令和７年度後期高齢者医療事業特別会計決算の認定": "認定第3号",
  "令和７年度介護保険事業特別会計決算の認定": "認定第4号",
  "令和７年度公共下水道事業会計決算の認定": "認定第5号",
  市立学校設置条例を改正: "議案第58号",
  工事請負変更契約を締結: "議案第61号",
  財産の取得: "議案第62号",
  津屋崎中学校区における子どもの安全確保および防犯体制強化を求める請願:
    "請願第1号",
  手数料条例及び印鑑条例を改正: "議案第59号",
  道路占用料条例等を改正: "議案第60号",
  福岡県政に対する信頼回復を求める決議: "発議第7号",
};

type VoteRow = {
  title: string;
  votes: Record<string, string | null>;
};

export async function seedMemberVotesR8_9(
  supabase: Client,
  sessionIds: string[]
): Promise<number> {
  const rows = votes as VoteRow[];
  if (
    rows.length !== Object.keys(TITLE_TO_BILL_NUMBER).length ||
    new Set(rows.map((row) => row.title)).size !== rows.length ||
    rows.some((row) => !TITLE_TO_BILL_NUMBER[row.title])
  ) {
    throw new Error("議会だより87号の案件と議案番号の対応を確認してください");
  }

  const { data: bills, error } = await supabase
    .from("bills")
    .select("id, bill_number")
    .in("bill_number", Object.values(TITLE_TO_BILL_NUMBER))
    .in("council_session_id", sessionIds);
  if (error) throw new Error(`Failed to fetch bills: ${error.message}`);
  const billIds = new Map(
    (bills ?? []).map((bill: { id: string; bill_number: string }) => [
      bill.bill_number,
      bill.id,
    ])
  );
  const missing = Object.values(TITLE_TO_BILL_NUMBER).filter(
    (number) => !billIds.has(number)
  );
  if (missing.length > 0) {
    throw new Error(`賛否の対象議案が見つかりません: ${missing.join(", ")}`);
  }

  const inserts = rows.flatMap((row) => {
    const billId = billIds.get(TITLE_TO_BILL_NUMBER[row.title]);
    if (!billId) throw new Error(`議案が見つかりません: ${row.title}`);
    if (Object.keys(row.votes).length !== 17 || row.votes["髙山賢二"] !== null) {
      throw new Error(`議員17人の賛否を確認してください: ${row.title}`);
    }
    return Object.entries(row.votes).map(([memberName, mark]) => {
      const vote =
        memberName === "髙山賢二"
          ? "chair"
          : mark === "賛成"
            ? "for"
            : mark === "反対"
              ? "against"
              : null;
      if (!vote) throw new Error(`想定外の賛否です: ${row.title} ${memberName}`);
      return {
        bill_id: billId,
        member_name: memberName,
        member_party: findMemberParty(memberName),
        vote,
        source_note: SOURCE_NOTE,
      };
    });
  });

  const { error: insertError } = await supabase
    .from("bill_member_votes")
    .insert(inserts);
  if (insertError) throw new Error(`Failed to insert votes: ${insertError.message}`);
  return inserts.length;
}

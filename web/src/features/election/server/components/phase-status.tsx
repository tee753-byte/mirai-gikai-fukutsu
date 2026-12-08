import {
  daysBetween,
  ELECTION_2026,
  getElectionPhase,
} from "../../shared/election-2026";
import { formatDateWithWeekday } from "../../shared/format";

/** 冒頭の「いまどの時期か」。日付から自動で切り替わる */
export function PhaseStatus({ today }: { today: string }) {
  const phase = getElectionPhase(today);
  const daysToVote = daysBetween(today, ELECTION_2026.votingDate);
  const daysToKokuji = daysBetween(today, ELECTION_2026.kokujiDate);

  const content = {
    before_kokuji: {
      badge: "現在は告示前",
      text: `投票日まで あと${daysToVote}日（告示日の${formatDateWithWeekday(ELECTION_2026.kokujiDate)}まで あと${daysToKokuji}日）`,
    },
    campaign: {
      badge: "選挙期間中",
      text: `投票日まで あと${daysToVote}日。${formatDateWithWeekday(ELECTION_2026.earlyVotingEnd)}までは期日前投票ができます`,
    },
    voting_day: {
      badge: "本日が投票日",
      text: "投票所は、郵送される入場券や市の一覧でご確認ください",
    },
    after_voting: {
      badge: "投票は終わりました",
      text: "開票結果は、福津市選挙管理委員会の発表をご確認ください",
    },
  }[phase];

  return (
    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
      <span className="rounded-full bg-primary-accent px-3 py-1 text-xs font-bold text-white">
        {content.badge}
      </span>
      <span className="text-sm font-bold text-mirai-text">{content.text}</span>
    </div>
  );
}

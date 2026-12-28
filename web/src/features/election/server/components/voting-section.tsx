import { Info } from "lucide-react";
import {
  EARLY_VOTING_HOURS,
  EARLY_VOTING_PLACES,
  POLLING_PLACES_SOURCE_URL,
} from "../../shared/election-2026";
import { ExtLink, Section } from "./page-parts";

/**
 * 「投票の方法」の章。
 *
 * 入場券の案内は、市の今回の選挙案内にもとづく。
 * 入場券が要ると誤解して投票をあきらめる人がいないよう、章の先頭に置く。
 */
export function VotingSection() {
  return (
    <Section id="voting" title="終了した投票・開票の方法（記録）">
      <div className="mb-5 max-w-[680px] rounded-lg border border-mirai-info-blue bg-mirai-surface-grouped px-4 py-3">
        <p className="flex items-center gap-1.5 text-sm font-bold text-mirai-text">
          <Info className="h-4 w-4 shrink-0" aria-hidden />
          入場券が届いていない・忘れた場合も投票できる案内でした
        </p>
        <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
          期日前投票では、入場券がない場合は投票所で書類に記入する案内でした。本人確認書類の持参も呼びかけられました。
        </p>
      </div>

      <h3 className="text-sm font-bold text-mirai-text">期日前投票</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        12月21日から26日に、市内のどちらの会場でも投票できました。時間は毎日
        {EARLY_VOTING_HOURS}でした。
      </p>
      <ul className="mt-2 list-disc pl-5 text-sm text-mirai-text-secondary">
        {EARLY_VOTING_PLACES.map((place) => (
          <li key={place}>{place}</li>
        ))}
      </ul>
      <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
        期日前投票では、ふくつミニバスを無料で利用できました。行きは入場券を提示し、帰りは投票所で受け取る乗車券を使う案内でした。
      </p>
      <h3 className="mt-5 text-sm font-bold text-mirai-text">開票</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        12月27日（日）21時から、ふくとぴあ健康プラザで行われました。
      </p>
      <h3 className="mt-5 text-sm font-bold text-mirai-text">投票日の投票所</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        住んでいる地域で決まっていました。郵送された入場券に書かれていたほか、
        <ExtLink href={POLLING_PLACES_SOURCE_URL}>市の投票所一覧</ExtLink>
        でも確認できました。
      </p>
    </Section>
  );
}

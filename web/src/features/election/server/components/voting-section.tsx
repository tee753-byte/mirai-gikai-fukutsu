import { Info } from "lucide-react";
import {
  EARLY_VOTING_HOURS,
  EARLY_VOTING_PLACES,
  EARLY_VOTING_SOURCE_URL,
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
    <Section id="voting" title="投票の方法">
      <div className="mb-5 max-w-[680px] rounded-lg border border-mirai-info-blue bg-mirai-surface-grouped px-4 py-3">
        <p className="flex items-center gap-1.5 text-sm font-bold text-mirai-text">
          <Info className="h-4 w-4 shrink-0" aria-hidden />
          入場券が届いていない・忘れたときも投票できます
        </p>
        <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
          期日前投票では、入場券がない場合は投票所で書類に記入します。運転免許証など本人確認書類の持参にご協力ください。
        </p>
      </div>

      <h3 className="text-sm font-bold text-mirai-text">期日前投票</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        市内のどちらの会場でも投票できます。時間は毎日
        {EARLY_VOTING_HOURS}です。
      </p>
      <ul className="mt-2 list-disc pl-5 text-sm text-mirai-text-secondary">
        {EARLY_VOTING_PLACES.map((place) => (
          <li key={place}>{place}</li>
        ))}
      </ul>
      <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
        期日前投票には、ふくつミニバスを無料で利用できます。行きは入場券を提示し、帰りは投票所で受け取る乗車券を使います。
      </p>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        出典：
        <ExtLink href={EARLY_VOTING_SOURCE_URL}>
          福津市「福津市議会議員一般選挙」
        </ExtLink>
      </p>
      <h3 className="mt-5 text-sm font-bold text-mirai-text">開票</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        12月27日（日）21時から、ふくとぴあ健康プラザで行われます。
      </p>
      <h3 className="mt-5 text-sm font-bold text-mirai-text">投票日の投票所</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        住んでいる地域で決まっています。郵送される入場券に書かれているほか、市の一覧でも確かめられます。
      </p>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        出典：
        <ExtLink href={POLLING_PLACES_SOURCE_URL}>
          福津市「投票区と投票所一覧」
        </ExtLink>
      </p>
    </Section>
  );
}

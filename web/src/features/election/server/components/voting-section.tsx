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
 * 入場券の案内は、市の「期日前投票制度」「投票区と投票所一覧」のページの記載どおり
 * （2026-11-16確認）。入場券が要ると誤解して投票をあきらめる人がいないよう、
 * 章の先頭に置く（2026-11、Codexレビュー）。本人確認書類は、市が期日前投票について
 * 案内しているものだけを書く（投票日当日については市の記載が無いため書かない）。
 */
export function VotingSection() {
  return (
    <Section id="voting" title="投票の方法">
      <div className="mb-5 max-w-[680px] rounded-lg border border-mirai-info-blue bg-mirai-surface-grouped px-4 py-3">
        <p className="flex items-center gap-1.5 text-sm font-bold text-mirai-text">
          <Info className="h-4 w-4 shrink-0" aria-hidden />
          入場券が届いていない・忘れたときも投票できます
        </p>
        <ul className="mt-2 list-disc pl-5 text-sm leading-relaxed text-mirai-text-secondary">
          <li>
            選挙人名簿に登録されている人は、投票所入場券が届いていない場合や、持っていくのを忘れた場合でも投票できます。
          </li>
          <li>
            期日前投票では、入場券が無いときは投票所で配られる「宣誓書」を書きます。運転免許証や健康保険証などの本人確認書類を持っていってください。
          </li>
        </ul>
      </div>

      <h3 className="text-sm font-bold text-mirai-text">期日前投票</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        投票日に行けない人は、期日前投票ができます。期日前投票所はどの区域に住んでいても使えます。時間は
        {EARLY_VOTING_HOURS}です。
      </p>
      {EARLY_VOTING_PLACES.length > 0 ? (
        <ul className="mt-2 list-disc pl-5 text-sm text-mirai-text-secondary">
          {EARLY_VOTING_PLACES.map((p) => (
            <li key={p.name}>
              {p.name}（{p.address}）
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm leading-relaxed text-mirai-text-secondary">
          今回の期日前投票所は、市の発表が出しだいここに載せます。それまでは、下の市のページでご確認ください。
        </p>
      )}
      <h3 className="mt-5 text-sm font-bold text-mirai-text">投票日の投票所</h3>
      <p className="mt-1 text-sm leading-relaxed text-mirai-text-secondary">
        住んでいる地域で決まっています。郵送される入場券に書かれているほか、市の一覧でも確かめられます。
      </p>
      <p className="mt-2 text-xs leading-relaxed text-mirai-text-secondary">
        出典：
        <ExtLink href={POLLING_PLACES_SOURCE_URL}>
          福津市「投票区と投票所一覧」
        </ExtLink>
        ・
        <ExtLink href={EARLY_VOTING_SOURCE_URL}>
          福津市「期日前投票制度」
        </ExtLink>
      </p>
    </Section>
  );
}

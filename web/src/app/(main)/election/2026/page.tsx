import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import {
  ELECTION_2026_PAGE_TITLE,
  Election2026Page,
} from "@/features/election/server/components/election-2026-page";
import { buildBreadcrumbSchema } from "@/lib/structured-data";

const PAGE_PATH = "/election/2026";

/** 「投票日まであと○日」や時期の表示を日付が変わったら直すため、1時間ごとに作り直す */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: ELECTION_2026_PAGE_TITLE,
  description:
    "2026年12月27日投票の福津市議会議員選挙について、日程・投票の方法・候補者の情報・解散前の議員の議会での記録・過去の投票率をまとめています。",
  alternates: { canonical: PAGE_PATH },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "ホーム", path: "/" },
          { name: ELECTION_2026_PAGE_TITLE, path: PAGE_PATH },
        ])}
      />
      <Election2026Page />
    </>
  );
}

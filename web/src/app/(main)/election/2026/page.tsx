import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site.config";
import {
  ELECTION_2026_PAGE_TITLE,
  Election2026Page,
} from "@/features/election/server/components/election-2026-page";
import { buildBreadcrumbSchema } from "@/lib/structured-data";

const PAGE_PATH = "/election/2026";
const SEO_TITLE =
  "福津市議会議員選挙2026｜開票結果・候補者情報｜みらい議会＠福津市";
const SEO_DESCRIPTION =
  "2026年12月27日の福津市議会議員選挙の開票結果と候補者22人の情報。得票数、投票率、過去の議会活動や投票率の推移を掲載しています。";
const OG_IMAGE = {
  url: "/ogp.jpg",
  width: 1200,
  height: 630,
  alt: `${siteConfig.siteName}のOGPイメージ`,
};

/** 「投票日まであと○日」や時期の表示を日付が変わったら直すため、1時間ごとに作り直す */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: PAGE_PATH,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [OG_IMAGE],
    siteName: siteConfig.siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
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

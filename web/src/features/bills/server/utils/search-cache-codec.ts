import { gunzipSync, gzipSync } from "node:zlib";

/** 大きな検索インデックスをNext.jsのデータキャッシュに収める */
export function encodeSearchCache<T>(value: T): string {
  return gzipSync(JSON.stringify(value)).toString("base64");
}

export function decodeSearchCache<T>(encoded: string): T {
  return JSON.parse(
    gunzipSync(Buffer.from(encoded, "base64")).toString("utf8")
  ) as T;
}

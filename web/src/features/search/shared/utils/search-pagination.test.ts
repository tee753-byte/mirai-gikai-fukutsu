import { describe, expect, it } from "vitest";
import {
  buildSearchPageHref,
  paginateSearchResults,
  shouldSearchGeneralQuestions,
} from "./search-pagination";

describe("paginateSearchResults", () => {
  const items = Array.from({ length: 45 }, (_, index) => index + 1);

  it("1ページには先頭20件を表示する", () => {
    const result = paginateSearchResults(items, "");
    expect(result.items).toEqual(items.slice(0, 20));
    expect(result).toMatchObject({
      currentPage: 1,
      totalPages: 3,
      start: 1,
      end: 20,
    });
  });

  it("最後のページと範囲を正しく返す", () => {
    const result = paginateSearchResults(items, "3");
    expect(result.items).toEqual(items.slice(40));
    expect(result).toMatchObject({ start: 41, end: 45 });
  });

  it("不正なページ番号や範囲外の番号を補正する", () => {
    expect(paginateSearchResults(items, "2abc").currentPage).toBe(1);
    expect(paginateSearchResults(items, "-1").currentPage).toBe(1);
    expect(paginateSearchResults(items, "99").currentPage).toBe(3);
  });

  it("結果が0件でも空の1ページを返す", () => {
    expect(paginateSearchResults([], "2")).toMatchObject({
      items: [],
      currentPage: 1,
      totalPages: 1,
      start: 0,
      end: 0,
    });
  });
});

describe("shouldSearchGeneralQuestions", () => {
  const filters = { keyword: "福間", billType: "", result: "", tag: "" };

  it("キーワード検索では一般質問も探す", () => {
    expect(shouldSearchGeneralQuestions(filters)).toBe(true);
  });

  it("キーワードなし・議案専用条件では一般質問を取得しない", () => {
    expect(shouldSearchGeneralQuestions({ ...filters, keyword: "" })).toBe(
      false
    );
    expect(shouldSearchGeneralQuestions({ ...filters, billType: "bill" })).toBe(
      false
    );
    expect(shouldSearchGeneralQuestions({ ...filters, result: "passed" })).toBe(
      false
    );
    expect(shouldSearchGeneralQuestions({ ...filters, tag: "教育" })).toBe(
      false
    );
  });
});

describe("buildSearchPageHref", () => {
  it("検索条件と別の一覧のページを維持する", () => {
    expect(
      buildSearchPageHref(
        { q: "福間 南", session: "2026-09", questionPage: "2" },
        "page",
        3
      )
    ).toBe(
      "/search?q=%E7%A6%8F%E9%96%93+%E5%8D%97&session=2026-09&questionPage=2&page=3"
    );
  });

  it("1ページ目ではページ指定と空の条件を省く", () => {
    expect(buildSearchPageHref({ q: "", page: "3" }, "page", 1)).toBe(
      "/search"
    );
  });
});

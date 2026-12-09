export const SEARCH_PAGE_SIZE = 20;

export function shouldSearchGeneralQuestions(filters: {
  keyword: string;
  billType: string;
  result: string;
  tag: string;
}): boolean {
  return (
    filters.keyword !== "" &&
    filters.billType === "" &&
    filters.result === "" &&
    filters.tag === ""
  );
}

export function paginateSearchResults<T>(
  items: T[],
  requestedPage: string,
  pageSize = SEARCH_PAGE_SIZE
) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const parsedPage = /^\d+$/.test(requestedPage) ? Number(requestedPage) : 1;
  const currentPage = Math.min(
    totalPages,
    Math.max(1, Number.isSafeInteger(parsedPage) ? parsedPage : 1)
  );
  const startIndex = (currentPage - 1) * pageSize;

  return {
    items: items.slice(startIndex, startIndex + pageSize),
    currentPage,
    totalPages,
    start: items.length === 0 ? 0 : startIndex + 1,
    end: Math.min(items.length, startIndex + pageSize),
  };
}

export function buildSearchPageHref(
  params: Record<string, string>,
  pageParam: "page" | "questionPage",
  page: number
): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (
      value !== "" &&
      key !== pageParam &&
      !((key === "page" || key === "questionPage") && value === "1")
    ) {
      query.set(key, value);
    }
  }
  if (page > 1) query.set(pageParam, String(page));
  const search = query.toString();
  return search ? `/search?${search}` : "/search";
}

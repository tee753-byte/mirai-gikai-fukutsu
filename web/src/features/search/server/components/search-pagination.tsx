import "server-only";
import Link from "next/link";
import { buildSearchPageHref } from "../../shared/utils/search-pagination";

type SearchPaginationProps = {
  params: Record<string, string>;
  pageParam: "page" | "questionPage";
  currentPage: number;
  totalPages: number;
  label: string;
};

export function SearchPagination({
  params,
  pageParam,
  currentPage,
  totalPages,
  label,
}: SearchPaginationProps) {
  if (totalPages < 2) return null;

  return (
    <nav
      aria-label={`${label}のページ切り替え`}
      className="mt-5 flex items-center justify-between gap-3 text-sm"
    >
      {currentPage > 1 ? (
        <Link
          href={buildSearchPageHref(params, pageParam, currentPage - 1)}
          className="font-bold text-primary-accent hover:opacity-70"
        >
          前のページ
        </Link>
      ) : (
        <span />
      )}
      <span className="text-mirai-text-secondary">
        {currentPage} / {totalPages}ページ
      </span>
      {currentPage < totalPages ? (
        <Link
          href={buildSearchPageHref(params, pageParam, currentPage + 1)}
          className="font-bold text-primary-accent hover:opacity-70"
        >
          次のページ
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}

'use client';

import clsx from 'clsx';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';

interface PaginationProps {
  totalPages: number;
  previousLabel: string;
  nextLabel: string;
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (current <= 3) return [1, 2, 3, '...', total - 1, total];
  if (current >= total - 2) return [1, 2, '...', total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}

export default function Pagination({
  totalPages,
  previousLabel,
  nextLabel,
}: PaginationProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  if (totalPages <= 1) return null;

  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(page));
    return `${pathname}?${params.toString()}`;
  };

  const pages = getPageNumbers(currentPage, totalPages);

  return (
    <nav className="inline-flex items-center gap-1" aria-label="Pagination">
      {currentPage <= 1 ? (
        <span className="inline-flex h-9 items-center rounded-lg border border-[#E7DFD5] bg-[#FAF6F0] px-3 text-xs font-semibold text-[#8C7B70] opacity-60">
          {previousLabel}
        </span>
      ) : (
        <Link
          href={createPageUrl(currentPage - 1)}
          className="inline-flex h-9 items-center rounded-lg border border-[#E7DFD5] bg-white px-3 text-xs font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
        >
          {previousLabel}
        </Link>
      )}

      <div className="flex items-center gap-1">
        {pages.map((page, index) =>
          page === '...' ? (
            <span
              key={`ellipsis-${index}`}
              className="flex h-9 w-9 items-center justify-center text-xs text-[#8C7B70]"
            >
              ...
            </span>
          ) : (
            <Link
              key={page}
              href={createPageUrl(page)}
              aria-current={page === currentPage ? 'page' : undefined}
              className={clsx(
                'flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors duration-150',
                page === currentPage
                  ? 'bg-[#C25E28] text-white'
                  : 'border border-[#E7DFD5] bg-white text-[#1C1410] hover:bg-[#F3EDE4]',
              )}
            >
              {page}
            </Link>
          ),
        )}
      </div>

      {currentPage >= totalPages ? (
        <span className="inline-flex h-9 items-center rounded-lg border border-[#E7DFD5] bg-[#FAF6F0] px-3 text-xs font-semibold text-[#8C7B70] opacity-60">
          {nextLabel}
        </span>
      ) : (
        <Link
          href={createPageUrl(currentPage + 1)}
          className="inline-flex h-9 items-center rounded-lg border border-[#E7DFD5] bg-white px-3 text-xs font-semibold text-[#1C1410] transition-colors duration-150 hover:bg-[#F3EDE4]"
        >
          {nextLabel}
        </Link>
      )}
    </nav>
  );
}

import Image from 'next/image';
import Link from 'next/link';
import { fetchLatestInvoices } from '@/app/lib/data/dashboard';
import type { Locale } from '@/app/lib/definitions';
import { formatCurrency, formatDateToLocal } from '@/app/lib/utils/format';

interface LatestInvoicesProps {
  locale: Locale;
  labels: {
    title: string;
    subtitle: string;
    viewAll: string;
    statusPaid: string;
    statusPending: string;
    empty: string;
  };
}

export default async function LatestInvoices({
  locale,
  labels,
}: LatestInvoicesProps) {
  const latestInvoices = await fetchLatestInvoices();

  return (
    <article className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-7">
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#1C1410]">
            {labels.title}
          </h2>
          <p className="text-xs text-[#6B5B50]">{labels.subtitle}</p>
        </div>
        <Link
          href="/dashboard/invoices"
          className="shrink-0 text-xs font-semibold text-[#7C330D] hover:underline"
        >
          {labels.viewAll}
        </Link>
      </header>

      {latestInvoices.length === 0 ? (
        <p className="py-12 text-center text-sm text-[#6B5B50]">
          {labels.empty}
        </p>
      ) : (
        <ul className="divide-y divide-[#E7DFD5]">
          {latestInvoices.map((invoice) => {
            const thumbSrc =
              invoice.product_image_url ||
              invoice.customer_image_url ||
              '/placeholders/image-placeholder.svg';
            const title = invoice.product_name ?? invoice.customer_name;
            const detailText = invoice.notes
              ? `${invoice.customer_name} • ${invoice.notes}`
              : `${invoice.customer_name} • ${formatDateToLocal(invoice.date, locale)}`;
            const isPaid = invoice.status === 'paid';

            return (
              <li
                key={invoice.id}
                className="flex flex-col justify-between gap-2.5 py-3 first:pt-1 last:pb-0 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <Image
                    src={thumbSrc}
                    alt={title}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-lg border border-[#E7DFD5] bg-[#FAF6F0] object-cover"
                  />
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-semibold text-[#1C1410]">
                      {title}
                    </span>
                    <span className="truncate text-xs text-[#6B5B50]">
                      {detailText}
                    </span>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4">
                  <span className="text-sm font-semibold text-[#1C1410] tabular-nums">
                    {formatCurrency(invoice.amount, locale)}
                  </span>
                  <span
                    role="status"
                    className={
                      isPaid
                        ? 'inline-flex items-center gap-1.5 rounded-full bg-[#E3F1E8] px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-[#1E4D35]'
                        : 'inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap text-[#78350F]'
                    }
                  >
                    <span
                      className={
                        isPaid
                          ? 'h-1.5 w-1.5 rounded-full bg-[#2F6F4E]'
                          : 'h-1.5 w-1.5 rounded-full bg-[#B45309]'
                      }
                      aria-hidden="true"
                    />
                    <span>
                      {isPaid ? labels.statusPaid : labels.statusPending}
                    </span>
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
}

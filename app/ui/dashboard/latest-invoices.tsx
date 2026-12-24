import Image from 'next/image';
import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { fetchLatestInvoices } from '@/app/lib/data/dashboard';
import type { Locale } from '@/app/lib/definitions';
import { formatCurrency, formatDateToLocal } from '@/app/lib/utils/format';
import StatusBadge from '@/app/ui/shared/status-badge';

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
    <section className="flex flex-col justify-between rounded-2xl border border-[#E7DFD5] bg-white p-6 lg:col-span-4">
      <div>
        <div className="mb-5 flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#1C1410]">
              {labels.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#6B5B50]">{labels.subtitle}</p>
          </div>
          <Link
            href="/dashboard/invoices"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#C25E28] hover:text-[#A84E1F]"
          >
            <span>{labels.viewAll}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        {latestInvoices.length === 0 ? (
          <p className="py-12 text-center text-sm text-[#6B5B50]">
            {labels.empty}
          </p>
        ) : (
          <div className="divide-y divide-[#E7DFD5]">
            {latestInvoices.map((invoice) => {
              const avatarSrc =
                invoice.customer_image_url ||
                '/placeholders/image-placeholder.svg';

              return (
                <div
                  key={invoice.id}
                  className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Image
                      src={avatarSrc}
                      alt={invoice.customer_name}
                      width={36}
                      height={36}
                      className="h-9 w-9 shrink-0 rounded-full border border-[#E7DFD5] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#1C1410]">
                        {invoice.customer_name}
                      </p>
                      <p className="truncate text-xs text-[#6B5B50]">
                        {invoice.product_name ?? invoice.customer_email}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-semibold text-[#1C1410] tabular-nums">
                      {formatCurrency(invoice.amount, locale)}
                    </p>
                    <div className="mt-1 flex items-center justify-end gap-2">
                      <span className="text-[11px] text-[#8C7B70]">
                        {formatDateToLocal(invoice.date, locale)}
                      </span>
                      <StatusBadge
                        label={
                          invoice.status === 'paid'
                            ? labels.statusPaid
                            : labels.statusPending
                        }
                        variant={
                          invoice.status === 'paid' ? 'success' : 'warning'
                        }
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

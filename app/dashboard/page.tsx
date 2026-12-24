import Link from 'next/link';
import { Suspense } from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { getDictionary, getLocale } from '@/app/lib/utils/i18n';
import CardWrapper from '@/app/ui/dashboard/cards';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import {
  CardSkeleton,
  ChartSkeleton,
  TableSkeleton,
} from '@/app/ui/shared/skeletons';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  const todayFormatted = new Intl.DateTimeFormat(
    locale === 'en' ? 'en-GB' : 'id-ID',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    },
  ).format(new Date());

  return (
    <div className="flex flex-col gap-6">
      {/* Page Heading Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-[#1C1410]">
            {dict.dashboard.title}
          </h1>
          <p className="text-sm text-[#6B5B50]">
            {todayFormatted} • {dict.dashboard.subtitleSuffix}
          </p>
        </div>

        <Link
          href="/dashboard/invoices/create"
          className="inline-flex items-center gap-2 rounded-lg bg-[#C25E28] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#A84E1F]"
        >
          <PlusIcon className="h-[18px] w-[18px]" />
          <span>{dict.dashboard.newOrder}</span>
        </Link>
      </div>

      {/* Top Bento Row: Hero Revenue Sparkline (6 cols) + 2 Compact Tiles (3 + 3 cols) */}
      <section
        aria-label={dict.dashboard.collected}
        className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12"
      >
        <Suspense
          fallback={
            <>
              <div className="lg:col-span-6">
                <ChartSkeleton />
              </div>
              <div className="lg:col-span-3">
                <CardSkeleton />
              </div>
              <div className="lg:col-span-3">
                <CardSkeleton />
              </div>
            </>
          }
        >
          <CardWrapper
            locale={locale}
            labels={{
              collected: dict.dashboard.collected,
              vsLastMonth: dict.dashboard.vsLastMonth,
              pending: dict.dashboard.pending,
              awaitingTransfer: dict.dashboard.awaitingTransfer,
              reviewPending: dict.dashboard.reviewPending,
              totalCustomers: dict.dashboard.totalCustomers,
              b2bResellerAccounts: dict.dashboard.b2bResellerAccounts,
              openDirectory: dict.dashboard.openDirectory,
              emptyRevenue: dict.dashboard.emptyRevenue,
            }}
          />
        </Suspense>
      </section>

      {/* Middle Bento Row: Segment Donut (5 cols) + Order Queue (7 cols) */}
      <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <Suspense
          fallback={
            <div className="lg:col-span-5">
              <ChartSkeleton />
            </div>
          }
        >
          <RevenueChart
            labels={{
              title: dict.dashboard.segmentTitle,
              subtitle: dict.dashboard.segmentSubtitle,
              ordersUnit: dict.dashboard.ordersUnit,
              retail: dict.dashboard.segmentRetail,
              b2b: dict.dashboard.segmentB2b,
              reseller: dict.dashboard.segmentReseller,
            }}
          />
        </Suspense>

        <Suspense
          fallback={
            <div className="lg:col-span-7">
              <TableSkeleton rows={5} />
            </div>
          }
        >
          <LatestInvoices
            locale={locale}
            labels={{
              title: dict.dashboard.latestInvoicesTitle,
              subtitle: dict.dashboard.latestInvoicesSubtitle,
              viewAll: dict.dashboard.viewAllInvoices,
              statusPaid: dict.dashboard.statusPaid,
              statusPending: dict.dashboard.statusPending,
              empty: dict.dashboard.emptyInvoices,
            }}
          />
        </Suspense>
      </section>
    </div>
  );
}

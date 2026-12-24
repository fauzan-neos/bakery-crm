import { Suspense } from 'react';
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

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1C1410]">
          {dict.dashboard.title}
        </h1>
        <p className="mt-1 text-sm text-[#6B5B50]">{dict.dashboard.subtitle}</p>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Suspense
          fallback={
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          }
        >
          <CardWrapper
            locale={locale}
            labels={{
              collected: dict.dashboard.collected,
              pending: dict.dashboard.pending,
              totalInvoices: dict.dashboard.totalInvoices,
              totalCustomers: dict.dashboard.totalCustomers,
            }}
          />
        </Suspense>
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-8">
        <Suspense
          fallback={
            <div className="lg:col-span-4">
              <ChartSkeleton />
            </div>
          }
        >
          <RevenueChart
            locale={locale}
            labels={{
              title: dict.dashboard.revenueTitle,
              subtitle: dict.dashboard.revenueSubtitle,
              empty: dict.dashboard.emptyRevenue,
            }}
          />
        </Suspense>

        <Suspense
          fallback={
            <div className="lg:col-span-4">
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

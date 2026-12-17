/**
 * TEMPLATE DASHBOARD PAGE — Contoh Server Component dengan parallel fetch & Suspense.
 * Rename ke page.tsx saat halaman dashboard mulai dikerjakan.
 */

import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default async function DashboardPageExample() {
  // const [cardData, revenue, latest] = await Promise.all([...]);

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* <CardWrapper /> */}
      </section>

      <section className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <Suspense fallback={<div className="h-64 rounded-xl bg-gray-100" />}>
          {/* <RevenueChart /> & <LatestInvoices /> */}
        </Suspense>
      </section>
    </main>
  );
}

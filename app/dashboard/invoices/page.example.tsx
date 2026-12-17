/**
 * TEMPLATE LIST PAGE (Orders & Invoices) — Contoh list dengan query, status filter, dan pagination.
 * Rename ke page.tsx saat mulai mengerjakan modul Invoices.
 */

import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default async function InvoicesPageExample(props: {
  searchParams?: Promise<{ query?: string; status?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const status = searchParams?.status || '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <main className="w-full space-y-6">
      <h1 className="text-2xl font-semibold">Orders & Invoices</h1>
      {/* <Search /> + Filter Status (all/pending/paid) + <CreateInvoiceButton /> */}
      <Suspense key={`${query}-${status}-${currentPage}`} fallback={<p>Loading...</p>}>
        {/* <InvoicesTable query={query} status={status} currentPage={currentPage} /> */}
      </Suspense>
      {/* <Pagination totalPages={totalPages} /> */}
    </main>
  );
}

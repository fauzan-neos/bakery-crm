/**
 * TEMPLATE LIST PAGE (Customers) — Contoh halaman dengan async searchParams & Suspense.
 * Rename ke page.tsx saat mulai mengerjakan modul Customers.
 */

import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default async function CustomersPageExample(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <main className="w-full space-y-6">
      <h1 className="text-2xl font-semibold">Customers</h1>
      {/* <Search /> + <CreateButton /> */}
      <Suspense key={`${query}-${currentPage}`} fallback={<p>Loading...</p>}>
        {/* <CustomersTable query={query} currentPage={currentPage} /> */}
      </Suspense>
      {/* <Pagination totalPages={totalPages} /> */}
    </main>
  );
}

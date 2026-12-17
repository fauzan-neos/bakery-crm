/**
 * TEMPLATE LIST PAGE (Products Bakery) — Contoh list katalog dengan searchParams & Suspense.
 * Rename ke page.tsx saat mulai mengerjakan modul Products.
 */

import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

export default async function ProductsPageExample(props: {
  searchParams?: Promise<{ query?: string; category?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;

  return (
    <main className="w-full space-y-6">
      <h1 className="text-2xl font-semibold">Bakery Products</h1>
      {/* <Search /> + Filter Category + <CreateProductButton /> */}
      <Suspense key={`${query}-${currentPage}`} fallback={<p>Loading...</p>}>
        {/* <ProductsGrid query={query} currentPage={currentPage} /> */}
      </Suspense>
      {/* <Pagination totalPages={totalPages} /> */}
    </main>
  );
}

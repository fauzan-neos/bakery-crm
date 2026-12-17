/**
 * TEMPLATE EDIT PAGE (Orders & Invoices) — Parallel fetch + notFound() guard.
 * Rename ke page.tsx saat halaman edit invoice mulai dikerjakan.
 */

import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function EditInvoicePageExample(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const invoice = null; // Ganti: Promise.all([fetchInvoiceById(id), fetchCustomers(), fetchProducts()])

  if (!invoice) {
    notFound();
  }

  return (
    <main className="space-y-6">
      {/* <Breadcrumbs /> */}
      {/* <EditInvoiceForm invoice={invoice} customers={customers} products={products} /> */}
      <span>Edit Invoice {id}</span>
    </main>
  );
}

/**
 * TEMPLATE CREATE PAGE (Orders & Invoices)
 * Fetch daftar customers & products secara paralel sebelum render form.
 */

export const dynamic = 'force-dynamic';

export default async function CreateInvoicePageExample() {
  // const [customers, products] = await Promise.all([fetchCustomers(), fetchProducts()]);

  return (
    <main className="space-y-6">
      {/* <Breadcrumbs /> */}
      {/* <CreateInvoiceForm customers={customers} products={products} /> */}
    </main>
  );
}

/**
 * TEMPLATE EDIT PAGE (Customers) — Wajib panggil notFound() jika ID tidak ada di DB.
 * Rename ke page.tsx saat halaman edit customer mulai dikerjakan.
 */

import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function EditCustomerPageExample(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const customer = null; // Ganti: await fetchCustomerById(id)

  if (!customer) {
    notFound();
  }

  return (
    <main className="space-y-6">
      {/* <Breadcrumbs /> */}
      {/* <EditCustomerForm customer={customer} /> */}
      <span>Edit Customer {id}</span>
    </main>
  );
}

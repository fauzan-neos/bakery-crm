/**
 * TEMPLATE EDIT PAGE (Products Bakery) — Wajib panggil notFound() jika ID tidak ada di DB.
 * Rename ke page.tsx saat halaman edit produk mulai dikerjakan.
 */

import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function EditProductPageExample(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const product = null; // Ganti: await fetchProductById(id)

  if (!product) {
    notFound();
  }

  return (
    <main className="space-y-6">
      {/* <Breadcrumbs /> */}
      {/* <EditProductForm product={product} /> */}
      <span>Edit Product {id}</span>
    </main>
  );
}

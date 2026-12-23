/**
 * CONTOH MODUL DATA QUERY — Produk Bakery (`app/lib/data/products.ts`)
 *
 * Cara pakai di Server Component (`app/dashboard/products/page.tsx`):
 *   import { fetchFilteredProducts, fetchProductsPages } from '@/app/lib/data/products';
 *   const [products, totalPages] = await Promise.all([
 *     fetchFilteredProducts(query, category, currentPage),
 *     fetchProductsPages(query, category),
 *   ]);
 *
 * Aturan:
 * - Tidak perlu buat `/api/products` — Server Component langsung panggil fungsi ini.
 * - Semua query wajib pakai tagged template `sql\`...\`` (anti SQL injection).
 * - Saat dikerjakan final oleh O3, rename ke `products.ts` lalu import type dari `@/app/lib/definitions`.
 */

import { sql } from '@vercel/postgres';

const ITEMS_PER_PAGE = 8;

// Di kode final, pindahkan interface ini ke `app/lib/definitions.ts`
export interface ProductExample {
  id: string;
  name: string;
  category: 'bread' | 'cake' | 'pastry' | 'custom';
  price: number; // INT dalam rupiah (tanpa desimal)
  is_available: boolean;
  image_url: string | null;
  description: string | null;
}

// Ambil daftar produk dengan pencarian, filter kategori opsional, dan pagination.
export async function fetchFilteredProducts(
  query: string,
  category: string,
  currentPage: number,
): Promise<ProductExample[]> {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  const search = `%${query}%`;

  try {
    const data = await sql<ProductExample>`
      SELECT id, name, category, price, is_available, image_url, description
      FROM products
      WHERE (name ILIKE ${search} OR COALESCE(description, '') ILIKE ${search})
        AND (${category} = '' OR category = ${category})
      ORDER BY name ASC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch products.');
  }
}

// Hitung total halaman untuk komponen Pagination. 
export async function fetchProductsPages(
  query: string,
  category: string,
): Promise<number> {
  const search = `%${query}%`;

  try {
    const count = await sql`
      SELECT COUNT(*)
      FROM products
      WHERE (name ILIKE ${search} OR COALESCE(description, '') ILIKE ${search})
        AND (${category} = '' OR category = ${category})
    `;
    return Math.ceil(Number(count.rows[0].count) / ITEMS_PER_PAGE);
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total product pages.');
  }
}

// Ambil 1 produk untuk halaman edit. Return `null` jika tidak ada -> panggil `notFound()`.
export async function fetchProductById(
  id: string,
): Promise<ProductExample | null> {
  try {
    const data = await sql<ProductExample>`
      SELECT id, name, category, price, is_available, image_url, description
      FROM products
      WHERE id = ${id}
    `;
    return data.rows[0] ?? null;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch product detail.');
  }
}

// Ambil daftar ringkas produk untuk dropdown di form Invoice.
export async function fetchProductOptions(): Promise<
  Pick<ProductExample, 'id' | 'name' | 'price'>[]
> {
  try {
    const data = await sql<Pick<ProductExample, 'id' | 'name' | 'price'>>`
      SELECT id, name, price
      FROM products
      WHERE is_available = TRUE
      ORDER BY name ASC
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch product options.');
  }
}

/**
 * TEMPLATE DATA QUERY — Standar file query di app/lib/data/<modul>.ts
 * - Wajib gunakan parameterized query (`sql` tagged template).
 * - Tangkap error di catch dan lempar pesan yang jelas untuk error.tsx.
 */

import { sql } from '@vercel/postgres';

const ITEMS_PER_PAGE = 6;

export interface ExampleRecord {
  id: string;
  name: string;
}

export async function fetchFilteredExample(query: string, currentPage: number) {
  const offset = (currentPage - 1) * ITEMS_PER_PAGE;
  try {
    const data = await sql<ExampleRecord>`
      SELECT id, name
      FROM example_table
      WHERE name ILIKE ${`%${query}%`}
      ORDER BY name ASC
      LIMIT ${ITEMS_PER_PAGE} OFFSET ${offset}
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch records.');
  }
}

export async function fetchExamplePages(query: string) {
  try {
    const count = await sql`
      SELECT COUNT(*) FROM example_table
      WHERE name ILIKE ${`%${query}%`}
    `;
    return Math.ceil(Number(count.rows[0].count) / ITEMS_PER_PAGE);
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch total pages.');
  }
}

export async function fetchExampleById(id: string) {
  try {
    const data = await sql<ExampleRecord>`
      SELECT id, name FROM example_table WHERE id = ${id}
    `;
    return data.rows[0] ?? null;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch record.');
  }
}

export async function fetchExampleByAvailable() {
  try {
    const data = await sql<ExampleRecord>
    `
      SELECT id, name, price
      FROM example_table
      WHERE is_available = TRUE
      ORDER BY name ASC
    `;
    return data.rows;
  } catch (error) {
    console.error('Database Error:', error);
    throw new Error('Failed to fetch product options.');
  }
}

/**
 * TEMPLATE SEED — Jalankan sekali untuk inisialisasi skema & data awal Neon Postgres.
 * Rename ke scripts/seed.ts saat siap digunakan.
 */

import { sql } from '@vercel/postgres';

async function seedTable() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      price INT NOT NULL,
      is_available BOOLEAN DEFAULT TRUE,
      image_url TEXT,
      description TEXT
    );
  `;

  // Gunakan ON CONFLICT DO NOTHING agar aman dijalankan berulang (idempotent)
  await sql`
    INSERT INTO products (name, category, price, is_available, image_url, description)
    VALUES ('Sourdough Country Loaf', 'bread', 45000, TRUE, '/placeholders/image-placeholder.svg', 'Roti fermentasi alami 24 jam')
    ON CONFLICT DO NOTHING;
  `;
}

seedTable()
  .then(() => {
    console.log('Seed completed.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  });

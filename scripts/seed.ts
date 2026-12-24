import bcrypt from 'bcrypt';
import { sql } from '@vercel/postgres';

// Load local env file when running standalone on Node 22+
for (const envFile of ['.env.local', '.env']) {
  try {
    process.loadEnvFile(envFile);
  } catch {
    // Ignore if file does not exist
  }
}

const REGIONS = [
  // Provinsi (Kode Dagri Kemendagri)
  { code: '31', name: 'DKI Jakarta', level: 'province', parent_code: null },
  { code: '32', name: 'Jawa Barat', level: 'province', parent_code: null },
  { code: '33', name: 'Jawa Tengah', level: 'province', parent_code: null },
  { code: '34', name: 'DI Yogyakarta', level: 'province', parent_code: null },
  { code: '35', name: 'Jawa Timur', level: 'province', parent_code: null },
  { code: '36', name: 'Banten', level: 'province', parent_code: null },
  { code: '51', name: 'Bali', level: 'province', parent_code: null },

  // Kabupaten / Kota
  { code: '31.71', name: 'Kota Jakarta Pusat', level: 'city', parent_code: '31' },
  { code: '31.72', name: 'Kota Jakarta Utara', level: 'city', parent_code: '31' },
  { code: '31.73', name: 'Kota Jakarta Barat', level: 'city', parent_code: '31' },
  { code: '31.74', name: 'Kota Jakarta Selatan', level: 'city', parent_code: '31' },
  { code: '31.75', name: 'Kota Jakarta Timur', level: 'city', parent_code: '31' },

  { code: '32.01', name: 'Kabupaten Bogor', level: 'city', parent_code: '32' },
  { code: '32.04', name: 'Kabupaten Bandung', level: 'city', parent_code: '32' },
  { code: '32.71', name: 'Kota Bogor', level: 'city', parent_code: '32' },
  { code: '32.73', name: 'Kota Bandung', level: 'city', parent_code: '32' },
  { code: '32.75', name: 'Kota Bekasi', level: 'city', parent_code: '32' },
  { code: '32.76', name: 'Kota Depok', level: 'city', parent_code: '32' },

  { code: '33.72', name: 'Kota Surakarta', level: 'city', parent_code: '33' },
  { code: '33.74', name: 'Kota Semarang', level: 'city', parent_code: '33' },

  { code: '34.04', name: 'Kabupaten Sleman', level: 'city', parent_code: '34' },
  { code: '34.71', name: 'Kota Yogyakarta', level: 'city', parent_code: '34' },

  { code: '35.73', name: 'Kota Malang', level: 'city', parent_code: '35' },
  { code: '35.78', name: 'Kota Surabaya', level: 'city', parent_code: '35' },

  { code: '36.71', name: 'Kota Tangerang', level: 'city', parent_code: '36' },
  { code: '36.74', name: 'Kota Tangerang Selatan', level: 'city', parent_code: '36' },

  { code: '51.03', name: 'Kabupaten Badung', level: 'city', parent_code: '51' },
  { code: '51.71', name: 'Kota Denpasar', level: 'city', parent_code: '51' },
] as const;

const CUSTOMERS = [
  {
    id: '11111111-1111-4111-8111-111111111101',
    name: 'Siti Rahmawati',
    email: 'siti.rahmawati@example.com',
    phone: '081234567801',
    gender: 'F',
    birthdate: '1992-04-15',
    address: 'Jl. Kemang Raya No. 18',
    province: '31',
    city: '31.74',
    segment: 'retail',
    notes: 'Suka sourdough rendah gula, biasa pesan akhir pekan.',
    image_url: '/placeholders/image-placeholder.svg',
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    name: 'Kopi Senja Roastery',
    email: 'procurement@kopisenja.co.id',
    phone: '081234567802',
    gender: null,
    birthdate: null,
    address: 'Jl. Braga No. 45',
    province: '32',
    city: '32.73',
    segment: 'b2b',
    notes: 'Langganan mingguan croissant & pain au chocolat setiap Selasa dan Jumat.',
    image_url: '/placeholders/image-placeholder.svg',
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    name: 'Budi Santoso',
    email: 'budi.santoso@example.com',
    phone: '081234567803',
    gender: 'M',
    birthdate: '1988-09-22',
    address: 'Jl. Raya Darmo No. 102',
    province: '35',
    city: '35.78',
    segment: 'reseller',
    notes: 'Reseller area Surabaya Barat, minimal order 20 box.',
    image_url: '/placeholders/image-placeholder.svg',
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    name: 'Ayu Lestari',
    email: 'ayu.lestari@example.com',
    phone: '081234567804',
    gender: 'F',
    birthdate: '1995-11-08',
    address: 'Jl. Kaliurang KM 7',
    province: '34',
    city: '34.04',
    segment: 'retail',
    notes: 'Tertarik custom birthday cake untuk bulan depan.',
    image_url: '/placeholders/image-placeholder.svg',
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    name: 'Hotel Nusantara Bali',
    email: 'fnb@hotelnusantara.id',
    phone: '081234567805',
    gender: null,
    birthdate: null,
    address: 'Jl. Sunset Road No. 88',
    province: '51',
    city: '51.03',
    segment: 'b2b',
    notes: 'Prospek supply pastry breakfast buffet.',
    image_url: '/placeholders/image-placeholder.svg',
  },
] as const;

const PRODUCTS = [
  {
    id: '22222222-2222-4222-8222-222222222201',
    name: 'Sourdough Country Loaf',
    category: 'bread',
    price: 48000,
    is_available: true,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Roti sourdough fermentasi alami 24 jam dengan kulit renyah.',
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    name: 'Butter Croissant',
    category: 'pastry',
    price: 28000,
    is_available: true,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Croissant berlapis dengan French cultured butter.',
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    name: 'Pain au Chocolat',
    category: 'pastry',
    price: 32000,
    is_available: true,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Pastry flaky berisi dua batang dark chocolate 70%.',
  },
  {
    id: '22222222-2222-4222-8222-222222222204',
    name: 'Burnt Basque Cheesecake',
    category: 'cake',
    price: 245000,
    is_available: true,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Cheesecake lembut berkaramel ukuran loyang 18 cm.',
  },
  {
    id: '22222222-2222-4222-8222-222222222205',
    name: 'Custom Celebration Cake',
    category: 'custom',
    price: 450000,
    is_available: true,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Kue ulang tahun atau acara khusus dengan dekorasi sesuai permintaan.',
  },
  {
    id: '22222222-2222-4222-8222-222222222206',
    name: 'Cinnamon Brioche Roll',
    category: 'bread',
    price: 35000,
    is_available: false,
    image_url: '/placeholders/image-placeholder.svg',
    description: 'Brioche empuk dengan gula palem kayu manis dan cream cheese glaze.',
  },
] as const;

const INVOICES = [
  {
    id: '33333333-3333-4333-8333-333333333301',
    customer_id: '11111111-1111-4111-8111-111111111101',
    product_id: '22222222-2222-4222-8222-222222222201',
    amount: 144000,
    status: 'paid',
    date: '2026-12-02',
    notes: '3 loaf sourdough diiris tebal.',
    proof_image_url: null,
  },
  {
    id: '33333333-3333-4333-8333-333333333302',
    customer_id: '11111111-1111-4111-8111-111111111102',
    product_id: '22222222-2222-4222-8222-222222222202',
    amount: 1400000,
    status: 'paid',
    date: '2026-12-08',
    notes: '50 pcs Butter Croissant pengiriman pagi jam 06.30.',
    proof_image_url: null,
  },
  {
    id: '33333333-3333-4333-8333-333333333303',
    customer_id: '11111111-1111-4111-8111-111111111103',
    product_id: '22222222-2222-4222-8222-222222222203',
    amount: 640000,
    status: 'paid',
    date: '2026-12-12',
    notes: '20 pcs Pain au Chocolat paket reseller.',
    proof_image_url: null,
  },
  {
    id: '33333333-3333-4333-8333-333333333304',
    customer_id: '11111111-1111-4111-8111-111111111104',
    product_id: '22222222-2222-4222-8222-222222222205',
    amount: 450000,
    status: 'pending',
    date: '2026-12-16',
    notes: 'Custom cake tema floral pastel, tulisan Happy Birthday Nadia.',
    proof_image_url: null,
  },
  {
    id: '33333333-3333-4333-8333-333333333305',
    customer_id: '11111111-1111-4111-8111-111111111102',
    product_id: '22222222-2222-4222-8222-222222222204',
    amount: 980000,
    status: 'pending',
    date: '2026-12-20',
    notes: '4 loyang Burnt Basque Cheesecake untuk event akhir tahun.',
    proof_image_url: null,
  },
  {
    id: '33333333-3333-4333-8333-333333333306',
    customer_id: '11111111-1111-4111-8111-111111111105',
    product_id: '22222222-2222-4222-8222-222222222202',
    amount: 2800000,
    status: 'pending',
    date: '2026-12-22',
    notes: 'Trial order 100 pcs croissant untuk hotel.',
    proof_image_url: null,
  },
] as const;

const REVENUE = [
  { month: 'Jan', revenue: 18500000 },
  { month: 'Feb', revenue: 21200000 },
  { month: 'Mar', revenue: 24800000 },
  { month: 'Apr', revenue: 27400000 },
  { month: 'May', revenue: 26100000 },
  { month: 'Jun', revenue: 29500000 },
  { month: 'Jul', revenue: 31200000 },
  { month: 'Aug', revenue: 30800000 },
  { month: 'Sep', revenue: 33400000 },
  { month: 'Oct', revenue: 35900000 },
  { month: 'Nov', revenue: 38200000 },
  { month: 'Dec', revenue: 44600000 },
] as const;

async function createTables() {
  await sql`CREATE EXTENSION IF NOT EXISTS "uuid-ossp"`;

  await sql`
    CREATE TABLE IF NOT EXISTS users (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'staff',
      image_url TEXT
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS region (
      code VARCHAR(10) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      level VARCHAR(20) NOT NULL CHECK (level IN ('province', 'city')),
      parent_code VARCHAR(10) REFERENCES region(code) ON DELETE CASCADE
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS customers (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      phone VARCHAR(50),
      gender VARCHAR(1) CHECK (gender IN ('M', 'F')),
      birthdate DATE,
      address TEXT,
      province VARCHAR(10) REFERENCES region(code),
      city VARCHAR(10) REFERENCES region(code),
      segment VARCHAR(20) NOT NULL DEFAULT 'retail',
      notes TEXT,
      image_url TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      category VARCHAR(50) NOT NULL,
      price INT NOT NULL,
      is_available BOOLEAN NOT NULL DEFAULT TRUE,
      image_url TEXT,
      description TEXT
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS invoices (
      id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
      customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
      product_id UUID REFERENCES products(id) ON DELETE SET NULL,
      amount INT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      date DATE NOT NULL DEFAULT CURRENT_DATE,
      notes TEXT,
      proof_image_url TEXT
    );
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS revenue (
      month VARCHAR(4) NOT NULL UNIQUE,
      revenue INT NOT NULL
    );
  `;
}

async function seedUsers() {
  const adminPassword = await bcrypt.hash('admin123', 10);
  const staffPassword = await bcrypt.hash('staff123', 10);

  await sql`
    INSERT INTO users (id, name, email, password, role, image_url)
    VALUES
      ('00000000-0000-4000-8000-000000000001', 'Admin Bakery', 'admin@bakerycrm.id', ${adminPassword}, 'admin', '/placeholders/image-placeholder.svg'),
      ('00000000-0000-4000-8000-000000000002', 'Staff Kasir', 'staff@bakerycrm.id', ${staffPassword}, 'staff', '/placeholders/image-placeholder.svg')
    ON CONFLICT (email) DO NOTHING;
  `;
}

async function seedRegions() {
  for (const r of REGIONS) {
    await sql`
      INSERT INTO region (code, name, level, parent_code)
      VALUES (${r.code}, ${r.name}, ${r.level}, ${r.parent_code})
      ON CONFLICT (code) DO NOTHING;
    `;
  }
}

async function seedCustomers() {
  for (const c of CUSTOMERS) {
    await sql`
      INSERT INTO customers (
        id, name, email, phone, gender, birthdate, address, province, city, segment, notes, image_url
      )
      VALUES (
        ${c.id}, ${c.name}, ${c.email}, ${c.phone}, ${c.gender}, ${c.birthdate},
        ${c.address}, ${c.province}, ${c.city}, ${c.segment}, ${c.notes}, ${c.image_url}
      )
      ON CONFLICT (email) DO NOTHING;
    `;
  }
}

async function seedProducts() {
  for (const p of PRODUCTS) {
    await sql`
      INSERT INTO products (id, name, category, price, is_available, image_url, description)
      VALUES (${p.id}, ${p.name}, ${p.category}, ${p.price}, ${p.is_available}, ${p.image_url}, ${p.description})
      ON CONFLICT (id) DO NOTHING;
    `;
  }
}

async function seedInvoices() {
  for (const inv of INVOICES) {
    await sql`
      INSERT INTO invoices (id, customer_id, product_id, amount, status, date, notes, proof_image_url)
      VALUES (
        ${inv.id}, ${inv.customer_id}, ${inv.product_id}, ${inv.amount},
        ${inv.status}, ${inv.date}, ${inv.notes}, ${inv.proof_image_url}
      )
      ON CONFLICT (id) DO NOTHING;
    `;
  }
}

async function seedRevenue() {
  for (const rev of REVENUE) {
    await sql`
      INSERT INTO revenue (month, revenue)
      VALUES (${rev.month}, ${rev.revenue})
      ON CONFLICT (month) DO NOTHING;
    `;
  }
}

async function main() {
  await createTables();
  await seedUsers();
  await seedRegions();
  await seedCustomers();
  await seedProducts();
  await seedInvoices();
  await seedRevenue();
}

main()
  .then(() => {
    console.log('Database seed completed successfully.');
    process.exit(0);
  })
  .catch((error) => {
    console.error('Database seed failed:', error);
    process.exit(1);
  });

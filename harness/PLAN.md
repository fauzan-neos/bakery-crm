# PLAN — Implementation Plan Bakery CRM

Dokumen ini berisi skema database, pembagian tugas per orang (`O1`–`O4`), urutan fase, dan kriteria **"Selesai jika"** untuk diaudit oleh AI agent atau anggota tim sebelum menulis kode.

> Jika tim hanya **3 orang**: gabungkan seluruh task `O1` dan `O2` ke **Orang 1**, lalu `O3` = Orang 2, `O4` = Orang 3.

---

## 1. Skema Database (Neon PostgreSQL)

Database ini dipakai bersama dengan repo **`bakery-storefront`** (satu `POSTGRES_URL` dan satu Vercel Blob store).
**Aturan kontrak**: `bakery-crm` adalah **pemilik tunggal skema DB** (`scripts/seed.ts` dan perubahan kolom hanya dilakukan dari repo ini).

Semua nominal uang disimpan sebagai `INT` dalam **rupiah** (tanpa desimal).

```sql
-- 1. users
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'staff', -- 'admin' | 'staff'
  image_url TEXT
);

-- 2. region (Kode Dagri Kemendagri: provinsi & kabupaten/kota)
CREATE TABLE IF NOT EXISTS region (
  code VARCHAR(10) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  level VARCHAR(20) NOT NULL CHECK (level IN ('province', 'city')),
  parent_code VARCHAR(10) REFERENCES region(code) ON DELETE CASCADE
);

-- 3. customers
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
  segment VARCHAR(20) NOT NULL DEFAULT 'retail', -- 'retail' | 'reseller' | 'b2b'
  notes TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. products
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL, -- 'bread' | 'cake' | 'pastry' | 'custom'
  price INT NOT NULL,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  image_url TEXT,
  description TEXT
);

-- 4. invoices
CREATE TABLE IF NOT EXISTS invoices (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE SET NULL,
  amount INT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'pending', -- 'pending' | 'paid'
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  notes TEXT,
  proof_image_url TEXT
);

-- 5. revenue
CREATE TABLE IF NOT EXISTS revenue (
  month VARCHAR(4) NOT NULL UNIQUE,
  revenue INT NOT NULL
);
```

---

## 2. Struktur Folder, Global Component, Layout, Modul UI & Refactoring

### Fungsi Tiap Folder

| Folder | Fungsi | Aturan Isi |
| :--- | :--- | :--- |
| `harness/` | Panduan & plan sementara tim/AI | Dihapus di task `FINAL` |
| `dictionaries/` | Kamus teks multi-bahasa | Hanya `id.json` dan `en.json` (key harus identik) |
| `public/logo/` | Aset logo brand Bakery CRM | File gambar statis (`svg`, `png`, `webp`) |
| `public/placeholders/` | Gambar fallback jika foto kosong | Dipakai saat `image_url` null/kosong |
| `scripts/` | Script CLI satu kali jalan | Hanya `seed.ts` untuk inisialisasi DB |
| `app/api/auth/[...nextauth]/` | Endpoint handler NextAuth | Hanya `route.ts` |
| `app/login/` | Halaman login publik | `page.tsx` form login |
| `app/lib/` | Kontrak & logika backend | `definitions.ts` (semua TypeScript types) |
| `app/lib/data/` | Query baca database (`SELECT`) | 1 file per modul (`dashboard.ts`, `customers.ts`, `products.ts`, `invoices.ts`) |
| `app/lib/actions/` | Server Actions (`INSERT`/`UPDATE`/`DELETE`) | `'use server'`, 1 file per modul (`auth.ts`, `customers.ts`, `products.ts`, `invoices.ts`) |
| `app/lib/utils/` | Fungsi murni & helper | Tanpa UI/JSX (`format.ts`, `i18n.ts`, `upload.ts`) |
| `app/ui/shared/` | **Global components** | Dipakai **>= 2 modul**, tanpa teks hardcode |
| `app/ui/<modul>/` | Komponen UI khusus 1 modul | Tabel, grid, form untuk `dashboard`, `customers`, `products`, `invoices` |
| `app/dashboard/` | Route utama setelah login | `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx` |
| `app/dashboard/<modul>/` | Halaman CRUD per modul | `page.tsx` (list), `create/page.tsx`, `[id]/edit/page.tsx` |

### Global Component (`app/ui/shared/`)
- **Lokasi**: Semua komponen reusable ditaruh di `app/ui/shared/` (bukan membuat folder `/components` baru).
- **Syarat masuk `shared/`**: Dipakai minimal di 2 modul (contoh: `button.tsx`, `search.tsx`, `pagination.tsx`, `breadcrumbs.tsx`, `image-upload.tsx`, `status-badge.tsx`, `field-error.tsx`, `lang-switcher.tsx`, `skeletons.tsx`).
- **Larangan**: Tidak boleh hardcode teks Indonesia/Inggris; semua label wajib dikirim lewat `props` dari page/parent.

### Pemakaian `layout.tsx`
- **`app/layout.tsx` (Root Layout)**: Hanya untuk `<html>`, `<body>`, font, `globals.css`, dan metadata global. Jangan taruh sidebar atau query DB di sini.
- **`app/dashboard/layout.tsx` (Dashboard Shell)**: Memasang sidebar (`sidenav.tsx`), `LangSwitcher`, dan tombol logout. Otomatis membungkus `/dashboard` dan seluruh sub-route (`/dashboard/customers`, `/dashboard/products`, `/dashboard/invoices`). Halaman di dalamnya tidak boleh merender sidebar lagi.
- **Sub-route modul**: Tidak perlu membuat `layout.tsx` baru di dalam `customers/`, `products/`, atau `invoices/` kecuali ada sub-navigasi khusus.

### Pembuatan Modul UI (`app/ui/<modul>/` + `app/dashboard/<modul>/`)
Setiap modul mengikuti pola 4 lapis yang sama:
1. **Data** (`app/lib/data/<modul>.ts`): query `SELECT` terparameterisasi (`fetchFiltered*`, `fetch*Pages`, `fetch*ById`).
2. **Action** (`app/lib/actions/<modul>.ts`): mutasi `create*`, `update*`, `delete*` + validasi Zod `safeParse` + `revalidatePath` + `redirect`.
3. **UI Modul** (`app/ui/<modul>/`): komponen tabel/grid dan form (`*form.tsx` sebagai Client Component memakai `useActionState`, pakai komponen global dari `app/ui/shared/`).
4. **Route Page** (`app/dashboard/<modul>/`): `page.tsx` tetap tipis (Server Component dengan `export const dynamic = 'force-dynamic'`), tugasnya hanya `await searchParams`/`params`, fetch data + `getDictionary()`, lalu oper ke komponen di `app/ui/<modul>/`.

### Aturan Refactoring
- **Kapan refactor**: Saat kode di modul sendiri mulai duplikat (>= 2 tempat) atau terlalu panjang (> ~150 baris per komponen).
- **Arah ekstrak**: UI yang dipakai lintas modul pindahkan ke `app/ui/shared/`; fungsi murni lintas modul pindahkan ke `app/lib/utils/`.
- **Batas kepemilikan**: Hanya boleh refactor file milik sendiri. Dilarang mengubah atau "merapikan" kode milik orang lain yang sudah memenuhi kriteria task.

---

## 3. Kontrak Route Handler (`app/api/`)

> Baca data halaman (`SELECT`) wajib langsung dari `app/lib/data/` di Server Component, dan mutasi wajib lewat Server Actions (`app/lib/actions/`). Hanya 3 endpoint custom di bawah ini (selain NextAuth) yang dibuat di `app/api/`:

| Method & Endpoint | Pemilik | Input | Output |
| :--- | :--- | :--- | :--- |
| `GET /api/regions` | `O3` | `?level=province` atau `?parent=<code>` | `{ code: string; name: string }[]` |
| `GET /api/export/[modul]` | `O3` (`customers`), `O4` (`invoices`) | `?format=csv\|xls\|xlsx` atau `?template=1` | File download (`Content-Disposition: attachment`) |
| `POST /api/import/[modul]` | `O3` (`customers`), `O4` (`invoices`) | `multipart/form-data` (field `file`: `.csv`/`.xls`/`.xlsx`) | `{ inserted: number; failed: number; errors?: { row: number; message: string }[]; message?: string }` |

---

## 4. Namespace i18n (`dictionaries/id.json` & `dictionaries/en.json`)

Semua anggota boleh mengedit `id.json` dan `en.json` **hanya pada namespace miliknya**:

| Pemilik | Namespace |
| :--- | :--- |
| `O1` | `nav`, `common`, `auth`, `validation` |
| `O2` | `dashboard`, `errors` |
| `O3` | `customers`, `products` |
| `O4` | `invoices` |

---

## 5. Fase 0 — Fondasi & Kontrak Bersama (Merge ke `main` dulu)

Semua task Fase 0 wajib selesai dan di-merge ke `main` sebelum tim mulai bekerja paralel di Fase 1.

### `O1-01` — Setup Project & Dependencies
- **Pemilik**: `O1` | **Dependensi**: -
- **File**: `package.json`, `tsconfig.json`, `next.config.ts`, `app/globals.css`, `.env.example`
- **Selesai jika**:
  - `package.json` terpasang dependency final sesuai `RULES.md` (`next`, `react`, `react-dom`, `@vercel/postgres`, `next-auth@beta`, `bcrypt`, `zod`, `use-debounce`, `@vercel/blob`, `sharp`, `xlsx`, `clsx`, `@heroicons/react`, `@tailwindcss/forms`).
  - `next.config.ts` mengizinkan domain gambar remote (`images.remotePatterns` untuk Vercel Blob / placeholder).
  - `npm run build` berjalan tanpa error konfigurasi.

### `O1-02` — TypeScript Definitions (Kontrak Bersama)
- **Pemilik**: `O1` | **Dependensi**: `O1-01`
- **File**: `app/lib/definitions.ts`
- **Selesai jika**:
  - Mengekspor type: `User`, `Region`, `Customer`, `CustomerForm`, `Product`, `ProductForm`, `Invoice`, `InvoicesTable`, `InvoiceForm`, `Revenue`, `ActionState` (`{ errors?: Record<string, string[]>; message?: string | null }`), dan `Locale` (`'id' | 'en'`).

### `O1-03` — Database Seed
- **Pemilik**: `O1` | **Dependensi**: `O1-01`, `O1-02`
- **File**: `scripts/seed.ts` (hapus `scripts/seed.example.ts`)
- **Selesai jika**:
  - Membuat 6 tabel (`users`, `region`, `customers`, `products`, `invoices`, `revenue`) dan mengisi data awal (termasuk data `region` Kode Dagri) secara idempotent (`ON CONFLICT DO NOTHING`).
  - Password user di-hash menggunakan `bcrypt`.

### `O1-04` — Sistem Multi-Language (ID/EN)
- **Pemilik**: `O1` | **Dependensi**: `O1-02`
- **File**: `app/lib/utils/i18n.ts`, `dictionaries/id.json`, `dictionaries/en.json`, `app/ui/shared/lang-switcher.tsx` (hapus `dictionaries/id.example.json`)
- **Selesai jika**:
  - `getLocale()` membaca cookie `locale` (default `'id'`).
  - `getDictionary(locale?)` mengembalikan isi `id.json` atau `en.json` dengan key yang identik.
  - `LangSwitcher` mengubah cookie `locale` lalu `router.refresh()`.

### `O1-05` — Utilitas Format & Upload Shared
- **Pemilik**: `O1` (format) & `O3` (upload) | **Dependensi**: `O1-01`
- **File**: `app/lib/utils/format.ts` (hapus `format.example.ts`), `app/lib/utils/upload.ts`
- **Selesai jika**:
  - `format.ts` mengekspor `formatCurrency`, `formatDateToLocal`, `generatePagination`.
  - `upload.ts` mengekspor helper upload ke Vercel Blob dengan validasi MIME (`image/jpeg`, `image/png`, `image/webp`), ukuran maksimal `2MB`, dan auto-resize `< 500KB` pakai `sharp`.

### `O1-06` — Komponen Shared Dasar
- **Pemilik**: `O1` (`button`, `status-badge`, `field-error`), `O3` (`image-upload`), `O4` (`search`, `pagination`, `breadcrumbs`, `skeletons`)
- **Dependensi**: `O1-02`
- **File**: `app/ui/shared/{button,status-badge,field-error,image-upload,search,pagination,breadcrumbs,skeletons}.tsx` (hapus `example-component.tsx` setelah dipakai)
- **Selesai jika**:
  - Semua komponen ada di `app/ui/shared/`, tidak mengandung teks hardcode (terima label via props), dan `npm run build` lolos.

---

## 6. Fase 1 — Pengembangan Paralel per Orang

### Orang 1 (`O1`) — Auth, Layout & Landing (`feat/o1-core`)

#### `O1-07` — NextAuth v5 & Proteksi Route
- **Dependensi**: `O1-02`, `O1-03`
- **File**: `auth.config.ts`, `auth.ts`, `proxy.ts`, `app/api/auth/[...nextauth]/route.ts`, `app/lib/actions/auth.ts` (hapus `route.example.ts`)
- **Selesai jika**:
  - Login menggunakan `Credentials` memverifikasi email + password `bcrypt` dari tabel `users`.
  - `proxy.ts` melindungi semua route `/dashboard/*` dan mengarahkan user yang belum login ke `/login`.
  - `authenticate` dan `handleSignOut` diekspor dari `app/lib/actions/auth.ts`.

#### `O1-08` — Root Layout, Landing Page & Login Page
- **Dependensi**: `O1-04`, `O1-07`
- **File**: `app/layout.tsx`, `app/page.tsx`, `app/login/page.tsx` (hapus `page.example.tsx`)
- **Selesai jika**:
  - `app/page.tsx` menampilkan landing page Bakery CRM + tombol menuju `/login` atau `/dashboard`.
  - `app/login/page.tsx` memakai `useActionState(authenticate, undefined)` dan menampilkan pesan error kredensial tanpa crash.

#### `O1-09` — Dashboard Shell (Layout & Navigasi)
- **Dependensi**: `O1-04`, `O1-07`
- **File**: `app/dashboard/layout.tsx`, `app/ui/dashboard/sidenav.tsx`, `app/ui/dashboard/nav-links.tsx`
- **Selesai jika**:
  - Sidebar menampilkan link: Dashboard, Invoices, Customers, Products, `LangSwitcher`, dan tombol Logout (`handleSignOut`).
  - Semua label navigasi berasal dari dictionary (`ID`/`EN`).

---

### Orang 2 (`O2`) — Dashboard Analytics & Global Error Handling (`feat/o2-dashboard`)

#### `O2-01` — Data Query Dashboard
- **Dependensi**: `O1-02`, `O1-03`
- **File**: `app/lib/data/dashboard.ts`
- **Selesai jika**:
  - Mengekspor `fetchCardData()` (total omzet `paid`, total `pending`, jumlah invoice, jumlah customer aktif yang punya minimal 1 invoice `paid`), `fetchRevenue()` (12 bulan), dan `fetchLatestInvoices()` (5 transaksi terbaru).
  - Semua query dibungkus `try/catch` dan melempar `Error` yang jelas.

#### `O2-02` — UI Dashboard & Halaman Utama
- **Dependensi**: `O2-01`, `O1-06`, `O1-09`
- **File**: `app/ui/dashboard/{cards,revenue-chart,latest-invoices}.tsx`, `app/dashboard/page.tsx` (hapus `kpi-card.example.tsx` & `dashboard/page.example.tsx`)
- **Selesai jika**:
  - `app/dashboard/page.tsx` memanggil fetch secara paralel / `Suspense` dengan fallback skeleton.
  - Menampilkan 4 KPI Card, grafik 12 bulan, dan 5 invoice terbaru dengan format Rupiah dan teks dari dictionary.

#### `O2-03` — Global Loading, Error & Not Found
- **Dependensi**: `O1-04`, `O1-06`
- **File**: `app/not-found.tsx`, `app/dashboard/loading.tsx`, `app/dashboard/error.tsx`, `app/dashboard/not-found.tsx`
- **Selesai jika**:
  - `error.tsx` adalah Client Component dengan tombol `reset()` (coba lagi).
  - `not-found.tsx` menampilkan halaman 404 yang rapi dengan link kembali ke `/dashboard`.

---

### Orang 3 (`O3`) — CRM Customers & Katalog Products (`feat/o3-crm`)

#### `O3-01` — Data & Actions Customers
- **Dependensi**: `O1-02`, `O1-05`
- **File**: `app/lib/data/customers.ts`, `app/lib/actions/customers.ts`
- **Selesai jika**:
  - `data/customers.ts` mengekspor `fetchFilteredCustomers`, `fetchCustomersPages`, `fetchCustomerById`, `fetchCustomerOptions`.
  - `fetchFilteredCustomers` membedakan **Customer** (punya minimal 1 invoice `'paid'`) vs **Lead / Prospek** (baru punya invoice `'pending'` / belum bayar) lewat query `EXISTS (...)` tanpa ubah skema tabel.
  - `actions/customers.ts` mengekspor `createCustomer`, `updateCustomer`, `deleteCustomer` dengan validasi Zod `safeParse`, upload avatar opsional via `upload.ts`, `revalidatePath`, dan `redirect`.

#### `O3-02` — Halaman & UI Customers
- **Dependensi**: `O3-01`, `O1-06`
- **File**: `app/ui/customers/{customers-table,customer-form}.tsx`, `app/dashboard/customers/{page,create/page,[id]/edit/page}.tsx` (hapus `*.example.*` di folder terkait)
- **Selesai jika**:
  - List customers mendukung search (`?query=`) + pagination (`?page=`), menampilkan segmen (`retail`/`reseller`/`b2b`), badge status (`Customer` jika sudah ada invoice `paid`, `Lead` jika belum), kontak, wilayah, catatan CRM, dan avatar.
  - Form create & edit mendukung profil lengkap (`gender`, `birthdate`, `address`) + cascading dropdown Provinsi dan Kabupaten/Kota (`app/api/regions/route.ts`), menampilkan error per field; halaman edit memanggil `notFound()` jika customer tidak ditemukan.
  - Mendukung Export (CSV UTF-8 BOM, XLS, XLSX) dan Import massal Customers (`app/api/export/customers/route.ts`, `app/api/import/customers/route.ts`) lengkap dengan unduh template, validasi duplikasi email/wilayah/tanggal, dan log error per baris.

#### `O3-03` — Data & Actions Products
- **Dependensi**: `O1-02`, `O1-05`
- **File**: `app/lib/data/products.ts`, `app/lib/actions/products.ts`
- **Selesai jika**:
  - `data/products.ts` mengekspor `fetchFilteredProducts`, `fetchProductsPages`, `fetchProductById`, `fetchProductOptions`.
  - `actions/products.ts` mengekspor `createProduct`, `updateProduct`, `deleteProduct` dengan validasi Zod `safeParse` dan upload foto produk via `upload.ts`.

#### `O3-04` — Halaman & UI Products
- **Dependensi**: `O3-03`, `O1-06`
- **File**: `app/ui/products/{products-grid,product-form}.tsx`, `app/dashboard/products/{page,create/page,[id]/edit/page}.tsx` (hapus `*.example.*` di folder terkait)
- **Selesai jika**:
  - List products menampilkan kartu produk (foto, kategori, harga Rupiah, status tersedia), mendukung search, filter kategori, dan pagination.
  - Form create & edit mendukung preview + upload foto; halaman edit memanggil `notFound()` jika produk tidak ada.

---

### Orang 4 (`O4`) — Orders & Invoices (`feat/o4-invoices`)

#### `O4-01` — Data & Actions Invoices
- **Dependensi**: `O1-02`, `O1-05`
- **File**: `app/lib/data/invoices.ts`, `app/lib/actions/invoices.ts` (hapus `module-data.example.ts` & `module-action.example.ts` jika tidak ada modul lain yang butuh)
- **Selesai jika**:
  - `data/invoices.ts` mengekspor `fetchFilteredInvoices(query, status, currentPage)`, `fetchInvoicesPages(query, status)`, `fetchInvoiceById(id)`.
  - `actions/invoices.ts` mengekspor `createInvoice`, `updateInvoice`, `deleteInvoice` dengan validasi Zod `safeParse` (`amount > 0`, `status` valid) + upload `proof_image_url` opsional via `upload.ts`.

#### `O4-02` — Halaman & UI Invoices
- **Dependensi**: `O4-01`, `O3-01` (`fetchCustomerOptions`), `O3-03` (`fetchProductOptions`), `O1-06`
- **File**: `app/ui/invoices/{invoices-table,invoice-form}.tsx`, `app/dashboard/invoices/{page,create/page,[id]/edit/page}.tsx` (hapus `*.example.*` di folder terkait)
- **Selesai jika**:
  - List invoices mendukung search, filter status (`all`/`pending`/`paid`), pagination, badge status, serta tombol edit & delete.
  - Mendukung Export (CSV UTF-8 BOM, XLS, XLSX) dan Import massal Invoices (`app/api/export/invoices/route.ts`, `app/api/import/invoices/route.ts`) lengkap dengan unduh template, lookup relasi customer, parsing tanggal serial Excel & ISO, dan log error per baris.
  - Form create & edit memilih customer + product (opsional), mengisi nominal, status, catatan custom cake, dan upload foto referensi/bukti bayar; menampilkan error per field.
  - Halaman edit memanggil `notFound()` jika invoice tidak ada.

---

## 7. Fase 2 — Integrasi, Uji Error & `FINAL`

### `ALL-01` — Integrasi & Verifikasi Menyeluruh
- **Pemilik**: Semua (`O1`–`O4`) | **Dependensi**: Semua task Fase 0 & Fase 1
- **Selesai jika**:
  - Semua branch sudah di-merge ke `main`.
  - Tidak ada file `*.example.*` yang tersisa di `app/`, `dictionaries/`, `scripts/`.
  - `id.json` dan `en.json` lengkap dan memiliki key yang sama persis.
  - Uji manual lulus:
    1. Login salah password tampil pesan error (tidak crash).
    2. Akses `/dashboard/invoices/id-ngawur/edit` (dan customers/products) tampil halaman `not-found.tsx`.
    3. Submit form kosong tampil error per field.
    4. Upload file non-gambar atau > 2MB ditolak dengan pesan jelas.
    5. Toggle `ID | EN` mengubah bahasa di seluruh halaman.
    6. Upload gambar valid (> 500KB) otomatis ter-resize `< 500KB` + cascading dropdown Provinsi & Kota bekerja.
    7. Export CSV (UTF-8 BOM), XLS, dan XLSX terbuka rapi di Excel.
    8. Import file valid masuk DB, sedangkan baris email duplikat / wilayah atau relasi customer invalid muncul di log error.
  - `npm run build` dan `npm run lint` lolos tanpa error.

### `FINAL` — Hapus Folder Harness
- **Pemilik**: Lead / `O1` | **Dependensi**: `ALL-01`
- **Selesai jika**:
  - Seluruh proyek sudah selesai, terverifikasi build & deploy.
  - Folder `harness/` dihapus dari repository.

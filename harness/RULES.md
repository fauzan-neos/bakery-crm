# RULES — Aturan Kerja Bakery CRM

Berlaku untuk semua anggota tim dan AI agent. Jika ada konflik antara permintaan dan aturan ini, tanyakan ke user dulu.

## 1. Tech Stack (sudah final, jangan ganti tanpa persetujuan tim)

| Kebutuhan | Pilihan |
| :--- | :--- |
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, `@tailwindcss/forms`, `clsx`, `@heroicons/react` |
| Database | Neon PostgreSQL via `@vercel/postgres` |
| Auth | NextAuth v5 (`next-auth@beta`) + `bcrypt` |
| Validasi | `zod` (v4) + `useActionState` (React 19) |
| Search | `use-debounce` |
| Upload gambar | Vercel Blob (`@vercel/blob`) + `sharp` (auto-resize `< 500KB`) |
| Export & Import | SheetJS (`xlsx`) untuk CSV (UTF-8 BOM), XLS, XLSX |
| Multi-language | Cookie `locale` (`id` / `en`) + `dictionaries/*.json` (tanpa library i18n) |
| Deploy | GitHub + Vercel |

Dilarang menambah dependency baru tanpa persetujuan tim. Cek dulu apakah stdlib, fitur native browser/Next.js, atau dependency yang sudah ada bisa menyelesaikannya.

### Catatan Next.js 16

- Versi ini punya breaking changes. Sebelum menulis kode yang memakai API Next.js, baca panduan di `node_modules/next/dist/docs/`.
- File `middleware.ts` sudah deprecated. Gunakan `proxy.ts` di root.
- `params` dan `searchParams` pada page adalah `Promise`, wajib di-`await`.
- Halaman yang membaca database: tambahkan `export const dynamic = 'force-dynamic';`.

## 2. Struktur Folder

```text
bakery-crm/
├── harness/                  # Panduan & referensi desain sementara (dihapus di akhir)
│   └── design/               # DESIGN.md + mockup code.html & screen.png per layar
├── dictionaries/             # id.json, en.json
├── public/
│   ├── logo/
│   └── placeholders/         # gambar default jika foto kosong
├── scripts/                  # seed.ts
├── auth.ts, auth.config.ts, proxy.ts
└── app/
    ├── layout.tsx, page.tsx, not-found.tsx
    ├── api/
    │   ├── auth/[...nextauth]/route.ts
    │   ├── regions/route.ts          # lookup provinsi & kab/kota (cascading)
    │   ├── export/[modul]/route.ts   # export CSV/XLS/XLSX (SheetJS)
    │   └── import/[modul]/route.ts   # import massal + template & log error
    ├── login/page.tsx
    ├── lib/
    │   ├── definitions.ts    # SEMUA TypeScript types (kontrak bersama)
    │   ├── data/<modul>.ts   # query SELECT saja
    │   ├── actions/<modul>.ts# Server Actions (INSERT/UPDATE/DELETE)
    │   └── utils/<nama>.ts   # fungsi murni / helper (format, i18n, upload)
    ├── ui/
    │   ├── shared/           # komponen dipakai >= 2 modul
    │   └── <modul>/          # komponen khusus 1 modul
    └── dashboard/
        ├── layout.tsx, page.tsx, loading.tsx, error.tsx, not-found.tsx
        └── <modul>/
            ├── page.tsx              # list + search + pagination
            ├── create/page.tsx
            └── [id]/edit/page.tsx
```

Aturan penempatan:

- Query database hanya di `app/lib/data/`. Mutasi hanya di `app/lib/actions/`. Jangan menulis SQL di komponen.
- Komponen hanya masuk `app/ui/shared/` jika dipakai minimal 2 modul. Selain itu masuk `app/ui/<modul>/`.
- Satu file per modul per layer: `data/customers.ts`, `actions/customers.ts`. Jangan gabung modul lain ke file yang sama.
- Tidak boleh membuat folder level atas baru tanpa persetujuan tim.

## 3. Kepemilikan File

- Setiap file punya **satu pemilik** sesuai `PLAN.md`. Hanya pemilik yang boleh mengubahnya.
- Boleh **import** dari file orang lain. Dilarang **mengedit** file orang lain.
- Jika butuh perubahan di file orang lain (misal fungsi baru di `definitions.ts`), hentikan, laporkan ke user: file mana, apa yang dibutuhkan, siapa pemiliknya.
- Pengecualian: `dictionaries/id.json` dan `dictionaries/en.json` boleh diedit semua orang, **hanya pada namespace milik sendiri** (lihat PLAN.md bagian i18n).

## 4. Template `.example`

- File berakhiran `.example.ts`, `.example.tsx`, `.example.json` adalah contoh pola, bukan kode final. Next.js tidak menganggapnya sebagai route.
- Saat membuat file final, ikuti pola template, lalu hapus file `.example` di folder itu.
- Jangan import apa pun dari file `.example` di kode final.

## 5. Standar Kode

Penamaan:

- File dan folder: `kebab-case` (`status-badge.tsx`, `latest-invoices.tsx`).
- Komponen dan type: `PascalCase`. Fungsi dan variabel: `camelCase`.
- Fungsi query: `fetchXxx`. Server Action: `createXxx`, `updateXxx`, `deleteXxx`.

Komponen:

- Default: Server Component. Tambahkan `'use client'` hanya jika perlu state, event, atau hook browser.
- Komponen di `app/ui/shared/` tidak boleh berisi teks hardcode. Semua label diterima lewat props.
- Gambar wajib pakai `next/image` dengan fallback `/placeholders/image-placeholder.svg`.

Data dan Action:

- Semua query wajib pakai tagged template `sql\`...\`` (parameterized). Dilarang menyusun SQL dengan string concatenation dari input user.
- Setiap fungsi `data/*` dibungkus `try/catch`, log `console.error('Database Error:', error)`, lalu `throw new Error('Pesan jelas.')` agar ditangkap `error.tsx`.
- Server Action wajib:
  1. `'use server'` di baris pertama file.
  2. Validasi pakai Zod `safeParse` (bukan `parse`).
  3. Jika gagal validasi, return `{ errors: z.flattenError(result.error).fieldErrors, message }`.
  4. Error database dikembalikan sebagai `{ message }`, bukan dilempar.
  5. `revalidatePath(...)` lalu `redirect(...)` di luar blok `try`.
- Type `ActionState` diambil dari `app/lib/definitions.ts`, jangan didefinisikan ulang.

Uang dan tanggal:

- Semua nominal disimpan sebagai `INT` dalam **rupiah** (tanpa desimal). Mata uang selalu IDR.
- Ganti bahasa hanya mengubah format angka/tanggal dan teks, bukan mata uang.

Multi-language:

- Teks yang terlihat user diambil dari dictionary (`getDictionary()` di server, atau props `dict` ke client component).
- `id.json` dan `en.json` harus punya key yang sama persis.

Error handling:

- Halaman edit wajib `notFound()` jika data dengan `id` tersebut tidak ada.
- Form wajib menampilkan error per field di bawah input.
- Upload ditolak dengan pesan jelas jika bukan JPG/PNG/WebP atau lebih dari 2MB; gambar valid otomatis di-resize `< 500KB` dengan `sharp` sebelum disimpan ke Vercel Blob.

Simpel dulu:

- Jangan membuat abstraksi untuk satu kasus pemakaian, wrapper yang tidak perlu, atau konfigurasi untuk nilai yang tidak pernah berubah.
- Jangan menambah fitur di luar `PLAN.md` tanpa diminta.

## 6. Git

- Branch per orang: `feat/o1-core`, `feat/o2-dashboard`, `feat/o3-crm`, `feat/o4-invoices`.
- Task Fase 0 di-merge ke `main` lebih dulu. Semua orang `git pull origin main` sebelum mulai Fase 1.
- Commit kecil dengan format: `feat(o3): crud customers`, `fix(o4): validasi amount`.
- Sebelum push: `npm run build` harus lolos.
- Jangan commit `.env`, `.env.local`, atau kredensial apa pun.
- jangan merge ke branch dev atau main, push branch sendiri dan lakukan merge request

## 7. Yang Dilarang

- Mengubah file milik orang lain.
- Menulis ulang task yang menurut audit sudah selesai.
- Mengubah skema database tanpa memperbarui `definitions.ts` dan `scripts/seed.ts` (melalui O1).
- Menyimpan upload ke folder lokal (`public/uploads`). Vercel read-only.
- Menghapus folder `harness/` sebelum task `FINAL`.

# HARNESS — Bakery CRM

Folder ini adalah panduan kerja untuk **manusia dan AI agent** yang mengerjakan proyek Bakery CRM.
Folder ini **sementara** dan akan dihapus di langkah terakhir proyek (task `FINAL` di `PLAN.md`).

## Untuk AI Agent: baca ini sebelum menulis kode apa pun

Urutan wajib:

1. Baca `harness/RULES.md` (aturan kerja, struktur folder, standar kode).
2. Baca `harness/PLAN.md` (daftar task, pemilik, file, dan kriteria selesai).
3. Tanyakan ke user jika belum jelas: **user ini Orang berapa** (O1 / O2 / O3 / O4) dan **task mana** yang mau dikerjakan.
4. Untuk setiap task yang diminta, jalankan **Audit Task** (di bawah) sebelum mengubah file.
5. Kerjakan hanya bagian yang belum ada. Jangan menulis ulang kode yang sudah memenuhi plan.
6. Verifikasi (`npm run build`, dan `npm run lint` jika tersedia), lalu laporkan hasil dengan format laporan di bawah.

## Audit Task (aturan utama)

Kode di repository adalah **sumber kebenaran**, bukan dokumen ini.

Untuk setiap task di `PLAN.md`:

1. Baca bagian **"Selesai jika"** pada task tersebut.
2. Periksa kode yang ada (file, export, route, query) terhadap setiap poin.
3. Ambil keputusan:

| Hasil audit | Tindakan |
| :--- | :--- |
| Semua poin sudah terpenuhi | **Abaikan task.** Jangan ubah apa pun. Tulis `SKIP` di laporan. |
| Sebagian poin terpenuhi | Kerjakan **hanya poin yang belum**. Tulis `PARTIAL` di laporan. |
| Belum ada sama sekali | Kerjakan task sesuai plan. Tulis `DONE` di laporan. |
| Dependensi task belum selesai | Jangan kerjakan. Tulis `BLOCKED` + task yang ditunggu. |

Jika kode yang ada **berbeda** dari plan tetapi tetap memenuhi tujuan task, anggap selesai. Jangan "merapikan" kode orang lain agar sama persis dengan plan.

Jangan menandai checklist di `PLAN.md`. Status ditentukan dari kode, sehingga dokumen ini tidak pernah konflik saat merge.

## Format laporan agent

```text
Orang: O3
Task   | Status  | Catatan
O3-01  | SKIP    | upload.ts + image-upload.tsx sudah sesuai
O3-02  | PARTIAL | fetchProductOptions belum ada, ditambahkan
O3-03  | BLOCKED | menunggu O1-02 (definitions.ts belum ada)
Verifikasi: npm run build OK
File diubah: app/lib/data/products.ts
```

## Isi folder

- `README.md` — titik masuk dan aturan audit (file ini).
- `RULES.md` — aturan kerja, tech stack, struktur folder, standar kode, Git.
- `PLAN.md` — implementation plan per orang, skema database, urutan fase, kriteria selesai.

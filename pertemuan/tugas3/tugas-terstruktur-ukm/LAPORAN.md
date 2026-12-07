# Laporan Singkat Tugas Terstruktur — Praktikum Web Modul 3

**Nama / NIM :** ______________________
**Kelas :** ______________________
**Proyek :** Direktori UKM Kampus (Next.js 16 App Router, TypeScript)

## 1. Deskripsi Aplikasi
Aplikasi ini adalah direktori unit kegiatan mahasiswa (UKM). Pengunjung bisa melihat daftar UKM,
memfilter berdasarkan kategori atau mencari nama, membuka detail UKM, dan melihat agenda kegiatan.
Data disimpan lokal di `data/ukm.ts`, jadi aplikasi tidak butuh database atau API.

## 2. Struktur Folder
```
app/
  layout.tsx            Root Layout (Navbar + footer)
  page.tsx              Beranda (/)
  tentang/page.tsx      Halaman statis (/tentang)
  kegiatan/page.tsx     Halaman statis (/kegiatan)
  ukm/layout.tsx        Nested Layout (banner pendaftaran)
  ukm/page.tsx          Direktori UKM (/ukm)
  ukm/[id]/page.tsx     Dynamic Route (/ukm/basket, dst.)
  not-found.tsx         Halaman 404 custom
components/
  Navbar.tsx            Client Component, Active Link dengan usePathname()
  FilterUkm.tsx         Client Component, filter kategori + pencarian
  TombolGabung.tsx      Client Component, tombol daftar dengan useState
data/ukm.ts             Data UKM (tipe `Ukm`)
```

## 3. Penjelasan Fitur
1. **Root Layout & Active Link.** `app/layout.tsx` memasang `Navbar` dan footer sekali untuk semua halaman.
   `Navbar` memakai `usePathname()` untuk menandai menu yang sedang dibuka, sehingga harus `'use client'`.
2. **Halaman statis.** Beranda, Tentang, dan Kegiatan tidak butuh interaksi, jadi tetap Server Component.
3. **Nested Layout.** `app/ukm/layout.tsx` hanya membungkus `/ukm` dan `/ukm/[id]`, sehingga banner pendaftaran
   tidak muncul di halaman lain.
4. **Dynamic Route.** `app/ukm/[id]/page.tsx` membaca `id` dengan `await params` (wajib di Next.js 16),
   mencari UKM di data, dan memanggil `notFound()` bila tidak ada.
5. **not-found.** `app/not-found.tsx` menampilkan halaman 404 khusus saat alamat atau ID UKM tidak ada.
6. **Server vs Client Component.** `'use client'` hanya dipasang di `Navbar`, `FilterUkm`, dan `TombolGabung`
   karena memakai `usePathname`, `useState`, dan `onClick`. Halaman lain tetap Server Component.

## 4. Screenshot
(Jalankan `npm run dev`, buka tiap alamat di bawah, lalu tempel screenshot.)

| Halaman | Alamat | Screenshot |
|---|---|---|
| Beranda | `/` | _tempel di sini_ |
| Direktori UKM + banner Nested Layout | `/ukm` | _tempel di sini_ |
| Filter kategori aktif | `/ukm` (klik kategori) | _tempel di sini_ |
| Detail UKM + tombol daftar | `/ukm/basket` | _tempel di sini_ |
| Agenda Kegiatan | `/kegiatan` | _tempel di sini_ |
| Tentang | `/tentang` | _tempel di sini_ |
| Halaman 404 | `/ukm/tidak-ada` | _tempel di sini_ |

## 5. Kendala dan Solusi
(Tuliskan kendala yang kamu temui sendiri, misalnya error `params is a Promise` atau lupa `'use client'`,
beserta cara mengatasinya.)

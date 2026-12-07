# Inventaris UKM (Tugas Modul 4 Praktikum Web)

Aplikasi Next.js 16 (App Router, TypeScript, Tailwind CSS) untuk mengelola stok barang usaha kecil.
Proyek ini melatih tiga hal dari Modul 4:

1. Mengambil data dari **API publik gratis** (DummyJSON Products) di Server Component, lengkap dengan `loading.tsx`, `error.tsx`, dan halaman detail `[id]` dengan `notFound()`.
2. Membuat **Route Handlers CRUD** sendiri di `app/api/barang` (GET, POST, PATCH, DELETE) dengan validasi input (400) dan pengecekan ID (404).
3. Menghubungkan **Client Component** ke API sendiri, lalu menguji semua endpoint dengan **Postman**.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Node.js minimal versi 20.9.

## Struktur Folder

```
tugas4/
├── app/
│   ├── api/
│   │   └── barang/
│   │       ├── route.ts            # GET (daftar/cari/filter) & POST (tambah)
│   │       └── [id]/route.ts       # GET (detail), PATCH, & DELETE
│   ├── components/
│   │   ├── BarangClient.tsx        # UI interaktif terhubung ke /api/barang
│   │   └── NavLinks.tsx            # Navigasi atas
│   ├── lib/
│   │   ├── barangstore.ts          # Penyimpanan data barang di memori server
│   │   └── referensi.ts            # Fungsi fetch ke API publik DummyJSON
│   ├── referensi/
│   │   ├── [id]/page.tsx           # Detail produk (notFound jika ID tidak ada)
│   │   ├── error.tsx               # Penanganan error ('use client')
│   │   ├── loading.tsx             # Tampilan saat memuat data
│   │   └── page.tsx                # Daftar produk dari API publik
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                    # Halaman utama: Inventaris Barang
└── public/
```

## Endpoint API

| Metode | URL | Keterangan | Status |
|---|---|---|---|
| GET | `/api/barang` | Semua barang. Filter: `?cari=kaos`, `?kategori=Makanan` | 200 |
| POST | `/api/barang` | Tambah barang (body JSON) | 201, 400 |
| GET | `/api/barang/:id` | Detail satu barang | 200, 404 |
| PATCH | `/api/barang/:id` | Ubah `harga` dan/atau `stok` | 200, 400, 404 |
| DELETE | `/api/barang/:id` | Hapus barang | 200, 404 |

Contoh body POST:

```json
{ "nama": "Pulpen Gel Biru", "kategori": "Alat Tulis", "harga": 5000, "stok": 50, "satuan": "pcs" }
```

Aturan validasi:

- `nama` wajib diisi, `harga` harus angka lebih dari 0, `stok` harus bilangan bulat 0 atau lebih.
- PATCH wajib membawa minimal `harga` atau `stok`, dan nilainya harus valid.
- Data disimpan di memori server, jadi kembali ke data awal setiap server di-restart.

## Skenario Uji Postman

Server harus berjalan (`npm run dev`). Untuk POST dan PATCH: tab **Body**, pilih **raw**, format **JSON**.

| No | Skenario | Request | Body | Hasil |
|---|---|---|---|---|
| 1 | Ambil semua | `GET /api/barang` | - | 200 OK, 10 barang |
| 2 | Cari | `GET /api/barang?cari=kaos` | - | 200 OK, 1 barang |
| 3 | Filter kategori | `GET /api/barang?kategori=Makanan` | - | 200 OK, 3 barang |
| 4 | Detail | `GET /api/barang/1` | - | 200 OK |
| 5 | Detail ID fiktif | `GET /api/barang/999` | - | 404 Not Found |
| 6 | Tambah | `POST /api/barang` | `{"nama":"Pulpen Gel Biru","kategori":"Alat Tulis","harga":5000,"stok":50,"satuan":"pcs"}` | 201 Created, `id: 11` |
| 7 | Validasi kosong | `POST /api/barang` | `{"nama":"","harga":0,"stok":-1}` | 400 Bad Request |
| 8 | Ubah stok | `PATCH /api/barang/1` | `{"stok":30}` | 200 OK |
| 9 | Ubah harga | `PATCH /api/barang/1` | `{"harga":90000}` | 200 OK |
| 10 | PATCH tidak valid | `PATCH /api/barang/1` | `{"stok":-5}` | 400 Bad Request |
| 11 | PATCH ID fiktif | `PATCH /api/barang/999` | `{"stok":10}` | 404 Not Found |
| 12 | Hapus | `DELETE /api/barang/3` | - | 200 OK |
| 13 | Hapus ID fiktif | `DELETE /api/barang/999` | - | 404 Not Found |

File koleksi `Inventaris_UKM.postman_collection.json` (di luar folder ini) bisa langsung di-import lewat tombol **Import** di Postman.

## API Publik yang Dipakai

[DummyJSON Products](https://dummyjson.com/docs/products), gratis dan tanpa API Key:

- `https://dummyjson.com/products?limit=6` untuk daftar produk
- `https://dummyjson.com/products/{id}` untuk detail produk (404 jika ID tidak ada)

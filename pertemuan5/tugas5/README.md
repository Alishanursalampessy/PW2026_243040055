# Daftar Tugas Mahasiswa — Modul 5 Praktikum Web

Next.js (App Router) + Prisma ORM + Supabase (PostgreSQL).
Fitur: Create, Read, Update (edit + tandai selesai), Delete, dan pencarian (`contains`).

## Cara memasang
1. Dari folder `pertemuan5/tugas-todo-mahasiswa`, pasang dependensi: `npm install`.
2. Isi `DATABASE_URL` dan `DIRECT_URL` di file `.env` dengan URL database Supabase milikmu.
3. Buat tabel: `npx prisma db push`.
4. Jalankan aplikasi: `npm run dev`, lalu buka http://localhost:3000.

// app/buku/page.tsx
import FilterBuku from '@/components/FilterBuku';
import { daftarBuku } from '@/data/buku';

export default function KatalogBukuPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Katalog Buku</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih kategori atau salah satu buku di bawah untuk melihat ringkasan dan
        lokasi raknya.
      </p>

      {/* Client Component untuk filter kategori (Latihan 2) */}
      <FilterBuku daftarBuku={daftarBuku} />
    </div>
  );
}

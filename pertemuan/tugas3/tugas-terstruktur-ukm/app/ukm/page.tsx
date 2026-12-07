// app/ukm/page.tsx
import FilterUkm from '@/components/FilterUkm';
import { daftarUkm } from '@/data/ukm';

export default function DirektoriUkmPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Direktori UKM</h1>
      <p className="mt-1 text-sm text-slate-600">
        Pilih kategori atau cari nama UKM, lalu buka detailnya.
      </p>
      <FilterUkm daftarUkm={daftarUkm} />
    </div>
  );
}

// app/page.tsx  (halaman statis 1)
import Link from 'next/link';
import { daftarUkm } from '@/data/ukm';

export default function HomePage() {
  const ukmPilihan = daftarUkm.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="rounded-2xl bg-indigo-700 p-8 text-white">
        <h1 className="text-3xl font-bold leading-tight">
          Temukan UKM yang cocok untukmu
        </h1>
        <p className="mt-3 max-w-xl text-indigo-100">
          Lihat daftar unit kegiatan mahasiswa, jadwal latihan, dan lokasi
          sekretariatnya dalam satu tempat.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/ukm"
            className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
          >
            Lihat Direktori UKM
          </Link>
          <Link
            href="/kegiatan"
            className="rounded-lg border border-indigo-300 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-600"
          >
            Agenda Kegiatan
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">UKM Populer</h2>
          <Link href="/ukm" className="text-sm font-medium text-indigo-700 hover:underline">
            Semua UKM &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {ukmPilihan.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                {ukm.ikon}
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">{ukm.nama}</h3>
              <p className="mt-1 text-sm text-slate-600">{ukm.singkat}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

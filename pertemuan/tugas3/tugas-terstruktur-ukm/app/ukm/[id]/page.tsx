// app/ukm/[id]/page.tsx  (Dynamic Route)
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TombolGabung from '@/components/TombolGabung';
import { daftarUkm } from '@/data/ukm';

export function generateStaticParams() {
  return daftarUkm.map((ukm) => ({ id: ukm.id }));
}

export default async function DetailUkmPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ukm = daftarUkm.find((item) => item.id === id);

  if (!ukm) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/ukm" className="inline-block text-sm font-medium text-indigo-700 hover:underline">
        &larr; Kembali ke Direktori UKM
      </Link>

      <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-indigo-50 text-4xl">
            {ukm.ikon}
          </div>
          <div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              {ukm.kategori}
            </span>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">{ukm.nama}</h1>
          </div>
        </div>

        <p className="mt-6 leading-relaxed text-slate-700">{ukm.deskripsi}</p>

        <dl className="mt-5 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-slate-500">Jadwal</dt>
            <dd className="font-medium text-slate-800">{ukm.jadwal}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500">Lokasi</dt>
            <dd className="font-medium text-slate-800">{ukm.lokasi}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-slate-100 pt-6">
          <TombolGabung namaUkm={ukm.nama} jumlahAwal={ukm.anggota} />
        </div>
      </article>
    </div>
  );
}

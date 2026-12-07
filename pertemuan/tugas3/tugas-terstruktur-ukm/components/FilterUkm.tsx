// components/FilterUkm.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { KategoriUkm, Ukm } from '@/data/ukm';

type PilihanFilter = 'Semua' | KategoriUkm;

const daftarFilter: PilihanFilter[] = ['Semua', 'Olahraga', 'Seni', 'Akademik', 'Sosial'];

export default function FilterUkm({ daftarUkm }: { daftarUkm: Ukm[] }) {
  const [filterAktif, setFilterAktif] = useState<PilihanFilter>('Semua');
  const [kataKunci, setKataKunci] = useState<string>('');

  const ukmTampil = daftarUkm.filter((ukm) => {
    const cocokKategori = filterAktif === 'Semua' || ukm.kategori === filterAktif;
    const cocokNama = ukm.nama.toLowerCase().includes(kataKunci.trim().toLowerCase());
    return cocokKategori && cocokNama;
  });

  return (
    <div>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {daftarFilter.map((kategori) => (
            <button
              key={kategori}
              type="button"
              onClick={() => setFilterAktif(kategori)}
              aria-pressed={filterAktif === kategori}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition ${
                filterAktif === kategori
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-indigo-50'
              }`}
            >
              {kategori}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Cari nama UKM..."
          aria-label="Cari nama UKM"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 sm:w-64"
        />
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Menampilkan {ukmTampil.length} dari {daftarUkm.length} UKM
      </p>

      {ukmTampil.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          Tidak ada UKM yang cocok. Ubah kategori atau kata kunci pencarian.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ukmTampil.map((ukm) => (
            <Link
              key={ukm.id}
              href={`/ukm/${ukm.id}`}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition hover:border-indigo-400 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-indigo-50 text-2xl">
                  {ukm.ikon}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                  {ukm.kategori}
                </span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{ukm.nama}</h2>
              <p className="mt-1 text-sm text-slate-600">{ukm.singkat}</p>
              <p className="mt-3 text-xs text-slate-500">{ukm.anggota} anggota</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

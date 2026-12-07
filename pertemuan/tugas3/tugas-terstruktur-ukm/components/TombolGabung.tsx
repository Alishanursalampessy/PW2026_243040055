// components/TombolGabung.tsx
'use client';

import { useState } from 'react';

interface TombolGabungProps {
  namaUkm: string;
  jumlahAwal: number;
}

export default function TombolGabung({ namaUkm, jumlahAwal }: TombolGabungProps) {
  const [bergabung, setBergabung] = useState<boolean>(false);
  const jumlahAnggota = bergabung ? jumlahAwal + 1 : jumlahAwal;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        onClick={() => setBergabung((prev) => !prev)}
        className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
          bergabung
            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
            : 'bg-indigo-600 text-white hover:bg-indigo-700'
        }`}
      >
        {bergabung ? '✓ Terdaftar (klik untuk batal)' : `Daftar ke ${namaUkm}`}
      </button>
      <span className="text-sm text-slate-600">
        <strong>{jumlahAnggota}</strong> anggota
      </span>
    </div>
  );
}

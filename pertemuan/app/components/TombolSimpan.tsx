'use client';

import {useState} from 'react';

interface TombolSimpanProps {
    judulBuku: string;
}

export default function TombolSimpan({judulBuku}: TombolSimpanProps) {
    const [tersimpan, setTersimpan] = useState<boolean>(false);
    const [jumlahPembaca, setJumlahPembaca] = useState<number>(0);

    function handleKlik() {
        if (tersimpan) {
            setTersimpan(false);
            setJumlahPembaca(prev => prev - 1);
        } else {
            setTersimpan(true);
            setJumlahPembaca(prev => prev + 1);
        }
    }
    return (
<div className="flex flex-wrap items-center gap-4">
<button
type="button"
onClick={handleKlik}
className={`cursor-pointer rounded-lg px-5 py-2.5 text-sm font-semibold transition ${
tersimpan
? 'bg-emerald-600 text-white hover:bg-emerald-700'
: 'border border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white'
}`}
>
{tersimpan ? '✓ Tersimpan di Daftar Baca' : '+ Simpan ke Daftar Baca'}
</button>
<span className="text-sm text-slate-600">
{jumlahPembaca} mahasiswa menyimpan <strong>{judulBuku}</strong>
</span>
</div>
);
}
'use client';

import { useEffect, useState } from 'react';
import type { Barang } from '@/lib/barangstore';

const KATEGORI_LIST = ['Semua', 'Merchandise', 'Makanan', 'Minuman', 'Alat Tulis'];
const BATAS_MENIPIS = 5; // stok di bawah atau sama dengan angka ini dianggap menipis

// Warna aksen setiap kategori pada kartu barang
const WARNA_KATEGORI: Record<string, string> = {
  Merchandise: 'from-indigo-600 to-violet-600',
  Makanan: 'from-orange-500 to-amber-500',
  Minuman: 'from-sky-600 to-cyan-500',
  'Alat Tulis': 'from-rose-500 to-pink-500',
};
const WARNA_DEFAULT = 'from-stone-600 to-stone-500';

function formatRupiah(angka: number) {
  return `Rp ${angka.toLocaleString('id-ID')}`;
}

export default function BarangClient() {
  const [daftarBarang, setDaftarBarang] = useState<Barang[]>([]);
  const [cari, setCari] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [nama, setNama] = useState('');
  const [kategori, setKategori] = useState('Merchandise');
  const [harga, setHarga] = useState('');
  const [stok, setStok] = useState('');
  const [satuan, setSatuan] = useState('pcs');
  const [bukaForm, setBukaForm] = useState(false);
  const [idEditHarga, setIdEditHarga] = useState<number | null>(null);
  const [hargaBaru, setHargaBaru] = useState('');
  const [loading, setLoading] = useState(true);
  const [pesanError, setPesanError] = useState('');
  const [pesanSukses, setPesanSukses] = useState('');

  async function muatBarang(kata: string = cari, kat: string = filterKategori) {
    setLoading(true);
    setPesanError('');
    try {
      const params = new URLSearchParams();
      if (kata.trim()) params.set('cari', kata.trim());
      if (kat !== 'Semua') params.set('kategori', kat);

      const res = await fetch(`/api/barang?${params.toString()}`);
      if (!res.ok) throw new Error('Gagal memuat daftar barang.');
      const json = await res.json();
      setDaftarBarang(json.data);
    } catch (err) {
      setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    async function ambilAwal() {
      try {
        const res = await fetch('/api/barang');
        if (!res.ok) throw new Error('Gagal memuat daftar barang.');
        const json = await res.json();
        setDaftarBarang(json.data);
      } catch (err) {
        setPesanError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
      } finally {
        setLoading(false);
      }
    }
    ambilAwal();
  }, []);

  function tampilkanSukses(pesan: string) {
    setPesanSukses(pesan);
    setTimeout(() => setPesanSukses(''), 3000);
  }

  // POST /api/barang
  async function handleTambah(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPesanError('');

    const res = await fetch('/api/barang', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nama,
        kategori,
        harga: Number(harga),
        stok: Number(stok || 0),
        satuan,
      }),
    });
    const json = await res.json();

    if (!res.ok) {
      setPesanError(json.pesan || 'Gagal menambahkan barang.');
      return;
    }
    setNama('');
    setHarga('');
    setStok('');
    setBukaForm(false);
    tampilkanSukses(json.pesan);
    muatBarang(cari, filterKategori);
  }

  // PATCH /api/barang/:id (dipakai untuk ubah stok dan ubah harga)
  async function kirimPatch(id: number, body: object, pesanGagal: string) {
    setPesanError('');
    const res = await fetch(`/api/barang/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || pesanGagal);
      return false;
    }
    await muatBarang(cari, filterKategori);
    return true;
  }

  async function handleUbahStok(barang: Barang, perubahan: number) {
    const stokBaru = barang.stok + perubahan;
    if (stokBaru < 0) return;
    await kirimPatch(barang.id, { stok: stokBaru }, 'Gagal mengubah stok.');
  }

  function mulaiEditHarga(barang: Barang) {
    setIdEditHarga(barang.id);
    setHargaBaru(String(barang.harga));
  }

  async function handleSimpanHarga(barang: Barang) {
    const berhasil = await kirimPatch(
      barang.id,
      { harga: Number(hargaBaru) },
      'Gagal mengubah harga.'
    );
    if (berhasil) {
      setIdEditHarga(null);
      tampilkanSukses(`Harga "${barang.nama}" berhasil diperbarui.`);
    }
  }

  // DELETE /api/barang/:id
  async function handleHapus(barang: Barang) {
    if (!window.confirm(`Hapus barang "${barang.nama}"?`)) return;

    const res = await fetch(`/api/barang/${barang.id}`, { method: 'DELETE' });
    if (!res.ok) {
      const json = await res.json();
      setPesanError(json.pesan || 'Gagal menghapus barang.');
      return;
    }
    tampilkanSukses(`Barang "${barang.nama}" berhasil dihapus.`);
    muatBarang(cari, filterKategori);
  }

  const totalStok = daftarBarang.reduce((jumlah, b) => jumlah + b.stok, 0);
  const stokMenipis = daftarBarang.filter((b) => b.stok <= BATAS_MENIPIS).length;
  const nilaiInventaris = daftarBarang.reduce((jumlah, b) => jumlah + b.harga * b.stok, 0);

  const inputClass =
    'rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-200';
  const chipClass = (aktif: boolean) =>
    `rounded-full border px-4 py-1.5 text-xs font-bold transition ${
      aktif
        ? 'border-emerald-900 bg-emerald-900 text-white'
        : 'border-stone-300 bg-white text-stone-700 hover:border-stone-500'
    }`;

  return (
    <div className="space-y-6">
      {/* Hero + Ringkasan */}
      <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-900 via-emerald-800 to-teal-900 p-6 text-white shadow-lg md:p-10">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-widest text-lime-300">
              Manajemen Stok Usaha Kecil
            </p>
            <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">Inventaris UKM</h1>
            <p className="mt-2 text-sm text-emerald-100">
              Catat barang, ubah stok dan harga, lalu hapus yang sudah tidak dijual. Semua lewat
              Route Handler{' '}
              <code className="rounded bg-white/10 px-1.5 py-0.5 text-lime-200">/api/barang</code>.
            </p>
          </div>
          <div className="grid w-full grid-cols-2 gap-3 md:w-auto md:grid-cols-4">
            {[
              { nilai: String(daftarBarang.length), label: 'JENIS BARANG' },
              { nilai: String(totalStok), label: 'TOTAL STOK' },
              { nilai: String(stokMenipis), label: 'STOK MENIPIS' },
              { nilai: formatRupiah(nilaiInventaris), label: 'NILAI STOK' },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-white/10 px-4 py-3 text-center ring-1 ring-white/15 backdrop-blur"
              >
                <div className="text-lg font-extrabold md:text-xl">{s.nilai}</div>
                <div className="text-[10px] font-bold tracking-wider text-emerald-200">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Toolbar: cari, filter, tombol tambah */}
      <section className="space-y-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200 md:p-5">
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Cari nama barang, misalnya kopi atau kaos..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') muatBarang(cari, filterKategori);
            }}
            className={`${inputClass} min-w-60 flex-1`}
          />
          <button
            onClick={() => muatBarang(cari, filterKategori)}
            className="rounded-xl bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Cari
          </button>
          <button
            onClick={() => setBukaForm(!bukaForm)}
            className="rounded-xl bg-linear-to-r from-lime-300 to-emerald-400 px-5 py-2.5 text-sm font-bold text-emerald-950 transition hover:brightness-105"
          >
            {bukaForm ? 'Tutup Form' : '+ Tambah Barang'}
          </button>
        </div>

        {/* Filter kategori */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wide text-stone-500">
            Kategori
          </span>
          {KATEGORI_LIST.map((kat) => (
            <button
              key={kat}
              onClick={() => {
                setFilterKategori(kat);
                muatBarang(cari, kat);
              }}
              className={chipClass(filterKategori === kat)}
            >
              {kat}
            </button>
          ))}
        </div>

        {/* Form Tambah (POST) */}
        {bukaForm && (
          <form
            onSubmit={handleTambah}
            className="space-y-3 rounded-xl border border-dashed border-stone-300 bg-stone-50 p-4"
          >
            <h2 className="text-sm font-bold text-stone-900">
              Tambah Barang Baru{' '}
              <span className="font-medium text-stone-500">(POST /api/barang)</span>
            </h2>
            <div className="grid gap-3 md:grid-cols-5">
              <input
                type="text"
                placeholder="Nama barang"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                className={`${inputClass} md:col-span-2`}
              />
              <select
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className={inputClass}
              >
                {KATEGORI_LIST.slice(1).map((kat) => (
                  <option key={kat} value={kat}>
                    {kat}
                  </option>
                ))}
              </select>
              <input
                type="number"
                placeholder="Harga (Rp)"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                className={inputClass}
              />
              <input
                type="number"
                placeholder="Stok awal"
                value={stok}
                onChange={(e) => setStok(e.target.value)}
                className={inputClass}
              />
              <input
                type="text"
                placeholder="Satuan (pcs, pack, botol)"
                value={satuan}
                onChange={(e) => setSatuan(e.target.value)}
                className={`${inputClass} md:col-span-2`}
              />
            </div>
            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600"
            >
              Simpan Barang
            </button>
          </form>
        )}
      </section>

      {pesanSukses && (
        <p className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          {pesanSukses}
        </p>
      )}
      {pesanError && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {pesanError}
        </p>
      )}

      {/* Daftar Kartu Barang */}
      {loading ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-60 animate-pulse rounded-2xl bg-stone-200" />
          ))}
        </div>
      ) : daftarBarang.length === 0 ? (
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm ring-1 ring-stone-200">
          <p className="text-lg font-bold text-stone-800">Barang tidak ditemukan</p>
          <p className="mt-1 text-sm text-stone-500">
            Coba kata kunci lain atau pilih kategori &quot;Semua&quot;.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {daftarBarang.map((barang) => {
            const menipis = barang.stok <= BATAS_MENIPIS;
            const sedangEdit = idEditHarga === barang.id;

            return (
              <article
                key={barang.id}
                className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                {/* Header kartu */}
                <div
                  className={`flex items-center justify-between bg-linear-to-r px-4 py-2.5 text-white ${
                    WARNA_KATEGORI[barang.kategori] ?? WARNA_DEFAULT
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wide">
                    {barang.kategori}
                  </span>
                  <span className="text-[11px] font-bold opacity-80">ID {barang.id}</span>
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <div className="space-y-2">
                    <h3 className="line-clamp-2 min-h-12 text-base font-bold leading-snug text-stone-900">
                      {barang.nama}
                    </h3>

                    {sedangEdit ? (
                      <div className="flex gap-2">
                        <input
                          type="number"
                          value={hargaBaru}
                          onChange={(e) => setHargaBaru(e.target.value)}
                          className={`${inputClass} w-full py-1.5`}
                        />
                        <button
                          onClick={() => handleSimpanHarga(barang)}
                          className="rounded-lg bg-emerald-700 px-3 text-xs font-semibold text-white hover:bg-emerald-600"
                        >
                          Simpan
                        </button>
                        <button
                          onClick={() => setIdEditHarga(null)}
                          className="rounded-lg border border-stone-300 px-3 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <p className="text-lg font-extrabold text-emerald-800">
                        {formatRupiah(barang.harga)}
                        <span className="ml-1 text-xs font-medium text-stone-500">
                          / {barang.satuan}
                        </span>
                      </p>
                    )}

                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-stone-500">Stok tersedia</span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-bold ${
                          menipis
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {barang.stok} {barang.satuan}
                        {menipis ? ' (menipis)' : ''}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => handleUbahStok(barang, -1)}
                        disabled={barang.stok === 0}
                        className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        Stok − 1
                      </button>
                      <button
                        onClick={() => handleUbahStok(barang, 1)}
                        className="rounded-lg border border-stone-300 px-2 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                      >
                        Stok + 1
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => mulaiEditHarga(barang)}
                        className="rounded-lg bg-emerald-900 px-2 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                      >
                        Ubah Harga (PATCH)
                      </button>
                      <button
                        onClick={() => handleHapus(barang)}
                        className="rounded-lg bg-red-50 px-2 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
                      >
                        Hapus (DELETE)
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

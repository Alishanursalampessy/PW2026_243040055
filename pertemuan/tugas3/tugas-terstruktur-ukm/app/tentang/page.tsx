// app/tentang/page.tsx  (halaman statis 2)
import Link from 'next/link';

export default function TentangPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tentang Direktori UKM</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Situs ini membantu mahasiswa baru maupun lama mencari unit kegiatan
          mahasiswa (UKM) sesuai minat. Setiap UKM punya halaman detail berisi
          deskripsi, jadwal, dan lokasi sekretariat.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Cara Bergabung</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
            <li>Buka Direktori UKM dan pilih kategori.</li>
            <li>Baca detail UKM yang diminati.</li>
            <li>Klik tombol daftar, lalu datang ke jadwal latihan pertama.</li>
          </ol>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Kemahasiswaan</h2>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>Email: kemahasiswaan@kampus.ac.id</li>
            <li>Ruang Kemahasiswaan, Lantai 1</li>
            <li>Senin - Jumat, 08.00 - 16.00 WIB</li>
          </ul>
        </div>
      </div>

      <Link
        href="/ukm"
        className="inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Jelajahi Direktori UKM
      </Link>
    </div>
  );
}

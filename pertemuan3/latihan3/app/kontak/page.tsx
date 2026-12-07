// app/kontak/page.tsx  (Latihan 1)
import Link from 'next/link';

const jamLayanan: { hari: string; jam: string }[] = [
  { hari: 'Senin - Jumat', jam: '08.00 - 17.00 WIB' },
  { hari: 'Sabtu', jam: '09.00 - 14.00 WIB' },
  { hari: 'Minggu & Hari Libur', jam: 'Tutup' },
];

const kontakPustakawan: { label: string; nilai: string }[] = [
  { label: 'Pustakawan', nilai: 'Tim Layanan BacaKampus' },
  { label: 'Email', nilai: 'pustakawan@bacakampus.ac.id' },
  { label: 'WhatsApp', nilai: '0812-0000-0000' },
  { label: 'Lokasi', nilai: 'Ruang Baca Lantai 1, Gedung Teknik Informatika' },
];

export default function KontakPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Kontak</h1>
        <p className="mt-2 text-slate-600">
          Hubungi pustakawan untuk menanyakan ketersediaan buku, perpanjangan
          pinjaman, atau usulan koleksi baru.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Jam Layanan</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            {jamLayanan.map((item) => (
              <li key={item.hari} className="flex justify-between gap-4">
                <span>{item.hari}</span>
                <span className="font-medium text-slate-800">{item.jam}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Kontak Pustakawan</h2>
          <dl className="mt-3 space-y-2 text-sm">
            {kontakPustakawan.map((item) => (
              <div key={item.label}>
                <dt className="text-xs text-slate-500">{item.label}</dt>
                <dd className="font-medium text-slate-800">{item.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <Link
        href="/buku"
        className="inline-block rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
      >
        Lihat Katalog Buku
      </Link>
    </div>
  );
}

// app/kegiatan/page.tsx  (halaman statis 3)
interface Agenda {
  tanggal: string;
  judul: string;
  penyelenggara: string;
  tempat: string;
}

const daftarAgenda: Agenda[] = [
  {
    tanggal: '12 Desember 2026',
    judul: 'Turnamen Basket Antar Fakultas',
    penyelenggara: 'UKM Basket',
    tempat: 'Lapangan Basket Kampus',
  },
  {
    tanggal: '19 Desember 2026',
    judul: 'Pameran Foto Akhir Semester',
    penyelenggara: 'Klub Fotografi',
    tempat: 'Lobi Gedung Utama',
  },
  {
    tanggal: '9 Januari 2027',
    judul: 'Bakti Sosial dan Kelas Mengajar',
    penyelenggara: 'Komunitas Peduli Sosial',
    tempat: 'Desa Binaan',
  },
  {
    tanggal: '23 Januari 2027',
    judul: 'Workshop Dasar Robot Line Follower',
    penyelenggara: 'Klub Robotika',
    tempat: 'Laboratorium Elektronika',
  },
];

export default function KegiatanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Agenda Kegiatan</h1>
        <p className="mt-2 text-slate-600">Kegiatan UKM yang akan datang dan terbuka untuk umum.</p>
      </div>

      <ul className="space-y-3">
        {daftarAgenda.map((agenda) => (
          <li
            key={agenda.judul}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm font-medium text-indigo-700">{agenda.tanggal}</p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">{agenda.judul}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {agenda.penyelenggara} &middot; {agenda.tempat}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

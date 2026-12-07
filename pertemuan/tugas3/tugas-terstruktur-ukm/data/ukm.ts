// data/ukm.ts
export type KategoriUkm = 'Olahraga' | 'Seni' | 'Akademik' | 'Sosial';

export interface Ukm {
  id: string;
  nama: string;
  kategori: KategoriUkm;
  ikon: string;
  singkat: string;
  deskripsi: string;
  jadwal: string;
  lokasi: string;
  anggota: number;
}

export const daftarUkm: Ukm[] = [
  {
    id: 'basket',
    nama: 'UKM Basket',
    kategori: 'Olahraga',
    ikon: '🏀',
    singkat: 'Latihan rutin dan turnamen antar kampus.',
    deskripsi:
      'Wadah mahasiswa yang suka bola basket, dari pemula sampai pemain tim inti. Latihan dibagi berdasarkan level dan ada sparring dengan kampus lain.',
    jadwal: 'Selasa & Kamis, 16.00 - 18.00 WIB',
    lokasi: 'Lapangan Basket Kampus',
    anggota: 48,
  },
  {
    id: 'paduan-suara',
    nama: 'Paduan Suara Mahasiswa',
    kategori: 'Seni',
    ikon: '🎤',
    singkat: 'Belajar olah vokal dan tampil di acara kampus.',
    deskripsi:
      'Belajar teknik vokal, harmonisasi, dan tampil pada wisuda serta acara resmi kampus. Tidak perlu pengalaman, cukup mau berlatih.',
    jadwal: 'Rabu, 15.30 - 17.30 WIB',
    lokasi: 'Aula Lantai 3',
    anggota: 36,
  },
  {
    id: 'robotika',
    nama: 'Klub Robotika',
    kategori: 'Akademik',
    ikon: '🤖',
    singkat: 'Merakit robot dan ikut kontes robot nasional.',
    deskripsi:
      'Belajar mikrokontroler, sensor, dan pemrograman robot. Anggota mengerjakan proyek tim dan berpartisipasi dalam kontes robot.',
    jadwal: 'Senin & Jumat, 15.00 - 18.00 WIB',
    lokasi: 'Laboratorium Elektronika',
    anggota: 27,
  },
  {
    id: 'fotografi',
    nama: 'Klub Fotografi',
    kategori: 'Seni',
    ikon: '📷',
    singkat: 'Hunting foto dan pameran karya tiap semester.',
    deskripsi:
      'Belajar komposisi, pencahayaan, dan penyuntingan foto. Ada hunting foto bersama dan pameran karya setiap akhir semester.',
    jadwal: 'Sabtu, 08.00 - 11.00 WIB',
    lokasi: 'Sekretariat UKM Lantai 1',
    anggota: 31,
  },
  {
    id: 'pecinta-alam',
    nama: 'Pecinta Alam',
    kategori: 'Olahraga',
    ikon: '⛰️',
    singkat: 'Pendakian, kegiatan konservasi, dan latihan dasar.',
    deskripsi:
      'Mengadakan pendakian, pelatihan navigasi dasar, dan aksi bersih gunung. Keselamatan menjadi prioritas dalam setiap kegiatan.',
    jadwal: 'Jumat, 16.00 - 18.00 WIB',
    lokasi: 'Sekretariat UKM Lantai 1',
    anggota: 42,
  },
  {
    id: 'peduli-sosial',
    nama: 'Komunitas Peduli Sosial',
    kategori: 'Sosial',
    ikon: '🤝',
    singkat: 'Bakti sosial dan mengajar di desa binaan.',
    deskripsi:
      'Menjalankan bakti sosial, penggalangan donasi, dan kelas mengajar untuk anak-anak di desa binaan kampus.',
    jadwal: 'Minggu kedua tiap bulan',
    lokasi: 'Desa Binaan & Sekretariat UKM',
    anggota: 54,
  },
];

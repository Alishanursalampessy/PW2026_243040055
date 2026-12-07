export interface Buku {
  id: string;
  judul: string;
  penulis: string;
  kategori: string;
  tahunTerbit: number;
  status: "tersedia" | "dipinjam";
  ikon: string;
  ringkasan: string;
  lokasi: string;
}

export const daftarBuku: Buku[] = [
  {
    id: "A-001",
    judul: "Pemrograman Web",
    penulis: "John Doe",
    kategori: "Teknologi",
    tahunTerbit: 2020,
    status: "tersedia",
    ikon: "📚",
    ringkasan: "Buku tentang pemrograman web",
    lokasi: "Rak A",
  },
  {
    id: "A-002",
    judul: "Pemrograman Java",
    penulis: "John Doe",
    kategori: "Teknologi",
    tahunTerbit: 2020,
    status: "tersedia",
    ikon: "📚",
    ringkasan: "Buku tentang pemrograman java",
    lokasi: "Rak B",
  },
  {
    id: "A-003",
    judul: "Pemrograman C++",
    penulis: "John Doe",
    kategori: "Teknologi",
    tahunTerbit: 2020,
    status: "tersedia",
    ikon: "📚",
    ringkasan: "Buku tentang pemrograman c++",
    lokasi: "Rak C",
  },
  {
    id: "A-004",
    judul: "Pemrograman Phyton",
    penulis: "John Doe",
    kategori: "Teknologi",
    tahunTerbit: 2020,
    status: "tersedia",
    ikon: "📚",
    ringkasan: "Buku tentang pemrograman python",
    lokasi: "Rak D",
  },
];

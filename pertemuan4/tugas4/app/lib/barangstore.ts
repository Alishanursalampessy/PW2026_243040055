export type Barang = {
  id: number;
  nama: string;
  kategori: string;
  harga: number; // dalam rupiah
  stok: number;
  satuan: string; // misalnya 'pcs', 'pack', 'botol'
};

const dataAwal: Barang[] = [
  { id: 1, nama: 'Kaos Himpunan Angkatan', kategori: 'Merchandise', harga: 85000, stok: 24, satuan: 'pcs' },
  { id: 2, nama: 'Tote Bag Kampus', kategori: 'Merchandise', harga: 45000, stok: 35, satuan: 'pcs' },
  { id: 3, nama: 'Stiker Laptop Set', kategori: 'Merchandise', harga: 15000, stok: 4, satuan: 'set' },
  { id: 4, nama: 'Kopi Bubuk Arabika 250g', kategori: 'Makanan', harga: 60000, stok: 12, satuan: 'pack' },
  { id: 5, nama: 'Keripik Singkong Balado', kategori: 'Makanan', harga: 18000, stok: 40, satuan: 'pack' },
  { id: 6, nama: 'Brownies Kukus', kategori: 'Makanan', harga: 35000, stok: 3, satuan: 'box' },
  { id: 7, nama: 'Teh Tarik Botol 300ml', kategori: 'Minuman', harga: 12000, stok: 48, satuan: 'botol' },
  { id: 8, nama: 'Es Kopi Susu Literan', kategori: 'Minuman', harga: 55000, stok: 9, satuan: 'botol' },
  { id: 9, nama: 'Pulpen Gel Hitam', kategori: 'Alat Tulis', harga: 5000, stok: 100, satuan: 'pcs' },
  { id: 10, nama: 'Buku Catatan A5', kategori: 'Alat Tulis', harga: 22000, stok: 30, satuan: 'pcs' },
];

// Disimpan di globalThis supaya data tidak ter-reset saat Hot Reload
const globalStore = globalThis as unknown as { daftarBarangStore?: Barang[] };

function ambilStore(): Barang[] {
  if (!globalStore.daftarBarangStore) {
    globalStore.daftarBarangStore = dataAwal.map((barang) => ({ ...barang }));
  }
  return globalStore.daftarBarangStore;
}

export function getSemuaBarang(): Barang[] {
  return ambilStore();
}

export function setSemuaBarang(daftarBaru: Barang[]): void {
  globalStore.daftarBarangStore = daftarBaru;
}

// Fungsi pengambil data dari API publik gratis DummyJSON Products (tanpa API Key).
// Dipanggil langsung oleh Server Component (bukan lewat Route Handler).

export type ProdukReferensi = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number; // dalam USD
  rating: number;
  stock: number;
  brand?: string; // tidak semua produk punya brand
  thumbnail: string;
};

type ResponDaftar = { products: ProdukReferensi[] };

const BASE_URL = 'https://dummyjson.com/products';

export async function getDaftarProduk(limit = 6): Promise<ProdukReferensi[]> {
  const res = await fetch(`${BASE_URL}?limit=${limit}`, { cache: 'no-store' });

  if (!res.ok) {
    throw new Error('Gagal mengambil data dari API publik DummyJSON.');
  }

  const hasil: ResponDaftar = await res.json();
  return hasil.products;
}

// Mengembalikan null jika produk tidak ditemukan (404), agar halaman bisa memanggil notFound()
export async function getDetailProduk(id: string): Promise<ProdukReferensi | null> {
  const res = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`, { cache: 'no-store' });

  if (res.status === 404) {
    return null;
  }
  if (!res.ok) {
    throw new Error('Gagal mengambil detail produk dari API publik DummyJSON.');
  }

  return res.json();
}

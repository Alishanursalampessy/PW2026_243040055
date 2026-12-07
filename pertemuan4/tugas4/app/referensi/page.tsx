import Link from 'next/link';
import { getDaftarProduk } from '@/lib/referensi';

// Rating 4.5 ke atas hijau, selain itu kuning
function warnaRating(rating: number) {
  return rating >= 4.5 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800';
}

export default async function HalamanReferensi() {
  // Server Component: data diambil langsung di server tanpa useState / useEffect
  const daftarProduk = await getDaftarProduk(6);

  return (
    <section className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-800 via-teal-800 to-cyan-900 p-6 text-white shadow-lg md:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <p className="text-xs font-bold uppercase tracking-widest text-lime-200">
          Server Component | API Publik Gratis
        </p>
        <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">Referensi Produk</h1>
        <p className="mt-1 text-sm text-emerald-50">
          Data diambil di Server Component dari dummyjson.com/products. Klik kartu untuk melihat
          detail.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {daftarProduk.map((produk) => (
          <Link
            key={produk.id}
            href={`/referensi/${produk.id}`}
            className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200 transition hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="flex h-40 items-center justify-center bg-stone-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={produk.thumbnail}
                alt={produk.title}
                loading="lazy"
                className="h-36 w-36 object-contain"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between gap-3 p-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-stone-500">
                    {produk.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${warnaRating(produk.rating)}`}
                  >
                    ★ {produk.rating.toFixed(1)}
                  </span>
                </div>
                <h2 className="text-base font-bold leading-snug text-stone-900 group-hover:text-emerald-700">
                  {produk.title}
                </h2>
              </div>
              <p className="border-t border-stone-100 pt-3 text-xs text-stone-600">
                Harga: <span className="font-semibold">${produk.price}</span> | Stok:{' '}
                <span className="font-semibold">{produk.stock}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

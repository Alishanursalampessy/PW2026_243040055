import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getDetailProduk } from '@/lib/referensi';

export default async function HalamanDetailReferensi({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params; // Wajib await params di Next.js 16
  const produk = await getDetailProduk(id);

  if (!produk) {
    notFound(); // menampilkan halaman 404 bawaan Next.js
  }

  return (
    <section className="space-y-5">
      <Link
        href="/referensi"
        className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-stone-800 shadow-sm ring-1 ring-stone-200 transition hover:bg-stone-50"
      >
        ← Kembali ke Referensi Produk
      </Link>

      <article className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200">
        <div className="relative bg-linear-to-br from-emerald-800 via-teal-800 to-cyan-900 p-6 text-white md:p-8">
          <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="relative flex flex-wrap items-center gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={produk.thumbnail}
              alt={produk.title}
              className="h-32 w-32 rounded-2xl bg-white/90 object-contain p-2"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-white/20 px-3 py-1 uppercase">
                  {produk.category}
                </span>
                <span className="rounded-full bg-lime-300 px-3 py-1 text-emerald-950">
                  ★ {produk.rating.toFixed(1)}
                </span>
              </div>
              <h1 className="mt-3 text-3xl font-extrabold">{produk.title}</h1>
              <p className="text-sm text-emerald-100">{produk.brand ?? 'Tanpa merek'}</p>
            </div>
          </div>
        </div>

        <div className="space-y-5 p-6 md:p-8">
          <p className="text-sm leading-relaxed text-stone-700">{produk.description}</p>
          <dl className="grid gap-3 md:grid-cols-3">
            {[
              { label: 'Harga (USD)', nilai: `$${produk.price}` },
              { label: 'Stok Tersedia', nilai: `${produk.stock} unit` },
              { label: 'Kategori', nilai: produk.category },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-stone-50 p-4 ring-1 ring-stone-200">
                <dt className="text-xs font-semibold text-stone-500">{item.label}</dt>
                <dd className="mt-0.5 text-sm font-bold text-stone-900">{item.nilai}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </section>
  );
}

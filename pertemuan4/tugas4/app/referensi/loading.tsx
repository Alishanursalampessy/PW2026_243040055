export default function LoadingReferensi() {
  return (
    <div className="space-y-6">
      <div className="h-32 animate-pulse rounded-3xl bg-stone-300" />
      <p className="text-sm font-semibold text-stone-700 animate-pulse">
        Sedang mengambil data produk dari API publik...
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-64 animate-pulse rounded-2xl bg-stone-200" />
        ))}
      </div>
    </div>
  );
}

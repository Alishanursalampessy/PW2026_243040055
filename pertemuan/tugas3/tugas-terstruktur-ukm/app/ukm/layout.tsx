// app/ukm/layout.tsx  (Nested Layout)
import type { ReactNode } from 'react';

export default function UkmLayout({ children }: { children: ReactNode }) {
  return (
    <section className="space-y-6">
      <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-5 py-4">
        <p className="text-sm font-semibold text-indigo-900">
          Pendaftaran UKM dibuka sepanjang semester dengan membawa KTM aktif.
        </p>
        <p className="mt-1 text-xs text-indigo-800">
          Banner ini berasal dari Nested Layout (app/ukm/layout.tsx) dan muncul
          di halaman direktori serta halaman detail UKM.
        </p>
      </div>
      {children}
    </section>
  );
}

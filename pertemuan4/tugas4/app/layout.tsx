import type { Metadata } from 'next';
import './globals.css';
import NavLinks from './components/NavLinks';

export const metadata: Metadata = {
  title: 'Inventaris UKM - Tugas Modul 4 Praktikum Web',
  description: 'Data Fetching & Route Handlers API di Next.js 16',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-stone-100 text-stone-900">
        <nav className="sticky top-0 z-10 border-b border-emerald-900/40 bg-emerald-950/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-lime-300 to-emerald-400 text-sm font-black text-emerald-950">
                I
              </span>
              <span className="text-base font-extrabold tracking-tight text-white">
                Inventaris<span className="text-lime-300">UKM</span>
              </span>
            </div>
            <NavLinks />
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}

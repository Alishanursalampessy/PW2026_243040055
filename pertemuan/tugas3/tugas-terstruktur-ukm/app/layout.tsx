// app/layout.tsx
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Plus_Jakarta_Sans } from 'next/font/google';
import Navbar from '@/components/Navbar';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'UKM Kampus — Direktori Unit Kegiatan Mahasiswa',
  description: 'Direktori UKM kampus dibuat dengan Next.js 16 dan App Router.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" className={`${jakarta.className} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-indigo-100 bg-white py-5 text-center text-sm text-slate-500">
          UKM Kampus &copy; 2026 — Tugas Terstruktur Praktikum Pemrograman Web
        </footer>
      </body>
    </html>
  );
}

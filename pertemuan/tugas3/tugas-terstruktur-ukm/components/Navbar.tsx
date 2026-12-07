// components/Navbar.tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface ItemLink {
  href: string;
  label: string;
}

const daftarLink: ItemLink[] = [
  { href: '/', label: 'Beranda' },
  { href: '/ukm', label: 'Direktori UKM' },
  { href: '/kegiatan', label: 'Kegiatan' },
  { href: '/tentang', label: 'Tentang' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-10 border-b border-indigo-100 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-6 py-4">
        <Link href="/" className="text-lg font-bold text-indigo-700">
          🎯 UKM Kampus
        </Link>
        <ul className="flex flex-wrap items-center gap-1">
          {daftarLink.map((item) => {
            const aktif =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={aktif ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                    aktif
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

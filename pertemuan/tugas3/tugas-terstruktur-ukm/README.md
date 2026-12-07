# Tugas Terstruktur — Direktori UKM Kampus (Next.js 16, TSX)

Tema: direktori UKM kampus.

| Syarat tugas | Implementasi |
|---|---|
| Root Layout + Active Link (`usePathname`) | `app/layout.tsx`, `components/Navbar.tsx` |
| Minimal 3 halaman statis | `/` (`app/page.tsx`), `/tentang`, `/kegiatan` |
| 1 Nested Layout | `app/ukm/layout.tsx` (banner pendaftaran di `/ukm` dan `/ukm/[id]`) |
| 1 Dynamic Route (`await params`) | `app/ukm/[id]/page.tsx` |
| `not-found` | `app/not-found.tsx` (uji di `/ukm/tidak-ada`) |
| Minimal 1 Client Component | `components/Navbar.tsx`, `FilterUkm.tsx`, `TombolGabung.tsx` |

## Menjalankan
```bash
npm install
npm run dev     # http://localhost:3000
```
Butuh Node.js >= 20.9. Isi screenshot di `LAPORAN.md` setelah aplikasi berjalan.

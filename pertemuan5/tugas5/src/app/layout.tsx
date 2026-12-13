import type { Metadata } from "next";
// @ts-ignore - Next.js memuat berkas CSS secara global pada saat runtime
import "./globals.css";

export const metadata: Metadata = {
  title: "Daftar Tugas Mahasiswa",
  description: "Kelola tugas kuliah dengan tampilan yang lucu dan nyaman",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-pink-50 text-slate-700 antialiased selection:bg-pink-200 selection:text-pink-900">
        {children}
      </body>
    </html>
  );
}

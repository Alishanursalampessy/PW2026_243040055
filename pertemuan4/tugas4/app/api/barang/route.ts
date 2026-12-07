import { NextResponse } from 'next/server';
import { getSemuaBarang, type Barang } from '@/lib/barangstore';

// GET /api/barang, /api/barang?cari=kaos, atau /api/barang?kategori=Makanan
// Filter boleh digabung, misalnya /api/barang?cari=kopi&kategori=Minuman
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const kataKunci = (searchParams.get('cari') || '').trim().toLowerCase();
  const kategori = (searchParams.get('kategori') || '').trim();

  let hasil = getSemuaBarang();

  if (kataKunci) {
    hasil = hasil.filter((b) => b.nama.toLowerCase().includes(kataKunci));
  }
  if (kategori && kategori !== 'Semua') {
    hasil = hasil.filter((b) => b.kategori.toLowerCase() === kategori.toLowerCase());
  }

  return NextResponse.json({ total: hasil.length, data: hasil }, { status: 200 });
}

// POST /api/barang untuk menambah barang baru
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const nama = typeof body.nama === 'string' ? body.nama.trim() : '';
    const kategori =
      typeof body.kategori === 'string' && body.kategori.trim()
        ? body.kategori.trim()
        : 'Lainnya';
    const satuan =
      typeof body.satuan === 'string' && body.satuan.trim() ? body.satuan.trim() : 'pcs';
    const harga = Number(body.harga);
    const stok = Number(body.stok ?? 0);

    if (
      !nama ||
      !Number.isFinite(harga) ||
      harga <= 0 ||
      !Number.isInteger(stok) ||
      stok < 0
    ) {
      return NextResponse.json(
        {
          pesan:
            'Nama wajib diisi, harga harus lebih dari 0, dan stok harus bilangan bulat 0 atau lebih.',
        },
        { status: 400 }
      );
    }

    const daftar = getSemuaBarang();
    const idBaru = daftar.length > 0 ? Math.max(...daftar.map((b) => b.id)) + 1 : 1;
    const barangBaru: Barang = { id: idBaru, nama, kategori, harga, stok, satuan };
    daftar.push(barangBaru);

    return NextResponse.json(
      { pesan: 'Barang berhasil ditambahkan.', data: barangBaru },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

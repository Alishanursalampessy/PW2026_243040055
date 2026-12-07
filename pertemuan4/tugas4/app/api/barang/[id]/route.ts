import { NextResponse } from 'next/server';
import { getSemuaBarang, setSemuaBarang } from '@/lib/barangstore';

type Konteks = { params: Promise<{ id: string }> };

function tidakDitemukan(id: string) {
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} tidak ditemukan.` },
    { status: 404 }
  );
}

// GET /api/barang/:id
export async function GET(_request: Request, { params }: Konteks) {
  const { id } = await params; // Wajib await params di Next.js 16
  const barang = getSemuaBarang().find((b) => b.id === Number(id));
  if (!barang) return tidakDitemukan(id);
  return NextResponse.json({ data: barang }, { status: 200 });
}

// PATCH /api/barang/:id (ubah harga dan/atau stok)
export async function PATCH(request: Request, { params }: Konteks) {
  const { id } = await params;
  const barang = getSemuaBarang().find((b) => b.id === Number(id));
  if (!barang) return tidakDitemukan(id);

  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { pesan: 'Format data harus berupa objek JSON.' },
        { status: 400 }
      );
    }

    if (body.harga === undefined && body.stok === undefined) {
      return NextResponse.json(
        { pesan: 'Kirim harga (angka lebih dari 0) atau stok (bilangan bulat 0 atau lebih).' },
        { status: 400 }
      );
    }
    if (
      body.harga !== undefined &&
      (typeof body.harga !== 'number' || !Number.isFinite(body.harga) || body.harga <= 0)
    ) {
      return NextResponse.json(
        { pesan: 'Harga harus berupa angka lebih dari 0.' },
        { status: 400 }
      );
    }
    if (body.stok !== undefined && (!Number.isInteger(body.stok) || body.stok < 0)) {
      return NextResponse.json(
        { pesan: 'Stok harus bilangan bulat 0 atau lebih.' },
        { status: 400 }
      );
    }

    if (body.harga !== undefined) barang.harga = body.harga;
    if (body.stok !== undefined) barang.stok = body.stok;

    return NextResponse.json(
      { pesan: 'Data barang berhasil diperbarui.', data: barang },
      { status: 200 }
    );
  } catch {
    return NextResponse.json({ pesan: 'Format JSON tidak valid.' }, { status: 400 });
  }
}

// DELETE /api/barang/:id
export async function DELETE(_request: Request, { params }: Konteks) {
  const { id } = await params;
  const daftar = getSemuaBarang();
  if (!daftar.some((b) => b.id === Number(id))) return tidakDitemukan(id);

  setSemuaBarang(daftar.filter((b) => b.id !== Number(id)));
  return NextResponse.json(
    { pesan: `Barang dengan ID ${id} berhasil dihapus.` },
    { status: 200 }
  );
}

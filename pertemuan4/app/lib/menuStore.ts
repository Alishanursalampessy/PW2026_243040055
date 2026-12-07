export interface MenuItem {
  nama: any;
  kategori: any;
  id: number;
  name: string;
  category: string;
  price: number;
  availability: boolean;
}

declare global {
  var daftarMenuStore: MenuItem[] | undefined;
}

const dataAwal: MenuItem[] = [
  {
    id: 1,
    name: "Es Kopi Susu Latte",
    category: "Kopi",
    price: 22000,
    availability: true,
  },
  {
    id: 2,
    name: "Americano Dingin",
    category: "Kopi",
    price: 18000,
    availability: true,
  },
  {
    id: 3,
    name: "Croissant Mentega",
    category: "Camilan",
    price: 20000,
    availability: false,
  },
];

if (!globalThis.daftarMenuStore) {
  globalThis.daftarMenuStore = [...dataAwal];
}

export function getSemuaMenu(): MenuItem[] {
  return globalThis.daftarMenuStore!;
}

export function setSemuaMenu(daftarBaru: MenuItem[]): void {
  globalThis.daftarMenuStore = daftarBaru;
}

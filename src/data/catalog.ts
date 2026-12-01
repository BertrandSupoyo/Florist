import { publicPath } from "@/lib/paths";

export const categories = [
  { id: "pernikahan", name: "Pernikahan", image: publicPath("/images/categories/pernikahan.webp") },
  { id: "duka-cita", name: "Duka Cita", image: publicPath("/images/categories/duka-cita.webp") },
  { id: "ucapan-selamat", name: "Ucapan Selamat", image: publicPath("/images/categories/ucapan-selamat.webp") },
  { id: "standing-flower", name: "Standing Flower", image: publicPath("/images/categories/standing-flower.webp") },
  { id: "buket-bunga", name: "Buket Bunga", image: publicPath("/images/categories/buket-bunga.webp") },
  { id: "ulang-tahun", name: "Ulang Tahun", image: publicPath("/images/products/ulang-tahun.webp") },
] as const;

export type CategoryId = (typeof categories)[number]["id"];

export type Product = {
  id: string;
  name: string;
  price: number;
  category: CategoryId;
  image: string;
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  { id: "papan-bunga-ucapan-selamat", name: "Papan Bunga Ucapan Selamat", price: 750000, category: "ucapan-selamat", image: publicPath("/images/products/ucapan-selamat.webp"), description: "Papan bunga merah dengan aksen kuning dan putih untuk peresmian, pembukaan usaha, promosi, atau pencapaian istimewa.", featured: true },
  { id: "papan-bunga-pernikahan", name: "Papan Bunga Pernikahan", price: 850000, category: "pernikahan", image: publicPath("/images/products/pernikahan.webp"), description: "Rangkaian papan berwarna biru dengan bunga pastel untuk menyampaikan doa dan ucapan bahagia kepada pasangan pengantin.", featured: true },
  { id: "papan-bunga-duka-cita", name: "Papan Bunga Duka Cita", price: 700000, category: "duka-cita", image: publicPath("/images/products/duka-cita.webp"), description: "Papan bunga bernuansa gelap dengan bunga putih dan kuning untuk menyampaikan belasungkawa kepada keluarga.", featured: true },
  { id: "papan-bunga-ulang-tahun", name: "Papan Bunga Ulang Tahun", price: 650000, category: "ulang-tahun", image: publicPath("/images/products/ulang-tahun.webp"), description: "Papan bunga bernuansa merah muda dengan sentuhan kuning untuk membuat ucapan ulang tahun terasa lebih istimewa.", featured: true },
  { id: "standing-flower-lili-merah-muda", name: "Standing Flower Lili Merah Muda", price: 550000, category: "standing-flower", image: publicPath("/images/categories/standing-flower.webp"), description: "Lili merah muda dalam rangkaian berdiri yang cocok untuk pembukaan usaha, syukuran, dan perayaan." },
  { id: "buket-mawar-merah-muda", name: "Buket Mawar Merah Muda", price: 325000, category: "buket-bunga", image: publicPath("/images/categories/buket-bunga.webp"), description: "Buket mawar merah muda dengan balutan senada, untuk hari jadi, ulang tahun, atau sekadar menyampaikan perhatian." },
  { id: "rangkaian-lili-putih", name: "Rangkaian Lili Putih", price: 425000, category: "duka-cita", image: publicPath("/images/categories/duka-cita.webp"), description: "Lili putih dengan dedaunan hijau dan pita hitam untuk mengungkapkan simpati." },
];

export function findProduct(id: string) {
  return products.find((product) => product.id === id);
}

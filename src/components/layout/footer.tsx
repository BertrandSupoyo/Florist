import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { Brand } from "./brand";
import { categories } from "@/data/catalog";
import { shop } from "@/config/shop";
import { consultationLink } from "@/lib/shop";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <section>
          <Brand />
          <p>Toko bunga di Manado yang menyediakan bunga papan, standing flower, dan buket untuk berbagai momen spesial Anda.</p>
        </section>
        <section>
          <h2>Menu</h2>
          <Link href="/">Beranda</Link>
          <Link href="/products">Katalog</Link>
          <Link href="/custom-order">Custom Order</Link>
          <Link href="/about">Tentang Kami</Link>
        </section>
        <section>
          <h2>Kategori Produk</h2>
          {categories.slice(0, 5).map((category) => (
            <Link key={category.id} href={"/products?category=" + category.id}>{category.name}</Link>
          ))}
        </section>
        <section>
          <h2>Hubungi Kami</h2>
          <a href={consultationLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp {shop.phone}</a>
          <a href={"tel:+" + shop.whatsapp}><Phone size={16} /> {shop.phone}</a>
          <p><MapPin size={16} /> {shop.location}</p>
        </section>
      </div>
      <div className="footer-bottom"><div className="shell">© {new Date().getFullYear()} Christa Florist. Hak cipta dilindungi.</div></div>
    </footer>
  );
}

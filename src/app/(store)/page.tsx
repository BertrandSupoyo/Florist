import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Armchair, CheckCircle2, Flower2, Gift, HeartHandshake, Leaf, MessageCircle, ShieldCheck, Timer, Truck, Flower } from "lucide-react";
import { categories, products } from "@/data/catalog";
import { ProductCard } from "@/components/products/product-card";
import { publicPath } from "@/lib/paths";

const benefits = [
  { icon: Truck, title: "Gratis Ongkir*", text: "Area Manado" },
  { icon: Timer, title: "Proses Cepat", text: "Pengerjaan sesuai jadwal" },
  { icon: Flower, title: "Desain Menarik", text: "Rapi dan berkualitas" },
  { icon: ShieldCheck, title: "Pembayaran Aman", text: "Konfirmasi melalui WhatsApp" },
];
const occasionIcons = [HeartHandshake, Leaf, Gift, Armchair, Flower2];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-photo">
          <Image src={publicPath("/images/banners/hero.webp")} alt="Papan bunga Selamat & Sukses dengan rangkaian bunga kuning dan putih" fill sizes="(max-width: 720px) 100vw, 62vw" preload />
        </div>
        <div className="shell hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">Christa Florist</p>
            <h1>Bunga untuk<br /><em>setiap momen.</em></h1>
            <p>Toko bunga di Manado untuk berbagai keperluan. Pesan bunga papan untuk ucapan selamat, pernikahan, dan duka cita, serta standing flower dan buket bunga.</p>
            <Link className="button hero-button" href="/products">Lihat Katalog <span aria-hidden="true">⟶</span></Link>
          </div>
        </div>
      </section>

      <div className="shell">
        <ul className="benefits" aria-label="Layanan Christa Florist">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title}><Icon strokeWidth={1.25} /><span><strong>{title}</strong><small>{text}</small></span></li>
          ))}
        </ul>
        <section className="home-section">
          <div className="section-heading">
            <h2>Belanja Berdasarkan Momen</h2>
            <p>Temukan rangkaian bunga yang tepat untuk setiap ucapan dan perayaan Anda.</p>
          </div>
          <div className="occasion-grid">
            {categories.slice(0, 5).map((category, index) => {
              const Icon = occasionIcons[index];
              return (
                <Link className="occasion" key={category.id} href={"/products?category=" + category.id}>
                  <span className="occasion-photo"><Image src={category.image} alt="" fill sizes="(max-width: 720px) 50vw, 20vw" /></span>
                  <span className="occasion-label"><Icon size={23} strokeWidth={1.2} /><span>{category.name}</span><span className="occasion-arrow" aria-hidden>⟶</span></span>
                </Link>
              );
            })}
          </div>
        </section>
        <section className="home-section featured">
          <div className="section-heading">
            <h2>Produk Terlaris</h2>
            <p>Pilihan bunga papan dan rangkaian bunga favorit pelanggan kami.</p>
          </div>
          <div className="product-grid">{products.filter((product) => product.featured).map((product) => <ProductCard key={product.id} product={product} />)}</div>
        </section>
      </div>

      <section className="custom-banner" style={{ "--custom-banner-image": `url(${publicPath("/images/banners/custom.webp")})` } as CSSProperties}>
        <div className="shell custom-banner-inner">
          <div>
            <p className="eyebrow">Custom Order</p>
            <h2>Butuh Desain Khusus?</h2>
            <p>Wujudkan ucapan Anda dengan rangkaian bunga sesuai tema dan pesan pilihan Anda.</p>
          </div>
          <ul>
            {["Desain sesuai permintaan", "Bisa request warna, ucapan, dan logo", "Konsultasi gratis dengan tim kami"].map((text) => (
              <li key={text}><CheckCircle2 size={16} /> {text}</li>
            ))}
          </ul>
          <Link href="/custom-order" className="button button-gold"><MessageCircle size={23} /> Buat Custom Order <span aria-hidden="true">⟶</span></Link>
        </div>
      </section>
    </>
  );
}

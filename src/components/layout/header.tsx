"use client";

import Link from "next/link";
import Form from "next/form";
import { usePathname } from "next/navigation";
import { ChevronDown, MapPin, MessageCircle, Phone, Search, ShoppingBag } from "lucide-react";
import { Brand } from "./brand";
import { categories } from "@/data/catalog";
import { shop } from "@/config/shop";
import { consultationLink } from "@/lib/shop";
import { cartItems, useCart } from "@/store/cart";

export function Header() {
  const pathname = usePathname();
  const quantities = useCart((state) => state.quantities);
  const count = cartItems(quantities).reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header>
      <div className="utility">
        <div className="shell utility-inner">
          <span><MapPin size={15} /> Melayani Manado &amp; Sekitarnya</span>
          <div>
            <a href={"tel:+" + shop.whatsapp}><Phone size={15} /> {shop.phone}</a>
            <a href={consultationLink} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat via WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="shell header-inner">
        <Brand />
        <nav className="navigation" aria-label="Menu utama">
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined}>Beranda</Link>
          <div className="catalog-nav">
            <Link href="/products" aria-current={pathname.startsWith("/products") ? "page" : undefined}>Katalog <ChevronDown size={14} /></Link>
            <div className="catalog-menu">
              {categories.map((category) => (
                <Link key={category.id} href={"/products?category=" + category.id}>{category.name}</Link>
              ))}
            </div>
          </div>
          <Link href="/custom-order" aria-current={pathname === "/custom-order" ? "page" : undefined}>Custom Order</Link>
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined}>Tentang Kami</Link>
        </nav>
        <Form className="search" action="/products" role="search">
          <input name="q" type="search" aria-label="Cari produk" placeholder="Cari produk, acara, atau ucapan..." />
          <button aria-label="Cari"><Search size={16} /></button>
        </Form>
        <Link href="/cart" className="cart-link" aria-label={"Keranjang, " + count + " produk"}>
          <ShoppingBag size={26} strokeWidth={1.35} /><span suppressHydrationWarning>{count}</span>
        </Link>
      </div>
    </header>
  );
}

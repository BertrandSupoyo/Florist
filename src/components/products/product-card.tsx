"use client";

import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { useEffect, useState } from "react";
import type { Product } from "@/data/catalog";
import { formatPrice } from "@/lib/shop";
import { useCart } from "@/store/cart";

export function AddToCart({ product, compact = false }: { product: Product; compact?: boolean }) {
  const add = useCart((state) => state.add);
  const [confirmation, setConfirmation] = useState(0);

  useEffect(() => {
    if (!confirmation) return;
    const timer = window.setTimeout(() => setConfirmation(0), 1600);
    return () => window.clearTimeout(timer);
  }, [confirmation]);

  return (
    <button className="button button-outline" type="button" aria-label={"Tambah ke keranjang: " + product.name}
      onClick={() => { add(product.id); setConfirmation((value) => value + 1); }}>
      {confirmation ? <Check size={15} /> : <ShoppingCart size={15} />}
      <span aria-live="polite">{confirmation ? "Ditambahkan" : compact ? "+ Keranjang" : "Tambah ke Keranjang"}</span>
    </button>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const details = "/products/" + product.id;
  return (
    <article className="product-card">
      <Link href={details} className="product-photo" aria-label={product.name}>
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 50vw, 25vw" />
      </Link>
      <div className="product-content">
        <h3><Link href={details}>{product.name}</Link></h3>
        <p className="price">{formatPrice(product.price)}</p>
        <div className="product-actions">
          <AddToCart compact product={product} />
          <Link className="button" href={"/checkout?product=" + product.id}>Beli Sekarang</Link>
        </div>
      </div>
    </article>
  );
}

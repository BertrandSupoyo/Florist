"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { cartItems, useCart } from "@/store/cart";
import { formatPrice } from "@/lib/shop";

export function CartView() {
  const quantities = useCart((state) => state.quantities);
  const setQuantity = useCart((state) => state.setQuantity);
  const items = cartItems(quantities);
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  if (!items.length) return <div className="empty-state"><h2>Keranjang Anda kosong</h2><p>Pilih rangkaian bunga untuk momen yang ingin Anda rayakan.</p><Link className="button" href="/products">Lihat Katalog</Link></div>;

  return (
    <div className="checkout-layout">
      <ul className="cart-list">
        {items.map(({ product, quantity }) => (
          <li className="cart-item" key={product.id}>
            <Link href={"/products/" + product.id} className="cart-photo" aria-label={product.name}><Image src={product.image} alt="" fill sizes="95px" /></Link>
            <div><h2><Link href={"/products/" + product.id}>{product.name}</Link></h2><p className="price">{formatPrice(product.price * quantity)}</p></div>
            <div>
              <div className="quantity-control">
                <button type="button" aria-label={"Kurangi jumlah " + product.name} onClick={() => setQuantity(product.id, quantity - 1)}><Minus size={15} /></button>
                <span aria-live="polite">{quantity}</span>
                <button type="button" aria-label={"Tambah jumlah " + product.name} onClick={() => setQuantity(product.id, quantity + 1)}><Plus size={15} /></button>
              </div>
              <button className="remove" type="button" aria-label={"Hapus " + product.name} onClick={() => setQuantity(product.id, 0)}>Hapus</button>
            </div>
          </li>
        ))}
      </ul>
      <aside className="summary">
        <h2>Ringkasan Belanja</h2>
        <div className="summary-total"><span>Subtotal produk</span><span>{formatPrice(total)}</span></div>
        <p>Biaya pengiriman dikonfirmasi melalui WhatsApp.</p>
        <Link className="button" href="/checkout">Lanjut ke Checkout</Link>
      </aside>
    </div>
  );
}

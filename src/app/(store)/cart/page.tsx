import type { Metadata } from "next";
import { CartView } from "@/components/cart/cart-view";

export const metadata: Metadata = { title: "Keranjang", robots: { index: false } };

export default function CartPage() {
  return (
    <div className="inner-page">
      <h1 className="page-title">Keranjang</h1>
      <CartView />
    </div>
  );
}

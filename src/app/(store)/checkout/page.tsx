import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/cart/checkout-form";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <div className="inner-page">
      <h1 className="page-title">Checkout</h1>
      <p className="page-intro">Isi detail pengiriman untuk menyiapkan pesanan WhatsApp Anda.</p>
      <Suspense fallback={<p>Menyiapkan checkout…</p>}>
        <CheckoutForm />
      </Suspense>
    </div>
  );
}

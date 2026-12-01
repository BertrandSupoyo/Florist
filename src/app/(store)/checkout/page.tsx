import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OrderForm } from "@/components/cart/order-form";
import { findProduct } from "@/data/catalog";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const { product: id } = await searchParams;
  const product = typeof id === "string" ? findProduct(id) : undefined;
  if (id && !product) notFound();

  return (
    <div className="inner-page">
      <h1 className="page-title">Checkout</h1>
      <p className="page-intro">Isi detail pengiriman untuk menyiapkan pesanan WhatsApp Anda.</p>
      <OrderForm product={product} />
    </div>
  );
}

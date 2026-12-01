import type { Metadata } from "next";
import { OrderForm } from "@/components/cart/order-form";

export const metadata: Metadata = { title: "Custom Order Bunga" };

export default function CustomOrderPage() {
  return (
    <div className="inner-page">
      <h1 className="page-title">Custom Order Bunga</h1>
      <p className="page-intro">Ceritakan rangkaian yang Anda inginkan. Tim kami akan membahas pilihan bunga, warna, ucapan, dan harga melalui WhatsApp.</p>
      <OrderForm custom />
    </div>
  );
}

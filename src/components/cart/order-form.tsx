"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { useState, useSyncExternalStore, type FormEvent } from "react";
import { formatPrice, whatsappLink } from "@/lib/shop";
import { categories, type Product } from "@/data/catalog";
import { cartItems, useCart } from "@/store/cart";

const manadoDate = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Makassar", year: "numeric", month: "2-digit", day: "2-digit" });
const subscribeToDate = () => () => {};
const getDeliveryDate = () => manadoDate.format(new Date());
const getPrerenderedDate = () => "";

export function OrderForm({ product, custom = false }: { product?: Product; custom?: boolean }) {
  const quantities = useCart((state) => state.quantities);
  const [draft, setDraft] = useState("");
  const deliveryDate = useSyncExternalStore(subscribeToDate, getDeliveryDate, getPrerenderedDate);
  const items = product ? [{ product, quantity: 1 }] : cartItems(quantities);
  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);

  if (!custom && !items.length) {
    return <div className="empty-state"><h2>Belum ada produk untuk dipesan</h2><p>Pilih bunga dari katalog untuk melanjutkan.</p><Link className="button" href="/products">Lihat Katalog</Link></div>;
  }

  function prepareMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const field = (name: string) => String(values.get(name) ?? "").trim();
    const lines = [
      custom ? "Halo Christa Florist, saya ingin memesan rangkaian custom." : "Halo Christa Florist, saya ingin memesan:",
      "",
      ...(custom ? ["Jenis rangkaian: " + field("type"), "Desain: " + field("design")] : items.map(({ product, quantity }) => "• " + quantity + " × " + product.name + " – " + formatPrice(product.price * quantity))),
      ...(!custom ? ["Subtotal produk: " + formatPrice(total)] : []),
      "",
      "Nama pemesan: " + field("name"),
      "Tanggal pengiriman: " + field("date"),
      "Alamat pengiriman: " + field("address"),
      field("message") ? "Ucapan: " + field("message") : "",
      "Mohon konfirmasi ketersediaan dan biaya pengirimannya. Terima kasih.",
    ];
    setDraft(whatsappLink(lines.join("\n")));
  }

  return (
    <div className={custom ? "form-card" : "checkout-layout"}>
      <form className="order-form" onSubmit={prepareMessage} onChange={() => setDraft("")}>
        {custom && (
          <>
            <label className="field">Jenis rangkaian<select name="type" required defaultValue=""><option value="" disabled>Pilih jenis rangkaian</option>{categories.map((item) => <option key={item.id}>{item.name}</option>)}<option>Lainnya</option></select></label>
            <label className="field">Detail desain<textarea name="design" rows={3} required maxLength={600} placeholder="Warna, tema, ukuran, logo, atau permintaan khusus" /></label>
          </>
        )}
        <label className="field">Nama pemesan<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label className="field">Tanggal pengiriman<input name="date" type="date" min={deliveryDate || undefined} required /></label>
        <label className="field">Alamat pengiriman<textarea name="address" autoComplete="street-address" rows={2} required maxLength={350} /></label>
        <label className="field">Ucapan atau catatan (opsional)<textarea name="message" rows={3} maxLength={500} placeholder="Tulis ucapan dan nama pengirim" /></label>
        <button className="button" type="submit">Siapkan Pesan</button>
        {draft && (
          <div aria-live="polite">
            <p className="form-note">Pesan siap dikirim. Buka WhatsApp untuk meninjau dan mengirimkannya.</p>
            <a className="button whatsapp-action" href={draft} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Buka WhatsApp</a>
          </div>
        )}
      </form>
      {!custom && (
        <aside className="summary">
          <h2>Ringkasan Pesanan</h2>
          {items.map(({ product, quantity }) => <div className="summary-line" key={product.id}><span>{quantity} × {product.name}</span><span>{formatPrice(product.price * quantity)}</span></div>)}
          <div className="summary-total"><span>Subtotal produk</span><span>{formatPrice(total)}</span></div>
          <p>Ketersediaan, ongkir, dan pembayaran dikonfirmasi oleh tim kami melalui WhatsApp.</p>
        </aside>
      )}
    </div>
  );
}

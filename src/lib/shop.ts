import { shop } from "@/config/shop";

const rupiah = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 });

export function formatPrice(amount: number) {
  return "Rp " + rupiah.format(amount);
}

export function whatsappLink(message: string) {
  return "https://wa.me/" + shop.whatsapp + "?text=" + encodeURIComponent(message);
}

export const consultationLink = whatsappLink("Halo Christa Florist, saya ingin bertanya tentang rangkaian bunga.");

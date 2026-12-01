import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { shop } from "@/config/shop";
import { consultationLink } from "@/lib/shop";

export const metadata: Metadata = { title: "Tentang Kami" };

export default function AboutPage() {
  return (
    <div className="inner-page">
      <div className="about">
        <h1 className="page-title">Tentang Christa Florist</h1>
        <p className="page-intro">Christa Florist melayani pemesanan bunga papan, standing flower, dan buket bunga di Manado dan sekitarnya. Pilih rangkaian untuk pernikahan, pembukaan usaha, ulang tahun, atau duka cita, dan tambahkan ucapan Anda saat memesan.</p>
        <p className="contact-location"><MapPin size={18} /> {shop.location}</p>
        <div className="inline-actions">
          <Link className="button" href="/products">Lihat Katalog</Link>
          <a className="button button-outline" href={consultationLink} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Hubungi via WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, findProduct, products } from "@/data/catalog";
import { AddToCart } from "@/components/products/product-card";
import { formatPrice } from "@/lib/shop";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = findProduct((await params).id);
  return product ? { title: product.name, description: product.description } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = findProduct((await params).id);
  if (!product) notFound();
  const category = categories.find((category) => category.id === product.category);

  return (
    <div className="inner-page">
      <nav className="breadcrumb" aria-label="Lokasi halaman"><Link href="/products">Katalog</Link><span aria-hidden="true">/</span><Link href={"/products?category=" + product.category}>{category?.name}</Link></nav>
      <div className="detail-layout">
        <div className="detail-photo"><Image src={product.image} alt={product.name} fill sizes="(max-width: 720px) 92vw, 48vw" preload /></div>
        <div>
          <h1 className="page-title">{product.name}</h1>
          <p className="price">{formatPrice(product.price)}</p>
          <p>{product.description} Anda bisa menambahkan ucapan dan memilih tanggal pengiriman saat memesan.</p>
          <div className="inline-actions">
            <AddToCart product={product} />
            <Link className="button" href={"/checkout?product=" + product.id}>Beli Sekarang</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

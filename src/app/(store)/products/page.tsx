import type { Metadata } from "next";
import Link from "next/link";
import { categories, products } from "@/data/catalog";
import { ProductCard } from "@/components/products/product-card";

export const metadata: Metadata = { title: "Katalog Bunga Papan, Buket, dan Standing Flower" };

type Search = { q?: string | string[]; category?: string | string[]; sort?: string | string[] };

function single(value?: string | string[]) {
  return typeof value === "string" ? value : "";
}

export default async function CatalogPage({ searchParams }: { searchParams: Promise<Search> }) {
  const filters = await searchParams;
  const query = single(filters.q).trim();
  const sort = single(filters.sort);
  const category = categories.find((item) => item.id === single(filters.category));
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = products.filter((product) => {
    const categoryName = categories.find((item) => item.id === product.category)?.name ?? "";
    const searchable = [product.name, product.description, categoryName].join(" ").toLowerCase();
    return (!category || product.category === category.id) && terms.every((term) => searchable.includes(term));
  });

  if (sort === "termurah") matches.sort((a, b) => a.price - b.price);
  if (sort === "termahal") matches.sort((a, b) => b.price - a.price);

  function filterLink(id = "") {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (sort) params.set("sort", sort);
    if (id) params.set("category", id);
    const search = params.toString();
    return search ? "/products?" + search : "/products";
  }

  return (
    <div className="inner-page">
      <h1 className="page-title">{category?.name ?? "Katalog Bunga"}</h1>
      <p className="page-intro">Jelajahi bunga papan, standing flower, dan buket untuk pengiriman di Manado dan sekitarnya.</p>
      <div className="catalog-filters">
        <form action="/products">
          {category && <input type="hidden" name="category" value={category.id} />}
          <label className="field">Cari di katalog<input name="q" type="search" defaultValue={query} placeholder="Contoh: bunga papan" /></label>
          <label className="field">Urutkan<select name="sort" defaultValue={sort}><option value="">Rekomendasi</option><option value="termurah">Harga terendah</option><option value="termahal">Harga tertinggi</option></select></label>
          <button className="button">Terapkan</button>
        </form>
        <nav className="category-filters" aria-label="Filter kategori">
          <Link href={filterLink()} aria-current={!category ? "page" : undefined}>Semua</Link>
          {categories.map((item) => <Link key={item.id} href={filterLink(item.id)} aria-current={item.id === category?.id ? "page" : undefined}>{item.name}</Link>)}
        </nav>
      </div>
      <p className="results-count">{matches.length} produk{query && <> untuk “{query}”</>}</p>
      {matches.length ? (
        <div className="product-grid">{matches.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      ) : (
        <div className="empty-state"><h2>Produk belum ditemukan</h2><p>Coba kata kunci lain atau lihat semua produk.</p><Link className="button" href="/products">Lihat Semua Produk</Link></div>
      )}
    </div>
  );
}

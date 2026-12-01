import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogView, FilteredCatalog } from "@/components/products/catalog-view";

export const metadata: Metadata = { title: "Katalog Bunga Papan, Buket, dan Standing Flower" };

export default function CatalogPage() {
  return (
    <Suspense fallback={<CatalogView />}>
      <FilteredCatalog />
    </Suspense>
  );
}

"use client";

import { notFound, useSearchParams } from "next/navigation";
import { findProduct } from "@/data/catalog";
import { OrderForm } from "./order-form";

export function CheckoutForm() {
  const ids = useSearchParams().getAll("product");
  const product = ids.length === 1 ? findProduct(ids[0]) : undefined;
  if (ids.length && !product) notFound();

  return <OrderForm key={product?.id ?? "cart"} product={product} />;
}

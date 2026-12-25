import type { Metadata } from "next";
import { Suspense } from "react";
import ProductGrid from "@/components/products/ProductGrid";
import { pageMetadata } from "@/lib/seo";
import type { CategoryId } from "@/lib/products";

export const metadata: Metadata = pageMetadata({
  title: "Shop All Products — Shilajit, Dry Fruits, Honey, Desi Ghee",
  description:
    "SOGHAT-E-KOH ke tamam 8 products: Himalayan Shilajit, Tumburuk herbal sip, badam, akhrot, khubani, shehtoot, mountain honey aur desi ghee. Saaf prices, WhatsApp order 0340 5169129.",
  path: "/products",
});

const validCategories: Array<CategoryId | "all"> = ["all", "shilajit", "herbal", "dry-fruits", "honey", "ghee"];

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initial = validCategories.includes(category as CategoryId)
    ? (category as CategoryId)
    : "all";

  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">Shop</span>
          <h1>Our Collection</h1>
          <p>
            Aath products, saaf prices. Weight choose karein, cart banayein, aur order WhatsApp par
            confirm karein. Delivery aur payment details WhatsApp par confirm hoti hain.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Suspense>
            <ProductGrid initialCategory={initial} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

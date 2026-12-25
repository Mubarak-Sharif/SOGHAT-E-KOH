"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const [variant, setVariant] = useState(product.variants[0]);
  const { add } = useCart();

  return (
    <article className="product-card">
      <Link href={`/products/${product.slug}`} className="product-card-img-wrap">
        <Image
          src={product.images[0]}
          alt={`${product.name} — SOGHAT-E-KOH, Gilgit-Baltistan inspired`}
          width={800}
          height={800}
          className="product-card-img"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
        />
        <span className="product-badge">{product.categoryLabel}</span>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <Link href={`/products/${product.slug}`} className="product-card-title">
          {product.name}
        </Link>
        <p className="product-card-short">{product.shortDescription}</p>

        <div className="variant-row" role="group" aria-label={`${product.name} weight choose karein`}>
          {product.variants.map((v) => (
            <button
              key={v.label}
              className={v.label === variant.label ? "variant active" : "variant"}
              onClick={() => setVariant(v)}
              aria-pressed={v.label === variant.label}
            >
              {v.label}
            </button>
          ))}
        </div>

        <div className="mt-auto flex items-baseline gap-2.5 pt-2">
          <span className="product-price">{formatPrice(variant.price)}</span>
          {variant.originalPrice && (
            <span className="product-price-original">{formatPrice(variant.originalPrice)}</span>
          )}
          <span className="text-sm font-semibold text-[var(--muted)]">/ {variant.label}</span>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-primary flex-1 px-2" onClick={() => add(product, variant)}>
            <ShoppingBag size={16} /> Add to Cart
          </button>
          <Link href={`/products/${product.slug}`} className="btn btn-outline px-3" aria-label={`${product.name} details dekhein`}>
            <Eye size={16} /> <span className="hidden xl:inline">Details</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

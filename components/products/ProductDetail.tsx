"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShieldAlert, ShoppingBag } from "lucide-react";
import type { Product } from "@/lib/products";
import { useCart } from "@/context/CartContext";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { formatPrice } from "@/lib/utils";
import { productOrderLink } from "@/lib/whatsapp";

export default function ProductDetail({ product }: { product: Product }) {
  const [variant, setVariant] = useState(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [photo, setPhoto] = useState(product.images[0]);
  const { add, setOpen } = useCart();

  return (
    <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <div className="detail-img-wrap">
          <Image
            src={photo}
            alt={`${product.name} — SOGHAT-E-KOH premium packing`}
            width={1100}
            height={1100}
            className="detail-img"
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
        {product.images.length > 1 && (
          <div className="mt-3 flex gap-3">
            {product.images.map((img) => (
              <button
                key={img}
                className={img === photo ? "thumb active" : "thumb"}
                onClick={() => setPhoto(img)}
                aria-label="Product photo change karein"
              >
                <Image src={img} alt="" width={88} height={88} className="h-[76px] w-[76px] object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div>
        <span className="eyebrow">{product.categoryLabel}</span>
        <h1 className="detail-title">{product.name}</h1>
        <p className="mt-3 text-[17px] leading-relaxed text-[var(--muted)]">{product.description}</p>

        <ul className="mt-5 flex flex-col gap-2">
          {product.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5 font-medium text-[var(--forest)]">
              <span className="highlight-check">
                <Check size={13} />
              </span>
              {h}
            </li>
          ))}
        </ul>

        <p className="mt-7 font-bold text-[var(--forest)]">Weight choose karein</p>
        <div className="variant-row mt-2.5" role="group" aria-label="Weight choose karein">
          {product.variants.map((v) => (
            <button
              key={v.label}
              className={v.label === variant.label ? "variant variant-big active" : "variant variant-big"}
              onClick={() => setVariant(v)}
              aria-pressed={v.label === variant.label}
            >
              {v.label}
              <small>{formatPrice(v.price)}</small>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <div className="detail-price">
            {formatPrice(variant.price)} <span>/ {variant.label}</span>
          </div>
          <span className="availability">
            <span className={product.inStock ? "availability-dot" : "availability-dot out"} />
            {product.inStock ? "Available — WhatsApp par confirm hoga" : "Filhaal available nahi"}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <div className="qty-selector" aria-label="Quantity">
            <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Quantity kam karein">
              <Minus size={16} />
            </button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)} aria-label="Quantity barhayein">
              <Plus size={16} />
            </button>
          </div>
          <button className="btn btn-primary btn-big flex-1 sm:flex-none" onClick={() => add(product, variant, qty)}>
            <ShoppingBag size={18} /> Add to Cart
          </button>
          <a
            className="btn btn-whatsapp btn-big flex-1 sm:flex-none"
            href={productOrderLink(product.name, variant.label, variant.price)}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={19} /> Order on WhatsApp
          </a>
        </div>
        <button className="text-link mt-3" onClick={() => setOpen(true)}>
          Cart dekhein aur order confirm karein
        </button>
        <p className="drawer-note">Delivery charges aur payment details WhatsApp par confirm hote hain.</p>

        {product.usage && (
          <div className="info-box">
            <h2>How to Use</h2>
            <p>{product.usage}</p>
            {product.precautions && (
              <p className="precaution">
                <ShieldAlert size={16} /> <span><strong>Precaution:</strong> {product.precautions}</span>
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

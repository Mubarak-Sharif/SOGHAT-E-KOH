"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { formatPrice } from "@/lib/utils";

export default function CartDrawer() {
  const { items, setQty, remove, open, setOpen } = useCart();
  if (!open) return null;

  return (
    <div className="drawer-overlay" onClick={() => setOpen(false)}>
      <aside className="drawer" onClick={(e) => e.stopPropagation()} aria-label="Shopping cart">
        <div className="drawer-head">
          <h2 className="drawer-title">Your Cart</h2>
          <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Cart band karein">
            <X size={24} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-start gap-3 text-[var(--muted)]">
            <ShoppingBag size={40} className="text-[var(--gold)]" />
            <p className="text-lg font-semibold text-[var(--forest)]">Aap ka cart abhi khaali hai.</p>
            <p>
              Product par weight choose karke &quot;Add to Cart&quot; dabayein. Kai products ek saath add karke
              poora order ek hi WhatsApp message mein bhej sakte hain.
            </p>
            <Link href="/products" className="btn btn-primary" onClick={() => setOpen(false)}>
              Explore Our Collection
            </Link>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3">
              {items.map((item) => (
                <div className="cart-item" key={item.key}>
                  <Image src={item.image} alt={item.name} width={72} height={72} className="cart-thumb" />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-semibold text-[var(--forest)] hover:text-[var(--gold-dark)]"
                      onClick={() => setOpen(false)}
                    >
                      {item.name}
                    </Link>
                    <div className="text-sm text-[var(--muted)]">
                      {item.variant} · {formatPrice(item.price)}
                    </div>
                    <div className="mt-2 flex items-center gap-2.5">
                      <button className="qty-btn" onClick={() => setQty(item.key, item.qty - 1)} aria-label="Quantity kam karein">
                        <Minus size={15} />
                      </button>
                      <span className="min-w-5 text-center font-bold">{item.qty}</span>
                      <button className="qty-btn" onClick={() => setQty(item.key, item.qty + 1)} aria-label="Quantity barhayein">
                        <Plus size={15} />
                      </button>
                      <button className="remove-btn" onClick={() => remove(item.key)}>
                        <Trash2 size={14} /> Hataein
                      </button>
                    </div>
                  </div>
                  <strong className="whitespace-nowrap text-[var(--forest)]">{formatPrice(item.price * item.qty)}</strong>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-6">
              <CheckoutForm />
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { formatPrice } from "@/lib/utils";
import { cartOrderLink } from "@/lib/whatsapp";

export default function CheckoutForm() {
  const { items, subtotal } = useCart();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [errors, setErrors] = useState<{ name?: string; city?: string }>({});

  function handleCheckout() {
    const nextErrors: { name?: string; city?: string } = {};
    if (!name.trim()) nextErrors.name = "Apna naam likhein, taake order aap ke naam se confirm ho.";
    if (!city.trim()) nextErrors.city = "Apna city likhein, delivery details usi hisaab se confirm hongi.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const url = cartOrderLink(
      name.trim(),
      city.trim(),
      items.map((i) => ({ name: i.name, variant: i.variant, qty: i.qty, price: i.price })),
      subtotal
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div>
      <div className="flex flex-col gap-3">
        <label className="form-label">
          Customer Name *
          <input
            className="form-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Apna naam likhein"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && <span className="form-error">{errors.name}</span>}
        </label>
        <label className="form-label">
          City *
          <input
            className="form-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Apna city likhein"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.city)}
          />
          {errors.city && <span className="form-error">{errors.city}</span>}
        </label>
      </div>

      <div className="mt-5 flex items-baseline justify-between text-lg">
        <span className="font-semibold text-[var(--forest)]">Subtotal</span>
        <strong className="text-2xl text-[var(--forest)]">{formatPrice(subtotal)}</strong>
      </div>
      <p className="drawer-note">
        Delivery charges subtotal mein shamil nahi hain. WhatsApp khulne ke baad message bhejna zaroori hai,
        order tabhi confirm hoga jab hum WhatsApp par availability, delivery aur payment confirm kar dein.
      </p>
      <button className="btn btn-whatsapp btn-big w-full" onClick={handleCheckout}>
        <WhatsAppIcon size={20} /> WhatsApp Par Order Bhejein
      </button>
    </div>
  );
}

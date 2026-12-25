"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/seo";
import { generalEnquiryLink } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "Our Story" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement-bar">{siteConfig.announcement}</div>
      <header className="site-header">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10">
          <button
            className="icon-btn lg:hidden"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu kholein"
            aria-expanded={menuOpen}
          >
            <Menu size={22} />
          </button>

          <Link href="/" className="flex items-center gap-3" aria-label="SOGHAT-E-KOH home">
            <Image src="/logo/logo.svg" alt="SOGHAT-E-KOH logo" width={46} height={46} className="rounded-xl" priority />
            <span className="brand-text">
              <strong>SOGHAT-E-KOH</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={generalEnquiryLink}
              target="_blank"
              rel="noreferrer"
              className="btn btn-whatsapp btn-small header-cta hidden lg:inline-flex"
            >
              <WhatsAppIcon /> Order on WhatsApp
            </a>
            <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Cart kholein, ${count} items`}>
              <ShoppingBag size={19} />
              <span className="hidden sm:inline">Cart</span>
              {count > 0 && <span className="cart-count">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer-overlay" onClick={() => setMenuOpen(false)}>
          <aside className="drawer drawer-left" onClick={(e) => e.stopPropagation()} aria-label="Mobile menu">
            <div className="drawer-head">
              <span className="brand-text">
                <strong>SOGHAT-E-KOH</strong>
                <small>{siteConfig.urduTagline}</small>
              </span>
              <button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Menu band karein">
                <X size={24} />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navLinks.map((l) => (
                <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
                  {l.label}
                </Link>
              ))}
              <Link href="/shipping" onClick={() => setMenuOpen(false)}>
                Shipping &amp; Delivery
              </Link>
              <Link href="/privacy" onClick={() => setMenuOpen(false)}>
                Privacy Policy
              </Link>
            </nav>
            <a href={generalEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-big mt-6 w-full">
              <WhatsAppIcon size={20} /> Order on WhatsApp
            </a>
          </aside>
        </div>
      )}
    </>
  );
}

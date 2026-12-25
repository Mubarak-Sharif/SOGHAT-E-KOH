import Image from "next/image";
import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { categories } from "@/lib/products";
import { siteConfig } from "@/lib/seo";
import { WHATSAPP_DISPLAY, generalEnquiryLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/logo/logo.svg" alt="SOGHAT-E-KOH logo" width={48} height={48} className="rounded-xl" />
            <span className="brand-text brand-text-light">
              <strong>SOGHAT-E-KOH</strong>
              <small>{siteConfig.tagline}</small>
            </span>
          </div>
          <p className="footer-text mt-4">
            {siteConfig.urduTagline}. Shilajit, Tumburuk, mountain honey, desi ghee aur premium dry fruits,
            Gilgit-Baltistan se aap ke ghar tak. Order WhatsApp par confirm hota hai.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <h3 className="footer-heading">Quick Links</h3>
          <Link href="/" className="footer-link">Home</Link>
          <Link href="/products" className="footer-link">Shop All Products</Link>
          <Link href="/about" className="footer-link">Our Story</Link>
          <Link href="/faq" className="footer-link">FAQ</Link>
          <Link href="/contact" className="footer-link">Contact Us</Link>
        </nav>

        <nav aria-label="Product categories">
          <h3 className="footer-heading">Categories</h3>
          {categories.map((c) => (
            <Link key={c.id} href={c.href} className="footer-link">
              {c.label}
            </Link>
          ))}
        </nav>

        <div>
          <h3 className="footer-heading">Order on WhatsApp</h3>
          <p className="footer-text">
            WhatsApp: {WHATSAPP_DISPLAY}
            <br />
            Delivery charges aur payment details order ke waqt WhatsApp par confirm hote hain.
          </p>
          <a href={generalEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-small mt-2">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
          <div className="mt-5 flex gap-5">
            <Link href="/shipping" className="footer-link">Shipping Policy</Link>
            <Link href="/privacy" className="footer-link">Privacy Policy</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} SOGHAT-E-KOH · {siteConfig.tagline} · {siteConfig.urduTagline}
        </p>
        <p className="footer-made">
          Made by <strong>Mubarak Sharif</strong> <span aria-hidden="true">❤️</span>
        </p>
      </div>
    </footer>
  );
}

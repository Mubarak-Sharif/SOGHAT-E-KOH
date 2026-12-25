import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mountain, PackageCheck, ShoppingBag, Sparkles } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig } from "@/lib/seo";
import { WHATSAPP_DISPLAY, generalEnquiryLink } from "@/lib/whatsapp";

const marqueeItems = [
  "Himalayan Shilajit",
  "Tumburuk Herbal Sip",
  "Mountain Honey",
  "Desi Ghee",
  "Badam",
  "Akhrot",
  "Khubani",
  "Shehtoot",
  "Gift Boxes",
];

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-decor hero-decor-1" aria-hidden="true" />
        <div className="hero-decor hero-decor-2" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:px-10 lg:py-20">
          <div>
            <span className="eyebrow">Gilgit-Baltistan · {siteConfig.urduTagline}</span>
            <p className="hero-script">A Gift From The Mountains</p>
            <h1 className="hero-title">
              Nature&apos;s Finest Gifts, <em>From the Mountains</em> to Your Home.
            </h1>
            <p className="hero-sub">
              Discover authentic Shilajit, mountain honey, traditional dry fruits, and natural treasures
              inspired by Gilgit-Baltistan. Prices yahan saaf dekhein, cart banayein, aur order WhatsApp
              par confirm karein.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/products" className="btn btn-primary btn-big">
                Explore Our Collection <ArrowRight size={18} />
              </Link>
              <a href={generalEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-big">
                <WhatsAppIcon size={19} /> Order on WhatsApp
              </a>
            </div>
            <div className="hero-points">
              <span>
                <Mountain size={16} /> Inspired by Gilgit-Baltistan
              </span>
              <span>
                <PackageCheck size={16} /> 8 products, saaf prices
              </span>
              <span>
                <ShoppingBag size={16} /> Cart se ek WhatsApp order
              </span>
            </div>
            <p className="mt-5 text-sm font-semibold text-[var(--muted)]">
              WhatsApp order number: {WHATSAPP_DISPLAY}
            </p>
          </div>

          <div className="hero-visual">
            <div className="hero-arch">
              <Image
                src="/products/shilajit-jar.webp"
                alt="SOGHAT-E-KOH Himalayan Shilajit premium black and gold jar"
                width={1000}
                height={1000}
                className="hero-img"
                priority
                sizes="(max-width: 1024px) 100vw, 520px"
              />
            </div>
            <div className="hero-float hero-float-top">
              <Sparkles size={17} />
              <span>
                <strong>Himalayan Shilajit</strong>
                <small>10g Rs 1,300 se shuru</small>
              </span>
            </div>
            <Link href="/products/himalayan-shilajit" className="hero-float hero-float-bottom">
              <span>
                <strong>Shop Shilajit</strong>
                <small>10g se 50g tak paanch weights</small>
              </span>
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              {item} <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

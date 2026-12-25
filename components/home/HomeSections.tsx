import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Gift,
  Leaf,
  MessageCircle,
  Mountain,
  PackageCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import ProductCard from "@/components/products/ProductCard";
import { categories, products } from "@/lib/products";
import { giftBoxEnquiryLink } from "@/lib/whatsapp";

export function CategoryCards() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Shop by Category"
            title="Paharon Se, Har Zaiqay Ke Liye"
            sub="Shilajit se dry fruits tak, har category mein wahi products jo hum khud fakhr se bhejte hain."
          />
        </Reveal>
        <div className="category-grid">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.05}>
              <Link href={c.href} className="category-card">
                <span className="category-img-wrap">
                  <Image
                    src={c.image}
                    alt={`${c.label} — SOGHAT-E-KOH`}
                    width={640}
                    height={480}
                    className="category-img"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
                  />
                </span>
                <span className="category-body">
                  <strong>{c.label}</strong>
                  <small>{c.blurb}</small>
                  <span className="category-cta">
                    Shop now <ArrowRight size={15} />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProducts() {
  const featured = products.filter((p) => p.featured);
  return (
    <section className="section section-alt" id="featured">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Featured Products"
              title="Hamari Khaas Peshkash"
              sub="Weight select karte hi price badal jati hai. Cart mein dalein ya product page par tafseel dekhein."
            />
            <Link href="/products" className="btn btn-outline">
              All Products <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
        <div className="product-grid mt-9">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BrandStory() {
  return (
    <section className="section">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div className="story-img-wrap">
            <Image
              src="/images/khubani-mountains.jpg"
              alt="SOGHAT-E-KOH khubani Gilgit-Baltistan ke paharon ke saamne"
              width={864}
              height={1152}
              className="story-img"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <span className="eyebrow">Our Story</span>
          <h2 className="section-title">Rooted in the Mountains. Delivered with Care.</h2>
          <p className="section-sub">
            Koh means mountain, and Soghat means gift. SOGHAT-E-KOH brings products inspired by
            Gilgit-Baltistan closer to your home — Shilajit, Tumburuk herbal sip, mountain honey,
            desi ghee aur premium dry fruits, ek hi jagah, saaf prices ke saath.
          </p>
          <p className="section-sub">
            Hum koi lambi checkout ya chhupi hui fees nahi rakhte. Product choose karein, cart banayein,
            aur order WhatsApp par hum se seedha confirm karein, bilkul waisay jaisay paharon mein
            mehmaan-nawazi hoti hai: seedha, saaf aur dil se.
          </p>
          <Link href="/about" className="btn btn-primary">
            Hamari Kahani Parhein <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

const whyItems = [
  {
    icon: Mountain,
    title: "Inspired by Gilgit-Baltistan",
    text: "Har product ke peeche northern Pakistan ke paharon ki pehchan aur zaiqa hai.",
  },
  {
    icon: Leaf,
    title: "Carefully Selected Products",
    text: "Sirf aath products, har ek soch samajh kar chuna hua. Bheed nahi, quality par tawajju.",
  },
  {
    icon: Sparkles,
    title: "Quality-Focused Presentation",
    text: "Premium packing aur saaf product maloomat, taake aap ko pata ho aap kya le rahe hain.",
  },
  {
    icon: MessageCircle,
    title: "Convenient WhatsApp Ordering",
    text: "Cart banayein, ek message bhejein, order hum se seedha WhatsApp par confirm karein.",
  },
];

export function WhyChoose() {
  return (
    <section className="section section-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Why SOGHAT-E-KOH"
            title="Aitmaad, Jo Paharon Jaisa Mazboot"
            align="center"
          />
        </Reveal>
        <div className="why-grid">
          {whyItems.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div className="why-card">
                <span className="why-icon">
                  <item.icon size={24} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GiftCollection() {
  return (
    <section className="section" id="gift-collection">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <span className="eyebrow">Gift Collection</span>
          <h2 className="section-title">Share a Taste of the Mountains.</h2>
          <p className="section-sub">
            Kisi apne ko dry fruits, honey ya Shilajit ka gift box bhejna hai? WhatsApp par batayein
            kin products ka box chahiye, hum price aur details wahi confirm kar denge. Gift box aap ki
            pasand aur budget ke hisaab se banta hai, is liye is ki koi fixed price website par nahi hai.
          </p>
          <a href={giftBoxEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-big">
            <Gift size={19} /> Enquire About Gift Boxes
          </a>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="story-img-wrap">
            <Image
              src="/images/gift-box.jpg"
              alt="SOGHAT-E-KOH dry fruits gift box, badam akhrot khubani ke saath"
              width={800}
              height={800}
              className="story-img"
              sizes="(max-width: 1024px) 100vw, 560px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  {
    icon: PackageCheck,
    title: "Explore and Select",
    text: "Products dekhein, weight choose karein. Har weight ki price card par saaf nazar aati hai.",
  },
  {
    icon: ShoppingBag,
    title: "Add to Your Cart",
    text: "Jo jo chahiye cart mein dalte jayein. Subtotal khud calculate ho jata hai, cart refresh ke baad bhi rehta hai.",
  },
  {
    icon: MessageCircle,
    title: "Complete on WhatsApp",
    text: "Naam aur city likh kar ek button dabayein, poora order tayyar message ban kar hamare WhatsApp par aa jata hai.",
  },
];

export function HowToOrder() {
  return (
    <section className="section section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading eyebrow="How to Order" title="Teen Asaan Steps Mein Order" align="center" />
        </Reveal>
        <div className="steps-grid">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.06}>
              <div className="step-card">
                <span className="step-num">{i + 1}</span>
                <step.icon size={26} className="text-[var(--gold-dark)]" />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductEducation() {
  return (
    <section className="section">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            eyebrow="Product Education"
            title="Istemaal Ka Sahi Tareeqa"
            sub="Shilajit aur Tumburuk ki tayyari aur istemal ki maloomat, pack par di gayi hidayat ke mutabiq."
          />
        </Reveal>
        <div className="education-grid">
          <Reveal>
            <article className="education-card">
              <Image
                src="/products/shilajit-pack.webp"
                alt="SOGHAT-E-KOH Himalayan Shilajit gold tins aur box"
                width={700}
                height={520}
                className="education-img"
                sizes="(max-width: 768px) 100vw, 560px"
              />
              <div className="p-6">
                <h3>Himalayan Shilajit</h3>
                <p>
                  Matar ke danay jitni miqdaar (300–500mg) garam doodh ya garam pani mein ghol kar roz
                  subah khali pait lein. Baqaidgi se istemal karein.
                </p>
                <p className="education-note">
                  Ehtiyaat: istemal se pehle doctor se mashwara karein. Hamla ya doodh pilane wali
                  khawateen ke liye nahi. Bachon ki pohanch se door rakhein.
                </p>
                <Link href="/products/himalayan-shilajit" className="text-link">
                  Shilajit dekhein <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08}>
            <article className="education-card">
              <Image
                src="/products/tumburuk.webp"
                alt="SOGHAT-E-KOH Tumburuk Herbal Tea pouch"
                width={700}
                height={520}
                className="education-img"
                sizes="(max-width: 768px) 100vw, 560px"
              />
              <div className="p-6">
                <h3>Tumburuk Herbal Sip</h3>
                <p>
                  Ek chai ka chamach garam pani mein daal kar dhak dein, 3–5 minute rehne dein, phir
                  chaan lein. Chahen to honey ya lemon mila lein, hamara mountain honey is ke saath
                  behtareen lagta hai.
                </p>
                <p className="education-note">
                  Ehtiyaat: hamla ya doodh pilane wali khawateen doctor se mashwara kar lein.
                </p>
                <Link href="/products/tumburuk-herbal-sip" className="text-link">
                  Tumburuk dekhein <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 lg:py-20">
        <Reveal>
          <span className="eyebrow eyebrow-gold">SOGHAT-E-KOH</span>
          <h2 className="final-cta-title">Bring the Mountains Closer to Home.</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d8e4d6]">
            Shilajit, honey, desi ghee aur premium dry fruits, saaf prices aur asaan WhatsApp order ke saath.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/products" className="btn btn-gold btn-big">
              Explore Our Products <ArrowRight size={18} />
            </Link>
            <a href={giftBoxEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp btn-big">
              <WhatsAppIcon size={19} /> Gift Box Enquiry
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

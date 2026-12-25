export type Variant = {
  label: string;
  price: number;
  /** Only set when a genuine, confirmed discount exists. Never invent. */
  originalPrice?: number;
};

export type CategoryId = "shilajit" | "herbal" | "dry-fruits" | "honey" | "ghee";

export type Product = {
  id: string;
  name: string;
  slug: string;
  category: CategoryId;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  images: string[];
  variants: Variant[];
  inStock: boolean;
  featured?: boolean;
  highlights: string[];
  usage?: string;
  precautions?: string;
  seoTitle: string;
  seoDescription: string;
};

export const categories: Array<{
  id: CategoryId | "all" | "gift";
  label: string;
  image: string;
  href: string;
  blurb: string;
}> = [
  {
    id: "shilajit",
    label: "Himalayan Shilajit",
    image: "/products/shilajit-pack.webp",
    href: "/products/himalayan-shilajit",
    blurb: "Gold jar packing, 10g se 50g tak",
  },
  {
    id: "herbal",
    label: "Herbal Products",
    image: "/products/tumburuk.webp",
    href: "/products/tumburuk-herbal-sip",
    blurb: "Tumburuk herbal sip, Thymus Linearis",
  },
  {
    id: "dry-fruits",
    label: "Premium Dry Fruits",
    image: "/products/akhrot.jpg",
    href: "/products?category=dry-fruits",
    blurb: "Badam, akhrot, khubani, shehtoot",
  },
  {
    id: "honey",
    label: "Natural Honey",
    image: "/products/honey.webp",
    href: "/products/honey-shehad",
    blurb: "Mountain honey, 500g aur 1kg",
  },
  {
    id: "ghee",
    label: "Traditional Ghee",
    image: "/products/desi-ghee.webp",
    href: "/products/desi-ghee",
    blurb: "Desi ghee / makhan, 500g aur 1kg",
  },
  {
    id: "gift",
    label: "Gift Collections",
    image: "/images/gift-box.jpg",
    href: "/#gift-collection",
    blurb: "Apni pasand ka gift box banwayein",
  },
];

export const shopFilters: Array<{ id: CategoryId | "all"; label: string }> = [
  { id: "all", label: "All Products" },
  { id: "shilajit", label: "Shilajit" },
  { id: "herbal", label: "Herbal" },
  { id: "dry-fruits", label: "Dry Fruits" },
  { id: "honey", label: "Honey" },
  { id: "ghee", label: "Desi Ghee" },
];

export const products: Product[] = [
  {
    id: "shilajit",
    name: "Himalayan Shilajit",
    slug: "himalayan-shilajit",
    category: "shilajit",
    categoryLabel: "Himalayan Shilajit",
    shortDescription: "Gilgit-Baltistan ke paharon se Shilajit, premium gold tin aur gift box packing mein.",
    description:
      "SOGHAT-E-KOH Himalayan Shilajit is presented in premium gold tins with gift-ready box packing, inspired by the mountains of Gilgit-Baltistan. The pack describes it as 100% Organic Himalayan Shilajit. Choose your weight from 10g to 50g, add it to your cart, or order directly on WhatsApp. Availability, delivery charges and payment details are confirmed on WhatsApp before your order is final.",
    images: ["/products/shilajit-pack.webp", "/products/shilajit-jar.webp"],
    variants: [
      { label: "10g", price: 1300 },
      { label: "20g", price: 2500 },
      { label: "30g", price: 3500 },
      { label: "40g", price: 4500 },
      { label: "50g", price: 4999 },
    ],
    inStock: true,
    featured: true,
    highlights: ["Premium gold tin packing", "10g se 50g tak paanch weights", "Gift-ready box", "Order WhatsApp par confirm hota hai"],
    usage:
      "Dissolve a pea-sized amount (300–500mg) in warm milk or warm water. Take once daily in the morning on an empty stomach. Use consistently.",
    precautions:
      "Consult your doctor before use. Not for pregnant or breastfeeding women. Keep away from children.",
    seoTitle: "Himalayan Shilajit Price in Pakistan — Rs 1,300 se",
    seoDescription:
      "Buy Himalayan Shilajit in Pakistan from SOGHAT-E-KOH. 10g Rs 1,300, 20g Rs 2,500, 50g Rs 4,999. Gilgit-Baltistan inspired, order on WhatsApp 0340 5169129.",
  },
  {
    id: "tumburuk",
    name: "Tumburuk Herbal Sip",
    slug: "tumburuk-herbal-sip",
    category: "herbal",
    categoryLabel: "Herbal Products",
    shortDescription: "Thymus Linearis herbal sip, paharon ki khushbu ke saath.",
    description:
      "Tumburuk Herbal Sip (Thymus Linearis) is a traditional mountain herbal drink from the Gilgit-Baltistan region. The pack describes it as supporting calm and restful sleep, natural immunity and healthy digestion. Steep it like a herbal tea and enjoy it warm, plain or with honey and lemon.",
    images: ["/products/tumburuk.webp"],
    variants: [
      { label: "10g", price: 1200 },
      { label: "20g", price: 2400 },
      { label: "30g", price: 3300 },
      { label: "40g", price: 4200 },
      { label: "50g", price: 4999 },
    ],
    inStock: true,
    featured: true,
    highlights: ["Thymus Linearis herbal sip", "10g se 50g tak paanch weights", "Honey ya lemon ke saath bhi chalti hai"],
    usage:
      "Steep 1 teaspoon in hot water, covered, for 3–5 minutes. Strain. Add honey or lemon if you like.",
    precautions: "If pregnant or breastfeeding, consult your doctor.",
    seoTitle: "Tumburuk Herbal Tea (Thymus Linearis) — Rs 1,200 se",
    seoDescription:
      "Tumburuk herbal sip from Gilgit-Baltistan, 10g Rs 1,200 se 50g Rs 4,999 tak. SOGHAT-E-KOH se WhatsApp par order karein 0340 5169129.",
  },
  {
    id: "honey",
    name: "Mountain Honey (Shehad)",
    slug: "honey-shehad",
    category: "honey",
    categoryLabel: "Natural Honey",
    shortDescription: "Pahari shehad, chai, garam pani aur nashtay ke liye.",
    description:
      "SOGHAT-E-KOH Mountain Honey comes in 500g and 1kg jars. Stir it into warm water or tea, drizzle it over breakfast, or pair it with our Tumburuk herbal sip. Order on WhatsApp and we will confirm availability, delivery charges and payment details with you directly.",
    images: ["/products/honey.webp"],
    variants: [
      { label: "500g", price: 2300 },
      { label: "1kg", price: 4500 },
    ],
    inStock: true,
    featured: true,
    highlights: ["500g aur 1kg jars", "Tumburuk sip ke saath behtareen jodi", "Nashtay aur chai ke liye"],
    seoTitle: "Mountain Honey Pakistan — 500g Rs 2,300, 1kg Rs 4,500",
    seoDescription:
      "Mountain honey (shehad) from SOGHAT-E-KOH, 500g Rs 2,300 aur 1kg Rs 4,500. Gilgit-Baltistan inspired, WhatsApp order 0340 5169129.",
  },
  {
    id: "desi-ghee",
    name: "Desi Ghee / Makhan",
    slug: "desi-ghee",
    category: "ghee",
    categoryLabel: "Traditional Ghee",
    shortDescription: "Traditional desi ghee, 500g aur 1kg packing mein.",
    description:
      "SOGHAT-E-KOH Desi Ghee / Makhan brings the traditional taste of home cooking to your kitchen, in 500g and 1kg jars. Use it for parathas, daal tarka, halwa and everyday cooking. Order on WhatsApp for confirmation of availability, delivery and payment.",
    images: ["/products/desi-ghee.webp"],
    variants: [
      { label: "500g", price: 2200 },
      { label: "1kg", price: 4200 },
    ],
    inStock: true,
    featured: true,
    highlights: ["500g aur 1kg jars", "Roz ke khano aur nashtay ke liye", "Traditional ghar jaisa zaiqa"],
    seoTitle: "Pakistani Desi Ghee — 500g Rs 2,200, 1kg Rs 4,200",
    seoDescription:
      "Desi ghee / makhan from SOGHAT-E-KOH, 500g Rs 2,200 aur 1kg Rs 4,200. WhatsApp par order karein 0340 5169129.",
  },
  {
    id: "badam",
    name: "Almonds (Badam)",
    slug: "almonds-badam",
    category: "dry-fruits",
    categoryLabel: "Premium Dry Fruits",
    shortDescription: "Premium badam, 1kg packing.",
    description:
      "SOGHAT-E-KOH Almonds (Badam) in a generous 1kg pack, for everyday snacking, soaked morning badam, and gifting. Part of our Gilgit-Baltistan dry fruits collection alongside akhrot, khubani and shehtoot.",
    images: ["/products/badam.jpg"],
    variants: [{ label: "1kg", price: 1900 }],
    inStock: true,
    highlights: ["1kg packing", "Roz ke istemal aur gift dono ke liye"],
    seoTitle: "Premium Almonds (Badam) 1kg — Rs 1,900",
    seoDescription:
      "Badam (almonds) 1kg Rs 1,900 from SOGHAT-E-KOH premium dry fruits Pakistan. WhatsApp order 0340 5169129.",
  },
  {
    id: "akhrot",
    name: "Walnuts (Akhrot)",
    slug: "walnuts-akhrot",
    category: "dry-fruits",
    categoryLabel: "Premium Dry Fruits",
    shortDescription: "Premium akhrot, 1kg packing.",
    description:
      "SOGHAT-E-KOH Walnuts (Akhrot) in a 1kg pack. A mountain dry fruit classic for snacking, baking and gift boxes. Combine with badam, khubani and shehtoot in your cart and send one WhatsApp order.",
    images: ["/products/akhrot.jpg"],
    variants: [{ label: "1kg", price: 1400 }],
    inStock: true,
    highlights: ["1kg packing", "Gift box ke liye behtareen"],
    seoTitle: "Walnuts (Akhrot) 1kg — Rs 1,400 | Gilgit-Baltistan Dry Fruits",
    seoDescription:
      "Akhrot (walnuts) 1kg Rs 1,400 from SOGHAT-E-KOH. Gilgit-Baltistan dry fruits, WhatsApp order 0340 5169129.",
  },
  {
    id: "khubani",
    name: "Dried Apricots (Khubani)",
    slug: "dried-apricots-khubani",
    category: "dry-fruits",
    categoryLabel: "Premium Dry Fruits",
    shortDescription: "Meethi sukhi khubani, 1kg packing.",
    description:
      "SOGHAT-E-KOH Dried Apricots (Khubani) in a 1kg pack — soft, sweet and full of mountain sunshine. Enjoy them as a snack, in desserts, or as part of a dry fruits gift box for someone you love.",
    images: ["/products/khubani.jpg"],
    variants: [{ label: "1kg", price: 1400 }],
    inStock: true,
    highlights: ["1kg packing", "Meethi aur naram", "Gift box ke liye behtareen"],
    seoTitle: "Dried Apricots (Khubani) 1kg — Rs 1,400",
    seoDescription:
      "Sukhi khubani (dried apricots) 1kg Rs 1,400 from SOGHAT-E-KOH premium dry fruits Pakistan. WhatsApp order 0340 5169129.",
  },
  {
    id: "shehtoot",
    name: "Shehtoot (Dried Mulberry)",
    slug: "shehtoot-dried-mulberry",
    category: "dry-fruits",
    categoryLabel: "Premium Dry Fruits",
    shortDescription: "Sukha shehtoot, 1kg packing.",
    description:
      "SOGHAT-E-KOH Shehtoot (Dried Mulberry) in a 1kg pack. A traditional northern dry fruit, naturally sweet and easy to snack on through the day.",
    images: ["/products/shehtoot.webp"],
    variants: [{ label: "1kg", price: 1400 }],
    inStock: true,
    highlights: ["1kg packing", "Qudrati mithaas", "Roz ka asaan snack"],
    seoTitle: "Shehtoot (Dried Mulberry) 1kg — Rs 1,400",
    seoDescription:
      "Sukha shehtoot (dried mulberry) 1kg Rs 1,400 from SOGHAT-E-KOH. Gilgit-Baltistan dry fruits, WhatsApp order 0340 5169129.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, count = 4): Product[] {
  const sameCategory = products.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = products.filter((p) => p.slug !== product.slug && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, count);
}

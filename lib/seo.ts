import type { Metadata } from "next";

export const siteConfig = {
  name: "SOGHAT-E-KOH",
  tagline: "A Gift From The Mountains",
  urduTagline: "پہاڑوں سے آپ تک",
  url: "https://soghat-e-koh.netlify.app",
  announcement: "Discover the Taste of Gilgit-Baltistan",
  description:
    "SOGHAT-E-KOH brings Shilajit, Tumburuk herbal sip, mountain honey, desi ghee and premium dry fruits inspired by Gilgit-Baltistan to your home. Order on WhatsApp 0340 5169129.",
  ogImage: "/images/khubani-mountains.jpg",
};

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const img = image ?? siteConfig.ogImage;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_PK",
      type: "website",
      images: [{ url: img, alt: `${siteConfig.name} — ${siteConfig.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [img],
    },
  };
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  slogan: siteConfig.tagline,
  url: siteConfig.url,
  logo: `${siteConfig.url}/logo/logo.svg`,
  description: siteConfig.description,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+92-340-5169129",
    contactType: "sales",
    areaServed: "PK",
    availableLanguage: ["Urdu", "English"],
  },
};

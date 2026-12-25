import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import {
  BrandStory,
  CategoryCards,
  FeaturedProducts,
  FinalCta,
  GiftCollection,
  HowToOrder,
  ProductEducation,
  WhyChoose,
} from "@/components/home/HomeSections";
import FaqSection from "@/components/home/FaqSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Gilgit-Baltistan Shilajit, Dry Fruits, Honey & Desi Ghee",
  description:
    "SOGHAT-E-KOH — A Gift From The Mountains. Himalayan Shilajit Rs 1,300 se, Tumburuk herbal sip, mountain honey, desi ghee aur premium dry fruits Pakistan mein. Order WhatsApp 0340 5169129.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryCards />
      <FeaturedProducts />
      <BrandStory />
      <WhyChoose />
      <GiftCollection />
      <HowToOrder />
      <ProductEducation />
      <FaqSection />
      <FinalCta />
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Story — Koh Matlab Pahar, Soghat Matlab Tohfa",
  description:
    "SOGHAT-E-KOH ki kahani: Gilgit-Baltistan ke paharon se inspired Shilajit, Tumburuk, honey, desi ghee aur dry fruits. A Gift From The Mountains, paharon se aap tak.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">Our Story</span>
          <h1>Rooted in the Mountains. Delivered with Care.</h1>
          <p>
            Koh means mountain, and Soghat means gift. SOGHAT-E-KOH brings products inspired by
            Gilgit-Baltistan closer to your home.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <Reveal>
            <div className="story-img-wrap">
              <Image
                src="/images/khubani-mountains.jpg"
                alt="SOGHAT-E-KOH khubani paharon ke saamne"
                width={905}
                height={1200}
                className="story-img"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="prose-page">
              <h2 className="!mt-0">Paharon Se Aap Tak</h2>
              <p>
                SOGHAT-E-KOH ek chhota sa Pakistani brand hai jo Gilgit-Baltistan ke paharon se
                inspired products aap ke ghar tak lata hai: Himalayan Shilajit, Tumburuk herbal sip,
                mountain honey, desi ghee, aur premium dry fruits — badam, akhrot, khubani aur shehtoot.
              </p>
              <p>
                Hum ne sirf aath products rakhe hain, taake har product par poori tawajju di ja sake.
                Prices website par saaf likhi hain, koi chhupa hua charge ya jhooti discount nahi.
                Order WhatsApp par hota hai, jahan hum khud aap se availability, delivery aur payment
                confirm karte hain.
              </p>
              <p>
                Hamara maqsad simple hai: paharon ka tohfa, premium packing aur saaf maloomat ke saath,
                seedha aap ke darwaze tak.
              </p>
              <Link href="/products" className="btn btn-primary mt-2">
                Explore Our Collection <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

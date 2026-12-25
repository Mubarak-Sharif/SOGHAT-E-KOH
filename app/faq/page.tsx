import type { Metadata } from "next";
import { FaqList, faqs } from "@/components/home/FaqSection";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQ — Order, Delivery, Payment Aur Istemaal Ke Sawal",
  description:
    "SOGHAT-E-KOH FAQ: order kaise karein, products aur weights, payment, delivery, Shilajit aur Tumburuk ka istemal, gift box aur damaged product par kya karein.",
  path: "/faq",
});

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">FAQ</span>
          <h1>Aksar Poochay Janay Walay Sawal</h1>
          <p>
            Order, delivery, payment aur products ke istemal ke baray mein aam sawalon ke jawab.
            Jawab na mile to WhatsApp 0340 5169129 par pooch lein.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <FaqList />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { Clock3, MessageCircle, PackageCheck } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_DISPLAY, generalEnquiryLink, giftBoxEnquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us — WhatsApp Par Order Aur Maloomat",
  description:
    "SOGHAT-E-KOH se rabta karein WhatsApp 0340 5169129 par. Order, gift box enquiry, delivery aur payment ki maloomat ke liye message karein.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">Contact Us</span>
          <h1>Hum Se Baat Karein</h1>
          <p>
            SOGHAT-E-KOH ka order aur tamam maloomat WhatsApp par hoti hai, taake aap ko seedha aur
            wazeh jawab mile. Koi form bharne ki zaroorat nahi.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          <div className="step-card">
            <MessageCircle size={28} className="text-[var(--gold-dark)]" />
            <h3>WhatsApp Order</h3>
            <p>
              Order, price ya product ki maloomat ke liye message karein.
              <br />
              <strong className="text-[var(--forest)]">{WHATSAPP_DISPLAY}</strong>
            </p>
            <a href={generalEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-4">
              <WhatsAppIcon /> Chat Shuru Karein
            </a>
          </div>
          <div className="step-card">
            <PackageCheck size={28} className="text-[var(--gold-dark)]" />
            <h3>Gift Box Enquiry</h3>
            <p>
              Apni pasand ke products ka gift box banwana hai? Batayein kin products ka box chahiye,
              price aur details WhatsApp par confirm kar denge.
            </p>
            <a href={giftBoxEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-outline mt-4">
              Gift Box Poochein
            </a>
          </div>
          <div className="step-card">
            <Clock3 size={28} className="text-[var(--gold-dark)]" />
            <h3>Order Confirmation</h3>
            <p>
              Website se cart ka message bhejne ke baad hum WhatsApp par availability, delivery
              charges aur payment details confirm karte hain. Order tabhi final hota hai.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

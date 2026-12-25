import type { Metadata } from "next";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_DISPLAY, generalEnquiryLink } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Shipping & Delivery Policy",
  description:
    "SOGHAT-E-KOH shipping aur delivery policy: delivery charges aur time city ke hisaab se WhatsApp 0340 5169129 par order ke waqt confirm hote hain.",
  path: "/shipping",
});

export default function ShippingPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">Shipping &amp; Delivery</span>
          <h1>Delivery Policy</h1>
          <p>Saaf aur seedhi policy, koi chhupa hua charge nahi.</p>
        </div>
      </section>
      <section className="section">
        <div className="prose-page mx-auto px-4 sm:px-6">
          <h2 className="!mt-0">Order Confirmation</h2>
          <p>
            Website par cart banane aur WhatsApp message bhejne se order khud-ba-khud confirm nahi
            hota. Hum WhatsApp par product availability, delivery charges aur payment details confirm
            karte hain. Us confirmation ke baad hi aap ka order final samjha jata hai.
          </p>
          <h2>Delivery Charges Aur Time</h2>
          <p>
            Delivery charges aur delivery ka time aap ke city aur order ke size ke hisaab se hota hai,
            is liye ye dono cheezein order ke waqt WhatsApp par confirm ki jati hain. Website par
            dikhai dene wala subtotal sirf products ki price hai, us mein delivery charges shamil nahi hain.
          </p>
          <p>
            Order bhejte waqt apna sahi naam aur city zaroor likhein, taake delivery ki sahi maloomat
            di ja saken. Agar aap pehle delivery charges jaanna chahte hain to order se pehle bhi
            WhatsApp par pooch sakte hain.
          </p>
          <h2>Payment</h2>
          <p>
            Payment ki details WhatsApp par order confirmation ke waqt bata di jati hain. Is website
            par koi online payment nahi li jati aur na hi card details mangi jati hain.
          </p>
          <h2>Damaged Ya Ghalat Product</h2>
          <p>
            Agar product damaged mile ya order se mukhtalif ho, to foran hamare WhatsApp{" "}
            {WHATSAPP_DISPLAY} par message karein aur product ki photo bhej dein. Hum aap ke case ko
            dekh kar WhatsApp par hi hal confirm karenge.
          </p>
          <a href={generalEnquiryLink} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-4">
            <WhatsAppIcon /> WhatsApp Par Poochein
          </a>
        </div>
      </section>
    </>
  );
}

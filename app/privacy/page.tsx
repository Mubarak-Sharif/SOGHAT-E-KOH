import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "SOGHAT-E-KOH privacy policy: website par account ya online payment nahi hai, cart aap ke browser mein save hota hai, naam aur city sirf aap ke bheje hue WhatsApp message mein jata hai.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <span className="eyebrow eyebrow-gold">Privacy Policy</span>
          <h1>Aap Ki Maloomat, Aap Ke Paas</h1>
          <p>Hum sirf wohi maloomat lete hain jo order confirm karne ke liye zaroori ho.</p>
        </div>
      </section>
      <section className="section">
        <div className="prose-page mx-auto px-4 sm:px-6">
          <h2 className="!mt-0">Website Par Kya Save Hota Hai</h2>
          <p>
            Is website par koi account, login ya online payment system nahi hai. Aap ka shopping cart
            aap ke apne browser ki local storage mein save hota hai, taake page refresh karne par cart
            khaali na ho. Ye maloomat hamare kisi server par nahi jati, aur browser ki site data clear
            karne se cart bhi clear ho jata hai.
          </p>
          <h2>Naam Aur City</h2>
          <p>
            Cart mein likha gaya aap ka naam aur city sirf us WhatsApp message mein shamil hota hai jo
            aap khud bhejhte hain. Jab tak aap message nahi bhejhte, ye maloomat hamare paas nahi aati.
            Order confirm karne ke baad hum aap ka naam, city aur order details sirf delivery aur
            order se mutaliq rabte ke liye istemal karte hain.
          </p>
          <h2>WhatsApp</h2>
          <p>
            Order aur rabta WhatsApp ({WHATSAPP_DISPLAY}) par hota hai. WhatsApp par bheji gayi
            maloomat WhatsApp ki apni privacy policy ke tehet hoti hai.
          </p>
          <h2>Analytics</h2>
          <p>
            Website ki behtari ke liye hum Google Analytics istemal kar sakte hain, jo majmooi
            (aggregate) tor par ye batata hai ke kon se pages zyada dekhe jate hain. Is se kisi
            fard ki zaati pehchan zahir nahi hoti.
          </p>
          <h2>Rabta</h2>
          <p>
            Privacy ke baray mein koi sawal ho to WhatsApp {WHATSAPP_DISPLAY} par message kar dein.
          </p>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export const faqs = [
  {
    q: "Order kaise karun?",
    a: "Product par weight choose karein, cart mein dalein, phir cart mein apna naam aur city likh kar WhatsApp wala button dabayein. Poora order tayyar message ban kar hamare WhatsApp 0340 5169129 par aa jayega. Message bhejne ke baad hum availability, delivery charges aur payment details confirm karte hain, tabhi order final hota hai.",
  },
  {
    q: "Kon se products aur weights available hain?",
    a: "Shilajit aur Tumburuk Herbal Sip 10g, 20g, 30g, 40g aur 50g mein. Honey aur Desi Ghee 500g aur 1kg mein. Badam, Akhrot, Khubani aur Shehtoot 1kg packing mein. Har product ki price us ke page par saaf likhi hai.",
  },
  {
    q: "Payment kaise karni hai?",
    a: "Payment ki details WhatsApp par order confirm karte waqt bata di jati hain. Website par koi online payment ya card details nahi liye jate.",
  },
  {
    q: "Delivery charges kitne hain aur delivery kitne din mein hogi?",
    a: "Delivery charges aur time aap ke city ke hisaab se WhatsApp par confirm kiye jate hain, is liye order bhejte waqt apna city zaroor likhein. Hum website par koi aisi delivery promise nahi karte jo hum poori na kar saken.",
  },
  {
    q: "Products kahan se hain?",
    a: "SOGHAT-E-KOH ke products Gilgit-Baltistan ke paharon se inspired hain: Shilajit, Tumburuk herbal sip, mountain honey, desi ghee aur premium dry fruits. Koh matlab pahar, Soghat matlab tohfa.",
  },
  {
    q: "Shilajit kaise istemal karun?",
    a: "Matar ke danay jitni miqdaar (300–500mg) garam doodh ya garam pani mein ghol kar roz subah khali pait lein. Istemal se pehle doctor se mashwara karein. Hamla ya doodh pilane wali khawateen ke liye nahi, aur bachon ki pohanch se door rakhein.",
  },
  {
    q: "Tumburuk herbal sip kaise banayein?",
    a: "Ek chai ka chamach garam pani mein daal kar dhak dein, 3–5 minute rehne dein, phir chaan lein. Chahen to honey ya lemon mila lein. Hamla ya doodh pilane wali khawateen doctor se mashwara kar lein.",
  },
  {
    q: "Agar product damaged mile ya koi masla ho to?",
    a: "Foran hamare WhatsApp 0340 5169129 par message karein aur product ki photo bhej dein. Hum aap ke case ko dekh kar WhatsApp par hi hal confirm karenge, taake aap ko wazeh jawab mile.",
  },
  {
    q: "Gift box mil sakta hai?",
    a: "Ji, gift box aap ki pasand ke products se banta hai. WhatsApp par batayein kin products ka box chahiye, hum price aur details wahi confirm kar denge.",
  },
];

export function FaqList({ items = faqs }: { items?: typeof faqs }) {
  return (
    <div>
      {items.map((f) => (
        <details className="faq-item" key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export default function FaqSection() {
  return (
    <section className="section section-alt">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <SectionHeading
            eyebrow="FAQ"
            title="Aksar Poochay Janay Walay Sawal"
            align="center"
          />
        </Reveal>
        <div className="mt-8">
          <FaqList items={faqs.slice(0, 5)} />
        </div>
        <div className="mt-6 text-center">
          <Link href="/faq" className="btn btn-outline">
            Saaray Sawal Dekhein <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

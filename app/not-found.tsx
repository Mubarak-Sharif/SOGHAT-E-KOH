import Link from "next/link";
import { ArrowRight, Mountain } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Mountain size={54} className="mx-auto text-[var(--gold)]" />
        <span className="eyebrow mt-5 block">404</span>
        <h1 className="section-title">Ye Rasta Paharon Mein Gum Ho Gaya</h1>
        <p className="section-sub mx-auto">
          Jo page aap dhoond rahe hain wo yahan nahi hai. Shayad link purana hai ya ghalat likha gaya hai.
          Hamari collection dekhein, wahan sab products mil jayenge.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/products" className="btn btn-primary btn-big">
            Explore Our Products <ArrowRight size={18} />
          </Link>
          <Link href="/" className="btn btn-outline btn-big">
            Home Par Jayein
          </Link>
        </div>
      </div>
    </section>
  );
}

import { formatPrice } from "./utils";

export const WHATSAPP_NUMBER = "923405169129";
export const WHATSAPP_DISPLAY = "0340 5169129";

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productOrderLink(productName: string, variant: string, price: number): string {
  return whatsappLink(
    `Assalam-o-Alaikum SOGHAT-E-KOH,\n\nI would like to order:\n${productName} - ${variant}\nPrice: ${formatPrice(price)}\n\nPlease confirm availability, delivery charges, and payment details.\n\nThank you.`
  );
}

export type OrderLine = {
  name: string;
  variant: string;
  qty: number;
  price: number;
};

export function cartOrderLink(customerName: string, city: string, lines: OrderLine[], subtotal: number): string {
  const details = lines
    .map(
      (l, i) =>
        `${i + 1}. ${l.name} - ${l.variant}\n   Quantity: ${l.qty}\n   Price: ${formatPrice(l.price * l.qty)}`
    )
    .join("\n\n");
  const message = `Assalam-o-Alaikum SOGHAT-E-KOH,

I would like to place an order.

Customer Name: ${customerName}
City: ${city}

Order Details:
${details}

Subtotal: ${formatPrice(subtotal)}

Please confirm product availability, delivery charges, and payment details.

Thank you.`;
  return whatsappLink(message);
}

export const generalEnquiryLink = whatsappLink(
  "Assalam-o-Alaikum SOGHAT-E-KOH, mujhe aap ke products ki maloomat chahiye."
);

export const giftBoxEnquiryLink = whatsappLink(
  "Assalam-o-Alaikum SOGHAT-E-KOH, mujhe gift box ki maloomat chahiye. Main batata hoon kin products ka box chahiye."
);

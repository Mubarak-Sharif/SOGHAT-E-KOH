<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0F2027,50:203A43,100:C9A227&height=220&section=header&text=SOGHAT-E-KOH&fontSize=54&fontColor=ffffff&fontAlignY=38&desc=A%20Gift%20From%20The%20Mountains&descSize=20&descAlignY=60&animation=fadeIn" alt="SOGHAT-E-KOH" width="100%" />

Premium Next.js e-commerce website for **SOGHAT-E-KOH**: A Gift From The Mountains (پہاڑوں سے آپ تک).

Shilajit, Tumburuk herbal sip, mountain honey, desi ghee aur premium dry fruits, Gilgit-Baltistan se inspired.

Order WhatsApp par hota hai: **0340 5169129**.

[![Order on WhatsApp](https://img.shields.io/badge/Order%20on-WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/923405169129)
[![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://soghat-e-koh.netlify.app)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)

<br>

[Products](#products) &nbsp;|&nbsp; [Tech Stack](#tech-stack) &nbsp;|&nbsp; [Structure](#structure) &nbsp;|&nbsp; [Local Chalana](#local-chalana) &nbsp;|&nbsp; [Deploy](#deploy-netlify) &nbsp;|&nbsp; [Environment Variables](#environment-variables-optional) &nbsp;|&nbsp; [Prices](#prices) &nbsp;|&nbsp; [Author](#author)

</div>

<br>

## Products

<table width="100%">
  <tr>
    <td align="center" width="20%"><h3>Shilajit</h3></td>
    <td align="center" width="20%"><h3>Tumburuk</h3>herbal sip</td>
    <td align="center" width="20%"><h3>Honey</h3>mountain honey</td>
    <td align="center" width="20%"><h3>Ghee</h3>desi ghee</td>
    <td align="center" width="20%"><h3>Dry Fruits</h3>premium</td>
  </tr>
</table>

---

## Tech Stack

<table width="100%">
  <tr>
    <td width="35%"><b>Framework</b></td>
    <td>Next.js (App Router) + TypeScript</td>
  </tr>
  <tr>
    <td><b>Styling</b></td>
    <td>Tailwind CSS (v3, PostCSS)</td>
  </tr>
  <tr>
    <td><b>Icons</b></td>
    <td>Lucide React icons</td>
  </tr>
  <tr>
    <td><b>Animations</b></td>
    <td>Framer Motion (subtle animations)</td>
  </tr>
  <tr>
    <td><b>Cart</b></td>
    <td>React Context cart with localStorage persistence</td>
  </tr>
  <tr>
    <td><b>Checkout</b></td>
    <td>WhatsApp click-to-chat checkout (wa.me)</td>
  </tr>
  <tr>
    <td><b>Deployment</b></td>
    <td>GitHub + Netlify deployment</td>
  </tr>
</table>

---

## Structure

<table width="100%">
  <tr>
    <th align="left" width="35%">Path</th>
    <th align="left">What it holds</th>
  </tr>
  <tr>
    <td><code>app/</code></td>
    <td>Pages: home, products, products/[slug], about, contact, faq, shipping, privacy, 404, sitemap, robots</td>
  </tr>
  <tr>
    <td><code>components/</code></td>
    <td>layout, home, products, cart, checkout, ui</td>
  </tr>
  <tr>
    <td><code>context/CartContext.tsx</code></td>
    <td>Cart state</td>
  </tr>
  <tr>
    <td><code>lib/products.ts</code></td>
    <td>Tamam products, variants aur prices (price change yahin se)</td>
  </tr>
  <tr>
    <td><code>lib/seo.ts</code></td>
    <td>Site config, metadata helper, announcement bar text</td>
  </tr>
  <tr>
    <td><code>lib/whatsapp.ts</code></td>
    <td>WhatsApp number aur order message format</td>
  </tr>
  <tr>
    <td><code>public/</code></td>
    <td>Images, products, logo, icons</td>
  </tr>
</table>

---

## Local Chalana

```bash
npm install
npm run dev
```

---

## Deploy (Netlify)

1. GitHub repo ko Netlify mein **Add new site > Import an existing project** se connect karein.
2. Netlify Next.js ko khud pehchan kar build settings laga deta hai. Build command `npm run build` hai, kuch change karne ki zaroorat nahi. Static export istemal nahi hota.
3. Site ka naam `soghat-e-koh` rakhein taake address `soghat-e-koh.netlify.app` bane.

> [!NOTE]
> SEO canonical URLs `lib/seo.ts` mein isi address par set hain. Agar naam na mile to `lib/seo.ts` mein `siteConfig.url` update kar dein.

---

## Environment Variables (Optional)

<table width="100%">
  <tr>
    <th align="left" width="45%">Variable</th>
    <th align="left">Purpose</th>
  </tr>
  <tr>
    <td><code>NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION</code></td>
    <td>Google Search Console verification code</td>
  </tr>
  <tr>
    <td><code>NEXT_PUBLIC_GA_ID</code></td>
    <td>Google Analytics measurement ID (masalan G-XXXXXXXXXX)</td>
  </tr>
</table>

---

## Prices

Prices `lib/products.ts` mein hain. Shilajit aur Tumburuk dono 10g, 20g, 30g, 40g, 50g variants mein hain.

> [!IMPORTANT]
> Koi discount ya crossed-out price tabhi lagayein jab asal mein confirm ho.

---

## Author

<div align="center">

**Mubarak Sharif**

Data Analyst

[LinkedIn](https://www.linkedin.com/in/mubarak-sharif) &nbsp;|&nbsp; [GitHub](https://github.com/Mubarak-Sharif) &nbsp;|&nbsp; [Portfolio](https://mubarak-sharif.github.io/)

</div>

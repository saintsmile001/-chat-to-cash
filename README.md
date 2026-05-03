# From Chat to Cash — Premium Landing Page

A high-converting Nuxt 3 landing page for the "From Chat to Cash" WhatsApp sales ebook, with Paystack integration and Meta Pixel tracking.

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed ([download](https://nodejs.org))
- npm 9+

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you should see the landing page.

---

## 🔑 Configuration (Required Before Launch)

### 1. Paystack Public Key
In `pages/index.vue`, find this line and replace with your real key:

```js
const publicKey = 'pk_live_replace_with_key'
```

Get your key from: [https://dashboard.paystack.com/#/settings/developer](https://dashboard.paystack.com/#/settings/developer)

> ⚠️ Use `pk_test_...` for testing, `pk_live_...` for production.

### 2. Meta Pixel ID
In `pages/index.vue`, find:

```js
fbq('init','REPLACE_PIXEL_ID');
```

Replace `REPLACE_PIXEL_ID` with your actual Facebook Pixel ID.

Get it from: [https://www.facebook.com/events_manager2](https://www.facebook.com/events_manager2)

### 3. Ebook Delivery
In `pages/thank-you.vue`, update the delivery instructions to either:
- Link directly to a PDF download URL, **or**
- Integrate an email delivery service (e.g. Flodesk, Mailchimp, or a custom webhook)

---

## 📦 Build for Production

```bash
npm run build
npm run preview   # test the production build locally
```

---

## ☁️ Deploy to Vercel (Recommended — Free)

### Option A: Via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (follow the prompts)
vercel

# For production deployment
vercel --prod
```

### Option B: Via Vercel Dashboard (No CLI needed)

1. Push your project to GitHub
2. Go to [https://vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Vercel auto-detects Nuxt 3 — no settings needed
5. Click **Deploy**

> Your site will be live at `https://your-project-name.vercel.app`

### Custom Domain on Vercel
1. In your Vercel project → **Settings → Domains**
2. Add your domain (e.g. `fromchattocash.com`)
3. Update your DNS records as instructed by Vercel

---

## 🌍 Alternative: Deploy to Netlify

```bash
# Build the project
npm run generate

# Deploy the .output/public folder to Netlify
# Or connect your GitHub repo at https://app.netlify.com
```

---

## 🗂️ Project Structure

```
from-chat-to-cash/
├── pages/
│   ├── index.vue        ← Main landing page
│   └── thank-you.vue   ← Post-payment success page
├── app.vue              ← Root layout
├── nuxt.config.ts       ← Nuxt config (fonts, meta)
├── tailwind.config.js   ← Tailwind CSS config
├── package.json
└── README.md
```

---

## ✅ Features

- **Nuxt 3** — Fast SSR/SSG framework
- **Tailwind CSS** — Utility-first styling
- **Paystack Integration** — Secure NGN payment processing
- **Meta Pixel** — Facebook/Instagram ad tracking (PageView + Purchase events)
- **Countdown Timer** — Urgency-driven conversion boost
- **Mobile Responsive** — Optimised for all screen sizes
- **Glassmorphism + Animations** — Premium 2026 design aesthetic
- **Social Proof** — Testimonials, stats, recent buyer activity
- **Trust Badges** — Security and guarantee signals

---

## 💬 Support

For questions about customisation, contact your developer or open an issue on your repo.

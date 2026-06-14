# Atithya — Hospitality Operations Platform (Marketing Site)

A fully **static** marketing website for Atithya, built with React + Vite + Tailwind CSS.
No backend, no database, no authentication — all form submissions (Contact, Demo Request,
Career Applications) are sent directly via **EmailJS**.

## ✨ Pages

- `/` — Home
- `/about` — About / Company story
- `/solutions` — Platform modules & pricing
- `/careers` — Open positions + application form
- `/contact` — Contact form + demo request form

## 🚀 Quick Start

```bash
cd frontend
npm install
cp .env.example .env   # fill in your EmailJS credentials
npm run dev
```

## 📧 Email Setup (EmailJS)

This site uses [EmailJS](https://emailjs.com) (free tier: 200 emails/month) to send form
submissions directly from the browser — no server required.

1. Sign up at [emailjs.com](https://emailjs.com)
2. **Email Services** → Add Service (e.g. Gmail) → copy the **Service ID**
3. **Email Templates** → Create Template with variables:
   `{{to_email}}`, `{{subject}}`, `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{message}}`
   → copy the **Template ID**
4. **Account → General** → copy your **Public Key**
5. Fill these into `frontend/.env`:

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
VITE_CONTACT_EMAIL=sriperumal.aperio@gmail.com
```

## 🏗️ Build

```bash
npm run build      # outputs to frontend/dist
npm run preview    # preview the production build locally
```

## 🌐 Deploy

Deploy the `frontend/dist` folder (or connect the repo) to any static host:

- **Vercel** (recommended — `vercel.json` included for SPA routing)
- **Netlify**
- **Cloudflare Pages**
- **GitHub Pages**

See [DEPLOY.md](./DEPLOY.md) for step-by-step instructions.

## 🏢 About

Built by **Shri Perumal Hospitality Innovations Pvt. Ltd.**
Incubated at AIC-MFIE-IMS-BHU, Varanasi.

# Deployment Guide — Atithya Static Site

This is a **fully static** site (React + Vite). No backend, no database,
no environment secrets required at the server level — only build-time
`VITE_*` variables for EmailJS.

---

## ✅ Pre-deploy checklist

1. Set up EmailJS (see [README.md](./README.md#-email-setup-emailjs))
2. Have these 4 values ready:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
   - `VITE_CONTACT_EMAIL`

---

## 🟣 Option A — Vercel (recommended)

1. Push the `frontend/` folder to a GitHub repo (or import the whole repo and set
   **Root Directory** to `frontend`)
2. [vercel.com](https://vercel.com) → **New Project** → Import repo
3. Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Add Environment Variables (Settings → Environment Variables):
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxxxxxxx
   VITE_CONTACT_EMAIL=sriperumal.aperio@gmail.com
   ```
5. Deploy. `vercel.json` (included) handles SPA routing — no 404s on refresh.

---

## 🟢 Option B — Netlify

1. New site from Git → select repo → Base directory: `frontend`
2. Build command: `npm run build`
3. Publish directory: `frontend/dist`
4. Site settings → Environment variables → add the 4 `VITE_*` vars above
5. Add `frontend/public/_redirects` with:
   ```
   /*  /index.html  200
   ```

---

## 🟠 Option C — Cloudflare Pages

1. Create project → connect repo → Root directory: `frontend`
2. Build command: `npm run build`
3. Build output directory: `dist`
4. Settings → Environment Variables → add the 4 `VITE_*` vars

---

## 🧪 Local production preview

```bash
cd frontend
npm install
npm run build
npm run preview
```

---

## 🔒 Notes on EmailJS keys in the frontend

The `VITE_EMAILJS_PUBLIC_KEY` is **designed to be public** — EmailJS public keys are safe
to expose in client-side code (this is how EmailJS works by design). To prevent abuse:

- Enable **reCAPTCHA / hCaptcha** on your EmailJS template (Settings → Security)
- Set **allowed origins** for your EmailJS account to your production domain
- Monitor your EmailJS dashboard for unusual volume

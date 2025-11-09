# EZ Labs Assignment — Home + Contact Form (React + Vite + Tailwind)

This is a **single‑page responsive** React app that recreates the Home page (per Figma)
and integrates a **contact form** to the API:

**POST** `https://vernanbackend.ezlab.in/api/contact-us/`

On success (**200 OK**), the UI shows **“Form Submitted”**.

---

## 📦 Tech Stack
- React 18 + Vite
- Tailwind CSS
- Framer Motion (subtle animations)

## ▶️ Run locally (VS Code)
```bash
npm install
npm run dev
```
Open the printed local URL.

> **CORS tip:** If your browser blocks requests locally, open `vite.config.js` and
uncomment the `server.proxy` block, then in `src/ContactPage.jsx` change the fetch URL to
`/api/contact-us/`. Restart the dev server.

## ✅ What’s implemented
- Pixel‑aware layout aligned with Figma (mobile & desktop)
- Contact form with **required fields** + **email regex** validation
- Calls the **real API**; shows **“Form Submitted”** when `200 OK`
- Smooth, accessible UI (focus rings, keyboard friendly)
- Fully responsive for **480, 720, 1080, 1440×823, 2732×2048**

## 🧪 Postman
Import `postman/EZLabs.postman_collection.json` and test the endpoint.

## 🚀 Deploy
- **Vercel / Netlify / GitHub Pages**: Build with `npm run build` and deploy the `dist/` folder.

## 🗂 Structure
```
src/
  App.jsx           # Home route
  ContactPage.jsx   # Contact section + API integration
  index.css         # Tailwind base
  main.jsx          # React entry
```

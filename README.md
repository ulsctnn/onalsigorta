# Önal Sigorta — Corporate Website

Corporate website for **Önal Sigorta**, an insurance agency founded in 1975 that serves customers across Turkey.

**Live:** [onalsigorta.net](https://onalsigorta.net)

## Features

- Service catalogue with a detail page per product (traffic, comprehensive car, health, travel, home, earthquake/DASK, construction, cargo, all-risk and more)
- Quote and contact flow, plus a floating WhatsApp button
- WebGL hero background and Motion animations
- Technical SEO: per-page metadata, JSON-LD for the insurance agency, sitemap and robots
- Legal pages required in Turkey: KVKK notice, privacy and cookie policies, cookie consent banner
- Custom error and 404 pages

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, static export), React 19, TypeScript |
| Styling | Tailwind CSS 4 |
| Motion | Motion (Framer Motion), WebGL |
| Icons | lucide-react |
| Hosting | Netlify (static files, security headers) |

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```

## Structure

```
src/app/          home, hakkimizda (about), hizmetler/[slug] (services), iletisim (contact),
                  kvkk, gizlilik-politikasi, cerez-politikasi, sitemap.ts, robots.ts
src/components/   Navbar, Footer, WebGLBackground, CookieBanner, JsonLd, WhatsAppButton
src/lib/          services catalogue, animation presets
```

---

Built by [Ulaş Çetin](https://github.com/ulsctnn) · [HypTech Studio](https://hyptech.studio)

# LUCK IDEAL — Construction Equipment Rental

A modern, premium, high-converting single-page landing website for **LUCK IDEAL**, a construction equipment rental company. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## ✨ Features

- **Animated loading screen** with a custom SVG tower-crane animation, logo reveal and progress indicator
- **Full-screen hero** with background imagery, floating glass badges and animated CTAs
- **Equipment showcase** — 8 premium equipment cards with availability status and pricing
- **Equipment details modal** — image gallery, full specs, Telegram & call actions
- **Why Choose Us** animated feature cards
- **Animated statistics counters** (IntersectionObserver-driven)
- **Process timeline** — 4-step rental flow
- **Testimonials slider** with auto-play and manual controls
- **Masonry gallery** with hover animations
- **CTA banner**, full **contact section** with form and embedded Google Map
- **Responsive footer** with social links and back-to-top
- **Floating Telegram** button
- **SEO optimized** — metadata, OpenGraph, Twitter cards, JSON-LD, sitemap & robots
- Fully **responsive**, mobile-first, with a modern slide-in hamburger menu

## 🎨 Design

- Color palette: **Dark Blue** (navy), **Orange** and **White**
- Glassmorphism effects, smooth Framer Motion animations, scroll-reveal, parallax accents
- Custom fonts: Inter (body) + Sora (display)

## 🛠 Tech Stack

| Layer       | Tech                     |
| ----------- | ------------------------ |
| Framework   | Next.js 15 (App Router)  |
| Language    | TypeScript               |
| Styling     | Tailwind CSS             |
| Animation   | Framer Motion            |
| Icons       | Lucide React             |

## 🗄️ Backend (Supabase) & Admin Panel

The equipment catalogue is stored in **Supabase** and managed through a
password-protected admin panel at **`/admin`**. The public site loads products
live from the database, and falls back to built-in demo data if the table is
empty or unreachable (so the site is never broken).

### 1. Environment variables

Copy `.env.example` → `.env.local` and fill in:

```
NEXT_PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<anon key>
SUPABASE_SERVICE_ROLE_KEY=<service role key>   # SECRET, server-only
ADMIN_PASSWORD=<your admin password>
ADMIN_SESSION_TOKEN=<any long random string>
```

> ⚠️ The **service role key** bypasses all security — it is only ever read on
> the server (`lib/supabase/admin.ts`, guarded by `server-only`) and never sent
> to the browser. Keep it secret; rotate it in the Supabase dashboard if it
> leaks.

### 2. Create the database table

Open **Supabase Dashboard → SQL Editor → New query**, paste the contents of
[`supabase/schema.sql`](./supabase/schema.sql) and **Run**. This creates the
`equipment` table, enables Row Level Security (public read-only), and seeds 8
sample items. Re-running it is safe — it won't duplicate the seed.

### 3. Use the admin panel

Go to **`/admin`**, log in with `ADMIN_PASSWORD`, and add / edit / delete
equipment. Each item has bilingual (UZ/RU) fields, price, images, a gallery,
specifications and an availability toggle. Changes appear on the public site
immediately.

| Layer | File |
| ----- | ---- |
| Public read client (anon) | `lib/supabase/public.ts` |
| Admin write client (service role) | `lib/supabase/admin.ts` |
| Public products API | `app/api/equipment/route.ts` |
| Admin auth (cookie + middleware) | `middleware.ts`, `lib/admin-auth.ts`, `app/api/admin/*` |
| Admin UI | `app/admin/*` |
| CRUD server actions | `app/admin/actions.ts` |
| DB schema + seed | `supabase/schema.sql` |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the site and
[http://localhost:3000/admin](http://localhost:3000/admin) for the panel.

### Build for production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
.
├── app/
│   ├── layout.tsx        # Root layout, fonts, SEO metadata, JSON-LD
│   ├── page.tsx          # Page composition + loading orchestration
│   ├── globals.css       # Tailwind layers, design tokens, utilities
│   ├── robots.ts         # robots.txt
│   └── sitemap.ts        # sitemap.xml
├── components/
│   ├── ui/
│   │   ├── SectionHeading.tsx
│   │   └── AnimatedCounter.tsx
│   ├── LoadingScreen.tsx
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── EquipmentShowcase.tsx
│   ├── EquipmentCard.tsx
│   ├── EquipmentModal.tsx
│   ├── WhyChooseUs.tsx
│   ├── Statistics.tsx
│   ├── Process.tsx
│   ├── Testimonials.tsx
│   ├── Gallery.tsx
│   ├── CTA.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── FloatingTelegram.tsx
├── lib/
│   └── data.ts           # All content: equipment, features, stats, testimonials…
├── tailwind.config.ts
├── next.config.mjs
└── tsconfig.json
```

## 🔧 Customization

All site content lives in **`lib/data.ts`** — equipment items, pricing, features, stats, testimonials, gallery images and company contact details (phone, Telegram, email, office address, map embed). Update the `company` object to point to your real contact channels.

Images currently use Unsplash URLs (configured in `next.config.mjs`). Swap them for your own assets in `/public` for best performance.

---

© LUCK IDEAL. Built as a production-ready Next.js project.

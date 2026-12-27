<div align="center">

# PropertyDesk (প্রপার্টিডেস্ক)

**Bilingual (BN / EN) Full-Stack Real Estate Exchange, Automated Matching Engine & Deal Pipeline CRM**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-propertydesk.mehedi--it--solution.workers.dev-7C3AED?style=for-the-badge&logo=cloudflare&logoColor=white)](https://propertydesk.mehedi-it-solution.workers.dev)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-6D28D9?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-7C3AED?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-5B21B6?style=flat-square&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![Cloudflare D1](https://img.shields.io/badge/Cloudflare-D1%20SQLite-5B21B6?style=flat-square&logo=sqlite&logoColor=white)](https://developers.cloudflare.com/d1/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-7C3AED?style=flat-square)](https://orm.drizzle.team/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-6D28D9?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-5B21B6?style=flat-square&logo=github-actions&logoColor=white)](https://github.com/mehedi-it/propertydesk/actions)

*An integrated, privacy-first platform for property buying, selling, joint-venture land development, and deal handover — engineered for edge performance on Cloudflare Workers & D1.*

</div>

---

## Instant Recruiter Demo Access

No sign-up or password required. Visit the **[Live Demo Login Page](https://propertydesk.mehedi-it-solution.workers.dev/login)** (or `/en/login` after toggling English) and use the **1-Click Instant Demo Access** panel to jump straight into any of the 5 role-isolated dashboards:

| Role Portal | Bangla Label | Dashboard Route | What You Can Explore |
| :--- | :--- | :--- | :--- |
| **Admin** | অ্যাডমিন | [`/admin`](https://propertydesk.mehedi-it-solution.workers.dev/login) | Full exchange command center, approvals, 16-Thana location directory, Dual-Agent CRM, matching engine, deal pipeline, Media Library & White-Label Branding CMS |
| **Buyer** | ক্রেতা | [`/buyer`](https://propertydesk.mehedi-it-solution.workers.dev/login) | Post property requirements, view automated exact/partial matches, schedule site visits, manage wishlist & recent views |
| **Seller** | বিক্রেতা | [`/seller`](https://propertydesk.mehedi-it-solution.workers.dev/login) | Submit Plot, Flat, Building, or JV Development Land listings, track verification status & deal progress |
| **Agent** | এজেন্ট | [`/agent`](https://propertydesk.mehedi-it-solution.workers.dev/login) | Submit client listings, manage assigned site visits, track matched buyer leads |
| **Developer** | ডেভেলপার | [`/developer`](https://propertydesk.mehedi-it-solution.workers.dev/login) | Post Joint Venture (JV) land acquisition criteria, review matched development plots & progress |

---

## Enterprise Feature Breakdown

- **5 Role-Based Portals & Edge-Enforced RBAC Auth:**
  - Dedicated portals for `Admin`, `Buyer`, `Seller`, `Agent`, and `Developer` backed by D1 session tokens (`httpOnly`, `SameSite=Lax`), server-side `requireRole()` layout guards, edge middleware route protection, PBKDF2-SHA256 credential hashing, and comprehensive `audit_logs`.
- **Dynamic Category & Sub-Category CMS (`/admin/categories`):**
  - Hierarchical category management driving the 5-item public navigation (`Plot` → `Building` → `Development Project` → `About Us` → `Contact Us`).
- **Chattogram 16-Thana & Area Cascading Location Directory (`/admin/locations`):**
  - Pre-seeded 16 Thanas and nested areas with cascading auto-filter dropdowns and administrative cross-Thana duplicate verification (`is_verified_duplicate`).
- **Dual-Agent Contact CRM (`/admin/agents`):**
  - Manage **External Partner Companies** (multiple contacts, active projects, commission terms, and follow-up timelines) alongside **Internal Sub-Agents** (specialty, working area, assigned leads, and follow-up reminders).
- **Automated Property-to-Requirement Matching Engine (`/admin/matching`):**
  - Configurable price and size tolerance rules, automatic `exact` and `partial` match scoring between Seller listings and Buyer/Developer requirements, plus manual match review & approval workflows.
- **Offer & Deal Pipeline CRM, Site Visits, Wishlist & SMS Logs:**
  - End-to-end transaction tracking from initial offer/counter-offer to `document_verification`, `agreement_drafting`, and `completed` handover, with site visit scheduling, status history, notifications, and SMS event logging.
- **WordPress-Style Role-Isolated Media Library & Dynamic Branding CMS (`/admin/settings` & `/admin/media`):**
  - Centralized media library with strict per-user role isolation (Admin sees all; non-admins see only their own uploads) and live White-Label Branding CMS (Header/Footer/Dashboard Logos, Favicon, Bilingual Title & Tagline). Works out of the box with D1 storage or optional Cloudinary integration.
- **Proxy-Secured Document Privacy Architecture:**
  - Public property cards and detail pages are strictly specification-based with zero public image/document leakage; authenticated assets are streamed exclusively through server-side proxy endpoints (`/api/media/[id]/file`, `/api/admin/media/[key]`).
- **100% Bilingual Localization (BN / EN):**
  - Natural Bangladeshi Bangla on `/` with `Noto Serif Bengali` typography and Bengali numerals, paired with clean English on `/en/*` using Edge Middleware URL rewriting.

---

## System Architecture & Engineering Highlights

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Cloudflare Edge (Workers + Assets)                   │
│  Next.js 16 App Router (OpenNext)  •  Edge Middleware (i18n + RBAC)     │
│  Bundle Size: ~2.82 MiB gzip (strictly under 3,072 KiB Workers limit)   │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ Drizzle ORM (SQLite)
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        Cloudflare D1 Database                           │
│  13 Versioned SQL Migrations  •  Users, Sessions, Properties, Matches,  │
│  Visits, Offers, Deals, Thanas/Areas, Partner CRM, Media Library, CMS   │
└─────────────────────────────────────────────────────────────────────────┘
```

- **Serverless Edge Compute:** Built with `@opennextjs/cloudflare` targeting Cloudflare Workers (`nodejs_compat`), keeping the gzipped Worker bundle under 3 MiB.
- **Relational Data & Migrations:** Managed with Drizzle ORM and 13 incremental SQL migrations (`migrations/0001_init.sql` through `0013_propertydesk_demo_seed.sql`).
- **Automated CI/CD Pipeline:** Every push to `main` triggers [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) to apply remote D1 migrations, build the OpenNext bundle, and deploy to Cloudflare Workers.

---

## Local Development & Deployment

### Prerequisites
- Node.js 22+
- Cloudflare Wrangler CLI (`npx wrangler`)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/mehedi-it/propertydesk.git
cd propertydesk

# 2. Install dependencies
npm install

# 3. Apply local D1 migrations (includes schema, 16 Thanas, categories & demo data)
npx wrangler d1 migrations apply propertydesk-db --local

# 4. Run development server
npm run dev
```

### Build & Verify for Cloudflare Workers

```bash
npx tsc --noEmit
npm run build
npx opennextjs-cloudflare build
```
---

<div align="center">

## Engineered by Mehedi IT Solution — Enterprise Cloud & Edge SaaS Studio

[![Mehedi IT Solution](https://img.shields.io/badge/Mehedi%20IT%20Solution-Enterprise%20Engineering-7C3AED?style=for-the-badge)](https://mehediit.com)
[![GitHub Portfolio](https://img.shields.io/badge/GitHub%20Portfolio-@mehedi--it-6D28D9?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mehedi-it)
[![Lead Architect](https://img.shields.io/badge/Lead%20Architect-@mdmehedisheikh-5B21B6?style=for-the-badge&logo=github&logoColor=white)](https://github.com/mdmehedisheikh)

**Looking to deploy this solution for your organization or build a custom enterprise platform?**  
We deliver production-grade Cloud SaaS, Next.js / React edge applications, and custom ERP/CRM systems tailored to your business workflow.

[![Call Now](https://img.shields.io/badge/Call-%2B8801788326333-7C3AED?style=flat-square&logo=phone&logoColor=white)](tel:+8801788326333)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-%2B8801788326333-6D28D9?style=flat-square&logo=whatsapp&logoColor=white)](https://wa.me/8801788326333)
[![Email Sales](https://img.shields.io/badge/Email-sales%40mehediit.com-7C3AED?style=flat-square&logo=gmail&logoColor=white)](mailto:sales@mehediit.com)
[![Visit Website](https://img.shields.io/badge/Website-mehediit.com-5B21B6?style=flat-square&logo=google-chrome&logoColor=white)](https://mehediit.com)

| Direct Contact Channel | Details |
| :--- | :--- |
| **Call / Hotline** | [`+8801788326333`](tel:+8801788326333) |
| **WhatsApp** | [`+8801788326333`](https://wa.me/8801788326333) |
| **Sales & Business Email** | [`sales@mehediit.com`](mailto:sales@mehediit.com) |
| **Official Website** | [`https://mehediit.com`](https://mehediit.com) |
| **GitHub Portfolio** | [`github.com/mehedi-it`](https://github.com/mehedi-it) · Lead Architect: [`@mdmehedisheikh`](https://github.com/mdmehedisheikh) |

</div>

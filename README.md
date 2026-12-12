# Joysriram Sarkar — Personal Portfolio & Engineering Workshop

Canonical open-source repository for my personal engineering portfolio. Built with Bengali computing in mind — honest status badges, no vanity metrics, fully documented engineering decisions, and bilingual architecture.

**Live site**: [https://joysriram.com](https://joysriram.com) · **Repository**: [joysriramsarkar/my-portfolio](https://github.com/joysriramsarkar/my-portfolio)

> **Notice**: This is the single, active canonical repository for joysriram.com. All legacy prototypes, microservices, and unused scaffoldings have been removed in favor of a lean, production-grade Next.js App Router architecture.

---

## 🚀 Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Static Generation + Server Components)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type safety)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) — bespoke design system, Hind Siliguri + Poppins typography
- **UI Primitives**: Curated [shadcn/ui](https://ui.shadcn.com/) components (`button`, `input`, `textarea`, `toast`, `toaster`)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes) (Light / Dark mode with system synchronization)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms & Validation**: React Hook Form, Zod, and honeypot bot trap
- **Email Delivery**: EmailJS integration via environment variables
- **Continuous Integration**: GitHub Actions (`.github/workflows/ci.yml`)

**Strictly pruned**: Zero dead dependencies. Excised 24 unused npm libraries (Prisma, TanStack Query/Table, Zustand, Recharts, Socket.io, etc.), saving ~70 MB and drastically reducing bundle size and attack surface.

---

## ✨ Architectural Highlights

- **Global Language Persistence**: Bengali (primary) & English. Seamlessly synchronizes state across routes via `LanguageProvider`, `localStorage`, URL search params (`?lang=en`), and dynamic `<html lang>` synchronization.
- **Deep Technical Case Studies**: Detailed breakdowns of Bangla Typing, POS, Chalao, and Nilang — architecture decisions, failure modes, grapheme segmentation, and lessons learned.
- **Dynamic SEO & Metadata**: Per-route metadata via nested route layouts (`src/lib/seo.ts`), canonical URLs and `hreflang` alternates, dynamic `generateMetadata` for case studies and writing, `robots.ts` + multilingual sitemap, `Article`/`SoftwareSourceCode` JSON-LD, and a custom 404.
- **Security Headers**: HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, and Permissions-Policy (see `next.config.ts`).
- **Optimized Media Assets**: 100% WebP image pipelines with explicit dimensions and modern responsive srcset.
- **Accessibility (a11y)**: Accessible skip-to-content mechanism (`#main-content`), proper ARIA labels, semantic landmark hierarchy, reduced-motion support, and screen-reader tested status badges.

---

## 🛠️ Getting Started

```bash
# Clone the repository
git clone https://github.com/joysriramsarkar/my-portfolio.git
cd my-portfolio

# Install production dependencies
npm install

# Run local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

All portfolio content is statically typed in `src/data/` — no external database required. **Writing** is the exception: articles live in PostgreSQL (Neon) and are managed from the built-in admin panel.

---

## ✍️ Writing Admin

The public `/writing` section is database-backed. You can create, edit, unpublish, and delete articles from `/admin` without touching code.

```bash
# One-time database setup
npm run db:push     # create the Article table
npm run db:seed     # import the starter essays from src/data/writing.ts

# Open the admin panel
# http://localhost:3000/admin
```

Required environment variables (see `.env.example`):

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Pooled PostgreSQL connection used by the app |
| `DIRECT_URL` | Direct connection used by Prisma for schema changes |
| `ADMIN_PASSWORD` | Password for `/admin` |
| `ADMIN_SESSION_SECRET` | Random secret used to sign the admin session cookie |

Features:

- **Draft / Published states** — drafts stay private until you publish.
- **Bilingual fields** — write separate Bengali and English titles, excerpts, and Markdown content.
- **Markdown editor** with heading, bold, link, and list shortcuts plus live preview.
- **Automatic read time**, slug generation, and slug uniqueness validation.
- **Instant revalidation** — publishing from the admin updates `/writing` and the article URL immediately.
- **Graceful fallback** — if the database is unreachable, the public site falls back to the starter essays in `src/data/writing.ts`.

For deployment, add these environment variables in Vercel → Project → Settings → Environment Variables for **Production and Preview** (no surrounding quotes):

- `DATABASE_URL`
- `DIRECT_URL`
- `ADMIN_PASSWORD`
- `ADMIN_SESSION_SECRET`

Then trigger a new deployment. `prisma generate` runs automatically via `postinstall`; run `npm run db:push` once against the production database if it has not been initialised yet.

> **Troubleshooting:** a build log saying `Environment variable not found: DATABASE_URL` means the variable is missing, or it was added only to the Development environment. The public Writing pages fall back to the starter essays so the build still succeeds, but `/admin` requires the database connection.

---

## 📦 Scripts

- `npm run dev` — Start Next.js development server
- `npm run build` — Build production bundle
- `npm start` — Run production server
- `npm run lint` — Run ESLint across entire repository
- `npx tsc --noEmit` — Run TypeScript type-checker

---

## 🤝 Connect

- **Email**: joysriram.sarkar.56@gmail.com
- **GitHub**: [@joysriramsarkar](https://github.com/joysriramsarkar)
- **LinkedIn**: [Joysriram Sarkar](https://www.linkedin.com/in/%E0%A6%9C%E0%A7%9F%E0%A6%B6%E0%A7%8D%E0%A6%B0%E0%A7%80%E0%A6%B0%E0%A6%BE%E0%A6%AE-%E0%A6%B8%E0%A6%B0%E0%A6%95%E0%A6%BE%E0%A6%B0-abb282110/)
- **YouTube**: [Joysriram Sarkar](https://www.youtube.com/channel/UC8OtTSnASKRi1qWGy-aBQZA)
- **X (Twitter)**: [@SarkarJoysriram](https://x.com/SarkarJoysriram)

---

© 2026 Joysriram Sarkar. Released under the MIT License.

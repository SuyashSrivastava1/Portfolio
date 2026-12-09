# Suyash Srivastava — Personal Academic & Technical Portfolio

A personal academic and technical portfolio website for **Suyash Srivastava**, B.Tech Computer Science and Engineering undergraduate at **Vellore Institute of Technology (VIT), Chennai**.

Built with an **Editorial Academic + Modern Engineer** aesthetic using React, Vite, TypeScript (strict mode), Tailwind CSS, React Router, Lucide Icons, and Framer Motion.

---

## Local Setup

```bash
npm install
npm run dev
```

Type-checking and production build:

```bash
npm run typecheck
npm run build
```

---

## Single-Source-of-Truth JSON Data (`src/data/json/`)

All portfolio content, visibility flags, navigation items, and page copy live in `src/data/json/*.json` and are loaded through typed modules in `src/data/*.ts`:

- `src/data/json/siteConfig.json` — Tab visibility, homepage section toggles, feature flags, and `site.baseUrl`
- `src/data/json/navigation.json` — Navbar and footer route links
- `src/data/json/profile.json` — Personal details, bio, contact links, skills, and currently exploring topics
- `src/data/json/pages.json` — Page titles, section headings, descriptions, filter labels, and SEO metadata
- `src/data/json/research.json` — Research interests, publications, research experiences, and future direction
- `src/data/json/projects.json` — Projects and 10-section engineering case studies
- `src/data/json/experience.json` — Internships, teaching assistantships, and leadership roles
- `src/data/json/credentials.json` — Verified courses, certifications, workshops, and certificate modal metadata

---

## Two-Layer Visibility & Homepage Curation System

You can control which tabs, routes, and homepage items are publicly visible without editing any React components.

### Layer 1: Central Visibility Config (`src/data/json/siteConfig.json`)
- **`tabs`**: Set any tab (`research`, `projects`, `experience`, `credentials`, `about`, `contact`) to `false` to:
  1. Remove it from the desktop Navbar, mobile navigation drawer, and Footer.
  2. Hide any Homepage section or CTA that depends on it.
  3. Return the custom 404 page if someone visits that route directly.
- **`homeSections`**: Toggle individual Homepage sections (`showIntroduction`, `showResearchInterests`, `showFeaturedProjects`, `showResearchSnapshot`, `showExperienceSnapshot`, `showCurrentlyExploring`, `showContactCta`).
- **`features`**: Toggle `showProfilePhoto`, `showResumeButton`, and `showCgpa` (off by default).

### Layer 2: Item-Level Flags (`src/data/*.ts`)
Every item in `projects.ts`, `experience.ts`, `research.ts`, and `credentials.ts` supports:
- `visible: boolean` — Controls whether the item appears on its dedicated page.
- `featuredOnHome: boolean` — Controls whether the item is promoted to the Homepage (`/`).
- `homeOrder?: number` — Controls ascending display order on the Homepage.

---

## Placeholder & Verification Checklist

Before publishing, review and update these placeholders as needed:

1. **Domain Metadata** (`index.html`, `public/robots.txt`, `public/sitemap.xml`, `src/hooks/useDocumentMeta.ts`):
   - Currently set to `suyashsrivastava.com` as a placeholder. Update after purchasing your domain.
2. **Profile Photo** (`public/profile/` & `src/data/profile.ts`):
   - Place your portrait in `public/profile/` and set `photoUrl` in `src/data/profile.ts`.
3. **Resume PDF** (`public/documents/resume.pdf` & `src/data/profile.ts`):
   - Place your resume PDF at `public/documents/resume.pdf` and set `resumeAvailable: true`.
4. **CGPA** (`src/data/siteConfig.ts`):
   - `cgpa: '8.71'` is stored in `src/data/profile.ts` and hidden by default (`showCgpa: false`). Flip `showCgpa: true` to display it on `/about`.
5. **Unconfirmed / Template Projects** (`src/data/projects.ts`):
   - `Exam Vault` and `Smart Library Management System` are pre-scaffolded with `visible: false`. Complete their details and set `visible: true` when ready.
   - Add individual contribution breakdowns to `Karuna`, `Hostel Solvathon 2026`, `Smart Necklace`, `ReadAble`, and `ConceptCraft` if desired.
6. **Publications & Research Experience** (`src/data/research.ts`):
   - The `Bug Assignment` manuscript template is set to `visible: false`. Only set `visible: true` after submission status is verified and supervisor approval is secured.
7. **Credentials Archive** (`src/data/credentials.ts` & `public/certificates/`):
   - All 7 template entries are set to `visible: false`. Add verified certificates to `public/certificates/`, update their metadata, and set `visible: true`.

---

## Cloudflare Pages Deployment Guide (10 Steps)

1. Push this repository to GitHub.
2. Log in to the **Cloudflare Dashboard** and open **Workers & Pages**.
3. Click **Create** → **Pages** → **Connect to Git** and select your repository.
4. Set **Framework preset** to `None` (or `Vite`).
5. Set **Build command** to `npm run build`.
6. Set **Build output directory** to `dist`.
7. **SPA Routing Note:** Do **not** add `public/404.html`. Omitting it enables Cloudflare Pages' native SPA fallback so direct visits and refreshes on `/research`, `/projects/karuna`, `/experience`, `/credentials`, `/about`, and `/contact` resolve cleanly through React Router.
8. Deploy the site and verify the generated `*.pages.dev` preview URL.
9. Under **Custom domains**, add `suyashsrivastava.com` (and `www.suyashsrivastava.com`), then update your DNS CNAME records as instructed by Cloudflare and confirm **Always Use HTTPS** is enabled.
10. Verify all routes (`/`, `/research`, `/projects`, `/projects/karuna`, `/experience`, `/credentials`, `/about`, `/contact`) and an unknown route (`/nonexistent` → 404) on the live domain.

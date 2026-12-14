# Sai Dental Clinic & Implant Centre — Full Redesign Plan (`PLAN.md`)

> **Status:** Planning Only (No application code modified)  
> **Target Brand:** Sai Dental Clinic & Implant Centre (Indiranagar, Bengaluru — Demo Website)  
> **Design References & Baselines:**
> - **Structural Layout Reference:** `references/drahmedessamdental-com.html` (section geometry and visual cadence only — zero text, images, logos, or doctor names copied)
> - **Guidelines & Library Baseline:** `UI_UX_Design_Guidelines.md` (§1–§15 rules, §9 library recommendations, §13 quality checklist)
> - **Project Skills:** `.agents/skills/` (`frontend-design`, `design-taste-frontend`, `design-system`, `ui-ux-pro-max`, `web-design-guidelines`)
> - **Note on `references/`:** Only `drahmedessamdental-com.html` is present in `references/` (no separate libraries `.md` file exists there), so all library selections below are evaluated directly from `UI_UX_Design_Guidelines.md` §9 and the interaction patterns observed in `drahmedessamdental-com.html`.

---

## 1. Sitemap (All Pages & Sections, In Order)

### A. Public Website Routes
1. **`/` — Homepage (`app/page.tsx`)**
   1. **Top Utility & Advisory Bar** (`Navbar` top strip)
   2. **Sticky Main Header & Mobile Sheet Drawer** (`Navbar` primary bar)
   3. **Section 1 — Two-Part Hero: Full-Bleed Stage + Asymmetric Value Intro** (`Hero`)
   4. **Section 2 — Clinic Highlights Marquee Strip** (`MarqueeStrip`)
   5. **Section 3 — About the Clinic, Lead Specialist & Credentials** (`Doctors`)
   6. **Section 4 — Well-Being & Philosophy Statement Banner** (`PhilosophyBanner`)
   7. **Section 5 — Key Treatments Grid (Links to `/treatments/[slug]`)** (`Treatments`)
   8. **Section 6 — Clinic Gallery & Clinical Environment Showcase** (`ClinicGallery` — own images only)
   9. **Section 7 — Clinical Standards & Patient Experience (4-Column Grid)** (`PatientExperience`)
   10. **Section 8 — Reliable, Modern Dentistry: FAQ Accordion + Verified Clinic Facts & Counters** (`FAQSection`)
   11. **Section 9 — Sample Patient Reviews (Demo)** (`Testimonials`)
   12. **Section 10 — Appointment Booking, Clinic Timings & Location** (`AppointmentSection`)
   13. **Section 11 — Multi-Column Dark Architectural Footer** (`Footer`)
   14. **Persistent Utility — Floating WhatsApp Pre-Chat Consultation Widget** (`WhatsAppButton`)

2. **`/treatments/[slug]` — Dynamic Treatment Detail Pages (`app/treatments/[slug]/page.tsx`)**
   - Server-rendered dynamic route backed by Supabase `treatments` table (`getTreatmentBySlug(slug)` + `getTreatments()` in `lib/data.ts`), with static fallbacks (`DEFAULT_TREATMENTS`) and `notFound()` for missing/unpublished slugs.
   - Implements Next.js 16 async `params: Promise<{ slug: string }>`, dynamic `generateMetadata()` (SEO title, description, canonical/OpenGraph tags), and `<script type="application/ld+json">` emitting `MedicalProcedure` Schema.org JSON-LD.
   - **Page Sections (in order):**
     1. `Navbar` + Breadcrumb (`Home / Treatments / {Title}`)
     2. Treatment Hero (title, concise patient `benefit`, clinic standard badges, primary `"Book This Treatment"` CTA)
     3. Clinical Overview (`description` from Supabase + visual framing using clinic imagery)
     4. What to Expect: Step-by-Step Procedure Breakdown (3–4 calm, factual stages: Evaluation & Imaging → Gentle Numbing & Comfort → Precision Procedure → Aftercare)
     5. Treatment-Specific FAQs (accordion addressing comfort, duration, and follow-up)
     6. Related Treatments Grid (links to sibling `/treatments/[slug]` pages)
     7. Direct Booking Banner (links to `/?treatment=${encodeURIComponent(treatment.title)}#contact`, pre-selecting the treatment in the homepage reservation form)
     8. `Footer` + `WhatsAppButton`

### B. Admin & API Routes (Preserved Intact)
- `/admin/login` (`app/admin/login/page.tsx`) — Staff authentication portal
- `/admin` (`app/admin/page.tsx`) — Protected CMS dashboard (`AdminDashboard.tsx`) for enquiries, doctor profile, and treatments
- `/api/enquiries` (`POST`) — Public appointment & WhatsApp enquiry submission
- `/api/admin/auth/login`, `/api/admin/auth/logout` — Admin auth routes
- `/api/admin/enquiries`, `/api/admin/doctor`, `/api/admin/treatments`, `/api/admin/upload` — Admin CRUD & Supabase Storage upload endpoints

---

## 2. Section-by-Section Layout Structure (Mapped from `drahmedessamdental-com.html`)

Every homepage section mirrors the spatial geometry and alternating rhythm of `references/drahmedessamdental-com.html` (S1–S19), adapted strictly to **Sai Dental Clinic** copy, verified demo disclosures, and existing images (`/images/dentist-doctor.jpg`, `/images/dental-suite.jpg`, `/images/jaw_x_ray.jpeg`).

### Top Utility Bar (Ref: S1)
- **Structure:** Full-width 1-row bar (`max-w-7xl` inner container), left-to-right flex split.
- **Content:** Left: OPD hours (`Mon–Sat 9:30 AM – 8:30 PM | Sun 10 AM – 1:30 PM`) + clickable phone (`tel:+919800000000`). Right: Clinic address (`12th Main Road, Indiranagar, Bengaluru`) + explicit `Demo` status badge.

### Main Header Navigation (Ref: S2 / S3)
- **Structure:** Sticky `72px` header, 2-zone flex (`33%` brand logo left / `67%` links + primary CTA right).
- **Content:** Minimal geometric monogram + `Sai Dental Clinic` wordmark; 5 anchor links (`About`, `Treatments`, `Gallery`, `FAQs`, `Contact`); primary `Book Appointment` CTA. Mobile (`< 1024px`) uses a compact `Book` button + `44×44px` menu toggle opening an accessible `shadcn/ui` **Sheet** drawer.

### Section 1 — Two-Part Hero (Ref: S4 + S5)
- **Part 1A (Ref: S4 Full-Bleed Visual Stage):** Full-width dark-tinted architectural showcase (`min-h-[68vh]` desktop, `overflow-hidden`) framing `/images/dental-suite.jpg` scaled to `~1.1` (`scale(1.1)`) with subtle `36px` scroll parallax (so the drift never exposes empty edges) and a dark gradient scrim (`>7:1` contrast). Bold 2-line display `<h1>` (*"Precision Dentistry. Calm, Pain-Free Care."*) + short subheadline + `"Book Appointment"` CTA and `"Call +91 98000 00000"` action.
- **Part 1B (Ref: S5 Asymmetric `50% / 50%` Intro Band):** Clean white surface directly below the visual stage. Left (`50%`): editorial `<h2>` (*"Comprehensive Care for Every Smile"*). Right (`50%`): concise paragraph explaining conservative diagnosis, single-sitting endodontics, aligners, and implants, plus `"Explore Treatments"` anchor link.

### Section 2 — Clinic Highlights Marquee Strip
- **Structure:** Full-width subtle tonal ticker strip separating the Hero from the Specialist section.
- **Content:** Calm, non-flashy horizontal stream of factual clinic highlights (`Class-B Autoclave Sterilization`, `Single-Sitting Root Canal`, `Invisible Clear Aligners`, `Digital 4K Diagnostics`, `Zero-Wait Scheduled Slots`).

### Section 3 — About the Clinic & Lead Specialist (Ref: S6)
- **Structure:** Asymmetric 2-column `50% / 50%` split (`max-w-7xl`).
- **Left (`50%`):** Portrait card using dynamic `doctor.imageSrc` (`/images/dentist-doctor.jpg`) with `object-cover object-top`, overlaid at the bottom-left with a dark translucent credential plate showing `doctor.name`, `doctor.qualifications`, and `doctor.experience`.
- **Right (`50%`):** Heading (`"Led by {doctor.name} & Consultant Specialists"`), dynamic `doctor.bio`, structured clinical focus list (Dental Implants, Painless Root Canals, Clear Aligners, Smile Makeovers), and `"Book Consultation"` button scrolling to `#contact`.

### Section 4 — Well-Being & Philosophy Statement Banner (Ref: S9)
- **Structure:** Full-width (`100%`) high-contrast deep slate band (`py-20 lg:py-28`), centered measure (`max-w-3xl`).
- **Content:** Subtle tagline (`"Calm & Conservative"`) + large editorial statement: *"Our focus is on honest diagnoses, gentle hands, and long-term oral health—without unnecessary procedures."*

### Section 5 — Key Treatments Grid (Ref: S14 3-Col Cards)
- **Structure:** 3-column architectural card grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) populated dynamically from Supabase `treatments` (`getTreatments()`).
- **Content:** Each card shows a uniform `Lucide` icon, treatment `title`, concise `benefit` summary, and two clear paths: `"View Procedure"` (`<Link href={`/treatments/${item.slug}`}>`) and `"Book"` (`/?treatment=${encodeURIComponent(item.title)}#contact`). Zero dead links.

### Section 6 — Clinic Gallery & Clinical Environment Showcase (Ref: S10)
- **Structure:** Full-width / wide container `Swiper.js` carousel (`1.15` slides mobile, `2` tablet, `3` desktop) with accessible Prev/Next buttons and pagination dots.
- **Content (Own Images Only — Zero Stock or Fabricated Before/After Claims):**
  1. **Modern Operatory Suite** (`/images/dental-suite.jpg`) — Ergonomic patient chair, calm lighting, and chairside visualization.
  2. **Digital Radiograph Diagnostics** (`/images/jaw_x_ray.jpeg`) — Low-radiation imaging reviewed live on screen before treatment planning.
  3. **1-on-1 Specialist Consultation** (`/images/dentist-doctor.jpg`) — Conservative diagnosis and transparent fee discussion with the lead clinician.
  - *Note:* Includes a clean clinical caption bar on each frame describing the exact facility/diagnostic environment without inventing patient before/after results.

### Section 7 — Clinical Standards & Patient Experience (Ref: S11 4-Col Grid)
- **Structure:** 4-column equal grid (`25% / 25% / 25% / 25%` desktop, `2×2` tablet, `1-col` mobile) on `#F1F5F9` muted tonal step.
- **Content:**
  1. **Class-B Autoclave Sterilization** — Sealed sterile pouches opened strictly chairside.
  2. **Topical & Gentle Numbing** — Surface numbing gel applied prior to local anesthesia.
  3. **Chairside 4K Intraoral Camera** — High-definition walkthrough before any treatment starts.
  4. **Zero-Wait Scheduled Slots** — Prepped operatory rooms aligned to reserved appointment windows.

### Section 8 — Reliable, Modern Dentistry: FAQ + Clinic Facts & Counters (Ref: S12)
- **Structure:** 2-column `50% / 50%` split (`max-w-7xl`).
- **Left (`50%`):** `"Reliable, Modern Dentistry"` heading + accessible 5-item `shadcn/ui` **Accordion** (single-sitting RCT comfort, sterilization protocol, implant timeline, transparent treatment/cost walkthrough, Sunday & emergency triage).
- **Right (`50%`):** Diagnostic image (`/images/jaw_x_ray.jpeg`) paired with **factual, non-fabricated animated clinic counters**:
  - `7` Days/Week OPD (Sunday: short hours)
  - `45` Min Typical Single-Sitting RCT Window
  - `Class-B` European Sterilization Standard
  - `4.9 ★` Demo Rating Placeholder (explicitly tagged `Demo`)

### Section 9 — Sample Patient Reviews (Demo)
- **Structure:** 3-column editorial quote grid (`grid-cols-1 md:grid-cols-3`) on clean `#FFFFFF` surface.
- **Content & Honesty Guardrail:** Section header explicitly displays **`Sample reviews (Demo)`** with a clear sub-label: *"Sample layout placeholders for preview only — replace with verified patient feedback prior to launch."* Presents 3 calm, realistic layout cards (treatment category, sample quote, initials/first-name placeholder) with zero fabricated medical cure claims.

### Section 10 — Pre-Footer Brand & Quick Appointment Reservation (Ref: S16 + Contact)
- **Structure:** 2-column split (`lg:col-span-5` clinic info + `lg:col-span-7` reservation form).
- **Left (`5/12`):** Clinic name, Indiranagar ground-floor address, landmark & step-free parking note, working `"Open in Google Maps"` link, complete OPD timings, and clickable `tel:` + `WhatsApp Desk` buttons.
- **Right (`7/12`):** Short Quick Reservation Form (`Patient Name *`, `Phone Number *`, `Treatment Needed *` synced dynamically from `treatments` and supporting `?treatment=` pre-selection from `/treatments/[slug]`, `Preferred OPD Shift`, `Preferred Date` with `min={today}`), client + server validation, `role="alert"` error banner, and `role="status"` confirmation state with `"Confirm via WhatsApp"`.

### Section 11 — Multi-Column Dark Architectural Footer (Ref: S18 + S19)
- **Structure:** Deep slate `#131722` footer with 3-column upper grid (`33% / 33% / 33%`), full-width hairline divider, and bottom bar (`pb-24 sm:pb-12` on mobile so floating WhatsApp button never overlaps `/admin`).
- **Columns:**
  1. **Clinic & Contact:** Wordmark, `tel:+919800000000`, Indiranagar address + Google Maps link, OPD hours.
  2. **Navigation & Treatments:** Anchor links (`About`, `Treatments`, `Gallery`, `FAQs`, `Book Visit`) + direct links to `/treatments/[slug]` pages.
  3. **Demo & Clinical Advisory:** Clear Demo Website notice + emergency dental care guidance.
- **Bottom Bar:** Copyright notice + Class-B Sterilization note + `/admin` (`Staff Portal`) link.

---

## 3. Design System Tokens

### Colour Palette (60-30-10 Balance)
| Semantic Token | Hex Value | Role & 60-30-10 Share |
| --- | --- | --- |
| `--color-background` | `#F8FAFC` | **60% Dominant:** Clean studio alabaster page ground |
| `--color-surface` | `#FFFFFF` | **60% Dominant:** Pure white cards, forms, and elevated sections |
| `--color-muted` | `#F1F5F9` | Subtle tonal separation between adjacent light sections |
| `--color-dark` | `#131722` | **30% Supporting:** Deep slate-obsidian for Hero scrim, Philosophy banner, and Footer |
| `--color-dark-surface` | `#1E2433` | **30% Supporting:** Elevated dark cards and portrait credential plates |
| `--color-foreground` | `#131722` | Primary body copy and headings on light backgrounds |
| `--color-muted-foreground` | `#475569` | Secondary captions, metadata, and helper copy (`~6.8:1` on white) |
| `--color-primary` | `#4338CA` | **10% Accent:** Clinical indigo-cobalt for primary CTAs & active controls (`~8.3:1` with white) |
| `--color-primary-hover` | `#3730A3` | Hover/active state for primary buttons |
| `--color-secondary` | `#EEF2FF` | Soft indigo tint for secondary badges & hover states |
| `--color-accent` | `#0E7490` | Restrained clinical cyan-teal for medical trust icons & subtle highlights |
| `--color-border` | `#E2E8F0` | Hairline borders for forms, cards, and dividers |
| `--color-success` | `#15803D` | Form success feedback & OPD status dot |
| `--color-warning` | `#B45309` | Star ratings & demo advisories (`~5.0:1` on white) |
| `--color-error` | `#B91C1C` | Accessible inline validation messages |

> **Admin Compatibility:** Legacy `--color-dental-*` tokens and `.shadow-soft` remain mapped in `app/globals.css` so `/admin` and `/admin/login` keep working without visual regressions.

### Typography (2 Fonts Max)
1. **Display / Headings (`--font-display`):** `Plus Jakarta Sans` (`500`, `600`, `700`) — crisp geometric modern voice matching the clean proportions of `Stolzl` in the reference HTML.
   - `H1`: `clamp(2.25rem, 4.5vw, 3.75rem)` (`36px–60px`), line-height `1.08`, tracking `-0.03em`, max 2 lines.
   - `H2`: `clamp(1.75rem, 3vw, 2.5rem)` (`28px–40px`), line-height `1.15`, tracking `-0.025em`.
   - `H3`: `1.125rem–1.25rem` (`18px–20px`), line-height `1.3`.
2. **Body / UI (`--font-sans`):** `Inter` (`400`, `500`, `600`) — high legibility for clinical copy, FAQs, and form fields.
   - Body text: `16px` (`1rem`), line-height `1.6`, measure `<= 65ch`.
   - Supporting labels: `12px–14px` (`0.75rem–0.875rem`), never smaller than `12px` for essential text.

### Spacing, Radius & Shadows
- **Container:** `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8` gutters.
- **Section Spacing:** `py-14 sm:py-20 lg:py-24` separated via alternating surface tones (`#FFFFFF` ↔ `#F8FAFC` ↔ `#F1F5F9` ↔ `#131722`).
- **Radii:** `--radius-sm: 6px` (inputs, buttons), `--radius-md: 12px` (cards, frames), `--radius-lg: 16px` (feature splits), `--radius-pill: 9999px` (WhatsApp button & carousel dots).
- **Shadows:** Flat hairline border or tonal step at rest; `0 12px 32px -8px rgba(19, 23, 34, 0.10)` only on hover elevation, sheets, and floating controls.

---

## 4. Library Audit & Premium Animation Plan (`UI_UX_Design_Guidelines.md` §9)

### Complete Library Audit (All §9 Tools Evaluated)
| Category | Library / Tool | Decision | Rationale |
| --- | --- | --- | --- |
| **Core Styling & Components** | **Tailwind CSS v4** | **Keep (Installed)** | Centralized `@theme` tokens and responsive utilities. |
| **Core Styling & Components** | **shadcn/ui** | **Adopt Selectively** | MIT Radix + Tailwind primitives for `Accordion` (FAQ) and `Sheet` (mobile nav drawer) with built-in keyboard navigation and focus trapping. |
| **Core Styling & Components** | **Preline UI** | **Skip** | Redundant with `shadcn/ui`; §9 warns against duplicate component libraries. |
| **Core Styling & Components** | **Flowbite** | **Skip** | Redundant with `shadcn/ui`. |
| **Visual Sections & Inspiration** | **Magic UI** | **Pattern Only (Pure CSS)** | Use Magic UI's clean marquee strip pattern in pure CSS (`MarqueeStrip.tsx`) without installing extra animation packages. |
| **Visual Sections & Inspiration** | **Aceternity UI** | **Skip** | Flashy 3D/glow/beam effects undermine calm clinical trust (§1 & §10). |
| **Visual Sections & Inspiration** | **21st.dev** | **Inspiration Only** | Structural inspiration only; zero extra dependencies added. |
| **Animation & Interaction** | **Motion (`motion`)** | **Install & Use** | Preferred React animation library (§9, MIT). Powers mount reveals, subtle Hero parallax (`useScroll`/`useTransform`), viewport staggers, and smooth number counters (`<MotionConfig reducedMotion="user">`). |
| **Animation & Interaction** | **Lenis (`lenis`)** | **Install & Use (Guarded)** | Lightweight MIT smooth-scroll utility for calm, editorial wheel/trackpad pacing across long sections; automatically bypassed when `prefers-reduced-motion: reduce` is active. |
| **Animation & Interaction** | **GSAP** | **Skip** | Guidelines §9 advise skipping GSAP when `Motion` + CSS suffice; avoids heavy timeline/ScrollTrigger bundle bloat. |
| **Animation & Interaction** | **Swiper.js (`swiper`)** | **Install & Use** | MIT carousel engine matching S10 of `drahmedessamdental-com.html` for the Clinic Gallery Showcase with touch swipe and keyboard arrows. |
| **Icons & Fonts** | **Lucide (`lucide-react`)** | **Keep (Installed)** | Single consistent `1.75px` stroke icon family across all UI and treatment pages. |
| **Icons & Fonts** | **Google Fonts (`next/font/google`)** | **Keep** | Self-hosts `Plus Jakarta Sans` + `Inter` with zero CLS. |

### Premium Animations: Section-by-Section Map & Rationale
All animations animate GPU-composited `transform` and `opacity` only, never delay initial reading, and respect `prefers-reduced-motion`:

1. **Global Smooth Scroll (`Lenis`) → Entire Page (`/` and `/treatments/[slug]`):**
   - *Why:* Gives a composed, unhurried editorial scroll rhythm suited to a high-ticket healthcare brand. Disabled automatically on touch devices or when `prefers-reduced-motion: reduce` is enabled.
2. **Subtle Hero Parallax (`Motion` `useScroll` + `useTransform`) → `Hero` (Part 1A Background Image):**
   - *Why:* Mirrors the layered depth of `drahmedessamdental-com.html` with a restrained `0px -> 36px` vertical drift on `/images/dental-suite.jpg` while keeping `<h1>` and CTAs completely static and readable. Scale the background image to `~1.1` inside an `overflow-hidden` container so the `36px` drift never shows empty gaps.
3. **Marquee Strip (`Magic UI` Pure-CSS Pattern) → `MarqueeStrip` (Below Hero):**
   - *Why:* Communicates core clinical assurances (`Class-B Sterilization`, `Single-Sitting RCT`, `Digital Diagnostics`) smoothly without taking vertical space; pauses on hover and freezes cleanly under `prefers-reduced-motion`.
4. **Animated Number Counters (`Motion` `useInView` + `animate`) → `FAQSection` Clinic Facts Panel (Ref: S12):**
   - *Why:* Draws calm attention to factual clinic metrics (`7` Days/Week OPD (Sunday: short hours), `45` Min RCT window, `4.9` Demo Rating) once on scroll enter without inventing fake patient counts.
5. **Viewport Reveals & Stagger (`Motion` `whileInView` `once: true`) → `Doctors`, `Treatments`, `PatientExperience`, `Testimonials`:**
   - *Why:* Guides eye flow down the page (`y: 14 -> 0`, `opacity: 0 -> 1`, `60ms` card stagger) without blocking content visibility.
6. **Clinic Gallery Carousel (`Swiper.js`) → `ClinicGallery` (Ref: S10):**
   - *Why:* Enables smooth horizontal browsing across the clinic's own photography on mobile touch and desktop keyboards.
7. **Accordion & Mobile Sheet (`shadcn/ui`) → `FAQSection`, `/treatments/[slug]` FAQs, `Navbar` Drawer:**
   - *Why:* Provides crisp, tactile spatial confirmation when patients open answers or navigation.
8. **Floating WhatsApp Breathing Halo (Pure CSS) → `WhatsAppButton`:**
   - *Why:* Subtle `3.6s` pulse keeps the consultation desk discoverable without annoying patients; disabled under `prefers-reduced-motion`.
9. **Intentionally Skipped (Too Flashy):** Typewriter text effects (`sc_typed`), neon/aurora gradients, 3D card tilts, parallax scroll-jacking, and bouncy spring physics.

---

## 5. Mobile & Tablet Layout Strategy
- **Breakpoints:** Mobile `< 640px`, Tablet `640px–1023px`, Desktop `>= 1024px`.
- **Header:** Top utility bar collapses to Phone + `OPD Open`; primary nav moves into an accessible `shadcn/ui` **Sheet** drawer (`lg:hidden`) with `44px+` touch rows.
- **Responsive Stacking:**
  - `Hero` (1B), `Doctors`, `FAQSection`, `AppointmentSection`, and `/treatments/[slug]` Hero/Detail splits: `1 col` mobile/tablet → `2 cols` at `lg`.
  - `Treatments` & `Testimonials`: `1 col` mobile → `2 cols` tablet (`md`) → `3 cols` desktop (`lg`).
  - `PatientExperience`: `1 col` mobile → `2 cols` tablet (`sm`) → `4 cols` desktop (`lg`).
  - `ClinicGallery` (`Swiper.js`): `1.15` slides mobile (peek cue) → `2` slides tablet → `3` slides desktop.
- **Overflow & Floating Button Safety:** All containers enforce `overflow-x-clip`; Footer includes `pb-24 sm:pb-12` bottom spacing so the fixed `WhatsAppButton` never overlaps the `/admin` Staff Portal link on narrow screens.

---

## 6. Accessibility Requirements
- **Touch Targets:** Minimum `44×44px` (`min-h-[44px]`, `min-w-[44px]`) on all buttons, nav drawer links, FAQ triggers, carousel arrows, and inputs.
- **Colour Contrast (`>= 4.5:1`):**
  - `#131722` on `#FFFFFF` / `#F8FAFC` (`~16.5:1`)
  - `#475569` on `#FFFFFF` / `#F8FAFC` (`~6.8:1`)
  - `#FFFFFF` on `#4338CA` (`~8.3:1`)
  - `#F8FAFC` on `#131722` (`~16.5:1`)
  - `#B45309` on `#FFFFFF` (`~5.0:1`)
- **Keyboard & Focus:** Clear `2px solid #4338CA` (`outline-offset: 2px`) `:focus-visible` indicator; `Escape` closes Sheet/Dialog; logical tab order.
- **Semantics & Forms:** Single `<h1>` per page, strict `<h2> → <h3>` order, explicit `<label htmlFor>` + `id` bindings, `role="alert"` on errors, `role="status" aria-live="polite"` on booking success, descriptive `alt` text on all images.
- **Reduced Motion:** Global `<MotionConfig reducedMotion="user">` + `Lenis` bypass + `@media (prefers-reduced-motion: reduce)` CSS overrides.

---

## 7. Preservation Contract (What Must NOT Break)
1. **Supabase Server Data Fetching (`lib/data.ts`):**
   - `getDoctorProfile()` (reads `site_content` key `clinic_doctor_config` with `CLINIC_DOCTOR_CONFIG` fallback).
   - `getTreatments()` (reads published `treatments` ordered by `display_order` with `DEFAULT_TREATMENTS` fallback).
   - New `getTreatmentBySlug(slug)` helper must follow the exact same Supabase + `DEFAULT_TREATMENTS` fallback pattern.
2. **Enquiry Submission (`POST /api/enquiries`):**
   - `AppointmentSection` submits `{ name, phone, treatment, appointment_preference, source: "appointment" }` (and pre-fills `treatment` when navigated via `/?treatment=...#contact`).
   - `WhatsAppButton` submits `{ name, phone, treatment, message, source: "whatsapp" }` before opening `wa.me`.
   - Both forms dynamically populate their `<select>` options from Supabase `treatments`.
3. **Admin Portal & Auth (`/admin`, `/admin/login`, `/api/admin/*`):**
   - Zero changes to `adminAuth.ts`, `proxy.ts`, `/api/admin/*`, or `AdminDashboard.tsx`; legacy `--color-dental-*` tokens remain in `globals.css`.
4. **Honest Demo Disclosures:**
   - Keep explicit Demo notices in Navbar, Doctor credentials, Sample Reviews (`"Sample reviews (Demo)"`), and Footer. Never invent verified patient counts, awards, or clinical guarantees.

---

## 8. Phased Build Order (Pending Approval)

- **Phase 1 — Dependencies, `shadcn/ui` Primitives & Design System Foundation**
  - Install `motion`, `swiper`, and `lenis` (`lucide-react` is already installed).
  - Add selective `shadcn/ui` primitives (`Accordion`, `Sheet`) using our semantic CSS variables.
  - Update `app/globals.css` (palette tokens, typography aliases, radius scale, reduced-motion rules, legacy admin compatibility) and `app/layout.tsx` (`Plus Jakarta Sans` + `Inter`, `<MotionConfig reducedMotion="user">`, `Lenis` smooth-scroll provider).

- **Phase 2 — Navigation, Hero, Marquee & Specialist Split**
  - Build `Navbar.tsx` (top utility bar, sticky nav, `shadcn/ui` mobile `Sheet`).
  - Build 2-part `Hero.tsx` (full-bleed `/images/dental-suite.jpg` stage with subtle `Motion` scroll parallax + asymmetric `50/50` value intro).
  - Update `MarqueeStrip.tsx` (pure-CSS Magic UI marquee pattern).
  - Build `Doctors.tsx` (50/50 portrait + credential plate + clinic bio).

- **Phase 3 — Philosophy Banner, Clinic Gallery & Dynamic `/treatments/[slug]` Pages**
  - Build `PhilosophyBanner.tsx` (deep slate editorial statement).
  - Build `ClinicGallery.tsx` (`Swiper.js` carousel using `dental-suite.jpg`, `jaw_x_ray.jpeg`, `dentist-doctor.jpg` only).
  - Add `getTreatmentBySlug(slug)` + structured procedure/FAQ enrichment helpers in `lib/data.ts` (backed by Supabase `treatments` with `DEFAULT_TREATMENTS` fallback).
  - Update `Treatments.tsx` (3-column grid linking directly to `/treatments/[slug]`).
  - Build `app/treatments/[slug]/page.tsx` with async `params`, `generateMetadata()`, `MedicalProcedure` JSON-LD, procedure steps, FAQs, related treatments, and pre-filled booking links (`/?treatment=...#contact`).

- **Phase 4 — Clinical Standards, FAQ + Counters, Sample Reviews, Booking & Footer**
  - Update `PatientExperience.tsx` (4-column staggered standards grid).
  - Update `FAQSection.tsx` (50/50 `shadcn/ui` Accordion + diagnostic visual + `Motion` animated clinic counters).
  - Build `Testimonials.tsx` (3-column grid clearly labelled **`Sample reviews (Demo)`** with no fake claims).
  - Update `AppointmentSection.tsx` (supports `?treatment=` pre-selection, Google Maps directions, timings, dynamic form validation).
  - Update `Footer.tsx` (3-column dark architectural footer + `/admin` link) and `WhatsAppButton.tsx`.
  - Assemble the complete page order in `app/page.tsx` (including `<Suspense>` boundary if `useSearchParams` is used for `?treatment=` pre-selection under `cacheComponents: true`).

- **Phase 5 — Verification & Quality Checklist Audit**
  - Run `npx eslint app components` (zero errors/warnings in all redesigned and new files).
  - Run `npm run build` (verify Next.js 16 TypeScript compilation, static/dynamic route generation for `/` and `/treatments/[slug]`, and `cacheComponents` compliance).
  - Verify every item in `UI_UX_Design_Guidelines.md` §13 (mobile/tablet/desktop layouts, `44px` touch targets, `4.5:1` contrast, `prefers-reduced-motion`, working forms/links, and `/admin` preservation).

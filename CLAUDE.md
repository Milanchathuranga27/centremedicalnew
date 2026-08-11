@AGENTS.md

# Centre Medical & Allied Health — Redesign Prototype

## 1. What this project is

A **high-fidelity front-end prototype** redesigning `https://www.centremedicalpractice.com.au/`
(Centre Medical & Allied Health, Kings Langley NSW) into a modern, premium, animated site.

- **This is a prototype, not a production site.** No backend, no CMS, no real bookings, no auth.
- All content is real-world-accurate (taken from the original site) but **copy may be rewritten/modernised** — the *meaning* and *services offered* must stay true to the original practice.
- All imagery is **dummy/placeholder**. Never try to source "correct" photos. See §6.
- Forms submit to local state only (fake success states).

### Stack (already scaffolded)

| Thing | Value |
|---|---|
| Framework | Next.js 16.3 (App Router) |
| React | 19.2 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`, CSS-first config in `app/globals.css`) |
| Icons | `lucide-react` |
| Animation | CSS + IntersectionObserver + rAF scroll (no heavy libs unless needed) |
| Fonts | SF Pro via system stack (§4) |

> ⚠️ Next.js 16 has breaking changes vs. training data. Read `node_modules/next/dist/docs/` before writing framework-level code (see AGENTS.md).

---

## 2. Reference material

1. **`reference/index.html`** — hand-built HTML prototype by the client. **This is the visual north star.** Its hero (gradient + blurred blobs + dot grid + floating auto-advancing booking card), token set, reveal animations, and section rhythm should be carried into the React build. Read it before designing any new section.
2. **Two layout-inspiration screenshots** (MedixWeb + MediCare+ dashboards): bento grids, soft gradient panels, glass chips, tag pills, stat callouts, floating cards over imagery, big rounded corners, pale-tint section backgrounds.
3. **The original live site** — the source of truth for *content*, *services*, and *information architecture*.

---

## 3. Practice facts (source of truth — do not invent conflicting data)

**Identity**
- Name: Centre Medical & Allied Health (a.k.a. Centre Medical Practice)
- Location: Kings Langley, NSW, Australia
- Taglines: “Passion for excellence” · “Our Centre is You” · “We care about your health”
- Accreditation: AGPAL accredited · JAS-ANZ registered
- Key differentiator: **Bulk Billing** practice, **open 7 days**, GPs + allied health under one roof, **onsite Laverty pathology**

**Contact**
- Phone: **(02) 9624 4449**
- Fax: 02 9620 4495
- Email: manager.klmc@gmail.com — *must always carry the disclaimer: not for clinical, urgent or privacy matters*
- Address: Shop No. 2, Kings Langley Shopping Centre, 125 James Cook Drive, Kings Langley NSW 2147
- Facebook: facebook.com/CentreMedicalPractice

**Hours** (always show the caveat “Hours may vary on public holidays”)
- Mon–Fri 8:30am – 6:00pm
- Saturday 9:00am – 1:00pm
- Sunday 9:00am – 1:00pm

**Independent Doctors (all GPs)**
| Name | Qualifications |
|---|---|
| Dr. Thushitha Pranavendran | MBBS, FRACGP, DCH |
| Dr. Nausheen Talpur Ahmed | MBBS, FRACGP |
| Dr. Baha (Bahawathy) Somasundaram | MBBS, FRACGP |
| Dr. Aileen Romulo | MBBS, DCH, FRACGP |
| Dr. Pubudu Indika Jayaweera | MBBS, FRACGP |
| Dr. Thiri May | MBBS, FRACGP |

**Nurses:** Michelle, Gabby, Astha · **Admin:** Robyn, Leshini, Donna

**Independent Allied Health Professionals**
| Name | Role |
|---|---|
| Anna Jia | Accredited Practising Dietitian |
| Pooja Solanki | Physiotherapist |
| Anthony Ruggeri | Physiotherapist |
| Alhan Ramez | Podiatrist |
| Lara Lotkin | Clinical Pharmacist |

**Service categories (8)** — General Practice (GP) · Physiotherapy · Podiatry · Exercise Physiology · Dietetics · Community Pharmacist · Audiology · Pathology Collection (Laverty, onsite)

**GP services** — Women’s, Men’s & Child health · Childhood immunisations · Medical check-ups · Chronic disease management · Acute disease management · Travel vaccinations · Antenatal & postnatal care · Family planning · Implanon insertion & removal · Minor surgery · Pre-employment & insurance medicals · Occupational health & WorkCover · Cryotherapy · Onsite pathology collection

**Fees & billing**
- GPs and most allied health **bulk bill**; some allied health charge fees — always check with reception first.
- No valid Medicare/DVA card → full private fee, no rebate.
- Certain private medical examinations — **$100.00**; some vaccines/services attract a fee.
- Work-related injuries billed to employer / insurer (tell the doctor at the consult).
- Physiotherapy: HICAPS on-the-spot claiming for private health “Extras” cover (NIB, HCF, MBF) — gap fee set by the fund.
- Accepted: Cash, EFTPOS, Visa, Mastercard.

**Appointments policy**
- Standard appointments are **15 minutes**; request a longer consult at booking time.
- Walk-ins welcome but booking is encouraged to avoid delays.
- Urgent medical needs take priority and may cause delays.
- Tell reception if multiple family members need to be seen.
- Please cancel in advance so the slot can be reused.
- Prescriptions and referrals require an examination — no phone-only scripts.
- Results are not given over the phone except in special circumstances.

**After hours & emergency**
- After hours: **13SICK — 13 74 25** (13sick.com.au). Home visits, bulk billed with valid Medicare. Weekdays 6pm–8am, Sat from 12 noon, Sun & public holidays 24h.
- Emergency: **000** · Ambulance booking 131 233 · Poisons Info 131 126 · Blacktown Hospital (02) 9881 8000 · Norwest Private Hospital (02) 8882 8882

**Documents / links** — Practice Information Sheet (PDF) · Privacy Policy · RACGP Patient Privacy · Disclaimer · Patient Information & Education · New Patient Application Form · Patient Feedback Form (survey) · Suggestions & Complaints (suggestion box at reception or email the manager)

---

## 4. Design system

### Colour tokens

Defined once in `app/globals.css` under `@theme`. **Never hardcode hex in components — use tokens.**

```
/* brand */
--color-primary:      #02B3FF;   --color-primary-600: #019FE0;
--color-primary-700:  #0182B8;   --color-primary-100: #E3F7FF;
--color-primary-50:   #F3FBFF;
--color-secondary:    #0B7186;   --color-secondary-600:#095A6B;
--color-secondary-700:#07434F;   --color-secondary-100:#E4F2F4;
--color-secondary-50: #F2F9FA;

/* accents — used to colour-code service/feature cards */
--color-green:  #16A34A;  --color-green-100:  #E7F6EC;
--color-orange: #F2760C;  --color-orange-100: #FDECDC;
--color-rose:   #E11D5E;  --color-rose-100:   #FCE4EC;
--color-purple: #7C3AED;  --color-purple-100: #EFE6FD;
--color-indigo: #4F46E5;  --color-indigo-100: #E8E7FC;
--color-amber:  #B45309;  --color-amber-100:  #FBF0DD;
--color-teal:   #0D9488;  --color-teal-100:   #DDF3F1;

/* ink & neutrals */
--color-ink:    #0D1B22;  --color-ink-2: #4A5D66;  --color-ink-3: #84949B;
--color-gray-50:#FAFBFC;  --color-gray-100:#F2F5F6;
--color-gray-200:#E5EAEC; --color-gray-300:#D2DADD;
```

**Usage rules**
- Page background is **white**. Alternate sections with `gray-50` or `primary-50` / `secondary-50` tints for rhythm — never a dark page.
- Primary `#02B3FF` = CTAs, links, active states, highlights.
- Secondary `#0B7186` and its 600/700 shades = deep gradient grounds, dark CTA buttons, footer.
- Accent colours are for **variety in card icons, tags, and gradient panels** — one accent per card, cycled. Don't let accents become the brand.
- Gradient panels (the “premium” move from the reference screenshots): 2–3 stop soft gradients using `secondary-700 → secondary-600 → primary-700`, plus blurred radial blobs (`primary`, `#3EE0C4`, `#7FE2FF`) and a subtle dot grid at 26px with an edge mask.

### Typography

```
font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text",
             "Inter", system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
```
- Headings: weight 700, `line-height 1.12`, `letter-spacing -0.02em`.
- H1 `clamp(2.3rem, 4.3vw, 3.6rem)` · H2 `clamp(1.9rem, 3vw, 2.6rem)` · H3 `1.15–1.35rem`.
- Body 1rem–1.08rem, `line-height 1.7`, colour `ink-2`. Max measure ~68ch.
- **Eyebrow** label pattern: 0.78rem, 700, uppercase, `letter-spacing .1em`, primary colour, with a short 18px rule or `+` glyph before it.
- Gradient text on hero emphasis words only (`#7FE2FF → #BDEBFF`).

### Shape, border, shadow

```
--radius-sm: 10px;  --radius-md: 18px;  --radius-lg: 28px;  --radius-full: 999px;
--shadow-xs: 0 1px 2px rgba(13,27,34,.05);
--shadow-sm: 0 2px 8px rgba(13,27,34,.06);
--shadow-md: 0 12px 28px -10px rgba(13,27,34,.16);
--shadow-lg: 0 30px 60px -20px rgba(13,27,34,.22);
```
- **Subtle borders over shadows.** Default card = `1px solid gray-200` + `shadow-xs`. Lift to `shadow-md` on hover only.
- Never stack heavy shadows. No neumorphism.
- Glass chips over gradients: `rgba(255,255,255,.10)` fill, `rgba(255,255,255,.22)` border, `backdrop-filter: blur(6px)`.

### Layout & spacing

- Container `max-width: 1200px`, side padding 24px (16px < 640px).
- Section vertical padding: `100px` desktop / `72px` tablet / `56px` mobile.
- 8px spacing scale. 12-col mental grid; bento sections use explicit `grid-template-areas`.
- Breakpoints: `640 / 768 / 960 / 1200`.

### Motion

`--ease: cubic-bezier(.16, 1, .3, 1)` for entrances; `cubic-bezier(.4,0,.2,1)` for hovers.

Required behaviours:
1. **Scroll reveal** — `data-reveal="fade|up|scale|left|right"`, IntersectionObserver, one-shot, 500–700ms, `--i` stagger of 60–80ms in grids.
2. **Parallax** — `data-parallax="0.05…0.3"` on decorative blobs / images, rAF + `transform: translate3d`. Never on text blocks.
3. **Hover** — cards lift 4–6px + border goes primary + icon nudges; buttons shift shade + arrow slides 4px; images scale 1.04 inside `overflow:hidden`; links get an animated underline.
4. **Counters** — stat numbers count up once on reveal.
5. **Sticky header** — transparent over hero → white + border + shadow after 40px scroll; scroll-progress bar optional.
6. **Signature hero card** — floating (`translateY ±14px`, 6s) auto-advancing 3-step booking preview with dot indicator.
7. **Marquee** — slow horizontal logo/service ticker, pauses on hover.
8. **Accordions/tabs** — height-animated, not instant.
9. **`prefers-reduced-motion: reduce` must kill all of the above.** Ship the guard in `globals.css`.

Performance: animate only `transform` / `opacity`. No layout thrash. Passive scroll listeners.

---

## 5. Code conventions

```
app/
  layout.tsx            # fonts, metadata, TopBar+Header+Footer, SmoothScroll/Reveal providers
  globals.css           # @theme tokens, base, keyframes, reduced-motion guard, utilities
  page.tsx              # Home
  book/page.tsx         # Booking wizard
  services/page.tsx     ·  services/[slug]/page.tsx
  doctors/page.tsx      ·  doctors/[slug]/page.tsx
  allied-health/page.tsx
  fees/  appointments/  patient-info/  forms/  contact/  feedback/  privacy/  disclaimer/
components/
  layout/      TopBar Header MobileMenu Footer
  ui/          Button Card Chip Eyebrow SectionHead Accordion Tabs Modal Input Select
  motion/      Reveal Parallax CountUp Marquee
  sections/    Hero StatsStrip ServicesGrid AboutBento WhyUs DoctorsRail AlliedRail
               HoursCard BillingPanel Testimonials FAQ LocationMap CtaGradient
  booking/     BookingWizard + step components + StepIndicator + SummaryRail
lib/
  data/        doctors.ts services.ts alliedHealth.ts faqs.ts testimonials.ts hours.ts fees.ts
  images.ts    # dummy image helpers
  utils.ts
```

- Server Components by default; `"use client"` only where interaction/observers are needed.
- All repeated content lives in `lib/data/*.ts` as typed arrays — pages map over them. No copy hardcoded inside two different components.
- Tailwind utilities first; a small `@utility` / component class in `globals.css` for repeated compounds (`.btn`, `.card`, `.eyebrow`, `.section-pad`).
- `lucide-react` for every icon. No emoji as UI.
- Accessibility: semantic landmarks, one `h1` per page, visible `:focus-visible` rings, ≥44px touch targets, labelled inputs, `aria-*` on wizard/accordions, alt text on meaningful images, skip-to-content link.

---

## 6. Images — dummy only

```ts
// lib/images.ts
export const img   = (w: number, h: number, seed: string|number) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;
export const face  = (n: number) => `https://i.pravatar.cc/400?img=${n}`;
```
- Use `picsum.photos` for scenes/interiors/hero, `i.pravatar.cc` for people.
- Do **not** verify relevance, source medical stock, or generate images.
- Always fixed aspect ratios + `object-cover` so swapping real photos later needs no layout change.
- Add `picsum.photos` and `i.pravatar.cc` to `next.config.ts` `images.remotePatterns`, or use plain `<img>` with `loading="lazy"`.

---

## 7. Responsive rules

- **Hero aspect ratio: `2 / 1` on desktop (min-height 560px, max 800px) → `9 / 16` on ≤768px (min-height 640px, max 900px).** Non-negotiable.
- Mobile hero: copy top, booking card bottom, `justify-content: space-between`.
- Grids: 4→2→1 (stats), 4→2→1 (services), 3→2→1 (people).
- Mobile nav: full-screen overlay panel, staggered link entrance, phone + Book CTA pinned at the bottom.
- Sticky mobile action bar (Call / Book) below 768px.
- No horizontal scroll ever — `overflow-x: hidden` on body, blobs clipped by their section.

---

## 8. Guardrails

**Do**
- Keep the reference `index.html` hero energy: gradient ground, blurred blobs, dot grid, glass chips, floating white card.
- Modernise copy — shorter, warmer, benefit-led — while keeping every real fact from §3.
- Colour-code cards with accents for visual variety.
- Reuse tokens, `Reveal`, and `SectionHead` everywhere for consistency.

**Don't**
- Don't ship a dark-background site, generic Bootstrap-medical look, or stocky "hands holding a heart" clichés.
- Don't add heavy dependencies (GSAP, Framer Motion, Locomotive) without asking — CSS + observers cover the brief.
- Don't invent doctors, prices, accreditations, or medical claims.
- Don't promise real online booking — the wizard is a simulation and must say so subtly (and offer the phone number as the real path).
- Don't give medical advice in copy. Emergency guidance = "call 000".

---

## 9. Working agreement

- Build in the phases listed in `SITE-PLAN.md §7`; confirm the Home page look before rolling the system out to inner pages.
- After each phase: `npm run build` must pass, and check 1440 / 768 / 390 widths.
- Keep `SITE-PLAN.md` updated when sections are added, renamed, or dropped.

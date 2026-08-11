# Site Plan — Centre Medical & Allied Health (Redesign Prototype)

Companion to `CLAUDE.md`. That file holds the design system, tokens, and practice facts.
This file holds the **information architecture, page-by-page section list, and the booking wizard flow.**

---

## 1. Mapping the old site → the new site

| Original page | New route | Change |
|---|---|---|
| Home (rev-slider, 3 promo boxes, wall of text) | `/` | Rebuilt: animated gradient hero, bento about, colour-coded services, doctor rail, hours/billing cards, testimonials, FAQ, map |
| Our Services | `/services` + `/services/[slug]` | 8 service cards → each gets its own detail page (previously all crammed into one page + accordions) |
| Independent Doctors & our Staff | `/doctors` + `/doctors/[slug]` | Doctors, nurses, admin split into clear groups; real profile pages |
| Independent Allied Health Professionals | `/allied-health` | Practitioner cards + per-discipline detail (accordion content promoted to service pages) |
| Appointments | `/appointments` **and** `/book` | Policy/info stays on `/appointments`; the actual booking becomes the `/book` wizard |
| Fees & Payments (buried in Home + Services) | `/fees` | Promoted to its own page — it's a top-3 patient question |
| Contact Us (+ feedback survey) | `/contact` and `/feedback` | Split: contact/map/enquiry vs. the patient experience survey |
| Forms | `/forms` | Download cards |
| Information / Patient Information & Education | `/patient-info` | Merged into one hub |
| Links / Helpful links & info | `/patient-info#links` | Folded in as a section |
| Privacy Policy / Disclaimer | `/privacy`, `/disclaimer` | Simple legal pages |
| — (new) | `/after-hours` section on `/appointments` | 13SICK + emergency numbers get real prominence |

### Primary navigation

`Home · Services ▾ · Doctors · Allied Health · Patient Info ▾ · Contact` + **Book Appointment** (primary button) + phone link.

- **Services ▾** mega-panel: 8 services in a 2-col grid with icons, plus a "View all services" footer link and a small "Bulk billing available" note.
- **Patient Info ▾**: Appointments & After Hours · Fees & Payments · Forms · Patient Information · Feedback.
- **Top bar** (above header, hidden on mobile): phone · "Mon–Fri 8:30am–6pm · Bulk Billing" · "Kings Langley, NSW" · Facebook.

---

## 2. Home page (`/`)

Order matters — this is the scroll narrative: *reassure → what we do → who we are → who you'll see → how it works → proof → answers → come find us.*

| # | Section | Content | Motion |
|---|---|---|---|
| 1 | **Hero** — gradient ground, 2:1 desktop / 9:16 mobile | Eyebrow "Kings Langley · Bulk Billing Medical Centre" · H1 "Quality care for your family, *seven days a week*" · sub-copy · Book + Call CTAs · glass chips (Bulk Billing / 6 GPs on site / Open 7 Days / AGPAL Accredited) · floating white **booking preview card** (auto-advancing 3 steps) + green "Bulk billed" float badge | Blurred blobs parallax, dot-grid mask, card floaty 6s, step auto-advance, staggered copy entrance |
| 2 | **Trust strip** | Counters: 6 GPs · 8 services · 7 days a week · 5 allied health professionals, then a pill row for AGPAL / JAS-ANZ / bulk billing | Count-up on reveal, white with bottom border |
| 3 | **Services grid** | All 8 services, colour-coded icon tiles, one-line description, "Learn more →" | Scale reveal, 70ms stagger, hover lift + border→primary + arrow slide |
| 4 | **About bento** ("Everything your family needs, under one roof") | 3×2 bento: portrait image tile · gradient tile with the mission quote · "Passion for excellence" text tile · accreditation tile · onsite-pathology tile · 15-min appointments tile | Parallax image, reveal per tile, gradient tile has slow-shifting mesh |
| 5 | **Why patients choose us** | 6 feature cards: Bulk billing · Female GPs available · Allied health under one roof · Onsite Laverty pathology · Open 7 days · Chronic disease care plans (EPC) | Icon micro-animation on hover, staggered reveal |
| 6 | **Doctors rail** | Horizontal scroll/carousel of 6 GPs — photo, name, qualifications, focus tags, "Book with…" | Drag/arrow scroll, card image zoom on hover, snap points |
| 7 | **How booking works** (3 steps) | Choose service & doctor → Pick a time → Get confirmation. Plus "Walk-ins welcome" note and "Prefer to talk? Call us" | Connected step line draws on scroll |
| 8 | **Hours + Billing + Call — 3-up panel** | Hours table (with public-holiday caveat) **+ the 13SICK after-hours block** · Bulk billing explainer + accepted cards · tap-to-call block **+ walk-in / scripts / cancellation notes + the 000 line** | Card hover lift; the call block uses the secondary gradient |
| 9 | **Gradient CTA band** | "Ready to see a doctor who listens?" Book + Call | Full-bleed gradient + blobs, parallax |
| 10 | **Testimonials** | 3 patient quotes (clearly generic/placeholder), 5-star, avatar, suburb | Auto-rotating with manual dots, fade+slide |
| 11 | **FAQ** | 6–8: Do I need Medicare? · Is it bulk billed? · Do you take walk-ins? · How long is an appointment? · Can I get a script over the phone? · Who do I call after hours? · Do you have onsite pathology? · Do you have female doctors? | Accordion, height-animated, first open |
| 12 | **Location & contact** | Map (embed/static), address, phone/fax, email + disclaimer, transport/parking note, hours recap | Map reveals with scale, pin pulse |
| 13 | **Footer** | 4 columns: brand + Facebook · Quick links · Services · Visit/Contact + hours. Bottom bar: legal links, © , "Prototype" note. Emergency strip: 000 · 13SICK 13 74 25 | Link hover slide, secondary-700 ground |

Also global: sticky header transition, scroll-progress bar, back-to-top button, mobile sticky Call/Book bar.

---

## 3. Booking wizard (`/book`) — the centrepiece flow

Full-page, distraction-reduced layout: **compact header** (logo + phone + "Need help? Call us"), **left step content**, **right sticky summary rail** (collapses into a bottom sheet on mobile). Horizontal step indicator with animated progress fill.

### Steps

| Step | Screen | Fields / interaction | Validation |
|---|---|---|---|
| 0 | **Who is this for?** | Cards: Myself · A child/dependent · Someone else. + "New patient?" toggle → shows a note about arriving 10 min early and the New Patient Form | Required |
| 1 | **What do you need?** | Colour-coded service tiles (GP Consultation · Immunisation · Health Check · Chronic Disease Plan · Women's/Men's Health · Physiotherapy · Podiatry · Dietitian · Exercise Physiology · Audiology · Pathology · Other) + "Longer appointment needed?" checkbox → explains 15-min default | Required |
| 2 | **Choose a practitioner** | Filterable cards (GPs vs allied health, filtered by step 1). Each: avatar, name, quals, languages, next-available pill, "Any available — soonest" option at top | Required |
| 3 | **Pick a date & time** | Week strip (7 days, arrows), then time grid split Morning / Afternoon / Evening. Fake availability, some slots disabled. Shows practice hours for the selected day. Empty state → "No times left — try another day or call us" | Required |
| 4 | **Your details** | First/last name, DOB, mobile, email, Medicare number (optional, with "why we ask" tooltip), reason for visit (optional, 200 chars), "Have you been here before?", concession/DVA checkbox, consent checkbox | Inline, on blur |
| 5 | **Review & confirm** | Summary card of every choice with "Edit" links, bulk-billing note, cancellation note, reminder-preference toggle (SMS/email), Confirm button with loading state | — |
| 6 | **Confirmed** | Success animation (check draw + soft confetti), reference number, appointment card with Add-to-calendar / Directions / Call practice, "What to bring" list (Medicare card, referrals, medication list, previous results), prototype disclaimer + real phone number | — |

### Behaviour rules

- Step transitions: outgoing slides -24px/fade, incoming +24px/fade, 450ms `--ease`; container height animates.
- Back/Next always visible; Next disabled until valid, with a shake + inline hint if clicked while invalid.
- State in a single `useReducer`; persisted to `sessionStorage` so refresh doesn't lose progress.
- Deep links: `/book?service=physiotherapy&doctor=thushitha-pranavendran` pre-fills and jumps to step 3.
- Escape hatches on every step: "Prefer to call? **(02) 9624 4449**" and "Walk-ins welcome".
- Urgent-care interstitial: if reason text contains chest pain / bleeding / breathing keywords → non-blocking banner "If this is an emergency call 000".
- Fully keyboard navigable; `aria-current` on the active step; focus moves to the step heading on change.

---

## 4. Other pages

### `/services` ✅ built
`PageHero` banner (3:1, dummy image + breadcrumb, **no eyebrow**) → highlights strip (bulk billing / one roof / 7 days / onsite pathology) → filter chips (All · Medical · Allied Health · Diagnostics) + 8 service cards → "What's included in GP care" — the 14-item GP list as a checklist grid → onsite Laverty pathology split panel → fees & billing 3-up + accepted payment methods → "before you book" policy cards + sticky hours/call gradient card → CTA band.

### `/services/[slug]` (×8) ✅ built
`PageHero` banner (3:1, per-service dummy image + breadcrumb) → overview split (copy + image + overlapping "At a glance" card) → "What we treat / what's included" chip grid + not-medical-advice note → "What's involved" 6 cards → "How a visit works" 4 numbered steps with a dashed connector → Fees & rebates gradient panel (service-specific: HICAPS for physio, care-plan prompt for allied health, Laverty billing for pathology) → practitioners who provide it (or a "call reception" card where the practice lists none) → related services → CTA.

All eight pages are statically generated from `lib/data/services.ts` via `generateStaticParams`.

### `/doctors` ✅ built
`PageHero` banner (3:1, dummy image + breadcrumb) → **Independent Doctors** grid (6, larger cards: photo, name, quals, tags, Book / Call) → **Nursing & administration** (3 + 3, initials avatars — no photos supplied for support staff) → "All our GPs are independent practitioners" explainer → "Want to join us?" recruitment gradient panel → CTA. Doctor photos are the real supplied headshots in `public/images/doctors/`; allied-health headshots there are also wired into `alliedHealth` (used on `/about` and the `/services/[slug]` practitioners section) but no `/doctors/[slug]` profile pages exist yet, so cards link straight to Book/Call rather than a bio page.

### `/doctors/[slug]`
Two-column: sticky profile card (photo, name, quals, languages, availability, Book button) + bio, special interests, services offered, typical appointment types, other doctors rail.

### `/allied-health`
Hero → practitioner cards (5) → **discipline sections** (Physiotherapy, Exercise Physiology, Dietetics, Podiatry, Pathology Collection, Community Pharmacist) as alternating image/text blocks with condition lists (physio: headaches, TMJ, neck/shoulder, sports & spinal injuries, post-surgical rehab, work injuries, post-MVA pain) → EPC / care-plan bulk-billing explainer → HICAPS/private-health panel → CTA.

### `/appointments`
Hero → Booking options 3-up (Online wizard · Call · Walk in) → Appointment policy cards (15-min default, longer on request, urgent priority, family bookings, cancellations, scripts & referrals require a consult, results not by phone) → **After hours** panel (13SICK 13 74 25, home visits, service windows) → **Emergency numbers** table (000, ambulance, poisons, Blacktown, Norwest) → Suggestions & complaints → CTA.

### `/fees`
Hero → Bulk billing explainer → fee table (private examinations $100, vaccines/other services may attract a fee) → No-Medicare/DVA card notice → Work-related & WorkCover → Allied health fees & EPC plans → HICAPS private health → payment methods (Cash, EFTPOS, Visa, Mastercard) → FAQ → "Ask reception" CTA.

### `/patient-info`
Hero → Practice Information Sheet download hero-card → New patient info → Your privacy & records (RACGP) → Test results & recalls → Repeat prescriptions & referrals → Home visits → Interpreter & accessibility → Reminder/recall system → `#links` helpful external links grid (Health Direct, Medicare, immunisation register, 13SICK, Laverty, etc. as labelled placeholder cards) → Patient education resources.

### `/forms`
Download cards: New Patient Application Form · Practice Information Sheet · Privacy Policy · RACGP Patient Privacy. Each: icon, title, description, file type/size chip, hover-lift download button.

### `/contact`
Split hero with map → contact cards (phone, fax, email + the "not for clinical/urgent" disclaimer, address with Directions button) → hours card → enquiry form (name, email, phone, subject, message, consent) with fake success state → "For urgent matters call us / 000" callout → Facebook link → parking & access note.

### `/feedback`
Patient experience survey as a friendly multi-step form: overall visit · admin staff · likelihood to recommend · medical provider · open feedback · optional demographics (name, sex, email, phone, age range, years attending) → animated rating selectors → thank-you state.

### `/privacy`, `/disclaimer`
Clean long-form legal layout: sticky in-page TOC, generous measure, last-updated stamp.

### `/404`
Gradient panel, blob parallax, "Let's get you back on track" + links to Home / Services / Book / Call.

---

## 5. Global components inventory

**Layout** — TopBar · Header (sticky, mega-menu) · MobileMenu · Footer · MobileActionBar · ScrollProgress · BackToTop
**UI** — Button (primary / secondary / ghost / ghost-white / sizes) · Card · ServiceCard · PersonCard · Chip · Eyebrow · SectionHead · Accordion · Tabs · FilterChips · Rating · Modal / Sheet · Input · Select · DatePicker strip · Toast · Badge · DownloadCard
**Motion** — Reveal · Parallax · CountUp · Marquee · GradientPanel (blobs + dot grid) · StepLine
**Sections** — as listed in §2 (all reusable across inner pages)
**Booking** — BookingWizard · StepIndicator · SummaryRail · steps 0–6

---

## 6. Content tone

Warm, plain-English, patient-first. Short sentences. Lead with the benefit ("Bulk billed, so most visits cost you nothing out of pocket"), then the detail. Australian spelling. Never clinical advice. Always give the phone number as the reassurance path.

---

## 7. Build phases

1. ✅ **Foundation** — tokens in `globals.css`, layout shell, TopBar/Header/MobileMenu/Footer, Button/Card/Eyebrow/SectionHead, `Reveal`/`Parallax`/`CountUp`, `lib/data/*`, `lib/images.ts`.
2. ✅ **Home** — sections 1–13 in order. *Review checkpoint with Milan before moving on.*
3. **Booking wizard** — all 7 steps + summary rail + deep links + confirmation.
4. ✅ **Services** — index + 8 detail pages.
5. **People** — `/doctors` ✅; `/doctors/[slug]` and `/allied-health` still open.
6. **Patient-facing info** — `/appointments`, `/fees`, `/patient-info`, `/forms`.
7. **Contact & legal** — `/contact`, `/feedback`, `/privacy`, `/disclaimer`, `/404`.
8. **Polish pass** — responsive sweep at 1440/1024/768/390, reduced-motion check, keyboard/focus pass, contrast check, `npm run build`, Lighthouse.

---

## 7a. Phase 1–2 build notes

- **Navigation targets.** Only `/` exists so far, so every nav/footer/CTA href resolves through
  `lib/nav.ts` to an in-page anchor. When phases 3–7 land, change the values in that one file —
  nothing else references a raw href.
- **Hero ratio.** CLAUDE.md §7's 2/1 and 9/16 ratios are implemented as clamped *minimum heights*
  (`clamp(560px, 50vw, 800px)` and `clamp(640px, 177.78vw, 900px)`) rather than a hard `aspect-ratio`
  box. Identical geometry whenever the content fits; the panel grows instead of clipping the booking
  card on small phones, where copy + card genuinely exceed 9/16.
- **Two-column hero starts at 960px**, not 768 — at 768 the card column collapsed below its own
  content. The tablet band (768–959) uses the stacked mobile layout with content-driven height.
- **Header CTA is desktop-only.** Below 960 the sticky MobileActionBar already carries Call + Book,
  so the header keeps its width for the wordmark.
- **lucide-react no longer ships brand glyphs** — the Facebook mark lives in
  `components/ui/FacebookIcon.tsx`. Instagram was dropped: the practice has no Instagram in §3.
- **Marquee** (CLAUDE.md §4 motion #7) is not used on Home — no section calls for a ticker yet.
  Candidate for `/services` or an accreditation strip later.
- **Doctor tags** are derived only from published qualifications (DCH → “Child health”) and the
  practice's own service list. No special interests or languages invented — see open question 3.

## 7b. Phase 4 (Services) build notes

- **`routes.services` is now a real route** (`/services`), and `serviceHref(slug)` in `lib/nav.ts`
  builds the detail links used by the header mega-menu, footer, home grid and related-services rail.
  Everything else still resolves to home anchors until phases 3 and 5–7 land.
- **`PageHero`** (`components/ui/PageHero.tsx`) is the reusable inner-page banner — 3:1, dummy image,
  breadcrumb, H1, one line of copy, **no eyebrow**. Same clamped-min-height treatment as the home
  hero (`33.33vw` desktop); below 960px a true 3:1 would be ~130px tall, so the mobile band gets its
  own height. Parallax sits on a wrapper `<span>`, not the `<img>` — `ScrollFx` writes an inline
  `transform`, which would otherwise wipe the image's own `scale-110`.
- **Content provenance.** Physiotherapy content (conditions treated, manual therapy / ultrasound /
  electrotherapy, ergonomics, reports to referring doctors, NIB/HCF/MBF HICAPS claiming) comes
  verbatim in substance from the original `/events/physiotherapist/` page. The original site's other
  allied-health pages carry no detail, so those pages describe ordinary scope of practice only —
  no fees, no practitioner claims, and no clinical advice invented. Every fee statement traces back
  to CLAUDE.md §3.
- **Practitioners** are resolved by name against `lib/data/doctors.ts`. Exercise physiology,
  audiology and pathology have no named practitioner in §3, so those pages show a "call reception"
  card instead of an invented person.
- **Not-medical-advice note** sits under every "what we treat" list, pointing at the phone number.

## 8. Open questions for Milan

1. Is a **logo/wordmark** coming, or should the prototype keep the "CM" mark + "Centre Medical & Allied Health" lockup?
2. Real **HotDoc** booking exists today — should `/book` link out to it anywhere, or stay a pure self-contained simulation?
3. Doctor **special interests / languages** aren't on the original site — happy for me to write plausible placeholder text (clearly marked as dummy)?
4. Testimonials don't exist on the original site — include as clearly-placeholder social proof, or leave the section out?

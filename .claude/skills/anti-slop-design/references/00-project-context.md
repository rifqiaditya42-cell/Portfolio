# Project Context: Rifqi Aditya portfolio

> Read first, always. Filled from the redesign brief (December 2026).

## The product

Personal portfolio of Rifqi Aditya, a UI/UX designer with 6+ years of experience, currently at GERMS (digital agency, Singapore), previously at Tada and Paninti Hub. Shows client and personal work, and gets him hired, contracted or booked as a mentor.

## Primary user

Hiring managers, design leads and agency owners judging whether to hire or contract him; secondarily junior designers looking for a mentor. Design-literate, skim first, judge the site itself as a portfolio piece.

## Emotional register: three words

Clear. Confident. Warm.

## What it must NOT look like

- Not a Dribbble-shot template: no gradient blobs, no glass cards, no "Hi, I'm X 👋" hero.
- Not an agency site performing a "we": this is one person.
- Not over-designed: the site must not be more interesting than the work.

## Primary action

Open a project (case study), then contact him (email or WhatsApp).

---

## Design system

**Typefaces**

- Display: Geist 600, tight tracking (-0.05em) at display sizes. Chosen over Inter (his old site's default) for a dense, confident grotesk that pairs natively with Geist Mono; free on Google Fonts.
- Body: Geist 400/500.
- Mono: Geist Mono, for numerals only: project index 01–05 and counts like (05).

**Banned label patterns (the owner flagged these as slop)**

- ALL-CAPS mono labels ("WORKED AT", "RIFQI ADITYA").
- Middle-dot dividers between fragments ("UI/UX DESIGNER · JAKARTA", "[TYPE] · [YEAR]"). Use a comma or a second line.
- Labels inside outlined pills, and pill "eyebrows" above headings. A heading that needs an eyebrow is the wrong heading.
- Labels are sentence case, Geist 15px, #6E6C66, no border.

**Color**

- Ground: warm white #FEFCF6. Surface: #EAE9E5. Ink: #141414. Muted text: #6E6C66 (5.1:1, any size). Muted large text: #8A8780 (3.5:1, 24px+ only). Never #B5B3AD for text on the light ground.
- Accent: #D9214A, carried over from his current site. Means "action / you are here" only: primary CTA, active project marker. Never decorative.
- Banned: purple/indigo gradients, neon glows, more than one accent.

**Motion**

- Wanted: scroll that does not feel flat ("gak garing"). Allowed: one smooth-scroll engine, line-by-line headline reveal, sticky project index, scroll-scrubbed word colour in About, one background colour change. Every effect must have a narrative job.
- Required: prefers-reduced-motion fallback for all of it; no parallax on text; nothing that hijacks scroll position.

## Reference

- shortscut.com for structure and type scale (warm white ground, huge tight display type, mono pill labels, sticky project list). Do not copy its layout or copy 1:1.

## Real assets available

- Logos in `assets/logos/`: GERMS, Tada, Paninti (workplaces); UOB, 2K, SG Enable (Enabling Lives Festival, i'mable) (clients); Binar, Skilvul (mentor certifications).
- One real testimonial: Hafizh Y H (MSc UX Design, UTC), on his current site.

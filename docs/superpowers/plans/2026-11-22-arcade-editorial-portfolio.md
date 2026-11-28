# Arcade-Editorial Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Adapt the portfolio to an arcade-led visual identity with an editorial, photo-ready hero.

**Architecture:** Keep the current React sections, content source, and theme provider. Restyle existing components and CSS tokens; reshape the hero to prioritize a large owner-supplied photo while keeping the initial-based fallback until one is available.

**Tech Stack:** React 19, JavaScript, Tailwind CSS v4, Framer Motion, Lucide React.

**Spec:** `docs/superpowers/specs/2026-11-22-arcade-inspired-portfolio-design.md`

## Global Constraints

- “Arcade menjadi identitas utama.”
- “Sediakan slot foto lokal besar untuk foto milik pengguna.”
- “Jangan membuat atau mengambil foto orang.”
- “Bila foto belum tersedia, tampilkan fallback inisial grafis berlabel, bukan foto tiruan.”
- “Hormati `prefers-reduced-motion`; hindari loop dan animasi reveal massal.”
- “Jaga kontras teks, fokus keyboard, ukuran target sentuh, reflow mobile, serta fungsi tema terang/gelap.”
- Preserve portfolio data, existing interactions, and dependencies.

## Review Focus

- No photo supplied: hero must still look intentional using the existing initials fallback.
- Light and dark themes: surfaces, accent text, and button labels remain legible.
- At 320–390px: hero stacks cleanly and has no horizontal overflow.
- Reduced motion: existing and newly styled motion does not hide or displace content.
- Existing data and contact placeholders remain unchanged and truthful.

---

### Task 1: Define the arcade visual system

**Files:**
- Modify: `src/index.css`
- Modify: `src/components/ui/Button.jsx`
- Modify: `src/components/layout/Navbar.jsx`

- [x] Replace the prior warm editorial tokens with a restrained arcade palette: light neutral canvas, ink outlines, red/yellow accents; define compatible dark-theme values.
- [x] Add a consistent hard-offset outline/shadow treatment for primary controls and restrained hover/pressed feedback; preserve visible keyboard focus and reduced-motion support.
- [x] Restyle the navbar while preserving real destinations, mobile menu behavior, and theme toggle.
- [x] Verify contrast for text and CTA pairs in both themes; run `npm run lint` and `npm run build`.

### Task 2: Recompose hero and restyle content sections

**Files:**
- Modify: `src/components/sections/Hero.jsx`
- Modify: `src/components/sections/*.jsx` where existing content surfaces need the shared visual system.
- Modify: `src/components/ui/SectionHeading.jsx`

- [x] Make the hero editorial and photo-ready, with a large responsive image slot when `profile.photo` is provided and an intentional labeled initial fallback otherwise.
- [x] Apply the arcade visual language to section headings, project/experience/education cards, skill chips, CTA, and contact controls without changing their content or behavior.
- [x] Keep all image content honest, preserve `alt`/dimensions, and keep card/hero layouts responsive.
- [x] Verify desktop, tablet, 390px, and 320px widths; test light/dark and reduced-motion in the browser; confirm main controls still work.
- [x] Run `npm run lint`, `npm run build`, and `git diff --check`.

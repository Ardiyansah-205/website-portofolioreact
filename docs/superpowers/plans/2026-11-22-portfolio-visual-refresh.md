# Portfolio Visual Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refresh the entire portfolio with a more expressive tech visual style and subtle motion.

**Architecture:** Keep the existing sections and theme, retain the hero's entrance and existing modal/FAQ animations, and tune existing Tailwind classes plus CSS interactions for cards, buttons, and the mobile menu. Honor reduced-motion preferences.

**Tech Stack:** React 19, JavaScript, Tailwind CSS v4, Framer Motion, Lucide React.

**Spec:** `docs/superpowers/specs/2026-11-22-portfolio-visual-refresh-design.md`

## Global Constraints

- Preserve all 12 sections, static content, light/dark theme, and responsive layout.
- Do not add dependencies or invent portfolio information.
- Respect `prefers-reduced-motion`.
- Verify with `npm run lint` and `npm run build`.

## Review Focus

- Reduced-motion preference: reveal wrapper must render visible content without entrance motion.
- Dark theme: refreshed tokens and surfaces must remain legible in both themes.
- Narrow viewport: cards, navigation, and typography must not cause horizontal overflow.
- Keyboard navigation: existing focus indicators and interactive affordances must remain visible.
- Content loading: animation must not leave content hidden if an element never enters the viewport.

---

### Task 1: Add restrained, accessible interaction motion

**Files:**
- Modify: `src/components/ui/Button.jsx`
- Modify: `src/components/layout/Navbar.jsx`
- Modify: `src/index.css`

- [ ] Add restrained pressed/hover feedback to buttons and an entrance transition to the mobile menu.
- [ ] Ensure the global reduced-motion rule disables the new animation and hover transforms.
- [ ] Run `npm run lint` and confirm the changes pass.

### Task 2: Refresh visual styling and interaction details

**Files:**
- Modify: `src/index.css`
- Modify: `src/components/sections/*.jsx` where existing surfaces, cards, and controls need the refreshed styling.

- [ ] Tune shared color tokens and global transitions while retaining the warm neutral/terracotta identity and readable contrast in both theme modes.
- [ ] Apply consistent modern surface, border, hover, and focus styling to existing sections without changing their content or structure.
- [ ] Check small-screen layouts and keyboard focus styles; adjust only affected classes.
- [ ] Run `npm run lint` and `npm run build`; both must pass.

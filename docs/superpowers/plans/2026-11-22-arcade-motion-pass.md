# Arcade Motion Pass Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a gently swinging portrait lanyard, continuously moving background accents, and consistent reveal motion without changing the current palette.

**Architecture:** Use the installed Framer Motion and CSS for short reveal and lanyard animations. A fixed decorative background layer uses existing theme variables and loops until a single accessible pause control is activated; `prefers-reduced-motion` disables motion and keeps content visible.

**Tech Stack:** React 19, JavaScript, Tailwind CSS v4, Framer Motion.

**Spec:** `docs/superpowers/specs/2026-11-22-arcade-motion-design.md`

## Global Constraints

- Preserve current colors, page content, profile photo, navigation, and theme toggle.
- Use existing React, Tailwind, and Framer Motion dependencies; no WebGL or new dependency.
- Respect `prefers-reduced-motion`; disable ambient motion and keep all content visible for reduced-motion users.
- Provide a visible, keyboard-operable pause/resume control for continuous background motion.

## Review Focus

- Reduced-motion preference: all content remains visible and animated background is stopped.
- Pause/resume control: background motion stops and resumes, with an accessible name and state.
- Mobile layout and touch: lanyard remains within the viewport and does not require pointer hover to understand content.
- Theme colors: light and dark tokens remain unchanged and background accents use existing theme variables.
- Scroll reveal: content is never left hidden if it does not enter the viewport or animations are disabled.

---

### Task 1: Add reusable scroll reveals

**Files:**
- Create: `src/components/ui/Reveal.jsx`
- Modify: section components under `src/components/sections/` to reveal their headings and main content once when entering view.

**Interfaces:**
- Consumes: children and optional class name.
- Produces: semantic content wrapper with one-time reveal motion, or immediately visible children when reduced motion is enabled.

- [x] **Step 1: Verify the current behavior**

In the browser, confirm sections below the hero have no shared reveal animation.

- [x] **Step 2: Add and use the shared reveal**

Create a reusable `Reveal` wrapper using Framer Motion `whileInView` with `viewport={{ once: true }}`. Apply it to section headings and primary content surfaces while keeping existing semantic section elements.

- [x] **Step 3: Verify motion and reduced motion**

Scroll through the page and verify headings and content reveal once. Emulate reduced motion and confirm all content appears without entrance animation.

### Task 2: Add lanyard hero and ambient background

**Files:**
- Create: `src/components/ui/AmbientMotion.jsx`
- Modify: `src/App.jsx`
- Modify: `src/components/layout/Navbar.jsx`
- Modify: `src/components/sections/Hero.jsx`
- Modify: `src/index.css`

**Interfaces:**
- `AmbientMotion({ paused })` renders a decorative, pointer-transparent background layer.
- Navbar receives `motionPaused` and `onMotionToggle` for the pause/resume control.
- Hero continues to consume the existing `profile.photo` and profile content.

- [x] **Step 1: Verify the missing interactions in the browser**

Confirm there is no ambient motion layer, pause control, or lanyard card.

- [x] **Step 2: Add ambient motion and its control**

Add low-density animated accents using only existing theme variables. Add one keyboard-accessible pause/resume control and stop motion when `prefers-reduced-motion` is active.

- [x] **Step 3: Recompose the hero photo as a lanyard card**

Keep the existing portrait fully visible and accessible. Add a brief entrance swing and pointer-responsive perspective that settles at rest; keep it static when reduced motion is requested.

- [x] **Step 4: Verify behavior**

At 1440px, 768px, 390px, and 320px, check no horizontal overflow, stable theme colors, pause/resume behavior, and no console errors. Emulate reduced motion and confirm the background stops and the hero remains visible.

### Task 3: Run project checks

**Files:**
- Verify: all modified files.

- [x] Run `npm run lint`, `npm run build`, and `git diff --check`. Expected: all pass.

# 21st.dev Text Reveal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Add a subtle word-by-word reveal to the portfolio's shared section headings.

**Architecture:** Create a small JavaScript TextReveal component based on 21st.dev's Cnippet Text Reveal pattern. Replace the shared heading wrapper's current entrance animation with this scroll-triggered reveal, using the already-installed `motion` package.

**Tech Stack:** React 19, JavaScript, Motion (`motion/react`), Tailwind CSS v4, Vite.

**Spec:** `docs/superpowers/specs/2026-11-22-21st-text-reveal-design.md`

## Global Constraints

- Use React 19, Vite, and JavaScript; do not introduce TypeScript.
- Keep Tailwind CSS v4 and npm.
- Do not add a dependency; `motion` is already installed.
- Preserve reduced-motion behavior and the section heading's `h2` semantics.
- Do not change copy, colors, layout, or section order.

## Review Focus

- Reduced motion: headings must stay visible without waiting for animation.
- Screen readers: each heading must be announced once as its full text, not as separate words.
- Narrow screens: animated word spans must wrap naturally without horizontal overflow.
- Scroll timing: each reveal should begin only when its heading enters view and should run once.
- Existing effects: the new title reveal must not stack with the old `Reveal` wrapper.

---

### Task 1: Add the shared heading reveal

**Files:**
- Create: `src/components/ui/TextReveal.jsx`
- Modify: `src/components/ui/SectionHeading.jsx`
- Test: browser assertions against the running Vite page; the project has no test script.

**Interfaces:**
- `TextReveal({ text, className })` renders an accessible `h2`, reveals words once when it enters view, and shows immediately when reduced motion is requested.
- `SectionHeading` passes its existing `title` and heading classes to `TextReveal`; the existing outer `Reveal` is removed to prevent stacked movement.

- [x] **Step 1: Write the failing browser assertion**

Check that every shared section heading is rendered with `data-text-reveal`; expect the assertion to fail before implementation.

- [x] **Step 2: Run the assertion and verify it fails because the reveal is absent**

Run the assertion in the browser at `http://127.0.0.1:5181/`.
Expected: headings exist, but the expected TextReveal marker is absent.

- [x] **Step 3: Implement the minimal JavaScript TextReveal component**

Split the plain heading string into word spans, use `useInView` with `once: true`, apply a restrained fade/blur/up reveal, and respect `useReducedMotion`. Use an accessible full-text name on the `h2` and hide the decorative word spans from assistive technology.

- [x] **Step 4: Replace only the shared SectionHeading wrapper**

Render the existing `h2` through `TextReveal` and remove its old outer `Reveal`; leave all other section and hero animations unchanged.

- [x] **Step 5: Run browser checks**

Verify all shared headings retain their full text and `h2` role, reveal on entering view, remain visible under reduced motion, and do not overflow at 1440px or 390px.

- [x] **Step 6: Run project verification**

Run `npm run lint`, `npm run build`, and `git diff --check`.
Expected: all exit successfully; report any existing build-size warning.

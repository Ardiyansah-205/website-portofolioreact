# Hero Photo Fit Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Show the supplied portrait in the hero without cropping it at desktop or mobile sizes.

**Architecture:** Recompose the existing Hero section into a wide-screen text-and-portrait layout, stacking the text before the portrait on narrow screens. Preserve the current content, theme, photo source, alt text, and motion.

**Tech Stack:** React 19, JavaScript, Tailwind CSS v4, Framer Motion.

**Spec:** `docs/superpowers/specs/2026-11-22-hero-photo-fit-design.md`

## Global Constraints

- Keep the current arcade-editorial visual direction.
- Do not alter or generate the user's supplied photo.
- Maintain responsive behavior, accessibility, and existing hero actions.

## Review Focus

- Portrait photo at desktop ratio: verify all image content is visible.
- Narrow viewport: verify image remains fully visible and no horizontal overflow appears at 390px and 320px.
- Existing hero content and actions: verify they remain present and functional.

---

### Task 1: Recompose the hero around the portrait

**Files:**
- Modify: `src/components/sections/Hero.jsx`

**Interfaces:**
- Consumes: `profile.photo`, existing profile and hero content.
- Produces: responsive hero with the portrait fully visible.

- [x] **Step 1: Verify the current failure in the browser**

At desktop width, confirm the current image frame uses a wide aspect ratio with `object-cover`, cutting off the portrait.

- [x] **Step 2: Recompose the hero**

Use a text-and-portrait split on wide screens; stack text above the image on smaller screens. Size the image frame to the supplied portrait's natural ratio and use non-cropping image fit.

- [x] **Step 3: Verify in the browser**

At 1536px, 768px, 390px, and 320px, confirm the image is fully visible, the hero has no horizontal overflow, and both existing CTA links still navigate to their sections.

- [x] **Step 4: Run project checks**

Run `npm run lint`, `npm run build`, and `git diff --check`. Expected: all pass.

# ReactBits Lanyard Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the CSS portrait card in the hero with ReactBits' interactive 3D lanyard.

**Architecture:** Add the ReactBits JavaScript component and its CSS locally, using Three.js directly. Pass the existing hero image and retain a semantic image fallback if WebGL cannot initialize; do not change the rest of the hero or page motion.

**Tech Stack:** React 19, JavaScript, Three.js, Vite.

**Spec:** `docs/superpowers/specs/2026-11-22-arcade-motion-design.md`

## Global Constraints

- Keep the existing portfolio palette, copy, layout, and image.
- Limit WebGL to the ReactBits lanyard; do not use WebGL elsewhere.
- Keep a visible static portrait fallback when WebGL is unavailable.
- Respect `prefers-reduced-motion` and keep the lanyard within the viewport at mobile widths.
- Do not add dependencies beyond Three.js for this integration.

## Review Focus

- WebGL context creation can fail: fallback portrait stays visible and the hero remains usable.
- Reduced-motion users should not receive the lanyard's intro swing or ambient breeze.
- At narrow viewport widths, the card stays inside the hero without causing horizontal overflow.
- Pointer interaction must not prevent touch scrolling or hide the profile image from assistive technology.
- Component unmount should clean up renderer, observers, and animation frames.

---

### Task 1: Install the ReactBits lanyard

**Files:**
- Create: `src/components/ui/Lanyard.jsx`
- Create: `src/components/ui/Lanyard.css`
- Create: `src/components/ui/Lanyard.LICENSE.md`
- Modify: `package.json` and lockfile
- Modify: `src/components/sections/Hero.jsx`

**Interfaces:**
- Produces `Lanyard({ frontImage, fallbackImage, fallbackAlt, imageFit, className })`, a locally maintained JavaScript adaptation of the ReactBits Lanyard component.
- Uses the source at `https://reactbits.dev/components/lanyard` and its JavaScript variant; the canvas is decorative and a semantic image with meaningful alt text remains available even when the visual fallback is hidden.

- [x] **Step 1: Capture current baseline and the expected integration failure**

Run the existing browser preview and assert that the hero currently has no ReactBits canvas and no `data-lanyard-fallback`; record the current portrait image source and hero dimensions.

- [x] **Step 2: Add Three.js**

Run `npm install three`; verify `three` is present in `package.json` and the lockfile.

- [x] **Step 3: Add the JavaScript ReactBits component**

Port the official JS component into `src/components/ui/Lanyard.jsx` and its canvas sizing styles into `Lanyard.css`. Keep ReactBits interaction and physics, use the component's existing reduced-motion handling, and add a static fallback that is revealed if WebGL renderer initialization fails.

- [x] **Step 4: Replace the hero CSS card**

Render the new component in `Hero.jsx` with the existing hero image URL as both `frontImage` and `fallbackImage`, its existing descriptive alt text, `imageFit="contain"` to avoid cropping, and `breeze={0}` so the short intro swing settles instead of looping indefinitely. Preserve the section's existing composition and remove only the old CSS lanyard markup and styling that is no longer used.

- [x] **Step 5: Verify the component in browser**

At 1440px, 768px, 390px, and 320px assert that the canvas renders, the image alternative remains in the accessibility tree, the hero image is loaded, and there is no horizontal overflow. Under reduced motion assert no intro swing/breeze; verify drag and tap interactions and that scrolling still works on touch-sized viewports.

- [x] **Step 6: Run project checks**

Run `npm run lint`, `npm run build`, and `git diff --check`; expected: all pass, aside from any existing line-ending notices.

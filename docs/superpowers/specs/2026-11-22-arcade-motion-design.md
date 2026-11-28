# Arcade motion pass

## Intent
Add expressive motion inspired by alfari.my.id while preserving the portfolio's existing arcade-editorial identity and colors.

## Visual direction
Reading this as: a personal portfolio for recruiters and collaborators, in an arcade-editorial language, with ENERGY 3 / RHYTHM 2 / MOTION 3.

Scroll reveals guide reading order, the lanyard gives the existing portrait a distinct focal moment, and the moving pixels add atmosphere using the current theme colors.

## Approaches
- CSS perspective and Framer Motion: animate the existing portrait as a hanging ID card, with a short swing and pointer-responsive tilt; keep small background accents moving in a restrained loop with a visible pause control; reveal sections and cards on entry. Chosen because Framer Motion is already installed and this avoids adding a 3D runtime.
- WebGL lanyard scene: closer to a fully 3D reference, but adds runtime weight and complexity without being necessary for the requested effect.

## Goals and scope
- Give the hero a portrait lanyard-card treatment and add restrained, continuously moving background accents using only existing theme colors, with a pause/resume control.
- Add consistent, short entrance/reveal motion to page sections and content cards; retain existing CTA, FAQ, modal, and image-hover behavior.
- Replace the CSS lanyard with the ReactBits Lanyard component, using the existing hero image and preserving an accessible static-image fallback.
- Keep text and page content visible when motion is reduced; make effects responsive and avoid perpetual animation loops.

## Constraints and non-goals
- Do not change theme colors, content, profile photo, navigation, or existing interactions.
- Keep existing React, Tailwind, and Framer Motion for page motion. The ReactBits lanyard is the explicit exception: use Three.js/WebGL for that component only.
- Do not add generated imagery; use the existing hero photo.
- Respect `prefers-reduced-motion`; disable background motion and make all content visible when reduced motion is requested.

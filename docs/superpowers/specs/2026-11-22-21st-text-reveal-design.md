# Section heading Text Reveal

## Intent

Add a restrained 21st.dev Text Reveal animation to make the portfolio's section headings feel more considered while preserving its arcade visual identity.

## Design

Use Cnippet's MIT-licensed word-level `fade-in-blur` reveal on the shared `SectionHeading` title only. Trigger once when the heading enters view, keep the full heading available to assistive technology, and show it immediately for reduced-motion preferences. Keep the hero, cards, and other content animations unchanged.

## Approaches

- **Recommended: targeted heading reveal.** Reuse the installed `motion` package and animate only the eight shared section titles. Adds a clear focal moment without stacking motion on all content.
- **Animate whole sections.** Rejected because the project already reveals section content and this would repeat or stack those animations.
- **GSAP scroll animations.** Rejected because it adds a new dependency and a second scroll-animation system for a small effect.

## Non-goals and constraints

- Do not change copy, colors, layout, or section order.
- Do not add a new npm dependency.
- Preserve React, JavaScript, Tailwind v4, and reduced-motion support.

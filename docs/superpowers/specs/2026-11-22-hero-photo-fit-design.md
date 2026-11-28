# Hero photo fit

## Intent
Show Ardiyansah's supplied portrait without cropping it, while keeping the approved arcade-editorial portfolio style.

## Approaches
- Keep the wide banner and use `object-contain`: preserves the photo but leaves substantial unused space around a portrait.
- Use a split editorial hero: copy on the left and the portrait in a natural-ratio frame on the right; stack the copy before the photo on narrow screens. Chosen because the source image is portrait-oriented and this avoids both cropping and empty banner space.

## Scope and constraints
- Change only the hero composition and image sizing; preserve the existing text, links, theme, photo, alt text, and motion behavior.
- Keep the photo fully visible at desktop, tablet, and mobile widths with no horizontal overflow.
- Do not generate or alter the supplied photo.

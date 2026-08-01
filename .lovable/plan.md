# Hero Tuner: adjust the cream wash and image clarity yourself

Add a small control panel on the homepage — visible only in the preview/editor, never on the published site — so you can drag sliders and watch the hero update live.

## What you'll see

A compact panel pinned to the bottom-right corner of the homepage with sliders for:

- Cream wash from the left (how much cream covers the text column)
- Cream wash from the bottom (how far up the cream rises behind the headline)
- Image brightness
- Image saturation
- Image contrast
- Horizontal crop position (which part of the bowl column is centred)

Mobile and desktop are tuned separately, since they use different values today. The panel has a tab for each, and follows whichever width you're previewing.

Extras:
- A "Reset" button returns everything to the current look.
- A "Copy values" button copies the settings you landed on, so they can be baked in permanently as the new defaults.
- A small collapse toggle so the panel stays out of the way while you judge the design.

Your settings persist in the browser while you experiment, so a refresh doesn't lose them.

## Important

The panel is a tuning aid, not a live site feature — visitors never see it, and the published hero keeps whatever defaults are baked into the code. Once you're happy, send me the copied values and I'll make them the permanent defaults.

## Technical notes

- New `src/components/hero-tuner.tsx`: renders only when `import.meta.env.DEV` is true, so it is dropped from the production bundle.
- Hero overlay values move out of hardcoded Tailwind classes in `src/routes/index.tsx` into a `HERO_DEFAULTS` object plus inline `style` values (gradients built as `linear-gradient` strings, filters as a `filter` string), which is what makes them adjustable at runtime.
- Shared state via a small `useHeroSettings` hook backed by `localStorage`, guarded for SSR (read inside `useEffect` so hydration matches).
- No backend, no new dependencies; sliders use the existing shadcn `Slider` component.

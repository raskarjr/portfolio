# raskar.in — portfolio of Abhijeet Raskar

Next.js App Router + Tailwind v4 + motion/react. Deployed on Vercel;
push to `main` auto-deploys to raskar.in within ~2 minutes. Explore on
branches first (`git checkout -b <topic>`), merge to main only when
Abhijeet says ship.

## Who you're working with

Abhijeet is a Senior Product Designer (function-first, delight in
details). He directs by taste, not spec: he'll share a screenshot or a
reference photo and say what feels wrong. Ship something real, let him
react, iterate. Small correct steps beat big speculative ones.

His style, learned the hard way:
- **Sneaky over obvious.** A row of visible control buttons was
  rejected as "not my style" — the weather switcher became an
  underlined phrase inside a sentence. Hide delight inside the copy.
- **Quirky, non-repetitive microcopy.** Every state gets its own line
  ("A hurricane. You did this to my name."), never a template.
- **Hand-drawn over geometric.** Wind gusts are ink doodles with curl
  loops, not clean streaks.
- **Physical plausibility sells a gag.** Letters lean before dots blow
  away; towers stay rigid while trees sway.

## Working agreements

- **Verify everything in the preview browser before claiming done.**
  Screenshot it, click it, read computed styles. This caught every real
  bug in this project (a forecast query going to lat 0/lon 0, a theme
  that locked visitors into dark mode, a corrupt PNG that 500'd the
  site). Note: the preview tab is background-throttled — JS/WAAPI
  animations freeze; scrub `getAnimations()` or fast-forward
  transitions to verify motion.
- **Run `npm run build` before every commit** (dev server won't catch
  type errors).
- **Commit each iteration** with a message that explains the *why*;
  small commits made every design reversal cheap.
- Never claim a visual works from code reading alone.

## Architecture that isn't obvious from file names

- **Weather system**: `components/weather-provider.tsx` owns two
  separate axes — *weather* (clear/rain/wind/storm/snow; a visitor toy,
  no forecast/geolocation, defaults to clear) and *night/day* (from the
  visitor's clock, 19:00–06:00; sets the theme on every load,
  overriding any stored preference — the toggle is session-only by
  design).
- Weather visuals live in `components/home/sky.tsx` (washes, rain,
  snow, gust doodles) and `components/footer.tsx` (tree sway, towers).
  Ink contrast per sky is retuned via `html[data-weather=…]` overrides
  in `app/globals.css`.
- The hero tagline (`components/home/hero.tsx`) is the public weather
  control: the underlined phrase cycles the skies. `?weather=storm`
  (etc.) forces a state anywhere, including production. A dev-only `wx`
  pill (bottom-right) appears in `next dev`.
- The storm rips the tittles off the i/j via two clipped copies of the
  glyph (`DOT_CLIP` in hero.tsx, tuned visually — canvas font metrics
  lie about CSS line boxes).
- Sky/star/gust positions use a seeded PRNG (`mulberry32`) so SSR and
  client render identically — keep new random arrays deterministic and
  append them after existing ones (consumption order matters).

## Roadmap (as of July 2026)

1. Case studies are placeholder — the real priority. Wati screenshots
   not yet cleared; abstracted/redrawn UI is the fallback plan.
2. Play page: empty; the weather system itself is the planned first
   exhibit.
3. Write page: empty; first post idea — "I gave my portfolio a weather
   system".
4. OG share image + custom 404 ("lost in the fog") still wanted.

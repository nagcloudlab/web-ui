# Day 2: CSS selectors and CSS3

67 slides in 8 parts. Running story: Asha's Cricket Live page from Day 1 becomes a modern dashboard.

1. From 1998 to 2026: comic, before/after, starter page
2. Selectors, deep dive: class vs id, naming, combinators, attributes, LVHA and focus, :nth-child, :not/:is/:where, :has, pseudo-elements, specificity
3. CSS3 effects: radius, box-shadow, gradients, transform, transition, timing functions
4. Flexbox: axes, justify-content, align-items, centring, wrap and gap, flex grow/shrink/basis, align-self and order
5. Grid: vocabulary, fr, spanning, grid-template-areas, auto-fit + minmax, Flexbox vs Grid
6. Variables and media queries: custom properties, dark mode, calc(), breakpoints, mobile first, media features
7. Animations: transition vs keyframes, LIVE badge pulse, shorthand, spinner and slide-in, performance and reduced motion
8. Lab (Cricket Live dashboard), cheat sheet, terminology, summary

- `index.html` loads the engine from `../../deck-engine/engine/`
- `slides.js` the slides, `glossary.js` the terms
- `extras.js` / `extras.css` deck add-ons (same as Day 1, plus Day 2 visuals at the end of extras.css)

QA from the repo root:

```
node deck-engine/tests/qa.cjs decks/day2-css3/index.html
```

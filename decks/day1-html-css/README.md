# Day 1: How the web works, HTML and CSS

64 slides in 7 chapters, for participants with zero prior knowledge.

- `index.html` loads the engine from `../../deck-engine/engine/`
- `slides.js` the slides, `glossary.js` the terms
- `extras.js` / `extras.css` deck add-ons: X.code (HTML/CSS colouring + Copy button), X.preview (live browser preview), X.comic, X.browser
- `img/` sample image and logo used in the demos

QA from the repo root:

```
node deck-engine/tests/qa.cjs decks/day1-html-css/index.html
```

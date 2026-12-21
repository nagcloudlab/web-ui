# Web UI · Day 1 · HTML & CSS from zero

Open `index.html` in Chrome. Works offline (uses `../engine`, `../characters`, `../sketch`, `../vendor`).

- 64 slides in 7 parts: how the web works → plain text → hypertext → first page → tag families → semantic HTML + Lab 1 → CSS + Lab 2 → wrap-up.
- Speaker notes on every slide: press **S** (speaker window) or **N** (notes bar). `?print=notes` prints them.
- Every code block has a **Copy** button. Live browser previews render the real HTML/CSS (the form and radio previews are clickable; press Esc or click outside before using arrow keys again).
- Deck-level additions live in `extras.js` / `extras.css` (HTML and CSS colouring, previews, comic panels, copy buttons). No engine file was changed.
- QA: `node tests/qa.cjs web-ui-day1/index.html --shots` (64 slides × 4 sizes, 0 problems on 21 Dec 2026).

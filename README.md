# web-ui

Training decks for the **Web Development UI** week (Java Full Stack with Automation, Angular).
Built with the offline PwC deck engine: open any deck's `index.html` in a browser, no server or internet needed.

## Layout

```
web-ui/
├── deck-engine/          # the engine (shared by every deck)
│   ├── engine/           # deck.js, templates.js, diagram.js, deck.css ...
│   ├── characters/  sketch/  vendor/  catalogue/  docs/  tools/
│   └── tests/qa.cjs      # layout QA (needs Chrome)
└── decks/                # one folder per day
    ├── day1-html-css/    # Tue: Web, HTML, CSS intro (105 slides) · PDF: `decks/day1-html-css/day1-html-css.pdf`
    └── day2-css3/        # Wed: CSS selectors, CSS3, Flexbox, Grid (67 slides)
```

Decks load the engine with `../../deck-engine/engine/...`, so keep the two folders side by side.

## Present

Open `decks/day1-html-css/index.html` (or `decks/day2-css3/index.html`) in Chrome. Arrow keys move, `N` toggles speaker notes.

## QA

```
node deck-engine/tests/qa.cjs decks/day1-html-css/index.html
```

## Add a new day

Copy `decks/day1-html-css/` to `decks/day2-.../`, keep `extras.js` and `extras.css` (code colouring, Copy buttons, live previews, comics), and replace `slides.js` and `glossary.js`.

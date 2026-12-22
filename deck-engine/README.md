# Deck engine

Offline HTML slide decks for the Cloud & AI Operations pathway. No build step, no network: open `index.html` in a browser.

**See every template:** open `catalogue/index.html` (36 slides, one of each template).

## Start a new deck

```
my-deck/
  index.html     copy catalogue/index.html, fix the ../ paths
  glossary.js    Deck.glossary([...])   one source for the G panel and terminology slides
  slides.js      Deck.config(...), Deck.chapter(...), Deck.slide(T.xxx({...}))
  img/           images and screenshots
```

## Present

| Key | Action |
|---|---|
| → / Space, ← | next / previous click |
| M or C | contents · **O** overview · **/** search · **G** glossary |
| S | speaker window (notes + timer) · **N** notes bar · **T** session clock |
| F | full screen · **R** reset slide · **B** blank · **?** help |
| `?print` | one slide per page (Save as PDF) · `?print=notes` trainer notes |

## Check

```
node tests/qa.cjs my-deck/index.html --shots
```

Every slide and click step at four window sizes: overflow, text under 18 px, notes present, console errors, network requests, print. Screenshots land in `tests/shots/`.

## Files

| Path | What |
|---|---|
| `engine/deck.css` | theme and every component style |
| `engine/deck.js` | navigation, click steps, notes, overlays, print |
| `engine/templates.js` | `T.*` slide templates |
| `engine/diagram.js` | `Dg.*` architecture diagrams (SVG) |
| `engine/chart.js` | `Ch.*` line charts, sparklines, bars |
| `engine/ui.js` | `UI.*` sliders, streaming demo |
| `engine/highlight.js` | `Hl.*` offline code colouring |
| `engine/icons.js` | 61 line icons (`Icons.names`) |
| `tools/excalidraw2svg.py` | turn a downloaded `.excalidrawlib` into SVG images for slides |
| `sketch/` | hand-drawn architecture icons for `T.flow`, see `sketch/README.md` |
| `characters/` | 48 simple line-drawn characters (SVG), see `characters/README.md` |
| `vendor/` | Inter, JetBrains Mono, KaTeX (optional; licences in `vendor/THIRD-PARTY-LICENSES.md`) |

Rules for writing slides: [docs/AUTHORING.md](docs/AUTHORING.md).

# Writing slides

## House style

- **One idea per slide.** Make it concrete: a number, a contrast or a diagram.
- **Little text.** Titles up to about 8 words; bullets up to about 8 words. Too much? Split it into two slides.
- **No paragraphs on slides.** Explanations go in the speaker notes.
- **Bullets appear one per click.** This is the default; pass `reveal: false` only for reference slides such as cheat sheets.
- **Bold only for headings.** Inline emphasis is semibold, and rarely needed.
- **Clean diagrams.** Five or six boxes at most, one direction of flow, labels above arrows, reveal one step per click.
- **White canvas.** No side stripe, no progress bar, no decoration.

## Colour

Content slides have no deck/chapter line above the title; the footer shows where you are. The accent, deep dark ocean `#0C4A6E`, is for icons and numbers; `theme: 'indigo'` in `Deck.config` switches to indigo `#4338CA`. Titles are navy. Other colours appear only where they carry meaning:

| Colour | Meaning | Kind |
|---|---|---|
| navy `#14213D` | request path, text | `req` |
| blue `#2563EB` | data, retrieval | `data` |
| purple `#7C3AED` | AI model, agent, generated output | `ai` |
| amber `#965B0B` | control, policy, approval, warning | `ctl` / `warn` |
| red `#C81E1E` | failure, wrong | `fail` |
| green `#15803D` | healthy, correct, recovered (only) | `ok` |

## Type

- **Inter** for text, **JetBrains Mono** for code. Both are bundled.
- Line height is 1.5.
- Card headings are sentence case with one thin rule below them.
- QA fails any text under 18 px.

## Notes (required)

Every content slide needs `notes.time` plus at least two of these fields:

`say`, `explain`, `ask`, `expect`, `demo`, `mis`, `next`

## Templates

| Purpose | Template |
|---|---|
| Opening | `T.title` (with `facts` and `today` cards), `T.agenda`, `T.opener`, `T.section` |
| One idea | `T.statement`, `T.stats`, `T.quote`, `T.bulletsSlide` |
| Explain | `T.diagram` + `Dg`, `T.process` (vertical steps), `T.concept`, `T.code` (`lang:` for colouring) |
| Evidence | `T.metrics`, `T.chart` + `Ch`, `T.chat`, `T.image`, `T.hotspots`, `T.gallery`, `T.timeline` |
| Compare / decide | `T.versus`, `T.compare`, `T.cards` (hypotheses play out: `struck` / `yes`), `T.matrix`, `T.funnel`, `T.raci` |
| Practice | `T.check`, `T.poll`, `T.checklist`, `T.lab`, `T.interactive`, `T.misconception` |
| Reference | `T.terminology` (from the glossary), `T.cheatsheet`, `T.faq` |
| Close | `T.journey`, `T.summary`, `T.end` |

Characters: any template takes `character: 'thinking'` or `character: { name, pos: 'left', h }` to add a simple line-drawn person in the bottom corner. One per slide at most, only where it adds a feeling; QA fails if it covers text. Names are in `characters/README.md`.

Icons accept an icon name from `Icons.names` or an emoji, for example `icon: 'shield'` or `icon: '🛡️'`.

For a working example of each, copy from `catalogue/slides.js`.

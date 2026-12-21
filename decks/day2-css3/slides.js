/* Web UI · Day 2 · CSS selectors & CSS3.
   Story: yesterday's Cricket Live page "looks like 1998" → pick exactly the right elements (selectors)
   → make them beautiful (CSS3 effects) → lay them out (Flexbox, Grid) → theme them (variables)
   → make them fit every screen (media queries) → bring them to life (animations) → Lab.
   Audience: finished Day 1 (HTML + basic CSS). Detail lives in the speaker notes (press S or N). */
(function () {
  'use strict';
  Deck.config({
    course: 'Java Full Stack · Web UI', session: 'Day 2 · CSS selectors & CSS3', title: 'Web UI · Day 2 · CSS selectors & CSS3',
    unit: 'Part', minutes: 360,
    sessions: [{ id: 'day1', label: 'Day 1 · HTML & CSS', href: '../day1-html-css/index.html' }, { id: 'day2', label: 'Day 2 · CSS selectors & CSS3', href: 'index.html' }], sessionId: 'day2',
  });

  /* ---------- helpers ---------- */
  const st = (n) => (n == null ? '' : ` data-step="${n}"`);
  /** Code on the left (optional HTML + CSS), live preview on the right (click 1), optional tip (click 2). */
  const demo = (o) => {
    const left = (o.showHtml ? X.code({ lang: 'html', src: o.html, title: o.htmlTitle || 'index.html', cls: 'xs' }) : '') +
      X.code({ lang: 'css', src: o.css, title: 'styles.css', cls: o.big ? '' : 'xs', mark: o.mark });
    const right = X.preview({ url: o.url || 'index.html', html: o.html, css: o.css + (o.extra || ''), step: 1, fs: o.fs || 20, h: o.h, interactive: o.interactive, cls: o.h ? '' : 'grow' }) +
      (o.tip ? T.callout('tip', o.tip[0], o.tip[1], 2) : '');
    return X.slide({ title: o.title, notes: o.notes,
      html: `<div class="two-col"${o.cols ? ` style="grid-template-columns:${o.cols}"` : ''}><div class="stackc">${left}</div><div class="stackc" style="height:100%">${right}</div></div>` });
  };
  /** Mini DOM tree; nodes listed as [depth, label, on]. */
  const tree = (sel, nodes, step, note) => `<div class="mt"${st(step)}><div class="mt-sel"><code>${sel}</code></div>${nodes.map(([d, l, on]) => `<div class="mt-n${on ? ' on' : ''}" style="margin-left:${d * 34}px">${l}</div>`).join('')}${note ? `<div class="mt-note">${note}</div>` : ''}</div>`;
  /** A row of numbered boxes highlighting the matches of an nth-child rule. */
  const nth = (sel, f, step) => `<div class="nth"${st(step)}><code>${sel}</code><div class="nth-row">${Array.from({ length: 10 }, (_, i) => `<span class="${f(i + 1) ? 'on' : ''}">${i + 1}</span>`).join('')}</div></div>`;
  const chips = (n, extra = '') => Array.from({ length: n }, (_, i) => `<span class="fx-i"${extra}>${i + 1}</span>`).join('');

  /* ============================================================ 1 · WHERE WE ARE */
  Deck.chapter({ title: 'From 1998 to 2026' });

  Deck.slide(T.title({
    kicker: 'Web UI · Day 2 of 4',
    title: 'CSS selectors<br>&amp; CSS3',
    sub: 'Yesterday you built a page. Today you make it look like a real app, on every screen.',
    facts: [['8', 'selector families'], ['2', 'layout systems'], ['1', 'dashboard you build']],
    today: [
      { icon: 'target', h: 'Selectors', d: 'pick exactly the elements you want' },
      { icon: 'spark', h: 'CSS3 effects', d: 'shadows, gradients, transforms, transitions' },
      { icon: 'layout', h: 'Flexbox and Grid', d: 'real layouts in a few lines' },
      { icon: 'phone', h: 'Variables, media queries, animation', d: 'themes, every screen, motion' },
    ],
    notes: { time: '2 min', say: 'Welcome back. Yesterday: structure and first styles. Today: the CSS that makes pages look professional.', explain: 'Everything today is CSS. Tomorrow JavaScript starts.', next: 'The plan.' },
  }));

  Deck.slide(T.agenda({
    title: 'Today’s plan',
    items: [
      { h: 'Selectors, deep dive', d: 'combinators, attributes, pseudo-classes, :has, specificity', now: true },
      { h: 'CSS3 effects', d: 'radius, shadow, gradient, transform, transition' },
      { h: 'Flexbox', d: 'one-direction layout: navbars, card rows, centring' },
      { h: 'Grid', d: 'two-direction layout: pages and galleries' },
      { h: 'Variables + media queries', d: 'themes and every screen size' },
      { h: 'Animations + Lab', d: 'keyframes; build the Cricket Live dashboard' },
    ],
    character: { name: 'whiteboard', h: 300 },
    notes: { time: '2 min', say: 'Six blocks, each with a live demo you type along with.', explain: 'Suggested timing: selectors 80 min, effects 40 min, Flexbox 60 min, Grid 50 min, variables + media queries 50 min, animations 30 min, lab 50 min.', next: 'Asha has a problem.' },
  }));

  Deck.slide(X.comic({
    title: 'Asha shows her page to the product owner',
    panels: [
      { cap: '1 · Proud', char: 'presenting', who: 'Asha', say: 'Here it is: Cricket Live, all in HTML!' },
      { cap: '2 · Hmm', char: 'chin', who: 'Product owner', say: 'It works… but it looks like 1998.', flip: true },
      { cap: '3 · The ask', char: 'making-a-point', who: 'Product owner', say: 'Cards, a top bar, a live badge, and it must work on phones.', flip: true, prop: 'by Friday' },
      { cap: '4 · The plan', char: 'superhero', who: 'Asha', say: 'Selectors, Flexbox, Grid, media queries. On it!' },
    ],
    notes: { time: '2 min', say: 'One panel per click. This is today’s story: we turn yesterday’s plain page into a modern dashboard.', explain: 'Every part of today maps to one request: cards (effects), top bar (Flexbox), score grid (Grid), phones (media queries), live badge (animation).', next: 'Where we are going.' },
  }));

  Deck.slide(X.slide({
    title: 'Where we are going today',
    html: `<div class="two-col" style="grid-template-columns:1fr 1fr;gap:36px">
      <div class="stackc"><div class="kicker-l">Before: Day 1</div>
        ${X.preview({ url: 'cricket.html', h: 470, fs: 18, html: '<h1>Cricket Live</h1><a href="#">Scores</a> <a href="#">News</a> <a href="#">Teams</a><h2>India 287/4</h2><p>India vs Australia · Day 2</p><h3>Kohli 112*</h3><h3>Gill 64</h3><h3>Bumrah 2/41</h3><p>© 2026 Cricket Live</p>' })}</div>
      <div class="stackc" data-step="1"><div class="kicker-l ok-k">After: today</div>
        ${X.preview({ url: 'cricket.html', h: 470, fs: 18,
          html: '<header><b>🏏 Cricket Live</b><nav><a>Scores</a><a>News</a><a>Teams</a></nav></header><main><section class="hero"><span class="live">● LIVE</span><h1>India 287/4</h1><p>India vs Australia · Day 2</p></section><div class="grid"><div class="card"><b>Kohli</b><span>112*</span></div><div class="card"><b>Gill</b><span>64</span></div><div class="card"><b>Bumrah</b><span>2/41</span></div></div></main>',
          css: 'body{margin:0!important;font-family:system-ui,sans-serif;background:#F3F4F6;color:#14213D}header{display:flex;justify-content:space-between;align-items:center;background:#14213D;color:#fff;padding:12px 20px}nav{display:flex;gap:16px}nav a{color:#CBD5E1}main{padding:18px}.hero{background:linear-gradient(135deg,#2563EB,#7C3AED);color:#fff;border-radius:16px;padding:18px 22px;box-shadow:0 8px 20px rgba(37,99,235,.35)}.hero h1{margin:6px 0 2px;font-size:2rem}.hero p{margin:0;opacity:.85}.live{background:#DC2626;padding:2px 10px;border-radius:999px;font-size:.8rem;animation:p 1.2s infinite}@keyframes p{50%{opacity:.4}}.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}.card{background:#fff;border-radius:12px;padding:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);display:flex;flex-direction:column}.card span{font-size:1.5rem;font-weight:700;color:#15803D}' })}</div>
    </div>`,
    notes: { time: '2 min', say: 'Left is where yesterday ended. Click: this is where today ends. Same HTML idea, all the difference is CSS.', explain: 'Point out each technique: Flexbox top bar, gradient + shadow hero, pulsing live badge (animation), Grid of cards.', next: 'First we need precise selectors.' },
  }));

  const starter = '<header class="topbar">\n  <a class="logo" href="#">🏏 Cricket Live</a>\n  <nav>\n    <a href="#" class="active">Scores</a>\n    <a href="#">News</a>\n    <a href="#">Teams</a>\n  </nav>\n</header>\n<main>\n  <section class="hero">\n    <span class="live">LIVE</span>\n    <h1>India 287/4</h1>\n    <p>India vs Australia · Day 2</p>\n  </section>\n  <section class="cards">\n    <article class="card"><h3>Kohli</h3><p>112*</p></article>\n    <article class="card"><h3>Gill</h3><p>64</p></article>\n    <article class="card"><h3>Bumrah</h3><p>2/41</p></article>\n  </section>\n</main>\n<footer>© 2026 Cricket Live</footer>';
  Deck.slide(X.slide({
    title: 'Set up: today’s starter page',
    html: `<div class="two-col" style="grid-template-columns:1fr 1.15fr;align-items:center">
      <div class="stackc">${T.bullets([
        { t: 'New folder <code>web-ui-day2</code>, open it in VS Code', em: '📁' },
        { t: 'Create <code>cricket.html</code>: <b>!</b> + Tab, then paste the body', em: '📄' },
        { t: 'Create <code>styles.css</code> and link it in the head', em: '🎨' },
        { t: 'Click <b>Go Live</b> and keep the browser next to VS Code', em: '▶️' },
      ])}</div>
      ${X.code({ lang: 'html', src: starter, title: 'cricket.html (inside body)', cls: 'xs' })}
    </div>`,
    notes: { time: '5 min', say: 'Everyone builds this page now. Every demo today styles this same HTML.', demo: 'Type ! + Tab, paste the body, add <link rel="stylesheet" href="styles.css"> in the head, Go Live.', explain: 'The HTML uses classes on purpose (topbar, hero, card, live) so that we have hooks for CSS. Good HTML gives CSS something to grab.', next: 'How does CSS find these elements?' },
  }));

  /* ============================================================ 2 · SELECTORS */
  Deck.chapter({ title: 'Selectors, deep dive' });

  Deck.slide(T.opener({ question: 'How do you style the 3rd card, and only the 3rd card?',
    notes: { time: '1 min', say: 'Take guesses. Most people say “give it an id”. That works, but there are much better ways.', expect: 'Add a class or id. Today: :nth-child(3), no HTML change needed.', next: 'Quick recap of yesterday’s five.' } }));

  Deck.slide(X.slide({
    title: 'Yesterday’s five selectors, in one picture',
    html: `<div class="sel5">
      <div class="s5"><code>p</code><b>element</b><span>every &lt;p&gt;</span></div>
      <div class="s5" data-step="1"><code>.card</code><b>class</b><span>every class="card"</span></div>
      <div class="s5" data-step="2"><code>#main</code><b>id</b><span>the one id="main"</span></div>
      <div class="s5" data-step="3"><code>h1, h2</code><b>group</b><span>both lists</span></div>
      <div class="s5" data-step="4"><code>nav a</code><b>descendant</b><span>a inside nav</span></div>
    </div>
    <p class="anat-cap" data-step="5">Today: <b>relationships</b>, <b>attributes</b>, <b>states</b>, <b>positions</b>, <b>parts</b>, and who wins.</p>`,
    notes: { time: '2 min', say: 'One per click; ask the room what each picks before clicking.', explain: 'These five cover maybe 80% of real CSS. The rest of this part fills in the other 20% that makes CSS precise.', next: 'Class or id: which should you use?' },
  }));

  Deck.slide(T.versus({
    title: 'Class or id? Use classes for styling',
    left: { title: 'class=""', sub: 'reusable label', icon: 'layers', kind: 'data', items: ['Many elements can share one', 'One element can have many: class="card big"', 'Low specificity: easy to override', 'Use for almost all styling'] },
    right: { title: 'id=""', sub: 'unique name', icon: 'target', kind: 'navy', items: ['Only one per page', 'Very high specificity: hard to override', 'Great for links (#contact) and labels', 'Avoid for styling'] },
    statement: 'Style with classes. Keep ids for links, labels and JavaScript.',
    statementIcon: 'check',
    notes: { time: '3 min', say: 'Left column, right column, then the rule.', explain: 'An id beats 100 classes in specificity, so styling with ids makes later changes painful. Angular projects style almost entirely with classes.', mis: 'Using the same id twice. The page still renders, but JavaScript and label links break.' },
  }));

  Deck.slide(T.compare({
    title: 'Naming classes: say what it is, not how it looks',
    cols: ['Name', 'Verdict', 'Why'],
    rows: [
      ['<code>.red-text</code>', '✗ avoid', 'breaks when the design turns it blue'],
      ['<code>.big-box2</code>', '✗ avoid', 'nobody knows what it is in a month'],
      ['<code>.error</code>', '✓ good', 'says what it means'],
      ['<code>.card</code>, <code>.card-title</code>', '✓ good', 'a component and its parts'],
      ['<code>.card--featured</code>', '✓ good', 'a variation (BEM style: block__element--modifier)'],
    ],
    reveal: true,
    notes: { time: '2 min', say: 'One row per click.', explain: 'BEM (Block, Element, Modifier) is a popular naming convention: .card, .card__title, .card--featured. Use lowercase and hyphens; classes are case-sensitive.', ask: 'What would you call the red LIVE label?', expect: '.live or .badge-live, not .red.' },
  }));

  Deck.slide(X.slide({
    title: 'Combinators: four ways to say “related to”',
    html: `<div class="mts">
      ${tree('article p', [[0, 'article'], [1, 'h2'], [1, 'p', 1], [1, 'p', 1], [1, 'div'], [2, 'p', 1]], 1, 'every p inside, at any depth')}
      ${tree('article &gt; p', [[0, 'article'], [1, 'h2'], [1, 'p', 1], [1, 'p', 1], [1, 'div'], [2, 'p']], 2, 'direct children only')}
      ${tree('h2 + p', [[0, 'article'], [1, 'h2'], [1, 'p', 1], [1, 'p'], [1, 'div'], [2, 'p']], 3, 'the very next sibling')}
      ${tree('h2 ~ p', [[0, 'article'], [1, 'h2'], [1, 'p', 1], [1, 'p', 1], [1, 'div'], [2, 'p']], 4, 'all later siblings')}
    </div>`,
    notes: { time: '4 min', say: 'Same tree four times. One selector per click: count the blue boxes.', explain: 'Space = descendant (any depth). > = child (one level). + = adjacent sibling (the one right after). ~ = general sibling (all after, same parent). Siblings only look forward, never backward.', ask: 'Which selector picks the p inside the div?', expect: 'Only "article p" (the descendant combinator).' },
  }));

  Deck.slide(demo({
    title: 'Combinators on the Cricket Live page',
    showHtml: true,
    html: '<header class="topbar">\n  <nav><a>Scores</a> <a>News</a></nav>\n</header>\n<section class="cards">\n  <article class="card">\n    <h3>Kohli</h3><p>112*</p>\n  </article>\n  <article class="card">\n    <h3>Gill</h3><p>64</p>\n  </article>\n</section>',
    css: '.topbar nav a { color: #2563EB; }\n.cards > .card { border: 2px solid #CBD5E1; }\n.card h3 + p { font-size: 28px; color: #15803D; }\n.card ~ .card { background: #EFF6FF; }',
    extra: ' .card{padding:4px 12px;margin:6px 0;border-radius:8px} h3,p{margin:4px 0}',
    tip: ['Read selectors right to left', '<code>.card h3 + p</code> = “a p that comes right after an h3, inside a .card”.'],
    notes: { time: '3 min', say: 'Read each rule out loud right to left, predict, then click.', explain: 'Browsers also match right to left: they find every p first, then check its neighbours. That is why very long selectors are slow and fragile; keep them to 2 or 3 parts.', demo: 'In your cricket.html add these four rules one at a time and watch Live Server update.' },
  }));

  Deck.slide(T.compare({
    title: 'Attribute selectors: all six operators',
    cols: ['Selector', 'Matches when the attribute…', 'Real use'],
    rows: [
      ['<code>[disabled]</code>', 'exists at all', 'grey out disabled buttons'],
      ['<code>[type="email"]</code>', 'equals exactly', 'style email inputs'],
      ['<code>[href^="https"]</code>', 'starts with', 'mark external links'],
      ['<code>[href$=".pdf"]</code>', 'ends with', 'add a PDF icon'],
      ['<code>[class*="btn"]</code>', 'contains anywhere', 'every btn-something class'],
      ['<code>[lang|="en"]</code>', 'is en or starts with en-', 'en, en-IN, en-GB'],
    ],
    reveal: true,
    notes: { time: '3 min', say: 'One row per click. The symbols borrow from regular expressions: ^ start, $ end, * anywhere.', explain: 'Add i before the closing bracket for case-insensitive matching: [href$=".pdf" i]. Attribute selectors have the same specificity as a class.', demo: 'a[href$=".pdf"]::after { content: " 📄"; }' },
  }));

  Deck.slide(demo({
    title: 'Attribute selectors in action',
    showHtml: true,
    html: '<a href="https://icc-cricket.com">ICC site</a>\n<a href="/rules.pdf">Rules (PDF)</a>\n<a href="/teams.html">Teams</a>\n<input type="text" placeholder="Name">\n<input type="email" placeholder="Email">\n<button disabled>Subscribe</button>',
    css: 'a[href^="https"] { color: #15803D; }\na[href$=".pdf"]::after { content: " 📄"; }\ninput[type="email"] { border: 2px solid #2563EB; }\nbutton[disabled] { opacity: .4; cursor: not-allowed; }',
    extra: ' a,input,button{display:block;margin:6px 0;font:inherit} input{padding:4px 8px}',
    tip: ['No extra classes needed', 'The HTML already says what each thing is. Attribute selectors read it.'],
    notes: { time: '3 min', say: 'Predict each line, then click.', explain: 'This is why good HTML matters: type, href and disabled are already there, so CSS can target them without adding classes.', ask: 'How would you style every input that is required?', expect: 'input[required] { … }' },
  }));

  Deck.slide(demo({
    title: 'Link and form states: LVHA and focus',
    showHtml: true,
    html: '<a href="#a">Unvisited link</a>\n<a href="#">Hover or click me</a>\n<input placeholder="Click, or press Tab">\n<button>Tab to me</button>',
    css: 'a:link    { color: #2563EB; }\na:visited { color: #7C3AED; }\na:hover   { color: #DC2626; }\na:active  { color: #F59E0B; }\ninput:focus { outline: 3px solid #F59E0B; }\nbutton:focus-visible { outline: 3px dashed #15803D; }',
    extra: ' a,input,button{display:block;margin:8px 0;font:inherit} input,button{padding:6px 10px}',
    interactive: true,
    tip: ['Order matters: L-V-H-A', '“<b>L</b>o<b>V</b>e <b>HA</b>te”: link, visited, hover, active. In another order, later rules hide earlier ones.'],
    notes: { time: '3 min', say: 'Click for the live preview and let someone hover, click and Tab through it.', explain: ':focus = selected by mouse or keyboard. :focus-visible = only when the keyboard is used, so mouse users do not see a ring but keyboard users do. Never remove outlines without a replacement: keyboard users get lost.', mis: 'outline: none on everything to “clean up” the design. That breaks the page for keyboard users.' },
  }));

  Deck.slide(X.slide({
    title: 'Position pseudo-classes: :nth-child and friends',
    html: `<div class="nths">
      ${nth(':first-child', (n) => n === 1, null)}
      ${nth(':nth-child(3)', (n) => n === 3, 1)}
      ${nth(':nth-child(odd)', (n) => n % 2 === 1, 2)}
      ${nth(':nth-child(even)', (n) => n % 2 === 0, 3)}
      ${nth(':nth-child(3n)', (n) => n % 3 === 0, 4)}
      ${nth(':nth-child(-n+3)', (n) => n <= 3, 5)}
      ${nth(':last-child', (n) => n === 10, 6)}
    </div>`,
    notes: { time: '4 min', say: 'One rule per click. Ask the room to predict the blue boxes first.', explain: 'The formula is an+b where n counts 0, 1, 2…: 3n gives 3, 6, 9; 2n+1 = odd; -n+3 gives 3, 2, 1 (the first three). :nth-last-child counts from the end. :nth-of-type counts only siblings of the same tag.', ask: 'How would you pick everything except the first three?', expect: ':nth-child(n+4)' },
  }));

  Deck.slide(demo({
    title: 'Zebra tables and the 3rd card, with zero classes',
    showHtml: true,
    html: '<table>\n  <tr><th>Player</th><th>Runs</th></tr>\n  <tr><td>Kohli</td><td>112</td></tr>\n  <tr><td>Gill</td><td>64</td></tr>\n  <tr><td>Rahul</td><td>41</td></tr>\n  <tr><td>Pant</td><td>38</td></tr>\n</table>',
    css: 'tr:nth-child(even) { background: #EFF6FF; }\ntr:first-child { background: #14213D; color: white; }\ntr:last-child td { border-bottom: 3px solid #2563EB; }\ntd:nth-child(2) { text-align: right; font-weight: 700; }',
    extra: ' table{border-collapse:collapse;width:90%} td,th{padding:6px 14px;text-align:left}',
    tip: ['Answer to the opener', '<code>.card:nth-child(3)</code> styles the 3rd card. No id, no extra class.'],
    notes: { time: '3 min', say: 'Click for the table, click for the opener answer.', explain: 'If rows are added or removed, the stripes fix themselves: that is the big win over classes like class="row-even".', demo: 'Add a row in the HTML: the stripes stay correct.' },
  }));

  Deck.slide(demo({
    title: ':not(), :is() and :where(): shorter, smarter lists',
    showHtml: true,
    html: '<nav>\n  <a class="active">Scores</a>\n  <a>News</a>\n  <a>Teams</a>\n</nav>\n<h2>Match</h2>\n<h3>Batting</h3>\n<p>Kohli 112*</p>',
    css: 'nav a:not(.active) { opacity: .5; }\n\n/* same as: h2 b, h3 b... */\n:is(h2, h3) { color: #2563EB; }\n\n/* zero specificity: easy to override */\n:where(p) { margin: 4px 0; }',
    extra: ' nav a{margin-right:12px}',
    tip: [':is vs :where', 'They match the same things. <code>:where()</code> always has specificity 0, so it is perfect for defaults.'],
    notes: { time: '3 min', say: 'Click for the preview: only the active link is fully visible.', explain: ':not(x) = everything except x. :is(a, b) shortens long groups: header :is(h1, h2, h3). :where() is the same but adds no specificity, used in resets and libraries.', ask: 'How would you select every input except checkboxes?', expect: 'input:not([type="checkbox"])' },
  }));

  Deck.slide(demo({
    title: ':has(): the parent selector CSS waited 20 years for',
    showHtml: true,
    html: '<article class="card">\n  <h3>Kohli</h3>\n  <p>112*</p>\n</article>\n<article class="card">\n  <h3>Gill</h3>\n  <span class="live">LIVE</span>\n</article>',
    css: '/* a card that HAS a live badge */\n.card:has(.live) {\n  border: 3px solid #DC2626;\n  background: #FEF2F2;\n}\n.live { color: #DC2626; font-weight: 700; }',
    extra: ' .card{border:2px solid #CBD5E1;border-radius:10px;padding:6px 14px;margin:8px 0} h3,p{margin:4px 0}',
    tip: ['Read it as “has”', '<code>.card:has(.live)</code> = a card that <b>contains</b> a .live. Supported in all modern browsers since 2023.'],
    notes: { time: '3 min', say: 'Before :has, CSS could only look down the tree, never up. Click for the result.', explain: 'Other uses: form:has(:invalid) to colour a form with errors; label:has(input:checked) to highlight a chosen option; body:has(dialog[open]) to stop scrolling.', demo: 'In cricket.html move the LIVE span into another card: the red border follows it.' },
  }));

  Deck.slide(demo({
    title: 'Pseudo-elements: decorate without touching HTML',
    showHtml: true,
    html: '<p class="intro">Cricket is played\n  by two teams of eleven.</p>\n<ul>\n  <li>Test</li>\n  <li>ODI</li>\n  <li>T20</li>\n</ul>\n<input placeholder="Search players">',
    css: '.intro::first-letter {\n  font-size: 2.6em; float: left;\n  color: #2563EB; margin-right: 6px;\n}\n.intro::first-line { font-weight: 700; }\nli::marker { content: "🏏 "; }\ninput::placeholder {\n  color: #A16207; font-style: italic;\n}\n::selection { background: #FDE68A; }',
    extra: ' input{font:inherit;padding:6px 10px}',
    tip: ['Two colons', '::before ::after ::first-letter ::first-line ::marker ::placeholder ::selection'],
    notes: { time: '3 min', say: 'Click for the result. Select some text in the preview: the highlight colour changed too.', explain: 'A pseudo-element styles a part of an element (the first letter, the list bullet, the placeholder text). ::before and ::after create a fake child at the start or end, and need content.', mis: 'Putting real information in ::before content. Screen readers may skip it and users cannot copy it.' },
  }));

  Deck.slide(demo({
    title: '::before and ::after: badges, icons and quotes',
    showHtml: true,
    html: '<span class="live">LIVE</span>\n<blockquote>Cricket is a gentleman’s game.</blockquote>\n<a class="ext" href="#">ICC rules</a>',
    css: '.live::before {\n  content: "●";\n  color: #DC2626;\n  margin-right: 6px;\n}\nblockquote::before { content: "“"; font-size: 3em; color: #2563EB; }\n.ext::after { content: " ↗"; }',
    extra: ' .live{font-weight:700} blockquote{margin:12px 0;font-style:italic} a{display:block}',
    tip: ['content is required', 'Without <code>content: "";</code> a ::before or ::after does not appear at all, not even an empty box.'],
    notes: { time: '3 min', say: 'Click for the result.', explain: 'content: "" (empty) plus width, height and background is how CSS draws shapes like dots, lines and arrows. The red dot on our LIVE badge comes from here.', demo: 'Add .live::before to cricket.html now: we will animate the dot later today.' },
  }));

  Deck.slide(X.slide({
    title: 'Specificity: count IDs, classes, elements',
    html: `<div class="spec">
      <div class="sp-h"><span></span><b class="i">IDs</b><b class="c">Classes</b><b class="e">Elements</b></div>
      ${[['p', 0, 0, 1], ['.card', 0, 1, 0], ['.card h3', 0, 1, 1], ['nav a:hover', 0, 1, 2], ['#scores .card', 1, 1, 0], ['style="…"', '∞', '–', '–']].map(([s, i, c, e], k) => `<div class="sp-r"${st(k ? k : null)}><code>${s}</code><b class="i">${i}</b><b class="c">${c}</b><b class="e">${e}</b></div>`).join('')}
    </div>
    <p class="anat-cap" style="margin-top:22px" data-step="6">Compare left to right like a score: <b>1-0-0 beats 0-9-9</b>. A tie? The rule written <b>later</b> wins.</p>`,
    notes: { time: '4 min', say: 'One row per click. Count out loud with the room.', explain: 'Classes column includes attribute selectors and pseudo-classes (:hover). Elements column includes pseudo-elements (::before). :where() adds 0; :is() and :not() take the score of their strongest argument. Inline style beats all stylesheet rules; !important beats inline.', ask: 'Which wins: ".nav .link" or "nav a.link"?', expect: '.nav .link = 0-2-0; nav a.link = 0-1-2. 0-2-0 wins.' },
  }));

  Deck.slide(T.check({
    question: '<code>.cards .card p { color: green; }</code><br><code>#kohli p { color: blue; }</code><br>Both match the same p. What colour is it?',
    options: ['Green: it is more specific (more parts)', 'Blue: an id beats any number of classes', 'Green: it is written first', 'Black: they cancel out'],
    correct: 1, answer: 'Blue. #kohli p = 1-0-1; .cards .card p = 0-2-1. The ID column is compared first.', trap: 'counting the number of words in the selector. It is the kind of part that counts, not how many.',
    character: { name: 'thinking', h: 280 },
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'This is exactly why we style with classes: one id in a selector beats every class-based rule.' },
  }));

  Deck.slide(T.check({
    question: 'Which selector picks the <b>first paragraph right after each h2</b>?',
    options: ['<code>h2 p</code>', '<code>h2 &gt; p</code>', '<code>h2 + p</code>', '<code>h2 ~ p</code>'],
    correct: 2, answer: '<code>h2 + p</code>: the adjacent sibling, the very next element.', trap: '<code>h2 &gt; p</code> looks for a p inside the h2, which is not where paragraphs live.',
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'h2 ~ p would pick every following paragraph, not just the first.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Selector cheat sheet',
    cols: 3,
    groups: [
      { h: 'Basics and relationships', rows: [['*', 'everything'], ['p  .c  #id', 'element, class, id'], ['a, b', 'group'], ['a b', 'b inside a'], ['a > b', 'b directly inside a'], ['a + b', 'b right after a'], ['a ~ b', 'every b after a']] },
      { h: 'Attributes and states', rows: [['[attr]', 'has attribute'], ['[a="v"] [a^="v"] [a$="v"]', 'equals, starts, ends'], [':hover :active', 'mouse states'], [':focus :focus-visible', 'keyboard states'], [':checked :disabled :invalid', 'form states']] },
      { h: 'Position, logic, parts', rows: [[':first-child :last-child', 'ends'], [':nth-child(2n+1)', 'by formula'], [':not(x) :is(a,b)', 'except, any of'], [':has(x)', 'contains x'], ['::before ::after', 'generated content'], ['::first-letter ::marker', 'parts']] },
    ],
    notes: { time: '2 min', say: 'Reference slide: take a photo.', explain: 'MDN has a page for every selector, with browser support tables.', next: 'Now we have the right elements. Let us make them beautiful.' },
  }));

  /* ============================================================ 3 · CSS3 EFFECTS */
  Deck.chapter({ title: 'CSS3 effects' });

  Deck.slide(T.opener({ question: 'What makes a page look “modern” rather than “1998”?',
    notes: { time: '1 min', say: 'Show any app on your phone. What do you see?', expect: 'Rounded corners, soft shadows, colour blends, smooth hover effects. All CSS3, no images.', next: 'Six effects, live.' } }));

  Deck.slide(X.slide({
    title: 'Six CSS3 effects that do most of the work',
    html: `<div class="fxg">
      <div class="fxc"><div class="fx-demo" style="border-radius:24px"></div><code>border-radius: 24px</code><span>rounded corners</span></div>
      <div class="fxc"${st(1)}><div class="fx-demo" style="box-shadow:0 12px 24px rgba(20,33,61,.3)"></div><code>box-shadow</code><span>depth and lift</span></div>
      <div class="fxc"${st(2)}><div class="fx-demo" style="background:linear-gradient(135deg,#2563EB,#7C3AED)"></div><code>linear-gradient()</code><span>colour blends</span></div>
      <div class="fxc"${st(3)}><div class="fx-demo" style="transform:rotate(-8deg) scale(.9)"></div><code>transform</code><span>rotate, scale, move</span></div>
      <div class="fxc"${st(4)}><div class="fx-demo" style="opacity:.45"></div><code>opacity: .45</code><span>see-through</span></div>
      <div class="fxc"${st(5)}><div class="fx-demo txt" style="text-shadow:3px 3px 0 #F59E0B">Aa</div><code>text-shadow</code><span>glowing or bold text</span></div>
    </div>`,
    notes: { time: '3 min', say: 'One effect per click. Each one is a single line of CSS.', explain: 'Before CSS3 (around 2010) every rounded corner and shadow was an image cut out in Photoshop. Now they are one line, scale perfectly and load instantly.', next: 'Each one in detail, starting with shadows.' },
  }));

  Deck.slide(X.slide({
    title: 'Anatomy of box-shadow',
    html: `<div class="anat" style="margin-top:40px">
      <div class="seg tag"><div class="cd">box-shadow:</div><div class="lb">property</div></div>
      <div class="seg at" data-step="1"><div class="cd"> 0</div><div class="lb">x offset<br>(right)</div></div>
      <div class="seg at" data-step="2"><div class="cd"> 8px</div><div class="lb">y offset<br>(down)</div></div>
      <div class="seg val" data-step="3"><div class="cd"> 20px</div><div class="lb">blur</div></div>
      <div class="seg txt" data-step="4"><div class="cd"> rgba(0,0,0,.15)</div><div class="lb">colour<br>(soft black)</div></div>
    </div>
    <div class="shrow" data-step="5"><div style="box-shadow:0 2px 4px rgba(0,0,0,.15)">subtle</div><div style="box-shadow:0 8px 20px rgba(0,0,0,.15)">card</div><div style="box-shadow:0 20px 40px rgba(0,0,0,.25)">floating</div><div style="box-shadow:inset 0 2px 6px rgba(0,0,0,.25)">inset</div></div>`,
    notes: { time: '3 min', say: 'Build the value one part per click, then click for four real examples.', explain: 'Optional fourth length = spread (grow the shadow). inset puts it inside the box. You can stack shadows with commas. Soft, low-opacity shadows look modern; hard black ones look dated.', demo: 'In DevTools, click the little shadow icon next to box-shadow for a visual editor.' },
  }));

  Deck.slide(demo({
    title: 'Gradients: linear, radial and the gradient hero',
    showHtml: true,
    html: '<section class="hero">\n  <h1>India 287/4</h1>\n</section>\n<div class="ring"></div>',
    css: '.hero {\n  background: linear-gradient(135deg, #2563EB, #7C3AED);\n  color: white;\n  padding: 20px;\n  border-radius: 16px;\n}\n.ring {\n  background: radial-gradient(circle, #FDE68A, #F59E0B);\n  width: 90px; height: 90px;\n  border-radius: 50%;\n}',
    extra: ' .hero h1{margin:0} .ring{margin-top:14px}',
    tip: ['Read it like this', '<code>135deg</code> = the direction (top-left to bottom-right), then the colours in order. Add more: <code>#F00, #0F0 50%, #00F</code>.'],
    notes: { time: '3 min', say: 'Click for the result.', explain: 'A gradient is an image, so it goes in background (or background-image), never in background-color. border-radius: 50% on a square makes a circle.', demo: 'Try to right, to bottom, 45deg. Then add a third colour.' },
  }));

  Deck.slide(X.slide({
    title: 'transform: move, scale, rotate, skew',
    html: `<div class="tfg">
      <div class="tfc"><div class="tf-box ghost"></div><div class="tf-box" style="transform:translate(30px,-14px)"></div><code>translate(30px, -14px)</code></div>
      <div class="tfc"${st(1)}><div class="tf-box ghost"></div><div class="tf-box" style="transform:scale(1.25)"></div><code>scale(1.25)</code></div>
      <div class="tfc"${st(2)}><div class="tf-box ghost"></div><div class="tf-box" style="transform:rotate(25deg)"></div><code>rotate(25deg)</code></div>
      <div class="tfc"${st(3)}><div class="tf-box ghost"></div><div class="tf-box" style="transform:skewX(-15deg)"></div><code>skewX(-15deg)</code></div>
    </div>
    <p class="anat-cap" data-step="4">The dashed box is where the element really is. <b>Transform never moves its neighbours.</b></p>`,
    notes: { time: '3 min', say: 'One transform per click. Point at the dashed outline each time.', explain: 'Combine them in one line: transform: translateY(-4px) scale(1.02). The order matters: they are applied right to left. transform-origin changes the pivot point (default: the centre).', mis: 'Using margin or top to make hover effects. Transform is smoother because the browser does not recalculate the layout.' },
  }));

  Deck.slide(demo({
    title: 'transition: smooth changes on hover',
    showHtml: true,
    html: '<article class="card">\n  <h3>Kohli</h3>\n  <p>112* (148 balls)</p>\n</article>',
    css: '.card {\n  transition: transform .3s ease,\n              box-shadow .3s ease;\n}\n.card:hover {\n  transform: translateY(-8px);\n  box-shadow: 0 16px 30px rgba(0,0,0,.2);\n}',
    extra: ' .card{background:#fff;border:1px solid #E5E7EB;border-radius:14px;padding:12px 18px;margin:30px 10px;box-shadow:0 2px 6px rgba(0,0,0,.08);cursor:pointer} h3,p{margin:4px 0}',
    interactive: true,
    mark: [1, 2],
    tip: ['Try it', 'Hover the card in the preview. The transition goes on the <b>normal</b> state, so it animates both in and out.'],
    notes: { time: '3 min', say: 'Click for the preview and hover the card.', explain: 'transition: property duration timing-function delay. Duration in s or ms. Timing functions: ease (default), linear, ease-in, ease-out, ease-in-out. transition: all .3s works but can animate things you did not intend.', mis: 'Putting the transition only in :hover. Then it animates in but snaps back instantly on the way out.' },
  }));

  Deck.slide(X.slide({
    title: 'Timing functions: same journey, different feel',
    html: `<div class="ease">
      ${['linear', 'ease', 'ease-in', 'ease-out', 'ease-in-out'].map((e, i) => `<div class="ez"${st(i ? i : null)}><code>${e}</code><div class="ez-track"><i style="animation-timing-function:${e}"></i></div></div>`).join('')}
    </div>
    <p class="anat-cap" data-step="5">For hover effects use <b>ease</b> or <b>ease-out</b>: fast start, gentle stop. It feels responsive.</p>`,
    notes: { time: '2 min', say: 'Watch the dots: they all take 2 seconds, but they speed up and slow down differently.', explain: 'Custom curves: cubic-bezier(.17,.67,.83,.67). DevTools shows a curve editor when you click the timing function. linear looks mechanical; ease-out looks natural.', next: 'Our elements look good. Now let us place them: Flexbox.' },
  }));

  /* ============================================================ 4 · FLEXBOX */
  Deck.chapter({ title: 'Flexbox' });

  Deck.slide(T.opener({ question: 'How do you put the logo on the left and the menu on the right?',
    notes: { time: '1 min', say: 'Before 2015 this needed floats and clearfix hacks. Today: three lines.', expect: 'float: right; or position: absolute. Both work badly. Flexbox does it properly.', next: 'The two axes.' } }));

  Deck.slide(X.slide({
    title: 'Flexbox thinks in two axes',
    html: `<div class="axes">
      <div class="ax-box"><div class="ax-lbl">flex-direction: row (default)</div>
        <div class="fx-row">${chips(3)}</div>
        <div class="ax-main">main axis →</div><div class="ax-cross">cross ↓</div></div>
      <div class="ax-box" data-step="1"><div class="ax-lbl">flex-direction: column</div>
        <div class="fx-row" style="flex-direction:column;align-items:flex-start;margin-left:70px">${chips(3)}</div>
        <div class="ax-main v">main ↓</div><div class="ax-cross h">cross axis →</div></div>
    </div>
    <div class="ax-rule" data-step="2"><b>justify-content</b> = along the main axis &nbsp;·&nbsp; <b>align-items</b> = along the cross axis</div>`,
    notes: { time: '3 min', say: 'Row first, click for column, click for the rule that confuses everyone.', explain: 'display: flex goes on the parent (the container). Its direct children become flex items. In a column the axes swap, so justify-content suddenly works vertically.', mis: '“justify is horizontal, align is vertical.” Only in a row. It depends on flex-direction.' },
  }));

  Deck.slide(demo({
    title: 'display: flex: the three-line top bar',
    showHtml: true,
    html: '<header class="topbar">\n  <a class="logo">🏏 Cricket Live</a>\n  <nav>\n    <a>Scores</a>\n    <a>News</a>\n    <a>Teams</a>\n  </nav>\n</header>',
    css: '.topbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  background: #14213D;\n  padding: 12px 20px;\n}\nnav { display: flex; gap: 18px; }\na { color: white; }',
    mark: [1, 2, 3],
    extra: ' body{margin:10px!important} .logo{font-weight:700}',
    tip: ['Answer to the opener', 'Flex on the header pushes logo and nav apart. Flex on the nav lines up its links with a gap.'],
    notes: { time: '4 min', say: 'Point at the three marked lines, click for the result.', explain: 'Two flex containers: the header (2 children: logo and nav) and the nav (3 children: links). gap is the modern way to space items; no margins needed.', demo: 'Type this into cricket.html now. Then change space-between to center and flex-end.' },
  }));

  Deck.slide(X.slide({
    title: 'justify-content: share out the space on the main axis',
    html: `<div class="jcs">
      ${['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'].map((v, i) => `<div class="jc"${st(i ? i : null)}><code>${v}</code><div class="fx-row" style="justify-content:${v}">${chips(3)}</div></div>`).join('')}
    </div>`,
    notes: { time: '3 min', say: 'One value per click. These are real flex containers, not pictures.', explain: 'space-between: first and last touch the edges. space-around: half-size gaps at the ends. space-evenly: all gaps equal. Most used: space-between (top bars) and center.', ask: 'Which value for a footer with copyright on the left and links on the right?', expect: 'space-between.' },
  }));

  Deck.slide(X.slide({
    title: 'align-items: line items up on the cross axis',
    html: `<div class="ais">
      ${['stretch', 'flex-start', 'center', 'flex-end', 'baseline'].map((v, i) => `<div class="ai"${st(i ? i : null)}><code>${v}</code><div class="fx-row tall" style="align-items:${v}"><span class="fx-i">1</span><span class="fx-i" style="padding:22px 14px;font-size:30px">2</span><span class="fx-i" style="padding:4px 14px">3</span></div></div>`).join('')}
    </div>`,
    notes: { time: '3 min', say: 'One value per click. Watch the different-height items.', explain: 'stretch is the default: items fill the height, which is why flex columns are equal height for free. center is the one you will use most. baseline lines up the text, useful for a big number next to a label.', next: 'Combine both properties to centre anything.' },
  }));

  Deck.slide(demo({
    title: 'Centre anything: the famous two lines',
    showHtml: true,
    html: '<section class="hero">\n  <div class="badge">● LIVE</div>\n</section>',
    css: '.hero {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 240px;\n  background: #EFF6FF;\n}',
    mark: [1, 2, 3],
    extra: ' .badge{background:#DC2626;color:#fff;padding:10px 26px;border-radius:999px;font-weight:700;font-size:26px}',
    tip: ['Remember it as', '<b>flex + justify center + align center</b> = dead centre, both ways, at any size.'],
    notes: { time: '2 min', say: 'Click for the result.', explain: 'The parent needs a height (or a taller content) for vertical centring to be visible. Alternative with Grid: display: grid; place-items: center;.', demo: 'Change height to 400px: the badge stays centred.' },
  }));

  Deck.slide(demo({
    title: 'flex-wrap and gap: cards that flow onto new lines',
    showHtml: false,
    html: '<div class="cards"><div class="card">Kohli</div><div class="card">Gill</div><div class="card">Bumrah</div><div class="card">Jadeja</div><div class="card">Pant</div><div class="card">Rahul</div></div>',
    css: '.cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.card {\n  width: 150px;\n  padding: 16px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,.1);\n}',
    big: true,
    mark: [2, 3],
    extra: ' body{background:#F3F4F6}',
    tip: ['Without wrap', 'Flex items squeeze into one line and shrink. <code>flex-wrap: wrap</code> lets them move down instead.'],
    notes: { time: '3 min', say: 'Click for the result: six cards flow onto two lines.', explain: 'gap works for both rows and columns: gap: 12px 24px = row gap, column gap. Resize the browser in your own demo: the cards re-flow automatically.', demo: 'Remove flex-wrap and watch the cards squash into one row.' },
  }));

  Deck.slide(X.slide({
    title: 'Item powers: flex-grow, flex-shrink, flex-basis',
    html: `<div class="fgs">
      <div class="fg"><code>flex: 1 / 1 / 1</code><div class="fx-row"><span class="fx-i" style="flex:1">1</span><span class="fx-i" style="flex:1">1</span><span class="fx-i" style="flex:1">1</span></div><span class="fg-n">equal shares</span></div>
      <div class="fg"${st(1)}><code>flex: 1 / 2 / 1</code><div class="fx-row"><span class="fx-i" style="flex:1">1</span><span class="fx-i" style="flex:2">2</span><span class="fx-i" style="flex:1">1</span></div><span class="fg-n">the middle gets double</span></div>
      <div class="fg"${st(2)}><code>200px / flex: 1</code><div class="fx-row"><span class="fx-i" style="flex:0 0 200px">200px</span><span class="fx-i" style="flex:1">flex: 1 takes the rest</span></div><span class="fg-n">sidebar + main</span></div>
    </div>
    <div class="ax-rule" data-step="3"><code>flex: 1</code> is short for <b>grow 1, shrink 1, basis 0</b>: “take an equal share of the free space”.</div>`,
    notes: { time: '4 min', say: 'Three layouts, one per click, then the shorthand.', explain: 'flex-grow = how much of the extra space I take. flex-shrink = how much I give up when space is short (0 = never shrink). flex-basis = my starting size. 99% of the time you just write flex: 1 or flex: 0 0 200px.', ask: 'How do you make a search box fill the space next to a button?', expect: 'flex: 1 on the input.' },
  }));

  Deck.slide(demo({
    title: 'align-self and order: one item breaks the rule',
    showHtml: true,
    html: '<div class="row">\n  <div class="box">1</div>\n  <div class="box">2</div>\n  <div class="box special">3</div>\n  <div class="box first">4</div>\n</div>',
    css: '.row {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  height: 160px;\n}\n.special { align-self: flex-end; }\n.first { order: -1; }',
    mark: [6, 7],
    extra: ' .row{background:#EFF6FF;padding:10px} .box{background:#2563EB;color:#fff;padding:14px 22px;border-radius:8px;font-weight:700}',
    tip: ['Careful with order', 'It changes what you <b>see</b>, not the HTML. Keyboard and screen-reader users still get the HTML order.'],
    notes: { time: '2 min', say: 'Click for the result: 4 jumped to the front, 3 dropped to the bottom.', explain: 'order defaults to 0; lower numbers come first. align-self overrides align-items for one item. margin-left: auto on one item pushes it (and everything after it) to the far end: a classic trick for a logout link.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Flexbox cheat sheet',
    cols: 2,
    groups: [
      { h: 'On the container (parent)', rows: [['display: flex', 'turn it on'], ['flex-direction: row | column', 'pick the main axis'], ['justify-content: space-between', 'main-axis spacing'], ['align-items: center', 'cross-axis alignment'], ['flex-wrap: wrap', 'allow new lines'], ['gap: 16px', 'space between items']] },
      { h: 'On the items (children)', rows: [['flex: 1', 'take an equal share'], ['flex: 0 0 200px', 'fixed 200px, never shrink'], ['align-self: flex-end', 'override for one item'], ['order: -1', 'move visually'], ['margin-left: auto', 'push to the far end']] },
    ],
    notes: { time: '2 min', say: 'Reference slide: take a photo.', explain: 'Game to practise at home: Flexbox Froggy (flexboxfroggy.com), 24 levels, about 20 minutes.', next: 'Quick check.' },
  }));

  Deck.slide(T.check({
    question: 'A flex container has <code>flex-direction: column</code>. Which property centres the items <b>horizontally</b>?',
    options: ['<code>justify-content: center</code>', '<code>align-items: center</code>', '<code>text-align: center</code>', '<code>float: center</code>'],
    correct: 1, answer: 'align-items: center. In a column the main axis is vertical, so the cross axis (align-items) is horizontal.', trap: 'remembering “justify = horizontal”. That is only true for rows.',
    character: { name: 'thinking', h: 280 },
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'float: center does not exist. text-align centres text inside each item, not the items themselves.' },
  }));

  /* ============================================================ 5 · GRID */
  Deck.chapter({ title: 'Grid' });

  Deck.slide(T.opener({ question: 'Flexbox does rows. What about rows AND columns at once?',
    notes: { time: '30 s', say: 'Flexbox is one-dimensional. Grid is two-dimensional: think spreadsheet.', next: 'Grid vocabulary.' } }));

  Deck.slide(X.slide({
    title: 'Grid vocabulary: lines, tracks, cells, areas',
    html: `<div class="gv">
      <div class="gv-grid">${Array.from({ length: 6 }, (_, i) => `<div class="gv-c${i === 4 ? ' hl' : ''}">${i === 4 ? 'cell' : ''}</div>`).join('')}
        <div class="gv-l c" style="left:0">1</div><div class="gv-l c" style="left:33.3%">2</div><div class="gv-l c" style="left:66.6%">3</div><div class="gv-l c" style="left:100%">4</div>
        <div class="gv-l r" style="top:0">1</div><div class="gv-l r" style="top:50%">2</div><div class="gv-l r" style="top:100%">3</div></div>
      <div class="stackc">${T.bullets([
        { t: '<b>Lines</b>: numbered from 1, between the tracks', em: '📏' },
        { t: '<b>Track</b>: one row or one column', em: '🛤️' },
        { t: '<b>Cell</b>: where a row meets a column', em: '🔲' },
        { t: '<b>Area</b>: a rectangle of cells you can name', em: '🗺️' },
      ])}</div>
    </div>`,
    notes: { time: '3 min', say: 'Point at the numbered lines; one word per click.', explain: '3 columns have 4 column lines; 2 rows have 3 row lines. Items are placed by line numbers: grid-column: 1 / 3 = from line 1 to line 3 (two columns wide).', next: 'The fr unit.' },
  }));

  Deck.slide(demo({
    title: 'grid-template-columns and the fr unit',
    showHtml: false,
    html: '<div class="g"><div>1fr</div><div>2fr</div><div>1fr</div><div>1fr</div><div>2fr</div><div>1fr</div></div><div class="g2"><div>200px</div><div>1fr</div><div>1fr</div></div>',
    css: '.g {\n  display: grid;\n  grid-template-columns: 1fr 2fr 1fr;\n  gap: 10px;\n}\n.g2 {\n  display: grid;\n  grid-template-columns: 200px 1fr 1fr;\n  gap: 10px;\n  margin-top: 16px;\n}',
    big: true,
    mark: [2, 7],
    extra: ' .g div,.g2 div{background:#2563EB;color:#fff;padding:14px;border-radius:8px;text-align:center;font-weight:700} .g2 div:first-child{background:#14213D}',
    tip: ['fr = fraction', '<code>1fr 2fr 1fr</code> = 4 shares: ¼, ½, ¼ of the free space. Fixed sizes are taken first, fr splits the rest.'],
    notes: { time: '3 min', say: 'Click for the result.', explain: 'Items fill the cells left to right, top to bottom, automatically: 6 items in 3 columns = 2 rows. grid-template-rows works the same way for rows (often you do not set it: rows grow to fit content).', ask: 'How would you write four equal columns?', expect: '1fr 1fr 1fr 1fr, or repeat(4, 1fr).' },
  }));

  Deck.slide(demo({
    title: 'Spanning: one card wider or taller than the rest',
    showHtml: true,
    html: '<div class="grid">\n  <div class="big">Match centre</div>\n  <div>Kohli</div>\n  <div>Gill</div>\n  <div class="tall">Table</div>\n  <div>Bumrah</div>\n  <div>Pant</div>\n</div>',
    css: '.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 10px;\n}\n.big  { grid-column: span 2; }\n.tall { grid-row: span 2; }',
    mark: [5, 6],
    extra: ' .grid div{background:#2563EB;color:#fff;padding:16px;border-radius:8px;font-weight:700} .big{background:#7C3AED!important} .tall{background:#14213D!important}',
    tip: ['Two ways to write it', '<code>grid-column: span 2</code> (two columns wide) or <code>grid-column: 1 / 3</code> (from line 1 to line 3).'],
    notes: { time: '3 min', say: 'Click for the result: the purple card takes two columns, the dark one two rows.', explain: 'grid-column: 1 / -1 means “full width”, from the first line to the last. Great for a heading row inside a grid.', demo: 'Give the hero in cricket.html grid-column: 1 / -1.' },
  }));

  const areasH = '<div class="page">\n  <header>header</header>\n  <nav>nav</nav>\n  <main>main</main>\n  <aside>aside</aside>\n  <footer>footer</footer>\n</div>';
  const areasC = '.page {\n  display: grid;\n  grid-template-columns: 140px 1fr 140px;\n  grid-template-areas:\n    "header header header"\n    "nav    main   aside"\n    "footer footer footer";\n  gap: 8px;\n}\nheader { grid-area: header; }\nnav    { grid-area: nav; }\nmain   { grid-area: main; }\naside  { grid-area: aside; }\nfooter { grid-area: footer; }';
  Deck.slide(X.slide({
    title: 'grid-template-areas: draw the layout in text',
    html: `<div class="two-col">${X.code({ lang: 'css', src: areasC, title: 'styles.css', cls: 'xs', mark: [3, 4, 5, 6] })}
      <div class="stackc">${X.preview({ url: 'index.html', html: areasH, step: 1, fs: 20, h: 330, css: areasC + ' .page{height:280px;grid-template-rows:50px 1fr 44px} .page>*{color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;border-radius:8px} header{background:#14213D} nav{background:#2563EB} main{background:#7C3AED} aside{background:#0E7490} footer{background:#475569}' })}
        ${T.callout('tip', 'The ASCII-art trick', 'The text in quotes <b>is</b> the layout. Each string is a row; repeat a name to span cells.', 2)}</div></div>`,
    notes: { time: '4 min', say: 'Read the three quoted rows out loud, then click: the layout matches the text.', explain: 'Areas must be rectangles. A dot (.) leaves a cell empty. This is the most readable way to build page layouts, and the semantic tags from yesterday slot straight in.', demo: 'Swap "nav main aside" to "aside main nav": the sidebars change sides with no HTML change.' },
  }));

  const gal = '<div class="gallery">' + ['Kohli', 'Gill', 'Bumrah', 'Jadeja', 'Pant', 'Rahul', 'Siraj', 'Iyer'].map((n) => `<div>${n}</div>`).join('') + '</div>';
  const galC = '.gallery {\n  display: grid;\n  grid-template-columns:\n    repeat(auto-fit, minmax(140px, 1fr));\n  gap: 10px;\n}';
  Deck.slide(X.slide({
    title: 'The one-line responsive gallery: auto-fit + minmax',
    html: `<div class="two-col" style="grid-template-columns:1fr 1.2fr">
      <div class="stackc">${X.code({ lang: 'css', src: galC, title: 'styles.css', mark: [2, 3] })}
        ${T.callout('tip', 'Read it like this', '“Make as many columns as <b>fit</b>, each at least <b>140px</b>, sharing the rest equally.” No media query needed.', 2)}</div>
      <div class="stackc" data-step="1"><div class="kicker-l">Laptop width</div>${X.preview({ url: 'players.html', html: gal, css: galC + ' .gallery div{background:#2563EB;color:#fff;padding:12px;border-radius:8px;text-align:center;font-weight:700}', fs: 18, h: 170 })}
        <div class="kicker-l">Phone width</div>${X.preview({ url: 'players.html', html: gal, w: 340, css: galC + ' .gallery div{background:#2563EB;color:#fff;padding:8px;border-radius:8px;text-align:center;font-weight:700}', fs: 16, h: 290 })}</div>
    </div>`,
    notes: { time: '3 min', say: 'Same CSS, two widths. Click to see both.', explain: 'repeat(count, size) repeats a track. auto-fit = as many as fit. minmax(140px, 1fr) = never smaller than 140px, otherwise grow. This single line replaces several media queries.', demo: 'Resize your browser slowly: columns drop from 4 to 3 to 2 to 1.' },
  }));

  Deck.slide(T.versus({
    title: 'Flexbox or Grid? Use both',
    left: { title: 'Flexbox', sub: 'one direction', icon: 'flow', kind: 'data', items: ['Content decides the size', 'Top bars, menus, button groups', 'Centring one thing', 'Items in a line that may wrap'] },
    right: { title: 'Grid', sub: 'two directions', icon: 'layout', kind: 'navy', items: ['The layout decides the size', 'Whole-page layouts', 'Card galleries, dashboards', 'Anything that must line up in rows and columns'] },
    statement: 'Real pages nest them: a Grid page, with Flexbox inside each card and the top bar.',
    statementIcon: 'layers',
    notes: { time: '2 min', say: 'Left, right, then the rule.', explain: 'Rule of thumb: if you are thinking “row OR column”, use Flexbox; if you are thinking “rows AND columns”, use Grid. Our dashboard: Grid for the page and the score cards, Flexbox for the top bar and inside each card.', next: 'Quick check.' },
  }));

  Deck.slide(T.check({
    question: 'What does <code>grid-template-columns: 250px 1fr</code> create?',
    options: ['Two columns: 250px and 1px', 'Two columns: a fixed 250px sidebar and the rest of the width', 'One column 250px wide, repeated', '250 equal columns'],
    correct: 1, answer: 'A fixed 250px column, and a second column that takes all the remaining space.', trap: 'reading 1fr as 1 pixel. fr means one share of the free space.',
    character: { name: 'thinking', h: 280 },
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'This is the classic sidebar layout in one line.' },
  }));

  /* ============================================================ 6 · VARIABLES + MEDIA QUERIES */
  Deck.chapter({ title: 'Variables and media queries' });

  Deck.slide(T.opener({ question: 'Your brand blue is used in 40 places. The client wants green. Now what?',
    notes: { time: '30 s', say: 'Find and replace 40 times, and miss two. Or change one line.', next: 'CSS custom properties.' } }));

  Deck.slide(demo({
    title: 'Custom properties: name a value once, use it everywhere',
    showHtml: true,
    html: '<header class="topbar">Cricket Live</header>\n<button class="btn">Follow match</button>\n<p class="score">India 287/4</p>',
    css: ':root {\n  --brand: #2563EB;\n  --radius: 12px;\n  --space: 16px;\n}\n.topbar {\n  background: var(--brand);\n  padding: var(--space);\n}\n.btn {\n  background: var(--brand);\n  border-radius: var(--radius);\n}\n.score { color: var(--brand); }',
    mark: [1, 2, 3],
    extra: ' .topbar{color:#fff;font-weight:700} .btn{color:#fff;border:0;padding:10px 18px;font:inherit;margin:12px 0} .score{font-size:28px;font-weight:700}',
    tip: ['The rule', 'Declare with <b>--name: value</b> (on <code>:root</code> = everywhere). Use with <b>var(--name)</b>. Change one line, the whole site follows.'],
    notes: { time: '3 min', say: 'Click for the result. Then change --brand to #15803D in your own file: three elements turn green.', explain: ':root is the html element, so variables declared there are available everywhere. Names start with two dashes and are case-sensitive. var(--brand, blue) gives a fallback if --brand is missing.', mis: 'Writing var(brand) or --brand without var(). Both silently do nothing.' },
  }));

  const themeH = '<div class="app">\n  <h3>Cricket Live</h3>\n  <p>India 287/4</p>\n  <button>Follow</button>\n</div>';
  const themeC = ':root {\n  --bg: #FFFFFF;\n  --text: #14213D;\n  --accent: #2563EB;\n}\n.dark {\n  --bg: #0F172A;\n  --text: #E2E8F0;\n  --accent: #F59E0B;\n}\n.app { background: var(--bg);\n       color: var(--text); }\nbutton { background: var(--accent); }';
  const themeX = ' .app{padding:14px 18px;border-radius:12px;border:1px solid #CBD5E1} h3,p{margin:4px 0} button{color:#fff;border:0;padding:8px 16px;border-radius:8px;font:inherit}';
  Deck.slide(X.slide({
    title: 'Dark mode with variables: change the values, not the rules',
    html: `<div class="two-col" style="grid-template-columns:1fr 1.1fr">${X.code({ lang: 'css', src: themeC, title: 'styles.css', cls: 'xs', mark: [5, 6, 7, 8, 9] })}
      <div class="stackc" data-step="1"><div class="kicker-l">&lt;body&gt;</div>${X.preview({ url: 'index.html', html: themeH, css: themeC + themeX, fs: 20, h: 200 })}
        <div class="kicker-l">&lt;body class="dark"&gt;</div>${X.preview({ url: 'index.html', html: `<div class="dark">${themeH}</div>`, css: themeC + themeX, fs: 20, h: 200 })}</div></div>`,
    notes: { time: '3 min', say: 'Click for both themes: identical rules, different variable values.', explain: 'Variables follow the cascade and inherit: anything inside .dark sees the dark values. On Thursday one line of JavaScript (document.body.classList.toggle("dark")) makes a theme button. @media (prefers-color-scheme: dark) can switch it automatically.', demo: 'Add class="dark" to your body tag and save.' },
  }));

  Deck.slide(demo({
    title: 'calc(): let the browser do the maths',
    showHtml: true,
    html: '<div class="layout">\n  <aside>Sidebar 220px</aside>\n  <main>Main: 100% − 220px − gap</main>\n</div>\n<div class="bar" style="--pct: 72"></div>',
    css: 'aside { width: 220px; }\nmain {\n  width: calc(100% - 220px - 20px);\n}\n.bar {\n  width: calc(var(--pct) * 1%);\n  height: 18px;\n  background: #15803D;\n}',
    mark: [2, 5],
    extra: ' .layout{display:flex;gap:20px;margin-bottom:16px} aside,main{background:#EFF6FF;padding:12px;border-radius:8px;box-sizing:border-box} .bar{border-radius:9px}',
    tip: ['Mix units', '<code>calc()</code> can add % and px, which you cannot do in your head because % depends on the screen. Spaces around + and − are required.'],
    notes: { time: '2 min', say: 'Click for the result.', explain: 'calc works with + − * /. With variables it turns numbers into lengths: calc(var(--pct) * 1%) is a common trick for progress bars (strike rate, run rate). Also useful: min(), max() and clamp(16px, 2vw, 24px) for fluid font sizes.' },
  }));

  Deck.slide(X.slide({
    title: 'Breakpoints: where the layout changes',
    html: `<div class="bp">
      <div class="bp-bar"><span style="flex:480">📱 phone</span><span style="flex:288">tablet</span><span style="flex:256">laptop</span><span style="flex:300">🖥️ desktop</span></div>
      <div class="bp-ticks"><i style="left:0">0</i><i style="left:36.3%">480px</i><i style="left:58.1%">768px</i><i style="left:77.4%">1024px</i><i style="left:100%">∞</i></div>
      <div class="bp-cols" data-step="1"><div><b>1 column</b><span>stacked cards</span></div><div><b>2 columns</b><span>cards side by side</span></div><div><b>3 columns</b><span>+ sidebar</span></div><div><b>4 columns</b><span>wide dashboard</span></div></div>
    </div>
    <p class="anat-cap" data-step="2">Pick breakpoints where <b>your content</b> starts to look wrong, not by device names.</p>`,
    notes: { time: '2 min', say: 'The bar is screen width. Click for a typical layout at each range.', explain: '480, 768 and 1024 are common starting points, but there are thousands of screen sizes. Stretch your browser and add a breakpoint where the design breaks.', next: 'How to write one: @media.' },
  }));

  const mqH = '<div class="cards"><div>Kohli</div><div>Gill</div><div>Bumrah</div></div>';
  const mqC = '/* mobile first: phone layout by default */\n.cards {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 10px;\n}\n/* bigger screens: add columns */\n@media (min-width: 500px) {\n  .cards { grid-template-columns: repeat(3, 1fr); }\n}';
  const mqX = ' .cards div{background:#2563EB;color:#fff;padding:14px;border-radius:8px;font-weight:700;text-align:center}';
  Deck.slide(X.slide({
    title: 'Media queries, mobile first',
    html: `<div class="two-col" style="grid-template-columns:1.1fr 1fr">${X.code({ lang: 'css', src: mqC, title: 'styles.css', cls: 'xs', mark: [7, 8, 9] })}
      <div class="stackc" data-step="1"><div class="kicker-l">Phone (300px)</div>${X.preview({ url: 'index.html', html: mqH, css: mqC + mqX, fs: 18, w: 300, h: 260 })}
        <div class="kicker-l">Laptop</div>${X.preview({ url: 'index.html', html: mqH, css: mqC + mqX, fs: 18, h: 120 })}</div></div>`,
    notes: { time: '4 min', say: 'Read the default first (phones), then the @media block (bigger screens). Click for both widths.', explain: 'Mobile first = write the simple phone layout first, then use min-width queries to add complexity as space grows. The opposite (desktop first, max-width) works too, but phone CSS ends up full of undo rules. Without <meta name="viewport"> phones pretend to be 980px wide and media queries never fire.', demo: 'DevTools › device toolbar (Ctrl+Shift+M): pick iPhone and watch the cards stack.' },
  }));

  Deck.slide(T.compare({
    title: 'More media features you can test',
    cols: ['Query', 'True when', 'Use it for'],
    rows: [
      ['<code>(min-width: 768px)</code>', 'screen is at least 768px wide', 'add columns'],
      ['<code>(orientation: landscape)</code>', 'wider than tall', 'tablets turned sideways'],
      ['<code>(prefers-color-scheme: dark)</code>', 'the phone or OS is in dark mode', 'automatic dark theme'],
      ['<code>(prefers-reduced-motion: reduce)</code>', 'the user turned off animations', 'stop animations'],
      ['<code>print</code>', 'the page is being printed', 'hide the nav, black text'],
      ['<code>(hover: hover)</code>', 'there is a real mouse', 'hover effects only for mice'],
    ],
    reveal: true,
    notes: { time: '3 min', say: 'One row per click.', explain: 'Combine with and: @media (min-width: 768px) and (orientation: landscape). prefers-reduced-motion matters: some people get dizzy from motion. Respecting it is a legal accessibility requirement in many countries.', next: 'Speaking of motion: animations.' },
  }));

  /* ============================================================ 7 · ANIMATIONS */
  Deck.chapter({ title: 'Animations' });

  Deck.slide(T.versus({
    title: 'Transition or animation?',
    left: { title: 'transition', sub: 'A → B, when something changes', icon: 'flow', kind: 'data', items: ['Needs a trigger (hover, a class change)', 'Two states: start and end', 'Hover effects, opening menus'] },
    right: { title: '@keyframes animation', sub: 'any steps, any time', icon: 'spark', kind: 'navy', items: ['Runs on its own, even on page load', 'As many steps as you like', 'Can loop forever', 'Loaders, pulsing badges, entrances'] },
    statement: 'Our LIVE badge must pulse with no hover: that is an animation.',
    statementIcon: 'play',
    notes: { time: '2 min', say: 'Left, right, then the use case.', explain: 'Both animate CSS properties over time. Transitions react; animations perform.', next: 'Writing keyframes.' },
  }));

  const pulseH = '<span class="live">LIVE</span>';
  const pulseC = '@keyframes pulse {\n  0%   { opacity: 1; transform: scale(1); }\n  50%  { opacity: .4; transform: scale(1.15); }\n  100% { opacity: 1; transform: scale(1); }\n}\n.live::before {\n  content: "●";\n  display: inline-block;\n  margin-right: 6px;\n  animation: pulse 1.2s ease-in-out infinite;\n}';
  Deck.slide(demo({
    title: '@keyframes: the pulsing LIVE badge',
    html: pulseH,
    css: pulseC,
    mark: [0, 9],
    extra: ' body{display:flex;justify-content:center;align-items:center;height:160px} .live{background:#DC2626;color:#fff;font-weight:700;padding:8px 22px;border-radius:999px;font-size:26px}',
    tip: ['Two parts', '<b>@keyframes name</b> describes the steps. <b>animation: name duration …</b> plays them on an element.'],
    notes: { time: '4 min', say: 'Click for the live badge: it really pulses.', explain: '0% is the start, 100% the end (from and to also work). infinite loops forever. ease-in-out makes it breathe. display: inline-block is needed because transforms do not apply to inline elements.', demo: 'Add this to cricket.html: our badge is now live.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'The animation shorthand, part by part',
    cols: 2,
    groups: [
      { h: 'animation: pulse 1.2s ease-in-out .5s infinite alternate both;', rows: [['pulse', 'animation-name: the @keyframes'], ['1.2s', 'animation-duration'], ['ease-in-out', 'animation-timing-function'], ['.5s', 'animation-delay (the 2nd time)'], ['infinite', 'animation-iteration-count (or 3)']] },
      { h: 'The rest', rows: [['alternate', 'direction: play forwards, then backwards'], ['both', 'fill-mode: keep the first/last frame'], ['paused', 'play-state: freeze it (e.g. on hover)'], ['steps(8)', 'jump in 8 steps: sprite and typing effects']] },
    ],
    notes: { time: '2 min', say: 'Reference slide. You will rarely use more than name, duration, timing and count.', explain: 'The first time value is always the duration, the second the delay. fill-mode: forwards keeps the final state after a one-off entrance animation.' },
  }));

  const loadH = '<div class="spinner"></div>\n<div class="card">Kohli 112*</div>';
  const loadC = '@keyframes spin { to { transform: rotate(360deg); } }\n.spinner {\n  width: 44px; height: 44px;\n  border: 5px solid #DBEAFE;\n  border-top-color: #2563EB;\n  border-radius: 50%;\n  animation: spin .8s linear infinite;\n}\n@keyframes slide-in {\n  from { opacity: 0; transform: translateY(30px); }\n  to   { opacity: 1; transform: none; }\n}\n.card { animation: slide-in .6s ease-out both; }';
  Deck.slide(demo({
    title: 'Two classics: the loading spinner and the slide-in card',
    html: loadH,
    css: loadC,
    extra: ' .card{margin-top:24px;background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:14px 20px;box-shadow:0 6px 16px rgba(0,0,0,.1);font-weight:700;font-size:24px}',
    tip: ['How the spinner works', 'A circle with one coloured border side, rotating. Only <b>to</b> is needed: the browser starts from the current state.'],
    notes: { time: '3 min', say: 'Click for both. Reload the preview mentally: the card slides up once, the spinner turns forever.', explain: 'Spinners show while data loads, which we will need on Friday when we fetch scores with JavaScript. The slide-in uses both so the card is invisible during any delay and stays visible at the end.', demo: 'Give each card a different animation-delay (0s, .1s, .2s) for a staggered entrance.' },
  }));

  Deck.slide(T.bulletsSlide({
    title: 'Animate responsibly',
    items: [
      { t: 'Animate <code>transform</code> and <code>opacity</code>', sub: 'the browser can do these on the graphics card: smooth even on cheap phones', em: '⚡', kind: 'ok' },
      { t: 'Avoid animating width, height, top, margin', sub: 'they force the page to recalculate layout every frame: janky', em: '🐢', kind: 'fail' },
      { t: 'Keep UI animations short: 150 to 400 ms', sub: 'longer feels slow; people are waiting for your page', em: '⏱️' },
      { t: 'Respect <code>prefers-reduced-motion</code>', sub: 'some people get dizzy or sick from motion', em: '♿' },
    ],
    character: { name: 'making-a-point', h: 290 },
    notes: { time: '2 min', say: 'One rule per click.', explain: '@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } } is a common safety net. Test it: Windows Settings › Accessibility › Visual effects › Animation effects off.', next: 'Time to build the whole thing.' },
  }));

  /* ============================================================ 8 · LAB + WRAP-UP */
  Deck.chapter({ title: 'Lab and wrap-up' });

  Deck.slide(T.lab({
    title: 'Lab: the Cricket Live dashboard',
    goal: 'Turn the starter page into the “After” design: a top bar, a gradient hero with a pulsing LIVE badge, and a grid of score cards that works on a phone.',
    steps: [
      { phase: 'Theme', h: 'Variables on :root', d: '--brand, --bg, --radius' },
      { phase: 'Layout', h: 'Top bar with Flexbox', d: 'logo left, nav right' },
      { phase: 'Layout', h: 'Cards with Grid', d: '1 column, 3 from 600px' },
      { phase: 'Effects', h: 'Hero: gradient + shadow', d: 'and rounded corners' },
      { phase: 'Effects', h: 'Cards lift on hover', d: 'transition + translateY' },
      { phase: 'Effects', h: 'Pulse the LIVE dot', d: '::before + @keyframes' },
      { h: 'Switch to dark mode by changing only variables. Did anything stay light?', d: 'That part has a hard-coded colour: use a variable.', check: true },
    ],
    notes: { time: '45 min', say: 'Walk through the brief, then 40 minutes of building. Show the “After” slide again on the projector.', explain: 'Check: display: flex on the header (not on body), grid on .cards, variables used everywhere, transition on the normal state. Fast finishers: add a footer with grid-template-areas, a dark-mode media query, and a staggered card entrance.', expect: 'Common bugs: forgetting the viewport meta, transition placed in :hover, var() missing, :root spelled root.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Day 2 cheat sheet',
    cols: 3,
    groups: [
      { h: 'Selectors', rows: [['a > b   a + b   a ~ b', 'child, next, later'], ['[href$=".pdf"]', 'attribute ends with'], [':nth-child(2n)', 'every 2nd'], [':not() :is() :has()', 'logic'], ['::before ::after', 'generated content']] },
      { h: 'Layout', rows: [['display: flex', 'one direction'], ['justify-content', 'main axis'], ['align-items', 'cross axis'], ['display: grid', 'rows and columns'], ['auto-fit + minmax()', 'responsive grid']] },
      { h: 'Look, theme, screens', rows: [['box-shadow', 'depth'], ['transition', 'smooth change'], ['var(--brand)', 'variables'], ['@media (min-width)', 'bigger screens'], ['@keyframes', 'motion']] },
    ],
    notes: { time: '2 min', say: 'Reference slide: take a photo.', explain: 'Practice games: Flexbox Froggy and Grid Garden (cssgridgarden.com). CSS Diner (flukeout.github.io) for selectors.' },
  }));

  Deck.slide(T.terminology({ title: 'Words you learned today',
    terms: ['Specificity', 'Combinator', 'Pseudo-class', 'Pseudo-element', 'Flexbox', 'Grid', 'Custom property', 'Media query'], cols: 4,
    notes: { time: '3 min', say: 'One term per click; ask someone to explain each before revealing.', explain: 'Press G any time for the full glossary.' } }));

  Deck.slide(T.summary({
    items: [
      { h: 'Selectors pick by relationship, attribute, state and position' },
      { h: 'Specificity: IDs, then classes, then elements' },
      { h: 'CSS3 effects replace images: shadow, gradient, radius' },
      { h: 'Flexbox for one direction, Grid for two' },
      { h: 'Variables theme a site from one place' },
      { h: 'Mobile first + min-width media queries' },
    ],
    next: { label: 'Tomorrow', title: 'JavaScript core and the DOM', text: 'Make the page react: variables, functions, events, and changing HTML and CSS with code.' },
    notes: { time: '3 min', say: 'Six takeaways, one per click, then tomorrow.', explain: 'Homework: finish the lab and add the dark theme. Tomorrow we add a button that toggles it with JavaScript.' },
  }));

  Deck.slide(T.end({ kicker: 'Day 2 complete', title: 'Questions?', lead: 'Tomorrow: JavaScript and the DOM', character: { name: 'hand-up', h: 300 },
    notes: { time: '—', say: 'Take questions; park deep ones for tomorrow.' } }));
})();

/* Deck QA through headless Chrome (no dependencies; Node 22+).
   Usage: node tests/qa.cjs <deck/index.html> [more decks] [--shots] [--sizes=1920x1080,1280x720]
   For every slide and every reveal step, at each window size:
     overflow      visible content outside the canvas or under the footer
     character     a character image sitting on top of text
     text size     HTML text < 18 canvas px, SVG text rendering < 17 canvas px
     notes         content slides need notes with time + at least 2 other fields
     interactives  every button clicked, every slider moved, no exceptions
   Whole deck: console errors, uncaught exceptions, any network request (decks must work offline),
   print mode renders every slide, trainer-notes mode renders.
   Screenshots (--shots): tests/shots/<deck>/<nnn>.png at the first size, final step of each slide. */
const { launch, Session, sleep } = require('./cdp.cjs');
const fs = require('fs'), path = require('path');
const args = process.argv.slice(2);
const decks = args.filter((a) => a.endsWith('.html'));
const SHOTS = args.includes('--shots');
const sizesArg = (args.find((a) => a.startsWith('--sizes=')) || '').slice(8);
const SIZES = (sizesArg || '1920x1080,1280x720,1440x900,2560x1080').split(',').map((x) => x.split('x').map(Number));
if (!decks.length) { console.log('usage: node tests/qa.cjs path/to/index.html [--shots] [--sizes=WxH,…]'); process.exit(2); }

const AUDIT = `(() => {
  const sl = document.querySelector('.slide.active'); if (!sl) return ['no active slide'];
  const k = Deck.scale, r = document.getElementById('stage').getBoundingClientRect(), out = [];
  const foot = 54 * k;
  const vis = (e) => { for (let a = e; a && a !== sl; a = a.parentElement) { const cs = getComputedStyle(a); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.05) return false; }
    const b = e.getBoundingClientRect(); return b.width > 0 && b.height > 0; };
  sl.querySelectorAll('.body *, h2, .kicker').forEach((e) => {
    if (e.closest('svg') && e.tagName !== 'text') return;
    if (e.closest('.katex')) return;   // math glyph sizes are set by KaTeX
    if (!vis(e)) return;
    const b = e.getBoundingClientRect(), name = (e.className && e.className.baseVal !== undefined ? e.tagName : (e.className || e.tagName)) + ' "' + (e.textContent || '').trim().slice(0, 30) + '"';
    if (b.right > r.right + 1 || b.left < r.left - 1 || b.top < r.top - 1 || b.bottom > r.bottom - foot + 1) out.push('overflow ' + name);
    if (e.tagName === 'text') {
      const svg = e.ownerSVGElement, vb = svg.viewBox.baseVal; if (!vb || !vb.width) return;
      const eff = parseFloat(getComputedStyle(e).fontSize) * (svg.getBoundingClientRect().width / vb.width) / k;
      if (eff < 17) out.push('svg text ' + eff.toFixed(1) + 'px "' + e.textContent.slice(0, 24) + '"');
    } else if (!e.closest('svg') && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) {
      const fs = parseFloat(getComputedStyle(e).fontSize);
      if (fs < 18 && !e.closest('.print-footer')) out.push('small text ' + fs + 'px "' + e.textContent.trim().slice(0, 24) + '"');
    }
    if (e.classList && e.classList.contains('code') && e.scrollWidth > e.clientWidth + 2) out.push('code clipped "' + e.textContent.slice(0, 30) + '"');
  });
  // a character must not sit on any text (checked against the real text boxes, not whole blocks)
  sl.querySelectorAll('.chr').forEach((c) => {
    if (!vis(c)) return; const q = c.getBoundingClientRect(), i = q.width * 0.06;
    const box = { l: q.left + i, r: q.right - i, t: q.top + i, b: q.bottom };
    const w = document.createTreeWalker(sl.querySelector('.body') || sl, NodeFilter.SHOW_TEXT);
    for (let n; (n = w.nextNode());) {
      if (!n.textContent.trim() || !vis(n.parentElement)) continue;
      const rg = document.createRange(); rg.selectNodeContents(n);
      for (const t of rg.getClientRects()) if (t.right > box.l && t.left < box.r && t.bottom > box.t && t.top < box.b) { out.push('character over text "' + n.textContent.trim().slice(0, 30) + '"'); return; }
    }
  });
  const s = Deck.slides[Deck.pos().index];
  if (!['title', 'chapter-opening', 'end'].includes(s.type)) {
    const n = s.notes || {}; const f = Object.keys(n).filter((x) => x !== 'time' && n[x]);
    if (!n.time) out.push('notes: no time'); if (f.length < 2) out.push('notes: fewer than 2 fields');
  }
  return [...new Set(out)].slice(0, 8);
})()`;

(async () => {
  const c = await launch(9400 + Math.floor(Math.random() * 300)); const s = new Session(c.url); await s.open();
  const errs = [], net = [];
  await s.send('Runtime.enable'); await s.send('Page.enable'); await s.send('Network.enable');
  s.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errs.push('exception ' + ((m.params.exceptionDetails.exception || {}).description || m.params.exceptionDetails.text));
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errs.push('console ' + m.params.args.map((a) => a.value || a.description).join(' '));
    if (m.method === 'Network.requestWillBeSent' && !/^(file|data|blob|about):/.test(m.params.request.url)) net.push(m.params.request.url);
  });
  let total = 0;
  for (const f of decks) {
    const file = path.resolve(f), url = 'file://' + file, problems = [];
    let n = 0;
    for (const [W, H] of SIZES) {
      await s.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
      await s.send('Page.navigate', { url: url + '?reduced#/1' }); await sleep(900);
      await s.eval('document.fonts.ready.then(() => true)');
      n = await s.eval('Deck.slides.length');
      const shotDir = path.join(__dirname, 'shots', path.basename(path.dirname(file)));
      const doShots = SHOTS && W === SIZES[0][0] && H === SIZES[0][1];
      if (doShots) { fs.rmSync(shotDir, { recursive: true, force: true }); fs.mkdirSync(shotDir, { recursive: true }); }
      for (let i = 0; i < n; i++) {
        await s.eval(`Deck.go(${i}, 0)`); await sleep(60);
        const ns = await s.eval('Deck.pos().nsteps');
        for (let st = 0; st <= ns; st++) {
          await s.eval(`Deck.go(${i}, ${st})`); await sleep(st === ns ? 120 : 40);
          (await s.eval(AUDIT)).forEach((p) => problems.push(`${W}x${H} slide ${i + 1} step ${st}: ${p}`));
        }
        await s.eval(`(() => { const sl = document.querySelector('.slide.active');
          sl.querySelectorAll('.body button').forEach((b) => b.click());
          sl.querySelectorAll('.body input[type=range]').forEach((r) => { for (const v of [r.min, r.max, (+r.min + +r.max) / 2]) { r.value = v; r.dispatchEvent(new Event('input')); } });
          return true; })()`);
        if (doShots) { await s.eval(`Deck.go(${i}, Deck.slides[${i}].nsteps || 0)`); await sleep(500);
          const r = await s.send('Page.captureScreenshot', { format: 'png' }); fs.writeFileSync(path.join(shotDir, String(i + 1).padStart(3, '0') + '.png'), Buffer.from(r.data, 'base64')); }
      }
    }
    // print and trainer-notes modes
    await s.send('Emulation.setDeviceMetricsOverride', { width: 1600, height: 900, deviceScaleFactor: 1, mobile: false });
    await s.send('Page.navigate', { url: url + '?print' }); await sleep(1200);
    const printed = await s.eval('document.querySelectorAll(".slide").length');
    if (printed !== n) problems.push(`print: ${printed} pages for ${n} slides`);
    await s.send('Page.navigate', { url: url + '?print=notes' }); await sleep(700);
    const notesH = await s.eval('(document.getElementById("notes-doc") || {}).offsetHeight || 0');
    if (!notesH) problems.push('print=notes: trainer notes did not render');
    total += problems.length;
    console.log(`${f}: ${n} slides × ${SIZES.length} sizes, ${problems.length} problems`);
    problems.slice(0, 60).forEach((p) => console.log('   ✖ ' + p));
  }
  console.log('console errors / exceptions:', errs.length); [...new Set(errs)].slice(0, 15).forEach((e) => console.log('   ✖ ' + e.slice(0, 300)));
  console.log('network requests (must be 0):', net.length); [...new Set(net)].slice(0, 5).forEach((u) => console.log('   ✖ ' + u));
  c.proc.kill();
  process.exit(total + errs.length + net.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });

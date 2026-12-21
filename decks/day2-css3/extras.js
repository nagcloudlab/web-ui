/* Web UI Day 1 — deck-level additions to the PwC deck engine (no engine files changed).
   X.code     code block with HTML / CSS colouring and a Copy button
   X.preview  a browser window that renders real HTML/CSS (iframe srcdoc, offline)
   X.browser  a browser window around any HTML (for mock pages)
   X.comic    comic-strip slide: panels with a caption, a speech bubble and a character
   X.slide    a free-form slide spec { title, html, notes, ... }
   Copy buttons are added to every .code block, including T.code and T.lab blocks. */
(function () {
  'use strict';
  const X = window.X = {};
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const st = (n) => (n != null && n !== false ? ` data-step="${n}"` : '');
  X.esc = esc;

  /* ---------------- HTML colouring ---------------- */
  function hlTag(t) {
    const m = /^(<\/?!?)([\w-]+)([\s\S]*?)(\/?>)?$/.exec(t);
    if (!m) return esc(t);
    const attrs = m[3].replace(/([^\s=]+)(\s*=\s*)?("[^"]*"|'[^']*'|[^\s"']+)?/g, (all, n, eq, v) =>
      `<span class="x-at">${esc(n)}</span>${eq ? esc(eq) : ''}${v ? `<span class="x-val">${esc(v)}</span>` : ''}`);
    return `<span class="x-br">${esc(m[1])}</span><span class="x-tag">${esc(m[2])}</span>${attrs}<span class="x-br">${esc(m[4] || '')}</span>`;
  }
  function hlHtmlLine(s) {
    let o = '', i = 0;
    while (i < s.length) {
      if (s.startsWith('<!--', i)) { const j = s.indexOf('-->', i); const e = j < 0 ? s.length : j + 3; o += `<span class="x-cm">${esc(s.slice(i, e))}</span>`; i = e; continue; }
      if (s[i] === '<' && /[a-zA-Z/!]/.test(s[i + 1] || '')) { const j = s.indexOf('>', i); const e = j < 0 ? s.length : j + 1; o += hlTag(s.slice(i, e)); i = e; continue; }
      const j = s.indexOf('<', i + 1); const e = j < 0 ? s.length : j; o += esc(s.slice(i, e)); i = e;
    }
    return o;
  }
  /* ---------------- CSS colouring ---------------- */
  function hlCssLines(src) {
    let inside = false;
    return src.split('\n').map((line) => {
      let o = '', i = 0;
      while (i < line.length) {
        if (line.startsWith('/*', i)) { const j = line.indexOf('*/', i); const e = j < 0 ? line.length : j + 2; o += `<span class="x-cm">${esc(line.slice(i, e))}</span>`; i = e; continue; }
        const c = line[i];
        if (c === '{') { inside = true; o += '{'; i++; continue; }
        if (c === '}') { inside = false; o += '}'; i++; continue; }
        if (!inside) {
          let j = i; while (j < line.length && line[j] !== '{' && line[j] !== '}' && !line.startsWith('/*', j)) j++;
          const seg = line.slice(i, j);
          o += seg.trim() ? `<span class="x-sel">${esc(seg)}</span>` : esc(seg); i = j; continue;
        }
        let j = i; while (j < line.length && line[j] !== '{' && line[j] !== '}' && !line.startsWith('/*', j)) j++;
        o += esc(line.slice(i, j)).replace(/([\w-]+)(\s*:\s*)([^;]*)(;?)/g, (a, p, colon, v, semi) =>
          `<span class="x-prop">${p}</span>${colon}<span class="x-val">${v}</span>${semi}`);
        i = j;
      }
      return o;
    });
  }
  /** Colour a source string; returns one HTML string per line. lang: html | css | js | text */
  X.hl = (src, lang) => {
    src = String(src).replace(/\n$/, '');
    if (lang === 'html') return src.split('\n').map(hlHtmlLine);
    if (lang === 'css') return hlCssLines(src);
    if (lang && window.Hl) return Hl.lines(src, lang);
    return src.split('\n').map(esc);
  };
  /** Code block. o: { title, lang, src, step, cls, mark: [line indexes to highlight], bad: [..] } */
  X.code = (o) => {
    const lines = X.hl(o.src, o.lang).map((t, i) => ({ t, cls: (o.mark || []).includes(i) ? 'hl' : (o.bad || []).includes(i) ? 'bad' : '' }));
    return T.codeBlock(lines, { title: o.title, step: o.step, cls: ('xcode ' + (o.cls || '')).trim() });
  };

  /* ---------------- browser windows ---------------- */
  X.browser = (o) => `<div class="bw ${o.cls || ''}"${st(o.step)} style="${o.h ? `height:${o.h}px;` : ''}${o.w ? `width:${o.w}px;` : ''}"><div class="bw-bar"><i></i><i></i><i></i><span class="bw-url">${esc(o.url || 'index.html')}</span></div><div class="bw-body">${o.html || ''}</div></div>`;
  /** Live rendering of real HTML (and optional CSS) in a browser window. o: { html, css, url, h, step, interactive, zoom } */
  X.preview = (o) => {
    const base = `<style>html{font-size:${o.fs || 22}px}body{margin:18px 22px}</style>`;
    const doc = `<!DOCTYPE html><html><head><meta charset="utf-8">${base}${o.css ? `<style>${o.css}</style>` : ''}</head><body>${o.html}</body></html>`;
    return X.browser({ url: o.url, h: o.h, w: o.w, step: o.step, cls: 'bw-live ' + (o.cls || ''),
      html: `<iframe class="bw-frame${o.interactive ? ' live' : ''}" title="${esc(o.title || 'Rendered page')}" srcdoc="${esc(doc)}"></iframe>` });
  };

  /* ---------------- free-form slide and comics ---------------- */
  X.slide = (o) => {
    let html = o.html;
    if (o.character) html += T.character(o.character);
    const s = { type: o.type || 'custom', title: o.title, html, notes: o.notes };
    ['id', 'tag', 'layout', 'mount', 'steps', 'bodyClass'].forEach((k) => { if (o[k] != null) s[k] = o[k]; });
    return s;
  };
  /** Comic strip. o: { title, panels: [{ char, say, cap, who, think, flip, h }], notes } — panel 1 shows at once, then one per click */
  X.comic = (o) => X.slide({ type: 'comic', title: o.title, notes: o.notes, id: o.id,
    html: `<div class="comic" style="--cols:${o.cols || o.panels.length}">${o.panels.map((p, i) => `<div class="cm-panel"${st(i ? i : null)}>
      ${p.cap ? `<div class="cm-cap">${p.cap}</div>` : ''}
      <div class="cm-bubble${p.think ? ' think' : ''}${p.flip ? ' flip' : ''}">${p.who ? `<b>${p.who}</b>` : ''}${p.say}</div>
      ${p.char ? `<img class="cm-chr${p.flip ? ' flip' : ''}" src="${T.charSrc(p.char)}" alt="" style="${p.h ? `max-height:${p.h}px` : ''}">` : ''}
      ${p.prop ? `<div class="cm-prop">${p.prop}</div>` : ''}</div>`).join('')}</div>` });

  /* ---------------- copy buttons on every code block ---------------- */
  function copyText(code) {
    const lines = [...code.querySelectorAll('.ln')].map((l) => l.textContent.replace(/\u00a0/g, ' '));
    return (lines.length ? lines.join('\n') : code.textContent).replace(/\s+$/, '') + '\n';
  }
  function fallbackCopy(text) {
    const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); return ok;
  }
  function addButtons(root) {
    root.querySelectorAll('.code:not([data-copy]), .term:not([data-copy])').forEach((code) => {
      if (code.classList.contains('term') && !code.querySelector('.cm')) return;
      code.dataset.copy = '1';
      const b = document.createElement('button');
      b.className = 'copy-btn'; b.type = 'button'; b.textContent = 'Copy'; b.setAttribute('aria-label', 'Copy code');
      b.addEventListener('click', (e) => {
        e.stopPropagation();
        const text = code.classList.contains('term') ? code.querySelector('.cm').textContent + '\n' : copyText(code);
        const done = (ok) => {
          if (!ok) {   // clipboard blocked: select the code so Ctrl+C / Cmd+C works
            const r = document.createRange(); r.selectNodeContents(code.classList.contains('term') ? code.querySelector('.cm') : code);
            const sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r);
          }
          b.textContent = ok ? 'Copied ✓' : (/Mac|iPhone|iPad/.test(navigator.platform) ? 'Press ⌘C' : 'Press Ctrl+C'); b.classList.toggle('ok', ok);
          setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('ok'); if (!ok) { const sel = window.getSelection(); if (sel && code.contains(sel.anchorNode)) sel.removeAllRanges(); } }, ok ? 1600 : 4000);
        };
        try {
          if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(() => done(true), () => done(fallbackCopy(text)));
          else done(fallbackCopy(text));
        } catch (err) { done(fallbackCopy(text)); }
      });
      b.addEventListener('mousedown', (e) => e.stopPropagation());
      code.appendChild(b);
    });
  }
  const start = () => {
    const stage = document.getElementById('stage') || document.body;
    addButtons(stage);
    new MutationObserver(() => addButtons(stage)).observe(stage, { childList: true, subtree: true });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(start, 0)); else setTimeout(start, 0);
})();

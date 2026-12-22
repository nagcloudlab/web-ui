"""Convert an Excalidraw library (.excalidrawlib) into one SVG per item, offline.

    python3 tools/excalidraw2svg.py ~/Downloads/some-library.excalidrawlib characters/ [--no-text]

Lines are drawn clean (no hand-drawn wobble); colours, fills and text are kept.
Check the library's licence before using it in shared decks.
"""
import json, sys, re, math, os
lib = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
NO_TEXT = '--no-text' in sys.argv   # drop text labels baked into icons (the slide gives its own label)
def col(c, d='none'):
    return d if (not c or c == 'transparent') else c
def bbox(els):
    xs, ys = [], []
    for e in els:
        if e.get('isDeleted'): continue
        if e['type'] in ('line', 'arrow', 'freedraw'):
            for px, py in e['points']: xs.append(e['x'] + px); ys.append(e['y'] + py)
        else:
            xs += [e['x'], e['x'] + e['width']]; ys += [e['y'], e['y'] + e['height']]
    return min(xs), min(ys), max(xs), max(ys)
def smooth(pts):
    if len(pts) < 3: return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
    d = f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for i in range(1, len(pts) - 1):
        mx, my = (pts[i][0] + pts[i+1][0]) / 2, (pts[i][1] + pts[i+1][1]) / 2
        d += f' Q{pts[i][0]:.1f} {pts[i][1]:.1f} {mx:.1f} {my:.1f}'
    d += f' L{pts[-1][0]:.1f} {pts[-1][1]:.1f}'
    return d
names = []
items = lib.get('libraryItems') or [{'name': f'item-{i+1}', 'elements': els} for i, els in enumerate(lib.get('library', []))]   # v2, or v1 (no names)
for it in items:
    els = [e for e in it['elements'] if not e.get('isDeleted') and not (NO_TEXT and e['type'] == 'text')]
    if not els: continue
    x0, y0, x1, y1 = bbox(els); pad = 6
    parts = []
    for e in sorted(els, key=lambda e: e.get('index') or ''):
        sc, sw = col(e.get('strokeColor'), '#1e1e1e'), max(1.2, e.get('strokeWidth', 1) * 1.1)
        fill = col(e.get('backgroundColor'))
        op = e.get('opacity', 100) / 100
        cx, cy = e['x'] + e.get('width', 0) / 2, e['y'] + e.get('height', 0) / 2
        tr = f' transform="rotate({math.degrees(e.get("angle", 0)):.2f} {cx:.1f} {cy:.1f})"' if e.get('angle') else ''
        fo = 0.55 if e.get('fillStyle') in ('hachure', 'cross-hatch', 'zigzag') else 1
        common = f'stroke="{sc}" stroke-width="{sw:.2f}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"{tr}'
        t = e['type']
        if t in ('line', 'arrow'):
            pts = [(e['x'] + px, e['y'] + py) for px, py in e['points']]
            closed = t == 'line' and len(pts) > 2 and math.dist(pts[0], pts[-1]) < 2
            d = smooth(pts) if e.get('roundness') else 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)
            if closed: d += ' Z'
            parts.append(f'<path d="{d}" fill="{fill if closed else "none"}" fill-opacity="{fo}" {common}/>')
        elif t == 'freedraw':
            pts = [(e['x'] + px, e['y'] + py) for px, py in e['points']]
            parts.append(f'<path d="{smooth(pts)}" fill="none" {common}/>')
        elif t == 'ellipse':
            parts.append(f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{e["width"]/2:.1f}" ry="{e["height"]/2:.1f}" fill="{fill}" fill-opacity="{fo}" {common}/>')
        elif t == 'rectangle':
            r = min(e['width'], e['height']) * 0.12 if e.get('roundness') else 0
            parts.append(f'<rect x="{e["x"]:.1f}" y="{e["y"]:.1f}" width="{e["width"]:.1f}" height="{e["height"]:.1f}" rx="{r:.1f}" fill="{fill}" fill-opacity="{fo}" {common}/>')
        elif t == 'diamond':
            w, h = e['width'], e['height']; x, y = e['x'], e['y']
            parts.append(f'<path d="M{x+w/2:.1f} {y:.1f} L{x+w:.1f} {y+h/2:.1f} L{x+w/2:.1f} {y+h:.1f} L{x:.1f} {y+h/2:.1f} Z" fill="{fill}" fill-opacity="{fo}" {common}/>')
        elif t == 'text':
            fs = e.get('fontSize', 20); lines = (e.get('text') or '').split('\n')
            anchor = {'center': 'middle', 'right': 'end'}.get(e.get('textAlign'), 'start')
            tx = cx if anchor == 'middle' else (e['x'] + e['width'] if anchor == 'end' else e['x'])
            ts = ''.join(f'<tspan x="{tx:.1f}" dy="{fs*1.25 if i else fs:.1f}">{l.replace("&","&amp;").replace("<","&lt;")}</tspan>' for i, l in enumerate(lines))
            parts.append(f'<text x="{tx:.1f}" y="{e["y"]:.1f}" font-family="Inter, sans-serif" font-size="{fs}" fill="{sc}" text-anchor="{anchor}" opacity="{op}"{tr}>{ts}</text>')
    W, H = x1 - x0 + 2 * pad, y1 - y0 + 2 * pad
    slug = re.sub(r'[^a-z0-9]+', '-', (it.get('name') or 'item').lower()).strip('-')
    if slug in names: slug += f'-{len(names)+1}'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0-pad:.1f} {y0-pad:.1f} {W:.1f} {H:.1f}" width="{W:.0f}" height="{H:.0f}">{"".join(parts)}</svg>'
    open(os.path.join(out, slug + '.svg'), 'w').write(svg); names.append(slug)
print(len(names)); print(' '.join(names))

/* Web UI · Day 1 · HTML & CSS from zero.
   Story: the web → client and server → plain text and its limits → hypertext → HTML
   (syntax, structure, head and body, tag families, semantic elements) → CSS → responsive.
   Audience: no prior knowledge. Detail lives in the speaker notes (press S or N). */
(function () {
  'use strict';
  Deck.config({
    course: 'Java Full Stack · Web UI', session: 'Day 1 · HTML & CSS', title: 'Web UI · Day 1 · HTML & CSS from zero',
    unit: 'Part', minutes: 360,
    sessions: [{ id: 'day1', label: 'Day 1 · HTML & CSS', href: 'index.html' }, { id: 'day2', label: 'Day 2 · CSS selectors & CSS3', href: '../day2-css3/index.html' }], sessionId: 'day1',
  });

  /* ============================================================ 1 · THE WEB */
  Deck.chapter({ title: 'How the web works' });

  Deck.slide(T.title({
    kicker: 'Web UI · Day 1 of 4',
    title: 'HTML &amp; CSS<br>from zero',
    sub: 'By this evening you will have built and styled your own web page.',
    facts: [['0', 'experience needed'], ['2', 'hands-on labs'], ['1', 'page you build']],
    today: [
      { icon: 'globe', h: 'The web', d: 'what happens when you open a site' },
      { icon: 'file', h: 'Plain text → hypertext', d: 'why HTML exists' },
      { icon: 'code', h: 'HTML', d: 'tags, structure, semantic elements' },
      { icon: 'layout', h: 'CSS', d: 'colours, boxes, any screen size' },
    ],
    notes: { time: '2 min', say: 'Welcome. Nobody needs any background today: we start from what a website even is.', explain: 'Today is HTML and CSS. Tomorrow more CSS (selectors, Flexbox, Grid). Thursday and Friday JavaScript.', next: 'The plan for the day.' },
  }));

  Deck.slide(X.slide({
    title: 'Hello! I’m Nag',
    html: `<div class="me">
      <div class="me-card">
        <img src="${T.charSrc('presenting')}" alt="">
        <div class="me-name">Nag</div>
        <div class="me-role">IT Consultant</div>
        <div class="me-tag">Your trainer for Web UI week</div>
      </div>
      <div class="stackc">
        <div class="kicker-l">This week</div>
        <div class="me-week">
          <div><b>Tue</b><span>HTML + CSS</span></div>
          <div><b>Wed</b><span>CSS selectors + CSS3</span></div>
          <div><b>Thu</b><span>JavaScript + DOM</span></div>
          <div><b>Fri</b><span>JS HTTP + advanced</span></div>
        </div>
        <div class="kicker-l" data-step="1" style="margin-top:18px">How we work</div>
        ${T.bullets([
          { t: 'Ask anything, any time: there are no silly questions', em: '🙋' },
          { t: 'We type every example together in VS Code', em: '⌨️' },
          { t: 'Errors are normal: we fix them on screen', em: '🐞' },
        ], { from: 1 })}
        <div class="me-ice" data-step="4">Your turn: your name, your role, and one website you use every day.</div>
      </div>
    </div>`,
    notes: { time: '5 min', say: 'Introduce yourself in a sentence or two, then the week, then how we work. Finish with the quick round of introductions.', explain: 'The icebreaker question (one website you use every day) gives you real examples to use all day: point back to their sites when you explain client, server and URL.', next: 'Today’s plan.' },
  }));

  Deck.slide(T.agenda({
    title: 'Today’s plan',
    items: [
      { h: 'How the web works', d: 'client, server, request, response', now: true },
      { h: 'From plain text to hypertext', d: 'why we need HTML at all' },
      { h: 'Your first HTML page', d: 'VS Code, syntax, structure, head and body' },
      { h: 'The HTML tag families', d: 'text, links, media, lists, tables, forms' },
      { h: 'Semantic HTML + Lab 1', d: 'tags with meaning; build a sign-up page' },
      { h: 'CSS + Lab 2', d: 'rules, box model, responsive; style your page' },
    ],
    character: { name: 'whiteboard', h: 300 },
    notes: { time: '2 min', say: 'Six blocks. Every block ends with you typing code.', explain: 'Suggested timing: web + Demo 1 70 min, plain text to hypertext 20 min, first page 50 min, tag families 60 min, semantic + Lab 1 60 min, CSS + Lab 2 100 min.', next: 'First question.' },
  }));

  Deck.slide(T.opener({ question: 'What actually happens when you open a website?',
    notes: { time: '1 min', say: 'Ask the room. Take two or three guesses before moving on.', expect: '“It loads from the internet”, “Google sends it”. All partly right.' } }));
  Deck.slide(X.comic({
    title: 'A website visit, as a comic',
    panels: [
      { cap: '1 · You', char: 'person-laptop', who: 'Asha', say: 'I want to see today’s cricket score!' },
      { cap: '2 · The browser asks', char: 'loud', who: 'Browser', say: 'Hello server! Please send me /score.html', prop: 'GET /score.html' },
      { cap: '3 · The server answers', char: 'presenting', who: 'Server', say: 'Here you go: 200 OK, one HTML file.', flip: true, prop: '200 OK' },
      { cap: '4 · The page appears', char: 'jump', who: 'Asha', say: 'India 287 for 4. Yes!' },
    ],
    notes: { time: '3 min', say: 'One panel per click. Tell it as a story: Asha, her browser, a server far away.', explain: 'Introduce the four words we will use all day: browser, request, server, response.', ask: 'Who is the client here: Asha, the browser or the server?', expect: 'The browser. It is the program that asks.', next: 'So what exactly did Asha get back? A web page.' },
  }));
  Deck.slide(X.slide({
    title: 'This week is all about one thing: the web page',
    html: `<div class="two-col" style="grid-template-columns:1fr 1.15fr;align-items:center">
      <div class="stackc">
        <div class="wp-def"><div class="t">Web page</div><div class="d">A page you open in a browser by typing its address.</div></div>
        ${T.bullets([
          { t: 'It lives on a computer somewhere: a <b>server</b>', em: '🗄️', step: 1 },
          { t: 'Your <b>browser</b> fetches it and shows it', em: '🌐', step: 2 },
          { t: 'It can <b>link</b> to other pages', em: '🔗', step: 3 },
        ])}
        <div class="wp-goal" data-step="4">By Friday you will build pages like this one.</div>
      </div>
      ${X.preview({ url: 'www.cricketlive.com/score.html', h: 520, fs: 21,
        html: '<header><b>🏏 Cricket Live</b><nav><a href="#">Scores</a><a href="#">News</a><a href="#">Teams</a></nav></header><h1>India 287/4</h1><p class="m">India vs Australia · Day 2 · 72 overs</p><div class="row"><div class="c"><b>Kohli</b><span>112*</span></div><div class="c"><b>Gill</b><span>64</span></div><div class="c"><b>Bumrah</b><span>2/41</span></div></div><p><a href="#">Full scorecard →</a></p>',
        css: 'body{font-family:system-ui,sans-serif;color:#14213D}header{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #E5E7EB;padding-bottom:10px}nav a{margin-left:16px;color:#2563EB;text-decoration:none}h1{font-size:2.4rem;margin:22px 0 4px}.m{color:#6B7280;margin:0 0 18px}.row{display:flex;gap:12px}.c{flex:1;background:#F3F4F6;border-radius:10px;padding:12px;display:flex;flex-direction:column}.c span{font-size:1.5rem;font-weight:700;color:#15803D}a{color:#2563EB}' })}
    </div>`,
    notes: { time: '1 min', say: 'Keep it light: one point per click. Everything this week is about making web pages.', explain: 'A website is just a group of web pages linked together, like the pages of a book.', next: 'So who asks for the page, and who sends it? That is client and server.' },
  }));
  Deck.slide(T.flow({
    title: 'Client and server: one asks, one answers',
    items: [
      { img: 'arch/user', h: 'You', d: 'type a URL' },
      { img: 'arch/web-app', h: 'Browser', d: 'the client' },
      { img: 'arch/server', h: 'Web server', d: 'waits for requests' },
      { img: 'arch/documents', h: 'Files', d: 'any file at all' },
    ],
    links: ['cricketlive.com', 'request', 'reads file'],
    caption: 'A server can send <b>any file</b>: .txt, .html, .css, .jpg, .pdf, .mp4, .json… The browser decides how to show it.',
    notes: { time: '3 min', say: 'One box per click.', explain: 'Client: the program that asks (browser, mobile app). Server: the program that answers (Apache, Nginx, Tomcat, Live Server). A server is just a computer running a program that waits. It does not care what is inside a file; it just sends it and says what type it is.', ask: 'Restaurant: who is the client, who is the server?', expect: 'You are the client; the kitchen is the server; the waiter carries requests and responses.', next: 'How does the browser say which file it wants? With a URL.' },
  }));
  Deck.slide(X.slide({
    title: 'Anatomy of a URL: the address of one file',
    html: `<div class="anat url" style="margin-top:50px">
      <div class="seg tag"><div class="cd">https://</div><div class="lb">protocol<br>(how to talk)</div></div>
      <div class="seg at" data-step="1"><div class="cd">www.cricketlive.com</div><div class="lb">host<br>(which computer)</div></div>
      <div class="seg txt" data-step="2"><div class="cd">:443</div><div class="lb">port<br>(which door,<br>usually hidden)</div></div>
      <div class="seg val" data-step="3"><div class="cd">/score.html</div><div class="lb">path<br>(which file)</div></div>
    </div>
    <div class="url-demo" data-step="4"><span class="tg">Coming up</span>In Demo 1 our own laptop is the server (Live Server), so the URL becomes <code>http://localhost:5500/notes.txt</code></div>`,
    notes: { time: '3 min', say: 'One part per click on a normal website address, then click for what we will use in Demo 1.', explain: 'URL = Uniform Resource Locator. The browser first turns the host name into a number (an IP address) using DNS, the phone book of the internet. https uses port 443 and http uses port 80 by default, so we never type them. Live Server runs on our own laptop, so the host is localhost and the port is 5500.', ask: 'In https://www.amazon.in/cart, what is the path?', expect: '/cart', next: 'The browser has the address. Now it sends a request.' },
  }));
  Deck.slide(X.slide({
    title: 'Request and response: the heartbeat of the web',
    html: `<div class="rrx">
      <div class="rr-row">
        <div class="rr-end"><img src="${T.sketchSrc('arch/web-app')}" alt=""><div class="h">Browser</div><div class="d">the client: <b>asks</b></div></div>
        <div class="rr-mid">
          <div class="rr-msg req" data-step="1"><span class="tag">Request</span><code>GET /score.html</code><span class="ar">→</span></div>
          <div class="rr-msg res" data-step="2"><span class="ar">←</span><span class="tag">Response</span><code>200 OK</code><span>+ the file</span></div>
          <div class="rr-proto" data-step="2">They talk in <b>HTTP</b>. HTTPS is the same talk, encrypted.</div>
        </div>
        <div class="rr-end"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="h">Web server</div><div class="d">cricketlive.com: <b>answers</b></div>
          <div class="rr-files"><span>score.html</span><span>news.html</span><span>logo.png</span></div></div>
      </div>
      <div class="rr-count" data-step="3"><b>One page, many requests:</b><span class="chip">score.html</span><span class="chip">styles.css</span><span class="chip">logo.png</span><span class="chip">photo.jpg</span><span class="chip">app.js</span><b>= 5 requests, 5 responses</b></div>
    </div>`,
    notes: { time: '3 min', say: 'Three clicks: request, response, then the count.', explain: 'HTTP (HyperText Transfer Protocol) is the language of this conversation. HTTPS is the same conversation, encrypted.', demo: 'Open any site, press F12 › Network tab › refresh. Show the first request is the HTML, then CSS, JS and images follow.', next: 'What they actually say to each other.' },
  }));
  Deck.slide(T.code({
    title: 'Look inside: what browser and server actually say',
    blocks: [
      { title: 'Request (browser → server)', lines: ['GET /score.html HTTP/1.1', 'Host: www.cricketlive.com', 'User-Agent: Chrome/131', 'Accept: text/html,*/*'] },
      { title: 'Response (server → browser)', step: 1, lines: ['HTTP/1.1 200 OK', { t: 'Content-Type: text/html', cls: 'hl' }, 'Content-Length: 1240', ' ', '&lt;h1&gt;India 287/4&lt;/h1&gt;', '&lt;p&gt;India vs Australia&lt;/p&gt;', '...'] },
    ],
    side: T.callout('tip', 'Remember this line', '<b>Content-Type</b> tells the browser what it received.<br><br><code>text/plain</code> → show it as typed<br><code>text/html</code> → build a page<br><br>It changes everything.', 2),
    sideW: 400,
    notes: { time: '3 min', say: 'Read the request, click for the response, click for the callout.', explain: 'Status codes: 200 OK, 404 Not Found, 500 Server Error. Headers are key: value lines; a blank line; then the body.', demo: 'In DevTools › Network, click a request and show the Headers tab: the same lines.', ask: 'What number do you get when a page does not exist?', expect: '404.', next: 'That Content-Type line deserves a closer look.' },
  }));
  Deck.slide(X.slide({
    title: 'Content-Type: the label on every parcel',
    html: `<table class="ctt">
      <thead><tr><th>File</th><th>Content-Type</th><th>What the browser does</th></tr></thead>
      <tbody>
        <tr data-step="1"><td>notes.txt</td><td><code>text/plain</code></td><td>shows the text exactly as typed</td></tr>
        <tr data-step="2"><td>index.html</td><td><code>text/html</code></td><td>builds a web page</td></tr>
        <tr data-step="3"><td>styles.css</td><td><code>text/css</code></td><td>uses it to style the page</td></tr>
        <tr data-step="4"><td>photo.jpg</td><td><code>image/jpeg</code></td><td>draws the picture</td></tr>
        <tr data-step="5"><td>guide.pdf</td><td><code>application/pdf</code></td><td>opens its PDF viewer</td></tr>
        <tr data-step="6"><td>data.json</td><td><code>application/json</code></td><td>shows raw data (JavaScript reads it on Friday)</td></tr>
      </tbody></table>
    <p class="anat-cap" style="margin-top:28px" data-step="7">Same server, same kind of request. <b>The label decides what you see.</b></p>`,
    notes: { time: '3 min', say: 'One row per click. Link back to “a server can send any file”.', explain: 'The official name is MIME type. Servers usually pick it from the file extension, so the extension matters: rename notes.txt to notes.html and the browser treats it as a page.', demo: 'In Live Server, rename notes.txt to notes.html and refresh: the line breaks disappear. Preview of why we need HTML.', next: 'And what if something goes wrong? Status codes.' },
  }));
  Deck.slide(X.slide({
    title: 'Status codes: the server’s one-number answer',
    html: `<div class="stc">
      <div class="stc-t ok"><div class="num">200</div><div class="nm">OK</div><div class="d">Here is your file.<br>Everything worked.</div></div>
      <div class="stc-t mv" data-step="1"><div class="num">301</div><div class="nm">Moved</div><div class="d">It lives at a new address.<br>The browser follows.</div></div>
      <div class="stc-t nf" data-step="2"><div class="num">404</div><div class="nm">Not Found</div><div class="d">No such file.<br>Check the spelling!</div></div>
      <div class="stc-t er" data-step="3"><div class="num">500</div><div class="nm">Server Error</div><div class="d">The server broke.<br>Not your fault.</div></div>
    </div>
    <div class="stc-rule" data-step="4"><span class="ok">2xx success</span><span class="mv">3xx go elsewhere</span><span class="nf">4xx you asked wrong</span><span class="er">5xx server failed</span></div>`,
    notes: { time: '2 min', say: 'Cards, then click for the rule of thumb.', ask: 'What do you get if you type localhost:5500/note.txt (missing s)?', expect: '404 Not Found.', demo: 'Type a wrong path in the Live Server tab and show the 404 page.', next: 'Who are these servers in real life?' },
  }));
  Deck.slide(X.slide({
    title: 'Popular web servers, and the one we use',
    html: `<div class="ws">
      <div class="ws-lbl">In the real world</div>
      <div class="ws-row">
        <div class="ws-t"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="n">Apache</div><span class="tg b">classic websites</span><div class="d">since 1995</div></div>
        <div class="ws-t"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="n">Nginx</div><span class="tg g">busy sites</span><div class="d">fast and light</div></div>
        <div class="ws-t"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="n">IIS</div><span class="tg p">Windows</span><div class="d">by Microsoft</div></div>
        <div class="ws-t"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="n">Tomcat</div><span class="tg o">Java apps</span><div class="d">inside Spring Boot</div></div>
        <div class="ws-t"><img src="${T.sketchSrc('arch/server')}" alt=""><div class="n">Node.js</div><span class="tg y">JavaScript apps</span><div class="d">often with Express</div></div>
      </div>
      <div class="ws-same" data-step="1">All of them do the same job: <b>request in → find the file → response out</b></div>
      <div class="ws-lbl" data-step="2">In our classroom</div>
      <div class="ws-class" data-step="2">
        <div class="ws-ls"><span class="bolt">⚡</span><div><div class="n">Live Server</div><div class="d">a free VS Code extension</div></div></div>
        <div class="ws-flow"><span class="vs-bar"><span class="vs-go">((•)) Go Live</span></span><span class="ws-arr">→</span><span class="ws-url">localhost:5500</span></div>
        <ul class="ws-pts"><li>one click to start</li><li>serves your folder</li><li>reloads on every save</li></ul>
      </div>
    </div>`,
    notes: { time: '2 min', say: 'Cards first, then click for Live Server.', explain: 'They all do the same basic job: receive a request, find the file, send it back with a Content-Type. Real companies use Nginx or Apache in front, and Tomcat for Java apps (you will meet it later in this course).', mis: '“A server is a special machine.” Any computer running one of these programs is a server, including your laptop.', next: 'Let us run one right now.' },
  }));
  Deck.slide(X.slide({
    title: 'localhost:5500 means “a server on my own laptop”',
    html: `<div class="lh">
      <div class="lh-box">
        <div class="lh-h">🏢 An apartment building</div>
        <div class="lh-addr">12 MG Road</div>
        <div class="lh-doors"><span>Flat 101</span><span>Flat 102</span><span>Flat 103</span></div>
        <div class="lh-k">address + flat number = one home</div>
      </div>
      <div class="lh-eq">≈</div>
      <div class="lh-box me" data-step="1">
        <div class="lh-h">💻 Your laptop</div>
        <div class="lh-addr"><code>localhost</code></div>
        <div class="lh-doors"><span class="on">:5500 Live Server</span><span>:8080 Tomcat</span><span>:3000 Node.js</span></div>
        <div class="lh-k">host + port = one server</div>
      </div>
    </div>
    <div class="lh-pts">
      <div data-step="2"><b>localhost</b> always means “this computer” (127.0.0.1). Works with Wi-Fi off.</div>
      <div data-step="3">Real websites use door <b>443</b> (https) or <b>80</b> (http), so we never type it.</div>
    </div>`,
    notes: { time: '2 min', say: 'Building first, then click for the laptop and the points.', explain: 'Nobody else can open your localhost: it only works on your own machine. To share a site you put it on a server on the internet.', mis: '“localhost needs the internet.” It works with Wi-Fi off.', next: 'Enough theory. Let us make your laptop a web server.' },
  }));
  const notesTxt = 'Web UI Training\n\nDay 1: HTML and CSS\nTopics: the web, HTML, CSS\nTrainer: [your name]\n\nSee also: day2.txt\nPhoto: classroom.jpg\nIMPORTANT: bring your laptop';
  Deck.slide(X.slide({
    title: 'Demo 1: serve a plain text file with Live Server',
    html: `<div class="two-col" style="align-items:center">
      <div class="stackc" style="justify-content:center">${T.bullets([
        { t: 'In VS Code, install <b>Live Server</b> (Extensions: Ctrl+Shift+X)', em: '🧩' },
        { t: 'Create a folder <code>web-ui-day1</code>, then File › Open Folder', em: '📁' },
        { t: 'New file <code>notes.txt</code>: paste the text, save', em: '📄' },
        { t: 'Click <b>Go Live</b> in the bottom-right status bar', em: '▶️' },
        { t: 'Browser opens <code>localhost:5500</code>: click <code>notes.txt</code>', em: '🌐' },
      ])}</div>
      ${X.code({ title: 'notes.txt', src: notesTxt, step: 1 })}
    </div>`,
    notes: { time: '5 min', say: 'Do it live, slowly. Everyone follows along.', demo: 'Install Live Server (by Ritwick Dey). Create notes.txt, paste, Ctrl+S, click Go Live. Then press F12 › Network, refresh, click notes.txt and point at Content-Type: text/plain.', explain: 'localhost means “this computer”. 5500 is the port Live Server listens on. Your laptop is now a web server.', mis: 'Right-click › Open with Live Server only appears on .html files. For a .txt file, use Go Live.' },
  }));
  Deck.slide(X.slide({
    title: 'What the browser shows: plain text, exactly as typed',
    html: `<div class="two-col wide-r">
      <div class="stackc" style="justify-content:center">${T.bullets([
        { t: 'You saved <code>notes.txt</code> in your folder', em: '📄' },
        { t: 'Live Server sends it as <code>text/plain</code>', em: '📨' },
        { t: 'The browser shows it exactly as typed', em: '🖥️' },
      ])}</div>
      ${X.browser({ url: 'localhost:5500/notes.txt', html: `<pre class="plain">${X.esc(notesTxt)}</pre>`, step: 1 })}
    </div>`,
    notes: { time: '3 min', say: 'This really works. The web started with documents like this.', demo: 'This is the result of Demo 1. Compare it with your own browser.', explain: 'With text/plain the browser does nothing clever: no fonts, no layout, no links.', next: 'Let us put the whole story together.' },
  }));

  Deck.slide(T.flow({
    title: 'The story so far: one trip around the web',
    items: [
      { img: 'arch/user', h: '1 · You', d: 'type a URL' },
      { img: 'arch/web-app', h: '2 · Browser', d: 'sends a request' },
      { img: 'arch/server', h: '3 · Server', d: 'finds the file' },
      { img: 'arch/documents', h: '4 · Response', d: '200 OK + Content-Type' },
    ],
    links: ['Enter', 'GET /notes.txt', 'text/plain'],
    caption: 'You just did all four in Demo 1. Next question: is plain text good enough for a real web page?',
    notes: { time: '2 min', say: 'One box per click. Ask the room to tell the story back to you before each click.', explain: 'This loop repeats for every file a page needs: HTML, CSS, images, scripts.', next: 'Quick check, then Part 2: the limits of plain text.' },
  }));
  Deck.slide(T.check({
    question: 'In Demo 1 you open <code>localhost:5500/photo.jpg</code>. What Content-Type comes back?',
    options: ['<code>text/plain</code>', '<code>text/html</code>', '<code>image/jpeg</code>', 'Nothing: servers only send HTML'],
    correct: 2, answer: 'image/jpeg, so the browser draws the photo.', trap: 'thinking servers only send HTML. A server sends any file and labels it.',
    character: { name: 'thinking', h: 280 },
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'Ties together any file, Content-Type and the URL path.' },
  }));
  /* ============================================================ 2 · PLAIN TEXT → HYPERTEXT */
  Deck.chapter({ title: 'From plain text to hypertext' });
  Deck.slide(T.opener({ question: 'Plain text works. But is it good enough for a real web page?',
    notes: { time: '30 s', say: 'Part 2. Look back at notes.txt in your browser. What is missing?' } }));
  Deck.slide(T.bulletsSlide({
    title: 'Plain text has no way to say what anything is',
    items: [
      { t: 'No headings', sub: '“Web UI Training” looks like every other line', em: 'cross', kind: 'fail' },
      { t: 'No links', sub: '“day2.txt” is just letters; you cannot click it', em: 'cross', kind: 'fail' },
      { t: 'No images', sub: '“classroom.jpg” is a file name, not a photo', em: 'cross', kind: 'fail' },
      { t: 'No emphasis or layout', sub: 'no bold, no colours, no columns', em: 'cross', kind: 'fail' },
      { t: 'No meaning for machines', sub: 'Google and screen readers cannot tell a title from a note', em: 'cross', kind: 'fail' },
    ],
    character: { name: 'frustrated', h: 300 },
    notes: { time: '3 min', say: 'One limit per click. Point at the plain text page from the previous slide.', ask: 'Which of these would you miss most on a shopping site?', expect: 'Links and images, usually.', next: 'The idea that fixed this.' },
  }));

  Deck.slide(X.slide({
    title: 'Demo 2: rename notes.txt to notes.html',
    html: `<div class="two-col" style="align-items:center">
      <div class="stackc">${T.bullets([
        { t: 'In VS Code, rename <code>notes.txt</code> to <code>notes.html</code>', em: '✏️' },
        { t: 'Live Server now sends it as <code>text/html</code>', em: '📨' },
        { t: 'The browser joins every line into one long line', em: '😮' },
        { t: 'It is waiting for <b>tags</b> to tell it what each line is', em: '🏷️' },
      ])}</div>
      ${X.browser({ url: 'localhost:5500/notes.html', step: 3, html: '<p class="d2">Web UI Training Day 1: HTML and CSS Topics: the web, HTML, CSS Trainer: [your name] See also: day2.txt Photo: classroom.jpg IMPORTANT: bring your laptop</p>' })}
    </div>`,
    notes: { time: '3 min', say: 'Do it live. The room usually gasps when the lines collapse.', demo: 'Right-click notes.txt › Rename › notes.html. Refresh the browser tab (change the address to notes.html).', explain: 'In HTML, line breaks and extra spaces in the file mean nothing. Only tags create structure. Same text, different Content-Type, completely different result.', next: 'Someone solved this problem in 1989.' },
  }));

  Deck.slide(T.statement({
    big: 'What if text could <em>link</em> to other text?',
    sub: 'Tim Berners-Lee, CERN, 1989: hypertext over the internet became the World Wide Web.', subStep: 1,
    character: { name: 'idea', h: 320 },
    notes: { time: '1 min', say: 'Pause on the question. Then click.', explain: 'The first website went live in 1991 at CERN. Its three inventions: HTML (the document), HTTP (the conversation), URL (the address).' },
  }));

  const web =
    Dg.node({ x: 40, y: 40, w: 260, h: 110, label: 'index.html', sub: 'home', icon: 'file' }) +
    Dg.arrow(300, 95, 560, 95, { label: 'link', step: 1 }) +
    Dg.node({ x: 560, y: 40, w: 260, h: 110, label: 'day2.html', sub: 'another page', icon: 'file', step: 1 }) +
    Dg.arrow(820, 95, 1080, 95, { label: 'link', step: 2 }) +
    Dg.node({ x: 1080, y: 40, w: 280, h: 110, label: 'wikipedia.org', sub: 'another server', icon: 'globe', kind: 'data', step: 2 }) +
    Dg.arrow(170, 150, 170, 250, { label: 'image', ldx: 50, ldy: 6, step: 3 }) +
    Dg.node({ x: 40, y: 250, w: 260, h: 110, label: 'classroom.jpg', sub: 'shown in the page', icon: 'eye', step: 3 }) +
    Dg.path('M1220 150 C 1220 330, 300 360, 230 360', { kind: 'data', label: 'links back', lx: 760, ly: 330, step: 4, head: false });
  Deck.slide(T.diagram({
    title: 'Hypertext: text with links, pages that point to pages',
    svg: Dg.svg(1400, 400, web, { title: 'Pages linking to other pages and images' }),
    caption: '<b>Hyper</b> means “beyond”: a link takes you beyond this page, even to another server.',
    notes: { time: '3 min', say: 'Four clicks build the web: a link, a link to another server, an image, a link back.', explain: 'Linked pages pointing at each other form a web, hence World Wide Web.', next: 'So how do we write a link inside text?' },
  }));

  const marked = '<h1>Web UI Training</h1>\n<h2>Day 1: HTML and CSS</h2>\n<p>Topics: web, HTML, CSS</p>\n<p>See also:\n  <a href="day2.html">Day 2</a>\n</p>\n<img src="img/photo.svg"\n     alt="Class">\n<p><em>Bring a laptop</em></p>';
  Deck.slide(X.slide({
    title: 'The trick: wrap each piece of text in a label',
    html: `<div class="pipe">
      <div class="col3"><div class="ph">1 · Plain text</div>${X.browser({ url: 'notes.txt', html: `<pre class="plain">${X.esc('Web UI Training\nDay 1: HTML and CSS\nTopics: web, HTML, CSS\nSee also: Day 2\nclassroom photo\nBring a laptop')}</pre>` })}</div>
      <div class="arw" data-step="1">→</div>
      <div class="col3" data-step="1"><div class="ph">2 · Add tags</div>${X.code({ lang: 'html', src: marked, title: 'notes.html', cls: 'xs' })}</div>
      <div class="arw" data-step="2">→</div>
      <div class="col3" data-step="2"><div class="ph">3 · Browser renders</div>${X.preview({ url: 'notes.html', html: marked, fs: 17 })}</div>
    </div>`,
    notes: { time: '4 min', say: 'Same words in all three columns. Click: we add labels. Click: the browser now knows what each piece is.', explain: 'Markup = labels around content. The labels (tags) are not shown; they tell the browser how to treat the text. This is the whole idea of HTML.', demo: 'Rename notes.txt to notes.html, add the tags, refresh. The server now sends Content-Type: text/html.' },
  }));

  Deck.slide(T.define({
    title: 'HTML in one sentence',
    term: 'HTML', icon: 'code',
    def: 'HyperText Markup Language: labels (tags) around content that tell the browser what each piece is.',
    points: ['<b>HyperText</b>: text with links', '<b>Markup</b>: labels around content, like a highlighter on a printout', '<b>Language</b>: a fixed set of tags that every browser agrees on'],
    caption: 'HTML is not a programming language: no maths, no if, no loops. It describes; it does not calculate.',
    notes: { time: '2 min', say: 'One point per click, then the caption.', mis: '“HTML is programming.” It is a markup language. Logic arrives with JavaScript on Thursday.', explain: 'Current version is HTML5, maintained by WHATWG as a living standard.' },
  }));

  Deck.slide(T.timeline({
    title: 'HTML through the years',
    reveal: true,
    events: [
      { t: '1989', e: 'Tim Berners-Lee proposes the World Wide Web at CERN' },
      { t: '1991', e: 'The first website goes live, with about 18 tags' },
      { t: '1996', e: 'CSS 1 arrives: looks move out of HTML' },
      { t: '1999', e: 'HTML 4.01: the standard for the next 10 years' },
      { t: '2014', e: 'HTML5: semantic tags, video, audio, new input types', kind: 'ok' },
      { t: 'Today', e: 'HTML is a “living standard”, updated all the time', kind: 'ok' },
    ],
    notes: { time: '2 min', say: 'One event per click. Keep it quick: this is context, not a test.', explain: 'The living standard is maintained by WHATWG (browser makers). When people say HTML5 today they just mean modern HTML.', next: 'HTML gives the structure. What gives the looks and the behaviour?' },
  }));

  Deck.slide(T.analogy({
    title: 'Every web page is built from three languages',
    from: { icon: '🏠', label: 'A house', t: 'walls · paint · electricity' },
    to: { icon: '🌐', label: 'A web page', t: 'HTML · CSS · JavaScript' },
    points: ['<b>HTML</b> = walls and rooms: <i>what</i> is on the page (today)', '<b>CSS</b> = paint and furniture: <i>how it looks</i> (today and tomorrow)', '<b>JavaScript</b> = electricity: <i>what it does</i> when you click (Thursday)'],
    notes: { time: '2 min', say: 'Come back to this house whenever someone mixes up HTML and CSS.', ask: 'A button turns red when you hover. HTML, CSS or JavaScript?', expect: 'CSS (the :hover style). If it saves data, JavaScript.' },
  }));

  /* ============================================================ 3 · FIRST PAGE */
  Deck.chapter({ title: 'Your first HTML page' });
  Deck.slide(T.opener({ question: 'Ready to build one? Open VS Code.',
    notes: { time: '30 s', say: 'Part 3: hands on keyboards from here.' } }));

  Deck.slide(T.checklist({
    title: 'Set up VS Code (5 minutes)',
    items: [
      { t: 'Install Visual Studio Code', sub: 'code.visualstudio.com, free' },
      { t: 'Live Server extension installed', sub: 'done in Demo 1; if not: Ctrl+Shift+X, search “Live Server”' },
      { t: 'Folder web-ui-day1 open in VS Code', sub: 'the same folder as Demo 1' },
      { t: 'Create a file index.html', sub: 'New File button in the Explorer panel' },
    ],
    character: { name: 'person-laptop', h: 300 },
    notes: { time: '5 min', demo: 'Tick each item live as the room confirms.', say: 'Do not move on until everyone has index.html open.', mis: 'Windows hides extensions: a file can end up as index.html.txt. Turn on View › File name extensions.' },
  }));

  const first = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>My first page</title>\n</head>\n<body>\n  <h1>Hello, world!</h1>\n  <p>I just built a web page.</p>\n</body>\n</html>';
  Deck.slide(X.slide({
    title: 'Your first page: type it, save it, open it',
    html: `<div class="two-col">
      ${X.code({ lang: 'html', src: first, title: 'index.html', cls: 'big' })}
      <div class="stackc">
        ${X.preview({ url: 'localhost:5500/index.html', html: '<h1>Hello, world!</h1><p>I just built a web page.</p>', h: 300, step: 4 })}
        ${T.bullets([{ t: 'Type it (or <code>!</code> then Tab)', em: '⌨️' }, { t: 'Save: Ctrl+S (Mac: Cmd+S)', em: '💾' }, { t: 'Right-click › Open with Live Server', em: '▶️' }])}
      </div></div>`,
    notes: { time: '6 min', say: 'Three clicks for the steps, one for the result. Then everyone does it.', demo: 'Type it by hand once. Then show the Emmet shortcut: type ! and press Tab in an empty .html file.', explain: 'Live Server reloads the page every time you save. The address localhost:5500 means “a server on my own computer”.', mis: 'The white dot on the VS Code tab means the file is not saved yet.' },
  }));

  Deck.slide(X.slide({
    title: 'Syntax: the anatomy of an element',
    html: `<div class="anat">
      <div class="seg tag"><div class="cd">&lt;a</div><div class="lb">opening tag</div></div>
      <div class="seg at" data-step="1"><div class="cd"> href</div><div class="lb">attribute name</div></div>
      <div class="seg val" data-step="2"><div class="cd">="day2.html"</div><div class="lb">attribute value<br>(in quotes)</div></div>
      <div class="seg tag"><div class="cd">&gt;</div><div class="lb">&nbsp;</div></div>
      <div class="seg txt" data-step="3"><div class="cd">Day 2</div><div class="lb">content<br>(what people see)</div></div>
      <div class="seg tag" data-step="4"><div class="cd">&lt;/a&gt;</div><div class="lb">closing tag<br>(note the /)</div></div>
    </div>
    <p class="anat-cap" data-step="5">Opening tag + content + closing tag = one <b>element</b>.</p>`,
    notes: { time: '3 min', say: 'Build the element piece by piece, one click each.', explain: 'Tag = the label in angle brackets. Element = the whole thing. Attribute = extra settings, always in the opening tag, written name="value".', ask: 'What would change if href pointed to "https://google.com"?', expect: 'The link would open Google instead of day2.html.' },
  }));

  Deck.slide(T.pointsSlide({
    title: 'Six syntax rules that prevent most bugs',
    items: [
      { h: 'Close what you open', d: '<code>&lt;p&gt;</code> … <code>&lt;/p&gt;</code>', icon: 'check' },
      { h: 'Nest, never cross', d: '<code>&lt;p&gt;&lt;b&gt;Hi&lt;/b&gt;&lt;/p&gt;</code> not <code>&lt;p&gt;&lt;b&gt;Hi&lt;/p&gt;&lt;/b&gt;</code>', icon: 'layers' },
      { h: 'Some elements are empty', d: '<code>&lt;img&gt; &lt;br&gt; &lt;hr&gt; &lt;input&gt; &lt;meta&gt;</code> have no closing tag', icon: 'frame' },
      { h: 'Lowercase tags, quoted values', d: '<code>&lt;a href="x.html"&gt;</code>', icon: 'code' },
      { h: 'Spaces and Enter collapse', d: 'ten spaces or new lines show as one space', icon: 'diff' },
      { h: 'Comments are for humans', d: '<code>&lt;!-- note to self --&gt;</code> is never shown', icon: 'chat' },
    ],
    notes: { time: '4 min', say: 'One rule per click; demo the tricky ones.', demo: 'Type ten spaces between two words and save: one space. Forget a closing </b>: everything after becomes bold.', explain: 'Browsers are forgiving: broken HTML still shows something, which hides bugs. VS Code highlights the matching tag; use it.' },
  }));

  Deck.slide(X.slide({
    title: 'Nesting: boxes inside boxes, closed in order',
    html: `<div class="two-col">
      <div class="stackc"><div class="kicker-l ok-k">Right: last opened, first closed</div>${X.code({ lang: 'html', src: '<p>I <strong>love</strong> HTML</p>\n\n<ul>\n  <li>Parent: ul</li>\n  <li>Child: li</li>\n</ul>', title: 'good.html' })}</div>
      <div class="stackc" data-step="1"><div class="kicker-l bad-k">Wrong: the boxes cross</div>${X.code({ lang: 'html', src: '<p>I <strong>love</p></strong>\n\n<ul>\n<li>Item</ul></li>', title: 'bad.html', bad: [0, 3] })}</div>
    </div>
    <p class="anat-cap" style="margin-top:26px" data-step="2">An element inside another is its <b>child</b>; the outer one is its <b>parent</b>. Close the child before the parent.</p>`,
    notes: { time: '3 min', say: 'Good code first, click for the broken version, click for the rule.', explain: 'Think of boxes: you cannot close the big box while a small box is sticking out of it. Browsers try to repair crossed tags, but each browser guesses differently.', demo: 'Turn on indentation (Alt+Shift+F / Shift+Option+F formats the file): crossed tags become obvious.', next: 'Some elements have nothing inside them at all.' },
  }));

  Deck.slide(T.cards({
    title: 'Empty (void) elements: nothing inside, nothing to close',
    cols: 3,
    cards: [
      { h: '&lt;img&gt;', d: 'shows a picture: <code>src</code> and <code>alt</code>' },
      { h: '&lt;br&gt;', d: 'one line break inside text' },
      { h: '&lt;hr&gt;', d: 'a thematic break: a dividing line' },
      { h: '&lt;input&gt;', d: 'a box the user types into' },
      { h: '&lt;meta&gt;', d: 'information about the page, in the head' },
      { h: '&lt;link&gt;', d: 'connects a CSS file, in the head' },
    ],
    statement: 'No content, so no closing tag. <code>&lt;br&gt;</code> and <code>&lt;br /&gt;</code> both work.',
    statementStep: 1,
    notes: { time: '2 min', say: 'Cards, then click for the rule.', mis: 'Writing </br> or </img>. Browsers ignore them, but they are mistakes.', explain: 'The slash form <br /> comes from XHTML and from JSX in React. Plain HTML does not need it.', next: 'Notes for humans: comments.' },
  }));

  Deck.slide(T.misconception({
    title: 'Pressing Enter makes a new line on the page',
    character: { name: 'confused', h: 290 },
    myth: 'If I press Enter in my HTML file, the text starts on a new line in the browser.',
    fact: 'Browsers collapse spaces and line breaks. Use a new <code>&lt;p&gt;</code> for a paragraph, or <code>&lt;br&gt;</code> for one line break.',
    notes: { time: '1 min', say: 'Read the belief, ask for hands, click for the fact.', demo: 'Write a poem in one <p> with Enter between lines; it shows as one line. Fix it with <br>.' },
  }));

  Deck.slide(X.slide({
    title: 'Comments: notes the browser ignores',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: '<!-- Page header: updated 21 Dec -->\n<h1>Web UI Training</h1>\n\n<!-- TODO: add the photo here -->\n<p>Day 1: HTML and CSS</p>', title: 'index.html' })}
        ${T.callout('tip', 'VS Code shortcut', 'Select lines and press <b>Ctrl+/</b> (Mac: <b>Cmd+/</b>) to comment them in or out.', 2)}</div>
      ${X.preview({ url: 'index.html', html: '<!-- Page header: updated 21 Dec -->\n<h1>Web UI Training</h1>\n\n<!-- TODO: add the photo here -->\n<p>Day 1: HTML and CSS</p>', step: 1, fs: 22, h: 300 })}
    </div>`,
    notes: { time: '2 min', say: 'Code, then the browser: the comments are gone.', explain: 'Comments start with <!-- and end with -->. They are still in the file, so anyone can read them with View Source. Never put passwords or private notes in them.', demo: 'Comment out the h1 with Ctrl+/ and save: the heading disappears.', next: 'Every page shares the same skeleton.' },
  }));

  const skeleton = '<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8">\n    <title>Shop</title>\n  </head>\n  <body>\n    <h1>Big sale</h1>\n    <p>50% off today</p>\n  </body>\n</html>';
  Deck.slide(X.slide({
    title: 'Page structure: every page has the same skeleton',
    html: `<div class="two-col wide-r">
      ${X.code({ lang: 'html', src: skeleton, title: 'skeleton', cls: 'big' })}
      ${T.points([
        { h: '<code>&lt;!DOCTYPE html&gt;</code>', d: 'this is modern HTML (HTML5)', icon: 'file' },
        { h: '<code>&lt;html lang="en"&gt;</code>', d: 'the root; wraps everything; sets the language', icon: 'frame' },
        { h: '<code>&lt;head&gt;</code>', d: 'information about the page; not shown', icon: 'eye' },
        { h: '<code>&lt;body&gt;</code>', d: 'everything people see', icon: 'layout' },
      ], { cols: 1 })}
    </div>`,
    notes: { time: '3 min', say: 'One part per click. Map each line on the left.', explain: 'Without DOCTYPE the browser falls into “quirks mode” and imitates 1990s bugs. lang="en" helps screen readers pronounce words and lets the browser offer translation.', next: 'The browser turns this into a tree.' },
  }));

  const tree =
    Dg.node({ x: 560, y: 0, w: 220, h: 80, label: 'html', kind: 'plain' }) +
    Dg.elbow(670, 80, 260, 150, { vfirst: true, mid: 115, head: false }) +
    Dg.elbow(670, 80, 1080, 150, { vfirst: true, mid: 115, head: false }) +
    Dg.node({ x: 150, y: 150, w: 220, h: 80, label: 'head', step: 1 }) +
    Dg.node({ x: 970, y: 150, w: 220, h: 80, label: 'body', kind: 'data', step: 2 }) +
    Dg.elbow(260, 230, 120, 300, { vfirst: true, mid: 265, head: false, step: 1 }) +
    Dg.elbow(260, 230, 400, 300, { vfirst: true, mid: 265, head: false, step: 1 }) +
    Dg.node({ x: 20, y: 300, w: 200, h: 76, label: 'meta', step: 1 }) +
    Dg.node({ x: 300, y: 300, w: 200, h: 76, label: 'title', step: 1 }) +
    Dg.elbow(1080, 230, 940, 300, { vfirst: true, mid: 265, head: false, step: 2 }) +
    Dg.elbow(1080, 230, 1220, 300, { vfirst: true, mid: 265, head: false, step: 2 }) +
    Dg.node({ x: 840, y: 300, w: 200, h: 76, label: 'h1', step: 2 }) +
    Dg.node({ x: 1120, y: 300, w: 200, h: 76, label: 'p', step: 2 }) +
    Dg.text(670, 440, 'parent → children → siblings: the same words return in CSS (tomorrow) and JavaScript (Thursday)', { anchor: 'middle', size: 23, fill: '#4B5563', step: 3 });
  Deck.slide(T.diagram({
    title: 'The browser turns your HTML into a tree: the DOM',
    svg: Dg.svg(1340, 460, tree, { title: 'DOM tree: html has head and body; head has meta and title; body has h1 and p' }),
    notes: { time: '3 min', say: 'Head branch, body branch, then the family words.', explain: 'DOM = Document Object Model. The browser parses the file into this tree of objects, then paints from the tree. JavaScript edits the tree, not your file.', demo: 'F12 › Elements shows the live DOM. Edit a heading there: the page changes, the file does not.' },
  }));

  Deck.slide(T.versus({
    title: '&lt;head&gt; and &lt;body&gt; have different jobs',
    left: { title: '&lt;head&gt;', sub: 'the label on the box', icon: 'eye', kind: 'ctl', items: ['<code>&lt;title&gt;</code>: the text on the browser tab', '<code>&lt;meta charset&gt;</code>: shows ₹, é, emoji correctly', '<code>&lt;meta viewport&gt;</code>: fits phone screens', '<code>&lt;link&gt;</code>: connects your CSS file'] },
    right: { title: '&lt;body&gt;', sub: 'what is inside the box', icon: 'layout', kind: 'data', items: ['Headings and paragraphs', 'Images, video, audio', 'Links and buttons', 'Forms and tables'] },
    statement: 'Nothing in &lt;head&gt; appears on the page. Everything people see goes in &lt;body&gt;.',
    statementIcon: 'check',
    notes: { time: '3 min', say: 'Head items first, then body items.', ask: 'Where does the page title in Google results come from?', expect: 'The <title> tag in the head.', mis: 'Putting <h1> inside <head>: browsers silently move it, which confuses beginners in DevTools.' },
  }));

  const head = '<head>\n  <meta charset="UTF-8">\n  <meta name="viewport"\n        content="width=device-width, initial-scale=1">\n  <meta name="description"\n        content="Hand-made shoes in Pune">\n  <title>Shoe Shop · Home</title>\n  <link rel="icon" href="img/logo.svg">\n  <link rel="stylesheet" href="styles.css">\n</head>';
  Deck.slide(T.code({
    title: 'Going deeper: a professional &lt;head&gt;',
    blocks: [{ title: 'index.html', lines: X.hl(head, 'html').map((t, i) => ({ t, cls: [2, 3].includes(i) ? 'hl' : '' })), cls: 'xcode' }],
    side: T.bullets([
      { t: 'charset', sub: 'UTF-8 covers every language and emoji' },
      { t: 'viewport', sub: 'without it phones zoom out to a tiny desktop page' },
      { t: 'description', sub: 'the grey text under your link on Google' },
      { t: 'icon', sub: 'the little picture on the tab' },
      { t: 'stylesheet', sub: 'loads your CSS (Part 6)' },
    ]),
    sideW: 560,
    notes: { time: '3 min', say: 'One line per click on the right.', explain: 'This head is the same on almost every real site. Copy it as your starting template; the Copy button puts it on your clipboard.', mis: 'Forgetting the viewport tag is the number one reason “my page looks tiny on my phone”.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'VS Code superpowers: Emmet and shortcuts',
    cols: 3,
    groups: [
      { h: 'Emmet: type, then Tab', rows: [['!', 'the whole page skeleton'], ['h1', '&lt;h1&gt;&lt;/h1&gt;'], ['p.note', '&lt;p class="note"&gt;'], ['ul>li*3', 'a list with 3 items'], ['a:link', 'a link with href'], ['lorem', 'dummy text']] },
      { h: 'Editing', rows: [['Alt+Shift+F', 'format the file (Mac: Shift+Option+F)'], ['Ctrl+/', 'comment in or out'], ['Alt+↑ / ↓', 'move a line'], ['Ctrl+D', 'select the next match'], ['Alt+Z', 'wrap long lines']] },
      { h: 'Files and server', rows: [['Ctrl+S', 'save (Live Server reloads)'], ['Ctrl+P', 'open a file by name'], ['Ctrl+`', 'open the terminal'], ['Go Live', 'start Live Server'], ['Ctrl+B', 'show or hide the sidebar']] },
    ],
    notes: { time: '3 min', say: 'Reference slide. Try ! Tab and ul>li*3 Tab together right now.', explain: 'Emmet is built into VS Code for HTML and CSS files. On Mac use Cmd instead of Ctrl.', demo: 'In an empty index.html type ! and press Tab; then type nav>ul>li*4>a and press Tab.' },
  }));

  Deck.slide(T.bulletsSlide({
    title: 'When something looks wrong: View Source and Inspect',
    items: [
      { t: 'View Source: Ctrl+U', sub: 'the exact file the server sent, before the browser touched it', em: '📄' },
      { t: 'Inspect: right-click › Inspect', sub: 'the live DOM tree the browser built from your file', em: '🔍' },
      { t: 'Edit in the Elements panel', sub: 'double-click any text or tag to try a change (not saved)', em: '✏️' },
      { t: 'Browsers silently fix broken HTML', sub: 'so the page may “work” on yours and break elsewhere', em: '⚠️', kind: 'fail' },
    ],
    character: { name: 'thinking', h: 300 },
    notes: { time: '3 min', say: 'One habit per click. Show each one live on the page you built.', demo: 'Remove a closing </p> in your file, save, then compare View Source (broken) with Inspect (the browser’s repaired version).', explain: 'DevTools is the developer’s X-ray. We will use the Elements tab tomorrow for CSS and the Console on Thursday.', next: 'Now the tag families.' },
  }));


  /* ============================================================ 4 · TAG FAMILIES */
  Deck.chapter({ title: 'The HTML tag families' });
  Deck.slide(T.opener({ question: 'There are over 100 tags. Which ones do I actually need?',
    notes: { time: '30 s', say: 'Part 4. You need about 30 tags for 95% of pages. They come in families.' } }));

  const c = (s) => s.split(' ').map((t) => `<code>&lt;${t}&gt;</code>`).join(' ');
  Deck.slide(T.groups({
    title: 'Tag families (1 of 2): the page and its text',
    groups: [
      { h: 'Document', icon: 'file', items: [c('html head body'), c('title meta link'), c('style script')] },
      { h: 'Text blocks', icon: 'book', items: [c('h1 h2 h3'), c('h4 h5 h6'), c('p br hr'), c('blockquote pre')] },
      { h: 'Inline text', icon: 'code', items: [c('strong em'), c('b i u'), c('span code mark'), c('small sub sup')] },
      { h: 'Lists', icon: 'log', items: [c('ul ol li'), c('dl dt dd')] },
    ],
    caption: 'You do not memorise these. You recognise the family, then look the tag up on MDN.',
    notes: { time: '3 min', say: 'One family per click.', explain: 'MDN (developer.mozilla.org) is the reference every web developer uses. Show the HTML elements reference page once.', next: 'Second half of the families.' },
  }));

  Deck.slide(T.groups({
    title: 'Tag families (2 of 2): content and interaction',
    groups: [
      { h: 'Links and media', icon: 'link', items: [c('a img'), c('figure figcaption'), c('video audio'), c('iframe')] },
      { h: 'Tables', icon: 'grid', items: [c('table caption'), c('thead tbody'), c('tr th td')] },
      { h: 'Forms', icon: 'tap', items: [c('form label'), c('input button'), c('select option'), c('textarea')] },
      { h: 'Layout (semantic)', icon: 'layout', items: [c('header nav'), c('main footer'), c('section article'), c('aside div')] },
    ],
    caption: 'Next: each family with real code you can copy and try.',
    notes: { time: '3 min', say: 'One family per click.', explain: 'Semantic layout tags get their own part after the families.', next: 'Text tags in action.' },
  }));

  const textHtml = '<h1>Main title (one per page)</h1>\n<h2>Section heading</h2>\n<h3>Sub-section</h3>\n<p>A paragraph with <strong>important</strong>\n   and <em>stressed</em> words.</p>\n<p>Line one<br>Line two</p>\n<hr>\n<blockquote>Learn by typing.</blockquote>\n<p>H<sub>2</sub>O, x<sup>2</sup>,\n   <mark>marked</mark>, <code>let x</code></p>';
  Deck.slide(X.slide({
    title: 'Text tags: headings, paragraphs, emphasis',
    html: `<div class="two-col">${X.code({ lang: 'html', src: textHtml, title: 'text.html' })}${X.preview({ url: 'text.html', html: textHtml, step: 1, fs: 19 })}</div>`,
    notes: { time: '4 min', say: 'Code first; click to see the browser’s default look.', explain: 'Headings form an outline: h1 → h2 → h3, never skip levels just for size. The browser default styles (big bold headings, indented quote) all come from its built-in stylesheet; CSS can change any of it.', demo: 'Copy the code into text.html and change h1 to h4: it shrinks, but it also stops being the page title.' },
  }));

  Deck.slide(T.compare({
    title: 'Going deeper: look alike, mean different things',
    cols: ['Tag', 'Looks like', 'Means', 'Use it for'],
    rows: [
      ['<code>&lt;strong&gt;</code>', '<b>bold</b>', 'important', 'warnings, key facts'],
      ['<code>&lt;b&gt;</code>', '<b>bold</b>', 'just bold', 'product names, keywords'],
      ['<code>&lt;em&gt;</code>', '<i>italic</i>', 'spoken stress', '“I <i>said</i> Tuesday”'],
      ['<code>&lt;i&gt;</code>', '<i>italic</i>', 'different voice', 'foreign words, terms'],
      ['<code>&lt;h1&gt;</code>…<code>&lt;h6&gt;</code>', 'big to small', 'outline level', 'choose by level, never by size'],
    ],
    reveal: true,
    statement: 'HTML says what it <i>is</i>. CSS decides how it <i>looks</i>.',
    notes: { time: '3 min', say: 'One row per click.', explain: 'Screen readers can change voice for <strong> and <em>; they ignore <b> and <i>. Search engines use headings to understand the page outline.', mis: 'Picking <h3> because “h1 is too big”. Use the right level and resize it with CSS.' },
  }));

  const linkHtml = '<a href="day2.html">Next lesson</a>\n\n<a href="https://developer.mozilla.org"\n   target="_blank">MDN (opens a new tab)</a>\n\n<a href="#contact">Jump to contact</a>\n\n<a href="mailto:trainer@example.com">Email us</a>\n\n<img src="img/photo.svg" alt="Blue mountains"\n     width="260">';
  Deck.slide(X.slide({
    title: 'Links and images: the “hyper” in hypertext',
    html: `<div class="two-col">${X.code({ lang: 'html', src: linkHtml, title: 'links.html' })}${X.preview({ url: 'links.html', html: linkHtml.replace(/\n\n/g, '<br><br>'), step: 1, fs: 20 })}</div>`,
    notes: { time: '4 min', say: 'Four kinds of link, then an image.', explain: 'href = hypertext reference: where to go. #contact jumps to the element with id="contact" on the same page. target="_blank" opens a new tab. <img> is empty (no closing tag): src = which file, alt = words for people who cannot see it.', mis: 'Leaving out alt. Blind users then hear only the file name, and the text is missing if the image fails to load.' },
  }));

  Deck.slide(T.compare({
    title: 'Going deeper: paths tell the browser where a file is',
    intro: 'You are editing <code>site/index.html</code>. Where does each path point?',
    cols: ['Path in href or src', 'Points to', 'Kind'],
    rows: [
      ['<code>about.html</code>', 'site/about.html (same folder)', 'relative'],
      ['<code>img/photo.svg</code>', 'site/img/photo.svg (a folder inside)', 'relative'],
      ['<code>../notes.txt</code>', 'notes.txt one folder up', 'relative'],
      ['<code>/index.html</code>', 'the root of the website', 'root-relative'],
      ['<code>https://mdn.dev</code>', 'another website', 'absolute'],
    ],
    reveal: true,
    notes: { time: '3 min', say: 'One row per click; draw the folder tree on the whiteboard.', explain: '.. means “go up one folder”. Relative paths keep working when you move the whole folder, so prefer them for your own files.', mis: 'Windows paths like C:\\Users\\me\\photo.jpg only work on your machine; the page breaks for everyone else.' },
  }));

  Deck.slide(T.compare({
    title: 'Images: pick the right format',
    cols: ['Format', 'Best for', 'Why'],
    rows: [
      ['<code>.jpg</code>', 'photos', 'small files, millions of colours'],
      ['<code>.png</code>', 'screenshots, transparent images', 'sharp edges, see-through background'],
      ['<code>.svg</code>', 'logos and icons', 'drawn with maths: sharp at any size'],
      ['<code>.webp</code>', 'photos on modern sites', 'like jpg but about 30% smaller'],
      ['<code>.gif</code>', 'small animations', 'old, limited to 256 colours'],
    ],
    reveal: true,
    statement: 'Always add <code>alt</code>, and set <code>width</code> and <code>height</code> so the page does not jump while it loads.',
    notes: { time: '3 min', say: 'One row per click.', explain: 'Large images are the number one reason pages load slowly. A 5 MB phone photo should be resized before it goes on a website.', ask: 'Which format for your company logo?', expect: 'SVG.' },
  }));

  const entHtml = '<p>Write a tag: &lt;p&gt;</p>\n<p>Tom &amp; Jerry</p>\n<p>&copy; 2026 PwC Training</p>\n<p>Price: &#8377;499</p>\n<p>No&nbsp;break&nbsp;here</p>';
  Deck.slide(X.slide({
    title: 'Special characters: HTML entities',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: entHtml, title: 'entities.html' })}
        ${T.callout('tip', 'Why?', '<b>&lt;</b> would start a tag and <b>&amp;</b> would start an entity, so we write them as codes.', 2)}</div>
      ${X.preview({ url: 'entities.html', html: entHtml, step: 1, fs: 24, h: 330 })}
    </div>`,
    notes: { time: '2 min', say: 'Code, click for the result.', explain: 'Entities start with & and end with ;. &lt; = less than, &gt; = greater than, &amp; = ampersand, &nbsp; = a space that never breaks a line, &#8377; = the rupee sign by its number. With <meta charset="UTF-8"> you can also type ₹ and © directly.', demo: 'Try writing <p> inside a paragraph without entities: the browser treats it as a real tag.' },
  }));

  const listHtml = '<h3>Shopping list</h3>\n<ul>\n  <li>Milk</li>\n  <li>Bread</li>\n</ul>\n<h3>Steps</h3>\n<ol>\n  <li>Open VS Code</li>\n  <li>Create index.html\n    <ul>\n      <li>tip: type ! then Tab</li>\n    </ul>\n  </li>\n</ol>';
  Deck.slide(X.slide({
    title: 'Lists: bullets, numbers, and lists inside lists',
    html: `<div class="two-col">${X.code({ lang: 'html', src: listHtml, title: 'lists.html' })}${X.preview({ url: 'lists.html', html: listHtml, step: 1, fs: 21 })}</div>`,
    notes: { time: '3 min', say: 'ul = unordered (bullets), ol = ordered (numbers), li = list item.', explain: 'A nested list goes inside an <li>, not directly inside <ul>. Navigation menus on real sites are usually a <ul> of links styled with CSS.', demo: 'Add type="A" or start="5" to the <ol> and watch the numbering change.' },
  }));

  const tableHtml = '<table border="1">\n  <caption>Week 1 plan</caption>\n  <thead>\n    <tr><th>Day</th><th>Topic</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Tue</td><td>HTML, CSS</td></tr>\n    <tr><td>Wed</td><td>CSS3</td></tr>\n    <tr><td>Thu</td><td>JavaScript</td></tr>\n  </tbody>\n</table>';
  Deck.slide(X.slide({
    title: 'Tables: rows and columns of data',
    html: `<div class="two-col">${X.code({ lang: 'html', src: tableHtml, title: 'table.html' })}
      <div class="stackc">${X.preview({ url: 'table.html', html: tableHtml, step: 1, fs: 21, h: 300 })}
      ${T.callout('tip', 'Read it like this', '<b>tr</b> = table row · <b>th</b> = header cell · <b>td</b> = data cell', 2)}</div></div>`,
    notes: { time: '4 min', say: 'Build it row by row. Click for the result, click for the memory aid.', explain: 'Tables are for data (timetables, prices), never for page layout; that is what CSS is for. border="1" is old-fashioned; tomorrow we draw borders with CSS. colspan="2" merges cells.', demo: 'Add a fourth row for Friday together.' },
  }));

  const spanHtml = '<table border="1">\n  <tr><th colspan="2">Day 1</th></tr>\n  <tr><td rowspan="2">HTML</td>\n      <td>Tags</td></tr>\n  <tr><td>Forms</td></tr>\n  <tr><td>CSS</td><td>Box model</td></tr>\n</table>';
  Deck.slide(X.slide({
    title: 'Going deeper: merge cells with colspan and rowspan',
    html: `<div class="two-col">${X.code({ lang: 'html', src: spanHtml, title: 'span.html', mark: [1, 2] })}
      <div class="stackc">${X.preview({ url: 'span.html', html: spanHtml, css: 'td,th{padding:8px 16px}', step: 1, fs: 22, h: 300 })}
      ${T.callout('tip', 'Read it like this', '<b>colspan="2"</b> = this cell is 2 columns wide<br><b>rowspan="2"</b> = this cell is 2 rows tall', 2)}</div></div>`,
    notes: { time: '2 min', say: 'Point at the two marked lines, then click for the result.', explain: 'When a cell spans 2 rows, the next row has one cell fewer. Counting cells per row is the trick to debugging tables.', demo: 'Change colspan to 1 and watch the header shrink.' },
  }));

  Deck.slide(X.slide({
    title: 'Block and inline: some elements stack, some flow',
    html: `<div class="two-col">
      <div class="stackc"><div class="kicker-l">Block: new line, full width</div>
        ${X.preview({ url: 'block.html', html: '<h3>h3 heading</h3><p>p paragraph</p><div>div box</div><ul><li>li item</li></ul>', css: 'h3,p,div,ul,li{outline:2px dashed #2563EB;outline-offset:2px}', fs: 20, h: 330 })}
        <p class="note">h1–h6 · p · div · ul · ol · li · table · form · header · footer</p></div>
      <div class="stackc" data-step="1"><div class="kicker-l">Inline: stays in the line</div>
        ${X.preview({ url: 'inline.html', html: '<p>Inline elements like <a href="#">a link</a>, <strong>strong text</strong>, <span>a span</span> and <code>code</code> sit inside a line and take only the space they need.</p>', css: 'a,strong,span,code{outline:2px dashed #C81E1E;outline-offset:2px}', fs: 20, h: 330 })}
        <p class="note">a · span · strong · em · img · input · button · code · label</p></div>
    </div>`,
    notes: { time: '3 min', say: 'The dashed lines show each element’s box. Left: blocks. Click: inline.', explain: 'Block elements start on a new line and stretch the full width. Inline elements flow inside text and are only as wide as their content. CSS can switch any element with display: block, inline, inline-block or none.', demo: 'In DevTools, hover elements in the Elements panel to see their boxes highlighted.' },
  }));

  Deck.slide(X.slide({
    title: 'Audio, video and embedding other pages',
    html: `<div class="two-col" style="align-items:center">${X.code({ lang: 'html', src: '<video src="intro.mp4" controls width="400"\n       poster="cover.jpg"></video>\n\n<audio src="podcast.mp3" controls></audio>\n\n<iframe src="https://www.youtube.com/embed/ID"\n        width="400" height="225"\n        title="Intro video"></iframe>', title: 'media.html' })}
      <div class="stackc">${T.bullets([
        { t: '<code>controls</code>: show play, pause and volume', em: '▶️' },
        { t: '<code>poster</code>: the picture before the video starts', em: '🖼️' },
        { t: 'Autoplay only works when <code>muted</code>', em: '🔇' },
        { t: '<code>&lt;iframe&gt;</code>: a window into another page (YouTube, Google Maps)', em: '🪟' },
      ])}</div></div>`,
    notes: { time: '3 min', say: 'One point per click.', explain: 'Before HTML5 (2014) video needed the Flash plugin. Now it is one tag. Browsers block sound autoplay to protect users. YouTube and Maps give you a ready-made <iframe> under Share › Embed.', demo: 'On YouTube: Share › Embed, copy, paste into media.html and open it with Live Server.' },
  }));

  Deck.slide(T.compare({
    title: 'Attributes you will use every day',
    cols: ['Attribute', 'Goes on', 'What it does'],
    rows: [
      ['<code>href</code>', '<code>a</code>, <code>link</code>', 'where the link points'],
      ['<code>src</code>', '<code>img</code>, <code>script</code>, <code>video</code>', 'which file to load'],
      ['<code>alt</code>', '<code>img</code>', 'describes the image in words'],
      ['<code>id</code>', 'any element', 'a unique name: one per page'],
      ['<code>class</code>', 'any element', 'a group name for CSS, shared by many'],
      ['<code>type</code>, <code>name</code>', '<code>input</code>, <code>button</code>', 'kind of input; key for the server'],
      ['<code>style</code>, <code>title</code>', 'any element', 'inline CSS; tooltip text'],
    ],
    reveal: true, cls: 'compact',
    notes: { time: '3 min', say: 'One row per click.', explain: 'Global attributes (id, class, style, title, lang, hidden) work on any element. id vs class is the key one for tomorrow’s CSS selectors.', ask: 'Your roll number or your batch name: which is an id and which is a class?', expect: 'Roll number = id (unique). Batch name = class (shared).' },
  }));

  const formHtml = '<form action="/signup" method="post">\n  <p><label for="nm">Name</label>\n     <input id="nm" name="name" type="text"></p>\n  <p><label for="em">Email</label>\n     <input id="em" name="email" type="email"\n            required></p>\n  <p><label for="dob">Date of birth</label>\n     <input id="dob" name="dob" type="date"></p>\n  <p><input id="ok" type="checkbox">\n     <label for="ok">I agree</label></p>\n  <button type="submit">Sign up</button>\n</form>';
  Deck.slide(X.slide({
    title: 'Forms: labels and inputs collect what users type',
    html: `<div class="two-col wide-l">${X.code({ lang: 'html', src: formHtml, title: 'signup.html', mark: [1, 2] })}
      <div class="stackc">${X.preview({ url: 'signup.html', html: formHtml.replace('action="/signup" method="post"', 'onsubmit="return false"'), step: 1, fs: 20, interactive: true, h: 420 })}
      ${T.callout('rule', 'The pair that matters', '<code>label for="nm"</code> matches <code>input id="nm"</code>. Click the label: the cursor jumps into the box.', 2)}</div></div>`,
    notes: { time: '5 min', say: 'This preview is live: click the date box and the checkbox.', explain: 'action = where the data is sent; method = how (post hides it in the request body, get puts it in the URL). name is the key the server receives: name=Asha&email=… Without name, the field is not sent at all. required makes the browser refuse an empty field.', demo: 'Leave email empty and click Sign up: the browser shows its own warning. Click on the preview again before pressing arrow keys, or press Esc.', mis: 'Forgetting name on inputs: the form “works” but the server receives nothing.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Input types: one tag, many kinds of box',
    groups: [
      { h: 'Typing', rows: [['type="text"', 'names, short text'], ['type="email"', 'checks for an @'], ['type="password"', 'hides what you type'], ['type="number"', 'digits, with arrows'], ['type="tel"', 'phone keypad on mobile'], ['<textarea>', 'long text, many lines']] },
      { h: 'Choosing', rows: [['type="checkbox"', 'tick any number'], ['type="radio"', 'pick exactly one'], ['<select>', 'a dropdown list'], ['type="date"', 'opens a calendar'], ['type="range"', 'a slider'], ['type="color"', 'a colour picker']] },
      { h: 'Doing', rows: [['type="file"', 'upload a file'], ['<button>', 'a clickable button'], ['type="submit"', 'sends the form'], ['type="reset"', 'clears the form'], ['type="hidden"', 'data the user never sees'], ['placeholder', 'grey hint text']] },
    ],
    notes: { time: '3 min', say: 'Reference slide: you will use it in Lab 1.', explain: 'On phones, email, tel and number change the keyboard that appears. That is a free usability win from choosing the right type.', demo: 'Try type="color" and type="range" in signup.html.' },
  }));

  const radioHtml = '<p>Your track:</p>\n<label>\n  <input type="radio" name="track" value="java">\n  Java\n</label>\n<label>\n  <input type="radio" name="track" value="angular">\n  Angular\n</label>\n\n<label for="city">City</label>\n<select id="city" name="city">\n  <option>Pune</option>\n  <option>Bengaluru</option>\n</select>';
  Deck.slide(X.slide({
    title: 'Radio buttons and dropdowns: same name, one choice',
    html: `<div class="two-col">${X.code({ lang: 'html', src: radioHtml, title: 'choices.html', mark: [2, 6] })}
      <div class="stackc">${X.preview({ url: 'choices.html', html: radioHtml, step: 1, fs: 21, interactive: true, h: 300 })}
      ${T.callout('tip', 'Why one choice?', 'Radios with the same <code>name</code> form a group: picking one un-picks the others.', 2)}</div></div>`,
    notes: { time: '3 min', say: 'Live preview: click Java, then Angular.', explain: 'value is what the server receives: track=angular. Wrapping the input inside its label is the second way to connect them (no for/id needed).', mis: 'Giving each radio a different name: then you can tick all of them.' },
  }));

  Deck.slide(X.slide({
    title: 'Sending a form: action, method and name',
    html: `<div class="two-col" style="align-items:center">${X.code({ lang: 'html', src: '<form action="/signup" method="post">\n  <label for="nm">Name</label>\n  <input id="nm" name="name">\n\n  <label for="em">Email</label>\n  <input id="em" name="email" type="email">\n\n  <button type="submit">Join</button>\n</form>', title: 'signup.html', mark: [0, 2, 5] })}
      <div class="stackc">
        <div class="fs-box" data-step="1"><div class="fs-h">The browser sends</div><code>POST /signup</code><code>name=Asha&amp;email=asha@mail.com</code></div>
        ${T.bullets([
          { t: '<b>action</b>: where to send it', em: '📮' },
          { t: '<b>method</b>: <code>get</code> puts data in the URL, <code>post</code> hides it in the body', em: '✉️' },
          { t: '<b>name</b>: the label for each value. No name, not sent!', em: '🏷️' },
        ], { from: 2 })}
      </div></div>`,
    notes: { time: '4 min', say: 'Marked lines first, click for what travels, then one point per click.', explain: 'A search box uses get (you can bookmark ?q=html). Passwords and sign-ups use post. Something on the server must receive the data: in this course that is your Java back end. On Friday JavaScript will send forms with fetch().', mis: 'Using id instead of name. The id connects the label; the name is what gets sent.', next: 'The browser can check the input before it is sent.' },
  }));

  Deck.slide(X.slide({
    title: 'Free validation: the browser checks before sending',
    html: `<div class="two-col">${X.code({ lang: 'html', src: '<form>\n  <input name="user" required minlength="3"\n         placeholder="Username">\n  <input name="age" type="number"\n         min="18" max="99" placeholder="Age">\n  <input name="pin" pattern="[0-9]{6}"\n         placeholder="6-digit PIN">\n  <textarea name="bio" rows="2"\n            placeholder="About you"></textarea>\n  <button>Send</button>\n  <button type="reset">Clear</button>\n</form>', title: 'validate.html', cls: 'xs' })}
      ${X.preview({ url: 'validate.html', html: '<form>\n  <input name="user" required minlength="3"\n         placeholder="Username">\n  <input name="age" type="number"\n         min="18" max="99" placeholder="Age">\n  <input name="pin" pattern="[0-9]{6}"\n         placeholder="6-digit PIN">\n  <textarea name="bio" rows="2"\n            placeholder="About you"></textarea>\n  <button>Send</button>\n  <button type="reset">Clear</button>\n</form>', css: 'input,textarea{display:block;margin:0 0 10px;font:inherit;padding:6px 10px;width:85%}button{font:inherit;padding:6px 16px;margin-right:8px}', step: 1, fs: 20, interactive: true })}
    </div>`,
    notes: { time: '4 min', say: 'Click for the live form, then press Send with empty boxes: the browser stops you.', explain: 'required = cannot be empty; minlength = at least 3 characters; min/max for numbers; pattern = a rule written as a regular expression ([0-9]{6} = exactly 6 digits). <textarea> is a multi-line box. A <button> inside a form submits by default; type="reset" clears it.', mis: '“Browser validation is enough.” Anyone can skip it, so the server must check again.' },
  }));

  /* ============================================================ 5 · SEMANTIC HTML */
  Deck.chapter({ title: 'Semantic HTML' });
  Deck.slide(T.opener({ question: 'Does the browser know what your page <i>means</i>?',
    notes: { time: '30 s', say: 'Part 5. Two pages can look identical and mean very different things to a machine.' } }));

  Deck.slide(T.code({
    title: 'Div soup vs semantic HTML: same look, different meaning',
    blocks: [
      { title: '✕ Div soup: boxes with no meaning', cls: 'xcode', lines: X.hl('<div class="top">\n  <div class="logo">ShoeShop</div>\n  <div class="menu">…</div>\n</div>\n<div class="content">\n  <div class="post">…</div>\n</div>\n<div class="side">…</div>\n<div class="bottom">© 2026</div>', 'html') },
      { title: '✓ Semantic: tags that say what they are', cls: 'xcode', step: 1, lines: X.hl('<header>\n  <h1>ShoeShop</h1>\n  <nav>…</nav>\n</header>\n<main>\n  <article>…</article>\n</main>\n<aside>…</aside>\n<footer>© 2026</footer>', 'html') },
    ],
    notes: { time: '3 min', say: 'Left first; ask what a blind user’s screen reader can tell from it. Click for the right.', explain: 'Both render the same; div and the semantic tags are all plain block boxes by default. The difference is meaning: browsers, screen readers and Google read the tag names.', next: 'Where each one goes on a page.' },
  }));

  Deck.slide(X.slide({
    title: 'Where semantic elements live on a page',
    html: `<div class="wire-row"><div class="wire" style="flex:1">
        <div class="w-h">&lt;header&gt;<small>logo, site name</small></div>
        <div class="w-n" data-step="1">&lt;nav&gt;<small>main menu links</small></div>
        <div class="w-m" data-step="2"><span>&lt;main&gt;</span><div class="in">&lt;article&gt;<small>a post or product</small></div><div class="in">&lt;section&gt;<small>a themed part</small></div></div>
        <div class="w-a" data-step="3">&lt;aside&gt;<small>related, ads</small></div>
        <div class="w-f" data-step="4">&lt;footer&gt;<small>copyright, contact</small></div>
      </div></div>`,
    character: { name: 'map', h: 260 },
    notes: { time: '3 min', say: 'Build the page region by region, one per click.', explain: 'One <main> per page. <header> and <footer> can also appear inside an <article> (the post’s own author line and tags). <nav> is for major navigation blocks, not every group of links.' },
  }));

  Deck.slide(T.cards({
    title: 'Going deeper: article, section or div?',
    cols: 3,
    cards: [
      { h: '&lt;article&gt;', d: 'Makes sense on its own, even copied to another site: a blog post, a product card, a comment.' },
      { h: '&lt;section&gt;', d: 'A themed part of a page, usually with its own heading: “Features”, “Pricing”, “FAQ”.' },
      { h: '&lt;div&gt;', d: 'No meaning at all. Use it only as a box to group things for styling.' },
    ],
    statement: 'Ask: “Could this stand alone?” Yes → <b>article</b>.<br>“Is it a chapter of this page?” Yes → <b>section</b>. Neither → <b>div</b>.',
    statementStep: 1,
    notes: { time: '3 min', say: 'Read the three, then click for the rule of thumb.', ask: 'A list of 12 products on a shopping page: what is each product?', expect: 'An <article> each, inside a <section> for the product list.', mis: 'Replacing every div with section. A section without a heading is usually a div in disguise.' },
  }));

  Deck.slide(T.pointsSlide({
    title: 'Why semantic HTML is worth the effort',
    items: [
      { h: 'Accessibility', d: 'screen readers jump straight to nav, main and headings', icon: 'user' },
      { h: 'Search engines', d: 'Google understands what your page is about', icon: 'search' },
      { h: 'Teammates', d: '&lt;footer&gt; is easier to read than &lt;div class="bottom"&gt;', icon: 'users' },
      { h: 'Free features', d: 'reader mode and translation work better', icon: 'spark' },
    ],
    notes: { time: '2 min', say: 'One reason per click.', explain: 'About 1 in 6 people live with a disability (WHO). Many use screen readers or keyboards only; semantic HTML is most of the work of making a page usable for them.', demo: 'Turn on VoiceOver (Mac: Cmd+F5) or Narrator (Windows: Ctrl+Win+Enter) on a well-built site and press the headings shortcut.' },
  }));

  Deck.slide(T.bulletsSlide({
    title: 'Accessibility: five habits from day one',
    items: [
      { t: 'Every image gets an <code>alt</code>', sub: 'describe it; use alt="" for decoration only', em: '🖼️' },
      { t: 'Every input gets a <code>&lt;label&gt;</code>', sub: 'clicking the label focuses the box; screen readers read it', em: '🏷️' },
      { t: 'One <code>&lt;h1&gt;</code>, then h2, h3 in order', sub: 'blind users jump through headings like a table of contents', em: '📑' },
      { t: 'Links say where they go', sub: '“Download the syllabus”, never “click here”', em: '🔗' },
      { t: 'Test with the keyboard: Tab, Enter, Space', sub: 'can you use the whole page without a mouse?', em: '⌨️' },
    ],
    notes: { time: '3 min', say: 'One habit per click. These cost nothing if you do them from the start.', explain: 'About 1 in 6 people live with a disability. Accessible pages also help people with a broken arm, bright sunlight or a slow connection, and they rank better on Google.', demo: 'Turn on the screen reader (Windows: Ctrl+Win+Enter for Narrator; Mac: Cmd+F5 for VoiceOver) and Tab through your page.' },
  }));

  Deck.slide(X.slide({
    title: 'Check your work: validate your HTML',
    html: `<div class="two-col" style="grid-template-columns:1fr 1.2fr;align-items:center">
      <div class="stackc">${T.bullets([
        { t: 'Open <b>validator.w3.org</b>', em: '🌐' },
        { t: 'Choose “Validate by Direct Input”, paste your file', em: '📋' },
        { t: 'Fix the first error, check again', em: '🔁' },
      ])}</div>
      <div class="val" data-step="1">
        <div class="val-h">Nu Html Checker: results</div>
        <div class="val-r err"><b>Error</b> End tag <code>p</code> seen, but there were open elements. <span>line 14</span></div>
        <div class="val-r err"><b>Error</b> An <code>img</code> element must have an <code>alt</code> attribute. <span>line 18</span></div>
        <div class="val-r warn"><b>Warning</b> Consider adding a <code>lang</code> attribute to the <code>html</code> start tag. <span>line 2</span></div>
      </div>
    </div>`,
    notes: { time: '2 min', say: 'Steps, then click for a typical result.', explain: 'Fix errors top to bottom: one missing closing tag often causes several errors below it. A clean result means every browser reads your page the same way.', demo: 'Paste your Lab 1 file into the validator after the lab.', next: 'Two quick checks.' },
  }));

  Deck.slide(T.check({
    question: 'You are adding the main menu links of a site. Which tag wraps them?',
    character: { name: 'thinking', h: 280 },
    options: ['&lt;div class="menu"&gt;', '&lt;nav&gt;', '&lt;menu-links&gt;', '&lt;header&gt; only'],
    correct: 1, answer: '&lt;nav&gt; tells browsers and screen readers “this is the main navigation”.', trap: 'inventing tags like &lt;menu-links&gt;: browsers do not know them.',
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'A <nav> often sits inside the <header>, so D is half right.' },
  }));

  Deck.slide(T.check({
    question: 'Where does the &lt;title&gt; tag belong?',
    options: ['Inside &lt;header&gt;', 'Inside &lt;body&gt;, at the top', 'Inside &lt;head&gt;', 'Inside &lt;h1&gt;'],
    correct: 2, answer: '&lt;title&gt; is information about the page, so it lives in &lt;head&gt; and shows on the browser tab.', trap: 'mixing up &lt;head&gt; (page info) with &lt;header&gt; (the visible top of the page).',
    character: { name: 'chin', h: 280 },
    notes: { time: '1 min', say: 'This one catches almost everyone once.', explain: 'head = invisible information. header = a visible region inside body.' },
  }));

  Deck.slide(T.lab({
    title: 'Lab 1: build a sign-up page with HTML only',
    goal: 'A complete, semantic sign-up page that works with a keyboard. No CSS yet: Lab 2 styles this same page.',
    steps: [
      { phase: 'Structure', h: 'Create signup.html', d: 'type ! then Tab for the skeleton' },
      { phase: 'Structure', h: 'Add header, nav, main, footer', d: 'site name in an h1 inside header' },
      { phase: 'Content', h: 'Write an intro paragraph and an image', d: 'remember alt' },
      { phase: 'Form', h: 'Name, email, password, date of birth', d: 'every input has a label and a name' },
      { phase: 'Form', h: 'Radio group for track, dropdown for city', d: 'radios share one name' },
      { phase: 'Form', h: 'Checkbox “I agree” and a submit button', d: 'make email required' },
      { h: 'Can you fill the whole form with only the Tab key?', d: 'If not, which label or input is missing?', check: true },
    ],
    notes: { time: '30 min', say: 'Walk through the brief, then 25 minutes of building.', explain: 'Walk around and check label for/id pairs, name attributes, and one main. Fast finishers: validate at validator.w3.org and fix every error.', expect: 'Common bugs: radios with different names, labels not linked, h1 used for size.' },
  }));

  /* ============================================================ 6 · CSS */
  Deck.chapter({ title: 'CSS: make it look good' });
  Deck.slide(T.opener({ question: 'The walls are up. Time to paint the house.',
    notes: { time: '30 s', say: 'Part 6: CSS, Cascading Style Sheets.' } }));

  Deck.slide(X.slide({
    title: 'Anatomy of a CSS rule',
    html: `<div class="anat">
      <div class="seg tag"><div class="cd">h1</div><div class="lb">selector<br>(which elements)</div></div>
      <div class="seg txt"><div class="cd"> { </div><div class="lb">&nbsp;</div></div>
      <div class="seg at" data-step="1"><div class="cd">color</div><div class="lb">property<br>(what to change)</div></div>
      <div class="seg txt" data-step="1"><div class="cd">: </div><div class="lb">&nbsp;</div></div>
      <div class="seg val" data-step="2"><div class="cd">navy</div><div class="lb">value<br>(change it to)</div></div>
      <div class="seg txt" data-step="2"><div class="cd">; }</div><div class="lb">end each line<br>with ;</div></div>
    </div>
    <p class="anat-cap" data-step="3"><b>property: value;</b> is one <b>declaration</b>. A rule can hold many.</p>`,
    notes: { time: '3 min', say: 'Selector, property, value: one click each.', explain: 'CSS = Cascading Style Sheets. “Cascading” means rules flow down and combine; when two rules disagree there are fixed rules for who wins (coming up).', mis: 'Missing semicolon: the next declaration silently stops working. Missing brace: everything after breaks.' },
  }));

  const styledCss = 'body {\n  font-family: Arial, sans-serif;\n  background: #F6F7F9;\n  color: #14213D;\n}\nh1 { color: #2563EB; }\nh2 { color: #965B0B; }\np  { line-height: 1.6; }\nem { color: #C81E1E; }\nimg { border-radius: 16px; }';
  Deck.slide(X.slide({
    title: 'Same HTML, plus ten lines of CSS',
    html: `<div class="pipe">
      <div class="col3"><div class="ph">Before</div>${X.preview({ url: 'notes.html', html: marked, fs: 16 })}</div>
      <div class="arw">+</div>
      <div class="col3"><div class="ph">styles.css</div>${X.code({ lang: 'css', src: styledCss, title: 'styles.css', cls: 'xs' })}</div>
      <div class="arw" data-step="1">=</div>
      <div class="col3" data-step="1"><div class="ph">After</div>${X.preview({ url: 'notes.html', html: marked, css: styledCss, fs: 16 })}</div>
    </div>`,
    notes: { time: '3 min', say: 'This is the same notes page from Part 2. Click to apply the CSS.', explain: 'Not one character of HTML changed. Separating content (HTML) from presentation (CSS) means one stylesheet can restyle a whole site.', demo: 'CSS Zen Garden (csszengarden.com): one HTML page, hundreds of completely different designs.' },
  }));

  Deck.slide(X.slide({
    title: 'Three ways to add CSS to a page',
    html: `<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:32px;height:100%">
      <div class="stackc"><div class="kicker-l">1 · Inline</div>${X.code({ lang: 'html', src: '<p style="color: red;">\n  Hello\n</p>' })}${T.callout('warn', 'Use for', 'a quick test only; hard to maintain')}</div>
      <div class="stackc" data-step="1"><div class="kicker-l">2 · Internal</div>${X.code({ lang: 'html', src: '<head>\n  <style>\n    p { color: red; }\n  </style>\n</head>' })}${T.callout('tip', 'Use for', 'a single page or a demo')}</div>
      <div class="stackc" data-step="2"><div class="kicker-l">3 · External ✓</div>${X.code({ lang: 'html', src: '<head>\n  <link rel="stylesheet"\n        href="styles.css">\n</head>' })}${T.callout('ok', 'Use for', 'real projects: one file styles every page')}</div>
    </div>`,
    notes: { time: '3 min', say: 'One way per click; the third is what we use from now on.', explain: 'External files are cached by the browser: download once, reuse on every page. Inline styles beat stylesheet rules in the cascade, which is why they cause surprises later.', demo: 'Create styles.css next to signup.html, link it, add body { background: lightyellow; }, save.' },
  }));

  Deck.slide(T.compare({
    title: 'Selectors preview: how CSS picks elements',
    cols: ['Selector', 'Picks', 'Example'],
    rows: [
      ['<code>p</code>', 'every &lt;p&gt; (element)', '<code>p { line-height: 1.6; }</code>'],
      ['<code>.note</code>', 'every element with class="note"', '<code>.note { color: gray; }</code>'],
      ['<code>#intro</code>', 'the one element with id="intro"', '<code>#intro { font-size: 24px; }</code>'],
      ['<code>h1, h2</code>', 'both h1 and h2 (group)', '<code>h1, h2 { color: navy; }</code>'],
      ['<code>nav a</code>', 'links inside a nav (descendant)', '<code>nav a { color: white; }</code>'],
    ],
    reveal: true,
    statement: 'Five basics first. Next: see them work, then the more powerful ones.',
    notes: { time: '3 min', say: 'One row per click.', explain: 'A class can be used on many elements and one element can have many classes (class="note big"). An id must be unique on the page. Prefer classes for styling.', mis: 'Forgetting the dot: note { } looks for a <note> tag, which does not exist.' },
  }));

  Deck.slide(X.slide({
    title: 'Selectors in action: element, class and id',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: '<h1 id="title">Cricket Live</h1>\n<p>India 287/4</p>\n<p class="note">Rain expected</p>\n<p class="note big">Match resumes 2 pm</p>', title: 'index.html', cls: 'xs' })}${X.code({ lang: 'css', src: 'p { color: #374151; }\n.note { color: #C2410C; }\n.big { font-size: 28px; }\n#title { color: #2563EB; }', title: 'styles.css', cls: 'xs' })}</div>
      <div class="stackc">${X.preview({ url: 'index.html', html: '<h1 id="title">Cricket Live</h1>\n<p>India 287/4</p>\n<p class="note">Rain expected</p>\n<p class="note big">Match resumes 2 pm</p>', css: 'p { color: #374151; } .note { color: #C2410C; } .big { font-size: 28px; } #title { color: #2563EB; }', step: 1, fs: 21, h: 300 })}
        ${T.callout('tip', 'Notice', 'One element can have <b>two classes</b>: <code>class="note big"</code> gets both rules.', 2)}</div>
    </div>`,
    notes: { time: '3 min', say: 'Read the CSS top to bottom, ask which line each rule will change, then click.', explain: 'Element selectors are broad, classes are reusable labels, ids are unique. The last paragraph is orange (from .note) and big (from .big).', ask: 'Why is “Rain expected” orange and not grey, when p also sets a colour?', expect: 'The class selector is more specific than the element selector.' },
  }));

  Deck.slide(X.slide({
    title: 'Combinators: select by family relationship',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'css', src: 'nav a { color: white; background: #14213D; padding: 4px 10px; }\narticle > p { color: #15803D; }\nh2 + p { font-weight: 700; }\nh2 ~ p { font-style: italic; }', title: 'styles.css', cls: 'xs' })}
        <div class="sel-key">${['<code>A B</code> descendant: B anywhere inside A', '<code>A &gt; B</code> child: B directly inside A', '<code>A + B</code> the B right after A', '<code>A ~ B</code> every B after A, same parent'].map((t, i) => `<div data-step="${i + 2}">${t}</div>`).join('')}</div></div>
      ${X.preview({ url: 'index.html', html: '<nav>\n  <a href="#">Scores</a>\n  <a href="#">News</a>\n</nav>\n<article>\n  <h2>Match report</h2>\n  <p>First paragraph</p>\n  <p>Second paragraph</p>\n  <div><p>Quote in a box</p></div>\n</article>', css: 'nav a { color: white; background: #14213D; padding: 4px 10px; } article > p { color: #15803D; } h2 + p { font-weight: 700; } h2 ~ p { font-style: italic; }', step: 1, fs: 21 })}
    </div>`,
    notes: { time: '4 min', say: 'Click for the result, then one combinator per click; point at the matching lines in the preview.', explain: 'The quote in the box is not green: it is a grandchild, and > only reaches direct children. Only the first paragraph is bold: + picks just the next sibling. Both paragraphs are italic: ~ picks all later siblings.', mis: 'Thinking a space means nothing. "nav a" (with a space) and "nava" are completely different.' },
  }));

  Deck.slide(X.slide({
    title: 'Attribute selectors: select by what is in the tag',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: '<a href="https://mdn.dev">MDN</a>\n<a href="page.html">Local page</a>\n<input type="text" placeholder="Name">\n<input type="email" placeholder="Email">', title: 'index.html', cls: 'xs' })}${X.code({ lang: 'css', src: 'a[href^="https"] { color: #15803D; }\na[href$=".html"] { color: #C2410C; }\ninput[type="email"] { border: 2px solid #2563EB; }', title: 'styles.css', cls: 'xs' })}</div>
      <div class="stackc">${X.preview({ url: 'index.html', html: '<a href="https://mdn.dev">MDN</a><br><a href="page.html">Local page</a><br><input type="text" placeholder="Name"><br><input type="email" placeholder="Email">', css: 'a[href^="https"] { color: #15803D; } a[href$=".html"] { color: #C2410C; } input[type="email"] { border: 2px solid #2563EB; } input{font:inherit;margin:6px 0;padding:4px 8px}', step: 1, fs: 21, h: 260 })}
        ${T.callout('tip', 'Read it like this', '<code>[type="email"]</code> equals · <code>^=</code> starts with · <code>$=</code> ends with · <code>*=</code> contains', 2)}</div>
    </div>`,
    notes: { time: '3 min', say: 'Click for the result, click for the four operators.', explain: 'Attribute selectors are perfect for forms (style every email box) and links (mark external links). They need no extra classes in the HTML.', demo: 'Add a[href*="google"] { font-weight: bold; } and a Google link.' },
  }));

  Deck.slide(X.slide({
    title: 'Pseudo-classes: select by state or position',
    html: `<div class="two-col">
      ${X.code({ lang: 'css', src: 'button:hover { background: #2563EB; color: white; }\ninput:focus { outline: 3px solid #F59E0B; }\nli:first-child { font-weight: 700; }\nli:nth-child(even) { background: #EFF6FF; }\nli:last-child { color: #C81E1E; }', title: 'styles.css', cls: 'xs' })}
      <div class="stackc">${X.preview({ url: 'index.html', html: '<button>Hover me</button>\n<input placeholder="Click to focus">\n<ul>\n  <li>One</li><li>Two</li><li>Three</li>\n  <li>Four</li><li>Five</li>\n</ul>', css: 'button:hover { background: #2563EB; color: white; } input:focus { outline: 3px solid #F59E0B; } li:first-child { font-weight: 700; } li:nth-child(even) { background: #EFF6FF; } li:last-child { color: #C81E1E; } button,input{font:inherit;padding:6px 12px;margin:4px 0;display:block}', step: 1, fs: 20, h: 330, interactive: true })}
        ${T.callout('tip', 'Try it', 'Hover the button and click the input in the preview. Pseudo-classes start with <b>one colon</b>.', 2)}</div>
    </div>`,
    notes: { time: '4 min', say: 'Click for the live preview, then let someone hover and click.', explain: ':hover = mouse over it; :focus = selected with click or Tab (keep it visible for keyboard users); :first-child, :last-child, :nth-child(even) or (3) or (2n+1) = position among siblings. Zebra-striped tables use :nth-child(even).', mis: 'Putting a space before the colon: "li :first-child" means something different from "li:first-child".' },
  }));

  Deck.slide(X.slide({
    title: 'Pseudo-elements: style a part, or add content',
    html: `<div class="two-col">
      ${X.code({ lang: 'css', src: '.intro::first-letter {\n  font-size: 48px; color: #2563EB; float: left;\n  margin-right: 6px;\n}\n.tip::before { content: "💡 "; }\n.tip::after { content: " (important)"; color: #C81E1E; }', title: 'styles.css', cls: 'xs' })}
      <div class="stackc">${X.preview({ url: 'index.html', html: '<p class="intro">Cricket is played by two teams of eleven.</p>\n<p class="tip">Bring water to the stadium.</p>', css: '.intro::first-letter {   font-size: 48px; color: #2563EB; float: left;   margin-right: 6px; } .tip::before { content: "💡 "; } .tip::after { content: " (important)"; color: #C81E1E; }', step: 1, fs: 22, h: 260 })}
        ${T.callout('tip', 'Two colons', '<code>::first-letter</code>, <code>::first-line</code>, <code>::before</code>, <code>::after</code>, <code>::placeholder</code>. Before and after need <code>content</code>.', 2)}</div>
    </div>`,
    notes: { time: '3 min', say: 'Click for the result. Nothing in the HTML changed.', explain: 'A pseudo-class picks a whole element in a state (:hover). A pseudo-element picks a part of an element, or creates a fake one (::before). Text added with content is decoration only: screen readers may skip it, so never put important information there.' },
  }));

  Deck.slide(T.check({
    question: 'Which selector styles only the <b>links inside the nav</b>, and nothing else?',
    options: ['<code>nav, a</code>', '<code>nav a</code>', '<code>a.nav</code>', '<code>#nav-a</code>'],
    correct: 1, answer: '<code>nav a</code>: the space means “a anywhere inside nav”.', trap: '<code>nav, a</code> with a comma styles every nav AND every link on the page.',
    character: { name: 'thinking', h: 280 },
    notes: { time: '1 min', say: 'Hands up for A to D, then click.', explain: 'a.nav means a link with class="nav". #nav-a means an element with that id.' },
  }));

  Deck.slide(T.ladder({
    title: 'When two rules disagree, who wins?',
    rungs: [
      { h: 'Browser defaults', d: 'h1 is big and bold before you write anything', like: 'weakest' },
      { h: 'Later rule wins', d: 'same selector twice: the last one counts' },
      { h: 'More specific wins', d: '#id beats .class beats tag' },
      { h: 'Inline style=""', d: 'beats every stylesheet rule' },
      { h: '!important', d: 'beats everything; avoid it', like: 'strongest' },
    ],
    notes: { time: '4 min', say: 'Climb from the bottom, one rung per click.', explain: 'This is the cascade. Specificity is counted as (ids, classes, tags): #nav a = (1,0,1) beats .menu a = (0,1,1). Tomorrow we go deep on selectors.', mis: 'Using !important to “fix” a style: it starts an arms race of more !important rules.' },
  }));

  Deck.slide(T.ladder({
    title: 'Going deeper: how specificity is counted',
    rungs: [
      { h: 'Element', d: 'p, h1, ::before', like: '0-0-1' },
      { h: 'Class', d: '.note, [type], :hover', like: '0-1-0' },
      { h: 'ID', d: '#title', like: '1-0-0' },
      { h: 'Inline style', d: 'style="…" in the tag', like: 'beats all' },
      { h: '!important', d: 'emergency only', like: 'avoid' },
    ],
    notes: { time: '3 min', say: 'Climb one rung per click.', explain: 'Count ids, then classes, then elements: "nav .link" = 0-1-1 beats ".link" = 0-1-0. If it is a tie, the rule written later wins. !important breaks the normal order and makes CSS hard to maintain.', ask: 'Which wins: "#menu a" or ".nav .item a"?', expect: '#menu a (1-0-1 beats 0-2-1).' },
  }));

  Deck.slide(T.check({
    question: '<code>p { color: red; }</code><br><code>.note { color: green; }</code><br><code>#intro { color: blue; }</code><br>What colour is <code>&lt;p id="intro" class="note"&gt;</code>?',
    options: ['Red', 'Green', 'Blue', 'A mix of all three'],
    correct: 2, answer: 'Blue: an id selector is more specific than a class or a tag.', trap: 'thinking the order in the file decides; order only matters when specificity is equal.',
    character: { name: 'thinking', h: 260 },
    notes: { time: '2 min', say: 'Let them argue for a minute before revealing.', demo: 'Paste it into a page and inspect the <p> in DevTools: the losing rules are shown crossed out in the Styles panel.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Colours and units: the values you will type most',
    cols: 2,
    groups: [
      { h: 'Colours', rows: [['red', 'a named colour (about 140 names)'], ['#2563EB', 'hex: red, green, blue in pairs'], ['rgb(37, 99, 235)', 'red, green, blue from 0 to 255'], ['rgb(0 0 0 / 50%)', 'black at half transparency'], ['hsl(220 80% 50%)', 'hue, saturation, lightness']] },
      { h: 'Sizes', rows: [['16px', 'pixels: fixed'], ['50%', 'half of the parent'], ['1.5rem', '× the page base font (16px → 24px)'], ['2em', '× this element’s own font size'], ['100vw, 100vh', 'full width / height of the screen']] },
    ],
    notes: { time: '3 min', say: 'Reference slide.', explain: 'Use rem for font sizes so users who set a bigger default font get bigger text. Use % and max-width for layout widths so pages bend on small screens.', demo: 'VS Code shows a colour square next to every colour value; click it for a colour picker.' },
  }));

  Deck.slide(X.slide({
    title: 'Inheritance: children copy some styles from parents',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: '<body>\n  <h1>Cricket Live</h1>\n  <p>India 287/4</p>\n  <p class="box">Kohli 112*</p>\n</body>', title: 'index.html' })}${X.code({ lang: 'css', src: 'body {\n  color: #14213D;\n  font-family: Georgia, serif;\n}\n.box {\n  border: 2px solid #2563EB;\n}', title: 'styles.css' })}</div>
      <div class="stackc">${X.preview({ url: 'index.html', html: '  <h1>Cricket Live</h1>\n  <p>India 287/4</p>\n  <p class="box">Kohli 112*</p>', css: 'body {   color: #14213D;   font-family: Georgia, serif; } .box {   border: 2px solid #2563EB; }', step: 1, fs: 22, h: 300 })}
        ${T.callout('tip', 'Rule of thumb', '<b>Text</b> styles are inherited: color, font, line-height.<br><b>Box</b> styles are not: border, margin, padding, background.', 2)}</div>
    </div>`,
    notes: { time: '3 min', say: 'We styled only body, yet h1 and both paragraphs changed. Click for the rule.', explain: 'Inheritance is why we set font-family once on body instead of on every tag. The border on .box did not pass to anything else, and h1 kept its own size because the browser stylesheet sets it.', demo: 'Add border to body instead: only the body gets a border, the children do not.' },
  }));

  const fontH = '<h1>Cricket Live</h1>\n<p class="lead">India 287/4 at stumps</p>\n<p>Kohli scored a century.</p>';
  const fontC = 'body {\n  font-family: "Segoe UI", Arial, sans-serif;\n  line-height: 1.6;\n}\nh1 { font-size: 40px; letter-spacing: 1px; }\n.lead {\n  font-size: 24px;\n  font-weight: 700;\n  text-align: center;\n}\np { text-decoration: underline dotted; }';
  Deck.slide(X.slide({
    title: 'Text and fonts: the properties that make text readable',
    html: `<div class="two-col">${X.code({ lang: 'css', src: fontC, title: 'styles.css', cls: 'xs' })}
      ${X.preview({ url: 'index.html', html: fontH, css: fontC, step: 1, fs: 20 })}</div>`,
    notes: { time: '3 min', say: 'Read each property out loud, then click for the result.', explain: 'font-family is a list: the browser uses the first font the computer has, and the generic name (sans-serif, serif, monospace) is the safety net. line-height 1.5 to 1.7 makes paragraphs much easier to read. font-weight: 400 = normal, 700 = bold.', demo: 'Change sans-serif to monospace and watch every font change.' },
  }));

  Deck.slide(X.slide({
    title: 'The box model: every element is a box in a box',
    html: `<div class="two-col wide-r">
      <div class="bm" style="justify-content:center">
        <div class="bm-m"><div class="bm-l">margin · space outside</div>
          <div class="bm-b" data-step="1"><div class="bm-l">border · the edge</div>
            <div class="bm-p" data-step="2"><div class="bm-l">padding · space inside</div>
              <div class="bm-c" data-step="3">content</div></div></div></div>
      </div>
      <div class="stackc" style="justify-content:center">${X.code({ lang: 'css', src: '.card {\n  width: 300px;      /* content */\n  padding: 20px;     /* inside   */\n  border: 4px solid navy;\n  margin: 24px;      /* outside  */\n}', title: 'styles.css', cls: 'big', step: 4 })}
      ${T.callout('tip', 'Picture frame', 'painting = content, mount = padding, frame = border, wall space = margin', 5)}</div>
    </div>`,
    notes: { time: '4 min', say: 'Outside in: margin, border, padding, content. Then the code, then the analogy.', demo: 'F12 › Elements › Computed tab shows this exact diagram for any element, with real numbers.', explain: 'padding: 10px 20px means top/bottom 10, left/right 20. Four values go clockwise from the top: top right bottom left.' },
  }));

  const bmCss = '.a, .b {\n  width: 300px;\n  padding: 20px;\n  border: 5px solid #2563EB;\n  margin-bottom: 12px;\n}\n.b { box-sizing: border-box; }';
  Deck.slide(X.slide({
    title: 'Going deeper: the width trap and box-sizing',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'css', src: bmCss, title: 'styles.css', mark: [6] })}
        ${T.stats({ items: [{ v: '350px', l: '.a: 300 + 2×20 + 2×5', kind: 'fail' }, { v: '300px', l: '.b: border-box', kind: 'ok' }] }).html || ''}</div>
      ${X.preview({ url: 'box.html', html: '<div class="a">.a width: 300px</div><div class="b">.b width: 300px + border-box</div><div style="width:300px;border-top:3px dashed #C81E1E;padding-top:4px;color:#C81E1E">300px ruler</div>', css: bmCss + '\nbody{font-family:Arial}', fs: 18, step: 1 })}
    </div>`,
    notes: { time: '3 min', say: 'Click to see both boxes against a 300px ruler.', explain: 'By default width means the content only, so padding and border are added on top: 300 + 40 + 10 = 350. box-sizing: border-box makes width include padding and border. Most projects start with *, *::before, *::after { box-sizing: border-box; }.', mis: '“I set width 300 but it is 350 wide.” This is why.' },
  }));

  Deck.slide(X.slide({
    title: 'display: block, inline, inline-block, none',
    html: `<div class="two-col">
      <div class="stackc">${X.code({ lang: 'html', src: '<span class="b">span: inline</span>\n<span class="b">span: inline</span>\n<div class="b">div: block</div>\n<span class="b ib">inline-block</span>\n<span class="b ib">inline-block</span>\n<p class="b hide">display: none</p>', title: 'display.html', cls: 'xs' })}${X.code({ lang: 'css', src: '.b { border: 2px solid #2563EB;\n     padding: 6px; margin: 4px; }\n.ib { display: inline-block;\n      width: 160px; }\n.hide { display: none; }', title: 'styles.css', cls: 'xs' })}</div>
      <div class="stackc">${X.preview({ url: 'display.html', html: '<span class="b">span: inline</span>\n<span class="b">span: inline</span>\n<div class="b">div: block</div>\n<span class="b ib">inline-block</span>\n<span class="b ib">inline-block</span>\n<p class="b hide">display: none</p>', css: '.b { border: 2px solid #2563EB;      padding: 6px; margin: 4px; } .ib { display: inline-block;       width: 160px; } .hide { display: none; }', step: 1, fs: 20, h: 300 })}
        ${T.callout('tip', 'Remember', '<b>block</b>: new line, full width · <b>inline</b>: flows in text, width ignored · <b>inline-block</b>: flows, but width works · <b>none</b>: gone', 2)}</div>
    </div>`,
    notes: { time: '3 min', say: 'Code, click for the result, click for the summary.', explain: 'display changes how a box behaves without changing what the element means. Navigation menus often turn li elements into inline-block or use flex. display:none removes the element completely; visibility:hidden keeps its space.', next: 'One more display value is the most useful of all: flex.' },
  }));

  const flexH = '<div class="hero">\n  <div class="card">Centred!</div>\n</div>';
  const flexC = '.hero {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 220px;\n  background: #EFF6FF;\n}\n.card { padding: 20px 40px;\n  background: white; border-radius: 12px; }';
  Deck.slide(X.slide({
    title: 'Going deeper: centring with Flexbox (a sneak peek)',
    html: `<div class="two-col">${X.code({ lang: 'css', src: flexC, title: 'styles.css', mark: [1, 2, 3] })}
      <div class="stackc">${X.preview({ url: 'index.html', html: flexH, css: flexC + ' .card{font-size:28px;font-weight:700}', step: 1, fs: 20, h: 300 })}
        ${T.callout('tip', 'Three lines', '<b>display: flex</b> on the parent, then <b>justify-content</b> (left-right) and <b>align-items</b> (top-bottom).', 2)}</div></div>`,
    notes: { time: '3 min', say: 'Point at the three marked lines, click for the result.', explain: '“How do I centre a div?” was the most famous CSS question for 20 years. Flexbox solved it. Tomorrow (CSS3) we cover flex properly: direction, wrap, gap.', demo: 'Change justify-content to flex-end, then space-between with two cards.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'CSS properties you will use every day',
    cols: 2,
    groups: [
      { h: 'Text', rows: [['color', 'text colour'], ['font-family', 'Arial, sans-serif'], ['font-size', '1.25rem'], ['font-weight', '400 normal, 700 bold'], ['text-align', 'left, center, right'], ['line-height', '1.5 (space between lines)']] },
      { h: 'Box', rows: [['width / max-width', '100%, 600px'], ['padding / margin', 'space inside / outside'], ['border', '2px solid #ccc'], ['border-radius', 'rounded corners'], ['background', 'colour or image'], ['display', 'block, inline, none']] },
    ],
    notes: { time: '3 min', say: 'Reference slide for Lab 2.', explain: 'margin: 0 auto on a block with a max-width centres it horizontally: the most used centring trick before Flexbox (tomorrow).', demo: 'In DevTools you can tick properties on and off in the Styles panel to see what each one does.' },
  }));

  Deck.slide(T.bulletsSlide({
    title: 'Debug CSS live with DevTools',
    items: [
      { t: 'Right-click the element › Inspect', sub: 'the Styles pane shows every rule that touches it', em: '🔍' },
      { t: 'Untick a checkbox to switch a rule off', sub: 'or click a value and type a new one: instant preview', em: '☑️' },
      { t: 'Crossed-out rule = it lost the cascade', sub: 'a more specific or later rule won', em: '❌' },
      { t: 'The box-model diagram at the bottom', sub: 'margin, border, padding and size, with real numbers', em: '📦' },
    ],
    character: { name: 'person-laptop', h: 290 },
    notes: { time: '3 min', say: 'One tip per click, then show each one live on the Lab 1 page.', explain: 'Changes in DevTools are not saved. Experiment there, then copy the winning values into styles.css.', demo: 'Inspect the h1, change its color in the Styles pane, then untick font-size.' },
  }));

  Deck.slide(T.bulletsSlide({
    title: '“My CSS is not working!” Check these first',
    items: [
      { t: 'Is the file linked?', sub: '<code>&lt;link rel="stylesheet" href="styles.css"&gt;</code>, with the right path', em: '🔗', kind: 'fail' },
      { t: 'Is the file saved?', sub: 'a white dot on the VS Code tab means unsaved', em: '💾', kind: 'fail' },
      { t: 'Typo or missing ; or }', sub: 'one missing } breaks every rule after it', em: '⌨️', kind: 'fail' },
      { t: 'Does the selector match?', sub: '.note needs class="note"; #intro needs id="intro"', em: '🎯', kind: 'fail' },
      { t: 'Is a stronger rule winning?', sub: 'Inspect: look for your rule crossed out', em: '🥊', kind: 'fail' },
    ],
    notes: { time: '2 min', say: 'One cause per click. This list solves almost every beginner CSS problem.', explain: 'Teach them to check in this order: linked, saved, typed right, matching, winning.', next: 'Pages must also work on phones.' },
  }));

  Deck.slide(X.slide({
    title: 'Responsive design: one page, every screen',
    html: `<div class="devs">
      <div><div class="dev" style="width:190px;height:330px"><div class="hd"></div><div class="rw" style="flex-direction:column"><div class="bx"></div><div class="bx"></div><div class="bx"></div></div></div><div class="dev-n">Phone · 1 column</div></div>
      <div data-step="1"><div class="dev" style="width:340px;height:300px"><div class="hd"></div><div class="rw"><div class="bx"></div><div class="bx"></div></div><div class="rw"><div class="bx"></div></div></div><div class="dev-n">Tablet · 2 columns</div></div>
      <div data-step="2"><div class="dev" style="width:540px;height:300px"><div class="hd"></div><div class="rw"><div class="bx"></div><div class="bx"></div><div class="bx"></div></div></div><div class="dev-n">Laptop · 3 columns</div></div>
    </div>
    <div class="pill-row" style="justify-content:center;margin-top:44px" data-step="3"><span class="pill">meta viewport</span><span class="pill">% and max-width</span><span class="pill">img { max-width: 100% }</span><span class="pill">@media (tomorrow)</span></div>`,
    notes: { time: '3 min', say: 'Same HTML on three screens. Click through, then the four tools.', explain: 'More than half of web traffic is on phones. Design mobile first: one column, then add columns as the screen grows.', next: 'What those four tools look like in code.' },
  }));

  const respHtml = '<h1>Shoe Shop</h1>\n<img src="img/photo.svg" alt="Hills">\n<p class="box">Free delivery today</p>';
  const respCss = '.wrap { max-width: 900px; margin: 0 auto; }\nimg   { max-width: 100%; }\n.box  { padding: 12px; background: #EEF3FE; }\n\n@media (max-width: 360px) {\n  h1   { font-size: 24px; }\n  .box { background: #FBF4E6; }\n}';
  Deck.slide(X.slide({
    title: 'Responsive in code: the same page at two widths',
    html: `<div class="two-col wide-l">
      <div class="stackc">${X.code({ lang: 'html', src: '<meta name="viewport"\n      content="width=device-width, initial-scale=1">', title: 'in &lt;head&gt;' })}${X.code({ lang: 'css', src: respCss, title: 'styles.css', mark: [4, 5, 6, 7] })}</div>
      <div style="display:flex;gap:20px;align-items:flex-end;height:100%" data-step="1">
        <div style="width:230px;height:100%;display:flex;flex-direction:column">${X.preview({ url: 'phone', html: respHtml, css: respCss, fs: 16, cls: 'grow' })}<p class="note" style="text-align:center">under 360px</p></div>
        <div style="flex:1;height:100%;display:flex;flex-direction:column">${X.preview({ url: 'laptop', html: respHtml, css: respCss, fs: 16, cls: 'grow' })}<p class="note" style="text-align:center">wider</p></div>
      </div>
    </div>`,
    notes: { time: '4 min', say: 'Same HTML and CSS in both windows; only the width differs. Notice the heading size and the box colour.', explain: 'max-width: 100% stops images overflowing small screens. @media applies rules only when the condition is true; tomorrow we use it for real layouts with Flexbox and Grid.', demo: 'DevTools › device toolbar (Ctrl+Shift+M) previews your page as a phone.' },
  }));



  Deck.slide(T.lab({
    title: 'Lab 2: style your sign-up page',
    goal: 'Turn Lab 1’s plain page into a clean, centred card that also works on a phone.',
    steps: [
      { phase: 'Set up', h: 'Create styles.css and link it', d: 'in the head of signup.html' },
      { phase: 'Base', h: 'Font, text colour, page background', d: 'on body' },
      { phase: 'Layout', h: 'Centre main: max-width 480px; margin 0 auto', d: 'add padding' },
      { phase: 'Layout', h: 'Make main a white card', d: 'background, border, border-radius' },
      { phase: 'Form', h: 'Inputs: display block, width 100%, padding', d: 'add box-sizing: border-box' },
      { phase: 'Form', h: 'Style the button', d: 'colour, padding, rounded corners' },
      { h: 'Does it still look right at phone width?', d: 'Check with DevTools device toolbar (Ctrl+Shift+M).', check: true },
    ],
    notes: { time: '40 min', say: 'Brief, then 35 minutes of styling.', explain: 'Push them to use DevTools to experiment live, then copy the winning values into styles.css.', expect: 'Inputs overflowing the card (missing box-sizing), link tag pointing to the wrong path, CSS saved but page not refreshed.' },
  }));

  /* ============================================================ 7 · WRAP-UP */
  Deck.chapter({ title: 'Wrap-up' });

  Deck.slide(T.cheatsheet({
    title: 'Day 1 cheat sheet (1 of 2): HTML',
    cols: 3,
    groups: [
      { h: 'Page skeleton', rows: [['<!DOCTYPE html>', 'modern HTML'], ['<html lang="en">', 'the root'], ['<head>', 'info: title, meta, CSS'], ['<body>', 'everything you see']] },
      { h: 'Text and content', rows: [['<h1>…<h6>', 'headings in order'], ['<p>', 'paragraph'], ['<a href="">', 'link'], ['<img src="" alt="">', 'image'], ['<ul><li>', 'list']] },
      { h: 'Meaning and forms', rows: [['<header> <nav> <main>', 'page regions'], ['<section> <article>', 'parts and stand-alone items'], ['<label for="">', 'names an input'], ['<input name="">', 'a box to fill']] },
    ],
    notes: { time: '2 min', say: 'Reference slide: take a photo of it. Everything we used today on one page.', explain: 'MDN (developer.mozilla.org) is the best free reference for every tag and property.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Day 1 cheat sheet (2 of 2): CSS',
    cols: 2,
    groups: [
      { h: 'Selectors', rows: [['nav a', 'descendant'], ['ul > li', 'direct child'], ['a:hover', 'state'], ['[type="email"]', 'attribute'], ['p::first-letter', 'part of it']] },
      { h: 'CSS rule', rows: [['p { color: red; }', 'selector { property: value; }'], ['.note / #intro', 'class / id'], ['<link rel="stylesheet">', 'connect styles.css']] },
      { h: 'Box model', rows: [['margin', 'space outside'], ['border', 'the edge'], ['padding', 'space inside'], ['box-sizing: border-box', 'width includes all']] },
    ],
    notes: { time: '2 min', say: 'Second reference slide: the CSS we used today.', explain: 'Selectors in more depth tomorrow (Wednesday).' },
  }));

  Deck.slide(T.faq({
    title: 'Questions you may have',
    items: [
      { q: 'Do I have to memorise all the tags?', a: 'No. About 30 tags cover 95% of pages. Look the rest up on MDN; professionals do it every day.' },
      { q: 'Is HTML a programming language?', a: 'No, it is a markup language: it describes content. Logic comes with JavaScript on Thursday.' },
      { q: 'HTML or HTML5: which am I learning?', a: 'The same thing. HTML5 is just the name of modern HTML, and &lt;!DOCTYPE html&gt; switches it on.' },
      { q: 'Will Angular replace all this?', a: 'No. Angular templates are HTML and its components are styled with CSS. Everything today carries straight over.' },
    ],
    notes: { time: '3 min', say: 'Show each question, ask the room first, then click for the answer.', explain: 'Use leftover time for the group’s own questions.' },
  }));


  Deck.slide(T.terminology({ title: 'Words you learned today',
    terms: ['Client', 'Server', 'Hypertext', 'Element', 'Attribute', 'DOM', 'Semantic HTML', 'Box model'], cols: 4,
    notes: { time: '3 min', say: 'One term per click; ask someone to explain each before revealing.', explain: 'Press G any time for the full glossary.' } }));

  Deck.slide(T.summary({
    items: [
      { h: 'Browser asks, server answers' },
      { h: 'Plain text has no meaning; tags add it' },
      { h: 'Head = page info, body = what people see' },
      { h: 'Pick tags by meaning: semantic HTML' },
      { h: 'CSS rule = selector + property: value' },
      { h: 'Every element is a box' },
    ],
    next: { label: 'Tomorrow', title: 'CSS selectors and CSS3', text: 'Selectors, Flexbox, Grid, animations, variables and media queries.' },
    notes: { time: '3 min', say: 'Six takeaways, one per click, then tomorrow.', explain: 'Homework: finish Lab 2 and add a second page (about.html) linked from the nav.' },
  }));

  Deck.slide(T.end({ kicker: 'Day 1 complete', title: 'Questions?', lead: 'Tomorrow: CSS selectors, Flexbox and Grid', character: { name: 'hand-up', h: 300 },
    notes: { time: '—', say: 'Take questions; park deep ones for tomorrow.' } }));
})();

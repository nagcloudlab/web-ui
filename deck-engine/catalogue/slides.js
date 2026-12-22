/* Template catalogue — every template once, written in the house style:
   one idea per slide · few words · bullets on click · detail lives in the speaker notes.
   Data is synthetic (fictional NBank). Copy any block to start a new slide. */
(function () {
  'use strict';
  Deck.config({
    course: 'Cloud & AI Operations', session: 'Template catalogue', title: 'Deck engine · template catalogue',
    sessions: [{ id: 'catalogue', label: 'Template catalogue', href: 'index.html' }], sessionId: 'catalogue',
  });

  /* ============================================================ 1 · OPENING */
  Deck.chapter({ title: 'Opening' });

  Deck.slide(T.title({
    kicker: 'Week 1 · Session 1',
    title: 'AI-native<br>operations',
    sub: 'What changes when the service you run starts generating answers.',
    character: { name: 'presenting', h: 380 },
    notes: { time: '1 min', say: 'Welcome. Today: what changes when a service generates answers.', next: 'Today’s plan.' },
  }));

  Deck.slide(T.agenda({
    title: 'Today’s plan',
    items: [
      { h: 'An incident nobody saw', now: true },
      { h: 'How an AI service answers' },
      { h: 'New signals to watch' },
      { h: 'Diagnose and decide' },
      { h: 'Wrap-up and lab brief' },
    ],
    character: { name: 'whiteboard', h: 330 },
    notes: { time: '1 min', say: 'Five blocks. We start with a story, not a definition.', next: 'One sentence to remember.' },
  }));

  Deck.slide(T.statement({
    big: 'An AI service can be up, fast — and wrong.', sub: 'Today is about seeing the third one.', subStep: 1,
    character: { name: 'moody', h: 330 },
    notes: { time: '30 s', say: 'Pause on this. Then click.', explain: 'Availability and latency are transport signals; correctness needs its own evidence.' },
  }));

  Deck.slide(T.stats({
    title: 'Monday, 10:02 — every classic signal is green',
    items: [
      { v: '99.98%', l: 'Availability', kind: 'ok' },
      { v: '205 ms', l: 'Latency p95', kind: 'ok' },
      { v: '0.79', l: 'Grounded answers', d: 'was 0.96', kind: 'fail' },
    ],
    notes: { time: '2 min', say: 'Click through. The third number is the one nobody watched.', ask: 'Which would have paged you?', expect: 'None of them — grounding was not on a dashboard.' },
  }));

  /* ============================================================ 2 · HOW AI ANSWERS */
  Deck.chapter({ title: 'How an AI service answers' });

  Deck.slide(T.section({ icon: 'chat', title: 'How an AI service answers', sub: 'From question to streamed answer.',
    notes: { time: '15 s', say: 'Chapter 2.', next: 'The request path.' } }));

  Deck.slide(T.opener({ question: 'What happens between the question and the answer?',
    notes: { time: '15 s', say: 'Ask the question; take two guesses from the room.' } }));

  Deck.slide(T.bulletsSlide({
    title: 'An LLM in three facts',
    character: { name: 'idea', h: 320 },
    items: [
      { t: 'It predicts the next token', sub: 'one piece of text at a time', em: '🔤' },
      { t: 'It reads only what you send', sub: 'the prompt is its whole world', em: '📨' },
      { t: 'It sounds sure even when wrong', sub: 'fluency is not evidence', em: '⚠️', kind: 'fail' },
    ],
    notes: { time: '3 min', say: 'One click per fact.', explain: 'Next-token prediction explains cost (tokens), latency (generation), and hallucination (no built-in truth check).' },
  }));

  // clean diagram: one row, labels above arrows, one branch down
  const rag =
    Dg.node({ x: 0, y: 150, w: 220, h: 100, label: 'NBank app', icon: 'phone' }) +
    Dg.arrow(220, 200, 330, 200, { label: 'question' }) +
    Dg.node({ x: 330, y: 150, w: 250, h: 100, label: 'Ask NBank API', icon: 'code' }) +
    Dg.arrow(455, 250, 455, 340, { kind: 'data', both: true, label: 'search', ldx: 52, ldy: 6, step: 1 }) +
    Dg.node({ x: 330, y: 340, w: 250, h: 100, label: 'Policy index', icon: 'vector', kind: 'data', step: 1 }) +
    Dg.arrow(580, 200, 720, 200, { kind: 'ai', label: 'prompt', step: 2 }) +
    Dg.node({ x: 720, y: 150, w: 240, h: 100, label: 'LLM', icon: 'model', kind: 'ai', step: 2 }) +
    Dg.arrow(960, 200, 1090, 200, { kind: 'res', label: 'tokens', step: 3 }) +
    Dg.node({ x: 1090, y: 150, w: 240, h: 100, label: 'Answer', icon: 'chat', kind: 'ok', step: 3 });
  Deck.slide(T.diagram({
    title: 'Look it up, then answer',
    svg: Dg.svg(1330, 450, rag, { title: 'RAG request path', legend: ['req', 'data', 'ai', 'res'] }),
    notes: { time: '3 min', say: 'Three clicks: search, prompt, answer.', explain: 'Retrieval-augmented generation: the API searches the policy index and pastes the best chunks into the prompt.', mis: 'RAG does not make answers correct; it supplies evidence the model may still ignore.' },
  }));

  Deck.slide(T.process({
    title: 'One request, five steps',
    steps: [
      { h: 'Receive', d: 'question arrives', icon: '📥' },
      { h: 'Retrieve', d: 'top policy chunks', icon: '🔎', kind: 'data' },
      { h: 'Prompt', d: 'rules + chunks + question', icon: '🧾', kind: 'ai' },
      { h: 'Generate', d: 'token by token', icon: '⚙️', kind: 'ai' },
      { h: 'Check', d: 'guardrails, citation', icon: '🛡️', kind: 'ctl' },
    ],
    side: '<div class="stat" data-step="6"><div class="v">5</div><div class="l">places to measure</div><div class="d">one signal per step</div></div>',
    notes: { time: '2 min', say: 'Five clicks.', explain: 'Every step is a place to measure: retrieval hit rate, prompt tokens, TTFT, guardrail blocks.' },
  }));

  Deck.slide(T.chat({
    title: 'The answer the customer got',
    turns: [
      { who: 'Customer', text: 'What is my daily transfer limit?', side: 'q' },
      { who: 'Ask NBank', text: 'Your limit is ₹1,00,000.', side: 'a', bad: true, step: 1 },
    ],
    side: T.callout('fail', 'Policy TL-04', 'Savings accounts: ₹25,000 per day.', 2),
    notes: { time: '2 min', say: 'Click: the answer. Click: the policy.', ask: 'What would you check first?', expect: 'Whether the policy was retrieved.' },
  }));

  const N = 96, grounded = Array.from({ length: N }, (_, i) => (i < 17 ? 0.96 : i < 92 ? 0.79 : 0.96) + Math.sin(i * 1.7) * 0.006);
  Deck.slide(T.chart({
    title: 'Grounding fell at 02:04',
    charts: [Ch.line({ title: 'Grounded answers', w: 1300, h: 420, series: [{ values: grounded, kind: 'fail' }], ymin: 0.6, ymax: 1, fmt: (v) => v.toFixed(1),
      xlabels: [[0, '00:00'], [0.5, '06:00'], [1, '12:00']],
      marks: [{ at: 0.17, label: '02:04 ingest', kind: 'ctl' }, { at: 0.84, label: '10:02 ticket', kind: 'fail', step: 1 }, { at: 0.96, label: 'fix', kind: 'ok', step: 2 }] })],
    cols: 1,
    notes: { time: '2 min', say: 'Eight hours of silent failure.', explain: 'The nightly ingestion job deleted the policy chunks; nothing errored.' },
  }));

  Deck.slide(T.metrics({
    title: 'Four tiles worth a dashboard',
    tiles: [
      { l: 'Grounded answers', v: '0.79', s: 'target ≥ 0.95', kind: 'fail', spark: [0.96, 0.96, 0.95, 0.79, 0.79, 0.78, 0.79, 0.79], step: 1 },
      { l: 'TTFT p95', v: '1.2 s', s: 'target < 1.5 s', kind: 'ok', spark: [1.1, 1.2, 1.2, 1.1, 1.3, 1.2, 1.2, 1.2], step: 2 },
      { l: 'Tokens / request', v: '612', s: 'normal ≈ 1,600', kind: 'warn', spark: [1600, 1610, 1590, 620, 610, 615, 612, 612], step: 3 },
      { l: 'Cost / request', v: '₹0.42', s: 'budget ₹0.60', spark: [0.6, 0.6, 0.59, 0.42, 0.42, 0.41, 0.42, 0.42], step: 4 },
    ],
    notes: { time: '3 min', say: 'One tile per click.', explain: 'Token count dropping is a second clue: no policy text in the prompt.' },
  }));

  Deck.slide(T.code({
    title: 'What the model received',
    blocks: [
      { title: 'request.json', lang: 'json', lines: '{\n  "model": "provider-large",\n  "max_tokens": 400,\n  "stream": true,\n  "messages": [ … ]\n}' },
      { title: 'usage', lang: 'json', step: 1, lines: [{ t: '"input_tokens": 612,', cls: 'bad' }, '"output_tokens": 180'] },
    ],
    notes: { time: '2 min', say: 'Read the right block after the click.', explain: '612 input tokens where 1,600 is normal: the policy chunks were missing.' },
  }));

  /* ============================================================ 3 · OPERATE */
  Deck.chapter({ title: 'Diagnose and decide' });
  Deck.slide(T.opener({ question: 'How do you find a cause when everything says “success”?', notes: { time: '15 s', say: 'Chapter 3.' } }));

  Deck.slide(T.hotspots({
    title: 'Read the dashboard',
    src: 'img/dashboard.svg',
    spots: [
      { x: 19.6, y: 22.6, t: 'Availability looks perfect', kind: 'ok' },
      { x: 66.2, y: 22.6, t: 'Grounding is the real alarm', kind: 'fail' },
      { x: 25.9, y: 59.8, t: 'The drop starts at the ingest job' },
    ],
    notes: { time: '2 min', say: 'Three clicks, three spots.', explain: 'Same screen, three different stories; the trainer points, the room reads.' },
  }));

  Deck.slide(T.image({
    title: 'One screen, one question',
    src: 'img/dashboard.svg',
    side: T.bullets(['Which tile would page you?', 'Which tile should?']),
    notes: { time: '1 min', say: 'Let the room answer each question.', ask: 'Which tile should page on-call?' },
  }));

  Deck.slide(T.cards({
    title: 'Rule out causes, one by one',
    cards: [
      { h: 'Stale index', d: 'job ran on time', struck: 1 },
      { h: 'Prompt change', d: 'unchanged since October', struck: 2 },
      { h: 'Model change', d: 'same model, no fallback', struck: 3 },
      { h: 'App deploy', d: 'UI text only', struck: 4 },
      { h: 'Slow retrieval', d: 'latency normal', struck: 5 },
      { h: 'Policy deleted', d: 'TL-04 removed at 02:04', yes: 6 },
    ],
    notes: { time: '3 min', say: 'Ask for the evidence before each click.', next: 'Timeline.' },
  }));

  Deck.slide(T.timeline({
    title: 'Contain, fix, prove',
    character: { name: 'time', h: 260 },
    reveal: true,
    events: [
      { t: '02:04', e: 'Ingest job deletes TL-04', kind: 'warn' },
      { t: '10:02', e: 'Wrong answer to a customer', kind: 'fail' },
      { t: '10:58', e: 'Contain: route limit questions', kind: 'data' },
      { t: '11:35', e: 'Fix: re-ingest the policy', kind: 'ok' },
      { t: '12:05', e: 'Prove: evaluation 49/50', kind: 'ok' },
    ],
    notes: { time: '2 min', say: 'Five events, five clicks.', explain: 'Recovery is proved with the same signal that showed the failure.' },
  }));

  Deck.slide(T.versus({
    title: 'Two jobs for AI in operations',
    left: { title: 'AI is the workload', sub: 'you run it and watch it', icon: 'model', kind: 'ai', items: ['Watch TTFT and p99', 'Catch an empty index', 'Control token cost'] },
    right: { title: 'AI is your assistant', sub: 'it helps you run things', icon: 'agent', kind: 'data', items: ['Summarise logs', 'Draft a change', 'Explain a cost spike'] },
    statement: 'Either way: AI suggests, a person decides.',
    notes: { time: '2 min', say: 'Left column first, then right.', explain: 'Most of the course is the left side; the right side appears every week.' },
  }));

  Deck.slide(T.matrix({
    title: 'Where to automate',
    x: 'Impact if wrong →', y: 'How often →',
    q: [
      { h: 'Automate', d: 'frequent, low risk', items: ['log summaries'], kind: 'ok' },
      { h: 'Assist + approve', d: 'frequent, high risk', items: ['infra changes'], kind: 'ctl' },
      { h: 'Ignore', d: 'rare, low risk', items: ['one-off reports'] },
      { h: 'Human only', d: 'rare, high risk', items: ['incident command'], kind: 'fail' },
    ],
    notes: { time: '2 min', say: 'One quadrant per click.', ask: 'Where does “restart pods” sit?' },
  }));

  Deck.slide(T.funnel({
    title: 'The failure hid in one question type',
    unit: '/ s',
    levels: [
      { t: 'All requests', v: 18 },
      { t: 'Limit questions', v: 2 },
      { t: 'No policy found', v: 1.6 },
      { t: 'Wrong limit stated', v: 0.4, kind: 'fail' },
    ],
    notes: { time: '1 min', say: 'Four levels, four clicks.', explain: 'Limit questions are 11 % of traffic; 80 % of them found no policy; 25 % of those got a wrong limit. About 2 % overall, so averages hid it.' },
  }));

  Deck.slide(T.raci({
    title: 'Who owns what',
    roles: ['Platform', 'AI team', 'Content', 'On-call'],
    rows: [['Ingestion job', 'R', 'A', 'C', 'I'], ['Policy documents', 'I', 'C', 'A', 'I'], ['Grounding alert', 'C', 'A', 'I', 'R']],
    reveal: true,
    notes: { time: '2 min', say: 'One row per click.', explain: 'The incident crossed three owners; nobody owned the grounding signal.' },
  }));

  Deck.slide(T.compare({
    title: 'Old signals, new signals',
    cols: ['Question', 'Classic service', 'AI service'],
    rows: [['Is it up?', 'HTTP 2xx', 'HTTP 2xx'], ['Is it fast?', 'p95 latency', 'TTFT, tokens/s'], ['Is it right?', 'errors', 'grounding, evals'], ['What does it cost?', 'CPU hours', 'tokens']],
    reveal: true,
    notes: { time: '2 min', say: 'One row per click.', explain: 'Same four questions; the AI column needs new instruments.' },
  }));

  /* ============================================================ 4 · PRACTICE */
  Deck.chapter({ title: 'Practice and wrap-up' });
  Deck.slide(T.opener({ question: 'Can you do it without the slides?', notes: { time: '15 s', say: 'Chapter 4.' } }));

  Deck.slide(T.misconception({
    title: 'Zero errors means it works',
    character: { name: 'chin', h: 300 },
    myth: 'No errors, so customers are getting the right answers.',
    fact: 'Only the transport works. Correctness needs its own check.',
    notes: { time: '1 min', say: 'Read the belief; click for the fact.', explain: 'Generated answers have no single expected output: measure a rate.' },
  }));

  Deck.slide(T.check({
    question: 'At 10:45 someone wants to restart every pod. You say…',
    character: { name: 'thinking', h: 300 },
    options: ['Yes, restarts fix most things', 'No — check the index first', 'Only at night', 'Switch provider'],
    correct: 1, answer: 'Nothing points at the pods. Contain, then test the index.', trap: 'acting before testing a hypothesis.',
    notes: { time: '1 min', say: 'Hands up for A–D, then click.', next: 'Poll.' },
  }));

  Deck.slide(T.poll({
    question: 'Which signal would you alert on first?',
    options: ['Availability', 'TTFT p95', 'Grounded answers', 'Cost per request'], correct: 2, why: 'it is the only one that saw the failure',
    notes: { time: '2 min', demo: 'Count hands with + / −, then click to reveal.', ask: 'Why not availability?' },
  }));

  Deck.slide(T.terminology({ title: 'Words for this week', terms: ['Token', 'RAG', 'Hallucination', 'TTFT', 'Agent', 'MCP'],
    notes: { time: '2 min', say: 'One term per click. Press G any time for the full definitions.', explain: 'The tiles come from the glossary, so they never disagree.' } }));

  Deck.slide(T.checklist({
    title: 'Before Saturday',
    character: { name: 'person-laptop', h: 320 },
    items: [{ t: 'Log in to your lab VM', sub: 'credentials in the welcome email' }, { t: 'Open VS Code with Claude' }, { t: 'Run the health check script' }, { t: 'Read the lab brief' }],
    notes: { time: '1 min', demo: 'Tick items live as the room confirms.', say: 'Four things, ten minutes.' },
  }));

  Deck.slide(T.flow({
    title: 'What you will run on Saturday',
    items: [
      { img: 'arch/users', h: 'Customers', d: 'ask questions' },
      { img: 'arch/web-app', h: 'NBank app', d: 'web front end' },
      { img: 'arch/server', h: 'Ask NBank API', d: 'classic + AI' },
      { img: 'arch/database', h: 'Policy index', d: 'what the AI reads' },
    ],
    links: ['question', 'request', 'search'],
    caption: 'All of it runs in Docker on your lab VM.',
    notes: { time: '1 min', say: 'One box per click: the same path as the incident.', explain: 'The lab breaks the database and then the index, and you watch which dashboard notices.' },
  }));

  Deck.slide(T.lab({
    title: 'Lab 1: two services, one dashboard',
    goal: 'See which failures a classic dashboard catches, and which only an AI signal shows.',
    steps: [
      { phase: 'Set up', h: 'Start both services', d: 'classic API and AI service', cmd: 'docker compose up -d' },
      { phase: 'Set up', h: 'Open the dashboard', d: 'both services side by side', cmd: 'open http://localhost:3000' },
      { phase: 'Break it', h: 'Slow the database', d: 'a classic failure', cmd: './chaos.sh db-slow' },
      { phase: 'Break it', h: 'Empty the index', d: 'a silent AI failure', cmd: './chaos.sh drop-policy' },
      { h: 'Which dashboard noticed each failure?', d: 'Note the signal that moved, and when.', check: true },
    ],
    notes: { time: '3 min', say: 'Walk through; do not run it now.', explain: 'The database fault shows on classic signals; the index fault only on grounding.' },
  }));

  Deck.slide(T.cheatsheet({
    title: 'Cheat sheet',
    groups: [
      { h: 'Docker', rows: [['docker ps', 'running containers'], ['docker logs -f', 'follow logs'], ['docker compose up -d', 'start stack']] },
      { h: 'Kubernetes', rows: [['kubectl get pods', 'list pods'], ['kubectl logs', 'pod logs'], ['kubectl describe', 'events']] },
      { h: 'PromQL', rows: [['rate(x[5m])', 'per-second rate'], ['histogram_quantile', 'p95 / p99'], ['sum by (svc)', 'group']] },
    ],
    notes: { time: '1 min', say: 'Reference only; it is in your lab pack.', explain: 'No reveal: cheat sheets are for reading later.' },
  }));

  Deck.slide(T.faq({
    character: { name: 'not-sure', h: 320 },
    items: [
      { q: 'Do I need maths?', a: 'No. Every idea is shown with a measurement.' },
      { q: 'Do I need Python?', a: 'Reading it helps; the labs give you the code.' },
      { q: 'Is the data real?', a: 'No. Everything is synthetic.' },
    ],
    notes: { time: '2 min', say: 'Answer on click.', explain: 'Use the FAQ to park recurring questions.' },
  }));

  Deck.slide(T.quote({ text: 'Hope is not a strategy.', cite: 'Traditional SRE saying',
    notes: { time: '20 s', say: 'Pause.', explain: 'Recovery is measured, not hoped for.' } }));

  Deck.slide(T.journey({
    title: 'Where this goes',
    character: { name: 'explorer', pos: 'left', h: 210 },
    stops: [
      { n: 'Week 1', t: 'The operator’s seat', state: 'now' }, { n: 'Weeks 2–3', t: 'Gateways and cost' }, { n: 'Week 4', t: 'Quality gates' },
      { n: 'Weeks 5–6', t: 'Agents and MCP' }, { n: 'Weeks 7–9', t: 'Incidents and capstone' },
    ],
    notes: { time: '1 min', say: 'Nine weeks in one line.', next: 'Summary.' },
  }));

  Deck.slide(T.summary({
    items: [
      { h: 'Up and fast is not right', kind: 'fail' },
      { h: 'Tokens drive cost and time', kind: 'data' },
      { h: 'Retrieval can silently empty', kind: 'ai' },
      { h: 'A person approves changes', kind: 'ctl' },
    ],
    next: { label: 'Saturday', title: 'Two services, one dashboard', text: 'Break both; see which dashboard notices.' },
    notes: { time: '2 min', say: 'Four takeaways, one per click.', next: 'End.' },
  }));

  Deck.slide(T.end({ kicker: 'Session complete', title: 'Questions?', character: { name: 'hand-up', h: 300 }, lead: 'Next: Saturday · Lab 1', notes: { time: '—', say: 'Park deep questions for the right week.' } }));
})();

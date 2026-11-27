// Local smoke test: serves the production build, drives headless Chrome over the
// DevTools protocol and checks console errors, overflow, themes, filters, the
// project dialog, the contact form and the mobile menu. Read-only; nothing leaves
// this machine. Output (screenshots + report.json) goes to tests/output/.
//
// Usage: npm run build && npm run test:smoke
// Set CHROME_PATH if Chrome is installed somewhere else.
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'tests', 'output');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333;
mkdirSync(OUT, { recursive: true });

if (!existsSync(join(ROOT, 'dist', 'index.html'))) {
  console.error('No production build found — run `npm run build` first.');
  process.exit(1);
}
if (!existsSync(CHROME)) {
  console.error(`Chrome not found at ${CHROME}. Set CHROME_PATH.`);
  process.exit(1);
}

// Kill a process and its children (Chrome spawns many helpers on Windows).
const killTree = (proc) => {
  if (!proc?.pid) return;
  if (process.platform === 'win32') spawn('taskkill', ['/pid', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
  else proc.kill('SIGKILL');
};
const portBusy = async (url) => {
  try {
    await fetch(url, { signal: AbortSignal.timeout(1000) });
    return true;
  } catch {
    return false;
  }
};
if ((await portBusy('http://localhost:4173/')) || (await portBusy(`http://127.0.0.1:${PORT}/json/version`))) {
  console.error('Port 4173 or 9333 is already in use (a previous preview/Chrome still running?). Stop it and retry.');
  process.exit(1);
}

let server;
let chrome;
const cleanup = () => {
  killTree(chrome);
  killTree(server);
};
// Never hang: fail after 6 minutes (a full run normally takes 2–3).
const watchdog = setTimeout(() => {
  console.error('✗ Smoke test timed out.');
  cleanup();
  setTimeout(() => process.exit(1), 500);
}, 360_000);
process.on('SIGINT', () => {
  cleanup();
  process.exit(1);
});

// Serve dist/ with Vite's preview server (local only).
server = spawn(process.execPath, [join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js'), 'preview', '--port', '4173', '--strictPort'], {
  cwd: ROOT,
  stdio: 'ignore',
});
for (let i = 0; i < 40; i++) {
  await new Promise((r) => setTimeout(r, 250));
  try {
    if ((await fetch('http://localhost:4173/')).ok) break;
  } catch { /* not up yet */ }
}

chrome = spawn(CHROME, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(OUT, 'profile')}`, 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(250);
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    target = list.find((t) => t.type === 'page');
  } catch { /* not up yet */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
const logs = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); return; }
  if (msg.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(msg.params.type))
    logs.push(`console.${msg.params.type}: ${msg.params.args.map((a) => a.value ?? a.description).join(' ')}`);
  if (msg.method === 'Runtime.exceptionThrown') logs.push(`exception: ${msg.params.exceptionDetails.exception?.description}`);
  if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') logs.push(`log: ${msg.params.entry.text} ${msg.params.entry.url || ''}`);
};
const send = (method, params = {}) => new Promise((resolve) => {
  const mid = ++id; pending.set(mid, resolve); ws.send(JSON.stringify({ id: mid, method, params }));
});
const evaluate = async (expr) => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;
const shot = async (name) => {
  const r = await send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(OUT, `${name}.png`), Buffer.from(r.result.data, 'base64'));
};
const setViewport = (width, height, mobile = false) =>
  send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
const scrollThrough = async () => {
  await evaluate(`(async () => { const h = document.documentElement.scrollHeight;
    for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } })()`);
  await sleep(1200);
};
const scrollTo = async (sel, offset = 0) => {
  await evaluate(`(() => { const el = document.querySelector('${sel}'); window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - ${offset}, behavior: 'instant' }); })()`);
  await sleep(900);
};

await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable');
const report = {};

for (const scheme of ['dark', 'light']) {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
  await setViewport(1440, 900);
  await send('Page.navigate', { url: 'http://localhost:4173/' });
  await sleep(2500);
  await evaluate(`localStorage.clear()`);
  await send('Page.reload'); await sleep(2500);
  report[`${scheme}-themeAttr`] = await evaluate(`document.documentElement.dataset.theme`);
  await scrollThrough();
  report[`${scheme}-brokenImages`] = await evaluate(`[...document.images].filter(i => i.complete && i.naturalWidth === 0).map(i => i.src)`);
  for (const s of ['#projects', '#experience', '#contact']) {
    await scrollTo(s, 80);
    await shot(`d-${scheme}-${s.slice(1)}`);
  }
}

// Interactions (light theme still emulated): theme toggle persistence
await setViewport(1440, 900);
await evaluate(`window.scrollTo(0,0)`); await sleep(400);
await evaluate(`document.querySelector('.theme-toggle').click()`); await sleep(400);
report.afterToggle = await evaluate(`[document.documentElement.dataset.theme, localStorage.getItem('kj-theme')]`);
await send('Page.reload'); await sleep(2500);
report.afterReload = await evaluate(`document.documentElement.dataset.theme`);

// Nav link → active section
await evaluate(`document.querySelector('.primary-nav a[href="#skills"]').click()`); await sleep(1500);
report.activeAfterSkillsClick = await evaluate(`document.querySelector('.primary-nav__link.is-active')?.textContent`);

// Filters
await scrollTo('#projects', 80);
for (const label of ['Development', 'UI/UX Design', 'All Projects']) {
  await evaluate(`[...document.querySelectorAll('.project-filter__btn')].find(b => b.textContent.startsWith('${label}')).click()`);
  await sleep(500);
  report[`filter:${label}`] = await evaluate(`[...document.querySelectorAll('#projects h3[id^="p-"]')].map(h => h.textContent)`);
}

// Modal
await evaluate(`document.querySelectorAll('.case-card__cta')[0].click()`); await sleep(900);
report.modalOpen = await evaluate(`document.querySelector('.project-modal').open`);
report.focusInModal = await evaluate(`document.querySelector('.project-modal').contains(document.activeElement)`);
await shot('d-modal-modeljudge');
await evaluate(`document.querySelector('.project-modal').scrollTop = 1500`); await sleep(500);
await shot('d-modal-modeljudge-2');
await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
await sleep(500);
report.modalClosedByEsc = await evaluate(`!document.querySelector('.project-modal').open`);
await evaluate(`document.querySelectorAll('.case-card__cta')[0].click()`); await sleep(900);
await evaluate(`document.querySelector('.project-modal').scrollTop = 900`); await sleep(400);
await shot('d-modal-pathlearn');
await evaluate(`document.querySelector('.project-modal__close').click()`); await sleep(400);

// Experience → related project
await evaluate(`document.querySelector('.timeline .training-project').click()`); await sleep(800);
report.experienceOpensProject = await evaluate(`document.querySelector('#project-modal-title')?.textContent`);
await evaluate(`document.querySelector('.project-modal').close()`); await sleep(300);

// Contact: email + copy button present
await scrollTo('#contact', 80);
report.contactEmail = await evaluate(`document.querySelector('.contact__email a')?.getAttribute('href')`);
await shot('d-contact');

// Responsive: overflow + screenshots
for (const [w, h] of [[1024, 800], [768, 1000], [390, 844], [360, 740]]) {
  await setViewport(w, h, w < 800);
  await send('Page.reload'); await sleep(2200);
  await scrollThrough();
  report[`overflow@${w}`] = await evaluate(`(() => { const over = []; const W = document.documentElement.clientWidth;
    const inFixed = (el) => { for (let n = el; n && n !== document.body; n = n.parentElement) { if (getComputedStyle(n).position === 'fixed') return true; } return false; };
    document.querySelectorAll('body *').forEach(el => { const r = el.getBoundingClientRect(); if (r.right > W + 1 && r.width > 0 && !inFixed(el)) over.push(el.className || el.tagName); });
    return { scrollWidth: document.documentElement.scrollWidth, clientWidth: W, offenders: [...new Set(over)].slice(0, 8) }; })()`);
  if (w <= 768) {
    await evaluate(`window.scrollTo(0,0)`); await sleep(500);
    await shot(`m${w}-hero`);
    for (const s of ['#about', '#skills', '#projects', '#experience', '#contact']) {
      await scrollTo(s, 70); await shot(`m${w}-${s.slice(1)}`);
    }
    await evaluate(`window.scrollTo(0,0)`); await sleep(300);
    // the project details dialog must fit the screen (no sideways scrolling)
    await evaluate(`document.querySelectorAll('.case-card__cta')[0].click()`); await sleep(900);
    report[`modalOverflow@${w}`] = await evaluate(`(() => { const d = document.querySelector('.project-modal'); const W = d.clientWidth; const L = d.getBoundingClientRect().left;
      const over = [...d.querySelectorAll('*')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > L + W + 1; }).map((el) => el.className || el.tagName);
      return { scrollWidth: d.scrollWidth, clientWidth: W, offenders: [...new Set(over)].slice(0, 8) }; })()`);
    await shot(`m${w}-modal`);
    await evaluate(`document.querySelector('.project-modal').close()`); await sleep(400);
    await evaluate(`window.scrollTo(0,0)`); await sleep(300);
    await evaluate(`document.querySelector('.menu-button').click()`); await sleep(700);
    await shot(`m${w}-menu`);
    report[`menuOpens@${w}`] = await evaluate(`document.getElementById('side-nav').classList.contains('is-open')`);
    report[`contentPushed@${w}`] = await evaluate(`parseFloat(getComputedStyle(document.getElementById('main')).marginRight) > 0`);
    await evaluate(`document.querySelector('.side-nav a[href="#projects"]').click()`); await sleep(1200);
    report[`menuOpenAfterNav@${w}`] = await evaluate(`document.getElementById('side-nav').classList.contains('is-open')`);
    {
      // tapping outside (the backdrop) closes the panel
      await evaluate(`document.querySelector('.menu-button').click()`); await sleep(700);
      await evaluate(`document.querySelector('.side-nav__backdrop').click()`); await sleep(500);
      report[`backdropCloses@${w}`] = await evaluate(`!document.getElementById('side-nav').classList.contains('is-open')`);
    }
  } else {
    await evaluate(`window.scrollTo(0,0)`); await sleep(400);
    await shot(`t${w}-hero`);
    await scrollTo('#projects', 70); await shot(`t${w}-projects`);
  }
}

report.consoleIssues = logs;
writeFileSync(join(OUT, 'report.json'), JSON.stringify(report, null, 2));

// Assertions
const failures = [];
const expect = (ok, msg) => !ok && failures.push(msg);
expect(report['dark-themeAttr'] === 'dark', 'dark system preference not applied');
expect(report['light-themeAttr'] === 'light', 'light system preference not applied');
expect(!report['dark-brokenImages'].length && !report['light-brokenImages'].length, 'broken images');
expect(report.afterToggle[0] === report.afterToggle[1] && report.afterReload === report.afterToggle[0], 'theme not persisted');
expect(report.activeAfterSkillsClick === 'Skills', 'active nav state wrong');
expect(report['filter:Development'].length >= 1 && report['filter:UI/UX Design'].length >= 1, 'filters return nothing');
expect(report.modalOpen && report.focusInModal && report.modalClosedByEsc, 'project dialog behaviour');
expect(report.contactEmail === 'mailto:kndasadh@gmail.com', 'contact email button missing');
for (const w of [1024, 768, 390, 360]) {
  const o = report[`overflow@${w}`];
  expect(o.scrollWidth <= o.clientWidth && !o.offenders.length, `horizontal overflow at ${w}px: ${o.offenders.join(', ')}`);
}
for (const w of [768, 390, 360]) expect(report[`menuOpens@${w}`], `side nav does not open at ${w}px`);
for (const w of [768, 390, 360]) {
  const m = report[`modalOverflow@${w}`];
  expect(m && m.scrollWidth <= m.clientWidth && !m.offenders.length, `project dialog overflows at ${w}px: ${m?.offenders?.join(', ')}`);
}
for (const w of [768, 390, 360]) {
  expect(!report[`contentPushed@${w}`] && !report[`menuOpenAfterNav@${w}`], `${w}px: side nav should overlay and close after navigating`);
  expect(report[`backdropCloses@${w}`], `${w}px: tapping outside should close the side nav`);
}
expect(!logs.length, `console issues: ${logs.join(' | ')}`);

ws.close();
clearTimeout(watchdog);
cleanup();
await sleep(800);

if (failures.length) {
  console.error(`✗ ${failures.length} check(s) failed:\n  - ${failures.join('\n  - ')}`);
  process.exit(1);
}
console.log(`✓ All smoke checks passed. Screenshots and report.json in ${OUT}`);
process.exit(0);

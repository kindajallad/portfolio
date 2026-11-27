// Quick visual check (~1 min): serves dist/, captures key sections with headless Chrome.
// Usage: npm run build && npm run screens   → screenshots in tests/output/screens/
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'tests', 'output', 'screens');
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9334;
mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const killTree = (p) => p?.pid && (process.platform === 'win32'
  ? spawn('taskkill', ['/pid', String(p.pid), '/T', '/F'], { stdio: 'ignore' })
  : p.kill('SIGKILL'));

const server = spawn(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--port', '4174', '--strictPort'], { cwd: ROOT, stdio: 'ignore' });
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${join(ROOT, 'tests', 'output', 'profile')}`, 'about:blank'], { stdio: 'ignore' });
const watchdog = setTimeout(() => { killTree(chrome); killTree(server); process.exit(1); }, 120_000);

let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(300);
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
}
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0;
const pending = new Map();
ws.onmessage = (ev) => { const m = JSON.parse(ev.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } };
const send = (method, params = {}) => new Promise((res) => { const mid = ++id; pending.set(mid, res); ws.send(JSON.stringify({ id: mid, method, params })); });
const evaluate = async (e) => (await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result?.result?.value;
const shot = async (name) => writeFileSync(join(OUT, `${name}.png`), Buffer.from((await send('Page.captureScreenshot', { format: 'png' })).result.data, 'base64'));
const goTo = async (sel) => { await evaluate(`window.scrollTo(0, document.querySelector('${sel}').getBoundingClientRect().top + scrollY - 70)`); await sleep(1000); };

const run = async (scheme, width, height, sections) => {
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: scheme }] });
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 800 });
  await send('Page.navigate', { url: 'http://localhost:4174/' });
  await sleep(2000);
  await evaluate(`localStorage.clear()`);
  await send('Page.reload'); await sleep(2000);
  // trigger lazy images + reveal animations
  await evaluate(`(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise(r => setTimeout(r, 50)); } })()`);
  await sleep(800);
  for (const s of sections) { await goTo(s); await shot(`${scheme}-${width}-${s.replace(/[#.]/g, '')}`); }
};

await send('Page.enable');
await run('dark', 1440, 900, ['#home', '#about', '.about__bring', '#skills', '#projects', '.projects__grid', '#experience', '#contact', '.site-footer']);
await run('light', 1440, 900, ['#home', '.projects__grid']);
await run('dark', 360, 760, ['#home', '#skills', '#projects', '#experience']);

clearTimeout(watchdog);
ws.close(); killTree(chrome); killTree(server);
await sleep(500);
console.log(`Screenshots saved to ${OUT}`);
process.exit(0);

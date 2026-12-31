#!/usr/bin/env node
/**
 * Zero-dependency verification suite for Agentic Player One (Gemini Edition v2).
 *
 * Usage:
 *   node gemini/tests/verify.cjs               # Static checks + live headless Chrome/Edge CDP tests
 *   node gemini/tests/verify.cjs --static-only # Static consistency & contract checks only
 *
 * Optional env:
 *   GEMINI_BROWSER_BIN=/path/to/chrome-or-edge
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');

const gemDir = path.resolve(__dirname, '..');
const FILES = {
  zhHtml: path.join(gemDir, 'Agentic-Player-One-Gemini-zh-CN.html'),
  zhMd: path.join(gemDir, 'Agentic-Player-One-Gemini-zh-CN.md'),
  enHtml: path.join(gemDir, 'Agentic-Player-One-Gemini-en.html'),
  enMd: path.join(gemDir, 'Agentic-Player-One-Gemini-en.md'),
  readme: path.join(gemDir, 'README.md')
};

const results = [];
async function check(name, fn) {
  try {
    await fn();
    results.push({ name, ok: true });
    console.log(`  [PASS] ${name}`);
  } catch (err) {
    results.push({ name, ok: false, err });
    console.error(`  [FAIL] ${name}\n         ${err.message}`);
  }
}

function loadGeminiHtml(htmlPath) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  assert.ok(scriptMatch, `Missing inline <script> in ${path.basename(htmlPath)}`);
  const script = scriptMatch[1];
  // Syntax check full inline script without executing DOM calls
  new vm.Script(script, { filename: path.basename(htmlPath) });
  const startIdx = script.indexOf('const GLOSSARY =');
  const endIdx = script.indexOf('let state = {');
  assert.ok(startIdx >= 0 && endIdx > startIdx, `Unexpected script structure in ${path.basename(htmlPath)}`);
  const snippet = script.slice(startIdx, endIdx) +
    '\nmodule.exports = { GLOSSARY, DOCS, QUICK_INTENTS, ASSETS, BRANCH_TIPS, EXIT_TIPS, CHK_ITEMS, UI, GLOSSARY_MAP, analyzePrompt, PLACEHOLDER_RE };';
  const mod = { exports: {} };
  vm.runInNewContext(snippet, { module: mod, exports: mod.exports });
  return { html, script, ...mod.exports };
}

function parseMarkdownPrompts(mdPath) {
  const md = fs.readFileSync(mdPath, 'utf8').replace(/\r\n/g, '\n');
  const prompts = [...md.matchAll(/#### ([^\n]+)\n> ([^\n]+)\n```text\n([\s\S]*?)\n```/g)].map(m => ({
    header: m[1].trim(),
    meta: m[2].trim(),
    text: m[3]
  }));
  const glossaryRows = [...md.matchAll(/^\| \*\*([^*]+)\*\* \| `([^`]+)` \| ([^|]+) \| ([^|]+) \|$/gm)].map(m => ({
    name: m[1].trim(),
    en: m[2].trim(),
    where: m[3].trim(),
    desc: m[4].trim()
  }));
  return { md, prompts, glossaryRows };
}

function findBrowser() {
  const candidates = [
    process.env.GEMINI_BROWSER_BIN,
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge'
  ].filter(Boolean);
  return candidates.find(p => fs.existsSync(p)) || null;
}

async function withHeadlessBrowser(browserBin, fn) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'apo-gemini-verify-'));
  const child = spawn(browserBin, [
    '--headless=new', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--disable-background-networking', `--user-data-dir=${profile}`, 'about:blank'
  ], { stdio: 'ignore', windowsHide: true });

  const cleanup = async () => {
    try { child.kill(); } catch {}
    await new Promise(r => setTimeout(r, 350));
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 150 }); } catch {}
  };

  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    const deadline = Date.now() + 20000;
    while (!fs.existsSync(portFile)) {
      if (child.exitCode !== null || Date.now() > deadline) throw new Error('Browser failed to expose DevToolsActivePort');
      await new Promise(r => setTimeout(r, 100));
    }
    const port = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
    const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    const pageTarget = targets.find(t => t.type === 'page');
    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

    let seq = 0;
    const pending = new Map();
    const events = [];
    ws.onmessage = ev => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      } else if (msg.method) {
        events.push(msg);
      }
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
    const evalJs = async expression => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
      if (r.exceptionDetails) throw new Error('Page JS error: ' + JSON.stringify(r.exceptionDetails));
      return r.result.value;
    };
    const goto = async url => {
      await send('Page.navigate', { url });
      await new Promise(r => setTimeout(r, 350));
    };
    const wait = ms => new Promise(r => setTimeout(r, ms));

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    await fn({ send, evalJs, goto, wait, events });
    try { await send('Browser.close'); } catch {}
    ws.close();
  } finally {
    await cleanup();
  }
}

(async () => {
  console.log('=== 1. Static & Consistency Checks ===');
  let zh, en, zhMd, enMd;

  await check('required Gemini files exist and inline JS syntax is valid', () => {
    for (const [k, p] of Object.entries(FILES)) assert.ok(fs.existsSync(p), `Missing ${k}: ${p}`);
    zh = loadGeminiHtml(FILES.zhHtml);
    en = loadGeminiHtml(FILES.enHtml);
    zhMd = parseMarkdownPrompts(FILES.zhMd);
    enMd = parseMarkdownPrompts(FILES.enMd);
  });

  await check('zero external runtime scripts, stylesheets, or font links in both HTML files', () => {
    for (const [label, html] of [['ZH', zh.html], ['EN', en.html]]) {
      assert.equal(/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(html), false, `${label} loads external runtime resource`);
      assert.equal(/@import\s+url\(/i.test(html), false, `${label} uses @import`);
    }
  });

  await check('29 prompts match verbatim between HTML and Markdown in both locales, with When/Send-to metadata', () => {
    const zhPrompts = zh.DOCS.flatMap(d => d.prompts);
    const enPrompts = en.DOCS.flatMap(d => d.prompts);
    assert.equal(zhPrompts.length, 29);
    assert.equal(enPrompts.length, 29);
    assert.equal(zhMd.prompts.length, 29);
    assert.equal(enMd.prompts.length, 29);
    zhPrompts.forEach((p, i) => {
      assert.equal(zhMd.prompts[i].header, p.name, `ZH header mismatch at ${p.id}`);
      assert.equal(zhMd.prompts[i].text, p.text, `ZH prompt mismatch at ${p.id}`);
      assert.ok(zhMd.prompts[i].meta.includes('**何时用**') && zhMd.prompts[i].meta.includes('**发给谁**'), `ZH metadata missing at ${p.id}`);
    });
    enPrompts.forEach((p, i) => {
      assert.equal(enMd.prompts[i].header, p.name, `EN header mismatch at ${p.id}`);
      assert.equal(enMd.prompts[i].text, p.text, `EN prompt mismatch at ${p.id}`);
      assert.ok(enMd.prompts[i].meta.includes('**When**') && enMd.prompts[i].meta.includes('**Send to**'), `EN metadata missing at ${p.id}`);
    });
  });

  await check('45 glossary terms align 1:1 across ZH/EN HTML & Markdown with 0 orphans', () => {
    assert.equal(zh.GLOSSARY.length, 45);
    assert.equal(en.GLOSSARY.length, 45);
    assert.deepEqual([...zh.GLOSSARY.map(g => g.id)], [...en.GLOSSARY.map(g => g.id)]);
    assert.equal(zhMd.glossaryRows.length, 45);
    assert.equal(enMd.glossaryRows.length, 45);
    zh.GLOSSARY.forEach((g, i) => {
      assert.deepEqual(zhMd.glossaryRows[i], { name: g.name, en: g.en, where: g.where, desc: g.desc }, `ZH glossary row ${g.id}`);
    });
    en.GLOSSARY.forEach((g, i) => {
      assert.deepEqual(enMd.glossaryRows[i], { name: g.name, en: g.en, where: g.where, desc: g.desc }, `EN glossary row ${g.id}`);
    });
  });

  await check('zero terms matched inside 【…】/[…] placeholders; 45/45 terms hit in fixed text with 0 bilingual drift', () => {
    const usedZh = new Set();
    const usedEn = new Set();
    for (let d = 0; d < zh.DOCS.length; d++) {
      const dz = zh.DOCS[d];
      const de = en.DOCS[d];
      const dzActual = new Set();
      const deActual = new Set();
      for (let i = 0; i < dz.prompts.length; i++) {
        const pz = dz.prompts[i];
        const pe = de.prompts[i];
        const az = zh.analyzePrompt(pz.text, `${dz.id}-${i}`);
        const ae = en.analyzePrompt(pe.text, `${de.id}-${i}`);
        // Confirm rendered HTML has no <button class="inline-term"> inside brackets
        assert.equal(/【[^】]*<button class="inline-term"/.test(az.html), false, `ZH term button inside placeholder in ${pz.id}`);
        assert.equal(/\[[^\]]*<button class="inline-term"/.test(ae.html), false, `EN term button inside placeholder in ${pe.id}`);
        assert.deepEqual([...az.termIds].sort(), [...ae.termIds].sort(), `Bilingual term drift in ${pz.id}`);
        az.termIds.forEach(t => { dzActual.add(t); usedZh.add(t); });
        ae.termIds.forEach(t => { deActual.add(t); usedEn.add(t); });
      }
      assert.deepEqual([...dzActual].sort(), [...(dz.terms || [])].sort(), `ZH doc.terms mismatch in ${dz.id}`);
      assert.deepEqual([...deActual].sort(), [...(de.terms || [])].sort(), `EN doc.terms mismatch in ${de.id}`);
    }
    assert.equal(usedZh.size, 45, 'Not all 45 ZH glossary terms used in fixed text');
    assert.equal(usedEn.size, 45, 'Not all 45 EN glossary terms used in fixed text');
  });

  await check('English Markdown & HTML contain zero full-width Chinese colons (：), and Markdown has no HTML-only hover promises', () => {
    assert.equal(enMd.md.includes('：'), false, 'Found full-width Chinese colon in EN Markdown');
    assert.equal(en.html.includes('：'), false, 'Found full-width Chinese colon in EN HTML');
    assert.equal(zhMd.md.includes('悬停/聚焦即看短解，点击直达此处并支持一键返回原提示词'), false, 'Found HTML-only instruction in ZH Markdown');
    assert.equal(enMd.md.includes('click to jump here and return in one tap'), false, 'Found HTML-only instruction in EN Markdown');
  });

  await check('all QUICK_INTENTS targets point to valid docs and prompt indices, including UI-first 07-5 and chat-consensus 07-3/07-4', () => {
    for (const [label, data] of [['ZH', zh], ['EN', en]]) {
      assert.equal(data.QUICK_INTENTS.length, 10);
      for (const q of data.QUICK_INTENTS) {
        const doc = data.DOCS.find(d => d.id === q.docId);
        assert.ok(doc && doc.prompts[q.pIdx], `Invalid QUICK_INTENT in ${label}: ${JSON.stringify(q)}`);
      }
      const s07 = data.DOCS.find(d => d.id === 's07');
      assert.equal(s07.prompts.length, 6, `${label} s07 should have 6 prompts (07-1..07-6)`);
      assert.equal(s07.prompts[4].id, '07-5');
      assert.equal(s07.prompts[5].id, '07-6');
    }
    const zhS07 = zh.DOCS.find(d => d.id === 's07');
    assert.match(zhS07.prompts[2].text, /之前和 AI 助手讨论/);
    assert.match(zhS07.prompts[3].text, /当前工作状态下/);
    assert.match(zhS07.prompts[3].text, /尚未上 PR/);
    assert.match(zhS07.prompts[4].text, /先给 UI 界面.*倒推功能代码/);
    assert.match(zhS07.notes[0].text, /06 发布.*06-1.*A-1/);
    assert.match(en.DOCS.find(d => d.id === 's07').notes[0].text, /06 Release.*06-1.*A-1/);
    assert.equal(zhMd.md.includes('<strong>'), false, 'No stray HTML <strong> tag in ZH MD');
    assert.equal(enMd.md.includes('<strong>'), false, 'No stray HTML <strong> tag in EN MD');
    assert.equal(/[^\n]\n---(?:\n|$)/.test(zhMd.md), false, 'Horizontal rule --- in ZH MD must be preceded by a blank line');
    assert.equal(/[^\n]\n---(?:\n|$)/.test(enMd.md), false, 'Horizontal rule --- in EN MD must be preceded by a blank line');
    assert.equal(zhMd.md.includes('请用 07-5'), false, 'Stale 07-5 rollback link in ZH MD');
    assert.equal(enMd.md.includes('use 07-5'), false, 'Stale 07-5 rollback link in EN MD');
  });

  const staticOnly = process.argv.includes('--static-only');
  if (!staticOnly) {
    console.log('\n=== 2. Live Offline Browser Regression Checks ===');
    const browserBin = findBrowser();
    if (!browserBin) {
      console.log('  [SKIP] No local Chrome/Edge/Chromium binary detected (set GEMINI_BROWSER_BIN to enable browser tests).');
    } else {
      console.log(`  Using browser: ${browserBin}`);
      await withHeadlessBrowser(browserBin, async ({ send, evalJs, goto, wait, events }) => {
        for (const [locale, htmlPath] of [['zh-CN', FILES.zhHtml], ['en', FILES.enHtml]]) {
          const fileUrl = pathToFileURL(htmlPath).href;
          events.length = 0;

          await check(`${locale}: double-click copy does not corrupt label and fallbackCopy failure reports error honestly`, async () => {
            await goto(`${fileUrl}#s07`);
            // Rapid double-click with working clipboard
            const doubleRes = await evalJs(`(async () => {
              window.__copied = [];
              Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async v => window.__copied.push(v) } });
              const btn = document.querySelector('#pcard-s07-2 .copy-btn');
              btn.click();
              await new Promise(r => setTimeout(r, 150));
              btn.click();
              await new Promise(r => setTimeout(r, 1850));
              return { finalText: btn.textContent, expected: UI.copyLabel, done: btn.classList.contains('done'), copiedCount: window.__copied.length, copiedText: window.__copied[0] };
            })()`);
            assert.equal(doubleRes.finalText, doubleRes.expected);
            assert.equal(doubleRes.done, false);
            assert.equal(doubleRes.copiedText, (locale === 'zh-CN' ? zh : en).DOCS.find(d => d.id === 's07').prompts[2].text);

            // Forced copy failure via fallbackCopy returning false
            const failRes = await evalJs(`(async () => {
              Object.defineProperty(navigator, 'clipboard', { configurable: true, value: undefined });
              document.execCommand = () => false;
              const btn = document.querySelector('#pcard-s07-0 .copy-btn');
              btn.click();
              await new Promise(r => setTimeout(r, 50));
              return { text: btn.textContent, failLabel: UI.copyFailedLabel, hasFail: btn.classList.contains('fail'), hasDone: btn.classList.contains('done') };
            })()`);
            assert.equal(failRes.text, failRes.failLabel);
            assert.equal(failRes.hasFail, true);
            assert.equal(failRes.hasDone, false);
          });

          await check(`${locale}: glossary jump -> return button -> browser Back/Forward keeps clean history & restores returnFrom`, async () => {
            await goto(`${fileUrl}#s07`);
            const nav = await evalJs(`(async () => {
              const len0 = history.length;
              document.querySelector('#pcard-s07-2 .inline-term').click();
              await new Promise(r => setTimeout(r, 120));
              const atGloss = { hash: location.hash, len: history.length, hasReturn: !!document.getElementById('returnBackBtn'), floatShow: document.getElementById('floatBackBtn').classList.contains('show') };
              document.getElementById('returnBackBtn').click();
              await new Promise(r => setTimeout(r, 200));
              const afterReturn = { hash: location.hash, len: history.length, doc: state.docId };
              history.forward();
              await new Promise(r => setTimeout(r, 200));
              const afterForward = { hash: location.hash, doc: state.docId, hasReturn: !!document.getElementById('returnBackBtn'), floatShow: document.getElementById('floatBackBtn').classList.contains('show') };
              history.back();
              await new Promise(r => setTimeout(r, 200));
              const afterBackAgain = { hash: location.hash, doc: state.docId };
              return { len0, atGloss, afterReturn, afterForward, afterBackAgain };
            })()`);
            assert.equal(nav.atGloss.hash, '#qf');
            assert.equal(nav.atGloss.hasReturn, true);
            assert.equal(nav.atGloss.floatShow, true);
            assert.equal(nav.afterReturn.hash, '#s07');
            assert.equal(nav.afterForward.hash, '#qf');
            assert.equal(nav.afterForward.hasReturn, true, 'Forward back into glossary must restore return bar');
            assert.equal(nav.afterForward.floatShow, true, 'Forward back into glossary must restore floating back button');
            assert.equal(nav.afterBackAgain.hash, '#s07');
          });

          await check(`${locale}: two-way highlight isolation, Escape suppression across child span, and Alt+ArrowLeft safety`, async () => {
            await goto(`${fileUrl}#s07`);
            const boxes = await evalJs(`(() => {
              const btn = document.querySelector('#pcard-s07-2 .p-tag[data-term="branch"]');
              btn.scrollIntoView({ block: 'center' });
              const r1 = btn.getBoundingClientRect();
              const span = btn.querySelector('.en-part');
              const r2 = span.getBoundingClientRect();
              return { btn: { x: r1.left + 6, y: r1.top + r1.height / 2 }, span: { x: r2.left + r2.width / 2, y: r2.top + r2.height / 2 } };
            })()`);
            await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: boxes.btn.x, y: boxes.btn.y });
            await wait(100);
            const linked = await evalJs(`({
              tipVisible: !document.getElementById('termTip').hidden,
              inCard: document.querySelectorAll('#pcard-s07-2 .is-linked').length,
              inSibling: document.querySelectorAll('#pcard-s07-3 .is-linked').length
            })`);
            assert.equal(linked.tipVisible, true);
            assert.ok(linked.inCard >= 2, 'Expected both top tag and inline term highlighted in active card');
            assert.equal(linked.inSibling, 0, 'Must not leak highlight to sibling card');

            await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
            await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
            await wait(80);
            await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: boxes.span.x, y: boxes.span.y });
            await wait(100);
            const afterEscMove = await evalJs(`document.getElementById('termTip').hidden`);
            assert.equal(afterEscMove, true, 'Tooltip must not reopen when moving over child span after Escape');

            const altCheck = await evalJs(`(() => {
              const before = state.docId;
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', altKey: true, bubbles: true }));
              return { before, after: state.docId };
            })()`);
            assert.equal(altCheck.after, altCheck.before, 'Alt+ArrowLeft must not hijack browser back');
          });

          await check(`${locale}: legacy #qe bookmark shows migration banner, UI-first quick intent jumps to 07-5, & 150% font / 390px dark mode has zero overflow`, async () => {
            await goto('about:blank');
            await goto(`${fileUrl}#qe`);
            const qeState = await evalJs(`({ banner: !!document.getElementById('legacyQeBanner'), doc: state.docId })`);
            assert.equal(qeState.doc, 'qe');
            assert.equal(qeState.banner, true, 'Direct #qe load must display v1 Glossary relocation notice');
            // Clicking "Go to F Glossary" jumps cleanly to qf
            await evalJs(`document.getElementById('legacyQeGoGloss').click()`);
            await wait(80);
            const afterJump = await evalJs(`({ doc: state.docId, hash: location.hash })`);
            assert.equal(afterJump.doc, 'qf');
            assert.equal(afterJump.hash, '#qf');
            // Clicking UI-first quick intent pill jumps straight to 07-5 (pcard-s07-4)
            await evalJs(`document.querySelector('[data-intent="5"]').click()`);
            await wait(120);
            const uiJump = await evalJs(`({ doc: state.docId, hasCard: !!document.getElementById('pcard-s07-4'), title: document.querySelector('#pcard-s07-4 .prompt-name')?.textContent })`);
            assert.equal(uiJump.doc, 's07');
            assert.equal(uiJump.hasCard, true);
            assert.ok(uiJump.title.startsWith('07-5'));

            await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
            await goto(`${fileUrl}#s07`);
            const resp = await evalJs(`(() => {
              applyTheme('dark');
              applyFontPct(150);
              return { overflow: document.documentElement.scrollWidth > window.innerWidth + 1 };
            })()`);
            assert.equal(resp.overflow, false, 'No horizontal overflow at 390px 150% dark mode');
            await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

            const pageErrors = events.filter(e => e.method === 'Runtime.exceptionThrown');
            const extReqs = events.filter(e => e.method === 'Network.requestWillBeSent' && /^https?:/.test(e.params.request.url));
            assert.equal(pageErrors.length, 0, 'Zero page JS errors');
            assert.equal(extReqs.length, 0, 'Zero external HTTP requests');
          });
        }
      });
    }
  }

  const passed = results.filter(r => r.ok).length;
  const failed = results.length - passed;
  console.log(`\nSummary: ${passed}/${results.length} passed, ${failed} failed.`);
  if (failed > 0) process.exitCode = 1;
})();

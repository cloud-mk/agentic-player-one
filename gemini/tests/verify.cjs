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
 *   GEMINI_TEST_TMPDIR=/path/to/temp-dir
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const {
  ZH_RULES,
  EN_RULES,
  expectedOccurrences,
  parseRenderedPromptHtml,
  inspectRenderedPrompt
} = require('./term-oracle.cjs');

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
  const tmpBase = process.env.GEMINI_TEST_TMPDIR ? path.resolve(process.env.GEMINI_TEST_TMPDIR) : os.tmpdir();
  fs.mkdirSync(tmpBase, { recursive: true });
  const profile = fs.mkdtempSync(path.join(tmpBase, 'apo-gemini-verify-'));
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
    const ver = await send('Browser.getVersion').catch(() => null);
    if (ver && ver.product) console.log(`  Browser product: ${ver.product}`);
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
  let zh, en, zhMd, enMd, readme;

  await check('required Gemini files exist, inline JS syntax is valid, and #copyStatus DOM ID is unique', () => {
    for (const [k, p] of Object.entries(FILES)) assert.ok(fs.existsSync(p), `Missing ${k}: ${p}`);
    zh = loadGeminiHtml(FILES.zhHtml);
    en = loadGeminiHtml(FILES.enHtml);
    zhMd = parseMarkdownPrompts(FILES.zhMd);
    enMd = parseMarkdownPrompts(FILES.enMd);
    readme = fs.readFileSync(FILES.readme, 'utf8');
    assert.equal((zh.html.match(/id="copyStatus"/g) || []).length, 1, 'ZH HTML must have unique #copyStatus');
    assert.equal((en.html.match(/id="copyStatus"/g) || []).length, 1, 'EN HTML must have unique #copyStatus');
  });

  await check('zero external runtime scripts, stylesheets, or font links in both HTML files', () => {
    for (const [label, html] of [['ZH', zh.html], ['EN', en.html]]) {
      assert.equal(/<(?:script|link|img)[^>]+(?:src|href)=["']https?:/i.test(html), false, `${label} loads external runtime resource`);
      assert.equal(/@import\s+url\(/i.test(html), false, `${label} uses @import`);
    }
  });

  await check('30 prompts match verbatim between HTML and Markdown in both locales, with When/Send-to metadata', () => {
    const zhPrompts = zh.DOCS.flatMap(d => d.prompts);
    const enPrompts = en.DOCS.flatMap(d => d.prompts);
    assert.equal(zhPrompts.length, 30);
    assert.equal(enPrompts.length, 30);
    assert.equal(zhMd.prompts.length, 30);
    assert.equal(enMd.prompts.length, 30);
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

  await check('independent plain-text oracle validates 05-4, ordinary-sense exclusions, placeholder rules, and 100% single-binding removal mutation', () => {
    const allIds = [...zh.GLOSSARY.map(g => g.id)].sort();
    assert.deepEqual(Object.keys(ZH_RULES).sort(), allIds, 'ZH oracle IDs must match 45 glossary terms');
    assert.deepEqual(Object.keys(EN_RULES).sort(), allIds, 'EN oracle IDs must match 45 glossary terms');

    // Verify 05-4 per-occurrence expectations (including closing guardrails and case variants)
    const p054Zh = zh.DOCS.find(d => d.id === 's05').prompts[3].text;
    const p054En = en.DOCS.find(d => d.id === 's05').prompts[3].text;
    const o054Zh = expectedOccurrences(p054Zh, 'zh');
    const o054En = expectedOccurrences(p054En, 'en');
    assert.equal(o054Zh.occurrences.filter(x => x.id === 'merge').length, 4, '05-4 ZH must bind all 4 merge occurrences');
    assert.equal(o054En.occurrences.filter(x => x.id === 'merge').length, 4, '05-4 EN must bind all 4 merge occurrences (merging/Merging/Merge/merge)');
    assert.ok(o054Zh.occurrences.filter(x => x.id === 'release').length >= 2 && o054Zh.occurrences.filter(x => x.id === 'deploy').length >= 2, '05-4 ZH must bind release & deploy in body and closing guardrail');
    assert.ok(o054En.occurrences.filter(x => x.id === 'release').length >= 2 && o054En.occurrences.filter(x => x.id === 'deploy').length >= 2, '05-4 EN must bind release & deploy in body and closing guardrail');

    // Placeholders must never bind terms; synthetic bound placeholder must be rejected
    assert.deepEqual(expectedOccurrences('请处理【合并、推送、PR、Issue、SPEC.md】。', 'zh').occurrences, []);
    assert.deepEqual(expectedOccurrences('Handle [merge, push, PR, Issue, SPEC.md].', 'en').occurrences, []);
    assert.ok(
      inspectRenderedPrompt('【合并】', '<span class="prompt-slot">【<button type="button" class="inline-term" data-term="merge">合并</button>】</span>', 'zh')
        .errors.some(e => e.problem === 'bound placeholder'),
      'Oracle must reject inline term inside .prompt-slot'
    );

    // Ordinary-language homographs must NOT be misbound
    const zhOrdinarySamples = [
      ['本次做到提交 PR 为止。', 'commit'],
      ['请独立审查这份已提交的合并请求 PR。', 'commit'],
      ['以 Comment 表态提交到该 PR。', 'commit'],
      ['请按对应分支执行：', 'branch'],
      ['打上 bug 或 enhancement 标签。', 'tag'],
      ['已发布版本标签 Tag', 'release']
    ];
    for (const [sample, forbiddenId] of zhOrdinarySamples) {
      assert.equal(expectedOccurrences(sample, 'zh').occurrences.some(x => x.id === forbiddenId), false, `ZH ordinary sense misbound ${forbiddenId} in: ${sample}`);
      assert.equal(zh.analyzePrompt(sample, 'neg').termIds.includes(forbiddenId), false, `ZH runtime misbound ${forbiddenId} in: ${sample}`);
    }
    const enOrdinarySamples = [
      ['I want to build a small tool.', 'build'],
      ['Generate one ready-to-copy build prompt.', 'build'],
      ['Do not edit production code.', 'env-stage'],
      ['Re-run relevant checks.', 'actions'],
      ['List specific issues and concise fixes.', 'issues'],
      ['My issue fits one of these.', 'issues'],
      ['Pinpoint the commit that caused the issue.', 'issues'],
      ['Whether to log it under GitHub Issues.', 'log'],
      ['Deploy verified release [version].', 'release']
    ];
    for (const [sample, forbiddenId] of enOrdinarySamples) {
      assert.equal(expectedOccurrences(sample, 'en').occurrences.some(x => x.id === forbiddenId), false, `EN ordinary sense misbound ${forbiddenId} in: ${sample}`);
      assert.equal(en.analyzePrompt(sample, 'neg').termIds.includes(forbiddenId), false, `EN runtime misbound ${forbiddenId} in: ${sample}`);
    }

    // Hand-labeled semantic probes (exact hardcoded expected spans, not derived from any matcher)
    const HAND_LABELED_PROBES = [
      {
        locale: 'zh',
        sample: '检查对应分支是否已推送。',
        expected: [
          { id: 'branch', text: '分支', start: 4, end: 6 },
          { id: 'push', text: '推送', start: 9, end: 11 }
        ]
      },
      {
        locale: 'zh',
        sample: '请按对应分支执行：',
        expected: []
      },
      {
        locale: 'zh',
        sample: '把【合并到 main 的分支】合并 Merge 到 main。',
        expected: [
          { id: 'merge', text: '合并 Merge', start: 15, end: 23 },
          { id: 'main', text: 'main', start: 26, end: 30 }
        ]
      },
      {
        locale: 'en',
        sample: 'Verify there are no issues before opening a PR.',
        expected: [
          { id: 'pr', text: 'PR', start: 44, end: 46 }
        ]
      },
      {
        locale: 'en',
        sample: 'Search existing GitHub Issues or open a new Issue.',
        expected: [
          { id: 'issues', text: 'GitHub Issues', start: 16, end: 29 },
          { id: 'issues', text: 'Issue', start: 44, end: 49 }
        ]
      }
    ];
    for (const probe of HAND_LABELED_PROBES) {
      const data = probe.locale === 'zh' ? zh : en;
      const oracleHits = expectedOccurrences(probe.sample, probe.locale).occurrences.map(({ id, text, start, end }) => ({ id, text, start, end }));
      const runtimeButtons = parseRenderedPromptHtml(data.analyzePrompt(probe.sample, 'probe').html).buttons.map(({ id, text, start, end }) => ({ id, text, start, end }));
      assert.deepEqual(oracleHits, probe.expected, `Oracle mismatch on hand-labeled ${probe.locale} probe: ${probe.sample}`);
      assert.deepEqual(runtimeButtons, probe.expected, `Runtime mismatch on hand-labeled ${probe.locale} probe: ${probe.sample}`);
    }

    // Exhaustive single-binding removal mutation check across all 60 prompts
    const btnRe = /<button\b[^>]*class="inline-term"[^>]*data-term="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g;
    let totalMutants = 0;
    for (const [locale, data] of [['zh', zh], ['en', en]]) {
      for (const doc of data.DOCS) {
        doc.prompts.forEach((p, idx) => {
          const rendered = data.analyzePrompt(p.text, `${doc.id}-${idx}`).html;
          assert.deepEqual(inspectRenderedPrompt(p.text, rendered, locale).errors, [], `${locale} ${p.id} baseline must pass oracle`);
          for (const m of rendered.matchAll(btnRe)) {
            const mutated = rendered.slice(0, m.index) + m[2] + rendered.slice(m.index + m[0].length);
            const res = inspectRenderedPrompt(p.text, mutated, locale);
            assert.ok(
              res.errors.some(e => e.id === m[1] && e.problem === 'unbound'),
              `Mutation undetected in ${locale} ${p.id} after removing ${m[1]} (${m[2]})`
            );
            totalMutants++;
          }
        });
      }
    }
    assert.ok(totalMutants >= 600, `Expected >=600 single-binding mutations tested, got ${totalMutants}`);
  });

  await check('all 60 prompts match per-occurrence oracle, Markdown concept lists, doc.terms, & documented lexical boundaries (45/45 terms)', () => {
    const usedZh = new Set();
    const usedEn = new Set();
    const allowedCrossLangDiffs = {
      '06-1': { zhOnly: ['branch'], enOnly: [] },
      '07-2': { zhOnly: ['repository'], enOnly: [] },
      'E-3': { zhOnly: ['push'], enOnly: [] }
    };
    let flatIdx = 0;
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
        const iz = inspectRenderedPrompt(pz.text, az.html, 'zh');
        const ie = inspectRenderedPrompt(pe.text, ae.html, 'en');
        assert.deepEqual(iz.errors, [], `ZH oracle errors in ${pz.id}: ${JSON.stringify(iz.errors)}`);
        assert.deepEqual(ie.errors, [], `EN oracle errors in ${pe.id}: ${JSON.stringify(ie.errors)}`);
        assert.deepEqual([...az.termIds], iz.termIds, `ZH termIds order mismatch in ${pz.id}`);
        assert.deepEqual([...ae.termIds], ie.termIds, `EN termIds order mismatch in ${pe.id}`);
        assert.equal((pz.text.match(/【[^】]*】/g) || []).length, (az.html.match(/<span class="prompt-slot">/g) || []).length, `ZH .prompt-slot count mismatch in ${pz.id}`);
        assert.equal((pe.text.match(/\[[^\]]*\]/g) || []).length, (ae.html.match(/<span class="prompt-slot">/g) || []).length, `EN .prompt-slot count mismatch in ${pe.id}`);
        assert.equal(pz.text.includes('Pull Request (PR)'), false, `ZH Pull Request (PR) must be 合并请求 PR in ${pz.id}`);
        assert.equal(/[（(][A-Za-z][A-Za-z0-9 /._-]*[）)]/.test(pz.text.replace(/（若有 Git）/g, '')), false, `Parenthesized English term left in ZH ${pz.id}`);

        // Verify Markdown per-card concept list matches independent oracle exactly
        const expectedZhMdTerms = iz.termIds.map(id => `${zh.GLOSSARY_MAP[id].name} (\`${zh.GLOSSARY_MAP[id].en}\`)`).join(' · ');
        const expectedEnMdTerms = ie.termIds.map(id => `\`${en.GLOSSARY_MAP[id].en}\``).join(' · ');
        const actualZhMdTerms = (zhMd.prompts[flatIdx].meta.split('**本条术语**：')[1] || '').trim();
        const actualEnMdTerms = (enMd.prompts[flatIdx].meta.split('**Terms**: ')[1] || '').trim();
        assert.equal(actualZhMdTerms, expectedZhMdTerms, `ZH Markdown concept list mismatch in ${pz.id}`);
        assert.equal(actualEnMdTerms, expectedEnMdTerms, `EN Markdown concept list mismatch in ${pe.id}`);

        // Verify cross-language differences are strictly limited to documented natural phrasing differences
        const zhOnly = iz.termIds.filter(id => !ie.termIds.includes(id)).sort();
        const enOnly = ie.termIds.filter(id => !iz.termIds.includes(id)).sort();
        const expectedDiff = allowedCrossLangDiffs[pz.id] || { zhOnly: [], enOnly: [] };
        assert.deepEqual({ zhOnly, enOnly }, expectedDiff, `Unexpected cross-language concept diff in ${pz.id}`);

        iz.termIds.forEach(t => { dzActual.add(t); usedZh.add(t); });
        ie.termIds.forEach(t => { deActual.add(t); usedEn.add(t); });
        flatIdx++;
      }
      assert.deepEqual([...dzActual].sort(), [...(dz.terms || [])].sort(), `ZH doc.terms mismatch in ${dz.id}`);
      assert.deepEqual([...deActual].sort(), [...(de.terms || [])].sort(), `EN doc.terms mismatch in ${de.id}`);
    }
    assert.equal(usedZh.size, 45, 'Not all 45 ZH glossary terms used in fixed text');
    assert.equal(usedEn.size, 45, 'Not all 45 EN glossary terms used in fixed text');
  });

  await check('zero full-width colons in EN, zero HTML-only promises in MD, and zero retired bloat/private phrases', () => {
    assert.equal(enMd.md.includes('：'), false, 'Found full-width Chinese colon in EN Markdown');
    assert.equal(en.html.includes('：'), false, 'Found full-width Chinese colon in EN HTML');
    assert.equal(zhMd.md.includes('悬停/聚焦即看短解，点击直达此处并支持一键返回原提示词'), false, 'Found HTML-only instruction in ZH Markdown');
    assert.equal(enMd.md.includes('click to jump here and return in one tap'), false, 'Found HTML-only instruction in EN Markdown');
    const bannedZh = ['不要编造', '不编造', '不要强造', '无写入权限', '会议纪要', '家机', '彻底避免 AI 改错项目'];
    for (const phrase of bannedZh) {
      assert.equal(zhMd.md.includes(phrase), false, `Forbidden phrase in ZH MD: ${phrase}`);
      assert.equal(zh.html.includes(phrase), false, `Forbidden phrase in ZH HTML: ${phrase}`);
    }
    assert.equal(readme.includes('授权止点'), false, 'Stale coined term 授权止点 in gemini/README.md');
    for (const [label, txt] of [['ZH HTML', zh.html], ['ZH MD', zhMd.md], ['EN HTML', en.html], ['EN MD', enMd.md], ['README', readme]]) {
      assert.equal(txt.includes('★'), false, `Decorative ★ must be removed from ${label}`);
    }
    const zhS07_5 = zh.analyzePrompt(zh.DOCS.find(d => d.id === 's07').prompts[4].text, 's07-4');
    assert.ok(zhS07_5.html.includes('>合并请求 PR</button>'), '合并请求 PR must merge into a single .inline-term pill');
    assert.ok(zhS07_5.html.includes('>回归测试 Regression Test</button>'), '回归测试 Regression Test must merge into a single .inline-term pill');
    const bannedEn = ['meeting notes', 'Home <-> Work', 'without inventing errors', 'never invent one', 'rather than inventing results'];
    for (const phrase of bannedEn) {
      assert.equal(enMd.md.includes(phrase), false, `Forbidden phrase in EN MD: ${phrase}`);
      assert.equal(en.html.includes(phrase), false, `Forbidden phrase in EN HTML: ${phrase}`);
    }
  });

  await check('all 11 QUICK_INTENTS & s07 (07-1..07-7) contracts pass, including 07-4 Comment Review, SPEC sync, and E-3 workflow check', () => {
    for (const [label, data] of [['ZH', zh], ['EN', en]]) {
      assert.equal(data.QUICK_INTENTS.length, 11);
      for (const q of data.QUICK_INTENTS) {
        const doc = data.DOCS.find(d => d.id === q.docId);
        assert.ok(doc && doc.prompts[q.pIdx], `Invalid QUICK_INTENT in ${label}: ${JSON.stringify(q)}`);
      }
      const s07 = data.DOCS.find(d => d.id === 's07');
      assert.equal(s07.prompts.length, 7, `${label} s07 should have 7 prompts (07-1..07-7)`);
      assert.deepEqual([...s07.prompts.map(p => p.id)], ['07-1', '07-2', '07-3', '07-4', '07-5', '07-6', '07-7']);
      assert.match(s07.prompts[2].text, /SPEC\.md[\s\S]*README\.md/);
      assert.match(s07.prompts[3].text, /Comment/);
      assert.match(s07.prompts[3].text, /GitHub Review/);
      assert.match(s07.prompts[4].text, /SPEC\.md[\s\S]*README\.md/);
      const qe = data.DOCS.find(d => d.id === 'qe');
      assert.match(qe.prompts[2].text, /Checks \/ Actions/);
    }
    const zhS07 = zh.DOCS.find(d => d.id === 's07');
    assert.match(zhS07.prompts[5].text, /先给 UI 界面.*倒推功能代码/);
    assert.match(zhS07.notes[1].text, /06 发布.*06-1.*A-1/);
    assert.match(en.DOCS.find(d => d.id === 's07').notes[1].text, /06 Release.*06-1.*A-1/);
    assert.equal(zhMd.md.includes('<strong>'), false, 'No stray HTML <strong> tag in ZH MD');
    assert.equal(enMd.md.includes('<strong>'), false, 'No stray HTML <strong> tag in EN MD');
    assert.equal(/[^\n]\n---(?:\n|$)/.test(zhMd.md), false, 'Horizontal rule --- in ZH MD must be preceded by a blank line');
    assert.equal(/[^\n]\n---(?:\n|$)/.test(enMd.md), false, 'Horizontal rule --- in EN MD must be preceded by a blank line');
    assert.equal(zhMd.md.includes('请用 07-6'), false, 'Stale 07-6 rollback link in ZH MD');
    assert.equal(enMd.md.includes('use 07-6'), false, 'Stale 07-6 rollback link in EN MD');
    assert.equal(zh.DOCS.find(d => d.id === 'qd').prompts[0].text.includes('未提交改动和本地分支是否已 Push'), false, 'ZH D-1 must not claim uncommitted edits can be pushed');
    assert.equal(en.DOCS.find(d => d.id === 'qd').prompts[0].text.includes('uncommitted edits, and local branches are Pushed'), false, 'EN D-1 must not claim uncommitted edits can be pushed');
    assert.match(zh.GLOSSARY_MAP.release.desc, /泛指[\s\S]*GitHub Release/);
    assert.match(en.GLOSSARY_MAP.release.desc, /broadly means[\s\S]*GitHub Release/);
    const rootLicense = fs.readFileSync(path.resolve(gemDir, '../LICENSE'), 'utf8').replace(/\r\n/g, '\n').trim();
    const htmlEscLicense = rootLicense.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    for (const [label, txt, expectedLic] of [
      ['ZH HTML', zh.html, htmlEscLicense],
      ['EN HTML', en.html, htmlEscLicense],
      ['ZH MD', zhMd.md, rootLicense],
      ['EN MD', enMd.md, rootLicense]
    ]) {
      assert.ok(txt.includes(expectedLic), `${label} must embed verbatim root LICENSE 1.2`);
      assert.ok(txt.includes('https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/LICENSE'), `${label} must link v2.0.0 LICENSE`);
      assert.ok(txt.includes('https://github.com/cloud-mk/agentic-player-one/blob/v2.0.0/TRADEMARK.md'), `${label} must link v2.0.0 TRADEMARK`);
    }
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
              document.querySelector('#pcard-s07-3 .inline-term').click();
              await new Promise(r => setTimeout(r, 120));
              const atGloss = { hash: location.hash, hasReturn: !!document.getElementById('returnBackBtn'), floatShow: document.getElementById('floatBackBtn').classList.contains('show') };
              document.getElementById('returnBackBtn').click();
              await new Promise(r => setTimeout(r, 200));
              const afterReturn = { hash: location.hash, doc: state.docId };
              history.forward();
              await new Promise(r => setTimeout(r, 200));
              const afterForward = { hash: location.hash, doc: state.docId, hasReturn: !!document.getElementById('returnBackBtn'), floatShow: document.getElementById('floatBackBtn').classList.contains('show') };
              history.back();
              await new Promise(r => setTimeout(r, 200));
              const afterBackAgain = { hash: location.hash, doc: state.docId };
              return { atGloss, afterReturn, afterForward, afterBackAgain };
            })()`);
            assert.equal(nav.atGloss.hash, '#qf');
            assert.equal(nav.atGloss.hasReturn, true);
            assert.equal(nav.atGloss.floatShow, true);
            assert.equal(nav.afterReturn.hash, '#s07');
            assert.equal(nav.afterForward.hash, '#qf');
            assert.equal(nav.afterForward.hasReturn, true);
            assert.equal(nav.afterForward.floatShow, true);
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
              inSibling: document.querySelectorAll('#pcard-s07-4 .is-linked').length
            })`);
            assert.equal(linked.tipVisible, true);
            assert.ok(linked.inCard >= 2);
            assert.equal(linked.inSibling, 0);

            await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
            await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
            await wait(80);
            await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: boxes.span.x, y: boxes.span.y });
            await wait(100);
            const afterEscMove = await evalJs(`document.getElementById('termTip').hidden`);
            assert.equal(afterEscMove, true);

            const altCheck = await evalJs(`(() => {
              const before = state.docId;
              document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', altKey: true, bubbles: true }));
              return { before, after: state.docId };
            })()`);
            assert.equal(altCheck.after, altCheck.before);
          });

          await check(`${locale}: 05-4 DOM TreeWalker finds zero unbound terms & closing guardrail links all 5 merge elements cleanly`, async () => {
            await goto(`${fileUrl}#s05`);
            const domCheck = await evalJs(`(() => {
              const card = document.getElementById('pcard-s05-3');
              const promptEl = card.querySelector('.prompt-text');
              const walker = document.createTreeWalker(promptEl, NodeFilter.SHOW_TEXT);
              const rawSegments = [];
              let node;
              while ((node = walker.nextNode())) {
                if (node.parentElement && node.parentElement.closest('.inline-term, .prompt-slot')) continue;
                rawSegments.push(node.nodeValue);
              }
              const plainOutside = rawSegments.join(' ');
              const mergeInline = [...card.querySelectorAll('.inline-term[data-term="merge"]')].map(e => e.textContent);
              const mergeTop = [...card.querySelectorAll('.p-tag[data-term="merge"]')].length;
              const topTags = [...card.querySelectorAll('.p-tag')].map(e => e.dataset.term);
              const lastMerge = card.querySelectorAll('.inline-term[data-term="merge"]')[mergeInline.length - 1];
              lastMerge.scrollIntoView({ block: 'center' });
              const r = lastMerge.getBoundingClientRect();
              return { plainOutside, mergeInline, mergeTop, topTags, lastMergePos: { x: r.left + r.width / 2, y: r.top + r.height / 2 } };
            })()`);
            const oracle054 = expectedOccurrences((locale === 'zh-CN' ? zh : en).DOCS.find(d => d.id === 's05').prompts[3].text, locale === 'zh-CN' ? 'zh' : 'en');
            assert.deepEqual(domCheck.topTags, oracle054.termIds, '05-4 live DOM top .p-tag list must match oracle');
            assert.equal(domCheck.mergeTop, 1, '05-4 must have 1 top merge .p-tag');
            assert.equal(domCheck.mergeInline.length, 4, `05-4 must have 4 inline merge buttons, got ${JSON.stringify(domCheck.mergeInline)}`);
            if (locale === 'zh-CN') {
              assert.equal(/合并|提交|发版|发布|部署|分支/.test(domCheck.plainOutside), false, `Unbound ZH term remained in 05-4 plain text: ${domCheck.plainOutside}`);
              assert.equal(domCheck.mergeInline[3], '合并', 'Final closing guardrail 合并 must be bound');
            } else {
              assert.equal(/\b(?:merge|merging|commit|commits|release|deploy|deployment|branch)\b/i.test(domCheck.plainOutside), false, `Unbound EN term remained in 05-4 plain text: ${domCheck.plainOutside}`);
              assert.equal(domCheck.mergeInline[3], 'merge', 'Final closing guardrail merge must be bound');
            }

            // Hover closing-guardrail merge button -> all 5 [data-term="merge"] in 05-4 linked, 0 in sibling cards
            await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: domCheck.lastMergePos.x, y: domCheck.lastMergePos.y });
            await wait(100);
            const hoverRes = await evalJs(`({
              tipVisible: !document.getElementById('termTip').hidden,
              linkedIn054: document.querySelectorAll('#pcard-s05-3 .is-linked[data-term="merge"]').length,
              linkedInSiblings: [...document.querySelectorAll('.prompt-card .is-linked')].filter(el => el.closest('.prompt-card').id !== 'pcard-s05-3').length
            })`);
            assert.equal(hoverRes.tipVisible, true, 'Hover on 05-4 closing-guardrail merge must open tooltip');
            assert.equal(hoverRes.linkedIn054, 5, 'All 5 merge elements in 05-4 (1 top tag + 4 inline) must link');
            assert.equal(hoverRes.linkedInSiblings, 0, 'Zero cross-card highlight leakage');

            // Keyboard focus on closing-guardrail merge button -> tooltip + all 5 linked
            await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape' });
            await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape' });
            await wait(60);
            const focusRes = await evalJs(`(() => {
              const btns = document.querySelectorAll('#pcard-s05-3 .inline-term[data-term="merge"]');
              btns[btns.length - 1].focus();
              return {
                tipVisible: !document.getElementById('termTip').hidden,
                linkedIn054: document.querySelectorAll('#pcard-s05-3 .is-linked[data-term="merge"]').length
              };
            })()`);
            assert.equal(focusRes.tipVisible, true, 'Keyboard focus on 05-4 closing-guardrail merge must open tooltip');
            assert.equal(focusRes.linkedIn054, 5, 'Keyboard focus must link all 5 merge elements in 05-4');
          });

          await check(`${locale}: #qe retains migration banner on Back, unknown hash warns clearly, 07-4/07-6 quick intents work, & 390px 150% dark mode has zero overflow`, async () => {
            // 1. Direct #qe -> navigate to #s07 -> browser Back must restore #legacyQeBanner
            await goto('about:blank');
            await goto(`${fileUrl}#qe`);
            const qeNav = await evalJs(`(async () => {
              const initialBanner = !!document.getElementById('legacyQeBanner');
              goDoc('s07', true);
              await new Promise(r => setTimeout(r, 120));
              const atS07 = { doc: state.docId, banner: !!document.getElementById('legacyQeBanner') };
              history.back();
              await new Promise(r => setTimeout(r, 200));
              const afterBack = { doc: state.docId, hash: location.hash, banner: !!document.getElementById('legacyQeBanner') };
              return { initialBanner, atS07, afterBack };
            })()`);
            assert.equal(qeNav.initialBanner, true, 'Direct #qe load must display migration banner');
            assert.equal(qeNav.atS07.doc, 's07');
            assert.equal(qeNav.atS07.banner, false);
            assert.equal(qeNav.afterBack.doc, 'qe');
            assert.equal(qeNav.afterBack.banner, true, 'Browser Back to #qe must restore migration banner');

            // 2. Unknown hash displays #unknownHashBanner on s01
            await goto('about:blank');
            await goto(`${fileUrl}#unknown-old-anchor`);
            const unk = await evalJs(`({ doc: state.docId, banner: !!document.getElementById('unknownHashBanner'), text: document.getElementById('unknownHashBanner')?.textContent || '' })`);
            assert.equal(unk.doc, 's01');
            assert.equal(unk.banner, true, 'Unknown hash must show re-select banner');
            assert.ok(unk.text.includes('unknown-old-anchor'));

            // 3. Quick intent pills jump to 07-4 (review PR) and 07-6 (UI-first redesign)
            await evalJs(`document.querySelector('[data-intent="7"]').click()`);
            await wait(120);
            const revJump = await evalJs(`({ doc: state.docId, title: document.querySelector('#pcard-s07-3 .prompt-name')?.textContent || '' })`);
            assert.equal(revJump.doc, 's07');
            assert.ok(revJump.title.startsWith('07-4'));

            await evalJs(`document.querySelector('[data-intent="5"]').click()`);
            await wait(120);
            const uiJump = await evalJs(`({ doc: state.docId, title: document.querySelector('#pcard-s07-5 .prompt-name')?.textContent || '' })`);
            assert.equal(uiJump.doc, 's07');
            assert.ok(uiJump.title.startsWith('07-6'));

            // 3b. Verify 3-tier visual hierarchy (#14, #17, #18): deep-ink heading > body > 600-weight single-pill term + warm .prompt-slot
            const visual = await evalJs(`(() => {
              const titleEl = document.querySelector('#pcard-s07-4 .prompt-title-text');
              const idEl = document.querySelector('#pcard-s07-4 .prompt-id');
              const bodyEl = document.querySelector('#pcard-s07-4 .prompt-text');
              const termEl = document.querySelector('#pcard-s07-4 .inline-term');
              const slotEl = document.querySelector('#pcard-s07-4 .prompt-slot');
              const terms = [...document.querySelectorAll('#pcard-s07-4 .inline-term')].map(e => e.textContent);
              return {
                idText: idEl?.textContent || '',
                titleSize: parseFloat(getComputedStyle(titleEl).fontSize),
                bodySize: parseFloat(getComputedStyle(bodyEl).fontSize),
                termSize: parseFloat(getComputedStyle(termEl).fontSize),
                titleColor: getComputedStyle(titleEl).color,
                termColor: getComputedStyle(termEl).color,
                termWeight: getComputedStyle(termEl).fontWeight,
                slotBg: getComputedStyle(slotEl).backgroundColor,
                nestedInSlot: document.querySelectorAll('#pcard-s07-4 .prompt-slot .inline-term').length,
                terms
              };
            })()`);
            assert.equal(visual.idText, '07-5');
            assert.ok(visual.titleSize >= 17.5 && visual.titleSize > visual.bodySize && visual.bodySize > visual.termSize, '3-tier size step title > body > term');
            assert.notEqual(visual.titleColor, visual.termColor, 'Title ink must differ from inline term accent');
            assert.equal(visual.termWeight, '600', 'Inline term weight must be 600');
            assert.notEqual(visual.slotBg, 'rgba(0, 0, 0, 0)', '.prompt-slot must have visible tint background');
            assert.equal(visual.nestedInSlot, 0, 'Zero inline terms inside .prompt-slot');
            if (locale === 'zh-CN') {
              assert.ok(visual.terms.includes('合并请求 PR'), 'Live DOM renders unified 合并请求 PR pill');
              assert.ok(visual.terms.includes('回归测试 Regression Test'), 'Live DOM renders unified 回归测试 Regression Test pill');
            }

            // 4. 390px + 150% font + dark mode zero horizontal overflow
            await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 1, mobile: false });
            await goto(`${fileUrl}#s07`);
            const resp = await evalJs(`(() => {
              applyTheme('dark');
              applyFontPct(150);
              return { overflow: document.documentElement.scrollWidth > window.innerWidth + 1, copyStatusCount: document.querySelectorAll('#copyStatus').length };
            })()`);
            assert.equal(resp.overflow, false, 'No horizontal overflow at 390px 150% dark mode');
            assert.equal(resp.copyStatusCount, 1, 'Unique #copyStatus element in live DOM');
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

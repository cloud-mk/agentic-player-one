const fs = require('node:fs');
const path = require('node:path');
const { tasks, sections, terms, quick, ui, resources, legacy } = require('../src/content.cjs');
const { inspectPrompt } = require('./term-coverage.cjs');
const root = path.resolve(__dirname, '..');
const RELEASE_TAG = 'v2.0.0';
const LICENSE_URL = `https://github.com/cloud-mk/agentic-player-one/blob/${RELEASE_TAG}/LICENSE`;
const TRADEMARK_URL = `https://github.com/cloud-mk/agentic-player-one/blob/${RELEASE_TAG}/TRADEMARK.md`;
const SITE_URL = 'https://cloud-mk.github.io/agentic-player-one/';
const licenseText = fs.readFileSync(path.resolve(root, '../LICENSE'), 'utf8').replace(/\r\n/g, '\n').trim();
const termMap = new Map(terms.map(term => [term.id, term]));
const token = /\{\{([a-z-]+)\|([^{}]+)\}\}/g;
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const plain = value => value.replace(token, (_, id, label) => label);
const used = value => [...new Set([...value.matchAll(token)].map(match => match[1]))];
function validate() {
  const ids = new Set();
  for (const item of tasks) {
    if (ids.has(item.id)) throw new Error(`Duplicate task ${item.id}`);
    ids.add(item.id);
    if (!sections.some(section => section.id === item.section)) throw new Error(`Unknown section ${item.section}`);
    for (const locale of ['zh','en']) {
      if (!ui[locale].actions[item.action]) throw new Error(`Unknown action ${item.action}`);
      for (const key of ['title','when','fill','example','prompt','look']) if (!item[locale][key]?.trim()) throw new Error(`Missing ${locale}.${item.id}.${key}`);
      for (const id of used(item[locale].prompt)) if (!termMap.has(id)) throw new Error(`Unknown term ${id} in ${item.id}`);
      if (/\{\{|\}\}/.test(plain(item[locale].prompt))) throw new Error(`Unparsed token in ${item.id}`);
      const placeholders = item[locale].prompt.match(locale === 'zh' ? /【[^】]*】/g : /\[[^\]]*\]/g) || [];
      if (placeholders.some(part => part.includes('{{'))) throw new Error(`Term inside a placeholder in ${item.id}`);
      const coverage = inspectPrompt(item[locale].prompt, locale, terms);
      if (coverage.errors.length) throw new Error(`Incomplete term coverage in ${locale}.${item.id}: ${coverage.errors.map(error => `${error.id} ${JSON.stringify(error.label)} @${error.start}: ${error.problem}`).join('; ')}`);
    }
  }
  for (const item of tasks) for (const id of item.next) if (!ids.has(id)) throw new Error(`Missing next ${item.id} -> ${id}`);
  for (const id of quick) if (!ids.has(id)) throw new Error(`Missing quick entry ${id}`);
}
function formatPrompt(item, locale) {
  let index = 0;
  const source = item[locale].prompt;
  let result = '';
  let cursor = 0;
  const placeholders = value => escape(value).replace(locale === 'zh' ? /【[^】]*】/g : /\[[^\]]*\]/g, '<mark>$&</mark>');
  for (const match of source.matchAll(token)) {
    result += placeholders(source.slice(cursor, match.index));
    result += `<a class="word" id="word-${item.id}-${index++}" data-term="${match[1]}" href="#term-${match[1]}">${escape(match[2])}</a>`;
    cursor = match.index + match[0].length;
  }
  return result + placeholders(source.slice(cursor));
}
const file = (locale, ext) => `Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.${ext}`;
const label = (item, locale) => `${item.number} ${item[locale].title}`;
function html(locale) {
  const text = ui[locale];
  const other = locale === 'zh' ? 'en' : 'zh';
  const activeTerms = new Set(tasks.flatMap(item => used(item[locale].prompt)));
  const glossary = terms.filter(term => activeTerms.has(term.id));
  const data = { ui:text, terms:Object.fromEntries(glossary.map(term => [term.id, {definition:term[`${locale}Definition`]}])), tasks:Object.fromEntries(tasks.map(item => [item.id, label(item,locale)])), legacy:Object.fromEntries(Object.entries(legacy).map(([id,item])=>[id,{ target:item.target, description:item[locale] }])) };
  const body = sections.map(section => `<section class="step" id="${section.id}" tabindex="-1">
<div class="section-heading"><span class="chapter-number">${section.number}</span><h2>${escape(section[locale])}</h2></div><p class="section-description">${escape(section[`${locale}Description`])}</p>
${tasks.filter(item => item.section === section.id).map(item => {
  const content = item[locale];
  return `<article class="task" id="${item.id}" data-action="${item.action}" data-number="${item.number}" tabindex="-1"><details><summary><h3 class="task-title"><span class="task-number">${item.number}</span>${escape(content.title)}</h3><span class="action">${escape(text.actions[item.action])}</span><span class="task-toggle" aria-hidden="true"><span class="expand-sign">＋</span><span class="collapse-sign">−</span></span></summary><div class="task-body">
<p class="guide when"><strong>${text.when}</strong>${escape(content.when)}</p>
<p class="guide fill"><strong>${text.fill}</strong>${escape(content.fill)}</p>
<p class="guide example"><strong>${text.example}</strong>${escape(content.example)}</p>
<div class="prompt-panel" role="group" aria-labelledby="prompt-label-${item.id}"><div class="prompt-toolbar"><strong id="prompt-label-${item.id}">${text.promptLabel}</strong><button class="copy" data-copy="prompt-${item.id}" id="copy-${item.id}" aria-label="${text.copy}: ${escape(label(item,locale))}">${text.copy}</button></div>
<p class="copy-feedback" hidden></p>
${used(content.prompt).length ? `<div class="task-tools"><div class="term-tags" aria-label="${text.terms}">${used(content.prompt).map(id => `<a class="term-tag" id="tag-${item.id}-${id}" data-term="${id}" href="#term-${id}"><b lang="en">${escape(termMap.get(id).en)}</b>${locale === 'zh' && termMap.get(id).zh !== termMap.get(id).en ? ` <span>${escape(termMap.get(id).zh)}</span>` : ''}</a>`).join('')}</div></div>` : ''}
<blockquote class="prompt-text" id="prompt-${item.id}" tabindex="0">${formatPrompt(item,locale)}</blockquote>
</div>
<p class="guide look"><strong>${text.look}</strong>${escape(content.look)}</p>
<nav class="next" aria-label="${text.next}"><strong>${text.next}</strong>${item.next.map(id => { const next = tasks.find(t => t.id === id); return `<a data-context id="next-${item.id}-${id}" href="#${id}">${escape(label(next,locale))}</a>`; }).join('')}</nav>
</div></details></article>`;
}).join('\n')}
</section>`).join('\n');
  return `<!DOCTYPE html>
<html lang="${text.lang}"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><meta name="description" content="${escape(text.subtitle)}"><title>${escape(text.title)} · GPT</title><script>${fs.readFileSync(path.join(root,'src/theme-init.js'),'utf8')}</script><style>${fs.readFileSync(path.join(root,'src/page.css'),'utf8')}</style></head>
<body><a class="skip" href="#start">${text.start}</a>
<header class="topbar"><div class="topbar-inner"><a class="brand" href="#start"><svg aria-hidden="true" class="brand-mark" width="32" height="32" viewBox="0 0 36 36" fill="none"><rect width="36" height="36" rx="10" fill="var(--action)"/><g stroke="var(--white)" stroke-width="2" stroke-linecap="round"><path d="M12 24V13m0 10c0-8 12-3 12-11"/><circle cx="12" cy="10" r="2.5"/><circle cx="12" cy="26" r="2.5"/></g><path d="M24 4c1.4 4.6 1.7 4.9 6 6-4.3 1.25-4.6 1.5-6 6-1.3-4.55-1.65-4.8-6-6 4.4-1.1 4.7-1.4 6-6Z" fill="var(--spark)"/></svg><span>Agentic Player One™</span></a><div class="controls"><div class="modes" role="group" aria-label="${text.map}">${['full','terms','words'].map((mode,index)=>`<button data-mode="${mode}" aria-pressed="${index===0}">${text.modes[index]}</button>`).join('')}</div><button id="theme-toggle" aria-label="${text.theme}">☾ ${text.dark}</button><label>${text.font}<select id="font-size">${[80,90,100,110,125,150].map(size=>`<option value="${size}"${size===100?' selected':''}>${size}%</option>`).join('')}</select></label><button id="menu-toggle" aria-controls="sidebar" aria-expanded="false">${text.menu}</button></div></div></header>
<div class="layout"><nav class="sidebar" id="sidebar" aria-label="${text.map}"><a href="#start">${text.start}</a><p class="small">${text.map}</p>${sections.map(section => `<a href="#${section.id}"><b>${section.number}</b>${escape(section[locale])}</a>`).join('')}<a href="#glossary">${text.glossary}</a><div class="sidebar-links"><a href="${file(other,'html')}" lang="${ui[other].lang}" hreflang="${ui[other].lang}">${text.language} ↗</a><a href="${file(locale,'md')}">${text.md} ↗</a></div></nav>
<main><div class="legacy" id="legacy-warning" hidden tabindex="-1"><p>${text.legacy}</p><p id="legacy-detail"></p><a id="legacy-destination" hidden></a> <a href="#start">${text.start}</a><button id="dismiss-legacy">${text.dismiss}</button></div>
<section class="hero" id="start" tabindex="-1"><p class="eyebrow">${text.edition}</p><h1>${text.title}</h1><p class="lead">${text.subtitle}</p><p>${text.intro}</p><p class="intro-note">${escape(text.instructions[0])}</p><details class="reading-help"><summary>${locale === 'zh' ? '第一次使用：工具、材料和操作范围' : 'Before you start: tools, context and permitted actions'}</summary><ol class="intro-list">${text.instructions.slice(1).map(item => `<li>${escape(item)}</li>`).join('')}</ol></details><h2>${text.quick}</h2><div class="quick-grid">${quick.map(id => { const item=tasks.find(t=>t.id===id); return `<a class="quick-link" data-context id="quick-${id}" href="#${id}"><b>${item.number}</b><span>${escape(item[locale].title)}</span><span aria-hidden="true">→</span></a>`; }).join('')}</div><p class="scope-note">${text.scope}</p></section>
${body}
<section class="step" id="glossary" tabindex="-1"><h2>${text.glossary}</h2><p class="section-description">${text.glossaryIntro}</p><div class="glossary-grid">${glossary.map(term => `<article class="term-entry" id="term-${term.id}" tabindex="-1"><h3>${escape(term[locale])}${locale === 'zh' ? `<span class="term-english" lang="en">${escape(term.en)}</span>` : ''}</h3><p>${escape(term[`${locale}Definition`])}</p></article>`).join('\n')}</div></section>
<section class="resources" id="resources" tabindex="-1"><h2>${text.resources}</h2><ul>${resources.map(([title,url])=>`<li><a href="${url}">${escape(title)}</a></li>`).join('')}</ul></section>
<footer><p><a href="${file(other,'html')}" lang="${ui[other].lang}" hreflang="${ui[other].lang}">${text.language}</a> · <a href="${file(locale,'md')}">${text.md}</a></p><p>Copyright © 2026 cloud-mk · ${text.license} <a href="${LICENSE_URL}">LICENSE (${RELEASE_TAG})</a> · <a href="${TRADEMARK_URL}">TRADEMARK (${RELEASE_TAG})</a> · <a href="${SITE_URL}">Agentic Player One</a></p><details class="license-details"><summary>${locale === 'zh' ? '查看完整许可证原文（Agentic Player One™ License 1.2）' : 'Read full license text (Agentic Player One™ License 1.2)'}</summary><pre class="license-text">${escape(licenseText)}</pre></details></footer></main></div>
<aside class="tooltip" id="term-tooltip" role="tooltip" hidden><p id="tooltip-definition"></p><a id="tooltip-full" data-context href="#glossary">${text.full}</a></aside>
<div class="source-return" id="source-return" hidden><span id="source-label"></span><button id="return-button">${text.return}</button></div><p class="sr-only" id="copy-status" role="status" aria-live="polite"></p>
<script type="application/json" id="reader-data">${JSON.stringify(data).replace(/</g,'\\u003c')}</script><script>${fs.readFileSync(path.join(root,'src/reader.js'),'utf8')}</script></body></html>
`;
}
function markdown(locale) {
  const text = ui[locale];
  const other = locale === 'zh' ? 'en' : 'zh';
  const activeTerms = new Set(tasks.flatMap(item => used(item[locale].prompt)));
  const link = id => { const item=tasks.find(t=>t.id===id); return `[${label(item,locale)}](#${id})`; };
  const instructions = [...text.markdownInstructions, ...text.instructions.slice(1)];
  const colon = locale === 'zh' ? '：' : ': ';
  const lines = [`# ${text.title} · GPT`, '', `[${text.language}](${file(other,'md')}) · [HTML](${file(locale,'html')})`, '', text.subtitle, '', text.intro, '', ...instructions.map((item,index) => `${index+1}. ${item}`), '', `## ${text.quick}`, '', ...quick.map(id => `- ${link(id)}`), '', text.scope, '', `## ${text.map}`, '', ...sections.map(section=>`- [${section.number} ${section[locale]}](#${section.id})`), `- [${text.glossary}](#glossary)`, ''];
  for (const section of sections) {
    lines.push(`<a id="${section.id}"></a>`, '', `## ${section.number} ${section[locale]}`, '', section[`${locale}Description`], '');
    for (const item of tasks.filter(t=>t.section===section.id)) {
      const content = item[locale];
      const field = (name,value) => `**${name}${colon.trimEnd()}** ${value}`;
      lines.push(`<a id="${item.id}"></a>`, '', `### ${label(item,locale)}`, '', `**${text.actions[item.action]}**`, '', field(text.when,content.when), '', field(text.fill,content.fill), '', field(text.example,content.example), '');
      if (used(content.prompt).length) lines.push(`${text.terms}${colon}${used(content.prompt).map(id=>`[${termMap.get(id).en}](#term-${id})`).join(' · ')}`, '');
      lines.push('```text', plain(content.prompt), '```', '', field(text.look,content.look), '', field(text.next,item.next.map(link).join(' · ')), '');
    }
  }
  lines.push('<a id="glossary"></a>', '', `## ${text.glossary}`, '', text.markdownGlossary, '');
  for (const term of terms.filter(t=>activeTerms.has(t.id))) lines.push(`<a id="term-${term.id}"></a>`, '', `### ${term[locale]}${locale==='zh'?` / ${term.en}`:''}`, '', term[`${locale}Definition`], '');
  lines.push(`## ${text.oldLinks}`, '', text.legacy, '');
  for (const [id,item] of Object.entries(legacy)) lines.push(`<a id="${id}"></a>`, '', `### #${id}`, '', item[locale], '', link(item.target), '');
  lines.push(`## ${text.resources}`, '', ...resources.map(([title,url])=>`- [${title}](${url})`), '', `## ${locale === 'zh' ? '许可与名称说明' : 'License & Name Policy'}`, '', `Copyright © 2026 cloud-mk · ${text.license} [LICENSE (${RELEASE_TAG})](${LICENSE_URL}) · [TRADEMARK (${RELEASE_TAG})](${TRADEMARK_URL})`, '', '```', licenseText, '```', '');
  return lines.join('\n');
}
function outputs() {
  validate();
  return Object.fromEntries(['zh','en'].flatMap(locale => [[file(locale,'html'),html(locale)], [file(locale,'md'),markdown(locale)]]));
}
if (require.main === module) {
  let mismatch = false;
  for (const [name,value] of Object.entries(outputs())) {
    const target = path.join(root,name);
    if (process.argv.includes('--check')) {
      if (!fs.existsSync(target) || fs.readFileSync(target,'utf8') !== value) { console.error(`Out of date: ${name}`); mismatch=true; }
    } else { fs.writeFileSync(target,value); console.log(`Generated ${name}`); }
  }
  if (mismatch) process.exitCode=1;
  else if (process.argv.includes('--check')) console.log('Four handbook outputs match their source.');
}
module.exports = { outputs, html, markdown, plain, used, validate };

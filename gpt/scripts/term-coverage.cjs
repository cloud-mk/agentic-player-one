const { aliasesFor, ordinarySense } = require('../src/term-aliases.cjs');
const markup = /\{\{([a-z-]+)\|([^{}]+)\}\}/g;
const escapeRegex = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function parsePrompt(source, locale) {
  const bindings = [];
  let text = '', cursor = 0;
  for (const match of source.matchAll(markup)) {
    text += source.slice(cursor, match.index);
    const start = text.length;
    text += match[2];
    bindings.push({ id:match[1], start, end:text.length, label:match[2] });
    cursor = match.index + match[0].length;
  }
  text += source.slice(cursor);
  const placeholders = [...text.matchAll(locale === 'zh' ? /【[^】]*】/g : /\[[^\]]*\]/g)]
    .map(match => ({ start:match.index, end:match.index + match[0].length }));
  return { text, bindings, placeholders };
}

function occurrences(text, locale, terms) {
  const placeholders = [...text.matchAll(locale === 'zh' ? /【[^】]*】/g : /\[[^\]]*\]/g)]
    .map(match => ({ start:match.index, end:match.index + match[0].length }));
  const candidates = [];
  for (const rule of aliasesFor(terms)) {
    const regex = new RegExp(escapeRegex(rule.label), rule.caseSensitive ? 'gu' : 'giu');
    for (const match of text.matchAll(regex)) {
      const start = match.index, end = start + match[0].length;
      if (placeholders.some(part => start < part.end && end > part.start)) continue;
      // ASCII identifiers are whole words; Chinese adjoining text is allowed.
      // Hyphens also prevent matching the branch name main in main-project.
      if (/^[A-Za-z0-9]/.test(match[0]) && /[A-Za-z0-9_-]/.test(text[start - 1] || '')) continue;
      if (/[A-Za-z0-9]$/.test(match[0]) && /[A-Za-z0-9_-]/.test(text[end] || '')) continue;
      const before = text.slice(0, start), after = text.slice(end);
      if (rule.before && !rule.before.test(before)) continue;
      if (ordinarySense(rule.id, match[0], before, after)) continue;
      candidates.push({ id:rule.id, start, end, label:match[0] });
    }
  }
  // Select the longest complete concept at each location: GitHub Actions,
  // Draft PR and Commit Hash must not split into their shorter components.
  candidates.sort((a,b) => a.start - b.start || b.end - a.end || a.id.localeCompare(b.id));
  const result = [];
  for (const candidate of candidates) {
    if (result.some(other => candidate.start < other.end && candidate.end > other.start)) continue;
    result.push(candidate);
  }
  return result;
}

function inspectPrompt(source, locale, terms) {
  const parsed = parsePrompt(source, locale);
  const expected = occurrences(parsed.text, locale, terms);
  const errors = [];
  for (const word of expected) {
    const owner = parsed.bindings.find(binding => word.start >= binding.start && word.end <= binding.end);
    if (!owner || owner.id !== word.id) errors.push({ ...word, problem:owner ? `bound as ${owner.id}` : 'unbound' });
  }
  for (const binding of parsed.bindings) {
    if (parsed.placeholders.some(part => binding.start < part.end && binding.end > part.start)) {
      errors.push({ ...binding, problem:'bound placeholder' });
    } else if (!expected.some(word => word.id === binding.id && word.start >= binding.start && word.end <= binding.end)) {
      errors.push({ ...binding, problem:'label has no accepted meaning for this term' });
    }
  }
  return { ...parsed, expected, ids:[...new Set(expected.map(word => word.id))], errors };
}

if (require.main === module) {
  const { tasks, terms } = require('../src/content.cjs');
  let failures = 0;
  for (const task of tasks) for (const locale of ['zh','en']) {
    const result = inspectPrompt(task[locale].prompt, locale, terms);
    for (const error of result.errors) {
      console.error(`${task.number} ${locale} ${error.id} ${JSON.stringify(error.label)} @${error.start}: ${error.problem}`);
      failures++;
    }
  }
  if (failures) { console.error(`${failures} fixed-body term coverage errors.`); process.exitCode = 1; }
  else console.log('Every accepted term occurrence is bound in all 70 task-language prompts.');
}

module.exports = { parsePrompt, occurrences, inspectPrompt };

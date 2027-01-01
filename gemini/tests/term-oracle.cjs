/**
 * Independent plain-text term-coverage oracle for Agentic Player One (Gemini Edition v2).
 *
 * Computes expected per-occurrence fixed-body term bindings directly from raw prompt text
 * (excluding replaceable placeholders and ordinary-language homographs), without reading
 * GLOSSARY.patterns or analyzePrompt from the HTML deliverables.
 */
'use strict';

const ZH_RULES = {
  'mvp': ['最小可行版本 MVP', 'MVP', '最小可行版本'],
  'use-case': ['使用场景 Use Case', 'Use Case', '使用场景'],
  'non-goals': ['暂不做清单 Non-goals', 'Non-goals', '暂不做清单'],
  'edge-case': ['边界情况 Edge Case', 'Edge Case', '边界情况'],
  'acceptance': ['验收标准 Acceptance Criteria', 'Acceptance Criteria', '验收标准', '验收方法', '验收项'],
  'license': ['使用许可 License', 'LICENSE', 'License', '开源协议', '使用许可', '许可'],
  'spec': ['SPEC.md', '项目规格书', '规格'],
  'readme': ['README.md', 'README', '项目说明书', '项目说明', '说明文档'],
  'agents-md': ['AGENTS.md', 'GEMINI.md', '项目规则文件', 'AI 规则文件'],
  'api': ['API'],
  'git': ['Git', '.git'],
  'repository': ['代码仓库 Repository', '仓库 Repository', '代码仓库', '仓库', 'Repository', 'Repo'],
  'main': ['主线 main', 'main', '主线'],
  'branch': ['分支 Branch', '开发分支 Branch', '独立实验分支 Branch', '开发分支', '实验分支', '分支', 'Branch'],
  'gitignore': ['.gitignore'],
  'commit': ['提交 Commit', '本机提交 Commit', '提交记录 Commit', '提交号 Commit Hash', 'Commit Hash', 'Commit', '提交号', '提交'],
  'push': ['推送 Push', 'Push', '推送'],
  'clone-pull': ['Clone', 'Pull'],
  'diff': ['全部差异 Diff', '差异对比 Diff', 'git diff', 'Diff'],
  'merge': ['合并 Merge', '合并冲突 Merge Conflict', 'Merge Conflict', '合并冲突', 'Merge', '合并', '合回'],
  'rollback': ['安全回滚 Rollback', 'git revert', 'Rollback', '回滚'],
  'issues': ['GitHub Issues', 'GitHub Issue', 'Issues', 'Issue'],
  'pr': ['合并请求 PR', 'Pull Request (PR)', 'Pull Request', 'PR', '合并请求'],
  'actions': ['自动工作流 Checks / Actions', '自动检查 Checks / Actions', 'Checks / Actions', 'GitHub Actions', '.github/workflows', 'Checks', 'Actions', '自动工作流', '远端工作流', '工作流'],
  'semver': ['语义化版本号 SemVer', 'SemVer', '语义化版本号'],
  'tag': ['版本标签 Tag', '版本标签', 'Tag', '标签'],
  'changelog': ['更新日志 Changelog', 'Changelog', '更新日志'],
  'build': ['构建产物 Build / Artifact', '成品 Build / Artifact', 'Build / Artifact', '构建产物', '交付文件'],
  'release': ['GitHub Release', 'Release', '发行版', '发版', '发布'],
  'prerelease': ['Pre-release', '预发布'],
  'pages': ['GitHub Pages', 'Pages'],
  'noreply': ['noreply Email', 'noreply 邮箱', '隐私邮箱', 'noreply'],
  'deploy': ['部署 Deploy', '上线 Deploy', '自动部署 Deploy', 'Deploy', '自动部署', '线上部署', '部署', '上线'],
  'env-stage': ['生产环境 Production', '预发环境 Staging', 'Staging', 'Production'],
  'migration': ['数据库迁移 Migration', 'Migration', '数据库迁移'],
  'code-review': ['GitHub Review', 'PR Review', 'Pull Request Review', '代码审查 Code Review', 'Code Review', '代码审查'],
  'security': ['安全审计 Security', 'Security', '安全审计'],
  'dry-run': ['预演 Dry Run', 'Dry Run'],
  'mock': ['模拟数据 Mock', 'Mock'],
  'regression': ['回归测试 Regression Test', 'Regression Test', '回归测试'],
  'auto-test': ['自动化测试 Automated Test', 'Automated Test', '自动化测试'],
  'log': ['运行日志 Log / Stack Trace', 'Log / Stack Trace', '报错日志', '日志'],
  'minimal-repro': ['最小复现 Minimal Repro', 'Minimal Repro', '最小复现'],
  'env-secret': ['.env / API Key', '.env', 'API Key', '密钥'],
  'backup': ['备份 Backup', '独立备份 Backup', 'Backup', '备份']
};

const EN_CASE_SENSITIVE = new Set([
  'main', 'Git', 'Clone', 'Pull', 'Checks', 'Actions', 'Checks / Actions',
  'Pages', 'Staging', 'Production', 'Mock', 'Security'
]);

const EN_RULES = {
  'mvp': ['MVP'],
  'use-case': ['Use Cases', 'Use Case'],
  'non-goals': ['Non-goals', 'Non-goal'],
  'edge-case': ['Edge Cases', 'Edge Case'],
  'acceptance': ['Acceptance Criteria', 'acceptance steps', 'acceptance items'],
  'license': ['LICENSE', 'Licenses', 'License'],
  'spec': ['SPEC.md', 'specs', 'spec'],
  'readme': ['README.md', 'README'],
  'agents-md': ['AGENTS.md', 'GEMINI.md', 'project rules file', 'AI rules file'],
  'api': ['APIs', 'API'],
  'git': ['Git', '.git'],
  'repository': ['Repositories', 'Repository', 'Repos', 'Repo'],
  'main': ['main'],
  'branch': ['Branches', 'Branch'],
  'gitignore': ['.gitignore'],
  'commit': ['Commit Hash', 'commit ID', 'uncommitted', 'Commits', 'Commit'],
  'push': ['Pushing', 'Pushed', 'Pushes', 'Push'],
  'clone-pull': ['Clone', 'Pull'],
  'diff': ['git diff', 'Diffs', 'Diff'],
  'merge': ['Merge Conflicts', 'Merge Conflict', 'Merging', 'Merged', 'Merges', 'Merge'],
  'rollback': ['git revert', 'Rollback'],
  'issues': ['GitHub Issues', 'GitHub Issue', 'Issues', 'Issue'],
  'pr': ['Pull Requests (PR)', 'Pull Request (PR)', 'Pull Requests', 'Pull Request', 'PRs', 'PR'],
  'actions': ['Checks / Actions', 'GitHub Actions', '.github/workflows', 'Checks', 'Actions', 'workflows', 'workflow'],
  'semver': ['SemVer'],
  'tag': ['Tagging', 'Tags', 'Tag'],
  'changelog': ['Changelog'],
  'build': ['Build / Artifact', 'Build Artifacts', 'Build Artifact', 'delivered files'],
  'release': ['GitHub Releases', 'GitHub Release', 'Releasing', 'Releases', 'Release'],
  'prerelease': ['Pre-releases', 'Pre-release'],
  'pages': ['GitHub Pages', 'Pages'],
  'noreply': ['noreply Email', 'noreply email', 'noreply'],
  'deploy': ['auto-deployment', 'Deployments', 'Deployment', 'Deploying', 'Deployed', 'Deploy'],
  'env-stage': ['Staging', 'Production'],
  'migration': ['Migrations', 'Migration'],
  'code-review': ['GitHub Review', 'PR Review', 'Pull Request Review', 'Code Reviews', 'Code Review'],
  'security': ['Security audit', 'Security'],
  'dry-run': ['Dry Run', 'dry-run'],
  'mock': ['Mock data', 'Mock'],
  'regression': ['Regression Tests', 'Regression Test'],
  'auto-test': ['Automated Tests', 'Automated Test'],
  'log': ['Log / Stack Trace', 'logs'],
  'minimal-repro': ['Minimal Repro'],
  'env-secret': ['.env / API Key', '.env', 'API Keys', 'API Key', 'secrets', 'secret'],
  'backup': ['Backups', 'Backup']
};

function escRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function isAsciiWord(ch) {
  return /[A-Za-z0-9_]/.test(ch);
}

function ordinarySense(id, matched, before, after, isZh) {
  if (isZh) {
    if (id === 'branch' && matched === '分支' && /(?:按|走|选)对应$/.test(before) && /^(?:执行|处理|操作)/.test(after)) return true;
    if (id === 'commit' && matched === '提交' && (/^\s*(?:到|的?合并请求|合并请求|PR\b|Pull Request\b|GitHub Review\b|Comment\b)/i.test(after) || /表态\s*$/.test(before))) return true;
    if (id === 'tag' && matched === '标签' && /(?:bug|enhancement)\s*$/i.test(before)) return true;
    if (id === 'release' && matched === '发布' && /已$/.test(before)) return true;
  } else {
    if (id === 'issues' && /^issues?$/i.test(matched) && (/\b(?:specific|My)\s+$/.test(before) || /\bcaused the\s+$/i.test(before) || (matched === 'issues' && /\b(?:no|any|other|known|common|minor|layout)\s+$/i.test(before)))) return true;
    if (id === 'release' && /^release$/i.test(matched) && /\bverified\s+$/i.test(before)) return true;
  }
  return false;
}

function compileRules(locale) {
  const isZh = locale === 'zh';
  const rules = isZh ? ZH_RULES : EN_RULES;
  const items = [];
  for (const [id, pats] of Object.entries(rules)) {
    for (const pat of pats) {
      const pre = isAsciiWord(pat[0]) ? '(?<![A-Za-z0-9_.-])' : '';
      const post = isAsciiWord(pat[pat.length - 1]) ? '(?![A-Za-z0-9_-])' : '';
      const cs = isZh ? true : EN_CASE_SENSITIVE.has(pat);
      items.push({ id, pat, re: new RegExp(pre + escRe(pat) + post, cs ? 'g' : 'gi') });
    }
  }
  return items;
}

const COMPILED = {
  zh: compileRules('zh'),
  en: compileRules('en')
};

function expectedOccurrences(rawText, locale) {
  const isZh = locale === 'zh';
  const placeholderRe = isZh ? /(【[^】]*】)/g : /(\[[^\]]*\])/g;
  const items = COMPILED[isZh ? 'zh' : 'en'];
  const parts = rawText.split(placeholderRe);
  const occurrences = [];
  const termIds = [];
  const seen = new Set();
  let offset = 0;

  for (let p = 0; p < parts.length; p++) {
    const seg = parts[p];
    if (p % 2 === 1) {
      offset += seg.length;
      continue;
    }
    const cands = [];
    for (const item of items) {
      item.re.lastIndex = 0;
      let m;
      while ((m = item.re.exec(seg)) !== null) {
        const s = m.index;
        const e = s + m[0].length;
        if (ordinarySense(item.id, m[0], seg.slice(0, s), seg.slice(e), isZh)) continue;
        cands.push({ start: s, end: e, id: item.id, text: m[0] });
      }
    }
    cands.sort((a, b) => a.start - b.start || b.end - a.end || a.id.localeCompare(b.id));
    const chosen = [];
    for (const c of cands) {
      if (chosen.some(o => c.start < o.end && c.end > o.start)) continue;
      chosen.push(c);
    }
    const merged = [];
    for (const cur of chosen) {
      const prev = merged[merged.length - 1];
      if (prev && prev.id === cur.id && /^[ \t]+$/.test(seg.slice(prev.end, cur.start))) {
        prev.end = cur.end;
        prev.text = seg.slice(prev.start, cur.end);
      } else {
        merged.push({ ...cur });
      }
    }
    for (const tok of merged) {
      if (!seen.has(tok.id)) {
        seen.add(tok.id);
        termIds.push(tok.id);
      }
      occurrences.push({
        id: tok.id,
        start: offset + tok.start,
        end: offset + tok.end,
        text: tok.text
      });
    }
    offset += seg.length;
  }

  return { occurrences, termIds };
}

function unescHtml(s) {
  return s
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

function parseRenderedPromptHtml(renderedHtml) {
  const tokenRe = /<span class="prompt-slot">([\s\S]*?)<\/span>|<button\b([^>]*)>([\s\S]*?)<\/button>/g;
  let plainText = '';
  let last = 0;
  const slots = [];
  const buttons = [];
  let m;

  while ((m = tokenRe.exec(renderedHtml)) !== null) {
    plainText += unescHtml(renderedHtml.slice(last, m.index));
    if (m[1] !== undefined) {
      const start = plainText.length;
      const text = unescHtml(m[1]);
      // Detect any button nested inside a .prompt-slot
      const nestedBtn = /<button\b[^>]*data-term="([^"]+)"[^>]*>([\s\S]*?)<\/button>/g;
      let nm;
      while ((nm = nestedBtn.exec(m[1])) !== null) {
        buttons.push({ start, end: start + text.length, id: unescHtml(nm[1]), text: unescHtml(nm[2]), insideSlot: true });
      }
      plainText += text;
      slots.push({ start, end: plainText.length, text });
    } else {
      const attrs = m[2];
      const termMatch = attrs.match(/\bdata-term="([^"]+)"/);
      const isInline = /\bclass="[^"]*\binline-term\b/.test(attrs);
      const start = plainText.length;
      const text = unescHtml(m[3]);
      plainText += text;
      if (isInline && termMatch) {
        buttons.push({ start, end: plainText.length, id: unescHtml(termMatch[1]), text, insideSlot: false });
      }
    }
    last = m.index + m[0].length;
  }
  plainText += unescHtml(renderedHtml.slice(last));
  return { plainText, slots, buttons };
}

function inspectRenderedPrompt(rawText, renderedHtml, locale) {
  const parsed = parseRenderedPromptHtml(renderedHtml);
  const expected = expectedOccurrences(rawText, locale);
  const errors = [];

  if (parsed.plainText !== rawText) {
    errors.push({ problem: 'plain text mismatch' });
  }

  for (const btn of parsed.buttons) {
    if (btn.insideSlot || parsed.slots.some(sl => btn.start < sl.end && btn.end > sl.start)) {
      errors.push({ id: btn.id, start: btn.start, end: btn.end, text: btn.text, problem: 'bound placeholder' });
    }
  }

  for (const exp of expected.occurrences) {
    const exact = parsed.buttons.find(b => !b.insideSlot && b.start === exp.start && b.end === exp.end && b.id === exp.id);
    if (!exact) {
      const overlap = parsed.buttons.find(b => !b.insideSlot && b.start < exp.end && b.end > exp.start);
      errors.push({
        id: exp.id,
        start: exp.start,
        end: exp.end,
        text: exp.text,
        problem: overlap ? `mismatched binding (${overlap.id}:${JSON.stringify(overlap.text)} @${overlap.start}-${overlap.end})` : 'unbound'
      });
    }
  }

  for (const btn of parsed.buttons) {
    if (btn.insideSlot) continue;
    const exact = expected.occurrences.find(e => e.start === btn.start && e.end === btn.end && e.id === btn.id);
    if (!exact) {
      const overlap = expected.occurrences.find(e => e.start < btn.end && e.end > btn.start);
      if (!overlap) {
        errors.push({ id: btn.id, start: btn.start, end: btn.end, text: btn.text, problem: 'unexpected binding' });
      }
    }
  }

  return {
    plainText: parsed.plainText,
    slots: parsed.slots,
    buttons: parsed.buttons,
    expected: expected.occurrences,
    termIds: expected.termIds,
    errors
  };
}

module.exports = {
  ZH_RULES,
  EN_RULES,
  EN_CASE_SENSITIVE,
  ordinarySense,
  expectedOccurrences,
  parseRenderedPromptHtml,
  inspectRenderedPrompt
};

(() => {
  'use strict';
  const data = JSON.parse(document.getElementById('reader-data').textContent);
  const root = document.documentElement;
  const tooltip = document.getElementById('term-tooltip');
  const returnBar = document.getElementById('source-return');
  const status = document.getElementById('copy-status');
  let trigger = null;
  let input = 'keyboard';
  let tipsSuppressed = false;
  let restoringFocus = false;
  let hideTimer;
  const copyTimers = new WeakMap();
  let selectedTheme = null;
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  try {
    const prefs = JSON.parse(localStorage.getItem('apo-gpt-reader') || '{}');
    if (['light','dark'].includes(prefs.theme)) selectedTheme = prefs.theme;
    if ([80,90,100,110,125,150].includes(prefs.font) || Number.isFinite(prefs.font) && prefs.font > 150) setFont(prefs.font);
  } catch {}
  function setFont(value) {
    const size = Number.isFinite(value) && value > 150 ? 150 : [80,90,100,110,125,150].includes(value) ? value : 100;
    root.style.setProperty('--reader-size', `${size}%`);
    root.dataset.large = String(size >= 150);
    document.getElementById('font-size').value = String(size);
  }
  function savePrefs() {
    try { localStorage.setItem('apo-gpt-reader', JSON.stringify({ theme: selectedTheme, font: Number(document.getElementById('font-size').value) })); } catch {}
  }
  document.getElementById('font-size').addEventListener('change', event => { setFont(Number(event.target.value)); savePrefs(); hideTip(); });
  function renderTheme() { document.getElementById('theme-toggle').textContent = root.dataset.theme === 'dark' ? `☀ ${data.ui.light}` : `☾ ${data.ui.dark}`; }
  renderTheme();
  systemTheme.addEventListener('change', () => {
    if (selectedTheme) return;
    root.dataset.theme = systemTheme.matches ? 'dark' : 'light';
    renderTheme();
  });
  document.getElementById('theme-toggle').addEventListener('click', () => { selectedTheme = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = selectedTheme; renderTheme(); savePrefs(); });
  function setMode(value) {
    const mode = ['full','terms','words'].includes(value) ? value : 'full';
    document.body.dataset.mode = mode;
    document.querySelectorAll('button[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === mode)));
    hideTip();
  }
  let readingPlace = null;
  document.querySelectorAll('button[data-mode]').forEach(button => button.addEventListener('click', () => {
    const previous = document.body.dataset.mode || 'full';
    const mode = button.dataset.mode;
    if (previous === mode) return;
    if (previous !== 'terms') {
      const header = document.querySelector('.topbar');
      const top = getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().bottom : 0;
      const visible = node => { const r = node.getBoundingClientRect(); return node.getClientRects().length && r.bottom > top && r.top < innerHeight; };
      const linked = document.getElementById(decode(location.hash))?.closest('.task');
      const current = linked && visible(linked) ? linked : [...document.querySelectorAll('.task')].find(node => visible(node) && node.getBoundingClientRect().bottom > top + 32) || [...document.querySelectorAll('main > section')].find(visible);
      readingPlace = current ? { id:current.id, top:current.getBoundingClientRect().top } : null;
    }
    setMode(mode);
    if (mode === 'terms') document.getElementById('glossary').scrollIntoView({block:'start'});
    else if (readingPlace) {
      const current = document.getElementById(readingPlace.id);
      window.scrollBy({ top:current.getBoundingClientRect().top - readingPlace.top, behavior:'instant' });
    }
  }));
  document.getElementById('menu-toggle').addEventListener('click', event => {
    const open = document.getElementById('sidebar').classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  const decode = hash => { try { return decodeURIComponent(hash.replace(/^#/, '')); } catch { return ''; } };
  function sourceFor(link) {
    const article = link.closest('.task');
    if (article) return { id: article.id, label: data.tasks[article.id] };
    if (link.dataset.source && data.tasks[link.dataset.source]) return { id: link.dataset.source, label: data.tasks[link.dataset.source] };
    if (link.closest('.quick-grid')) return { id: 'start', label: data.ui.start };
    return null;
  }
  function saveLocation(focusId) {
    const active = document.activeElement;
    history.replaceState({ ...history.state, apo: true, y: scrollY, focusId: focusId || active?.id || null, mode: document.body.dataset.mode || 'full' }, '', location.href);
  }
  function updateReturn() {
    const source = history.state?.source;
    returnBar.hidden = !source;
    if (source) document.getElementById('source-label').textContent = source.label;
    const id = decode(location.hash);
    const section = document.getElementById(id)?.closest('section')?.id || id;
    document.querySelectorAll('.sidebar a').forEach(link => {
      if (link.getAttribute('href') === `#${section}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  function reveal(id, saved) {
    const target = document.getElementById(id || 'start');
    const warning = document.getElementById('legacy-warning');
    const mode = document.body.dataset.mode;
    if ((mode === 'terms' && id !== 'glossary' && !id?.startsWith('term-')) || (mode === 'words' && (id === 'glossary' || id?.startsWith('term-')))) setMode('full');
    if (!target) {
      warning.hidden = false;
      const legacy = data.legacy?.[id];
      document.getElementById('legacy-detail').textContent = legacy?.description || '';
      const destination = document.getElementById('legacy-destination');
      destination.hidden = !legacy;
      if (legacy) { destination.href = `#${legacy.target}`; destination.textContent = data.tasks[legacy.target]; }
      warning.scrollIntoView({ block:'start' });
      warning.focus({ preventScroll:true });
      updateReturn();
      return;
    }
    warning.hidden = true;
    const details = target.matches('.task') ? target.querySelector('details') : target.closest('details');
    if (details) details.open = true;
    const focus = saved?.focusId && document.getElementById(saved.focusId);
    if (Number.isFinite(saved?.y)) window.scrollTo({ top: saved.y, behavior:'instant' });
    else target.scrollIntoView({ block:'start', behavior:'instant' });
    restoringFocus = Boolean(saved && (Number.isFinite(saved.y) || saved.focusId));
    if (restoringFocus) tipsSuppressed = true;
    const visibleFocus = focus && focus.getClientRects().length && !focus.closest('[hidden]');
    (visibleFocus ? focus : target).focus({ preventScroll:true });
    if (document.activeElement !== (visibleFocus ? focus : target)) target.focus({ preventScroll:true });
    restoringFocus = false;
    updateReturn();
  }
  history.scrollRestoration = 'manual';
  if (!history.state?.apo) history.replaceState({ apo:true, source:null, y:null, focusId:null }, '', location.href);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const id = decode(link.getAttribute('href'));
    if (!id) return;
    event.preventDefault();
    const source = link.hasAttribute('data-context') || link.hasAttribute('data-term') ? sourceFor(link) : null;
    saveLocation(link.id === 'tooltip-full' ? link.dataset.trigger : null);
    history.pushState({ apo:true, source, y:null, focusId:null }, '', `#${encodeURIComponent(id)}`);
    hideTip();
    reveal(id);
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('menu-toggle').setAttribute('aria-expanded', 'false');
  });
  window.addEventListener('popstate', event => {
    hideTip();
    const saved = event.state?.apo ? event.state : { apo:true, source:null, y:null, focusId:null };
    if (saved.mode) setMode(saved.mode);
    if (!event.state?.apo) history.replaceState(saved, '', location.href);
    reveal(decode(location.hash), saved);
  });
  // A manually edited hash still opens the requested card. All handbook clicks use the handler above.
  window.addEventListener('hashchange', () => {
    if (history.state?.apo) return;
    history.replaceState({ apo:true, source:null, y:null, focusId:null }, '', location.href);
    reveal(decode(location.hash));
  });
  document.getElementById('return-button').addEventListener('click', () => { hideTip(); history.back(); });
  document.getElementById('dismiss-legacy').addEventListener('click', () => { document.getElementById('legacy-warning').hidden = true; });
  function hideTip() {
    clearTimeout(hideTimer);
    if (trigger) trigger.removeAttribute('aria-describedby');
    document.querySelectorAll('.related').forEach(node => node.classList.remove('related'));
    trigger = null;
    tooltip.hidden = true;
  }
  function showTip(element) {
    if (tipsSuppressed) return;
    clearTimeout(hideTimer);
    if (trigger !== element) hideTip();
    const term = data.terms[element.dataset.term];
    if (!term) return;
    trigger = element;
    element.setAttribute('aria-describedby', 'term-tooltip');
    document.getElementById('tooltip-definition').textContent = term.definition;
    const full = document.getElementById('tooltip-full');
    full.href = `#term-${element.dataset.term}`;
    const source = sourceFor(element);
    full.dataset.source = source?.id || '';
    full.dataset.trigger = element.id;
    tooltip.style.maxHeight = '';
    tooltip.hidden = false;
    const rect = element.getBoundingClientRect();
    const below = Math.max(0, innerHeight - rect.bottom - 16);
    const above = Math.max(0, rect.top - 16);
    const desired = tooltip.getBoundingClientRect().height;
    const useBelow = below >= desired || below >= above;
    tooltip.style.maxHeight = `${Math.max(0, useBelow ? below : above)}px`;
    const tip = tooltip.getBoundingClientRect();
    tooltip.style.left = `${Math.max(8, Math.min(rect.left, innerWidth - tip.width - 8))}px`;
    tooltip.style.top = `${useBelow ? rect.bottom + 8 : rect.top - tip.height - 8}px`;
    element.closest('.task')?.querySelectorAll('[data-term]').forEach(node => { if (node.dataset.term === element.dataset.term) node.classList.add('related'); });
  }
  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const element = event.target.closest('a[data-term]');
    if (input === 'keyboard' && document.activeElement?.matches('a[data-term]') && document.activeElement !== element) return;
    if (element) showTip(element);
    else if (tooltip.contains(event.target)) clearTimeout(hideTimer);
  });
  document.addEventListener('pointerdown', event => {
    tipsSuppressed = false;
    input = event.pointerType === 'touch' ? 'touch' : 'pointer';
    if (input === 'touch') hideTip();
  }, true);
  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    input = 'pointer';
    const suppressed = tipsSuppressed;
    tipsSuppressed = false;
    const element = event.target.closest('a[data-term]');
    if (element && (suppressed || element !== trigger)) showTip(element);
  }, { passive:true });
  document.addEventListener('pointerout', event => {
    if (event.target.closest('a[data-term]') || tooltip.contains(event.target)) hideTimer = setTimeout(hideTip, 180);
  });
  document.addEventListener('focusin', event => {
    if (restoringFocus) { hideTip(); return; }
    tipsSuppressed = false;
    if (input === 'touch') { hideTip(); return; }
    const element = event.target.closest('a[data-term]');
    if (element) showTip(element);
    else if (!tooltip.contains(event.target)) hideTip();
  });
  document.addEventListener('keydown', event => { input = 'keyboard'; if (event.key === 'Escape') { tipsSuppressed = true; hideTip(); } });
  window.addEventListener('resize', hideTip);
  window.addEventListener('scroll', () => {
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= innerHeight) hideTip();
    else if (document.activeElement === trigger || trigger.matches(':hover')) showTip(trigger);
    else hideTip();
  }, { passive:true });
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', async () => {
    const text = document.getElementById(button.dataset.copy).textContent.trim();
    let success = false;
    try { await navigator.clipboard.writeText(text); success = true; } catch {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('aria-hidden', 'true');
      field.style.cssText = 'position:fixed;left:-10000px;top:0';
      document.body.append(field);
      field.select();
      try { success = document.execCommand('copy'); } catch {}
      field.remove();
      button.focus({ preventScroll:true });
    }
    clearTimeout(copyTimers.get(button));
    const feedback = button.closest('.prompt-panel').querySelector('.copy-feedback');
    feedback.textContent = success ? '' : data.ui.copyFailed;
    feedback.hidden = success;
    if (!success) feedback.scrollIntoView({ block:'nearest', behavior:'instant' });
    status.textContent = success ? data.ui.copied : data.ui.copyFailed;
    button.textContent = success ? data.ui.copied : data.ui.copy;
    copyTimers.set(button, setTimeout(() => { button.textContent = data.ui.copy; }, 2200));
  }));
  requestAnimationFrame(() => reveal(decode(location.hash), history.state));
})();

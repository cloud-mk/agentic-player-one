(() => {
  const root = document.documentElement;
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem('apo-gpt-reader') || '{}') || {}; } catch {}
  root.dataset.theme = ['light','dark'].includes(prefs.theme) ? prefs.theme : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  if (Number.isFinite(prefs.font) && prefs.font > 150) {
    prefs.font = 150;
    try { localStorage.setItem('apo-gpt-reader', JSON.stringify(prefs)); } catch {}
  }
  if ([80,90,100,110,125,150].includes(prefs.font)) {
    root.style.setProperty('--reader-size', `${prefs.font}%`);
    root.dataset.large = String(prefs.font >= 150);
  }
})();

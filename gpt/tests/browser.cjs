const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { chromium } = require('playwright-core');

async function openBrowser(options = {}) {
  const candidates = [process.env.GPT_BROWSER_BIN,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
    '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/google-chrome',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter(Boolean);
  const executable = candidates.find(candidate => fs.existsSync(candidate));
  if (!executable) throw new Error('Set GPT_BROWSER_BIN to an installed Chromium, Chrome or Edge executable.');
  const artifacts = path.resolve(process.env.GPT_TEST_ARTIFACTS || path.join(__dirname, '../.test-artifacts'));
  fs.mkdirSync(artifacts, { recursive: true });
  const profile = fs.mkdtempSync(path.join(artifacts, 'browser-'));
  const child = spawn(executable, [
    '--headless=new', '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
    '--no-first-run', '--no-default-browser-check', '--disable-extensions',
    '--disable-background-networking', `--user-data-dir=${profile}`, 'about:blank'
  ], { stdio: 'ignore', windowsHide: true });
  let launchError;
  child.on('error', error => { launchError = error; });
  let browser;
  const close = async () => {
    if (browser) {
      try { const cdp = await browser.newBrowserCDPSession(); await cdp.send('Browser.close'); } catch {}
      await browser.close().catch(() => {});
    }
    child.kill();
    await new Promise(resolve => setTimeout(resolve, 400));
    if (fs.existsSync(profile)) {
      const relative = path.relative(fs.realpathSync(artifacts), fs.realpathSync(profile));
      if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Refusing to clean a browser profile outside the artifact directory.');
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 12, retryDelay: 200 });
    }
  };
  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    const deadline = Date.now() + 20000;
    while (!fs.existsSync(portFile)) {
      if (launchError) throw launchError;
      if (child.exitCode !== null || Date.now() > deadline) throw new Error('Browser did not expose its local debugging port.');
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    const port = fs.readFileSync(portFile, 'utf8').split('\n')[0].trim();
    browser = await chromium.connectOverCDP(`http://127.0.0.1:${port}`);
    const context = await browser.newContext({ viewport:{ width:1440, height:1000 }, offline:true, ...options });
    context.setDefaultTimeout(10000);
    return { browser, context, artifacts, close };
  } catch (error) { await close(); throw error; }
}

module.exports = { openBrowser };

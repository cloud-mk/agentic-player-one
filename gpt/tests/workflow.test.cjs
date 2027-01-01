// A temporary, real local app for the handbook's example. No GitHub repository,
// merge, release or deployment is simulated or counted as an external success.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { openBrowser } = require('./browser.cjs');

function plantLog(withSort) {
  return `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>浇水记录 · 本机流程夹具</title>
<style>*{box-sizing:border-box}body{max-width:42rem;padding:1rem;margin:auto;font:18px/1.8 system-ui;background:#f6f6f2;color:#203932}label{display:block}input,button{max-width:100%;font:inherit;margin:.3rem 0;padding:.5rem}li{padding:.7rem 0;border-bottom:1px solid #aabdb2}button{min-height:44px}h1{font-size:1.5rem}</style>
<h1>浇水记录</h1><form><label>植物名称 <input id="plant" required></label><label>上次浇水日期 <input id="date" type="date" required></label><button id="save">保存</button></form>
${withSort?'<button id="sort" type="button">最久没浇的排前面</button>':''}<ul id="records"></ul>
<script>const storageKey='apo-workflow-fixture';let records=JSON.parse(localStorage.getItem(storageKey)||'[]');let sorted=false;
function render(){const list=document.getElementById('records');list.replaceChildren();const shown=sorted?[...records].sort((a,b)=>a.date.localeCompare(b.date)):records;for(const record of shown){const li=document.createElement('li');li.textContent=record.plant+' · '+record.date;list.append(li)}}
document.querySelector('form').addEventListener('submit',event=>{event.preventDefault();const plant=document.getElementById('plant').value.trim();const date=document.getElementById('date').value;if(!plant||!date)return;records.push({plant,date});localStorage.setItem(storageKey,JSON.stringify(records));render();event.target.reset()});
${withSort?"document.getElementById('sort').addEventListener('click',()=>{sorted=!sorted;render()});":''}render();</script></html>`;
}

test('hands-on local example: create, save, reopen, add a feature/UI change, preserve old records and deliver standalone', { timeout:45000 }, async t => {
  const session=await openBrowser({viewport:{width:390,height:844}});
  const fixture=fs.mkdtempSync(path.join(session.artifacts,'plant-log-'));
  const app=path.join(fixture,'index.html');
  try {
    fs.writeFileSync(path.join(fixture,'SPEC.md'),'本机浇水记录：保存名称与日期，重开保留；不做账号、提醒和云同步。验收：保存后重开；后续排序不丢旧记录。\n');
    fs.writeFileSync(path.join(fixture,'README.md'),'离线打开 index.html；输入名称和日期，点击保存；浏览器本机存储保存记录，不会跨设备同步。\n');
    fs.writeFileSync(app,plantLog(false));
    const page=await session.context.newPage();
    const network=[];
    page.on('request',request=>{if(/^https?:/.test(request.url())) network.push(request.url());});
    await page.goto(pathToFileURL(app).href);
    await t.test('the MVP really saves dates and reopens with the same records', async () => {
      for (const [plant,date] of [['绿萝','2026-12-30'],['龟背竹','2026-12-20']]) {
        await page.locator('#plant').fill(plant);
        await page.locator('#date').fill(date);
        await page.locator('#save').click();
      }
      assert.deepEqual(await page.locator('#records li').allTextContents(),['绿萝 · 2026-12-30','龟背竹 · 2026-12-20']);
      await page.reload();
      assert.equal(await page.locator('#records li').count(),2);
    });
    const previous=await page.evaluate(()=>localStorage.getItem('apo-workflow-fixture'));
    // The approved change adds an ordering control; it does not invent a bug
    // or migrate/delete the already-working data format.
    fs.writeFileSync(app,plantLog(true));
    await page.reload();
    await t.test('the approved feature and small-screen UI work while old data and saving remain intact', async () => {
      assert.equal(await page.evaluate(()=>localStorage.getItem('apo-workflow-fixture')),previous);
      await page.locator('#sort').click();
      assert.deepEqual(await page.locator('#records li').allTextContents(),['龟背竹 · 2026-12-20','绿萝 · 2026-12-30']);
      await page.locator('#plant').fill('吊兰');
      await page.locator('#date').fill('2026-12-25');
      await page.locator('#save').click();
      assert.deepEqual(await page.locator('#records li').allTextContents(),['龟背竹 · 2026-12-20','吊兰 · 2026-12-25','绿萝 · 2026-12-30']);
      await page.reload();
      assert.equal(await page.locator('#records li').count(),3);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
      assert.deepEqual(network,[]);
    });
    await t.test('a clean deliverable opens without source tooling, packages or remote resources', async () => {
      const delivery=path.join(fixture,'delivery');
      fs.mkdirSync(delivery);
      fs.copyFileSync(app,path.join(delivery,'index.html'));
      fs.copyFileSync(path.join(fixture,'README.md'),path.join(delivery,'README.md'));
      const clean=await session.browser.newContext({offline:true});
      const delivered=await clean.newPage();
      await delivered.goto(pathToFileURL(path.join(delivery,'index.html')).href);
      await delivered.locator('#plant').fill('测试植物');
      await delivered.locator('#date').fill('2026-12-30');
      await delivered.locator('#save').click();
      await delivered.reload();
      assert.match((await delivered.locator('#records').textContent()),/测试植物/);
      assert.deepEqual(fs.readdirSync(delivery).sort(),['README.md','index.html']);
      await clean.close();
    });
  } finally {
    await session.close();
    const relative=path.relative(fs.realpathSync(session.artifacts),fs.realpathSync(fixture));
    if(relative.startsWith('..')||path.isAbsolute(relative)) throw new Error('Fixture path escaped test artifacts');
    fs.rmSync(fixture,{recursive:true,force:true});
  }
});

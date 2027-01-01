const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { tasks } = require('../src/content.cjs');
const { plain } = require('../scripts/build.cjs');
const { openBrowser } = require('./browser.cjs');
const samples = ['idea-prompt','feature-request','iterate-review','glossary'];

// Exercise real rendered content and controls, rather than comparing CSS declarations.
for (const locale of ['zh','en']) test(`${locale}: approved visual samples stay readable and usable across viewport, theme and text-size combinations`, {timeout:90000}, async () => {
  const session = await openBrowser();
  try {
    const url = pathToFileURL(path.resolve(__dirname,`../Agentic-Player-One-GPT-${locale === 'zh' ? 'zh-CN' : 'en'}.html`)).href;
    for (const width of [390,1440]) for (const font of [100,150]) for (const theme of ['light','dark']) {
      const context = `${locale} ${width}px ${font}% ${theme}`;
      const page = await session.context.newPage();
      const errors = [], requests = [];
      page.on('pageerror',error=>errors.push(error.message));
      page.on('request',request=>{if(/^https?:/.test(request.url()))requests.push(request.url());});
      await page.setViewportSize({width,height:width===390?844:1000});
      await page.addInitScript(({font,theme})=>{
        localStorage.setItem('apo-gpt-reader',JSON.stringify({font,theme}));
        window.copies=[];
        Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.copies.push(text)}});
      },{font,theme});
      for (const id of samples) {
        await page.goto(`${url}#${id}`);
        await page.waitForFunction(id=>document.activeElement?.id===id,id);
        await page.mouse.move(0,0);
        await page.keyboard.press('Escape');
        const layout = await page.evaluate(id=>{
          const target=document.getElementById(id),title=target.querySelector('.task-title'),toggle=target.querySelector('.task-toggle');
          const box=target.getBoundingClientRect(),titleBox=title?.getBoundingClientRect(),toggleBox=toggle?.getBoundingClientRect();
          const blocked=getComputedStyle(document.querySelector('.topbar')).position==='sticky'?document.querySelector('.topbar').getBoundingClientRect().bottom:0;
          const clipped=[...target.querySelectorAll('*')].filter(node=>{
            const rect=node.getBoundingClientRect(),style=getComputedStyle(node);
            return rect.width>0&&rect.height>0&&style.position!=='absolute'&&(rect.left< -1||rect.right>innerWidth+1||style.overflowY==='hidden'&&node.scrollHeight>node.clientHeight+1);
          }).map(node=>node.className||node.tagName);
          const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
          function rgb(color){ctx.clearRect(0,0,1,1);ctx.fillStyle=color;ctx.fillRect(0,0,1,1);return [...ctx.getImageData(0,0,1,1).data];}
          function luminance(channels){return channels.slice(0,3).map(value=>value/255).map(value=>value<=.04045?value/12.92:((value+.055)/1.055)**2.4).reduce((sum,value,index)=>sum+value*[.2126,.7152,.0722][index],0);}
          const contrast=[...target.querySelectorAll('.task-title,.action,.example,.prompt-text,.copy,.term-tag,.word,.prompt-text mark,.term-entry h3,.term-entry p')].filter(node=>node.getBoundingClientRect().width>0).map(node=>{
            let ancestor=node,background;
            do {background=rgb(getComputedStyle(ancestor).backgroundColor);ancestor=ancestor.parentElement;} while(background[3]===0&&ancestor);
            const foreground=luminance(rgb(getComputedStyle(node).color)),back=luminance(background);
            return {element:node.className||node.tagName,ratio:(Math.max(foreground,back)+.05)/(Math.min(foreground,back)+.05)};
          });
          return {horizontalOverflow:document.documentElement.scrollWidth>innerWidth,clipped,titleOverlap:titleBox&&toggleBox?titleBox.right>toggleBox.left+1:false,titleVisible:titleBox?titleBox.top>=blocked-1&&titleBox.bottom<=innerHeight:box.top>=blocked-1,contrast};
        },id);
        assert.equal(layout.horizontalOverflow,false,`${context} ${id}: horizontal overflow`);
        assert.deepEqual(layout.clipped,[],`${context} ${id}: clipped text`);
        assert.equal(layout.titleOverlap,false,`${context} ${id}: title overlaps disclosure`);
        assert.equal(layout.titleVisible,true,`${context} ${id}: header covers title`);
        for (const pair of layout.contrast) assert.ok(pair.ratio>=4.5,`${context} ${id} ${pair.element}: contrast ${pair.ratio}`);
        if (id==='glossary') continue;
        for (const selector of ['.copy','.task-toggle']) {
          const rect=await page.locator(`#${id} ${selector}`).boundingBox();
          assert.ok(rect.width>=44&&rect.height>=44,`${context} ${id} ${selector}: touch target`);
        }
        await page.locator(`#${id} .copy`).click();
        assert.equal(await page.evaluate(()=>window.copies.at(-1)),plain(tasks.find(task=>task.id===id)[locale].prompt));
        const tag=page.locator(`#${id} .term-tag`).first(),term=await tag.getAttribute('data-term');
        await tag.hover();
        assert.equal(await page.locator(`#${id} .word.related[data-term="${term}"]`).count(),await page.locator(`#${id} .word[data-term="${term}"]`).count());
        await page.keyboard.press('Escape');
        await page.locator(`#${id} .task-toggle`).click();
        assert.equal(await page.locator(`#${id} details`).getAttribute('open'),null);
        await page.locator(`#${id} .task-toggle`).click();
        assert.equal(await page.locator(`#${id} details`).getAttribute('open'),'');
      }
      await page.emulateMedia({media:'print'});
      assert.equal(await page.locator('.topbar').isVisible(),false,`${context}: print hides controls`);
      assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);
      await page.close();
    }
  } finally {await session.close();}
});

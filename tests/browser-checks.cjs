const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = 'http://127.0.0.1:8080/';
fs.mkdirSync('test-results', { recursive: true });
(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    for (const [label,width,height] of [['desktop',1440,900],['mobile',390,844],['landscape',932,430]]) {
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(root,{waitUntil:'networkidle'});
      await page.locator('#hdrTitle').waitFor();
      async function route(guild,channel) {
        await page.evaluate(hash=>location.hash=hash,'#/'+guild+'/'+channel);
        await page.waitForFunction(c=>document.querySelector('#channelList [aria-current="page"]')?.dataset.goto===c,channel);
        await page.locator('#messages article').first().waitFor();
        const layout=await page.evaluate(()=>({body:document.documentElement.scrollWidth,viewport:innerWidth,chat:document.querySelector('#chat').getBoundingClientRect().width,composer:document.querySelector('#composerForm').getBoundingClientRect().bottom,viewportH:innerHeight}));
        assert(layout.body<=layout.viewport+1,'page overflows '+JSON.stringify(layout));
        assert(layout.chat>150,'chat too narrow');
        assert(layout.composer<=layout.viewportH+1,'composer clipped');
      }
      await route('hq','welcome');
      assert.equal(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--tex-stone')),'','Minecraft texture generated at Discord startup');
      assert.equal(await page.locator('#stickerPop').evaluate(e=>e.childElementCount),0,'hidden stickers generated at startup');
      await page.evaluate(()=>window.__railNode=document.querySelector('#rail [data-guild="hq"]'));
      await route('hq','about');
      assert(await page.evaluate(()=>window.__railNode===document.querySelector('#rail [data-guild="hq"]')),'rail rebuilt inside same server');
      await route('hq','welcome');
      await page.screenshot({path:'test-results/'+label+'-welcome.png'});
      if(width<=900) await page.locator('#menuBtn').click();
      assert.equal(await page.locator('[data-guild="eanxp"]').getAttribute('href'),'#/eanxp/eanxp-welcome');
      await page.locator('[data-guild="eanxp"]').click();
      await page.waitForFunction(()=>location.hash==='#/eanxp/eanxp-welcome');
      await route('eanxp','eanxp-commands');
      await page.locator('#input').fill('/');
      await page.locator('#slashPop').waitFor();
      const cmds=await page.locator('#slashPop [data-slash]').evaluateAll(es=>es.map(e=>e.dataset.slash));
      assert.deepEqual(cmds.sort(),['daily','help','leaderboard','profile']);
      await page.locator('#input').fill('');
      await route('eanxp','eanxp-daily');
      await page.locator('[data-quickcmd="daily"]').click();
      await page.getByText('Daily reward claimed',{exact:false}).first().waitFor();
      await page.locator('[data-quickcmd="daily"]').click();
      await page.getByText('Already Claimed',{exact:false}).first().waitFor();
      await page.screenshot({path:'test-results/'+label+'-eanxp.png'});
      await route('verify','verify-updates');
      await page.locator('[data-quickcmd="bp-update"]').click();
      await page.getByText('Missing permissions',{exact:true}).waitFor();
      await page.locator('[data-bot="demo-owner"]').click();
      await page.getByText('Update panel',{exact:false}).first().waitFor();
      await page.locator('[data-bot="demo-guest"]').click();
      await route('proxi','proxi-voice');
      await page.locator('[data-bot="pxc-demo"]').click();
      await page.locator('#modalLayer').waitFor();
      assert.equal(await page.locator('#app').evaluate(e=>e.inert),true);
      await page.keyboard.press('Tab');
      assert(await page.evaluate(()=>document.querySelector('#modalLayer').contains(document.activeElement)));
      await page.screenshot({path:'test-results/'+label+'-voice.png'});
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#app').evaluate(e=>e.inert),false);
      await route('blockyard','addons');
      assert.equal(await page.locator('#app').getAttribute('data-theme'),'ore');
      assert(await page.evaluate(()=>document.documentElement.style.getPropertyValue('--tex-stone')),'Minecraft textures missing');
      await page.screenshot({path:'test-results/'+label+'-blockyard.png'});
      await route('hq','fusion-studio');
      assert.equal(await page.locator('#app').getAttribute('data-theme'),'discord');
      await page.screenshot({path:'test-results/'+label+'-project.png'});
      assert.deepEqual(errors,[],label+' browser errors');
      await page.close();
      console.log(label+' passed: '+width+'x'+height);
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const root = 'http://127.0.0.1:8080/';
fs.mkdirSync('test-results', { recursive: true });
(async () => {
  const browser = await chromium.launch({headless:true});
  try {
    for (const [label,width,height] of [['desktop',1440,900],['mobile',390,844],['landscape',932,430],['narrow',320,568]]) {
      const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:'reduce'});
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      await page.goto(root,{waitUntil:'networkidle'});
      await page.locator('.primary').waitFor();
      assert.equal(await page.locator('.project').count(),4);
      assert.equal(await page.locator('#app').count(),0);
      assert.equal(await page.locator('script[src]').count(),0,'landing loaded external application scripts');
      assert((await page.locator('.summary').textContent()).includes('boring (but simple)'));
      const landing=await page.evaluate(()=>({w:document.documentElement.scrollWidth,h:document.documentElement.scrollHeight,vw:innerWidth,vh:innerHeight}));
      assert(landing.w<=landing.vw+1,'landing horizontal overflow');
      // 320x568 is narrow enough that the landing content may legitimately need vertical scrolling;
      // landscape is excluded for the same reason. Horizontal overflow stays asserted for every case above.
      if(label!=='landscape' && label!=='narrow') assert(landing.h<=landing.vh+1,'landing requires scrolling '+JSON.stringify(landing));
      assert(await page.locator('.primary').isVisible());
      // Local static-server load/network metrics (Navigation + Resource Timing only).
      // These are a same-origin, single-machine measurement, not production Core Web Vitals, and carry no pass/fail threshold.
      const metrics=await page.evaluate(()=>{
        const nav=performance.getEntriesByType('navigation')[0]||{};
        const res=performance.getEntriesByType('resource').filter(r=>new URL(r.name,location.href).origin===location.origin);
        const navTransferBytes=nav.transferSize||0;
        return {
          responseStart:nav.responseStart,
          domContentLoaded:nav.domContentLoadedEventEnd,
          load:nav.loadEventEnd,
          documentTransferBytes:navTransferBytes,
          sameOriginRequestCount:1+res.length,
          sameOriginTransferBytes:navTransferBytes+res.reduce((s,r)=>s+(r.transferSize||0),0),
          resources:res.map(r=>({name:r.name.replace(location.origin,''),transferSize:r.transferSize||0}))
        };
      });
      // Totals include the main document plus every same-origin subresource; resources lists subresources only.
      console.log('[local static-server metrics, not production Core Web Vitals] '+label+': '+JSON.stringify({
        responseStart:metrics.responseStart,
        domContentLoaded:metrics.domContentLoaded,
        load:metrics.load,
        documentTransferBytes:metrics.documentTransferBytes,
        sameOriginRequestCount:metrics.sameOriginRequestCount,
        sameOriginTransferBytes:metrics.sameOriginTransferBytes
      }));
      if(metrics.resources.length) console.log('[local static-server metrics] '+label+' resources: '+JSON.stringify(metrics.resources));
      await page.screenshot({path:'test-results/'+label+'-landing.png'});
      if(label==='desktop'){
        // Genuine keyboard path: reset focus, advance by Tab until the CTA itself is the
        // focus-visible element, then activate it with Enter. Bounded so a missing/unreachable
        // CTA fails with a clear assertion instead of looping forever.
        await page.evaluate(()=>document.activeElement&&document.activeElement.blur());
        let ctaFocused=false;
        for (let tabPresses=0; tabPresses<40 && !ctaFocused; tabPresses++) {
          await page.keyboard.press('Tab');
          ctaFocused=await page.evaluate(()=>{
            const cta=document.querySelector('.primary');
            return !!cta && document.activeElement===cta && cta.matches(':focus-visible');
          });
        }
        assert(ctaFocused,'landing CTA never became the :focus-visible element within 40 Tab presses');
        await page.keyboard.press('Enter');
      } else {
        await page.locator('.primary').click();
      }
      await page.waitForURL('**/interactive.html#/hq/welcome');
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
      assert.equal(await page.locator('.portfolio-tile').count(),4);
      assert.equal(await page.locator('#messages').evaluate(e=>e.scrollTop),0);
      await page.screenshot({path:'test-results/'+label+'-welcome.png'});
      await page.locator('.portfolio-welcome [data-goto="skills"]').click();
      await page.locator('.portfolio-case').waitFor();
      await page.screenshot({path:'test-results/'+label+'-skills.png'});
      await route('hq','welcome');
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
      assert.equal(await page.locator('.portfolio-case section').count(),3);
      await page.screenshot({path:'test-results/'+label+'-project.png'});
      await page.locator('.portfolio-home').click();
      await page.locator('.primary').waitFor();
      // A root hash change can occur without a document reload.
      await page.evaluate(()=>location.hash='#/hq/fusion-studio');
      await page.waitForURL('**/interactive.html#/hq/fusion-studio');
      await page.locator('.portfolio-case').waitFor();
      // A directly opened legacy URL must work, too.
      await page.goto(root+'#/hq/pocketforge');
      await page.waitForURL('**/interactive.html#/hq/pocketforge');
      await page.locator('.portfolio-case').waitFor();
      assert.deepEqual(errors,[],label+' browser errors');
      await page.close();
      console.log(label+' passed: '+width+'x'+height);
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

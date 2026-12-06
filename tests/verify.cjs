/* Run with the dev server on port 4173. No host-specific paths are committed. */
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const results = [];
let browser, context, page;
async function test(id, name, run) {
  try { await run(); results.push({id,name,result:'PASS'}); }
  catch (error) { results.push({id,name,result:'FAIL',details:error.message}); }
}
async function fresh(options={}) {
  if (context) await context.close();
  context = await browser.newContext({viewport:{width:1440,height:1000},...options});
  page = await context.newPage();
  await page.goto('http://127.0.0.1:4173');
}
(async () => {
  browser = await chromium.launch({channel: process.env.BROWSER_CHANNEL || 'msedge',headless:true});
  await fresh();
  await test('TC-01','Home returns HTTP 200 and semantic content',async()=>{
    assert.equal((await page.request.get('http://127.0.0.1:4173')).status(),200);
    assert.equal(await page.locator('h1').count(),1);
    assert.match(await page.locator('h1').innerText(),/Zhaksylyk Bibarys/);
  });
  await test('TC-02','Education and previous school',async()=>{
    const text=await page.locator('#about').innerText();
    for(const term of ['KBTU','Information Systems','Secondary School Lyceum']) assert.ok(text.includes(term));
  });
  await test('TC-03','Six subjects and real portfolio artifact',async()=>{
    assert.equal(await page.locator('.subject').count(),6);
    assert.match(await page.locator('.project-panel').innerText(),/This multilingual portfolio/);
  });
  await test('TC-04','Career direction and interests',async()=>{
    assert.match(await page.locator('#direction').innerText(),/Java Backend Developer/);
    assert.match(await page.locator('#about').innerText(),/video games/);
    assert.equal(await page.locator('.stack li').count(),8);
  });
  for(const language of ['kk','ru','en']) await test({'kk':'TC-05','ru':'TC-06','en':'TC-07'}[language],`Switch to ${language}, translate DOM and metadata`,async()=>{
    await page.click(`[data-lang="${language}"]`);
    const actual=await page.evaluate(()=>{
      const d=window.PORTFOLIO_LOCALES[document.documentElement.lang];
      return {lang:document.documentElement.lang,title:document.title,expectedTitle:d.title,description:document.querySelector('meta[name="description"]').content,expectedDescription:d.description,
        textMatches:[...document.querySelectorAll('[data-i18n]')].every(e=>e.textContent===d[e.dataset.i18n]),
        ariaMatches:[...document.querySelectorAll('[data-i18n-aria]')].every(e=>e.getAttribute('aria-label')===d[e.dataset.i18nAria])};
    });
    assert.equal(actual.lang,language);assert.equal(actual.title,actual.expectedTitle);assert.equal(actual.description,actual.expectedDescription);assert.ok(actual.textMatches);assert.ok(actual.ariaMatches);
    assert.equal(await page.locator('[aria-pressed="true"]').count(),1);
  });
  await test('TC-08','Every local anchor resolves',async()=>{
    const missing=await page.evaluate(()=>[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash));
    assert.deepEqual(missing,[]);await page.click('nav a[href="#learning"]');assert.equal(new URL(page.url()).hash,'#learning');
  });
  await test('TC-09','Allowlisted HTTPS professional link targets',async()=>{
    const links=await page.locator('a[href^="http"]').evaluateAll(as=>as.map(a=>a.href));
    assert.ok(links.length>=2);for(const link of links){const u=new URL(link);assert.equal(u.protocol,'https:');assert.ok(['github.com','www.linkedin.com'].includes(u.hostname));assert.equal(u.search,'');}
  });
  await test('TC-10','Keyboard skip link, focus and language activation',async()=>{
    await fresh();await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('class'),'skip-link');
    await page.keyboard.press('Enter');assert.equal(await page.locator(':focus').getAttribute('id'),'main');
    await page.locator('[data-lang="kk"]').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('html').getAttribute('lang'),'kk');
    assert.equal(await page.locator(':focus').getAttribute('data-lang'),'kk');
    assert.notEqual(await page.locator(':focus').evaluate(e=>getComputedStyle(e).outlineStyle),'none');
  });
  await test('TC-11','Reflow: 320, 375, 768, 1440 pixels in all languages',async()=>{
    for(const width of [320,375,768,1440]) for(const lang of ['en','kk','ru']){
      await page.setViewportSize({width,height:1000});await page.click(`[data-lang="${lang}"]`);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),`Overflow ${width} ${lang}`);
    }
  });
  await test('TC-12','Preference survives reload',async()=>{
    await page.click('[data-lang="ru"]');await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),'ru');
  });
  await test('TC-13','Unsupported stored language safely defaults to English',async()=>{
    await page.evaluate(()=>localStorage.setItem('portfolio-language','<script>'));await page.reload();assert.equal(await page.locator('html').getAttribute('lang'),'en');
  });
  await test('TC-14','Blocked localStorage does not break switching',async()=>{
    await fresh();await context.addInitScript(()=>{Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage denied')}})});
    await page.reload();await page.click('[data-lang="kk"]');assert.equal(await page.locator('html').getAttribute('lang'),'kk');
  });
  await test('TC-15','CDN failure preserves local layout and language switching',async()=>{
    await fresh();await context.route('https://cdn.jsdelivr.net/**',route=>route.abort());await page.reload();
    assert.equal(await page.locator('.hero').evaluate(e=>getComputedStyle(e).display),'grid');
    await page.click('[data-lang="ru"]');assert.equal(await page.locator('html').getAttribute('lang'),'ru');
  });
  await test('TC-16','JavaScript disabled retains complete English fallback',async()=>{
    await fresh({javaScriptEnabled:false});assert.match(await page.locator('h1').innerText(),/Zhaksylyk Bibarys/);
    assert.equal(await page.locator('.subject').count(),6);assert.ok(await page.locator('.language-picker').isHidden());
  });
  await test('TC-17','Local assets respond and privacy boundaries hold',async()=>{
    await fresh();for(const asset of ['assets/app.js','assets/locales.js','assets/motion.js','assets/styles.css','assets/mark.svg'])assert.equal((await page.request.get('http://127.0.0.1:4173/'+asset)).status(),200);
    assert.equal(await page.locator('form,input[type=password],iframe').count(),0);
    assert.doesNotMatch(await page.locator('body').innerText(), /\b\d{2}[A-Z]\d{6}\b/);
    assert.match(await page.locator('.privacy').innerText(),/no forms, analytics, or accounts/);
  });
  await test('TC-18','Translation key parity and safe text insertion',async()=>{
    const sandbox={window:{}};vm.runInNewContext(fs.readFileSync(path.join(root,'dist/assets/locales.js'),'utf8'),sandbox);
    const data=sandbox.window.PORTFOLIO_LOCALES;for(const lang of ['kk','ru']) assert.deepEqual(Object.keys(data[lang]).sort(),Object.keys(data.en).sort());
    assert.ok(!fs.readFileSync(path.join(root,'dist/assets/app.js'),'utf8').includes('.innerHTML'));
  });
  await test('TC-19','Reduced motion and minimum button target height',async()=>{
    await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await page.locator('html').evaluate(e=>getComputedStyle(e).scrollBehavior),'auto');
    for(const b of await page.locator('button').all())assert.ok((await b.boundingBox()).height>=44);
  });
  await test('TC-20','Text-spacing override does not cause horizontal overflow',async()=>{
    await page.setViewportSize({width:375,height:900});await page.click('[data-lang="kk"]');
    await page.addStyleTag({content:'*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}'});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  });
  await test('TC-26','Reduced motion disables scripted reveals and cancels active motion',async()=>{
    await fresh({reducedMotion:'reduce'});
    assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
    await page.emulateMedia({reducedMotion:'no-preference'});
    await page.reload();
    await page.emulateMedia({reducedMotion:'reduce'});
    // Browser media-query change events are delivered asynchronously.
    await page.waitForFunction(()=>document.getAnimations().filter(a=>a.playState==='running').length===0,{},{timeout:1000});
  });
  await test('TC-27','Scroll progress and active navigation reflect the contact section',async()=>{
    await fresh({reducedMotion:'reduce'});
    await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
    await page.waitForFunction(()=>document.querySelector('nav a[href="#contact"]').getAttribute('aria-current')==='location');
    assert.ok(await page.locator('.reading-progress').evaluate(e=>Number(getComputedStyle(e).transform.match(/matrix\(([^,]+)/)[1])>.95));
    assert.equal(await page.locator('nav [aria-current="location"]').count(),1);
  });
  await test('TC-28','Failed motion script leaves complete readable content and language switching',async()=>{
    await fresh();await context.route('**/assets/motion.js',route=>route.abort());await page.reload();
    assert.equal(await page.locator('.hero-copy').evaluate(e=>getComputedStyle(e).opacity),'1');
    await page.click('[data-lang="kk"]');assert.equal(await page.locator('html').getAttribute('lang'),'kk');
    for(const subject of await page.locator('.subject').all())assert.ok(await subject.isVisible());
  });
  await fresh({reducedMotion:'reduce'});
  await page.screenshot({path:path.join(root,'evidence/desktop-en.png'),fullPage:true});
  await page.setViewportSize({width:375,height:900});await page.click('[data-lang="kk"]');
  await page.screenshot({path:path.join(root,'evidence/mobile-kk.png'),fullPage:true});
  const result={date:new Date().toISOString(),environment:await browser.version(),channel:process.env.BROWSER_CHANNEL||'msedge',baseURL:'http://127.0.0.1:4173',scope:'Local automation only; not human, screen-reader, hosted or WCAG certification evidence.',results};
  const suffix=process.env.BROWSER_CHANNEL||'msedge';
  fs.writeFileSync(path.join(root,`evidence/test-results-${suffix}.json`),JSON.stringify(result,null,2));
  console.log(JSON.stringify(result,null,2));
  await browser.close();if(results.some(r=>r.result==='FAIL'))process.exitCode=1;
})().catch(async error=>{console.error(error);if(browser)await browser.close();process.exitCode=1});

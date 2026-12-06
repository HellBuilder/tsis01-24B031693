const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const assert = require('node:assert/strict');
const out=path.join(__dirname,'../docs/evidence/browser-content-20261206'); fs.mkdirSync(out,{recursive:true});
const results=[];
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try {
  for(const width of [1280,375]){
   const context=await browser.newContext({viewport:{width,height:900}});
   await context.route(/^https?:/,route=>route.abort());
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(path.join(__dirname,'../src/index.html')).href);
   for(const lang of ['kk','ru','en']){
    await page.getByTestId(`lang-${lang}`).click();
    assert.equal(await page.locator('html').getAttribute('lang'),lang);
    assert.equal(await page.getByTestId(`lang-${lang}`).getAttribute('aria-pressed'),'true');
    assert.ok(await page.evaluate(() => [...document.querySelectorAll('[data-copy]')].every(n => n.textContent === window.portfolioContent[document.documentElement.lang][n.dataset.copy])));
    assert.equal(await page.locator('[data-copy=contactLink]').getAttribute('href'),'https://github.com/HellBuilder');
    const metrics=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,width:window.innerWidth,sections:document.querySelectorAll('[data-section]').length}));
    assert.ok(metrics.scroll<=metrics.width,JSON.stringify(metrics)); assert.equal(metrics.sections,8);
    await page.screenshot({path:path.join(out,`${width}-${lang}.png`),fullPage:true});
    results.push({width,lang,result:'PASS',checks:'real browser language and selected state, eight sections, no horizontal overflow',metrics});
   }
   for(const id of ['intro','education','subjects','activities','projects','plans','contact','privacy']){
    await page.locator(`nav a[href="#${id}"]`).click();assert.equal(new URL(page.url()).hash,`#${id}`);
   }
   await page.goto(pathToFileURL(path.join(__dirname,'../src/index.html')).href);
   await page.keyboard.press('Tab');assert.equal(await page.locator(':focus').getAttribute('href'),'#main');
   await page.keyboard.press('Enter');assert.equal(new URL(page.url()).hash,'#main');
   assert.deepEqual(errors,[]);results.push({width,result:'PASS',checks:'eight navigation links, keyboard skip link, no runtime errors'});
   await context.close();
  }
  const context=await browser.newContext({javaScriptEnabled:false});const page=await context.newPage();
  await context.route(/^https?:/,route=>route.abort());
  await page.goto(pathToFileURL(path.join(__dirname,'../src/index.html')).href);
  assert.ok(await page.locator('h1').isVisible());assert.equal(await page.getByTestId('lang-kk').isDisabled(),true);
  results.push({result:'PASS',checks:'JavaScript-disabled English content visible; language controls disabled'});await context.close();
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({date:'2026-12-06',browser:browser.version(),mode:'local file URL, HTTP(S) blocked, headless Edge',results},null,2));
  console.log(JSON.stringify({browser:browser.version(),results,output:out},null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});

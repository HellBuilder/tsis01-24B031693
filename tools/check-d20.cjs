"use strict";
const {chromium}=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const root=process.env.TSIS_ROOT || path.resolve(__dirname,'..');
const out=path.join(root,'docs/evidence/d20-20261206');
fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_EXECUTABLE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const results=[];
 try{
  for(const width of [1280,375]){
   const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
   await context.route(/^https?:/,route=>route.abort());
   const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(pathToFileURL(path.join(root,'src/index.html')).href);
   const roll=page.getByTestId('roll-d20');
   assert.equal(await roll.isEnabled(),true);
   assert.equal(await page.locator('[data-dice-result]').getAttribute('aria-live'),'polite');
   await page.evaluate(()=>{const samples=[0,.05,.499,.999999,.999999];Math.random=()=>samples.shift();});
   for(const [i,action] of ['click','Enter','Space','click','click'].entries()){
    if(action==='click')await roll.click();else{await roll.focus();await page.keyboard.press(action);}
    const expected=[1,2,10,20,20][i];
    assert.equal(await page.locator('[data-dice-face]').textContent(),String(expected));
    assert.equal(await page.locator('[data-dice-result]').textContent(),`Roll ${i+1}: ${expected} out of 20.`);
   }
   assert.equal(await page.locator('.die').evaluate(el=>el.getAnimations().length),0);
   for(const lang of ['kk','ru','en']){
    await page.getByTestId('lang-'+lang).click();
    assert.equal(await page.locator('[data-dice-face]').textContent(),'20');
    const expected=await page.evaluate(()=>window.portfolioContent[document.documentElement.lang].diceResult.replace('{count}','5').replace('{value}','20'));
    assert.equal(await page.locator('[data-dice-result]').textContent(),expected);
    const label=await page.evaluate(()=>window.portfolioContent[document.documentElement.lang].diceRoll); assert.equal(await page.getByRole('button',{name:label,exact:true}).count(),1);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
    await page.screenshot({path:path.join(out,`${width}-${lang}.png`),fullPage:true});
   }
   assert.deepEqual(errors,[]);
   results.push({width,result:'PASS',checks:'deterministic boundaries 1/20 and middle2/10; click/Enter/Space; repeated-value announcement count; localized result preserved across KK/RU/EN; reduced motion; no overflow/errors'});
   await context.close();
  }
  const off=await browser.newContext({javaScriptEnabled:false});await off.route(/^https?:/,r=>r.abort());const page=await off.newPage();await page.goto(pathToFileURL(path.join(root,'src/index.html')).href);assert.equal(await page.getByTestId('roll-d20').isDisabled(),true);await off.close();
  results.push({result:'PASS',checks:'JS-off roll button disabled; no false interactive control'});
  fs.writeFileSync(path.join(out,'results.json'),JSON.stringify({date:'2026-12-06',browser:browser.version(),network:'HTTP(S) blocked',results},null,2));
  console.log(JSON.stringify({browser:browser.version(),results},null,2));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});

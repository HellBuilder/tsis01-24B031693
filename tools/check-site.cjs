"use strict";
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
const root = path.resolve(__dirname, "..");
const src = path.join(root, "src");
const html = fs.readFileSync(path.join(src, "index.html"), "utf8");
const css = fs.readFileSync(path.join(src, "styles.css"), "utf8");
const copySource = fs.readFileSync(path.join(src, "content.js"), "utf8");
const appSource = fs.readFileSync(path.join(src, "app.js"), "utf8");
let failures = 0;
function check(id, ac, name, action) {
  try { const detail = action() || "Check passed"; console.log(JSON.stringify({id,ac,name,result:"PASS",detail})); }
  catch (error) { failures++; console.log(JSON.stringify({id,ac,name,result:"FAIL",detail:error.message})); }
}
const attrs = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
function makeFixture(dictionarySource = copySource) {
 const texts = [...html.matchAll(/data-copy="([^"]+)"[^>]*>([^<]*)</g)].map(m => ({dataset:{copy:m[1]},textContent:m[2].replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">")}));
 const labels = [...html.matchAll(/data-label="([^"]+)"/g)].map(m => ({dataset:{label:m[1]}, attributes:{}, setAttribute(k,v){this.attributes[k]=v;}}));
 const buttons = [...html.matchAll(/<button\b[^>]*>/g)].filter(([tag]) => /data-language=/.test(tag)).map(([tag]) => {
   const attributes = Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
   return {dataset:{language:attributes["data-language"]}, disabled:/\sdisabled(?:\s|>)/.test(tag), attributes,
     setAttribute(k,v){this.attributes[k]=v;},addEventListener(event,callback){this[event]=callback;}};
 });
 const description={content:html.match(/name="description" content="([^"]*)"/)[1]};
 const document={documentElement:{lang:"en"},title:html.match(/<title>([^<]*)<\/title>/)[1], activeElement:buttons[0],
   querySelector(selector){assert.equal(selector,'meta[name="description"]');return description;},
   querySelectorAll(selector){return ({"[data-language]":buttons,"[data-copy]":texts,"[data-label]":labels})[selector];}};
 const location={hash:"#activities"};
 const context=vm.createContext({window:{},document,location});
 if(dictionarySource)vm.runInContext(dictionarySource,context);
 return {context,document,description,texts,labels,buttons,location};
}
const fixture=makeFixture();
const {context,document,description,texts,labels,buttons}=fixture;
vm.runInContext(appSource,context);
const copy=context.window.portfolioContent;
for (const [index,language] of ["kk","ru","en"].entries()) {
 check(`T-0${index+1}`,"AC-01",`${language} language logic in DOM fixture`,()=>{
  const active = document.activeElement; buttons.find(b=>b.dataset.language===language).click();
  assert.equal(document.documentElement.lang,language); assert.equal(document.title,copy[language].title); assert.equal(description.content,copy[language].description);
  for(const node of texts) { assert.equal(node.textContent,copy[language][node.dataset.copy]); assert.ok(node.textContent); }
  for(const node of labels) assert.equal(node.attributes["aria-label"],copy[language][node.dataset.label]);
  for(const b of buttons){assert.equal(b.attributes["aria-pressed"],String(b.dataset.language===language));assert.equal(b.disabled,false);}
  assert.equal(document.activeElement,active); assert.equal(fixture.location.hash,"#activities");
  return "Logic fixture: translated text, labels, metadata, html lang and selected state; browser check remains separate";
 });
}
check("T-18","AC-02","Static section and anchor validation",()=>{
 const expected=["intro","education","subjects","activities","projects","plans","contact","privacy"];
 assert.deepEqual([...html.matchAll(/data-section="([^"]+)"/g)].map(m=>m[1]),expected);
 assert.equal(new Set(attrs).size,attrs.length);
 for(const [,id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(attrs.includes(id),`Missing anchor ${id}`);
 for(const id of expected) assert.ok(html.includes(`href="#${id}"`));
 for(const lang of ["kk","ru","en"]) assert.ok(html.includes(`data-testid="lang-${lang}"`));
 return "All eight sections and internal links resolve in source";
});
check("T-19","","Translation dictionary parity",()=>{
 const keys=Object.keys(copy.en).sort();
 for(const language of ["kk","ru"]){assert.deepEqual(Object.keys(copy[language]).sort(),keys); for(const text of Object.values(copy[language]))assert.ok(typeof text==="string"&&text.trim());}
 return `${keys.length} keys in each language; linguistic review remains pending`;
});
check("T-20","","Local assets and metadata",()=>{
 for(const [,name] of html.matchAll(/(?:src|href)="([^"#][^"]*)"/g)){if(name.startsWith("https://")){assert.equal(name,"https://github.com/HellBuilder");continue;}assert.ok(!name.includes(":"),name);assert.ok(fs.existsSync(path.join(src,name)),name);}
 assert.ok(html.includes('<meta charset="utf-8">'));assert.ok(html.includes('name="viewport"'));
 assert.equal((html.match(/<h1\b/g)||[]).length,1); assert.ok(html.includes('href="#main"')); assert.ok(html.includes('<main id="main"'));
 for(const [tag] of html.matchAll(/<img\b[^>]*>/g)) assert.ok(/\balt=/.test(tag));
 return "Local assets exist; metadata, one h1, skip link and main landmark present";
});
check("T-21","AC-08","Privacy and runtime API inspection",()=>{
 assert.ok(!/<(?:form|input|iframe)\b/i.test(html));
 assert.ok(!/\b(?:fetch|XMLHttpRequest|localStorage|sessionStorage|eval)\s*[.(]|document\.cookie|innerHTML\s*=/.test(appSource+copySource));
 assert.ok(!/http:\/\//.test(html+css+appSource));
 return "No forms, embedded services, storage/network APIs or insecure asset URLs in site code; hosting not checked";
});
check("T-22","","Initial file size budget",()=>{
 const bytes=["index.html","styles.css","content.js","app.js","dice.js"].reduce((sum,file)=>sum+fs.statSync(path.join(src,file)).size,0);
 assert.ok(bytes<=1_000_000);return `${bytes} bytes across five initial files, below proposed 1 MB budget`;
});
check("T-23","","No-JavaScript fallback source",()=>{
 assert.ok(html.includes('<noscript>'));assert.ok(html.includes('Zhengis Bakhtybay'));assert.ok(html.includes('Third-year bachelor'));
 assert.equal((html.match(/aria-pressed="(?:true|false)" disabled/g)||[]).length,3);
 assert.ok(!/\b(?:fetch|import)\b/.test(appSource));
 return "English copy and internal links embedded in HTML; language buttons disabled until script starts; rendering not tested here";
});
function luminance(hex){ const c=hex.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return c[0]*.2126+c[1]*.7152+c[2]*.0722; }
check("T-24","","Palette text contrast",()=>{
 const palette=Object.fromEntries([...css.matchAll(/--(bg|panel|text|muted|accent):\s*#([0-9a-f]{6})/gi)].map(m=>[m[1],m[2]]));
 assert.equal(Object.keys(palette).length,5);
 const ratios=[];for(const fg of [palette.text,palette.muted,palette.accent]){for(const bg of [palette.bg,palette.panel]){const a=luminance(fg),b=luminance(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);assert.ok(ratio>=4.5);ratios.push(ratio);}}
 return `Text palette minimum ${Math.min(...ratios).toFixed(2)}:1; does not replace full visual accessibility review`;
});
check("T-25","","LF text and responsive rules",()=>{
 for(const file of ["index.html","styles.css","content.js","app.js","dice.js"]){assert.ok(!fs.readFileSync(path.join(src,file)).includes(13),file);}
 assert.ok(css.includes('@media (max-width:760px)'));assert.ok(css.includes('prefers-reduced-motion'));assert.ok(css.includes(':focus-visible'));
 return "LF site files; mobile, reduced-motion and focus rules present; layout needs browser verification";
});
check("T-26","","Missing translation script regression",()=>{
 const f=makeFixture(null);const before=f.texts.map(n=>n.textContent);
 vm.runInContext(appSource,f.context);
 assert.deepEqual(f.texts.map(n=>n.textContent),before);assert.ok(f.buttons.every(b=>b.disabled));assert.equal(f.document.documentElement.lang,"en");
 return "Missing dictionary does not throw or enable broken controls; English HTML remains unchanged";
});
check("T-27","","Incomplete translation regression",()=>{
 const f=makeFixture();delete f.context.window.portfolioContent.ru.contactTitle;const before=f.texts.map(n=>n.textContent);
 vm.runInContext(appSource,f.context);assert.deepEqual(f.texts.map(n=>n.textContent),before);assert.ok(f.buttons.every(b=>b.disabled));
 return "Incomplete dictionary leaves English fallback and disabled controls intact";
});
check("T-28","","Unsupported language cannot change page",()=>{
 const f=makeFixture();vm.runInContext(appSource,f.context);const before=f.texts.map(n=>n.textContent);
 f.buttons[0].dataset.language="unsupported";f.buttons[0].click();assert.deepEqual(f.texts.map(n=>n.textContent),before);assert.equal(f.document.documentElement.lang,"en");
 return "Unsupported language request is ignored without partial mutation";
});
check("T-29","","Actual HTML controls and English fallback parity",()=>{
 const f=makeFixture();assert.equal(f.buttons.length,3);
 assert.deepEqual(f.buttons.map(b=>b.dataset.language),["kk","ru","en"]);
 for(const b of f.buttons){assert.equal(b.attributes["data-testid"],`lang-${b.dataset.language}`);assert.equal(b.attributes.type,"button");assert.equal(b.attributes.lang,b.dataset.language);assert.ok(b.disabled);assert.ok(b.attributes["aria-label"]);assert.equal(b.attributes["aria-pressed"],String(b.dataset.language==="en"));}
 for(const n of f.texts)assert.equal(n.textContent,copy.en[n.dataset.copy],n.dataset.copy);
 assert.equal(f.document.title,copy.en.title);assert.equal(f.description.content,copy.en.description);
 return "Fixture derives real button attributes; static English copy matches dictionary before JavaScript";
});
process.exitCode=failures?1:0;

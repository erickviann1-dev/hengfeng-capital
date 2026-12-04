import {createRequire} from 'node:module';
import fs from 'node:fs';
import {allPages,route} from '../src/content.js';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const report=[];
for(const width of [1440,390,320])for(const locale of ['zh','en']){
 const page=await browser.newPage({viewport:{width,height:1000}});
 for(const key of (width===320?['about','contact','views']:allPages)){
 const errors=[];const handler=e=>errors.push(e.message);page.on('pageerror',handler);
 await page.goto('http://127.0.0.1:4198'+route(locale,key),{waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);await page.waitForTimeout(80);
 report.push({locale,width,page:key,errors,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,headings:document.querySelectorAll('h1').length}))});
 if(key==='about')await page.locator('#research-team').screenshot({path:`design/palette-v2-team-${locale}-${width}.png`,style:'.header,.skip,.back-top{visibility:hidden!important}'});
 if(locale==='zh'&&width!==320&&['about','home','contact','views','responsibility','philosophy'].includes(key)){
 for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=900){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(70);}
 await page.locator('img').evaluateAll(async imgs=>{await Promise.race([Promise.all(imgs.filter(i=>i.getBoundingClientRect().width&&i.currentSrc).map(i=>i.decode().catch(()=>{}))),new Promise(resolve=>setTimeout(resolve,1500))]);});
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(250);
 await page.screenshot({path:`design/palette-v2-${key}-${width}.png`,fullPage:true});
 }
 page.off('pageerror',handler);
 }
 await page.close();
}
await browser.close();fs.writeFileSync('design/palette-v2-checks.json',JSON.stringify(report,null,2));const failures=report.filter(r=>r.overflow||r.errors.length||r.headings!==1);console.log(JSON.stringify({checked:report.length,failures},null,2));if(failures.length)process.exitCode=1;

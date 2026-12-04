import { createRequire } from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const results=[];
for(const locale of ['zh','en'])for(const width of [1440,768,390,320]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:4194/${locale}/about/`,{waitUntil:'networkidle'});
 await page.locator('#research-team').scrollIntoViewIfNeeded();
 await page.evaluate(()=>document.fonts.ready);
 await page.locator('#research-team').screenshot({path:`design/team-${locale}-${width}.png`});
 results.push(await page.evaluate(({locale,width,errors})=>({locale,width,errors,overflow:document.documentElement.scrollWidth>innerWidth,teams:document.querySelectorAll('.team-discipline').length,background:getComputedStyle(document.querySelector('#research-team')).backgroundColor,links:[...document.querySelectorAll('#research-team a')].map(a=>a.getAttribute('href'))}),{locale,width,errors}));
 await page.close();
}
await browser.close();console.log(JSON.stringify(results,null,2));
fs.writeFileSync('design/team-verification.json',JSON.stringify(results,null,2));
if(results.some(r=>r.overflow||r.errors.length||r.teams!==2))process.exitCode=1;


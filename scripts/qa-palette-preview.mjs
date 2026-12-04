import {createRequire} from 'node:module';
import fs from 'node:fs';
import {allPages,route} from '../src/content.js';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const report=[];
for(const locale of ['zh','en'])for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 for(const key of allPages){
 const errors=[];const errorHandler=e=>errors.push(e.message);page.on('pageerror',errorHandler);
 await page.goto('http://127.0.0.1:4198'+route(locale,key),{waitUntil:'networkidle'});
 const checks=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,headings:document.querySelectorAll('h1').length,footerColor:getComputedStyle(document.querySelector('.footer')).color,footerBackground:getComputedStyle(document.querySelector('.footer')).backgroundColor}));
 if(['home','about','philosophy','responsibility','contact','views','strategies','legal','liquidity'].includes(key)&&locale==='zh')await page.screenshot({path:`design/palette-preview-${key}-${width}.png`,fullPage:true});
 if(key==='about')await page.locator('#research-team').screenshot({path:`design/palette-team-${locale}-${width}.png`,style:'.header,.skip,.back-top{visibility:hidden!important}'});
 report.push({locale,width,page:key,errors,...checks});page.off('pageerror',errorHandler);
 }
 await page.close();
}
await browser.close();fs.writeFileSync('design/palette-preview-checks.json',JSON.stringify(report,null,2));
const failures=report.filter(r=>r.errors.length||r.overflow||r.headings!==1);console.log(JSON.stringify({checked:report.length,failures},null,2));if(failures.length)process.exitCode=1;

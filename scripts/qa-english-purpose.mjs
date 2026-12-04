import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});const results=[];
for(const locale of ['en','zh'])for(const width of [320,390,768,820,1024,1440,1920]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(`http://127.0.0.1:4198/${locale}/`,{waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);
 await page.locator('.institutional-purpose').scrollIntoViewIfNeeded();
 const result=await page.evaluate(()=>{const h=document.querySelector('.institutional-purpose-copy h2'),b=h.getBoundingClientRect();const rects=[...h.querySelectorAll('span')].flatMap(s=>{const r=document.createRange();r.selectNodeContents(s);return [...r.getClientRects()].map(r=>({left:r.left,right:r.right,width:r.width}));});return {heading:h.textContent,fontSize:getComputedStyle(h).fontSize,headingWidth:b.width,lines:rects.length,textFits:rects.every(r=>r.left>=b.left-1&&r.right<=b.right+1),pageFits:document.documentElement.scrollWidth<=innerWidth};});
 results.push({locale,width,...result});
 if(locale==='en'&&[390,1440].includes(width)){await page.locator('.institutional-purpose-visual img').evaluate(i=>i.decode().catch(()=>{}));await page.locator('.institutional-purpose').screenshot({path:`design/english-purpose-fixed-${width}.png`,style:'.header,.skip,.back-top{visibility:hidden!important}'});}
 await page.close();
}
await browser.close();fs.writeFileSync('design/english-purpose-checks.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));if(results.some(r=>!r.textFits||!r.pageFits))process.exitCode=1;

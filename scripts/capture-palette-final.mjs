import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const report=[];
for(const width of [1440,390])for(const key of ['home','about','contact']){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(`http://127.0.0.1:4198/zh/${key==='home'?'':key+'/'}`,{waitUntil:'networkidle'});
 for(let y=0;y<await page.evaluate(()=>document.body.scrollHeight);y+=800){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(80);}
 await page.locator('img').evaluateAll(async imgs=>{await Promise.race([Promise.all(imgs.filter(i=>i.currentSrc).map(i=>i.decode().catch(()=>{}))),new Promise(resolve=>setTimeout(resolve,2500))]);});
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(250);
 await page.screenshot({path:`design/palette-final-${key}-${width}.png`,fullPage:true});
 if(key==='about')await page.locator('#research-team').screenshot({path:`design/palette-team-final-${width}.png`,style:'.header,.skip,.back-top{visibility:hidden!important}'});
 report.push({width,key,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,footerLink:getComputedStyle(document.querySelector('.footer-links a')).color,images:[...document.images].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.getAttribute('src'))}))});
 if(key==='home'&&width===1440){
 const capture=()=>page.evaluate(()=>[...document.querySelectorAll('.hero,.hero *,.header,.header *')].map(e=>{const c=getComputedStyle(e);return [e.className,c.color,c.background,c.font,c.padding,c.margin,c.filter,c.border,c.width,c.height]}));
 const current=await capture();
 await page.addStyleTag({content:fs.readFileSync('../hengfeng-capital-pages-20261019/assets/index-DchRWMWG.css','utf8')});
 const baseline=await capture();
 report.push({heroAndInitialHeaderStyleChanges:current.filter((r,i)=>JSON.stringify(r)!==JSON.stringify(baseline[i])).map(r=>r[0])});
 }
 await page.close();
}
await browser.close();console.log(JSON.stringify(report,null,2));fs.writeFileSync('design/palette-final-checks.json',JSON.stringify(report,null,2));


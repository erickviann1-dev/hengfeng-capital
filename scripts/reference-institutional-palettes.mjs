import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const results=[];
for(const [name,url] of [['blackstone','https://www.blackstone.com/the-firm/'],['bridgewater-people','https://www.bridgewater.com/people'],['millennium-approach','https://www.mlp.com/approach/']]){
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 try{
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});await page.waitForTimeout(2000);
 for(let y=0;y<Math.min(await page.evaluate(()=>document.body.scrollHeight),9000);y+=800){await page.evaluate(y=>scrollTo(0,y),y);await page.waitForTimeout(180);}
 await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(500);
 await page.screenshot({path:`design/reference-${name}.png`,fullPage:true});
 results.push({name,title:await page.title(),colors:await page.evaluate(()=>{const counts={};for(const e of document.querySelectorAll('body *')){const c=getComputedStyle(e),r=e.getBoundingClientRect();if(r.width>300&&r.height>90&&c.backgroundColor!=='rgba(0, 0, 0, 0)')counts[c.backgroundColor]=(counts[c.backgroundColor]||0)+1;}return counts;})});
 }catch(e){results.push({name,error:e.message.split('\n')[0]});}
 await page.close();
}
await browser.close();console.log(JSON.stringify(results,null,2));

import {createRequire} from 'node:module';
import fs from 'node:fs';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const results=[];
for(const [name,url] of [['bridgewater','https://www.bridgewater.com/'],['millennium','https://www.mlp.com/'],...['','about/','strategies/','philosophy/','views/','responsibility/','contact/','legal/','research/dollar-liquidity/'].map(p=>[p.replaceAll('/','-')||'home','http://127.0.0.1:4196/zh/'+p])]){
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 try{
 await page.goto(url,{waitUntil:'domcontentloaded',timeout:30000});
 await page.waitForTimeout(1500);
 await page.screenshot({path:`design/palette-before-${name}.png`,fullPage:true});
 results.push({name,sections:await page.locator('main section,footer,header.header').evaluateAll(es=>es.map(e=>({class:e.className,bg:getComputedStyle(e).backgroundColor,image:getComputedStyle(e).backgroundImage,color:getComputedStyle(e).color}))) });
 }catch(e){results.push({name,error:e.message.split('\n')[0]});}
 await page.close();
}
await browser.close();fs.writeFileSync('design/palette-audit.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));

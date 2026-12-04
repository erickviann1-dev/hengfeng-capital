import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const report=[];
for(const locale of ['zh','en'])for(const width of [1440,390])for(const key of ['about','views']){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(`http://127.0.0.1:4198/${locale}/${key}/`,{waitUntil:'domcontentloaded'});await page.evaluate(()=>document.fonts.ready);
 report.push({locale,width,key,...await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,headingFont:getComputedStyle(document.querySelector('h1')).fontFamily}))});
 if(key==='about'&&locale==='zh')await page.locator('#research-team').screenshot({path:`design/palette-v2-team-zh-${width}.png`,style:'.header,.skip,.back-top{visibility:hidden!important}'});
 if(key==='views'&&width===1440&&locale==='zh'){await page.locator('.views-grid').scrollIntoViewIfNeeded();await page.waitForTimeout(250);await page.locator('.views-grid').screenshot({path:'design/palette-v2-views-grid.png',style:'.header,.skip,.back-top{visibility:hidden!important}'});}
 await page.close();
}
await browser.close();console.log(JSON.stringify(report,null,2));

import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
try{for(const [locale,width] of [['zh',1440],['zh',390],['en',390]]){
 const page=await browser.newPage({viewport:{width,height:1000}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`https://hengfengcap.com/${locale}/responsibility/?release=6208578`,{waitUntil:'networkidle'});
 await page.locator('.culture-hero-background').evaluate(img=>img.decode());
 const result=await page.locator('.culture-hero-background').evaluate(img=>({source:img.currentSrc,opacity:getComputedStyle(img).opacity,filter:getComputedStyle(img).filter,fits:document.documentElement.scrollWidth<=innerWidth}));
 if(!result.source.endsWith('culture-courtyard-v2.webp')||result.opacity!=='1'||result.filter!=='none'||!result.fits||errors.length)throw Error(JSON.stringify({result,errors}));
 await page.goto(`https://hengfengcap.com/${locale}/about/?release=6208578`,{waitUntil:'networkidle'});
 const text=await page.locator('.research-map-stats').innerText();
 if(!text.includes(locale==='zh'?'宏观 × 量化':'MACRO × QUANT')||text.includes('日均成交金额'))throw Error('Old map metric');
 console.log(JSON.stringify({locale,width,...result,metricUpdated:true,errors}));await page.close();
}}finally{await browser.close();}

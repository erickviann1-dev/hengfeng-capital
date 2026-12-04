import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
try{for(const [locale,width] of [['zh',1440],['zh',390],['zh',320],['en',1440],['en',390]]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(`http://127.0.0.1:4199/${locale}/about/`,{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 const result=await page.locator('.research-map-stats').evaluate(root=>({values:root.innerText, fits:[...root.querySelectorAll('dd')].every(n=>n.scrollWidth<=n.clientWidth+1), pageFits:document.documentElement.scrollWidth<=innerWidth}));
 if(!result.fits||!result.pageFits||!result.values.includes(locale==='zh'?'宏观 × 量化':'MACRO × QUANT')||result.values.includes('100万'))throw Error(JSON.stringify(result));
 if(width!==320)await page.locator('.global-research-map').screenshot({path:`design/map-collaborative-${locale}-${width}.png`});
 console.log(JSON.stringify({locale,width,...result}));await page.close();
}
const page=await browser.newPage({viewport:{width:1440,height:1000}});
await page.goto('http://127.0.0.1:4199/zh/responsibility/',{waitUntil:'networkidle'});
await page.locator('.culture-hero-background').evaluate(img=>img.decode());
await page.evaluate(()=>document.fonts.ready);
await page.locator('.culture-hero').screenshot({path:'design/culture-hero-background-desktop.png'});
}finally{await browser.close();}

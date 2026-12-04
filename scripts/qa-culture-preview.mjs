import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
try{for(const [locale,width] of [['zh',1440],['zh',390],['en',1440],['en',390],['zh',320]]){
 const page=await browser.newPage({viewport:{width,height:1000}}),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:4199/${locale}/responsibility/`,{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 await page.locator('.culture-together img').evaluate(img=>img.decode());
 const result=await page.evaluate(()=>({fits:document.documentElement.scrollWidth<=innerWidth,h1:document.querySelectorAll('h1').length,anchors:[...document.querySelectorAll('.culture-chapters a')].every(a=>document.querySelector(a.getAttribute('href'))),cta:document.querySelector('.culture-close a').getAttribute('href')}));
 await page.screenshot({path:`design/culture-${locale}-${width}.png`,fullPage:true});
 console.log(JSON.stringify({locale,width,...result,errors}));if(!result.fits||result.h1!==1||!result.anchors||errors.length)throw Error('Culture preview failed');await page.close();
}}finally{await browser.close();}

import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
try {
 await page.goto('http://127.0.0.1:4175/zh/',{waitUntil:'networkidle'});
 await page.locator('.home-principles').scrollIntoViewIfNeeded();
 await page.locator('.principles-photo').evaluate(img=>img.decode());
 console.log(JSON.stringify(await page.locator('.home-principles').evaluate(el=>({section:{x:el.offsetLeft,y:el.offsetTop,height:el.offsetHeight},elements:[...el.querySelectorAll('.principles-photo,.principles-shade,.principles-foreground')].map(e=>{const s=getComputedStyle(e);return {class:e.className,x:e.getBoundingClientRect().x,y:e.getBoundingClientRect().y,width:e.clientWidth,height:e.clientHeight,z:s.zIndex,opacity:s.opacity,filter:s.filter,background:s.background,visibility:s.visibility,position:s.position};})})),null,2));
 await page.locator('.home-principles').screenshot({path:'design/risk-principles-desktop.png'});
 await page.goto('http://127.0.0.1:4175/en/about/',{waitUntil:'networkidle'});
 await page.evaluate(()=>document.fonts.ready);
 await page.screenshot({path:'design/about-en-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 await page.screenshot({path:'design/about-en-mobile.png',fullPage:true});
} finally {await browser.close();}

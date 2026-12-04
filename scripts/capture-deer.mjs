import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1200},reducedMotion:'reduce'});
try {
 for(const locale of ['zh','en']) for(const width of [1440,768,390,320]){
  await page.setViewportSize({width,height:1200});
  await page.goto(`http://127.0.0.1:4175/${locale}/`,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.home-principles').scrollIntoViewIfNeeded();
  await page.locator('.principles-photo').evaluate(img=>img.decode());
  const region=page.locator('.home-principles');
  const measure=await region.evaluate(el=>{const photo=el.querySelector('.principles-photo'),visual=el.querySelector('.principles-visual'),content=el.querySelector('.principles-content');return {height:el.clientHeight,imageWidth:photo.clientWidth,imageHeight:photo.clientHeight,imageFit:getComputedStyle(photo).objectFit,imagePosition:getComputedStyle(photo).objectPosition,imageBottom:visual.getBoundingClientRect().bottom,contentTop:content.getBoundingClientRect().top,overflow:document.documentElement.scrollWidth>innerWidth};});
  console.log(JSON.stringify({locale,width,...measure}));
  await region.screenshot({path:`design/deer-${locale}-${width}.png`});
 }
} finally {await browser.close();}

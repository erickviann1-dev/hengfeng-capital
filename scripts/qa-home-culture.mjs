import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
const origin=process.argv[2] || 'http://127.0.0.1:4199';
try {
 for (const [locale,width] of [['zh',1440],['zh',390],['en',1440],['en',390],['zh',320]]) {
  const page=await browser.newPage({viewport:{width,height:1000}});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto(`${origin}/${locale}/?culture=20261106-motion#home-culture`,{waitUntil:'domcontentloaded'});
  const section=page.locator('#home-culture');
  await section.scrollIntoViewIfNeeded();
  await page.evaluate(()=>document.fonts.ready);
  await section.locator('img').evaluate(img=>img.decode());
  await page.waitForTimeout(400);
  await section.screenshot({path:`design/home-culture-${locale}-${width}.png`});
  const first=await section.locator('img').evaluate(el=>getComputedStyle(el).transform);
  await page.waitForTimeout(1200);
  const second=await section.locator('img').evaluate(el=>getComputedStyle(el).transform);
  for(let i=0;i<3;i++) {
   await section.locator('.home-culture-values button').nth(i).click();
   if(await section.locator('.home-culture-detail:visible').count()!==1 || await section.locator('.home-culture-values button').nth(i).getAttribute('aria-expanded')!=='true')throw Error('Value interaction failed');
  }
  const noControls=await section.locator('.home-culture-scene button, .home-culture-scene video[controls]').count()===0;
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
  await page.waitForTimeout(200);
  const paused=await section.locator('img').evaluate(el=>getComputedStyle(el).animationPlayState==='paused');
  await page.emulateMedia({reducedMotion:'reduce'});
  const reduced=await section.locator('img').evaluate(el=>getComputedStyle(el).animationName==='none');
  const fits=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
  const link=await section.locator('a').getAttribute('href');
  console.log(JSON.stringify({locale,width,fits,moving:first!==second,noControls,pausedOffscreen:paused,reduced,link,errors}));
  if(!fits||first===second||!noControls||!paused||!reduced||errors.length)throw Error('Home culture QA failed');
  await page.close();
 }
} finally {await browser.close();}

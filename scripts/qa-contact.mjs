import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin=process.env.QA_URL||'http://127.0.0.1:4175';
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 for(const locale of ['zh','en']){
  const response=await page.goto(`${origin}/${locale}/contact/`,{waitUntil:'networkidle'});
  assert.equal(response.status(),200);
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('.contact-form input').count(),2);
  assert.equal(await page.locator('.contact-form textarea').count(),1);
  assert.equal(await page.locator('a[href="mailto:contact@hengfengcap.com"]').count(),1);
  assert.equal(await page.locator('a[href="mailto:ir@hengfengcap.com"]').count(),1);
  for(const width of [1440,768,390,320]){await page.setViewportSize({width,height:1000});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`${locale} contact overflows at ${width}`);}
  await page.setViewportSize({width:1440,height:1000});
  await page.screenshot({path:`design/contact-${locale}-desktop.png`,fullPage:true});
  await page.setViewportSize({width:390,height:844});
  await page.screenshot({path:`design/contact-${locale}-mobile.png`,fullPage:true});
  await page.locator('#contact-name').fill(`网站验收测试 ${locale}`);
  await page.locator('#contact-email').fill(`contact-qa-${locale}@example.com`);
  await page.locator('#contact-inquiry').fill(locale === 'zh' ? '机构合作与研究交流' : 'Institutional partnership and research correspondence');
  await page.route('**/api/contact',r=>r.fulfill({status:503,contentType:'application/json',body:'{"ok":false}'}));
  await page.locator('.contact-submit').click();
  await page.locator('.contact-form-error').waitFor();
  assert.equal(await page.locator('.contact-confirmation').count(),0,'An unavailable server never shows success');
  await page.unroute('**/api/contact');
  const saved=page.waitForResponse(r=>r.url().includes('/api/contact')&&r.status()===201);
  await page.locator('.contact-submit').click();
  const result=await saved;assert.equal((await result.json()).ok,true);
  await page.locator('.contact-confirmation').waitFor();
 }
 assert.deepEqual(errors,[]);
 await fs.writeFile('design/contact-verification.json',JSON.stringify({passed:true,origin,checks:['Name, email and enquiry fields','Official contact email is published','Four viewport widths in both languages','Unavailable storage shows retry','Successful submissions acknowledged after server receipt'],errors},null,2));
 console.log('PASS: bilingual contact form, layout, retry and persisted submission.');
}finally{await browser.close();}

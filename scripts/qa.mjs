import fs from 'node:fs/promises';
import assert from 'node:assert/strict';
import { allPages, route as siteRoute } from '../src/content.js';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin = process.env.QA_URL || 'http://127.0.0.1:4175';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const errors = [], results = [];
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: 'reduce' });
const page = await context.newPage();
page.on('pageerror', error => errors.push(String(error)));
page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
await fs.mkdir('design', { recursive: true });
try {
  for (const lang of ['zh','en']) for (const pageKey of allPages) {
    const route = siteRoute(lang, pageKey).slice(4);
    const url = `${origin}/${lang}/${route}`;
    const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
    assert.equal(response.status(), 200, url);
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator('h1').count(), 1, `${url}: one h1`);
    assert.equal(await page.locator('html').getAttribute('lang'), lang === 'zh' ? 'zh-CN' : 'en');
    assert.doesNotMatch(await page.locator('main').innerText(), /设计占位|拟展示|待公司确认|draft design copy|subject to company confirmation/i, `${url}: no draft instructions in institutional copy`);
    if (route === 'philosophy/') {
      assert.equal(await page.locator('.research-entry').count(), 3, `${url}: three in-site research entries`);
      for (const link of await page.locator('.research-entry').all()) {
        assert.equal(await link.getAttribute('target'), null);
        assert.match(await link.getAttribute('href'), new RegExp('^/' + lang + '/research/'));
      }
    }
    assert.equal(await page.locator('a[href*="ewalpha.cn"]').count(), 0, 'No personal-site handoff');
    for (const width of [1440, 768, 390, 320]) {
      await page.setViewportSize({ width, height: width === 1440 ? 1000 : 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${url} overflows at ${width}px`);
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('img').evaluateAll(images => Promise.all(images.map(async img => { img.loading = 'eager'; await img.decode(); })));
    assert.equal(await page.locator('img').evaluateAll(images => images.every(img => img.complete && img.naturalWidth > 0)), true, `${url}: broken image`);
    if (lang === 'zh') await page.screenshot({ path: `design/${pageKey}-desktop.png`, fullPage: true });
    if (lang === 'zh' && ['macro','quant','liquidity'].includes(pageKey)) {
      await page.setViewportSize({width:390,height:844});
      await page.screenshot({path:`design/${pageKey}-mobile.png`,fullPage:true});
    }
    if (!route) {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: `design/home-${lang}-mobile.png`, fullPage: true });
    }
    results.push({ route: `/${lang}/${route}`, status: response.status(), widths: [1440,768,390,320], title: await page.title() });
  }
  await page.goto(`${origin}/zh/about/`, { waitUntil: 'domcontentloaded' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.locator('.nav .lang a').click();
  await page.waitForURL('**/en/about/');
  assert.match(await page.locator('h1').innerText(), /About/);
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.getByRole('button', { name: 'Open menu' });
  await toggle.click();
  assert.equal(await page.getByRole('button', { name: 'Close menu' }).getAttribute('aria-expanded'), 'true');
  await page.keyboard.press('Escape');
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false');
  await toggle.click();
  await page.locator('.nav').getByRole('link', { name: 'Contact Us' }).click();
  await page.waitForURL('**/en/contact/');
  await page.getByRole('link', { name: 'Legal & Compliance', exact: true }).click();
  await page.waitForURL('**/en/legal/');
  assert.match(await page.locator('h1').innerText(), /Legal & Compliance/);
  await page.goBack();
  await page.getByRole('button', { name: 'Privacy Notice', exact: true }).click();
  await page.getByRole('button', { name: 'Close notice', exact: true }).click();
  assert.equal(await page.getByRole('dialog').count(), 0);
  await page.goto(`${origin}/zh/`, { waitUntil: 'domcontentloaded' });
  await page.locator('.strategy-showcase--quant .strategy-showcase-copy').click();
  await page.waitForURL('**/zh/strategies/#quantitative');
  await page.locator('#quantitative .text-link').click();
  await page.waitForURL('**/zh/research/quantitative-equity/');
  assert.match(await page.locator('h1').innerText(), /量化权益/);
  assert.equal(context.pages().length, 1, 'Research stays in the same tab');
  await page.setViewportSize({width:1440,height:1000});
  await page.locator('.nav .lang a').click();
  await page.waitForURL('**/en/research/quantitative-equity/');
  assert.match(await page.locator('h1').innerText(), /Quantitative Equity/);
  await page.reload({waitUntil:'networkidle'});
  assert.match(await page.locator('h1').innerText(), /Quantitative Equity/);
  await page.locator('.research-next').click();
  await page.waitForURL('**/en/research/global-macro/');
  await page.locator('.research-back').click();
  await page.waitForURL('**/en/strategies/');
  await page.locator('#global-macro .text-link').click();
  await page.waitForURL('**/en/research/global-macro/');
  assert.equal(context.pages().length, 1);
  await page.goto(`${origin}/zh/philosophy/`, {waitUntil:'networkidle'});
  await page.locator('.research-entry').last().click();
  await page.waitForURL('**/zh/research/dollar-liquidity/');
  assert.match(await page.locator('.research-citation').innerText(), /Erick Wei/);
  assert.equal(await page.locator('.research-citation a').getAttribute('rel'), 'noopener noreferrer');
  await page.goto(`${origin}/zh/`, { waitUntil: 'domcontentloaded' });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({ path: 'design/home-desktop.png', fullPage: true });
  await page.screenshot({ path: 'design/home-desktop-hero.png' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'design/home-mobile.png', fullPage: true });
  await page.screenshot({ path: 'design/home-mobile-hero.png' });
  assert.deepEqual(errors, [], 'No runtime, hydration or resource console errors');
  const report = { passed: true, pages: results, interactions: ['language preserves page','mobile menu navigation','menu Escape and focus','legal and compliance page','privacy dialog close','homepage quant opens native article in same tab','nested article language and reload','macro strategy journey stays on site','working-paper summary with source attribution'], errors };
  await fs.writeFile('design/verification.json', JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally { await browser.close(); }


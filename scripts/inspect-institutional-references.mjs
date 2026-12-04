import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const browser=await chromium.launch({channel:'msedge',headless:true});
try{for(const [name,url] of [['millennium','https://www.mlp.com/'],['blackstone','https://www.blackstone.com/the-firm/'],['citadel','https://www.citadel.com/']]){
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 try{await page.goto(url,{waitUntil:'domcontentloaded',timeout:20000});await page.waitForTimeout(1800);
 console.log(JSON.stringify({name,url,observations:await page.evaluate(()=>({title:document.title,canvases:document.querySelectorAll('canvas').length,videos:[...document.querySelectorAll('video')].map(v=>({muted:v.muted,autoplay:v.autoplay,loop:v.loop,playing:!v.paused,time:v.currentTime})),runningAnimations:document.getAnimations().filter(a=>a.playState==='running').length}))}));
 await page.screenshot({path:`design/reference-${name}-top.png`,timeout:10000});
 await page.evaluate(()=>scrollTo(0,1600));await page.waitForTimeout(900);await page.screenshot({path:`design/reference-${name}-middle.png`,timeout:10000});
 }catch(e){console.log(JSON.stringify({name,error:e.message.slice(0,220)}));}await page.close();
}}finally{await browser.close();}

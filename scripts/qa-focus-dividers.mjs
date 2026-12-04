import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const origin=process.argv[2]||'http://127.0.0.1:4198';
const browser=await chromium.launch({channel:'msedge',headless:true});
try{for(const width of [1440,900,390]){
 const page=await browser.newPage({viewport:{width,height:1000}});
 await page.goto(origin+'/zh/about/?release=joined-dividers',{waitUntil:'networkidle'});
 const result=await page.locator('.institutional-focus').evaluate(root=>{
  const nodes=[...root.children], boxes=nodes.map(n=>n.getBoundingClientRect()), styles=nodes.map(n=>getComputedStyle(n));
  const mobile=innerWidth<=800;
  return {fits:document.documentElement.scrollWidth<=innerWidth,connected:mobile?styles.every(s=>parseFloat(s.borderLeftWidth)===0&&parseFloat(s.borderRightWidth)===0):Math.abs(boxes[0].right-boxes[1].left)<1&&Math.abs(boxes[2].right-boxes[3].left)<1&&Math.abs(boxes[0].bottom-boxes[1].bottom)<1&&styles.every(s=>parseFloat(s.borderBottomWidth)===1)};
 });
 await page.locator('.institutional-focus').screenshot({path:`design/joined-dividers-${origin.includes('127.0.0.1')?'local':'live'}-${width}.png`});
 console.log(JSON.stringify({origin,width,...result}));if(!result.fits||!result.connected)throw Error('Divider layout failed');await page.close();
}}finally{await browser.close();}

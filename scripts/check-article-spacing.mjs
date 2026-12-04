import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {chromium}=require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const b=await chromium.launch({channel:'msedge',headless:true});
try{for(const [locale,width] of [['zh',1440],['zh',390],['en',1440],['en',390]]){
 const p=await b.newPage({viewport:{width,height:1000}});
 await p.goto(`${process.argv[2]||'http://127.0.0.1:4199'}/${locale}/views/a-share-dawn/?spacing=56`,{waitUntil:'domcontentloaded'});
 await p.evaluate(()=>document.fonts.ready);
 const result=await p.evaluate(()=>{const image=document.querySelector('.views-hero-media').getBoundingClientRect(),lead=document.querySelector('.views-lead').getBoundingClientRect();return {gap:lead.top-image.bottom,fits:document.documentElement.scrollWidth<=innerWidth};});
 console.log({locale,width,...result});
 if(result.gap!==(width>620?56:32)||!result.fits)throw Error('Unexpected article spacing');
 if(locale==='zh'&&width===1440){await p.evaluate(()=>{document.documentElement.style.scrollBehavior='auto';window.scrollTo({top:document.querySelector('.views-hero-media').getBoundingClientRect().bottom+scrollY-380,behavior:'instant'});});await p.waitForTimeout(300);await p.screenshot({path:'design/article-spacing-updated.png'});}
 await p.close();
}}finally{await b.close();}

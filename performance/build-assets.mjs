import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
const require = createRequire(path.resolve(import.meta.dirname, '../package.json'));
const esbuild = require('esbuild'), postcss = require('postcss');
const sharp = require('C:/Users/魏来/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
const root = path.resolve(import.meta.dirname, '..');
const options = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const output = options.output;
fs.mkdirSync(path.join(output, 'assets'), { recursive: true });
// Port the existing animation effects, preserving the published visual behavior.
const mapSource = fs.readFileSync(path.join(root, 'src/GlobalResearchMap.jsx'), 'utf8');
const mapEffect = mapSource.split('  useEffect(() => {')[1].split('\n  }, []);')[0];
const flowSource = fs.readFileSync(path.join(root, 'src/PrinciplesFlow.jsx'), 'utf8');
const flowEffect = flowSource.split('  useEffect(() => {')[2].split('\n  }, []);')[0];
const motion = `
export function initMotion() {
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('.research-map-surface').forEach(host=>{
 const worldDots=[...host.querySelector('path').getAttribute('d').matchAll(/M([\\d.]+) ([\\d.]+)h/g)].map(m=>[+m[1],+m[2]]);
 const seeds=worldDots.map((_,i)=>((Math.sin(i*12.9898)*43758.5453)%1+1)%1);
 const smooth=(start,end,value)=>{const t=Math.max(0,Math.min(1,(value-start)/(end-start)));return t*t*(3-2*t)};
 const surface={current:host},canvas={current:host.querySelector('canvas')};
 (function(){${mapEffect.replace('now - previous >= 32', 'now - previous >= 64')}})();
 const stats=[...host.closest('.global-research-map').querySelectorAll('.research-map-stat')];let index=0, timer;
 const observer=new IntersectionObserver(([entry])=>{clearInterval(timer);if(entry.isIntersecting&&!document.hidden&&!reduced.matches)timer=setInterval(()=>{index=(index+1)%stats.length;stats.forEach((s,i)=>s.classList.toggle('is-active',i===index))},2000)});observer.observe(host);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(timer)});
});
document.querySelectorAll('.principles-flow').forEach(svg=>{
 const root={current:svg},target={current:0},redraw={current:null};
 (function(){${flowEffect.replace('now - previous >= 32', 'now - previous >= 64')}})();
 const section=svg.closest('.investment-principles');let pending=false;
 const sync=()=>{pending=false;const items=[...section.querySelectorAll('.conviction-list article')];let best=0,distance=Infinity;items.forEach((item,i)=>{const r=item.getBoundingClientRect(),d=Math.abs(r.top+Math.min(r.height/2,100)-innerHeight*.4);if(d<distance){best=i;distance=d}});target.current=best;redraw.current?.();items.forEach((item,i)=>item.classList.toggle('is-reading',i===best));const figure=svg.closest('figure');figure.dataset.active=best;const caption=figure.querySelector('figcaption span');if(caption)caption.textContent=items[best]?.querySelector('h3')?.textContent||caption.textContent};
 addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(sync)}},{passive:true});sync();
});
document.querySelectorAll('.research-field,.home-culture-scene').forEach(element=>{
 let visible=false;const sync=()=>{element.dataset.visible=String(visible&&!document.hidden&&!reduced.matches);element.closest('.home-culture')?.classList.toggle('is-moving',visible&&!document.hidden&&!reduced.matches)};
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(element);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);
});
}`;
fs.writeFileSync(path.join(root, 'performance/browser/motion.js'), motion);
const analyticsSource = fs.readFileSync(path.join(root, 'src/Analytics.jsx'), 'utf8');
const analyticsBody = analyticsSource.split('  useEffect(() => {')[1].split('\n  }, [locale]);')[0];
const analyticsPrefix = analyticsSource.slice(analyticsSource.indexOf('const endpoint'), analyticsSource.indexOf('export function Analytics'));
fs.writeFileSync(path.join(root, 'performance/browser/analytics.js'), analyticsPrefix + `export function initAnalytics(locale){try{${analyticsBody}}catch{}}`);
const stagesSource = fs.readFileSync(path.join(root, 'src/InvestmentProcess.jsx'), 'utf8');
const stagesExpression = stagesSource.split('  const stages = ')[1].split(';\n  const selected')[0];
const stages = Object.fromEntries(['zh','en'].map(locale=>[locale,new Function('t','return '+stagesExpression)((zh,en)=>locale==='zh'?zh:en)]));
fs.writeFileSync(path.join(output, 'process-data.json'), JSON.stringify(stages));
const browserDir = path.join(root, 'performance/browser');
const entry = path.join(browserDir, 'site.js');
const define = { __HF_EXPERIENCE__: options.technicalOnly ? 'false' : 'true' };
const result = await esbuild.build({ entryPoints:[entry], outdir:path.join(output,'assets'), bundle:true, splitting:true, format:'esm', minify:true, target:'es2020', define, metafile:true, entryNames:'hf-site-[hash]', chunkNames:'hf-[name]-[hash]' });
const entryOutput = Object.entries(result.metafile.outputs).find(([,v])=>v.entryPoint?.endsWith('site.js'));
const preview = await esbuild.build({entryPoints:[entry],bundle:true,format:'iife',minify:true,target:'es2020',define,write:false});
fs.writeFileSync(path.join(output, 'preview-runtime.js'), preview.outputFiles[0].contents);
const classes = new Set(options.classes.concat(['open','is-open','scrolled','menu-is-open','is-ready','is-playing','is-moving','is-reading','is-active','is-current','hero-video','views-film-video','legal-native','dialog','dialog-close','back-top','hf-print-header']));
const css = postcss.parse(fs.readFileSync(options.css,'utf8')); let removed=0, fontFaces=0;
css.walkAtRules('font-face',rule=>{fontFaces++;rule.remove()});
css.walkRules(rule=>{
 if(rule.parent.type==='atrule' && /keyframes/.test(rule.parent.name))return;
 const keep=rule.selectors.filter(selector=>![...selector.matchAll(/\.([A-Za-z_][\w-]*)/g)].some(m=>!classes.has(m[1])));
 if(!keep.length){removed++;rule.remove()}else rule.selectors=keep;
});
// Remove earlier exact duplicates; retain the last cascade position.
const seen = new Set();
const rules=[];css.walkRules(rule=>rules.push(rule));
for(const rule of rules.reverse()){
 let parents='';for(let p=rule.parent;p&&p.type!=='root';p=p.parent)parents=p.name+' '+p.params+'|'+parents;
 const key=parents+rule.toString();if(seen.has(key)){removed++;rule.remove()}else seen.add(key);
}
const custom=options.technicalOnly ? '[hidden]{display:none!important}' : fs.readFileSync(path.join(root,'performance/browser/experience.css'),'utf8');
let combined=css.toString()+'\n'+custom;
const minimized = await esbuild.transform(combined,{loader:'css',minify:true,target:'es2020'});
const cssName='hf-styles-'+createHash('sha256').update(minimized.code).digest('hex').slice(0,12)+'.css';
fs.writeFileSync(path.join(output,'assets',cssName),minimized.code);
const images={};
for(const image of options.images){
 const source=path.join(options.release,image.slice(1));
 const metadata=await sharp(source).metadata(); if(metadata.width<900)continue;
 const variants=[];
 for(const width of [480,960,1600]){
  if(width>=metadata.width)continue;
  const stem=path.basename(image,path.extname(image));const name=`hf-${stem}-${width}w.webp`;
  await sharp(source).resize({width,withoutEnlargement:true}).webp({quality:88,effort:5}).toFile(path.join(output,'assets',name));
  variants.push({url:'/assets/'+name,width});
 }
 variants.push({url:image,width:metadata.width});images[image]={variants,width:metadata.width,height:metadata.height};
}
const manifest={entry:'/assets/'+path.basename(entryOutput[0]),jsBytes:entryOutput[1].bytes,css:'/assets/'+cssName,cssBefore:fs.statSync(options.css).size,cssAfter:Buffer.byteLength(minimized.code),removedRules:removed,removedFontFaces:fontFaces,images,chunks:Object.keys(result.metafile.outputs).map(p=>path.basename(p))};
fs.writeFileSync(path.join(output,'assets-manifest.json'),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({initialJsBytes:manifest.jsBytes,cssBefore:manifest.cssBefore,cssAfter:manifest.cssAfter,removedRules:removed,responsiveImages:Object.keys(images).length}));

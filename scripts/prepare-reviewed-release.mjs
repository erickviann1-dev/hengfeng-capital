import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve('../hengfeng-capital-pages-20261019');
const files=JSON.parse(fs.readFileSync('design/release-manifest-20261106.json'));
const assets=fs.readdirSync('dist/assets');
for(const item of files){
 if(/^assets\/index-.*\.(js|css)$/.test(item.file)){
  const ext=path.extname(item.file);
  item.file='assets/'+assets.find(x=>x.startsWith('index-')&&x.endsWith(ext));
 }
 const source=path.join('dist',item.file),target=path.join(root,item.file);
 if(!target.startsWith(root+path.sep))throw Error('Invalid target');
 item.bytes=fs.statSync(source).size;
 fs.copyFileSync(source,target);
}
fs.writeFileSync('design/release-manifest-20261106.json',JSON.stringify(files,null,2));

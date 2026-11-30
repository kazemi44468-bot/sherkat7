import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd(),base=root,out=path.join(root,'assets','data','access-resources.json');
const ignored=new Set(['_page-template.html']);\nconst ignoredDirs=new Set(['.git','.github','assets','node_modules','scripts']);
const rows=[];
function walk(dir){
  for(const ent of fs.readdirSync(dir,{withFileTypes:true})){
    const full=path.join(dir,ent.name);
    if(ent.isDirectory()&&!ignoredDirs.has(ent.name)) walk(full);
    else if(ent.isFile()&&ent.name.endsWith('.html')&&!ignored.has(ent.name)){
      const rel=path.relative(root,full).split(path.sep).join('/');
      const html=fs.readFileSync(full,'utf8');
      const title=(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]?.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()||ent.name;
      const slug=rel.replace(/\.html$/,'').replace(/[^a-zA-Z0-9_-]+/g,'-');
      let type='page';
      if(/data-banks|workbooks|database|bank/i.test(rel)) type='database';
      else if(/system|portal/i.test(rel)) type='system';
      rows.push({id:'page-'+slug,name:title,type:type==='page'?'صفحه':type==='database'?'بانک اطلاعاتی':'سامانه',path:rel,auto:true});
    }
  }
}
walk(base);
rows.sort((a,b)=>a.path.localeCompare(b.path,'fa'));
fs.mkdirSync(path.dirname(out),{recursive:true});
fs.writeFileSync(out,JSON.stringify({version:1,generatedAt:new Date().toISOString(),resources:rows},null,2)+'\n','utf8');
console.log('Access catalog:',rows.length,'resources');

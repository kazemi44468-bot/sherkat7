(()=>{'use strict';
const KEY='sherkat7.identityAccess.v1',$=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db={users:[],groups:[],roles:[],resources:[],grants:[]};
function read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'{}');db={...db,...d};}catch{}db.users=Array.isArray(db.users)?db.users:[];db.groups=Array.isArray(db.groups)?db.groups:[];db.roles=Array.isArray(db.roles)?db.roles:[];db.resources=Array.isArray(db.resources)?db.resources:[];db.grants=Array.isArray(db.grants)?db.grants:[];}
const fa=n=>Number(n||0).toLocaleString('fa-IR');
function render(){const q=($('catalog-search')?.value||'').trim().toLocaleLowerCase('fa');
const match=x=>!q||JSON.stringify(x).toLocaleLowerCase('fa').includes(q);
$('count-groups').textContent=fa(db.groups.length);$('count-roles').textContent=fa(db.roles.length);$('count-systems').textContent=fa(db.resources.length);
$('groups-body').innerHTML=db.groups.filter(match).map(g=>'<tr><td><code>'+esc(g.id)+'</code></td><td>'+esc(g.name)+'</td><td>گروه دسترسی</td><td>'+esc(db.roles.find(r=>r.id===g.roleId)?.name||'بدون نقش پایه')+'</td><td>'+esc(g.description||'عضویت بر اساس انتساب مدیر سامانه')+'</td><td>'+esc((g.departments||[]).map(x=>x==='all'?'کل معاونت':x).join('، ')||'مطابق مجوز منبع')+'</td><td>فعال</td></tr>').join('')||'<tr><td colspan="7">گروهی ثبت نشده است.</td></tr>';
$('roles-body').innerHTML=db.roles.filter(match).map(r=>'<tr><td><code>'+esc(r.id)+'</code></td><td>'+esc(r.name)+'</td><td>نقش سازمانی</td><td>'+esc(r.description||'—')+'</td><td>'+esc((r.permissions||[]).join('، '))+'</td><td>'+esc(r.scope==='all'?'کل معاونت':r.scope==='technical'?'فنی':r.scope==='assigned'?'منابع تخصیص‌یافته':'اداره تحت مسئولیت')+'</td><td>فعال</td></tr>').join('')||'<tr><td colspan="7">نقشی ثبت نشده است.</td></tr>';
$('systems-body').innerHTML=db.resources.filter(match).map(r=>'<tr><td><code>'+esc(r.id)+'</code></td><td>'+esc(r.name)+'</td><td>'+esc(r.type)+'</td><td><code>'+esc(r.path||r.id)+'</code></td><td>'+(r.auto?'استخراج خودکار از فایل‌های مخزن':'منبع تعریف‌شده توسط مدیر')+'</td><td>'+(r.auto?'همگام با انتشار':'ثبت‌شده')+'</td></tr>').join('')||'<tr><td colspan="6">منبعی ثبت نشده است.</td></tr>';
}
$('catalog-search')?.addEventListener('input',render);
$('catalog-export')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sherkat7-access-catalog.json';a.click();URL.revokeObjectURL(url)});
window.addEventListener('storage',e=>{if(e.key===KEY){read();render()}});
read();render();fetch('../../assets/data/access-resources.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(x=>{if(x?.resources){const manual=db.resources.filter(r=>!r.auto);const automatic=x.resources.map(r=>({...r,auto:true}));const ids=new Set(automatic.map(r=>r.id));db.resources=[...automatic,...manual.filter(r=>!ids.has(r.id))];render()}}).catch(()=>{});
})();
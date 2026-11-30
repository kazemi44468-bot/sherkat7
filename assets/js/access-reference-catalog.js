(()=>{'use strict';
const KEY='sherkat7.identityAccess.v1', $=id=>document.getElementById(id), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let db={users:[],roles:[],resources:[]};
try{db=JSON.parse(localStorage.getItem(KEY)||'{}')||db}catch(e){}\ndb.users=Array.isArray(db.users)?db.users:[];db.roles=Array.isArray(db.roles)?db.roles:[];db.resources=Array.isArray(db.resources)?db.resources:[];
const fa=n=>Number(n||0).toLocaleString('fa-IR');
function render(){
 const q=($('catalog-search')?.value||'').trim().toLocaleLowerCase('fa');
 const roles=Array.isArray(db.roles)?db.roles:[],users=Array.isArray(db.users)?db.users:[],resources=Array.isArray(db.resources)?db.resources:[];
 $('count-groups').textContent=fa(roles.length);$('count-roles').textContent=fa(roles.length);$('count-systems').textContent=fa(resources.length);
 const matches=x=>JSON.stringify(x).toLocaleLowerCase('fa').includes(q);
 $('groups-body').innerHTML=roles.filter(matches).map(r=>'<tr><td><code>'+esc(r.id)+'</code></td><td>'+esc(r.name)+'</td><td>گروه مبتنی بر نقش</td><td>'+esc(r.name)+'</td><td>انتساب به کاربران در صفحه تعریف دسترسی</td><td>'+esc(r.scope==='all'?'کل معاونت':'اداره تحت مسئولیت')+'</td><td>فعال</td></tr>').join('')||'<tr><td colspan="7">موردی ثبت نشده است.</td></tr>';
 $('roles-body').innerHTML=roles.filter(matches).map(r=>'<tr><td><code>'+esc(r.id)+'</code></td><td>'+esc(r.name)+'</td><td>نقش سازمانی</td><td>'+esc(r.description||'—')+'</td><td>'+esc((r.permissions||[]).join('، '))+'</td><td>'+esc(r.scope==='all'?'دامنه معاونت':'دامنه اداره')+'</td><td>فعال</td></tr>').join('')||'<tr><td colspan="7">موردی ثبت نشده است.</td></tr>';
 $('systems-body').innerHTML=resources.filter(matches).map(r=>'<tr><td><code>'+esc(r.id)+'</code></td><td>'+esc(r.name)+'</td><td>'+esc(r.type)+'</td><td><code>'+esc(r.path||r.parent||'—')+'</code></td><td>'+(r.auto?'استخراج خودکار از فایل‌های موجود در مخزن':'منبع تعریف‌شده توسط مدیر')+'</td><td>'+(r.auto?'فعال در فهرست مخزن':'ثبت‌شده')+'</td></tr>').join('')||'<tr><td colspan="6">منبعی ثبت نشده است.</td></tr>';
}
$('catalog-search')?.addEventListener('input',render);
$('catalog-export')?.addEventListener('click',()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sherkat7-access-catalog.json';a.click();URL.revokeObjectURL(url)});
window.addEventListener('storage',e=>{if(e.key===KEY){try{db=JSON.parse(e.newValue||'{}')||db}catch(err){}render()}});
fetch('../../assets/data/access-resources.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(x=>{if(x?.resources){const manual=db.resources.filter(r=>!r.auto);db.resources=[...x.resources,...manual];render()}}).catch(()=>{});
render();
})();
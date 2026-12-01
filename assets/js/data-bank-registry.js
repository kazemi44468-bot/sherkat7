(()=>{'use strict';
const d=document,w=window,$=id=>d.getElementById(id);
const storageKey='sherkat7.bank-registry.next-number.v1';
const legacyCodes={'S7-CC-BNK-001':'100','S7-CC-BNK-002':'101','S7-CC-BNK-003':'102','S7-CC-BNK-004':'103','S7-CC-BNK-005':'104','S7-CC-BNK-006':'105','S7-01-BNK-001':'106','S7-06-BNK-001':'107','S7-CC-BNK-007':'108','S7-01-BNK-002':'109','S7-01-BNK-003':'110','S7-02-BNK-001':'111','S7-02-BNK-002':'112','S7-03-BNK-001':'113','S7-04-BNK-001':'114','S7-07-BNK-001':'115','S7-08-BNK-001':'116','S7-01-BNK-004':'117','S7-01-BNK-005':'118','S7-01-BNK-006':'119','S7-02-BNK-003':'120'};
const proposed=[
{id:'bank-interaction-tracker',code:'108',title:'بانک پیگیری تعاملات با اداره‌ها',owner:'مرکز راهبری',description:'جلسات، مراحل شناخت، توافق‌ها و پیشرفت تعامل با هشت اداره',topic:'ثبت جلسات، مراحل بررسی، مسئول پیگیری، جمع‌بندی و وضعیت اقدام با هر اداره',scope:'مشترک',status:'فعال',links:['department-01','department-02','department-03','department-04','department-05','department-06','department-07','department-08']},
{id:'bank-assets-01',code:'109',title:'بانک اموال و تجهیزات',owner:'اداره ۰۱',description:'دارایی‌ها، تحویل، تحول، محل استقرار و وضعیت تجهیزات',topic:'شناسنامه اموال، تخصیص، تحویل و تحول، تعمیر و اسقاط',scope:'تخصصی',status:'پیشنهادی',links:['department-01','bank-people']},
{id:'bank-missions-01',code:'110',title:'بانک مأموریت‌ها و احکام اداری',owner:'اداره ۰۱',description:'درخواست‌ها، احکام، مأموریت‌ها و سوابق اداری مرتبط',topic:'ثبت درخواست، مجوز، حکم، گزارش انجام و سوابق اداری',scope:'تخصصی',status:'پیشنهادی',links:['department-01','bank-people']},
{id:'bank-procedures-02',code:'111',title:'بانک شیوه‌نامه‌ها و فرایندها',owner:'اداره ۰۲',description:'شیوه‌نامه‌ها، گردش تصویب، فرایندها و نسخه‌های معتبر',topic:'تهیه، بررسی، ارسال، تصویب، ابلاغ و بازنگری اسناد و فرایندها',scope:'تخصصی',status:'پیشنهادی',links:['department-02','process-improvement']},
{id:'bank-ideas-02',code:'112',title:'بانک طرح‌ها و ایده‌ها',owner:'اداره ۰۲',description:'ایده‌ها، پیشنهادها، ارزیابی، تصمیم و مسیر توسعه',topic:'ثبت ایده، بررسی کارشناسی، اولویت‌بندی، تصویب و پیگیری اجرا',scope:'تخصصی',status:'پیشنهادی',links:['department-02','bank-projects','bank-knowledge']},
{id:'bank-field-03',code:'113',title:'بانک عملیات پارکبان و معبربانان',owner:'اداره ۰۳',description:'عملیات میدانی، نیروها، محدوده‌ها و گزارش‌های خدمت',topic:'ثبت عملیات، تخصیص نیرو، محدوده خدمت، عملکرد و رخدادهای میدانی',scope:'تخصصی',status:'پیشنهادی',links:['department-03','bank-performance']},
{id:'bank-facilities-04',code:'114',title:'بانک تأسیسات و نگهداری',owner:'اداره ۰۴',description:'تجهیزات، درخواست تعمیر، سرویس و سوابق نگهداری',topic:'شناسنامه تأسیسات، برنامه نگهداری، خرابی، تعمیر و هزینه‌ها',scope:'تخصصی',status:'پیشنهادی',links:['department-04','bank-projects']},
{id:'bank-waste-07',code:'115',title:'بانک عملیات پسماند و بازیافت',owner:'اداره ۰۷',description:'عملیات جمع‌آوری، انتقال، نگهداری و بازیافت',topic:'ثبت عملیات، مسیرها، ظرفیت، مقدار، کیفیت و خروجی بازیافت',scope:'تخصصی',status:'پیشنهادی',links:['department-07','bank-performance']},
{id:'bank-inspection-08',code:'116',title:'بانک بازرسی و تحقیقات محلی',owner:'اداره ۰۸',description:'بازرسی‌ها، مأموریت‌های میدانی، یافته‌ها و پیگیری اصلاح',topic:'برنامه بازرسی، گزارش، مستندات، ارجاع، پاسخ و نتیجه رسیدگی',scope:'تخصصی',status:'پیشنهادی',links:['department-08','bank-issues','bank-performance']},
{id:'bank-fleet-01',code:'117',title:'بانک خودرو و ناوگان',owner:'اداره ۰۱',description:'شناسنامه خودروها و موتورسیکلت‌ها، تخصیص، بیمه و سرویس',topic:'مشخصات ناوگان، تحویل و تحول، کارکرد، بیمه، سرویس، تعمیرات و برنامه نوسازی',scope:'تخصصی',status:'پیشنهادی',links:['department-01','bank-assets-01','bank-performance']},
{id:'bank-finance-01',code:'118',title:'بانک امور مالی و هزینه‌ها',owner:'اداره ۰۱',description:'اعتبارات، هزینه‌ها، اسناد مالی و گزارش‌های مالی',topic:'ثبت درخواست و تعهد مالی، اسناد، پرداخت‌ها، هزینه‌ها و گزارش کنترل مالی',scope:'تخصصی',status:'پیشنهادی',links:['department-01','bank-actions','bank-performance']},
{id:'bank-compensation-01',code:'119',title:'بانک اضافه‌کار و کارانه',owner:'اداره ۰۱',description:'کارکرد، مستندات، تأییدها و محاسبات پرداخت‌های انگیزشی',topic:'ثبت کارکرد و مستندات، کنترل سقف‌ها، تأیید مدیران و سوابق پرداخت اضافه‌کار و کارانه',scope:'تخصصی',status:'پیشنهادی',links:['department-01','bank-people','bank-performance']},
{id:'bank-training-02',code:'120',title:'بانک آموزش و توانمندسازی',owner:'اداره ۰۲',description:'نیازسنجی آموزشی، دوره‌ها، حضور و ارزیابی اثربخشی',topic:'نیازسنجی، برنامه آموزشی، دوره‌ها، مدرس، حضور، گواهی و ارزیابی اثربخشی',scope:'تخصصی',status:'پیشنهادی',links:['department-02','bank-knowledge','bank-performance']}
,{id:'bank-workbooks-forms',code:'121',title:'بانک کاربرگ، صورتجلسه، فرم معاونت',owner:'مرکز اشراف و راهبری',description:'بانک مادر و مرجع رسمی شناسنامه‌دار برای مدیریت کاربرگ‌ها، صورتجلسه‌ها و فرم‌های اختصاصی معاونت؛ فهرست اقلام و شناسنامه هر ابزار در صفحه اختصاصی این بانک نگهداری می‌شود.',topic:'راهبری چرخه نیازسنجی، تدوین، بررسی اداره مالک، ارزیابی گروه اندیشه‌ورز و خبرگان، تحلیل و بهینه‌سازی مرکز، تصویب معاون، آموزش، اطلاع‌رسانی، ابلاغ و بهره‌برداری از ابزارهای استاندارد معاونت',scope:'مشترک',status:'فعال',links:['department-01','department-02','department-03','department-04','department-05','department-06','department-07','department-08','bank-issues','bank-actions','bank-projects','bank-performance']},
{id:'bank-comprehensive-actions',code:'122',title:'بانک جامع اقدامات معاونت',owner:'مرکز راهبرد و راهبری',description:'بانک مادر و مرجع یکپارچه برای شناسایی، ثبت، طبقه‌بندی، راهبری و ردیابی اقدامات در سطح معاونت؛ اقدامات مرتبط از مسیرهای تصمیم، برنامه، مسئله و پیگیری به این مرجع متصل می‌شوند.',topic:'مرجع جامع اقدامات معاونت؛ دامنه، ساختار اطلاعات، منشأ ایجاد، شناسه و شناسنامه اقدام، چرخه عمر، مسئولیت‌ها، مستندات، گزارش‌ها و ارتباط با سایر بانک‌ها در صفحه اختصاصی بانک طراحی و پس از تأیید نیازها تکمیل خواهد شد.',scope:'مشترک',status:'در حال توسعه',module:'pages/command-center/comprehensive-actions-bank.html',links:['bank-actions','bank-projects','bank-issues','bank-calendar','bank-performance','department-01','department-02','department-03','department-04','department-05','department-06','department-07','department-08']}
];
let api=null,records=[],editing=null,viewMode='cards',currentPage=1,pageSize=8;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>Number(n||0).toLocaleString('fa-IR');
const legacyRoleMap={'رئیس اداره':'ROLE-DEPT-MANAGER','مدیر اداره':'ROLE-DEPT-MANAGER','کارشناس':'ROLE-SPECIALIST','تکمیل‌کننده':'ROLE-RECORDER','ثبت‌کننده':'ROLE-RECORDER','بازبین':'ROLE-REVIEWER','تأییدکننده':'ROLE-APPROVER','مشاهده‌گر':'ROLE-OBSERVER','تحلیل‌گر':'ROLE-ANALYST'};
const roleLabels={'ROLE-DEPT-MANAGER':'مدیر اداره','ROLE-CENTER-OWNER':'مسئول مرکز','ROLE-SPECIALIST':'کارشناس تخصصی','ROLE-RECORDER':'ثبت‌کننده','ROLE-REVIEWER':'بازبین','ROLE-APPROVER':'تأییدکننده','ROLE-OBSERVER':'مشاهده‌گر','ROLE-ANALYST':'تحلیل‌گر'};
const reference=()=>w.Sherkat7AccessReference||{groups:[],roles:[]};
const norm=s=>String(s||'').trim().toLocaleLowerCase('fa');
const msg=(id,value)=>{const el=$(id);if(el)el.textContent=value};
const getBanks=()=>api.all().filter(x=>x.kind==='bank');
function nextCode(){const max=records.reduce((n,x)=>Math.max(n,Number(x.code)||0),99);let n=max+1;try{n=Math.max(n,Number(localStorage.getItem(storageKey)||n))}catch(e){}return n>999?'':String(n).padStart(3,'0')}
function ensureSeed(){
 let current=getBanks(),failed=false;const deleted=new Set(api.tombstones('bank'));
 current.forEach(x=>{const code=legacyCodes[x.code];if(code&&!api.register('bank',{...x,code}))failed=true});
 current=getBanks();
 proposed.forEach(x=>{const found=current.find(y=>y.id===x.id);if(!found&&!deleted.has(x.id)){if(!api.register('bank',x))failed=true}else if(found&&found.id==='bank-workbooks-forms'&&(found.title!==x.title||found.description!==x.description||found.topic!==x.topic)){if(!api.register('bank',{...found,...x}))failed=true}else if(found&&found.code!==x.code&&!api.register('bank',{...found,code:x.code}))failed=true});
 records=getBanks();
 const max=records.reduce((n,x)=>Math.max(n,Number(x.code)||0),99);
 try{const n=Number(localStorage.getItem(storageKey)||0);if(!n||n<=max)localStorage.setItem(storageKey,String(max+1))}catch(e){}
 if(failed)msg('registry-status','ذخیره برخی شناسنامه‌ها انجام نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کنید.');
}
function render(){
 records=getBanks();
 const query=norm($('bank-search').value),owner=$('bank-owner-filter').value,state=$('bank-status-filter').value;
 const filtered=records.filter(x=>(!query||[x.title,x.code,x.owner,x.description,x.topic].some(v=>norm(v).includes(query)))&&(!owner||x.owner===owner)&&(!state||x.status===state)).sort((a,b)=>Number(a.code)-Number(b.code));
 const pageCount=Math.max(1,Math.ceil(filtered.length/pageSize));currentPage=Math.min(currentPage,pageCount);const pageItems=filtered.slice((currentPage-1)*pageSize,currentPage*pageSize);renderPagination(filtered.length,pageCount);
 $('count-total').textContent=fa(records.length);
 $('count-active').textContent=fa(records.filter(x=>x.status==='فعال').length);
 $('count-development').textContent=fa(records.filter(x=>x.status==='در حال توسعه').length);
 $('count-proposed').textContent=fa(records.filter(x=>['پیشنهادی','متوقف'].includes(x.status)).length);
 const list=$('bank-list'),tableWrap=$('bank-table-wrap'),tableBody=$('bank-table-body');
 list.hidden=viewMode==='table';list.classList.toggle('list-view',viewMode==='list');if(tableWrap)tableWrap.hidden=viewMode!=='table';
 list.innerHTML=pageItems.length?pageItems.map(x=>{
  const rel=(x.links||[]).map(id=>api.all().find(y=>y.id===id)).filter(Boolean);
  return '<article class="bank-card"><div class="bank-card-top"><span class="bank-code">'+esc(x.code||'بدون شناسه')+'</span><span class="bank-type">'+esc(x.scope||'تعریف‌نشده')+'</span></div><h3>'+esc(x.title)+'</h3><p>'+esc(x.topic||x.description||'موضوع بانک هنوز تکمیل نشده است')+'</p><div class="bank-meta"><span>متولی: '+esc(x.owner||'تعریف نشده')+'</span><span>وضعیت: '+esc(x.status||'نیازمند تعیین')+'</span>'+(x.module?'<span>ماژول: '+esc(x.module)+'</span>':'')+'</div><div class="bank-relations">'+(rel.length?rel.map(y=>'<span>'+esc(y.title)+'</span>').join(''):'<span>ارتباطی ثبت نشده</span>')+'</div><div class="bank-card-actions"><button class="action-btn preview-btn" type="button" data-preview="'+esc(x.id)+'">نمایش / پیش‌نمایش</button><button class="action-btn" type="button" data-edit="'+esc(x.id)+'">ویرایش شناسنامه</button></div></article>';
 }).join(''):'<div class="empty-state">بانکی با این مشخصات پیدا نشد.</div>';
 list.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>openEditor(b.dataset.edit)));
 list.querySelectorAll('[data-preview]').forEach(b=>b.addEventListener('click',()=>openPreview(b.dataset.preview)));
 list.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>deleteBank(b.dataset.delete)));
 if(tableBody)tableBody.innerHTML=pageItems.length?pageItems.map(x=>{
  const rel=(x.links||[]).map(id=>api.all().find(y=>y.id===id)).filter(Boolean);
  return '<tr><td class="table-code">'+esc(x.code)+'</td><td class="table-title">'+esc(x.title)+'</td><td>'+esc(x.scope||'—')+'</td><td>'+esc(x.owner||'—')+'</td><td>'+esc(x.topic||x.description||'—')+'</td><td>'+esc(x.status||'—')+'</td><td class="table-links">'+(rel.map(y=>esc(y.title)).join('، ')||'—')+'</td><td><button class="action-btn preview-btn" type="button" data-preview="'+esc(x.id)+'">پیش‌نمایش</button> <button class="action-btn" type="button" data-edit="'+esc(x.id)+'">ویرایش</button></td></tr>';
 }).join(''):'<tr><td colspan="8">بانکی با این مشخصات پیدا نشد.</td></tr>';
 if(tableBody)tableBody.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>openEditor(b.dataset.edit)));
 if(tableBody)tableBody.querySelectorAll('[data-preview]').forEach(b=>b.addEventListener('click',()=>openPreview(b.dataset.preview)));
 if(tableBody)tableBody.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>deleteBank(b.dataset.delete)));
 const owners=[...new Set(records.map(x=>x.owner).filter(Boolean))].sort(),select=$('bank-owner-filter'),previous=select.value;
 select.innerHTML='<option value="">همه متولیان</option>'+owners.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 select.value=owners.includes(previous)?previous:'';
 msg('registry-status',''+fa(records.length)+' بانک ثبت‌شده · محل ذخیره: حافظه محلی مرورگر · آخرین ثبت: '+(localStorage.getItem('sherkat7.bank-registry.last-saved.v1')||'هنوز ثبت نشده'));
}

function renderPagination(total,pageCount){
 const host=$('bank-pagination');if(!host)return;
 const first=total?(currentPage-1)*pageSize+1:0,last=Math.min(total,currentPage*pageSize),pages=[];
 for(let p=1;p<=pageCount;p++)if(p===1||p===pageCount||Math.abs(p-currentPage)<=1)pages.push(p);
 let controls='<button class="page-btn" type="button" data-page="'+(currentPage-1)+'" '+(currentPage<=1?'disabled':'')+'>قبلی</button>';
 pages.forEach((p,i)=>{if(i&&p-pages[i-1]>1)controls+='<span class="pagination-info">…</span>';controls+='<button class="page-btn" type="button" data-page="'+p+'" '+(p===currentPage?'aria-current="page"':'')+'>'+fa(p)+'</button>'});
 controls+='<button class="page-btn" type="button" data-page="'+(currentPage+1)+'" '+(currentPage>=pageCount?'disabled':'')+'>بعدی</button>';
 host.innerHTML='<span class="pagination-info">نمایش '+fa(first)+' تا '+fa(last)+' از '+fa(total)+' بانک</span><div class="pagination-controls">'+controls+'</div><label class="page-size">تعداد در صفحه <select id="page-size"><option value="6" '+(pageSize===6?'selected':'')+'>۶</option><option value="8" '+(pageSize===8?'selected':'')+'>۸</option><option value="12" '+(pageSize===12?'selected':'')+'>۱۲</option><option value="20" '+(pageSize===20?'selected':'')+'>۲۰</option></select></label>';
 host.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{const p=Number(b.dataset.page);if(p>=1&&p<=pageCount){currentPage=p;render();$('registry-list').scrollIntoView({behavior:'smooth',block:'start'})}}));
 $('page-size').addEventListener('change',e=>{pageSize=Number(e.target.value)||8;currentPage=1;render()});
}
function relationChoices(selected=[]){
 const all=api.all().filter(x=>x.kind!=='bank'||x.id!==editing);
 $('bank-relations').innerHTML=all.map(x=>'<label><input type="checkbox" value="'+esc(x.id)+'" '+(selected.includes(x.id)?'checked':'')+'> '+esc(x.title)+'</label>').join('')||'<span>جزء دیگری برای ارتباط ثبت نشده است.</span>';
}
function openEditor(id=null){
 editing=id;const x=id?records.find(y=>y.id===id):null;
 $('bank-editor-overlay').hidden=false;d.body.style.overflow='hidden';$('editor-title').textContent=x?'ویرایش شناسنامه بانک':'ثبت بانک جدید';$('save-bank').textContent=x?'ثبت تغییرات':'ثبت و ذخیره بانک';
 $('bank-title').value=x?.title||'';$('bank-code').value=x?.code||nextCode();$('bank-code').disabled=Boolean(x);$('bank-owner').value=x?.owner||'مرکز راهبری';
 $('bank-scope').value=x?.scope||'مشترک';$('bank-topic').value=x?.topic||x?.description||'';
 $('bank-status').value=x?.status||'پیشنهادی';$('bank-module').value=x?.module||'';
 relationChoices(x?.links||[]);
 const access=x?.access||{};
 d.querySelectorAll('input[name="access-department"]').forEach(el=>el.checked=(access.departments||[]).includes(el.value));
 const savedRoles=(access.roles||[]).map(v=>legacyRoleMap[v]||v);d.querySelectorAll('input[name="access-role"]').forEach(el=>el.checked=savedRoles.includes(el.value));
 d.querySelectorAll('input[name="access-operation"]').forEach(el=>el.checked=(access.operations||[]).includes(el.value));
 $('bank-author').value=x?.author||'';$('bank-access-groups').value=access.groups||'';$('bank-access-personnel').value=access.personnel||'';$('bank-access-notes').value=access.notes||'';
 msg('form-status','');w.setTimeout(()=>$('bank-title').focus(),40);
}
function openPreview(id){
 const x=records.find(y=>y.id===id);if(!x)return;
 const a=x.access||{},chips=arr=>(arr&&arr.length?arr.map(v=>'<span class="preview-chip">'+esc(v)+'</span>').join(''):'<span class="preview-chip">تعیین نشده</span>');
 const items=[['شناسه بانک',x.code||'—'],['نام بانک',x.title||'—'],['مالک / متولی',x.owner||'—'],['دامنه',x.scope||'—'],['وضعیت',x.status||'—'],['نگارنده شناسنامه',x.author||'تعیین نشده'],['موضوع و دامنه اطلاعات',x.topic||x.description||'—'],['ماژول مرتبط',x.module||'—'],['گروه‌های کاربری مجاز',a.groups?'<span>'+a.groups.split(/\r?\n/).map(id=>{const g=reference().groups.find(x=>x.id===id);return esc(g?g.name+' ('+id+')':id)}).join('<br>')+'</span>':'تعیین نشده'],['اداره‌های مجاز',chips(a.departments)],['نقش‌های مجاز',chips((a.roles||[]).map(v=>roleLabels[v]||v))],['عملیات مجاز',chips(a.operations)],['کارکنان مشخص',a.personnel?'<span>'+esc(a.personnel).replace(/\n/g,'<br>')+'</span>':'تعیین نشده'],['محدودیت و توضیحات دسترسی',a.notes||'—']];
 $('bank-preview-content').innerHTML='<div class="preview-grid">'+items.map((v,i)=>'<div class="preview-item '+([6,8,9,10,11,12].includes(i)?'preview-wide':'')+'"><small>'+v[0]+'</small><strong>'+v[1]+'</strong></div>').join('')+'</div>';
 $('bank-preview-overlay').hidden=false;d.body.style.overflow='hidden';
}
function closePreview(){$('bank-preview-overlay').hidden=true;d.body.style.overflow='';}
function closeEditor(){editing=null;$('bank-form').reset();$('bank-code').disabled=false;$('save-bank').textContent='ثبت و ذخیره بانک';$('bank-editor-overlay').hidden=true;d.body.style.overflow='';msg('form-status','')}
function deleteBank(id){
 const item=records.find(x=>x.id===id);if(!item)return;
 if(!w.confirm('بانک «'+item.title+'» از فهرست فعال حذف و در سوابق شناسه‌ها نگهداری می‌شود. ادامه می‌دهید؟'))return;
 if(!api.remove('bank',id)){msg('registry-status','حذف ثبت نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کنید.');return}
 markSaved();
 if(editing===id)closeEditor();
 render();msg('registry-status','بانک «'+item.title+'» حذف شد. شناسه آن برای جلوگیری از استفاده مجدد محفوظ مانده است.');
}
function markSaved(){try{localStorage.setItem('sherkat7.bank-registry.last-saved.v1',new Date().toLocaleString('fa-IR'))}catch(e){}}

function exportBackup(){
 const payload={format:'sherkat7-bank-registry',version:3,createdAt:new Date().toISOString(),storageKey:'sherkat7.architecture.registry.v1',data:records,deletedIds:api.tombstones('bank'),nextCode:Number(localStorage.getItem(storageKey)||Math.max(100,...records.map(x=>Number(x.code)||99))+1)};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=d.createElement('a');
 a.href=url;a.download='sherkat7-bank-registry-backup-'+new Date().toISOString().slice(0,10)+'.json';d.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 msg('registry-status','نسخه پشتیبان بانک‌ها آماده شد. فایل را در محل امن نگهداری کنید.');
}
async function importBackup(file){
 try{
  const payload=JSON.parse(await file.text());
  if(!payload||payload.format!=='sherkat7-bank-registry'||![1,2,3].includes(payload.version)||!Array.isArray(payload.data)||(payload.deletedIds!==undefined&&(!Array.isArray(payload.deletedIds)||!payload.deletedIds.every(x=>typeof x==='string')))||!payload.data.every(x=>x&&x.kind==='bank'&&x.id&&x.title&&x.code&&Array.isArray(x.links))){msg('registry-status','فایل معتبر نیست؛ اطلاعات فعلی تغییری نکرد.');return}
  const codes=payload.data.map(x=>String(x.code));
  if(!codes.every(x=>x.length===3&&/^[0-9]+$/.test(x)&&Number(x)>=100&&Number(x)<=999)){msg('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی از 100 به بالا باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(new Set(codes).size!==codes.length||new Set(payload.data.map(x=>x.id)).size!==payload.data.length||(Array.isArray(payload.deletedIds)&&payload.data.some(x=>payload.deletedIds.includes(x.id)))){msg('registry-status','در فایل کد تکراری یا متعارض وجود دارد؛ اطلاعات فعلی حفظ شد.');return}
  if(!w.confirm('این عملیات فهرست فعلی را با نسخه پشتیبان جایگزین می‌کند. قبل از ادامه، از اطلاعات فعلی نسخه پشتیبان بگیرید. ادامه می‌دهید؟'))return;
  let restored=0;
  const incomingIds=new Set(payload.data.map(x=>x.id));
  records.filter(x=>!incomingIds.has(x.id)).forEach(x=>api.remove('bank',x.id));
  for(const x of payload.data){if(!api.register('bank',x))break;restored++}
  (Array.isArray(payload.deletedIds)?payload.deletedIds:[]).forEach(id=>api.remove('bank',id));
  const max=codes.reduce((n,x)=>Math.max(n,Number(x)),99);const importedNext=Number(payload.nextCode)||max+1;try{localStorage.setItem(storageKey,String(Math.max(Number(localStorage.getItem(storageKey)||100),importedNext,max+1)))}catch(e){}
  markSaved();render();msg('registry-status',restored===payload.data.length?'بازیابی کامل شد؛ '+fa(restored)+' شناسنامه جایگزین شد.':'بازیابی ناقص ماند؛ '+fa(restored)+' شناسنامه ثبت شد. فضای ذخیره‌سازی را بررسی کنید.');
 }catch(e){msg('registry-status','خواندن فایل ممکن نشد؛ فایل JSON را بررسی کنید.')}
}
function init(){
 api=w.Sherkat7Architecture;
 if(!api||typeof api.all!=='function'||typeof api.tombstones!=='function'){msg('registry-status','دفتر معماری بارگذاری نشد؛ صفحه را دوباره بارگذاری کنید.');return}
 ensureSeed();render();
 $('new-bank').addEventListener('click',()=>openEditor());
 $('nav-new-bank').addEventListener('click',e=>{e.preventDefault();openEditor()});
 $('close-editor').addEventListener('click',closeEditor);
 $('close-preview').addEventListener('click',closePreview);$('preview-close-bottom').addEventListener('click',closePreview);
 $('bank-preview-overlay').addEventListener('click',e=>{if(e.target.id==='bank-preview-overlay')closePreview()});
 $('bank-editor-overlay').addEventListener('click',e=>{if(e.target.id==='bank-editor-overlay')closeEditor()});
 d.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('bank-editor-overlay').hidden)closeEditor();else if(e.key==='Escape'&&!$('bank-preview-overlay').hidden)closePreview()});
 $('show-cards').addEventListener('click',()=>{viewMode='cards';$('show-cards').setAttribute('aria-pressed','true');$('show-list').setAttribute('aria-pressed','false');$('show-table').setAttribute('aria-pressed','false');render()});
 $('show-list').addEventListener('click',()=>{viewMode='list';$('show-cards').setAttribute('aria-pressed','false');$('show-list').setAttribute('aria-pressed','true');$('show-table').setAttribute('aria-pressed','false');render()});
 $('show-table').addEventListener('click',()=>{viewMode='table';$('show-cards').setAttribute('aria-pressed','false');$('show-list').setAttribute('aria-pressed','false');$('show-table').setAttribute('aria-pressed','true');render()});
 $('cancel-edit').addEventListener('click',closeEditor);
 $('bank-form').addEventListener('submit',e=>{
  e.preventDefault();const title=$('bank-title').value.trim(),code=$('bank-code').value.trim();
  if(!title||code.length!==3||!/^[0-9]+$/.test(code)||Number(code)<100||Number(code)>999||!$('bank-topic').value.trim()){msg('form-status','نام و موضوع بانک الزامی است و شناسه باید عدد انگلیسی سه‌رقمی از 100 به بالا باشد.');return}
  if(records.some(x=>x.code===code&&x.id!==editing)){msg('form-status','این شناسه قبلاً برای بانک دیگری ثبت شده است.');return}
  const old=editing?records.find(x=>x.id===editing):null,links=[...$('bank-relations').querySelectorAll('input:checked')].map(x=>x.value);
  const accessDepartments=[...d.querySelectorAll('input[name="access-department"]:checked')].map(x=>x.value),accessRoles=[...d.querySelectorAll('input[name="access-role"]:checked')].map(x=>x.value),accessOperations=[...d.querySelectorAll('input[name="access-operation"]:checked')].map(x=>x.value),accessGroups=$('bank-access-groups').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean),ref=reference(),validGroups=new Set(ref.groups.map(x=>x.id)),validRoles=new Set(ref.roles.map(x=>x.id));
  if(!accessDepartments.length||!accessRoles.length||!accessOperations.length){msg('form-status','برای تکمیل شناسنامه، حداقل یک اداره، یک نقش و یک عملیات مجاز را مشخص کنید.');return}
  if(!accessGroups.length&&!$('bank-access-personnel').value.trim()){msg('form-status','حداقل یک گروه کاربری مرجع یا یک کارمند مشخص را تعیین کنید.');return}
  if(accessGroups.some(id=>!validGroups.has(id))){msg('form-status','شناسه گروه نامعتبر است؛ شناسه را از فهرست مرجع گروه‌ها انتخاب و هر شناسه را در یک خط وارد کنید.');return}
  if(accessRoles.some(id=>!validRoles.has(id))){msg('form-status','یکی از نقش‌های انتخاب‌شده در کتابخانه مرجع وجود ندارد؛ صفحه را تازه‌سازی کنید.');return}
  const record={id:old?.id||'bank-'+Date.now().toString(36),kind:'bank',code,title,owner:$('bank-owner').value,ownerUnit:$('bank-owner').value,scope:$('bank-scope').value,status:$('bank-status').value,topic:$('bank-topic').value.trim(),description:$('bank-topic').value.trim(),module:$('bank-module').value.trim(),author:$('bank-author').value.trim(),access:{groups:accessGroups.join('\n'),departments:accessDepartments,roles:accessRoles,operations:accessOperations,personnel:$('bank-access-personnel').value.trim(),notes:$('bank-access-notes').value.trim()},links};
  if(!api.register('bank',record)){msg('form-status','ثبت اطلاعات انجام نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کنید.');return}
  markSaved();
  if(!old){try{localStorage.setItem(storageKey,String(Number(code)+1))}catch(e){}}
  closeEditor();render();msg('registry-status','شناسنامه «'+title+'» ثبت شد و نمای ساختار و تعاملات نیز به‌روزرسانی شد.');
 });
 $('export-banks').addEventListener('click',exportBackup);
 $('import-banks').addEventListener('click',()=>$('import-file').click());
 $('import-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value=''});
 ['bank-search','bank-owner-filter','bank-status-filter'].forEach(id=>$(id).addEventListener('input',()=>{currentPage=1;render()}));
 d.addEventListener('sherkat7:architecture:update',render);
}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
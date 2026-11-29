(()=>{'use strict';
const d=document,w=window;
const $=id=>d.getElementById(id);
const statusText=(id,msg)=>{const el=$(id);if(el)el.textContent=msg};
const nextNumberKey='sherkat7.bank-registry.next-number.v1';
const legacyCodeMap={"S7-CC-BNK-001":"100","S7-CC-BNK-002":"101","S7-CC-BNK-003":"102","S7-CC-BNK-004":"103","S7-CC-BNK-005":"104","S7-CC-BNK-006":"105","S7-01-BNK-001":"106","S7-06-BNK-001":"107","S7-CC-BNK-007":"108","S7-01-BNK-002":"109","S7-01-BNK-003":"110","S7-02-BNK-001":"111","S7-02-BNK-002":"112","S7-03-BNK-001":"113","S7-04-BNK-001":"114","S7-07-BNK-001":"115","S7-08-BNK-001":"116","S7-01-BNK-004":"117","S7-01-BNK-005":"118","S7-01-BNK-006":"119","S7-02-BNK-003":"120"};
const owners=['مرکز راهبری','مرکز راهبری و اداره مجری','اداره ۰۱','اداره ۰۲','اداره ۰۳','اداره ۰۴','اداره ۰۵','اداره ۰۶','اداره ۰۷','اداره ۰۸'];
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
];
let api=null,records=[],editing=null;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fa=n=>Number(n||0).toLocaleString('fa-IR');
const norm=s=>String(s||'').trim().toLocaleLowerCase('fa');
const getBanks=()=>api.all().filter(x=>x.kind==='bank');
function ensureSeed(){
 let existing=getBanks(),failed=false;
 existing.forEach(item=>{const migrated=legacyCodeMap[item.code];if(migrated&&item.code!==migrated&&!api.register('bank',{...item,code:migrated}))failed=true});
 existing=getBanks();
 proposed.forEach(item=>{const found=existing.find(x=>x.id===item.id);if(!found){if(!api.register('bank',item))failed=true}else if(found.code!==item.code&&!api.register('bank',{...found,code:item.code}))failed=true});
 records=getBanks();
 const max=records.reduce((n,x)=>Math.max(n,Number(x.code)||0),99);
 try{const saved=Number(localStorage.getItem(nextNumberKey)||0);if(!saved||saved<=max)localStorage.setItem(nextNumberKey,String(max+1))}catch(e){}
 if(failed)statusText('registry-status','ذخیره برخی شناسنامه‌ها انجام نشد؛ فضای ذخیره‌سازی مرورگر را بررسی کنید.');
}
function labelFor(x){return x.code?x.code+' · '+x.title:x.title}
let viewMode='cards';
function render(){
 records=getBanks();
 const query=norm($('bank-search').value),owner=$('bank-owner-filter').value,st=$('bank-status-filter').value;
 const filtered=records.filter(x=>(!query||[x.title,x.code,x.owner,x.description,x.topic].some(v=>norm(v).includes(query)))&&(!owner||x.owner===owner)&&(!st||x.status===st));
 $('count-total').textContent=fa(records.length);
 $('count-active').textContent=fa(records.filter(x=>x.status==='فعال').length);
 $('count-development').textContent=fa(records.filter(x=>x.status==='در حال توسعه').length);
 $('count-proposed').textContent=fa(records.filter(x=>['پیشنهادی','متوقف'].includes(x.status)).length);
 const list=$('bank-list'),tableWrap=$('bank-table-wrap'),tableBody=$('bank-table-body');
 list.hidden=viewMode!=='cards';if(tableWrap)tableWrap.hidden=viewMode!=='table';
 list.innerHTML=filtered.length?filtered.sort((a,b)=>String(a.code||'').localeCompare(String(b.code||''))).map(x=>{
  const relations=(x.links||[]).map(id=>api.all().find(y=>y.id===id)).filter(Boolean);
  return '<article class="bank-card"><div class="bank-card-top"><span class="bank-code">'+esc(x.code||'بدون کد')+'</span><span class="bank-type">'+esc(x.scope||'تعریف‌نشده')+'</span></div><h3>'+esc(x.title)+'</h3><p>'+esc(x.topic||x.description||'موضوع بانک هنوز تکمیل نشده است')+'</p><div class="bank-meta"><span>مالک: '+esc(x.owner||'تعریف نشده')+'</span><span>وضعیت: '+esc(x.status||'نیازمند تعیین')+'</span>'+(x.module?'<span>ماژول: '+esc(x.module)+'</span>':'')+'</div><div class="bank-relations">'+(relations.length?relations.map(r=>'<span>'+esc(r.title)+'</span>').join(''):'<span>ارتباطی ثبت نشده</span>')+'</div><div class="bank-card-actions"><button class="action-btn" type="button" data-edit="'+esc(x.id)+'">ویرایش شناسنامه</button></div></article>';
 }).join(''):'<div class="empty-state">بانکی با این مشخصات پیدا نشد.</div>';
 list.querySelectorAll('[data-edit]').forEach(btn=>btn.addEventListener('click',()=>openEditor(btn.dataset.edit)));
 if(tableBody)tableBody.innerHTML=filtered.length?filtered.sort((a,b)=>Number(a.code)-Number(b.code)).map(x=>{
  const relations=(x.links||[]).map(id=>api.all().find(y=>y.id===id)).filter(Boolean);
  return '<tr><td class="table-code">'+esc(x.code)+'</td><td class="table-title">'+esc(x.title)+'</td><td>'+esc(x.scope||'—')+'</td><td>'+esc(x.owner||'—')+'</td><td>'+esc(x.topic||x.description||'—')+'</td><td>'+esc(x.status||'—')+'</td><td class="table-links">'+(relations.map(r=>esc(r.title)).join('، ')||'—')+'</td><td><button class="action-btn" type="button" data-edit="'+esc(x.id)+'">ویرایش</button></td></tr>';
 }).join(''):'<tr><td colspan="8">بانکی با این مشخصات پیدا نشد.</td></tr>';
 if(tableBody)tableBody.querySelectorAll('[data-edit]').forEach(btn=>btn.addEventListener('click',()=>openEditor(btn.dataset.edit)));
 const ownerOptions=[...new Set(records.map(x=>x.owner).filter(Boolean))].sort();
 const select=$('bank-owner-filter'),old=select.value;
 select.innerHTML='<option value="">همه مالک‌ها</option>'+ownerOptions.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 select.value=ownerOptions.includes(old)?old:'';
 statusText('registry-status','دفتر شامل '+fa(records.length)+' شناسنامه بانک است. اطلاعات در حافظه محلی همین مرورگر ثبت می‌شود و در نقشه ساختار و تعاملات نیز قابل مشاهده است.');
}
function relationChoices(selected=[]){
 const all=api.all().filter(x=>x.kind!=='bank'||x.id!==editing);
 $('bank-relations').innerHTML=all.map(x=>'<label><input type="checkbox" value="'+esc(x.id)+'" '+(selected.includes(x.id)?'checked':'')+'> '+esc(x.title)+'</label>').join('')||'<span>جزء دیگری برای ارتباط ثبت نشده است.</span>';
}
function nextCode(){
 const max=records.reduce((n,x)=>Math.max(n,Number(x.code)||0),99);
 let next=max+1;try{next=Math.max(next,Number(localStorage.getItem(nextNumberKey)||next))}catch(e){}
 return String(next).padStart(3,'0');
}
function openEditor(id=null){
 editing=id;
 const x=id?records.find(r=>r.id===id):null;
 $('bank-editor').hidden=false;
 $('editor-title').textContent=x?'ویرایش شناسنامه بانک':'ثبت بانک جدید';
 $('bank-title').value=x?.title||'';
 $('bank-code').value=x?.code||nextCode();
 $('bank-owner').value=x?.owner||'مرکز راهبری';
 $('bank-scope').value=x?.scope||'مشترک';
 $('bank-topic').value=x?.topic||x?.description||'';
 $('bank-status').value=x?.status||'پیشنهادی';
 $('bank-module').value=x?.module||'';
 relationChoices(x?.links||[]);
 statusText('form-status','');
 $('registry-editor').scrollIntoView({behavior:'smooth',block:'start'});
}
function closeEditor(){editing=null;$('bank-form').reset();$('bank-editor').hidden=true;statusText('form-status','')}
$('new-bank').addEventListener('click',()=>openEditor());
$('show-cards')?.addEventListener('click',()=>{viewMode='cards';$('show-cards').setAttribute('aria-pressed','true');$('show-table').setAttribute('aria-pressed','false');render()});
$('show-table')?.addEventListener('click',()=>{viewMode='table';$('show-cards').setAttribute('aria-pressed','false');$('show-table').setAttribute('aria-pressed','true');render()});
$('show-cards')?.addEventListener('click',()=>{viewMode='cards';$('show-cards').setAttribute('aria-pressed','true');$('show-table').setAttribute('aria-pressed','false');render()});
$('show-table')?.addEventListener('click',()=>{viewMode='table';$('show-cards').setAttribute('aria-pressed','false');$('show-table').setAttribute('aria-pressed','true');render()});
$('cancel-edit').addEventListener('click',closeEditor);

$('bank-form').addEventListener('submit',e=>{
 e.preventDefault();
 const title=$('bank-title').value.trim(),code=$('bank-code').value.trim().toUpperCase();
 if(!title||!(new RegExp('^[0-9]{3}{statusText('form-status','نام و موضوع بانک الزامی است و شناسه باید عدد انگلیسی سه‌رقمی باشد.');return}
 if(records.some(x=>x.code===code&&x.id!==editing)){statusText('form-status','این کد قبلاً برای بانک دیگری ثبت شده است.');return}
 const old=editing?records.find(x=>x.id===editing):null;
 const links=[...$('bank-relations').querySelectorAll('input:checked')].map(x=>x.value);
 const id=old?.id||('bank-'+Date.now().toString(36));
 const record={id,code,title,owner:$('bank-owner').value,ownerUnit:$('bank-owner').value,scope:$('bank-scope').value,status:$('bank-status').value,topic:$('bank-topic').value.trim(),description:$('bank-topic').value.trim(),module:$('bank-module').value.trim(),links};
 const ok=api.register('bank',record);
 if(ok&&!old){try{localStorage.setItem(nextNumberKey,String(Number(code)+1))}catch(e){}}
 if(!ok){statusText('form-status','ثبت اطلاعات انجام نشد؛ فیلدهای اصلی را بررسی کنید.');return}
 closeEditor();render();statusText('registry-status','شناسنامه «'+title+'» ثبت شد. تغییرات در دفتر محلی ذخیره و نقشه معماری به‌روزرسانی شد.');
});
function exportBackup(){
 const payload={format:'sherkat7-bank-registry',version:1,createdAt:new Date().toISOString(),data:records};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=d.createElement('a');
 a.href=url;a.download='sherkat7-bank-registry-backup-'+new Date().toISOString().slice(0,10)+'.json';
 d.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 statusText('registry-status','نسخه پشتیبان بانک‌ها آماده شد. فایل را در محل امن نگهداری کنید.');
}
async function importBackup(file){
 try{
  const payload=JSON.parse(await file.text());
  if(!payload||payload.format!=='sherkat7-bank-registry'||payload.version!==1||!Array.isArray(payload.data)||!payload.data.every(x=>x&&x.kind==='bank'&&x.id&&x.title&&x.code&&Array.isArray(x.links))){statusText('registry-status','فایل معتبر نیست؛ اطلاعات فعلی تغییری نکرد.');return}
  const incomingCodes=payload.data.map(x=>x.code);
  if(!incomingCodes.every(x=>(new RegExp('^[0-9]{3}{statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(!incomingCodes.every(x=>/^\\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(new Set(incomingCodes).size!==incomingCodes.length||payload.data.some(x=>records.some(current=>current.code===x.code&&current.id!==x.id))){statusText('registry-status','در فایل کد تکراری یا متعارض وجود دارد؛ اطلاعات فعلی حفظ شد.');return}
  if(!w.confirm('بانک‌های داخل فایل به دفتر فعلی اضافه یا با رکورد هم‌کد خود به‌روزرسانی می‌شوند. ادامه می‌دهید؟'))return;
  let restored=0;for(const x of payload.data){if(!api.register('bank',x))break;restored++}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  render();statusText('registry-status',restored===payload.data.length?'بازیابی انجام شد؛ '+fa(restored)+' شناسنامه در دفتر محلی ثبت شد.':'بازیابی ناقص ماند؛ '+fa(restored)+' شناسنامه ثبت شد. فضای ذخیره‌سازی را بررسی کنید.');
 }catch(e){statusText('registry-status','خواندن فایل ممکن نشد؛ فایل JSON را بررسی کنید.')}
}
$('export-banks').addEventListener('click',exportBackup);
$('import-banks').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value=''});
['bank-search','bank-owner-filter','bank-status-filter'].forEach(id=>$(id).addEventListener('input',render));
function init(){
 api=w.Sherkat7Architecture;
 if(!api||typeof api.all!=='function'){statusText('registry-status','دفتر معماری بارگذاری نشد؛ صفحه را دوباره بارگذاری کنید.');return}
 ensureSeed();
 render();
 d.addEventListener('sherkat7:architecture:update',render);
}
init();
})();)).test(code)||Number(code)<100||!$('bank-topic').value.trim()){statusText('form-status','نام و موضوع بانک الزامی است و شناسه باید عدد انگلیسی سه‌رقمی باشد.');return}
 if(records.some(x=>x.code===code&&x.id!==editing)){statusText('form-status','این کد قبلاً برای بانک دیگری ثبت شده است.');return}
 const old=editing?records.find(x=>x.id===editing):null;
 const links=[...$('bank-relations').querySelectorAll('input:checked')].map(x=>x.value);
 const id=old?.id||('bank-'+Date.now().toString(36));
 const record={id,code,title,owner:$('bank-owner').value,ownerUnit:$('bank-owner').value,scope:$('bank-scope').value,status:$('bank-status').value,topic:$('bank-topic').value.trim(),description:$('bank-topic').value.trim(),module:$('bank-module').value.trim(),links};
 const ok=api.register('bank',record);
 if(ok&&!old){try{localStorage.setItem(nextNumberKey,String(Number(code)+1))}catch(e){}}
 if(!ok){statusText('form-status','ثبت اطلاعات انجام نشد؛ فیلدهای اصلی را بررسی کنید.');return}
 closeEditor();render();statusText('registry-status','شناسنامه «'+title+'» ثبت شد. تغییرات در دفتر محلی ذخیره و نقشه معماری به‌روزرسانی شد.');
});
function exportBackup(){
 const payload={format:'sherkat7-bank-registry',version:1,createdAt:new Date().toISOString(),data:records};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=d.createElement('a');
 a.href=url;a.download='sherkat7-bank-registry-backup-'+new Date().toISOString().slice(0,10)+'.json';
 d.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 statusText('registry-status','نسخه پشتیبان بانک‌ها آماده شد. فایل را در محل امن نگهداری کنید.');
}
async function importBackup(file){
 try{
  const payload=JSON.parse(await file.text());
  if(!payload||payload.format!=='sherkat7-bank-registry'||payload.version!==1||!Array.isArray(payload.data)||!payload.data.every(x=>x&&x.kind==='bank'&&x.id&&x.title&&x.code&&Array.isArray(x.links))){statusText('registry-status','فایل معتبر نیست؛ اطلاعات فعلی تغییری نکرد.');return}
  const incomingCodes=payload.data.map(x=>x.code);
  if(!incomingCodes.every(x=>/^\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(!incomingCodes.every(x=>/^\\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(new Set(incomingCodes).size!==incomingCodes.length||payload.data.some(x=>records.some(current=>current.code===x.code&&current.id!==x.id))){statusText('registry-status','در فایل کد تکراری یا متعارض وجود دارد؛ اطلاعات فعلی حفظ شد.');return}
  if(!w.confirm('بانک‌های داخل فایل به دفتر فعلی اضافه یا با رکورد هم‌کد خود به‌روزرسانی می‌شوند. ادامه می‌دهید؟'))return;
  let restored=0;for(const x of payload.data){if(!api.register('bank',x))break;restored++}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  render();statusText('registry-status',restored===payload.data.length?'بازیابی انجام شد؛ '+fa(restored)+' شناسنامه در دفتر محلی ثبت شد.':'بازیابی ناقص ماند؛ '+fa(restored)+' شناسنامه ثبت شد. فضای ذخیره‌سازی را بررسی کنید.');
 }catch(e){statusText('registry-status','خواندن فایل ممکن نشد؛ فایل JSON را بررسی کنید.')}
}
$('export-banks').addEventListener('click',exportBackup);
$('import-banks').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value=''});
['bank-search','bank-owner-filter','bank-status-filter'].forEach(id=>$(id).addEventListener('input',render));
function init(){
 api=w.Sherkat7Architecture;
 if(!api||typeof api.all!=='function'){statusText('registry-status','دفتر معماری بارگذاری نشد؛ صفحه را دوباره بارگذاری کنید.');return}
 ensureSeed();
 render();
 d.addEventListener('sherkat7:architecture:update',render);
}
init();
})();)).test(String(x))&&Number(x)>=100)){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(!incomingCodes.every(x=>/^\\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(new Set(incomingCodes).size!==incomingCodes.length||payload.data.some(x=>records.some(current=>current.code===x.code&&current.id!==x.id))){statusText('registry-status','در فایل کد تکراری یا متعارض وجود دارد؛ اطلاعات فعلی حفظ شد.');return}
  if(!w.confirm('بانک‌های داخل فایل به دفتر فعلی اضافه یا با رکورد هم‌کد خود به‌روزرسانی می‌شوند. ادامه می‌دهید؟'))return;
  let restored=0;for(const x of payload.data){if(!api.register('bank',x))break;restored++}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  render();statusText('registry-status',restored===payload.data.length?'بازیابی انجام شد؛ '+fa(restored)+' شناسنامه در دفتر محلی ثبت شد.':'بازیابی ناقص ماند؛ '+fa(restored)+' شناسنامه ثبت شد. فضای ذخیره‌سازی را بررسی کنید.');
 }catch(e){statusText('registry-status','خواندن فایل ممکن نشد؛ فایل JSON را بررسی کنید.')}
}
$('export-banks').addEventListener('click',exportBackup);
$('import-banks').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value=''});
['bank-search','bank-owner-filter','bank-status-filter'].forEach(id=>$(id).addEventListener('input',render));
function init(){
 api=w.Sherkat7Architecture;
 if(!api||typeof api.all!=='function'){statusText('registry-status','دفتر معماری بارگذاری نشد؛ صفحه را دوباره بارگذاری کنید.');return}
 ensureSeed();
 render();
 d.addEventListener('sherkat7:architecture:update',render);
}
init();
})();)).test(code)||Number(code)<100||!$('bank-topic').value.trim()){statusText('form-status','نام و موضوع بانک الزامی است و شناسه باید عدد انگلیسی سه‌رقمی باشد.');return}
 if(records.some(x=>x.code===code&&x.id!==editing)){statusText('form-status','این کد قبلاً برای بانک دیگری ثبت شده است.');return}
 const old=editing?records.find(x=>x.id===editing):null;
 const links=[...$('bank-relations').querySelectorAll('input:checked')].map(x=>x.value);
 const id=old?.id||('bank-'+Date.now().toString(36));
 const record={id,code,title,owner:$('bank-owner').value,ownerUnit:$('bank-owner').value,scope:$('bank-scope').value,status:$('bank-status').value,topic:$('bank-topic').value.trim(),description:$('bank-topic').value.trim(),module:$('bank-module').value.trim(),links};
 const ok=api.register('bank',record);
 if(ok&&!old){try{localStorage.setItem(nextNumberKey,String(Number(code)+1))}catch(e){}}
 if(!ok){statusText('form-status','ثبت اطلاعات انجام نشد؛ فیلدهای اصلی را بررسی کنید.');return}
 closeEditor();render();statusText('registry-status','شناسنامه «'+title+'» ثبت شد. تغییرات در دفتر محلی ذخیره و نقشه معماری به‌روزرسانی شد.');
});
function exportBackup(){
 const payload={format:'sherkat7-bank-registry',version:1,createdAt:new Date().toISOString(),data:records};
 const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json;charset=utf-8'});
 const url=URL.createObjectURL(blob),a=d.createElement('a');
 a.href=url;a.download='sherkat7-bank-registry-backup-'+new Date().toISOString().slice(0,10)+'.json';
 d.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
 statusText('registry-status','نسخه پشتیبان بانک‌ها آماده شد. فایل را در محل امن نگهداری کنید.');
}
async function importBackup(file){
 try{
  const payload=JSON.parse(await file.text());
  if(!payload||payload.format!=='sherkat7-bank-registry'||payload.version!==1||!Array.isArray(payload.data)||!payload.data.every(x=>x&&x.kind==='bank'&&x.id&&x.title&&x.code&&Array.isArray(x.links))){statusText('registry-status','فایل معتبر نیست؛ اطلاعات فعلی تغییری نکرد.');return}
  const incomingCodes=payload.data.map(x=>x.code);
  if(!incomingCodes.every(x=>/^\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(!incomingCodes.every(x=>/^\\d{3}$/.test(String(x)))){statusText('registry-status','شناسه همه بانک‌ها باید عدد انگلیسی سه‌رقمی باشد؛ اطلاعات فعلی حفظ شد.');return}
  if(new Set(incomingCodes).size!==incomingCodes.length||payload.data.some(x=>records.some(current=>current.code===x.code&&current.id!==x.id))){statusText('registry-status','در فایل کد تکراری یا متعارض وجود دارد؛ اطلاعات فعلی حفظ شد.');return}
  if(!w.confirm('بانک‌های داخل فایل به دفتر فعلی اضافه یا با رکورد هم‌کد خود به‌روزرسانی می‌شوند. ادامه می‌دهید؟'))return;
  let restored=0;for(const x of payload.data){if(!api.register('bank',x))break;restored++}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  try{localStorage.setItem(nextNumberKey,String(Math.max(...payload.data.map(x=>Number(x.code)||99))+1))}catch(e){}
  render();statusText('registry-status',restored===payload.data.length?'بازیابی انجام شد؛ '+fa(restored)+' شناسنامه در دفتر محلی ثبت شد.':'بازیابی ناقص ماند؛ '+fa(restored)+' شناسنامه ثبت شد. فضای ذخیره‌سازی را بررسی کنید.');
 }catch(e){statusText('registry-status','خواندن فایل ممکن نشد؛ فایل JSON را بررسی کنید.')}
}
$('export-banks').addEventListener('click',exportBackup);
$('import-banks').addEventListener('click',()=>$('import-file').click());
$('import-file').addEventListener('change',e=>{const file=e.target.files?.[0];if(file)importBackup(file);e.target.value=''});
['bank-search','bank-owner-filter','bank-status-filter'].forEach(id=>$(id).addEventListener('input',render));
function init(){
 api=w.Sherkat7Architecture;
 if(!api||typeof api.all!=='function'){statusText('registry-status','دفتر معماری بارگذاری نشد؛ صفحه را دوباره بارگذاری کنید.');return}
 ensureSeed();
 render();
 d.addEventListener('sherkat7:architecture:update',render);
}
init();
})();
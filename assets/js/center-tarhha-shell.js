(()=>{'use strict';
const d=document,b=d.body,w=window;
const page=b.dataset.sidebarPage||location.pathname.split('/').pop().replace('.html','');
const nav=[
{id:'gateway',label:'ورود به معاونت',href:'../../index.html',icon:'۰۰'},
{id:'intro-group',label:'معرفی و شناخت مرکز',href:'#intro-group',icon:'۰۱',children:[
{id:'intro',label:'طرح معرفی و شناخت مرکز',href:'index.html',icon:'۰۱'},
{id:'structure',label:'ساختار و تعاملات معاونت',href:'design-repository.html',icon:'۰۳'}
]},
{id:'issues',label:'نظام مسائل معاونت',href:'#issues',icon:'۰۲',children:[
{id:'issues-plan',label:'طرح نظام مسائل معاونت',href:'issue-system.html',icon:'۰۱'},
{id:'performance',label:'نظام اشراف عملکرد',href:'performance-plan.html',icon:'۰۲'}
]},
{id:'decision-support',label:'نظام تصمیم‌سازی و پشتیبانی تصمیم',href:'#decision-support',icon:'۰۳',children:[
{id:'decision-support-intro',label:'معرفی و چارچوب نظام',href:'decision-support-system.html',icon:'۰۱'},
{id:'decision-needs',label:'نیازسنجی تصمیم‌گیری معاون',href:'executive-decision-needs.html',icon:'۰۲'},
{id:'executive-dashboard',label:'طرح داشبورد مدیریتی معاون',href:'executive-dashboard-plan.html',icon:'۰۳'}
]},
{id:'topic-followups',label:'موضوعات پیگیری',href:'topic-followups.html',icon:'۰۴',children:[
{id:'topic-followups-list',label:'فهرست موضوعات پیگیری',href:'topic-followups.html',icon:'۰۱'}
]},
{id:'data-banks',label:'بانک‌های داده معاونت',href:'data-banks-intro.html',icon:'۰۴',children:[
{id:'data-banks-intro',label:'معرفی بانک‌های داده',href:'data-banks-intro.html',icon:'۰۱'},
{id:'data-banks-list',label:'فهرست بانک‌های داده',href:'data-banks.html',icon:'۰۲'}
]},
{id:'access-center',label:'مرکز جامع دسترسی‌ها',href:'access-center.html',icon:'۰۵',children:[
{id:'access-center-overview',label:'نمای کلی و چارچوب دسترسی‌ها',href:'access-center.html',icon:'۰۱'},
{id:'access-definition',label:'تعریف دسترسی و مدیریت کاربران',href:'access-definition.html',icon:'۰۲'},
{id:'access-catalog',label:'مرجع گروه‌ها، نقش‌ها و سامانه‌ها',href:'access-catalog.html',icon:'۰۳'}
]},
{id:'workbooks',label:'بانک کاربرگ، صورتجلسه، فرم معاونت',href:'workbooks-intro.html',icon:'۰۵',children:[
{id:'workbooks-intro',label:'معرفی و راهبری بانک',href:'workbooks-intro.html',icon:'۰۱'},
{id:'workbooks-list',label:'فهرست ابزارها',href:'workbooks.html',icon:'۰۲'}
]},
{id:'deputy',label:'معاونت',href:'#deputy',icon:'۰۶',children:[
{id:'deputy-office',label:'معرفی دفتر معاونت',href:'deputy-office.html',icon:'۰۲'},
{id:'deputy-command',label:'مرکز راهبری',href:'deputy-command.html',icon:'۰۳'},
{id:'managements',label:'مدیریت اداره‌ها',icon:'۰۴',children:[
{id:'management-01',label:'اداره اول | اداری و پشتیبانی',href:'management-01.html',icon:'۰۱'},
{id:'management-02',label:'اداره دوم | تحقیق و توسعه',href:'management-02.html',icon:'۰۲'},
{id:'management-03',label:'اداره سوم | پارکبان و معبربانان',href:'management-03.html',icon:'۰۳'},
{id:'management-04',label:'اداره چهارم | تأسیسات فنی و امور نگهداری',href:'management-04.html',icon:'۰۴'},
{id:'management-05',label:'اداره پنجم',href:'management-05.html',icon:'۰۵'},
{id:'management-06',label:'اداره ششم | فاوا و خدمات فنی',href:'management-06.html',icon:'۰۶'},
{id:'management-07',label:'اداره هفتم | جمع‌آوری و بازیافت پسماند',href:'management-07.html',icon:'۰۷'},
{id:'management-08',label:'اداره هشتم | بازرسی و تحقیقات محلی',href:'management-08.html',icon:'۰۸'},
{id:'actions-process',label:'اقدامات معاونت',icon:'۰۹',children:[
{id:'actions-main',label:'کارتابل اقدامات معاونت',href:'../actions/index.html',icon:'۰۱'},
{id:'actions-plan',label:'طرح فرایند اقدامات معاونت',href:'comprehensive-actions-bank.html',icon:'۰۲'},
{id:'actions-dept-01',label:'ارجاعات اداره اول',href:'../actions/departments/management-01/index.html',icon:'۰۱'},
{id:'actions-dept-02',label:'ارجاعات اداره دوم',href:'../actions/departments/management-02/index.html',icon:'۰۲'},
{id:'actions-dept-03',label:'ارجاعات اداره سوم',href:'../actions/departments/management-03/index.html',icon:'۰۳'},
{id:'actions-dept-04',label:'ارجاعات اداره چهارم',href:'../actions/departments/management-04/index.html',icon:'۰۴'},
{id:'actions-dept-05',label:'ارجاعات اداره پنجم',href:'../actions/departments/management-05/index.html',icon:'۰۵'},
{id:'actions-dept-06',label:'ارجاعات اداره ششم',href:'../actions/departments/management-06/index.html',icon:'۰۶'},
{id:'actions-dept-07',label:'ارجاعات اداره هفتم',href:'../actions/departments/management-07/index.html',icon:'۰۷'},
{id:'actions-dept-08',label:'ارجاعات اداره هشتم',href:'../actions/departments/management-08/index.html',icon:'۰۸'}
]}
]}
]}
];
const has=x=>x.id===page||(x.children||[]).some(has);
const render=(items,level=0)=>items.map(x=>{
 const active=x.id===page,child=!!(x.children&&x.children.length),open=child&&(has(x)||x.id==='deputy'||x.id==='managements');
 const tag=level?'sp-subitem':'sp-item';
 const target=x.href&&x.href.charAt(0)!=='#'?(b.dataset.sidebarBase||'')+x.href:x.href;
 const link=x.href?'<a class="'+tag+(active?' active':'')+'" href="'+target+'"'+(active?' aria-current="page"':'')+(child?' aria-expanded="'+open+'"':'')+'><span class="sp-icon" aria-hidden="true">'+x.icon+'</span><span class="sp-label">'+x.label+'</span></a>':'<div class="'+tag+' sp-placeholder"'+(child?' aria-expanded="'+open+'"':'')+'><span class="sp-icon" aria-hidden="true">'+x.icon+'</span><span class="sp-label">'+x.label+'</span></div>';
 return '<div class="sp-group sp-depth-'+level+(open?' has-active':'')+'"><div class="sp-item-wrap">'+link+'</div>'+(child?'<div class="sp-sub'+(open?' is-open':'')+'">'+render(x.children,level+1)+'</div>':'')+'</div>';
}).join('');
const side=d.createElement('aside');side.className='sp-sidebar menu-expanded';side.setAttribute('aria-label','منوی کناری مرکز اشراف و راهبری');
side.innerHTML='<button class="sp-toggle" type="button" aria-label="جمع و باز کردن منوی کناری" aria-expanded="true"><span></span><span></span><span></span></button><div class="sp-brand"><img class="sp-logo" src="../../assets/images/logo.webp" alt="نشان شرکت هفت"><div class="sp-brand-text"><strong>معاونت هفت</strong><small>شرکت هفت · مرکز اشراف و راهبری</small><div class="sp-brand-purpose">تبدیل دیدگاه معاون به برنامه، راهبری اجرا و سنجش نتیجه</div></div></div><nav class="sp-nav" aria-label="صفحات مرکز">'+render(nav)+'</nav><div class="sp-side-note"><b>کارکرد مرکز</b>طراحی و هم‌راستاسازی برنامه‌ها، پیگیری پیشرفت اداره‌ها و ارزیابی نتیجه اقدامات</div>';
b.prepend(side);b.classList.add('sp-main','menu-body-expanded');
side.querySelectorAll('.sp-item,.sp-subitem').forEach(a=>{
 const label=a.querySelector('.sp-label');if(label){a.title=label.textContent.trim()}
 a.addEventListener('click',e=>{
  /* کلیک هر ردیف فقط در همان سطح مدیریت شود؛ مانع بلعیده‌شدن کلیک اداره‌ها توسط والدها */
  e.stopPropagation();
  const group=a.closest('.sp-group'),sub=group&&group.querySelector(':scope > .sp-sub');
  if(sub){
   e.preventDefault();
   const open=sub.classList.toggle('is-open');
   a.setAttribute('aria-expanded',String(open));
   group.classList.toggle('has-open',open);
   return;
  }
  if(a.matches('a[href]')&&innerWidth<=850){
   side.classList.remove('is-open');
   const overlay=d.querySelector('.sp-overlay');if(overlay)overlay.classList.remove('is-open');
  }
 });
});
const toggle=side.querySelector('.sp-toggle');
toggle.addEventListener('click',()=>{
 const opening=!side.classList.contains('menu-expanded');
 side.classList.toggle('menu-expanded',opening);side.classList.toggle('menu-collapsed',!opening);
 b.classList.toggle('menu-body-expanded',opening);toggle.setAttribute('aria-expanded',String(opening));
});
const back=d.createElement('button');back.type='button';back.className='sp-back-top';back.setAttribute('aria-label','بازگشت به بالای صفحه');back.innerHTML='<span aria-hidden="true">↑</span>';b.appendChild(back);
const updateBack=()=>back.classList.toggle('is-visible',scrollY>240);
back.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));addEventListener('scroll',updateBack,{passive:true});updateBack();
if(innerWidth<=850){
 b.classList.remove('menu-body-expanded');side.classList.remove('menu-expanded');side.classList.add('menu-collapsed');
 const btn=d.createElement('button');btn.className='sp-mobile-btn';btn.type='button';btn.setAttribute('aria-label','باز کردن منوی کناری');b.appendChild(btn);
 const overlay=d.createElement('div');overlay.className='sp-overlay';b.appendChild(overlay);
 const close=()=>{side.classList.remove('is-open');overlay.classList.remove('is-open')};
 btn.addEventListener('click',()=>{side.classList.add('is-open');overlay.classList.add('is-open')});overlay.addEventListener('click',close);
 side.querySelectorAll('a:not([aria-expanded])').forEach(a=>a.addEventListener('click',close));
}
const oldNav=d.querySelector('.portal-page-nav');
if(oldNav){
 const top=d.createElement('nav');top.className='page-nav';top.setAttribute('aria-label',oldNav.getAttribute('aria-label')||'فهرست بخش‌های صفحه');
 [...oldNav.children].forEach((node,index)=>{
  if(node.classList.contains('page-nav-group')){
   const group=d.createElement('details'),summary=d.createElement('summary'),sub=d.createElement('div');
   const heading=node.querySelector(':scope > strong');summary.textContent=heading?heading.textContent.trim():'بخش‌ها';
   sub.className='page-subnav';
   const inner=node.querySelector(':scope > div');
   if(inner){
    [...inner.children].forEach(child=>{
     if(child.classList.contains('page-nav-subgroup')){
      const label=child.querySelector('b');if(label){const btag=d.createElement('b');btag.textContent=label.textContent.trim();sub.appendChild(btag)}
      child.querySelectorAll('a').forEach(a=>sub.appendChild(a.cloneNode(true)));
     }else if(child.matches('a'))sub.appendChild(child.cloneNode(true));
     else child.querySelectorAll('a').forEach(a=>sub.appendChild(a.cloneNode(true)));
    });
   }
   group.append(summary,sub);top.appendChild(group);
  }else if(node.matches('a'))top.appendChild(node.cloneNode(true));
 });
 const direct=top.querySelectorAll(':scope > a');if(direct.length){direct[0].classList.add('nav-home');direct[direct.length-1].classList.add('nav-end')}
 oldNav.replaceWith(top);
}

/* خروجی استاندارد چاپ و PDF برای همه صفحات مرکز */
const pdfButton=d.createElement('button');
pdfButton.type='button';pdfButton.className='pdf-export-btn';pdfButton.textContent='خروجی PDF';
pdfButton.setAttribute('aria-label','دریافت خروجی PDF با صفحه‌بندی A4');
pdfButton.addEventListener('click',()=>w.print());
b.appendChild(pdfButton);
w.addEventListener('beforeprint',()=>d.documentElement.classList.add('is-printing'));
w.addEventListener('afterprint',()=>d.documentElement.classList.remove('is-printing'));

/* دفتر ثبت یکپارچه اجزای معماری معاونت */
const architectureRoot=d.getElementById('relationship-map');
{
 const storageKey='sherkat7.architecture.registry.v1';
 let seed={};try{seed=JSON.parse(d.getElementById('architecture-seed').textContent)}catch(e){}
 const kinds=['departments','banks','processes','workbooks','interactions'];
 const labels={departments:'اداره‌ها',banks:'بانک‌ها',processes:'فرایندها',workbooks:'کاربرگ‌ها',interactions:'تعاملات'};
 const singular={department:'departments',bank:'banks',process:'processes',workbook:'workbooks',interaction:'interactions'};
 const typeLabel={department:'اداره',bank:'بانک',process:'فرایند',workbook:'کاربرگ',interaction:'تعامل'};
 let stored={};try{stored=JSON.parse(localStorage.getItem(storageKey)||'{}')}catch(e){}if(!stored||typeof stored!=='object'||Array.isArray(stored))stored={};
 const records={};const clone=x=>JSON.parse(JSON.stringify(x));
 const read=()=>kinds.forEach(k=>{const base=Array.isArray(seed[k])?clone(seed[k]):[];const extra=Array.isArray(stored[k])?stored[k]:[];const map=new Map(base.map(x=>[x.id,x]));extra.forEach(x=>{if(x&&x.id)map.set(x.id,{...map.get(x.id),...x})});const deleted=k==='banks'&&stored._deleted&&Array.isArray(stored._deleted.banks)?new Set(stored._deleted.banks):new Set();records[k]=[...map.values()].filter(x=>!deleted.has(x.id))});
 const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(stored));return true}catch(e){return false}};
 const all=()=>kinds.flatMap(k=>records[k].map(x=>({...x,kind:Object.keys(singular).find(z=>singular[z]===k)})));
 const find=id=>all().find(x=>x.id===id);
 const faNum=n=>Number(n||0).toLocaleString('fa-IR');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let selected='all';
 const summary=d.getElementById('map-summary'),detail=d.getElementById('map-detail');
 const render=()=>{
  if(!architectureRoot)return;
  const list=all(),visible=selected==='all'?list:list.filter(x=>x.kind===selected);
  const linked=list.filter(x=>Array.isArray(x.links)&&x.links.length).length;
  summary.innerHTML='<span>مجموع اجزا: '+faNum(list.length)+'</span>'+kinds.map(k=>'<span>'+labels[k]+': '+faNum(records[k].length)+'</span>').join('')+'<span>دارای ارتباط ثبت‌شده: '+faNum(linked)+'</span>';
  const groups=kinds.map(k=>{const rows=visible.filter(x=>x.kind===Object.keys(singular).find(z=>singular[z]===k));if(!rows.length)return '';return '<div class="map-layer"><h3>'+labels[k]+' <small>('+faNum(rows.length)+')</small></h3><div class="map-node-list">'+rows.map(x=>'<div class="map-node" data-kind="'+x.kind+'"><button type="button" data-map-record="'+esc(x.id)+'"><b>'+esc(x.title)+'</b><span>'+esc(x.description||x.owner||'')+'</span></button></div>').join('')+'</div></div>'}).join('<div class="map-link-band">پیوند مسئولیت، داده و جریان کار</div>');
  architectureRoot.innerHTML=groups||'<div class="map-node"><b>موردی در این گروه ثبت نشده است</b></div>';
  architectureRoot.querySelectorAll('[data-map-record]').forEach(btn=>btn.addEventListener('click',()=>showDetail(btn.dataset.mapRecord)));
  const card=(x,k)=>'<article class="'+({banks:'registry-card',processes:'process-card',workbooks:'workbook-card',interactions:'interaction-card'}[k])+'"><span class="registry-type">'+typeLabel[x.kind]+'</span>'+(x.code?'<small class="registry-code" dir="ltr">'+esc(x.code)+'</small>':'')+'<h3>'+esc(x.title)+'</h3><p>'+esc(x.topic||x.description||'')+'</p><div class="registry-meta"><span>مالک: '+esc(x.owner||'تعریف نشده')+'</span>'+(x.scope?'<span>دامنه: '+esc(x.scope)+'</span>':'')+(x.status?'<span>وضعیت: '+esc(x.status)+'</span>':'')+'</div></article>';
  const bg=d.getElementById('bank-registry'),pg=d.getElementById('process-registry'),wg=d.getElementById('workbook-registry'),ig=d.getElementById('interaction-registry');
  if(bg)bg.innerHTML=records.banks.map(x=>card({...x,kind:'bank'},'banks')).join('');
  if(pg)pg.innerHTML=records.processes.map(x=>card({...x,kind:'process'},'processes')).join('');
  if(wg)wg.innerHTML=records.workbooks.map(x=>card({...x,kind:'workbook'},'workbooks')).join('');
  if(ig)ig.innerHTML=records.interactions.map(x=>card({...x,kind:'interaction'},'interactions')).join('');
  const status=d.getElementById('registry-status');if(status)status.textContent='نمای یکپارچه شامل '+faNum(list.length)+' جزء ثبت‌شده است؛ داده‌های جدید با ثبت در دفتر معماری به این نما افزوده می‌شوند.';
 };
 const showDetail=id=>{if(!detail)return;const x=find(id);if(!x)return;const rel=(x.links||[]).map(find).filter(Boolean);detail.innerHTML='<b>'+esc(x.title)+'</b>'+(x.code?'<p dir="ltr">'+esc(x.code)+'</p>':'')+'<p>'+esc(x.topic||x.description||'شرحی ثبت نشده است')+'</p><div class="map-relations"><span>نوع: '+typeLabel[x.kind]+'</span><span>مالک: '+esc(x.owner||'تعریف نشده')+'</span>'+(x.scope?'<span>دامنه: '+esc(x.scope)+'</span>':'')+(x.status?'<span>وضعیت: '+esc(x.status)+'</span>':'')+rel.map(r=>'<span>'+esc(r.title)+'</span>').join('')+'</div>'};
 const api={
  register:(kind,record)=>{const bucket=singular[kind]?singular[kind]:kind;if(!kinds.includes(bucket)||!record||!record.id||!record.title)return false;stored[bucket]=Array.isArray(stored[bucket])?stored[bucket]:[];const i=stored[bucket].findIndex(x=>x.id===record.id);if(i<0)stored[bucket].push({...record});else stored[bucket][i]={...stored[bucket][i],...record};if(bucket==='banks'&&stored._deleted&&Array.isArray(stored._deleted.banks))stored._deleted.banks=stored._deleted.banks.filter(x=>x!==record.id);if(!persist())return false;read();render();d.dispatchEvent(new CustomEvent('sherkat7:architecture:update'));return true},
  remove:(kind,id)=>{const bucket=singular[kind]?singular[kind]:kind;if(!kinds.includes(bucket)||!id)return false;if(bucket==='banks'){stored._deleted=stored._deleted&&typeof stored._deleted==='object'?stored._deleted:{};stored._deleted.banks=Array.isArray(stored._deleted.banks)?stored._deleted.banks:[];if(!stored._deleted.banks.includes(id))stored._deleted.banks.push(id)}else stored[bucket]=(stored[bucket]||[]).filter(x=>x.id!==id);if(!persist())return false;read();render();d.dispatchEvent(new CustomEvent('sherkat7:architecture:update'));return true},
  tombstones:(kind)=>{const bucket=singular[kind]?singular[kind]:kind;return clone(bucket==='banks'&&stored._deleted&&Array.isArray(stored._deleted.banks)?stored._deleted.banks:[])},
  all:()=>clone(all()),
  refresh:()=>{try{stored=JSON.parse(localStorage.getItem(storageKey)||'{}')}catch(e){stored={}}if(!stored||typeof stored!=='object'||Array.isArray(stored))stored={};read();render()}
 };
 w.Sherkat7Architecture=api;
 d.addEventListener('sherkat7:architecture:update',api.refresh);
 w.addEventListener('storage',e=>{if(e.key===storageKey)api.refresh()});
 d.querySelectorAll('[data-map-filter]').forEach(btn=>btn.addEventListener('click',()=>{selected=btn.dataset.mapFilter;d.querySelectorAll('[data-map-filter]').forEach(x=>x.classList.toggle('is-active',x===btn));render()}));
 read();render();
}

/* ویرایشگر عمومی محتوا با کلیدهای پایدار؛ جلوگیری از جابه‌جایی متن پس از تغییر ساختار صفحه */
(()=>{
 const storagePrefix='sherkat7.center.page-copy.v2:';
 const pageKey=storagePrefix+location.pathname.replace(/\\/g,'/');
 const style=d.createElement('style');
 style.textContent='.sp-page-editing [data-center-editable]{outline:1px dashed #a6b5a4;outline-offset:3px;border-radius:3px;cursor:text}.sp-page-editing [data-center-editable]:focus{outline:2px solid #6f8974;background:#fffef8}.sp-page-edit-tools{position:relative;flex:0 0 auto;width:100%;z-index:2;display:flex;align-items:center;justify-content:center;gap:4px;margin:6px 0 2px;padding:3px;background:transparent;border:0;border-radius:8px;box-shadow:none}.sp-page-edit-tools button{font:inherit;font-size:10px;border:1px solid #e5e8e1;background:#fff;color:#526657;border-radius:7px;padding:5px 9px;min-height:27px;cursor:pointer}.sp-page-edit-tools .sp-edit-start{min-width:64px;padding:5px 9px;font-size:10px}.sp-page-edit-tools .sp-edit-save{background:#526d5d;color:#fff;border-color:#526d5d}.sp-page-edit-tools[hidden],.sp-page-edit-tools button[hidden]{display:none!important}@media print{.sp-page-edit-tools{display:none!important}}';
 d.head.appendChild(style);
 const tools=d.createElement('div');tools.className='sp-page-edit-tools';tools.setAttribute('aria-label','ویرایش محتوای مرکز');
 tools.innerHTML='<button type="button" class="sp-edit-start" title="ویرایش مطالب و منو" aria-label="ویرایش مطالب و منو">✎ ویرایش</button><button type="button" class="sp-edit-save" hidden>ثبت</button><button type="button" class="sp-edit-close" hidden>بستن</button>';
 side.insertBefore(tools,side.querySelector('.sp-side-note'));
 const start=tools.querySelector('.sp-edit-start'),save=tools.querySelector('.sp-edit-save'),close=tools.querySelector('.sp-edit-close');
 const selector='main h1,main h2,main h3,main h4,main h5,main p,main li,main th,main td,main label,main summary,main .portal-eyebrow,main .portal-stat b,main .portal-stat span,main .portal-footer,main .page-nav a,main .page-nav b,aside .sp-label,aside .sp-brand-text strong,aside .sp-brand-text small,aside .sp-brand-purpose';
 let nodes=[],before=[];
 const hashText=value=>{let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
 const collect=()=>{
  const counts=new Map();
  nodes=[...d.querySelectorAll(selector)].filter(el=>{
   if(el.closest('form,[hidden],.topic-card,.topic-toolbar,.topic-summary,.map-node-list,.registry-card,.process-card,.workbook-card,.interaction-card,.map-node,.sp-page-edit-tools,[contenteditable="true"]'))return false;
   if(el.querySelector('input,textarea,select,button'))return false;
   return el.textContent.trim().length>0;
  });
  nodes.forEach(el=>{
   const section=el.closest('main [id]'),link=el.closest('a[href]');
   const scope=section?section.id:'main',href=link?link.getAttribute('href'):'';
   const base=[scope,el.tagName.toLowerCase(),href,hashText(el.textContent.trim())].join('|');
   const count=counts.get(base)||0;counts.set(base,count+1);
   el.dataset.centerEditKey=base+'|'+count;el.dataset.centerEditable='true';
  });
 };
 const restore=()=>{
  let values={};try{values=JSON.parse(localStorage.getItem(pageKey)||'{}')}catch(e){}
  if(!values||typeof values!=='object'||Array.isArray(values))return;
  nodes.forEach(el=>{const key=el.dataset.centerEditKey;if(Object.prototype.hasOwnProperty.call(values,key))el.textContent=values[key]});
 };
 const mode=on=>{
  b.classList.toggle('sp-page-editing',on);
  nodes.forEach(el=>{el.contentEditable=on?'plaintext-only':'false';el.spellcheck=on});
  start.hidden=on;save.hidden=!on;close.hidden=!on;
 };
 collect();restore();
 start.addEventListener('click',()=>{before=nodes.map(el=>el.textContent);mode(true);});
 save.addEventListener('click',()=>{
  const values={};nodes.forEach(el=>values[el.dataset.centerEditKey]=el.textContent);
  try{localStorage.setItem(pageKey,JSON.stringify(values));before=nodes.map(el=>el.textContent);}
  catch(e){alert('ذخیره‌سازی در این مرورگر انجام نشد. فضای ذخیره‌سازی را بررسی کنید.');}
 });
 close.addEventListener('click',()=>{nodes.forEach((el,i)=>el.textContent=before[i]??el.textContent);mode(false);before=[];});
})();

})();

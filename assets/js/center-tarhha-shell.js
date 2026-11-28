(()=>{'use strict';
const d=document,b=d.body;
const page=b.dataset.sidebarPage||location.pathname.split('/').pop().replace('.html','');
const nav=[
{id:'gateway',label:'ورود به معاونت',href:'../../index.html',icon:'۰۰'},
{id:'intro-group',label:'معرفی و شناخت مرکز',href:'#intro-group',icon:'۰۱',children:[
{id:'intro',label:'نمای کلی مرکز',href:'index.html',icon:'۰۱'},
{id:'mission',label:'مأموریت و جایگاه',href:'index.html#mission',icon:'۰۲'},
{id:'responsibilities',label:'مسئولیت‌های مرکز',href:'index.html#responsibilities',icon:'۰۳'},
{id:'domains',label:'شش نظام مدیریتی',href:'index.html#domains',icon:'۰۴'}
]},
{id:'systems-group',label:'نظام‌های مدیریتی',href:'#systems-group',icon:'۰۲',children:[
{id:'sys-strategy',label:'راهبرد و برنامه‌ریزی',href:'index.html#sys-strategy',icon:'۰۱'},
{id:'sys-decision',label:'تصمیم‌سازی مدیریتی',href:'index.html#sys-decision',icon:'۰۲'},
{id:'sys-coordination',label:'هماهنگی و راهبری',href:'index.html#sys-coordination',icon:'۰۳'},
{id:'sys-performance',label:'نظارت و عملکرد',href:'index.html#sys-performance',icon:'۰۴'},
{id:'sys-improvement',label:'تحول و بهره‌وری',href:'index.html#sys-improvement',icon:'۰۵'},
{id:'sys-excellence',label:'توسعه و تعالی',href:'index.html#sys-excellence',icon:'۰۶'}
]},
{id:'process-group',label:'چرخه‌ها و فرایندهای کاری',href:'#process-group',icon:'۰۳',children:[
{id:'model',label:'چرخه راهبری مرکز',href:'index.html#model',icon:'۰۱'},
{id:'cadence',label:'جلسات و گزارش‌دهی',href:'index.html#cadence',icon:'۰۲'},
{id:'risk-change',label:'مدیریت ریسک و تغییر',href:'index.html#risk-change',icon:'۰۳'}
]},
{id:'reports-group',label:'گزارش‌ها و محصولات مدیریتی',href:'#reports-group',icon:'۰۴',children:[
{id:'performance',label:'داشبورد و عملکرد',href:'index.html#performance',icon:'۰۱'},
{id:'outputs',label:'خروجی‌های مرکز',href:'index.html#outputs',icon:'۰۲'},
{id:'governance',label:'اصول راهبری',href:'index.html#governance',icon:'۰۳'}
]},
{id:'issues',label:'نظام مسائل معاونت',href:'issue-system.html',icon:'۰۵'},
{id:'design',label:'طراحی‌ها و الگوهای ساختاری',href:'design-repository.html',icon:'۰۶'},
{id:'managements',label:'مدیریت اداره‌ها',href:'#managements',icon:'۰۷',children:[
{id:'management-01',label:'اداره اول | اداری و پشتیبانی',href:'management-01.html',icon:'۰۱'},
{id:'management-02',label:'اداره دوم | تحقیق و توسعه',href:'management-02.html',icon:'۰۲'},
{id:'management-03',label:'اداره سوم | پارکبان و معبربانان',href:'management-03.html',icon:'۰۳'},
{id:'management-04',label:'اداره چهارم | تأسیسات فنی و امور نگهداری',href:'management-04.html',icon:'۰۴'},
{id:'management-05',label:'اداره پنجم',href:'management-05.html',icon:'۰۵'},
{id:'management-06',label:'اداره ششم | فاوا و خدمات فنی',href:'management-06.html',icon:'۰۶'},
{id:'management-07',label:'اداره هفتم | جمع‌آوری و بازیافت پسماند',href:'management-07.html',icon:'۰۷'},
{id:'management-08',label:'اداره هشتم | بازرسی و تحقیقات محلی',href:'management-08.html',icon:'۰۸'}
]},
{id:'departments',label:'ارتباط با اداره‌ها',href:'index.html#departments',icon:'۰۸'}
];
const has=x=>x.id===page||(x.children||[]).some(has);
const render=(items,level=0)=>items.map(x=>{
 const active=x.id===page,child=!!(x.children&&x.children.length),open=child&&has(x);
 const tag=level?'sp-subitem':'sp-item';
 const link='<a class="'+tag+(active?' active':'')+'" href="'+x.href+'"'+(active?' aria-current="page"':'')+(child?' aria-expanded="'+open+'"':'')+'><span class="sp-icon" aria-hidden="true">'+x.icon+'</span><span class="sp-label">'+x.label+'</span></a>';
 return '<div class="sp-group sp-depth-'+level+(open?' has-active':'')+'"><div class="sp-item-wrap">'+link+'</div>'+(child?'<div class="sp-sub'+(open?' is-open':'')+'">'+render(x.children,level+1)+'</div>':'')+'</div>';
}).join('');
const side=d.createElement('aside');side.className='sp-sidebar menu-expanded';side.setAttribute('aria-label','منوی کناری مرکز اشراف و راهبری');
side.innerHTML='<button class="sp-toggle" type="button" aria-label="جمع و باز کردن منوی کناری" aria-expanded="true"><span></span><span></span><span></span></button><div class="sp-brand"><img class="sp-logo" src="../../assets/images/logo.webp" alt="نشان شرکت هفت"><div class="sp-brand-text"><strong>معاونت هفت</strong><small>شرکت هفت · مرکز اشراف و راهبری</small><div class="sp-brand-purpose">تبدیل دیدگاه معاون به برنامه، راهبری اجرا و سنجش نتیجه</div></div></div><nav class="sp-nav" aria-label="صفحات مرکز">'+render(nav)+'</nav><div class="sp-side-note"><b>کارکرد مرکز</b>طراحی و هم‌راستاسازی برنامه‌ها، پیگیری پیشرفت اداره‌ها و ارزیابی نتیجه اقدامات</div>';
b.prepend(side);b.classList.add('sp-main','menu-body-expanded');
side.querySelectorAll('.sp-item,.sp-subitem').forEach(a=>{
 const label=a.querySelector('.sp-label');if(label){a.title=label.textContent.trim()}
 a.addEventListener('click',e=>{
  const group=a.closest('.sp-group'),sub=group&&group.querySelector(':scope > .sp-sub');
  if(!sub)return;
  e.preventDefault();e.stopPropagation();
  const open=sub.classList.toggle('is-open');a.setAttribute('aria-expanded',String(open));group.classList.toggle('has-open',open);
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
})();
(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const path=location.pathname,match=path.match(/department-(\d+)/),queryDept=new URL(location.href).searchParams.get("dept")||"",num=match?Number(match[1]):(Number(document.body.dataset.deptShell||0)||((queryDept==="d1"||queryDept==="1")?1:0));
if(!num)return;
if(num===1){
const dept1Head=document.head;
if(dept1Head){
 let icon=dept1Head.querySelector('link[rel~="icon"]');
 if(!icon){icon=document.createElement("link");icon.rel="icon";dept1Head.append(icon)}
 icon.href=new URL("../favicon.ico",location.href).href;
 icon.type="image/x-icon";
 const fontStyle=document.createElement("style");
 fontStyle.id="dept1-formal-font";
 fontStyle.textContent='body.dept1-unified-shell,body.dept1-unified-shell :where(*){font-family:"Vazirmatn",sans-serif!important}';
 dept1Head.append(fontStyle);
}
}
const names={1:"اداره اداری و پشتیبانی",2:"اداره تحقیق و توسعه",3:"اداره پارکبان و معبربانان",4:"اداره تأسیسات فنی و امور نگهداری",5:"اداره پنجم",6:"اداره فاوا و خدمات فنی",7:"اداره جمع‌آوری و بازیافت پسماند",8:"اداره بازرسی و تحقیقات محلی"};
const title=names[num]||"اداره معاونت هفت";
const header=$(".ops-header"),main=$(".ops-main,.d1-app-layout,.dept2-layout");
if(header){
 const brand=$(".ops-brand",header);
 if(brand){brand.href="../index.html";brand.setAttribute("aria-label","بازگشت به صفحه نخست معاونت هفت");brand.innerHTML='<img class="ops-logo" src="../assets/images/iran-flag.svg" alt="پرچم ایران"><span><b>معاونت ۷</b><small>شرکت هفت</small></span>'}
 let nav=$(".ops-nav",header);
 if(!nav){nav=document.createElement("nav");nav.className="ops-nav dept-global-nav";header.querySelector(".ops-header-inner")?.append(nav)}
 nav.className="ops-nav dept-global-nav dept1-page-nav";nav.setAttribute("aria-label","بخش‌های همین صفحه");nav.innerHTML="";
 const clock=$(".ops-clock",header);if(clock)clock.remove();
 const profile=document.createElement("button");profile.type="button";profile.className="dept-profile-trigger";profile.setAttribute("aria-label","نمایش پروفایل و سطح دسترسی");profile.setAttribute("aria-expanded","false");profile.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M4.8 20c.7-3.5 3.1-5.3 7.2-5.3s6.5 1.8 7.2 5.3"></path></svg><span class="dept-profile-trigger-copy"><b>حساب کاربری</b><small>پروفایل و دسترسی</small></span>';
 header.querySelector(".ops-header-inner")?.append(profile);
 const panel=document.createElement("section");panel.className="dept-profile-panel";panel.hidden=true;panel.setAttribute("aria-label","پروفایل و دسترسی‌های اداره");
 const ACCESS_KEY="sherkat7.identityAccess.v1";
 window.addEventListener("storage",e=>{if(e.key===ACCESS_KEY)location.reload()});
 let accessData=null,activeUser=null;
 try{accessData=JSON.parse(localStorage.getItem(ACCESS_KEY)||"null")}catch(e){}
 if(accessData&&Array.isArray(accessData.users)){let uid=localStorage.getItem("sherkat7.activeUserId")||"u-admin";activeUser=accessData.users.find(u=>u.id===uid)||accessData.users[0]}
 if(!activeUser)activeUser={name:"علی کاظمی",code:"S7-0001",role:"r-lead",title:"مدیر راهبری و راهبردی",dept:"all"};
 const roleName=(id)=>accessData?.roles?.find(r=>r.id===id)?.name||({ "r-lead":"مدیر راهبری و راهبردی","r-deputy":"کاربر معاونت ۷","r-dept":"مدیر اداره"}[id]||"عضو سامانه");
 const deptName=(id)=>({all:"کل معاونت ۷","1":"اداره اول","2":"اداره دوم","3":"اداره سوم","4":"اداره چهارم","6":"اداره ششم","7":"اداره هفتم","8":"اداره هشتم"}[id]||"معاونت ۷");
 const seedUsers=[{id:"u-admin",name:"علی کاظمی",code:"S7-0001",role:"r-lead",dept:"all",status:"active"},{id:"u-deputy",name:"کاربر معاونت ۷",code:"S7-0002",role:"r-deputy",dept:"all",status:"active"},{id:"u-d1",name:"مدیر اداره اول",code:"S7-0101",role:"r-dept",dept:"1",status:"active"},{id:"u-d2",name:"مدیر اداره دوم",code:"S7-0201",role:"r-dept",dept:"2",status:"active"},{id:"u-d3",name:"مدیر اداره سوم",code:"S7-0301",role:"r-dept",dept:"3",status:"active"},{id:"u-d4",name:"مدیر اداره چهارم",code:"S7-0401",role:"r-dept",dept:"4",status:"active"},{id:"u-d6",name:"مدیر اداره ششم",code:"S7-0601",role:"r-dept",dept:"6",status:"active"},{id:"u-d7",name:"مدیر اداره هفتم",code:"S7-0701",role:"r-dept",dept:"7",status:"active"},{id:"u-d8",name:"مدیر اداره هشتم",code:"S7-0801",role:"r-dept",dept:"8",status:"active"}];
 const permissionLabels={view:"مشاهده",create:"ثبت",edit:"ویرایش",delete:"حذف",assign:"ارجاع",approve:"تأیید",export:"دریافت خروجی",manageUsers:"مدیریت کاربران",manageSchema:"مدیریت ساختار بانک",manageBackup:"پشتیبان‌گیری",viewSensitive:"مشاهده اطلاعات حساس",manageDepartments:"مدیریت اداره‌ها",manageAppearance:"مدیریت ظاهر",manageEvents:"مدیریت رویدادها",managePersonnel:"مدیریت پرسنل",managePages:"مدیریت صفحه‌ها",manageDatabases:"مدیریت بانک‌ها",manageForms:"مدیریت فرم‌ها",manageWorkflows:"مدیریت گردش کار",manageReports:"مدیریت گزارش‌ها",manageLayout:"مدیریت چیدمان",manageTransfer:"مدیریت انتقال داده"};
 const grants=Array.isArray(accessData?.grants)?accessData.grants:[];
 const userPermissions=u=>{
  const groupIds=Array.isArray(u.groupIds)?u.groupIds:[];
  const relevant=grants.filter(g=>g.active!==false&&(
   (g.subjectType==="user"&&g.subjectId===u.id)||
   (g.subjectType==="role"&&g.subjectId===u.role)||
   (g.subjectType==="group"&&groupIds.includes(g.subjectId))
  )&&(g.dept==="all"||g.dept==="department"||g.dept===String(num))&&(g.resource==="all-data"||g.resource==="page-pages-department-"+num)&&(!g.expiresAt||g.expiresAt>=new Date().toISOString().slice(0,10)));
  const rolePermissions=[...(accessData?.roles?.find(r=>r.id===u.role)?.permissions||[]),...groupIds.flatMap(id=>{const group=accessData?.groups?.find(g=>g.id===id);return accessData?.roles?.find(r=>r.id===group?.roleId)?.permissions||[]})];
  return relevant.length?[...new Set(relevant.flatMap(g=>g.permissions||[]))]:rolePermissions;
 };
 const allowed=(accessData?.users||seedUsers).filter(u=>u.status!=="inactive"&&(u.dept==="all"||u.dept===String(num)||(u.deptIds||[]).includes(String(num))||u.role==="r-lead"||u.role==="r-deputy")&&(accessData?.mode!=="restricted"||userPermissions(u).length)); 
 const allowedHtml=allowed.map(u=>'<li><b>'+String(u.name||"عضو").replace(/[&<>"]/g,"")+'</b><small>'+String(roleName(u.role)).replace(/[&<>"]/g,"")+' · '+String(u.code||"").replace(/[&<>"]/g,"")+'</small><small class="dept-profile-permissions">عملیات: '+(userPermissions(u).map(p=>permissionLabels[p]||p).join('، ')||'مطابق سیاست دوره توسعه')+'</small></li>').join("")||'<li>هنوز عضوی برای این اداره تعریف نشده است.</li>';
 panel.innerHTML='<div class="dept-profile-head"><div><small>حساب کاربری فعال · محیط توسعه</small><b class="dept-profile-name"></b></div><button type="button" class="dept-profile-close" aria-label="بستن">×</button></div><div class="dept-profile-data"><div><small>کد پرسنلی</small><b class="dept-profile-code"></b></div><div><small>سمت / نقش</small><b class="dept-profile-role"></b></div><div style="grid-column:1/-1"><small>واحد سازمانی</small><b class="dept-profile-unit"></b></div></div><div class="dept-profile-access"><b>اعضای دارای دسترسی به '+title+'</b><ul>'+allowedHtml+'</ul><p>فهرست بر اساس گروه‌ها و دامنه سازمانی ثبت‌شده در بانک کاربران این مرورگر نمایش داده می‌شود. دسترسی فعلاً در دوره توسعه آزاد است.</p></div><a class="dept-profile-admin" href="command-center/access-definition.html">مدیریت کاربران، گروه‌ها و سطح دسترسی ←</a>';
 const profileName=activeUser.name||"کاربر",profileRole=roleName(activeUser.role),profileUnit=activeUser.dept==="all"?"مرکز راهبرد و راهبری معاونت هفت":deptName(activeUser.dept),profileCode=activeUser.code||"—";
 profile.title=profileName+" · "+profileRole;
 panel.querySelector(".dept-profile-name").textContent=profileName;panel.querySelector(".dept-profile-code").textContent=profileCode;panel.querySelector(".dept-profile-role").textContent=profileRole;panel.querySelector(".dept-profile-unit").textContent=profileUnit;
 panel.querySelector(".dept-profile-close").addEventListener("click",()=>{panel.hidden=true;profile.setAttribute("aria-expanded","false")});
 profile.addEventListener("click",()=>{panel.hidden=!panel.hidden;profile.setAttribute("aria-expanded",String(!panel.hidden))});
 document.body.append(panel);document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target)&&!profile.contains(e.target)){panel.hidden=true;profile.setAttribute("aria-expanded","false")}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel.hidden=true;profile.setAttribute("aria-expanded","false")}});
}
if(!main)return;
const intro=$(".department-intro,.ops-intro,.dept2-page-head,.survey-hero,.company-service-intro",main);if(intro){if(!intro.id)intro.id="dept-page-top"}else main.id="dept-page-top";
const footer=$(".ops-footer",main);if(footer){footer.innerHTML='<span>شرکت هفت <small>·</small> معاونت ۷</span><a href="../index.html">صفحه نخست</a>';footer.classList.add("dept-minimal-footer")}

function pageUrl(file){return new URL(file,location.href).href}
function moduleUrl(id){return pageUrl("department-1.html?module="+encodeURIComponent(id))}
const sideGroups=[
 {id:"hr",label:"مدیریت منابع انسانی",icon:"۰۱",children:[
  ["بانک پرسنل و پرونده فردی","personnel-profile.html"],["نمای کل سرمایه انسانی","workforce.html"],["خدمات رفاهی کارکنان","welfare-center.html"],["مرکز نظرسنجی","participation.html?dept=1"],
  ...[["حضور و غیاب و کارکرد","attendance"],["مدیریت مرخصی‌ها","leave"],["مدیریت اضافه‌کار","overtime"],["کارانه","bonus"],["احکام کارکنان","orders"],["تشویق و تنبیه","evaluation"],["آموزش و توانمندسازی","training"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"finance",label:"امور مالی و اعتبارات",icon:"۰۲",children:[
  ["داشبورد مدیریت مالی","finance-management.html"],
  ...[["هزینه‌ها و اسناد مالی","expenses"],["بودجه و اعتبارات","budget"],["پرداخت‌ها و تسویه‌حساب","settlements"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"fleet",label:"مدیریت ناوگان و خودرو",icon:"۰۳",children:[
  ...[["داشبورد مدیریتی ناوگان","fleet-overview"],["بانک خودرو و موتورسیکلت","vehicles"],["درخواست و تخصیص خودرو","vehicle-requests"],["تحویل و تحول خودرو","vehicle-handover"],["مدارک، ایمنی و سررسیدها","vehicle-checklist"],["دفتر سرویس و تعمیرات","vehicle-maintenance"],["سوخت و مصرف","vehicle-fuel"],["کارکرد و پیمایش","vehicle-usage"],["حوادث و خسارات","vehicle-incidents"],["هزینه‌ها و نرخ‌های مرجع","vehicle-costs"],["استهلاک ناوگان","vehicle-depreciation"],["گزارش‌های مدیریتی ناوگان","vehicle-reports"],["تعمیرگاه‌ها و تأمین‌کنندگان","vehicle-people"],["تنظیمات ناوگان","vehicle-settings"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"assets",label:"اموال و تجهیزات",icon:"۰۴",children:[
  ...[["بانک اموال و دارایی‌ها","assets"],["تحویل و انتقال اموال","asset-transfer"],["تعمیرات و اموال‌گردانی","asset-repair"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"missions",label:"مأموریت‌ها و اعزام",icon:"۰۵",children:[
  ["بانک مأموریت‌ها","mission-bank.html"],["ثبت و مدیریت مأموریت","mission-create.html"],["گزارش و تسویه مأموریت","mission-reports.html"],["مدیریت داده‌های محلی","mission-sync.html"]
 ]},
 {id:"support",label:"خدمات و پشتیبانی اداری",icon:"۰۶",children:[
  ...[["درخواست‌های پشتیبانی","support"],["خرید و تدارکات","procurement"],["قراردادها و پیمانکاران","contracts"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"correspondence",label:"دبیرخانه و مکاتبات",icon:"۰۷",children:[
  ...[["بانک مکاتبات","correspondence"],["ارجاعات و پیگیری","referrals"]].map(x=>[x[0],"department-1.html?module="+x[1]])
 ]},
 {id:"reports",label:"گزارش‌ها و نظارت",icon:"۰۸",children:[
  ["گزارش‌های تلفیقی اداره","department-reports.html?dept=1"],["گزارش‌های داخلی اداره","department-1.html?module=reports"]
 ]}
];
function currentUrlMatch(raw){
 const target=new URL(raw,location.href),here=new URL(location.href);
 if(target.pathname!==here.pathname)return false;
 const tm=target.searchParams.get("module"),hm=here.searchParams.get("module");
 if(tm!==null||hm!==null)return tm===hm;
 const td=target.searchParams.get("dept"),hd=here.searchParams.get("dept");
 return td===null||td===hd;
}
function makeDepartmentOneSidebar(){
 const aside=document.createElement("aside");
 aside.className="dept2-sidebar menu-expanded dept1-sidebar";
 aside.setAttribute("aria-label","منوی عملیاتی اداره اول");
 const faNum="۰۱";
 let html='<button class="d2-menu-toggle" type="button" aria-label="جمع یا باز کردن منو" aria-expanded="true"><span></span><span></span><span></span></button>'+
 '<div class="d2-side-brand"><span class="d2-brand-mark">'+faNum+'</span><div class="d2-brand-text"><b>اداری و پشتیبانی</b><small>معاونت ۷ · اداره یکم</small></div></div>'+
 '<nav class="d2-side-nav" aria-label="بخش‌های اداره">'+
 '<div class="d2-nav-group dept1-home-group"><div class="d2-nav-row"><a class="d2-nav-link" href="'+pageUrl("department-1.html")+'"><span class="d2-nav-icon">۰۱</span><span class="d2-nav-label">داشبورد مدیریتی اداره</span></a></div></div>';
 sideGroups.forEach(g=>{
  const active=g.children.some(x=>currentUrlMatch(x[1]));
  html+='<div class="d2-nav-group '+(active?"is-active has-open":"")+'"><div class="d2-nav-row"><a class="d2-nav-link" href="#" data-branch="true" aria-expanded="'+active+'" title="'+g.label+'"><span class="d2-nav-icon">'+g.icon+'</span><span class="d2-nav-label">'+g.label+'</span></a></div><div class="d2-nav-sub '+(active?"is-open":"")+'">';
  g.children.forEach(x=>html+='<a class="d2-nav-sub-link '+(currentUrlMatch(x[1])?"active":"")+'" href="'+pageUrl(x[1])+'">'+x[0]+'</a>');
  html+='</div></div>';
 });
 html+='</nav>';
 aside.innerHTML=html;
 const toggle=$(".d2-menu-toggle",aside);
 toggle.addEventListener("click",()=>{
  const expanded=!aside.classList.contains("menu-expanded");
  aside.classList.toggle("menu-expanded",expanded);
  aside.classList.toggle("menu-collapsed",!expanded);
  document.body.classList.toggle("d2-menu-body-expanded",expanded);
  toggle.setAttribute("aria-expanded",String(expanded));
 });
 aside.querySelectorAll("[data-branch]").forEach(link=>link.addEventListener("click",e=>{
  e.preventDefault();
  const group=link.closest(".d2-nav-group"),sub=group.querySelector(":scope > .d2-nav-sub");
  const open=sub.classList.toggle("is-open");
  group.classList.toggle("has-open",open);
  link.setAttribute("aria-expanded",String(open));
 }));
 return aside;
}
function buildPageNavigation(){
 const nav=header&&$(".ops-nav",header);
 if(!nav)return;
 const here=new URL(location.href),module=here.searchParams.get("module")||"overview";
 const moduleLabels={
  overview:"نمای کلی",personnel:"منابع انسانی",finance:"مالی و اعتبارات",
  "fleet-overview":"داشبورد ناوگان",assets:"اموال و تجهیزات",missions:"مأموریت‌ها",
  support:"پشتیبانی",correspondence:"دبیرخانه و مکاتبات",reports:"گزارش‌ها",
  attendance:"حضور و غیاب",leave:"مدیریت مرخصی‌ها",overtime:"مدیریت اضافه‌کار",
  bonus:"کارانه",orders:"احکام کارکنان",evaluation:"تشویق و تنبیه",
  training:"آموزش و توانمندسازی",budget:"بودجه و اعتبارات",expenses:"هزینه‌ها و اسناد مالی",
  settlements:"پرداخت‌ها و تسویه‌حساب",vehicles:"بانک خودرو و موتورسیکلت",
  "vehicle-requests":"درخواست و تخصیص خودرو","vehicle-handover":"تحویل و تحول خودرو",
  "vehicle-checklist":"مدارک و ایمنی ناوگان","vehicle-maintenance":"سرویس و تعمیرات",
  "vehicle-fuel":"سوخت و مصرف","vehicle-usage":"کارکرد و پیمایش",
  "vehicle-incidents":"حوادث و خسارات","vehicle-costs":"هزینه‌های ناوگان",
  "vehicle-depreciation":"استهلاک ناوگان","vehicle-reports":"گزارش‌های ناوگان",
  "vehicle-people":"تعمیرگاه‌ها و تأمین‌کنندگان","vehicle-settings":"تنظیمات ناوگان",
  "asset-transfer":"تحویل و انتقال اموال","asset-repair":"تعمیرات و اموال‌گردانی",
  procurement:"خرید و تدارکات",contracts:"قراردادها و پیمانکاران",referrals:"ارجاعات و پیگیری"
 };
 const fileLabels={
  "department-1.html":"اداره اداری و پشتیبانی","personnel-profile.html":"پرونده‌های پرسنلی",
  "workforce.html":"نمای کل سرمایه انسانی","welfare-center.html":"خدمات رفاهی",
  "participation.html":"مرکز نظرسنجی","mission-bank.html":"بانک مأموریت‌ها",
  "mission-create.html":"ثبت و مدیریت مأموریت","mission-reports.html":"گزارش مأموریت",
  "mission-sync.html":"مدیریت داده‌های محلی","finance-management.html":"مدیریت مالی",
  "department-reports.html":"گزارش‌های اداره","calendar.html":"تقویم اداره"
 };
 const file=here.pathname.split("/").pop();
 const heading=main.querySelector(".dept2-page-head h1,.department-intro h1,.ops-intro h1,.dept2-main h1,main h1");
 let current=moduleLabels[module]||fileLabels[file]||(heading&&heading.textContent.trim()?heading.textContent.trim():"صفحه جاری");
 if(!moduleLabels[module]&&!fileLabels[file]&&heading&&heading.textContent.trim())current=heading.textContent.trim();
 nav.className="ops-nav dept1-page-nav";
 nav.setAttribute("aria-label","ناوبری اصلی اداره");
 const isDepartmentHome=file==="department-"+num+".html"&&(!here.searchParams.has("module")||module==="overview");
 nav.innerHTML=
  '<a href="../index.html">معاونت</a>'+
  '<a href="../dashboard.html">معاون</a>'+
  '<a href="command-center/index.html">راهبردی</a>'+
  '<a href="department-'+num+'.html"'+(isDepartmentHome?' class="active" aria-current="page"':'')+'>'+title+'</a>'+
  (isDepartmentHome?'':'<a href="#'+(intro&&intro.id?intro.id:"dept-page-top")+'" class="active" aria-current="page">'+current+'</a>');
}
function prepareUnifiedDepartmentHeader(){
 if(!header)return;
 let oldNav=$(".ops-nav",header);
 if(num>1&&oldNav){
  const localNav=oldNav;
  const pageRoot=main.querySelector(".dept2-main,.dept1-content")||main;
  const hero=pageRoot.querySelector(".lv-intro-hero,.department-intro,.ops-intro,.dept2-page-head,.survey-hero,.company-service-intro");
  localNav.classList.remove("ops-nav","dept-section-nav");
  localNav.classList.add("portal-page-nav","dept-local-page-nav");
  if(hero)hero.after(localNav);else pageRoot.prepend(localNav);
  const globalNav=document.createElement("nav");
  globalNav.className="ops-nav dept1-page-nav";
  globalNav.setAttribute("aria-label","ناوبری اصلی اداره");
  const inner=header.querySelector(".ops-header-inner");
  const profile=inner&&inner.querySelector(".dept-profile-trigger");
  if(inner)inner.insertBefore(globalNav,profile||null);
 }
}
function buildLocalPageNavigation(){
 const pageRoot=main.querySelector(".dept2-main,.dept1-content")||main;
 const hero=pageRoot.querySelector(".lv-intro-hero,.department-intro,.ops-intro,.dept2-page-head,.survey-hero,.company-service-intro");
 if(!hero)return;
 if(!hero.id)hero.id="dept-page-top";
 let nav=pageRoot.querySelector(".ot-workspace-tabs,.portal-page-nav,.survey-local-nav,.mission-tabs");
 if(nav){
  if(hero.nextElementSibling!==nav)hero.after(nav);
 }else{
  const headings=$$("h2",pageRoot).filter(h=>{
   const text=h.textContent.trim();
   return text&&!h.closest("[hidden]")&&!h.closest(".profile-result")&&!h.closest("#workArea")&&!h.closest(".ops-footer")&&!h.closest(".mission-tabs")&&!h.closest(".dept-panel-head")?.closest(".dept-panel")?.matches(".profile-result");
  });
  const sections=[];
  headings.forEach(h=>{
   const section=h.closest("section[id],article[id],.dept-panel[id],.finance-panel[id],.mission-report-panel[id]")||h.closest("section,article")||h.parentElement;
   if(!section||section===hero||section.contains(hero))return;
   if(!sections.some(x=>x.section===section))sections.push({section,label:textLabel(h)});
  });
  if(sections.length<2)return;
  nav=document.createElement("nav");
  nav.className="portal-page-nav generated-page-nav dept-local-page-nav";
  nav.setAttribute("aria-label","بخش‌های همین صفحه");
  sections.slice(0,9).forEach(({section,label},i)=>{
   if(!section.id)section.id="dept-section-"+(i+1);
   const a=document.createElement("a");
   if(i===0)a.classList.add("active");
   a.href="#"+section.id;
   a.textContent=label.slice(0,32);
   nav.append(a);
  });
  hero.after(nav);
 }
 const navItems=[...nav.querySelectorAll("a,button")];
 const navFragment=document.createDocumentFragment();
 navItems.forEach(item=>navFragment.append(item));
 nav.replaceChildren(navFragment);
 nav.classList.add("dept-local-page-nav");
 if(!nav.querySelector(".active,[aria-selected='true']")){
  const first=nav.querySelector("a,button");
  first?.classList.add("active");
 }
 nav.querySelectorAll("a[href^='#']").forEach(a=>a.addEventListener("click",()=>{
  nav.querySelectorAll("a").forEach(x=>x.classList.toggle("active",x===a));
 }));
 function textLabel(node){return node.textContent.trim().replace(/\s+/g," ").replace(/[▦▧⌁◷]/g,"").trim()}
}
function markDepartmentOneSidebar(aside){
 const here=new URL(location.href),page=here.pathname.split("/").pop(),module=here.searchParams.get("module")||"overview";
 const home=aside.querySelector(".dept1-home-group .d2-nav-link");
 if(home&&(page==="department-1.html"||page==="department-1-portal.html")&&module==="overview")home.classList.add("active");
 const active=aside.querySelector(".d2-nav-sub-link.active");
 if(active){const group=active.closest(".d2-nav-group");group?.classList.add("is-active","has-open");const sub=group?.querySelector(".d2-nav-sub");sub?.classList.add("is-open");}
}
function setupMobileSidebar(aside){
 const mobile=document.createElement("button");
 mobile.className="d2-mobile-menu";mobile.type="button";mobile.setAttribute("aria-label","باز کردن منوی کناری");mobile.textContent="☰";
 const overlay=document.createElement("div");overlay.className="d2-menu-overlay";
 document.body.append(mobile,overlay);
 const close=()=>{aside.classList.remove("is-open");overlay.classList.remove("is-open");mobile.setAttribute("aria-expanded","false")};
 mobile.addEventListener("click",()=>{aside.classList.add("is-open");overlay.classList.add("is-open");mobile.setAttribute("aria-expanded","true")});
 overlay.addEventListener("click",close);
 aside.querySelectorAll("a:not([data-branch])").forEach(a=>a.addEventListener("click",close));
}
if(num===1){
 const footer=main.querySelector(".ops-footer");
 const intro=$(".department-intro,.ops-intro,.dept2-page-head,.survey-hero,.company-service-intro",main);
 if(intro){if(!intro.id)intro.id="dept-page-top"}else if(!main.id)main.id="dept-page-top";
 if(footer){footer.innerHTML='<span>شرکت هفت <small>·</small> معاونت ۷</span><a href="../dashboard.html">بازگشت به معاونت</a>';footer.classList.add("dept-minimal-footer")}
 const aside=makeDepartmentOneSidebar();
 if(main.classList.contains("d1-app-layout")){
  main.classList.add("dept2-layout","dept1-unified-layout");
  const content=$(".dept2-main",main);
  if(content){content.classList.add("dept1-content");if(footer&&footer.parentNode===main)content.append(footer);}
 }else{
  const parent=main.parentNode,wrap=document.createElement("div");
  wrap.className="dept2-layout dept1-unified-layout";
  parent.insertBefore(wrap,main);wrap.append(main);main.classList.add("dept2-main","dept1-content");
 }
 document.body.append(aside);
 markDepartmentOneSidebar(aside);
 buildLocalPageNavigation();
 document.body.classList.add("d2-menu-body-expanded");
 if(window.matchMedia("(max-width:850px)").matches){
  aside.classList.remove("menu-expanded");aside.classList.add("menu-collapsed");
  document.body.classList.remove("d2-menu-body-expanded");
  setupMobileSidebar(aside);
 }
}
prepareUnifiedDepartmentHeader();
buildPageNavigation();
document.body.classList.add("dept-unified-shell","dept-no-top-overflow");
if(num===1)document.body.classList.add("dept1-unified-shell");
})();
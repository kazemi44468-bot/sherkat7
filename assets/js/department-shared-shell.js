(()=>{"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const path=location.pathname,match=path.match(/department-(\d+)/),queryDept=new URL(location.href).searchParams.get("dept")||"",num=match?Number(match[1]):(Number(document.body.dataset.deptShell||0)||((queryDept==="d1"||queryDept==="1")?1:0));
if(!num)return;
const names={1:"اداره اداری و پشتیبانی",2:"اداره تحقیق و توسعه",3:"اداره پارکبان و معبربانان",4:"اداره تأسیسات فنی و امور نگهداری",5:"اداره پنجم",6:"اداره فاوا و خدمات فنی",7:"اداره جمع‌آوری و بازیافت پسماند",8:"اداره بازرسی و تحقیقات محلی"};
const title=names[num]||"اداره معاونت هفت";
const header=$(".ops-header"),main=$(".ops-main,.d1-app-layout,.dept2-layout");
if(header){
 const brand=$(".ops-brand",header);
 if(brand){brand.href="../index.html";brand.setAttribute("aria-label","بازگشت به صفحه نخست معاونت هفت");brand.innerHTML='<img class="ops-logo" src="../assets/images/iran-flag.svg" alt="پرچم ایران"><span><b>معاونت ۷</b><small>شرکت هفت</small></span>'}
 let nav=$(".ops-nav",header);
 if(!nav){nav=document.createElement("nav");nav.className="ops-nav dept-global-nav";header.querySelector(".ops-header-inner")?.append(nav)}
 nav.className="ops-nav dept-global-nav";nav.setAttribute("aria-label","ناوبری اصلی");nav.innerHTML='<a href="../index.html">صفحه نخست</a><a href="#dept-page-top">نمای اداره</a>';
 const clock=$(".ops-clock",header);if(clock)clock.remove();
 const profile=document.createElement("button");profile.type="button";profile.className="dept-profile-trigger";profile.setAttribute("aria-label","نمایش پروفایل و سطح دسترسی");profile.setAttribute("aria-expanded","false");profile.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"></circle><path d="M4.8 20c.7-3.5 3.1-5.3 7.2-5.3s6.5 1.8 7.2 5.3"></path></svg>';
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
 panel.innerHTML='<div class="dept-profile-head"><div><small>حساب کاربری فعال · محیط توسعه</small><b class="dept-profile-name"></b></div><button type="button" class="dept-profile-close" aria-label="بستن">×</button></div><div class="dept-profile-data"><div><small>کد پرسنلی</small><b class="dept-profile-code"></b></div><div><small>سمت / نقش</small><b class="dept-profile-role"></b></div><div style="grid-column:1/-1"><small>واحد سازمانی</small><b class="dept-profile-unit"></b></div></div><div class="dept-profile-access"><b>اعضای دارای دسترسی به '+title+'</b><ul>'+allowedHtml+'</ul><p>فهرست بر اساس گروه‌ها و دامنه سازمانی ثبت‌شده در بانک کاربران این مرورگر نمایش داده می‌شود. دسترسی فعلاً در دوره توسعه آزاد است.</p></div><a class="dept-profile-admin" href="../pages/command-center/access-definition.html">مدیریت کاربران، گروه‌ها و سطح دسترسی ←</a>';
 const profileName=activeUser.name||"کاربر",profileRole=roleName(activeUser.role),profileUnit=activeUser.dept==="all"?"مرکز راهبرد و راهبری معاونت هفت":deptName(activeUser.dept),profileCode=activeUser.code||"—";
 panel.querySelector(".dept-profile-name").textContent=profileName;panel.querySelector(".dept-profile-code").textContent=profileCode;panel.querySelector(".dept-profile-role").textContent=profileRole;panel.querySelector(".dept-profile-unit").textContent=profileUnit;
 panel.querySelector(".dept-profile-close").addEventListener("click",()=>{panel.hidden=true;profile.setAttribute("aria-expanded","false")});
 profile.addEventListener("click",()=>{panel.hidden=!panel.hidden;profile.setAttribute("aria-expanded",String(!panel.hidden))});
 document.body.append(panel);document.addEventListener("click",e=>{if(!panel.hidden&&!panel.contains(e.target)&&!profile.contains(e.target)){panel.hidden=true;profile.setAttribute("aria-expanded","false")}});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel.hidden=true;profile.setAttribute("aria-expanded","false")}});
}
if(!main)return;
const intro=$(".department-intro,.ops-intro",main);if(intro)intro.id="dept-page-top";else main.id="dept-page-top";
const footer=$(".ops-footer",main);if(footer){footer.innerHTML='<span>شرکت هفت <small>·</small> معاونت ۷</span><a href="../index.html">صفحه نخست</a>';footer.classList.add("dept-minimal-footer")}
function makeSidebar(groups){
 const aside=document.createElement("aside");aside.className="dept-shared-sidebar";aside.setAttribute("aria-label","منوی کاربردی اداره");
 aside.innerHTML='<div class="dept-side-head"><span class="dept-side-mark">'+String(num).padStart(2,"0").replace(/[0-9]/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d])+'</span><div><b>'+title+'</b><small>منوی عملیاتی اداره</small></div><button type="button" class="dept-side-toggle" aria-label="جمع یا بازکردن منو" aria-expanded="true">‹</button></div><a class="dept-side-home" href="#dept-page-top">نمای کلی اداره</a><nav class="dept-side-nav"></nav>';
 const nav=$(".dept-side-nav",aside);
 groups.forEach((g,i)=>{const box=document.createElement("details");box.className="dept-side-group";box.open=i===0;const summary=document.createElement("summary");summary.innerHTML='<span>'+g.label+'</span><i>⌄</i>';box.append(summary);const sub=document.createElement("div");sub.className="dept-side-sub";g.items.forEach(item=>{const a=document.createElement("a");a.href=item.href;a.textContent=item.label;sub.append(a)});box.append(sub);nav.append(box)});
 const toggle=$(".dept-side-toggle",aside);toggle.addEventListener("click",()=>{const compact=aside.classList.toggle("is-compact");toggle.setAttribute("aria-expanded",String(!compact))});
 return aside;
}
function wrap(main,aside){const wrap=document.createElement("div");wrap.className="dept-shared-layout";main.parentNode.insertBefore(wrap,main);wrap.append(aside,main)}
if(num===1){
 const groups=[
 {label:"نمای کلی و راهبری",items:[{label:"داشبورد اداره",href:"department-1.html?module=overview"}]},
 {label:"مدیریت منابع انسانی",items:[{label:"بانک پرسنل و پرونده فردی",href:"personnel-profile.html"},{label:"نمای کل سرمایه انسانی",href:"workforce.html"},{label:"خدمات رفاهی کارکنان",href:"welfare-center.html"},{label:"مشارکت سازمانی",href:"participation.html?dept=1"},...([["حضور و غیاب","attendance"],["مرخصی‌ها","leave"],["اضافه‌کار","overtime"],["کارانه و پاداش","bonus"],["احکام","orders"],["ارزیابی عملکرد","evaluation"],["آموزش کارکنان","training"]].map(x=>({label:x[0],href:"department-1.html?module="+x[1]})))]},
 {label:"امور مالی و اعتبارات",items:[{label:"مرکز مدیریت مالی",href:"finance-management.html"},...([["هزینه‌ها و اسناد","expenses"],["بودجه و اعتبارات","budget"],["پرداخت و تسویه","settlements"]].map(x=>({label:x[0],href:"department-1.html?module="+x[1]})))]},
 {label:"مدیریت ناوگان",items:[["نمای ناوگان","fleet-overview"],["بانک خودروها","vehicles"],["درخواست و تخصیص","vehicle-requests"],["تحویل و تحول","vehicle-handover"],["سرویس و تعمیرات","vehicle-maintenance"],["سوخت و مصرف","vehicle-fuel"],["گزارش‌های ناوگان","vehicle-reports"]].map(x=>({label:x[0],href:"department-1.html?module="+x[1]}))},
 {label:"اموال و تجهیزات",items:[["بانک اموال","assets"],["انتقال اموال","asset-transfer"],["تعمیر و نگهداری","asset-repair"]].map(x=>({label:x[0],href:"department-1.html?module="+x[1]}))},
 {label:"مأموریت‌ها و اعزام",items:[{label:"بانک مأموریت‌ها",href:"mission-bank.html"},{label:"ثبت و تأیید مأموریت",href:"mission-create.html"},{label:"گزارش مأموریت‌ها",href:"mission-reports.html"},{label:"مدیریت داده‌های محلی",href:"mission-sync.html"}]},
 {label:"پشتیبانی و دبیرخانه",items:[["خدمات پشتیبانی","support"],["تدارکات","procurement"],["قراردادها","contracts"],["دبیرخانه","correspondence"],["ارجاعات","referrals"]].map(x=>({label:x[0],href:"department-1.html?module="+x[1]}))},
 {label:"گزارش‌ها و نظارت",items:[{label:"گزارش‌های اداره",href:"department-1.html?module=reports"}]}
 ];const aside=makeSidebar(groups);wrap(main,aside);markCurrent(aside);
}else if(num===2){
 // اداره دوم منوی چندسطحی مستقل خود را در فضای کاری فعلی تولید می‌کند.
}else{
 const sections=$$("section[id]",main).filter(s=>s.id!=="");const groups=[];
 sections.forEach((section,i)=>{const heading=$("h2",section)||$("h3",section);if(!heading)return;const items=[{label:"نمایش بخش",href:"#"+section.id}];$$("h3,h4",section).forEach((h,j)=>{if(h===heading)return;if(!h.id)h.id="dept-"+num+"-"+section.id+"-"+j;items.push({label:h.textContent.trim(),href:"#"+h.id})});groups.push({label:heading.textContent.trim(),items})});
 if(!groups.length)groups.push({label:"نمای کلی",items:[{label:"نمایش صفحه",href:"#dept-page-top"}]});
 const aside=makeSidebar(groups);wrap(main,aside);markCurrent(aside);
 // منوی موبایل به صورت کشویی
 const mobile=document.createElement("button");mobile.type="button";mobile.className="dept-mobile-menu";mobile.textContent="منوی اداره";mobile.setAttribute("aria-expanded","false");document.body.append(mobile);const overlay=document.createElement("div");overlay.className="dept-sidebar-overlay";document.body.append(overlay);const close=()=>{aside.classList.remove("is-mobile-open");overlay.classList.remove("is-visible");mobile.setAttribute("aria-expanded","false")};mobile.addEventListener("click",()=>{aside.classList.toggle("is-mobile-open");overlay.classList.toggle("is-visible");mobile.setAttribute("aria-expanded",String(aside.classList.contains("is-mobile-open")))});overlay.addEventListener("click",close);navCloseOnLinks(aside,close);
}
function markCurrent(aside){const page=location.pathname.split("/").pop(),pageModule={"department-reports.html":"reports"}[page],module=new URL(location.href).searchParams.get("module")||pageModule||"overview",current=location.pathname;let active=false;$("a",aside).forEach(a=>{const u=new URL(a.href,location.href);if(u.pathname===current||u.searchParams.get("module")===module||(location.hash&&u.hash===location.hash)){a.classList.add("is-current");const group=a.closest(".dept-side-group");if(group){group.open=true;active=true}}});const home=$(".dept-side-home",aside);if(home&&(!active&&module==="overview"))home.classList.add("is-current")}
function navCloseOnLinks(aside,fn){$("a",aside).forEach(a=>a.addEventListener("click",fn))}
document.body.classList.add("dept-unified-shell","dept-no-top-overflow");
})();
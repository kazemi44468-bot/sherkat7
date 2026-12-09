import { MissionStore, MissionVault } from "./mission-store.js?v=local-first-20261115-01";
import { ensureMissionSamples, removeMissionSamples } from "./mission-samples.js?v=mission-travel-samples-20261209-01";
const $=id=>document.getElementById(id);
const fa=n=>Number(n||0).toLocaleString("fa-IR");
const names={"1":"اداره ۱ · اداری و پشتیبانی","2":"اداره ۲ · تحقیق و توسعه","3":"اداره ۳ · پارکبان و معبربانان","4":"اداره ۴ · تأسیسات فنی و نگهداری","6":"اداره ۶ · فاوا و خدمات فنی","7":"اداره ۷ · جمع‌آوری و بازیافت پسماند","8":"اداره ۸ · بازرسی و تحقیقات محلی","HQ":"ستاد معاونت ۷"};
const labels={draft:"پیش‌نویس",registered:"برنامه‌ریزی قبل از اجرا",referred:"ارجاع‌شده / در انتظار شروع","in-progress":"در حال اجرا",blocked:"دارای مانع",review:"در انتظار بررسی",revision:"نیازمند اصلاح",completed:"اتمام و پایان کار",closed:"مختومه",cancelled:"لغوشده"};
let missions=[];
const trackOf=(m,k)=>m.processTracks?.[k]||{};
const pct=(m,k)=>Math.max(0,Math.min(100,Number(trackOf(m,k).progress||0)));
const average=(items,k)=>items.length?Math.round(items.reduce((s,m)=>s+pct(m,k),0)/items.length):0;
function late(m){const d=new Date(),today=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");return m.plannedEnd&&m.plannedEnd<today&&!["completed","closed","cancelled"].includes(m.status);}
function renderAnalytics(){
 const total=missions.length,done=missions.filter(m=>["completed","closed"].includes(m.status)).length,active=missions.filter(m=>["referred","in-progress","review","revision"].includes(m.status)).length,blocked=missions.filter(m=>m.status==="blocked").length,planned=missions.filter(m=>["draft","registered","cancelled"].includes(m.status)||!m.status).length;
 const slices=[{label:"تکمیل‌شده",count:done,color:"#9fc8aa"},{label:"در حال اجرا",count:active,color:"#b6d2c2"},{label:"دارای مانع",count:blocked,color:"#dfc99e"},{label:"برنامه‌ریزی / سایر",count:planned,color:"#dfe6df"}];
 let offset=0;const segments=slices.filter(x=>x.count>0).map(x=>{const start=offset;offset+=x.count/Math.max(1,total)*100;return x.color+" "+start+"% "+offset+"%"}).join(",");
 const donut=$("missionStatusDonut");if(donut)donut.style.background=total?"conic-gradient("+segments+")":"#edf1ed";
 if($("missionStatusTotal"))$("missionStatusTotal").textContent=fa(total);
 if($("missionStatusLegend"))$("missionStatusLegend").innerHTML=slices.map(x=>'<span><i style="background:'+x.color+'"></i>'+esc(x.label)+' · '+fa(x.count)+'</span>').join("");
 const monthNode=$("missionMonthlyChart");if(monthNode){
  const now=new Date(),months=[];
  for(let n=5;n>=0;n--){const d=new Date(now.getFullYear(),now.getMonth()-n,1);months.push({year:d.getFullYear(),month:d.getMonth(),label:new Intl.DateTimeFormat("fa-IR-u-ca-persian",{month:"short"}).format(d),count:0});}
  missions.forEach(m=>{const raw=m.createdAt||m.requestDate||m.plannedStart;if(!raw)return;const d=new Date(String(raw).slice(0,10)+"T12:00:00");if(Number.isNaN(d.getTime()))return;const bucket=months.find(x=>x.year===d.getFullYear()&&x.month===d.getMonth());if(bucket)bucket.count++;});
  const max=Math.max(1,...months.map(x=>x.count));
  monthNode.innerHTML=months.map(x=>'<div class="mission-month-col" title="'+esc(x.label)+' · '+fa(x.count)+' مأموریت"><b>'+fa(x.count)+'</b><i style="height:'+Math.max(3,Math.round(x.count/max*82))+'%"></i><small>'+esc(x.label)+'</small></div>').join("");
 }
 const geoNode=$("missionGeoChart");if(geoNode){
  const groups=new Map();
  missions.forEach(m=>{const place=String(m.destinationProvince||m.destinationCity||m.destination||"مقصد نامشخص").trim()||"مقصد نامشخص";groups.set(place,(groups.get(place)||0)+1)});
  const ranked=[...groups.entries()].sort((a,b)=>b[1]-a[1]).slice(0,6),max=Math.max(1,...ranked.map(x=>x[1]));
  geoNode.innerHTML=ranked.length?ranked.map(([name,count])=>'<div class="mission-geo-row"><span>'+esc(name)+'</span><div><i style="width:'+Math.round(count/max*100)+'%"></i></div><b>'+fa(count)+'</b></div>').join(""):'<p class="profile-hint">اطلاعات مقصد جغرافیایی ثبت نشده است.</p>';
 }
 const sampleCount=missions.filter(m=>m.isSampleData===true).length;
 if($("missionSampleCount"))$("missionSampleCount").textContent=fa(sampleCount);
}
function render(){
 const q=$("bankSearch").value.trim().toLocaleLowerCase("fa"),dept=$("bankDept").value,status=$("bankStatus").value,priority=$("bankPriority").value;
 const list=missions.filter(m=>(!q||[m.missionCode,m.missionTitle,m.missionSubject,m.directOwner,m.assignedExpert,m.processTracks?.management?.owner,m.processTracks?.office?.owner,m.processTracks?.department?.owner,names[m.executorDepartment]].join(" ").toLocaleLowerCase("fa").includes(q))&&(!dept||String(m.executorDepartment)===dept)&&(!status||m.status===status)&&(!priority||m.priority===priority));
 const done=missions.filter(m=>["completed","closed"].includes(m.status)).length,active=missions.filter(m=>["referred","in-progress","blocked","review","revision"].includes(m.status)).length,lateCount=missions.filter(late).length,avg=missions.length?Math.round(missions.reduce((a,m)=>a+Number(m.progress||0),0)/missions.length):0;
 $("bankTotal").textContent=fa(missions.length);const stamp=$("missionCountStamp");if(stamp)stamp.textContent=fa(missions.length);$("bankActive").textContent=fa(active);$("bankLate").textContent=fa(lateCount);$("bankDone").textContent=fa(done);$("bankProgress").textContent=fa(avg)+"٪";
 $("missionRows").innerHTML=list.map(m=>{const status=labels[m.status]?"mission-status--"+m.status:"mission-status--unknown",progress=Math.max(0,Math.min(100,Number(m.progress||0)));return '<tr><td><b>'+esc(m.missionCode||m.id)+'</b>'+(m.isSampleData?' <small class="sample-badge">داده آزمایشی</small>':'')+'<br>'+esc(m.missionTitle||"بدون عنوان")+'<br><small>'+esc(m.priority||"عادی")+'</small></td><td>'+esc(names[m.executorDepartment]||m.executorDepartmentName||"—")+'</td><td>'+esc(m.directOwner||m.assignedExpert||"—")+'</td><td>'+esc(m.plannedEnd?new Intl.DateTimeFormat("fa-IR-u-ca-persian",{dateStyle:"medium"}).format(new Date(m.plannedEnd+"T12:00:00")):"—")+(late(m)?'<br><span class="danger">دارای تأخیر</span>':"")+'</td><td><div class="bank-days"><b>درخواستی: '+(m.missionDaysRequested==null?"—":fa(m.missionDaysRequested))+'</b><small>مصوب: '+(m.missionDaysApproved==null?"—":fa(m.missionDaysApproved))+'</small><small>انجام‌شده: '+(m.missionDaysCompleted==null?"—":fa(m.missionDaysCompleted))+'</small></div></td><td><div class="progress-track"><i style="width:'+progress+'%"></i></div><small>'+fa(progress)+'٪</small></td><td><span class="mission-status '+status+'">'+esc(labels[m.status]||"بدون وضعیت ثبت‌شده")+'</span></td><td class="bank-row-actions"><a class="bank-edit" href="mission-create.html?id='+encodeURIComponent(m.id)+'">ویرایش</a><button type="button" class="bank-delete" data-delete-id="'+esc(m.id)+'">حذف</button></td></tr>';}).join("");
 $("missionRows").querySelectorAll("[data-delete-id]").forEach(btn=>btn.addEventListener("click",async()=>{const item=missions.find(m=>String(m.id)===btn.dataset.deleteId);if(!item||!confirm("مأموریت «"+(item.missionTitle||item.missionCode||item.id)+"» از بانک حذف شود؟ این عملیات فقط پس از تأیید شما انجام می‌شود و سابقه حذف در مخزن ثبت خواهد شد."))return;try{await MissionStore.remove(item.id);await refresh()}catch(error){alert("حذف انجام نشد: "+error.message)}}));
 $("bankEmpty").hidden=list.length!==0;renderAnalytics();
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
async function refresh(){missions=await MissionStore.list();const config=await MissionStore.config();for(const d of config?.departments||[])names[String(d.id)]=d.name;const core=config?.coreFields||{};const title=$("bankTitleHead"),deptHead=$("bankDeptHead"),owner=$("bankOwnerHead"),deadline=$("bankDeadlineHead");if(title)title.textContent=(core.missionTitle?.label||"عنوان مأموریت")+" / کد";if(deptHead)deptHead.textContent=core.executorDepartment?.label||"اداره مجری";if(owner)owner.textContent=core.directOwner?.label||"مسئول مستقیم";if(deadline)deadline.textContent=core.plannedEnd?.label||"مهلت پایان";const select=$("bankDept");for(const m of missions){const id=String(m.executorDepartment||"");if(!id)continue;if(m.executorDepartmentName)names[id]=m.executorDepartmentName;if(![...select.options].some(o=>o.value===id)){const option=document.createElement("option");option.value=id;option.textContent=names[id]||("اداره "+id);select.append(option);}}render();}
async function initBank(){try{await MissionStore.unlock();await MissionVault.healthCheck();await ensureMissionSamples();$("bankContent").hidden=false;$("bankState").textContent="اتصال خودکار برقرار شد؛ پایگاه داده بدون رمز باز است.";await refresh();}catch(e){$("bankState").textContent=e.message;$("bankContent").hidden=true;}}initBank();
$("bankRefresh").addEventListener("click",async()=>{try{await refresh();}catch(e){$("bankState").textContent=e.message;}});
$("missionSamplesRefresh")?.addEventListener("click",async()=>{const btn=$("missionSamplesRefresh");btn.disabled=true;try{await ensureMissionSamples(true);await refresh();$("bankState").textContent="داده‌های آزمایشی بازسازی و نمودارها به‌روزرسانی شدند.";}catch(e){$("bankState").textContent="بازسازی داده‌های آزمایشی ناموفق بود: "+e.message;}finally{btn.disabled=false;}});
$("missionSamplesRemove")?.addEventListener("click",async()=>{if(!confirm("همه مأموریت‌های دارای برچسب داده آزمایشی حذف شوند؟ پرونده‌های واقعی دست‌نخورده می‌مانند."))return;const btn=$("missionSamplesRemove");btn.disabled=true;try{const count=await removeMissionSamples();await refresh();$("bankState").textContent=fa(count)+" پرونده آزمایشی حذف شد؛ داده‌های واقعی باقی ماندند.";}catch(e){$("bankState").textContent="حذف داده‌های آزمایشی ناموفق بود: "+e.message;}finally{btn.disabled=false;}});
["bankSearch","bankDept","bankStatus","bankPriority"].forEach(id=>$(id).addEventListener(id==="bankSearch"?"input":"change",render));

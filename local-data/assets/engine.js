const DB_NAME="sherkat7-local-vault";
const DB_VERSION=1;
let databasePromise=null;
let unlocked=false;
const uuid=()=>globalThis.crypto?.randomUUID?.()||("vlt-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2));
function openDatabase(){
 if(databasePromise)return databasePromise;
 databasePromise=new Promise((resolve,reject)=>{
  if(!("indexedDB" in globalThis)){reject(new Error("مرورگر از پایگاه داده محلی IndexedDB پشتیبانی نمی‌کند."));return;}
  const request=indexedDB.open(DB_NAME,DB_VERSION);
  request.onupgradeneeded=()=>{
   const db=request.result;
   if(!db.objectStoreNames.contains("changes"))db.createObjectStore("changes",{keyPath:"changeId"});
   if(!db.objectStoreNames.contains("attachments"))db.createObjectStore("attachments",{keyPath:"attachmentId"});
  };
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>{databasePromise=null;reject(request.error||new Error("بازکردن پایگاه داده محلی ناموفق بود."));};
  request.onblocked=()=>reject(new Error("پایگاه داده در پنجره دیگری در حال به‌روزرسانی است؛ سایر زبانه‌های سامانه را ببندید."));
 });
 return databasePromise;
}
function transactionDone(tx){return new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("تراکنش پایگاه داده لغو شد."));});}
function requestValue(request){return new Promise((resolve,reject)=>{request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
async function allFrom(storeName){const db=await openDatabase(),tx=db.transaction(storeName,"readonly");const result=await requestValue(tx.objectStore(storeName).getAll());await transactionDone(tx);return result||[];}
async function writeRows(storeName,rows){if(!rows.length)return;const db=await openDatabase(),tx=db.transaction(storeName,"readwrite"),store=tx.objectStore(storeName);for(const row of rows)store.put(row);await transactionDone(tx);}
async function deleteRow(storeName,key){const db=await openDatabase(),tx=db.transaction(storeName,"readwrite");tx.objectStore(storeName).delete(key);await transactionDone(tx);}
function requireReady(){if(!unlocked)throw new Error("پایگاه داده هنوز آماده نشده است؛ صفحه را تازه‌سازی کنید.");}
function bytesToBase64(bytes){let binary="";const chunk=0x8000;for(let i=0;i<bytes.length;i+=chunk)binary+=String.fromCharCode(...bytes.subarray(i,i+chunk));return btoa(binary);}
function base64ToBytes(value){const binary=atob(value);const bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return bytes;}
export const Vault=Object.freeze({
 async unlock(){await openDatabase();unlocked=true;return true;},
 lock(){unlocked=false;},
 ensure(){requireReady();},
 async status(){const db=await openDatabase();const changes=await allFrom("changes");return {exists:true,unlocked,records:changes.length,storage:"IndexedDB",database:db.name};},
 async snapshot(){
  requireReady();
  const changes=await allFrom("changes"),latest=new Map();
  changes.sort((a,b)=>String(a.at||"").localeCompare(String(b.at||"")));
  for(const change of changes){const body=change.body;if(!body?.entity||!body?.recordId)continue;latest.set(body.entity+"::"+body.recordId,change);}
  const records=[];
  for(const change of latest.values()){const body=change.body;if(body.op==="delete")continue;records.push({entity:body.entity,recordId:body.recordId,data:body.data||{},changeId:change.changeId,updatedAt:body.data?.updatedAt||change.at||change.updatedAt||""});}
  return {records,conflicts:[],changeCount:changes.length,corruptCount:0,changes};
 },
 async add(entity,recordId,op,data){
  requireReady();
  if(!entity||!recordId||!["upsert","delete"].includes(op))throw new Error("ساختار عملیات ذخیره‌سازی معتبر نیست.");
  const change={changeId:uuid(),at:new Date().toISOString(),body:{entity:String(entity),recordId:String(recordId),op,data:data||{}}};
  await writeRows("changes",[change]);return change.changeId;
 },
 async healthCheck(){
  requireReady();const id="vault-health-"+uuid(),probe={ok:true,at:new Date().toISOString()};
  await this.add("vault-health",id,"upsert",probe);
  const snap=await this.snapshot(),ok=snap.records.some(row=>row.entity==="vault-health"&&row.recordId===id&&row.data.ok);
  await this.add("vault-health",id,"delete",{id});
  if(!ok)throw new Error("آزمون نوشتن و خواندن پایگاه داده محلی ناموفق بود.");
  let persistent=false;try{persistent=!!(await navigator.storage?.persisted?.());}catch{}
  return {ok:true,persistent,storage:"IndexedDB"};
 },
 async export(){
  requireReady();const changes=await allFrom("changes"),attachments=await allFrom("attachments");
  return JSON.stringify({format:"H7VAULT",version:1,payload:{changes,attachments}});
 },
 async import(serialized){
  requireReady();let pack;try{pack=JSON.parse(serialized);}catch{throw new Error("ساختار فایل پشتیبان معتبر نیست.");}
  const changes=pack?.payload?.changes,attachments=pack?.payload?.attachments;
  if(!Array.isArray(changes)||!Array.isArray(attachments))throw new Error("محتوای فایل پشتیبان ناقص است.");
  for(const row of changes)if(!row?.changeId||!row?.body?.entity||!row?.body?.recordId||!["upsert","delete"].includes(row.body.op))throw new Error("یکی از سوابق فایل پشتیبان ساختار معتبری ندارد.");
  for(const row of attachments)if(!row?.attachmentId||typeof row.data?.content!=="string")throw new Error("یکی از پیوست‌های فایل پشتیبان معتبر نیست.");
  await writeRows("changes",changes);await writeRows("attachments",attachments);
  return {importedChanges:changes.length,importedAttachments:attachments.length};
 },
 async addAttachment(file,entity,recordId){
  requireReady();if(!file)throw new Error("فایلی برای پیوست انتخاب نشده است.");
  const bytes=new Uint8Array(await file.arrayBuffer()),attachmentId=uuid();
  const row={attachmentId,data:{content:bytesToBase64(bytes),meta:{entity:String(entity),recordId:String(recordId),name:file.name,size:file.size,type:file.type||"application/octet-stream",lastModified:file.lastModified||0}}};
  await writeRows("attachments",[row]);return {attachmentId,meta:row.data.meta};
 },
 async listAttachments(){requireReady();return (await allFrom("attachments")).map(row=>({attachmentId:row.attachmentId,meta:row.data?.meta||{},corrupt:typeof row.data?.content!=="string"}));},
 async downloadAttachment(id){
  requireReady();const row=(await allFrom("attachments")).find(item=>item.attachmentId===id);if(!row||typeof row.data?.content!=="string")throw new Error("پیوست پیدا نشد یا داده آن آسیب دیده است.");
  const bytes=base64ToBytes(row.data.content),meta=row.data.meta||{};return {blob:new Blob([bytes],{type:meta.type||"application/octet-stream"}),meta};
 },
 async removeAttachment(id){requireReady();await deleteRow("attachments",id);return true;}
});

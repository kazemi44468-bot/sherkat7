/* Canonical client-side access policy evaluator for Sherkat7.
   Reads the same local registry as access-management.js.
   This is a policy helper for gradual integration, NOT an authentication or server security boundary. */
(()=>{"use strict";
const KEY="sherkat7.identityAccess.v1";
const TECHNICAL=new Set(["manageUsers","manageSchema","manageBackup","manageDepartments","manageAppearance","manageEvents","manageDatabases","manageForms","manageWorkflows","manageReports","manageLayout","manageTransfer","managePersonnel","managePages"]);
const read=()=>{try{const d=JSON.parse(localStorage.getItem(KEY)||"null");return d&&Number(d.version)>=2?d:null}catch{return null}};
const normDept=u=>[...(u?.deptIds||[]),...(u?.dept!=null?[String(u.dept)]:[])].map(String).filter((x,i,a)=>a.indexOf(x)===i);
const activeGrant=(g,today)=>g&&g.active!==false&&(!g.expiresAt||String(g.expiresAt)>=today);
function evaluate(userId,permission,resource={}){
 const db=read();if(!db)return{allowed:false,reason:"canonical-policy-store-unavailable"};
 const user=(db.users||[]).find(x=>x.id===userId);if(!user||user.status!=="active")return{allowed:false,reason:"inactive-or-missing-user"};
 const baseRole=(db.roles||[]).find(x=>x.id===(user.role||user.roleId));if(!baseRole)return{allowed:false,reason:"role-not-found"};
 const deptId=resource.departmentId==null?null:String(resource.departmentId),resourceId=String(resource.id||resource.resourceId||resource.pageId||"");
 const today=new Date().toISOString().slice(0,10),groups=(user.groupIds||[]).map(id=>(db.groups||[]).find(g=>g.id===id)).filter(g=>g&&g.status!=="inactive"&&(!g.validFrom||g.validFrom<=today)&&(!g.validUntil||g.validUntil>=today));
 const roleSet=[baseRole,...groups.map(g=>(db.roles||[]).find(r=>r.id===g.roleId)).filter(Boolean)];
 const rolePermissions=new Set(roleSet.flatMap(r=>r.permissions||r.grants||[]));
 if(!rolePermissions.has(permission))return{allowed:false,reason:"role-permission-not-granted"};
 const assigned=normDept(user),baseScope=baseRole.scope||"department";
 if(baseScope==="technical"&&(!TECHNICAL.has(permission)||resource.kind!=="configuration"))return{allowed:false,reason:"technical-scope-only"};
 if(baseScope!=="all"&&baseScope!=="technical"&&!deptId)return{allowed:false,reason:"department-scope-required"};if(deptId&&baseScope!=="all"&&!assigned.includes("all")&&!assigned.includes(deptId))return{allowed:false,reason:"outside-assigned-departments"};
 const groupHasGlobalScope=groups.some(g=>!Array.isArray(g.departments)||!g.departments.length||g.departments.includes("all"));
 const groupScopes=groups.filter(g=>Array.isArray(g.departments)&&g.departments.length&&!g.departments.includes("all"));
 if(deptId&&!groupHasGlobalScope&&groupScopes.length&&!groupScopes.some(g=>g.departments.map(String).includes(deptId)))return{allowed:false,reason:"outside-group-department-scope"};
 const subjects=[{type:"user",id:user.id},{type:"role",id:baseRole.id},...groups.map(g=>({type:"group",id:g.id})),...groups.map(g=>({type:"role",id:g.roleId})).filter(x=>x.id)];
 const matching=(db.grants||[]).filter(g=>activeGrant(g,today)&&subjects.some(s=>s.type===g.subjectType&&s.id===g.subjectId)&&((g.resource==="all-data")||(resourceId&&g.resource===resourceId))&&(!deptId||g.dept==="all"||g.dept==="department"&&(assigned.includes("all")||assigned.includes(deptId))||String(g.dept)===deptId)&&Array.isArray(g.permissions)&&g.permissions.includes(permission));
 if(!matching.length)return{allowed:false,reason:"resource-grant-not-found",mode:db.mode||"open"};
 if(resource.ownerUserId&&resource.scope==="own-records"&&resource.ownerUserId!==user.id&&["view","edit","delete","export"].includes(permission))return{allowed:false,reason:"not-record-owner"};
 return{allowed:true,reason:"explicit-resource-grant",mode:db.mode||"open",matchedGrantIds:matching.map(g=>g.id),resourceId,departmentId:deptId};
}
function evaluatePage(userId,pageId,action="view"){return evaluate(userId,action,{id:pageId,kind:"page"});}
const api=Object.freeze({
 can:(userId,permission,resource={})=>evaluate(userId,permission,resource).allowed,
 explain:evaluate,
 canPage:(userId,pageId,action="view")=>evaluatePage(userId,pageId,action).allowed,
 explainPage:evaluatePage,
 user:id=>(read()?.users||[]).find(u=>u.id===id)||null,
 users:()=>read()?.users||[],
 roles:()=>read()?.roles||[],
 groups:()=>read()?.groups||[],
 resources:()=>read()?.resources||[],
 departments:()=>read()?.departments||[],
 mode:()=>read()?.mode||"unavailable",
 isReady:()=>!!read(),
 currentUser:()=>null,
 canCurrent:()=>false,
 currentPage:()=>false
});
window.Sherkat7Policy=api;
window.Deputy7Access=api;
})();

import {validate} from "./engine.mjs";
export const KEY="zellijidentity-workspace-v1";
export function empty(){return {identities:[],roles:{},requests:[],audit:[]}}
export function restore(storage){
 const raw=storage.getItem(KEY);if(!raw)return empty();
 const data=JSON.parse(raw),state=validate(data);
 if(!Array.isArray(data.requests)||!Array.isArray(data.audit))throw Error("Invalid saved workspace");
 state.requests=data.requests.filter(r=>r&&typeof r.id==="string"&&typeof r.identity==="string"&&typeof r.role==="string"&&typeof r.reason==="string"&&["pending","approved","denied","revoked"].includes(r.status)&&Number.isInteger(r.minutes)&&r.minutes>=1&&r.minutes<=120&&state.identities.some(i=>i.id===r.identity)&&Object.hasOwn(state.roles,r.role)&& (r.status!=="approved"||Number.isFinite(Date.parse(r.expires))));
 state.audit=data.audit.filter(a=>a&&["time","actor","event","subject"].every(k=>typeof a[k]==="string")).slice(0,2000);
 return state;
}
export function save(storage,state){storage.setItem(KEY,JSON.stringify(state))}
export function record(state,event,subject){state.audit.unshift({time:new Date().toISOString(),actor:"local-operator",event,subject});state.audit.length=Math.min(2000,state.audit.length)}
export function applyInventory(existing,inventory){
 const s=validate(inventory);s.audit=existing.audit.slice();record(s,"Inventory applied",s.identities.length+" identities; "+Object.keys(s.roles).length+" roles");return s;
}
export function updateIdentity(state,identity){
 const s=structuredClone(state);const i=s.identities.findIndex(x=>x.id===identity.id);
 if(i===-1)s.identities.push(identity);else s.identities[i]=identity;
 validate(s);record(s,i===-1?"Identity added":"Identity updated",identity.id);return s;
}
export function updateRole(state,name,statements){
 const s=structuredClone(state);
 if(!name.trim()||["__proto__","prototype","constructor"].includes(name))throw Error("Invalid role name");
 s.roles[name]=statements;validate(s);record(s,"Role policy applied",name);return s;
}

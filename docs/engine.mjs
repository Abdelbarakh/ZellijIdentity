export const seed = { identities:[
{id:"alice",provider:"AWS",kind:"Human",mfa:true,active:true,roles:["reader"]},
{id:"build-bot",provider:"AWS",kind:"Service",mfa:false,active:true,roles:["admin"]},
{id:"maria",provider:"Azure",kind:"Human",mfa:false,active:true,roles:["reader"]},
{id:"retired-ci",provider:"GCP",kind:"Service",mfa:false,active:false,roles:["writer"]},
{id:"omar",provider:"GCP",kind:"Human",mfa:true,active:true,roles:["writer"]}],
roles:{reader:[{effect:"Allow",action:"storage:read",resource:"*"}],writer:[{effect:"Allow",action:"storage:write",resource:"project/*"},{effect:"Deny",action:"storage:write",resource:"project/private/*"}],admin:[{effect:"Allow",action:"*",resource:"*"}]},requests:[],audit:[]};
export function fresh(){return structuredClone(seed)}
function matches(pattern,value){
  let p=0,v=0,star=-1,retry=0;
  while(v<value.length){
    if(p<pattern.length&&pattern[p]!=="*"&&pattern[p]===value[v]){p++;v++}
    else if(pattern[p]==="*"){star=p++;retry=v}
    else if(star>=0){p=star+1;v=++retry}
    else return false;
  }
  while(pattern[p]==="*")p++;
  return p===pattern.length;
}
export function evaluate(state,id,action,resource,now=Date.now()){
const user=state.identities.find(x=>x.id===id);
if(!user?.active)return {allowed:false,reason:"Unknown or inactive identity",matched:[]};
const roles=[...user.roles,...state.requests.filter(r=>r.identity===id&&r.status==="approved"&&Date.parse(r.expires)>now).map(r=>r.role)];
const matched=roles.flatMap(r=>state.roles[r]||[]).filter(p=>matches(p.action,action)&&matches(p.resource,resource));
const denied=matched.some(p=>p.effect==="Deny");const allowed=!denied&&matched.some(p=>p.effect==="Allow");
return {allowed,reason:denied?"Explicit deny":allowed?"Matching allow":"Default deny",matched};
}
export function scan(state){return state.identities.flatMap(i=>[
...(!i.active&&i.roles.length?[{id:i.id,provider:i.provider,severity:"High",rule:"Inactive identity retains roles"}]:[]),
...(i.active&&i.kind==="Human"&&!i.mfa?[{id:i.id,provider:i.provider,severity:"High",rule:"Missing MFA"}]:[]),
...(i.roles.some(r=>(state.roles[r]||[]).some(p=>p.effect==="Allow"&&p.action==="*"&&p.resource==="*"))?[{id:i.id,provider:i.provider,severity:"Critical",rule:"Unrestricted wildcard grant"}]:[])
])}
function log(state,actor,event,subject){state.audit.unshift({time:new Date().toISOString(),actor,event,subject})}
export function requestAccess(state,identity,role,minutes=30,reason=""){
if(!state.identities.some(i=>i.id===identity&&i.active)||!Object.hasOwn(state.roles,role)||!Number.isInteger(minutes)||minutes<1||minutes>120||!reason.trim())throw Error("Invalid access request");
const id=globalThis.crypto.randomUUID();state.requests.push({id,identity,role,minutes,reason:reason.trim(),status:"pending"});log(state,identity,"Requested",role);return id}
export function decide(state,id,actor,approve,now=Date.now()){
const r=state.requests.find(x=>x.id===id);if(!r||r.status!=="pending"||actor!=="lab-reviewer"||r.identity===actor)throw Error("Invalid approval");
r.status=approve?"approved":"denied";if(approve)r.expires=new Date(now+r.minutes*60000).toISOString();log(state,actor,r.status,r.identity);return r}
export function revoke(state,id,actor){const r=state.requests.find(x=>x.id===id);if(!r||r.status!=="approved"||actor!=="lab-reviewer")throw Error("Invalid revocation");r.status="revoked";log(state,actor,"Revoked",r.identity)}
export function validate(data){if(!data||!Array.isArray(data.identities)||data.identities.length>500||!data.roles||typeof data.roles!=="object"||Array.isArray(data.roles))throw Error("Invalid inventory");
const seen=new Set();for(const i of data.identities){if(typeof i.id!=="string"||!i.id.trim()||seen.has(i.id)||!["AWS","Azure","GCP","Local"].includes(i.provider)||!["Human","Service"].includes(i.kind)||typeof i.mfa!=="boolean"||typeof i.active!=="boolean"||!Array.isArray(i.roles)||i.roles.some(r=>typeof r!=="string"||!Object.hasOwn(data.roles,r)))throw Error("Invalid identity");seen.add(i.id)}
for(const [r,ps] of Object.entries(data.roles)){if(["__proto__","constructor","prototype"].includes(r)||!Array.isArray(ps)||ps.length>500||ps.some(p=>!["Allow","Deny"].includes(p.effect)||typeof p.action!=="string"||typeof p.resource!=="string"||p.action.length>256||p.resource.length>256))throw Error("Invalid policy")}
return {identities:data.identities,roles:data.roles,requests:[],audit:[]}}

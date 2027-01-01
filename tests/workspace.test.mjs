import test from 'node:test';
import assert from 'node:assert/strict';
import {empty,restore,save,applyInventory,updateIdentity,updateRole} from '../docs/workspace.mjs';
import {evaluate,fresh,requestAccess,decide,revoke} from '../docs/engine.mjs';
test('apply inventory persists and evaluates after reopening',()=>{
 const storage=new Map();const backend={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
 assert.deepEqual(restore(backend),empty());let state=applyInventory(empty(),fresh());
 save(backend,state);state=restore(backend);assert.equal(state.identities.length,5);assert.equal(state.audit[0].event,'Inventory applied');
 assert.equal(evaluate(state,'alice','storage:read','reports/a').allowed,true);
 state=updateRole(state,'limited',[{effect:'Allow',action:'storage:read',resource:'reports/*'}]);
 state=updateIdentity(state,{id:'tester',provider:'Local',kind:'Human',active:true,mfa:true,roles:['limited']});
 save(backend,state);assert.equal(evaluate(restore(backend),'tester','storage:read','reports/a').allowed,true);
 assert.equal(evaluate(restore(backend),'tester','storage:read','private/a').allowed,false);
 assert.throws(()=>applyInventory(state,{identities:[],roles:null}));
 const id=requestAccess(state,'alice','limited',30,'test');decide(state,id,'lab-reviewer',true);save(backend,state);assert.equal(restore(backend).requests[0].status,'approved');
 revoke(state,id,'lab-reviewer');save(backend,state);assert.equal(restore(backend).requests[0].status,'revoked');
});

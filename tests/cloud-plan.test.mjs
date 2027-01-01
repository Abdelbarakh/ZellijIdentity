import test from 'node:test';
import assert from 'node:assert/strict';
import {makeAwsPlan,validateAwsPlan} from '../docs/cloud-plan.mjs';
import {inspectAws,applyAws} from '../connectors/aws-apply.mjs';
const p=makeAwsPlan({account:'123456789012',role:'ReportReader',bucket:'example-reports',prefix:'reports/'});
test('AWS plan is narrowly scoped and rejects tampering',()=>{
 assert.equal(p.document.Statement[0].Resource,'arn:aws:s3:::example-reports/reports/*');
 assert.throws(()=>makeAwsPlan({...p,prefix:'*/'}));assert.throws(()=>validateAwsPlan({...p,document:{}}));
});
test('AWS preview and apply use mock AWS only, check account and confirmation',()=>{
 let writes=0;const run=args=>{switch(args[1]){
 case 'get-caller-identity':return {Account:p.account,Arn:'arn:aws:iam::'+p.account+':user/test'};
 case 'get-role':return {Role:{RoleName:p.role,Arn:'arn:aws:iam::'+p.account+':role/'+p.role}};
 case 'list-role-policies':return {PolicyNames:[]};
 case 'put-role-policy':writes++;return {};
 case 'get-role-policy':return {PolicyName:p.policyName,PolicyDocument:p.document};
 default:throw Error('unexpected command')}};
 assert.equal(inspectAws(p,run).next,'No change made');assert.equal(writes,0);
 assert.throws(()=>applyAws(p,'no',run));assert.equal(writes,0);
 assert.throws(()=>inspectAws(p,()=>({Account:'000000000000'})));
 assert.equal(applyAws(p,'APPLY '+p.account+' '+p.role,run).status,'Applied and verified');assert.equal(writes,1);
});

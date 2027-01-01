import {execFileSync} from "node:child_process";
import {readFileSync,mkdtempSync,writeFileSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {validateAwsPlan} from "../docs/cloud-plan.mjs";
export function runAws(args){
 const output=execFileSync("aws",[...args,"--output","json","--no-cli-pager"],{encoding:"utf8",timeout:60000,maxBuffer:4*1024*1024,env:{...process.env,AWS_PAGER:""}});
 return output.trim()?JSON.parse(output):{};
}
export function inspectAws(plan,run=runAws){
 const p=validateAwsPlan(plan);
 const session=run(["sts","get-caller-identity"]);
 if(session.Account!==p.account)throw Error("Authenticated AWS account differs from the selected account");
 const role=run(["iam","get-role","--role-name",p.role]).Role;
 if(role?.RoleName!==p.role||!role.Arn?.startsWith("arn:aws:iam::"+p.account+":role/"))throw Error("Role does not belong to selected AWS account");
 const policies=run(["iam","list-role-policies","--role-name",p.role]).PolicyNames;
 if(!Array.isArray(policies))throw Error("Unable to verify current inline policies");
 if(policies.includes(p.policyName))throw Error("Policy name already exists; no overwrite allowed");
 return {account:session.Account,caller:session.Arn,role:role.Arn,policy:p.document,next:"No change made"};
}
export function applyAws(plan,confirm,run=runAws){
 const p=validateAwsPlan(plan);
 if(confirm!=="APPLY "+p.account+" "+p.role)throw Error("Exact confirmation required: APPLY "+p.account+" "+p.role);
 const preview=inspectAws(p,run);
 const dir=mkdtempSync(join(tmpdir(),"zellij-policy-"));const file=join(dir,"policy.json");
 try{
 writeFileSync(file,JSON.stringify(p.document),{mode:0o600});
 run(["iam","put-role-policy","--role-name",p.role,"--policy-name",p.policyName,"--policy-document","file://"+file]);
 const verification=run(["iam","get-role-policy","--role-name",p.role,"--policy-name",p.policyName]);
 const returned=verification.PolicyDocument;
 if(verification.PolicyName!==p.policyName||!returned||returned.Version!==p.document.Version||!Array.isArray(returned.Statement)||returned.Statement.length!==1||returned.Statement[0]?.Effect!=="Allow"||returned.Statement[0]?.Action!=="s3:GetObject"||returned.Statement[0]?.Resource!==p.document.Statement[0].Resource)throw Error("AWS write returned but policy verification differed. Inspect AWS IAM before retrying.");
 return {...preview,policyName:p.policyName,status:"Applied and verified"};
 }finally{rmSync(dir,{recursive:true,force:true})}
}
export function cloudCommand(args){
 const [verb,file,confirmation]=args;
 if(!["preview","apply"].includes(verb)||!file)throw Error('Usage: cloud preview PLAN.json | cloud apply PLAN.json "APPLY ACCOUNT ROLE"');
 const p=JSON.parse(readFileSync(file,"utf8"));
 return verb==="preview"?inspectAws(p):applyAws(p,confirmation);
}

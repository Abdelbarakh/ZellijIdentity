/** Build a deliberately narrow, provider-native AWS IAM change. No wildcard actions. */
export function makeAwsPlan({account,role,bucket,prefix}){
 if(!/^\d{12}$/.test(account))throw Error("AWS account ID must contain 12 digits");
 if(!/^[A-Za-z0-9+=,.@_-]{1,64}$/.test(role))throw Error("Enter an existing IAM role name");
 if(!/^(?=.{3,63}$)[a-z0-9][a-z0-9.-]*[a-z0-9]$/.test(bucket)||bucket.includes("..")||/^\d+\.\d+\.\d+\.\d+$/.test(bucket))throw Error("Invalid S3 bucket");
 if(!/^[A-Za-z0-9][A-Za-z0-9_.\/-]{0,126}\/$/.test(prefix)||prefix.includes("..")||prefix.includes("//"))throw Error("Enter a non-root folder prefix ending in / (no wildcard)");
 const resource="arn:aws:s3:::"+bucket+"/"+prefix+"*";
 return {version:1,provider:"AWS",account,role,bucket,prefix,policyName:"ZellijIdentityScopedRead",document:{Version:"2012-10-17",Statement:[{Sid:"ReadScopedObjects",Effect:"Allow",Action:"s3:GetObject",Resource:resource}]}};
}
export function validateAwsPlan(plan){
 const expected=makeAwsPlan(plan);
 if(JSON.stringify(plan)!==JSON.stringify(expected))throw Error("Plan does not match the permitted scoped AWS policy");
 return expected;
}

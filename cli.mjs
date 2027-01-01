#!/usr/bin/env node
import {readFileSync} from "node:fs";
import {fresh,validate,evaluate,scan} from "./docs/engine.mjs";
const args=process.argv.slice(2),file=args.indexOf("--inventory");
let state;
try{state=file<0?fresh():validate(JSON.parse(readFileSync(args[file+1],"utf8")));if(file>=0)args.splice(file,2);
const [cmd,id,action,resource]=args;
if(cmd==="scan")console.log(JSON.stringify(scan(state),null,2));
else if(cmd==="simulate"&&id&&action&&resource){const result=evaluate(state,id,action,resource);console.log(JSON.stringify(result,null,2));if(!result.allowed)process.exitCode=2}
else if(cmd==="inventory")console.log(JSON.stringify({identities:state.identities,roles:state.roles},null,2));
else{console.log("Usage: node cli.mjs scan | inventory | simulate ID ACTION RESOURCE [--inventory file.json]");process.exitCode=1}
}catch(e){console.error(e.message);process.exitCode=1}

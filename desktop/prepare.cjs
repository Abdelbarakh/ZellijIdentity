const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
fs.rmSync(path.join(__dirname,"web"),{recursive:true,force:true});
fs.cpSync(path.join(root,"docs"),path.join(__dirname,"web"),{recursive:true,filter:src=>!src.endsWith(".md")&&!src.includes(path.sep+"locales")});
for (const name of ["LICENSE","NOTICE"]) fs.copyFileSync(path.join(root,name),path.join(__dirname,name));

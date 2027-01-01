const {app,BrowserWindow,protocol,net,shell}=require("electron");
const path=require("node:path");
const {pathToFileURL}=require("node:url");
protocol.registerSchemesAsPrivileged([{scheme:"zellij",privileges:{standard:true,secure:true,supportFetchAPI:true,corsEnabled:true}}]);
const root=path.join(__dirname,"web");
const safeExternal=url=>{try{const u=new URL(url);return u.protocol==="https:"&&u.hostname==="github.com"&&u.pathname.startsWith("/Abdelbarakh/ZellijIdentity")}catch{return false}};
app.whenReady().then(()=>{
 protocol.handle("zellij",async request=>{
  const u=new URL(request.url);
  if(u.host!=="app"||request.method!=="GET")return new Response("Forbidden",{status:403});
  let name;try{name=decodeURIComponent(u.pathname)}catch{return new Response("Bad request",{status:400})}
  const target=path.resolve(root,"."+ (name==="/" ? "/index.html":name));
  const relative=path.relative(root,target);
  if(relative.startsWith("..")||path.isAbsolute(relative))return new Response("Forbidden",{status:403});
  try {
   const result=await net.fetch(pathToFileURL(target).href);
   const headers=new Headers(result.headers);
   if(target.endsWith(".mjs"))headers.set("Content-Type","text/javascript; charset=utf-8");
   headers.set("Content-Security-Policy","default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'");
   return new Response(result.body,{status:result.status,headers});
  }catch{return new Response("Not found",{status:404})}
 });
 const create=()=>{
  const w=new BrowserWindow({width:1280,height:850,minWidth:380,minHeight:600,webPreferences:{contextIsolation:true,sandbox:true,nodeIntegration:false,webSecurity:true}});
  w.webContents.setWindowOpenHandler(({url})=>{if(safeExternal(url))void shell.openExternal(url);return{action:"deny"}});
  w.webContents.on("will-navigate",(e,url)=>{if(!url.startsWith("zellij://app/")){e.preventDefault();if(safeExternal(url))void shell.openExternal(url)}});
  w.loadURL("zellij://app/");
 };
 create();app.on("activate",()=>{if(BrowserWindow.getAllWindows().length===0)create()});
});
app.on("window-all-closed",()=>{if(process.platform!=="darwin")app.quit()});

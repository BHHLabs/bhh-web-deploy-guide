// BHH Labs: mẫu thông báo công khai + quản trị ghi dữ liệu.
// Không sử dụng làm dịch vụ xác thực tài khoản hoặc thanh toán.
const MAX_BODY = 2048;
const baseHeaders = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer"
};
function json(data, status=200, extra={}) {
  return new Response(JSON.stringify(data), {
    status, headers: {...baseHeaders, "Content-Type":"application/json; charset=utf-8", ...extra}
  });
}
const encoder = new TextEncoder();
async function authorized(request, env) {
  if (typeof env.ADMIN_TOKEN !== "string" || env.ADMIN_TOKEN.length < 32) return false;
  const value = request.headers.get("Authorization") || "";
  if (!value.startsWith("Bearer ") || value.length > 1024) return false;
  const digest=async s=>new Uint8Array(await crypto.subtle.digest("SHA-256",encoder.encode(s)));
  const [a,b]=await Promise.all([digest(value.slice(7)),digest(env.ADMIN_TOKEN)]);
  let diff=0; for(let i=0;i<a.length;i++)diff|=a[i]^b[i];
  return diff===0;
}
async function parseBody(request) {
  const length=request.headers.get("Content-Length");
  if(length!==null&&(!/^\d+$/.test(length)||Number(length)>MAX_BODY))return null;
  if(!request.body)return null;
  const reader=request.body.getReader(),chunks=[];let size=0;
  try{
    for(;;){const{done,value}=await reader.read();if(done)break;size+=value.length;if(size>MAX_BODY){await reader.cancel();return null}chunks.push(value)}
    const bytes=new Uint8Array(size);let offset=0;for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
    return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
  }catch{return null}finally{reader.releaseLock()}
}
const adminHTML='<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BHH - Admin mẫu</title><style>body{font:16px system-ui;max-width:520px;margin:32px auto;padding:20px}label{display:block;margin:16px 0}input,textarea,button{box-sizing:border-box;width:100%;font:inherit;padding:12px;min-height:44px}textarea{min-height:100px}</style></head><body><h1>Quản trị thông báo</h1><p>Nhập secret của dự án này; không lưu token vào trình duyệt.</p><form id="form"><label>Nội dung công khai<textarea id="message" maxlength="300" required></textarea></label><label>Admin token<input type="password" id="token" required autocomplete="off"></label><button>Lưu thông báo</button></form><p id="status" role="status"></p><script src="/admin.js" defer></script></body></html>';
const adminJS='const form=document.querySelector("form"),msg=document.querySelector("#message"),token=document.querySelector("#token"),status=document.querySelector("#status");fetch("/api/message",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{msg.value=d.message}).catch(()=>status.textContent="Chưa đọc được dữ liệu.");form.addEventListener("submit",async e=>{e.preventDefault();const btn=form.querySelector("button");btn.disabled=true;try{const r=await fetch("/api/message",{method:"PUT",headers:{"Authorization":"Bearer "+token.value,"Content-Type":"application/json"},body:JSON.stringify({message:msg.value})});status.textContent=r.ok?"Đã lưu.":("Chưa lưu được (HTTP "+r.status+").")}catch{status.textContent="Lỗi kết nối."}finally{token.value="";btn.disabled=false}});';
export default {
 async fetch(request, env={}) {
  const url=new URL(request.url),path=url.pathname,method=request.method;
  if(method==="GET"&&path==="/health")return json({ok:true});
  if(method==="GET"&&path==="/admin")return new Response(adminHTML,{headers:{...baseHeaders,
    "Content-Type":"text/html; charset=utf-8",
    "Content-Security-Policy":"default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'"
  }});
  if(method==="GET"&&path==="/admin.js")return new Response(adminJS,{headers:{...baseHeaders,"Content-Type":"text/javascript; charset=utf-8"}});
  if(path!=="/api/message")return json({error:"Not found"},404);
  if(method!=="GET"&&method!=="PUT")return json({error:"Method not allowed"},405,{Allow:"GET, PUT"});
  if(method==="PUT"){
   const origin=request.headers.get("Origin");
   if(origin&&origin!==url.origin)return json({error:"Forbidden origin"},403);
   if(!await authorized(request,env))return json({error:"Unauthorized"},401);
   if(!/^application\/json(?:\s*;.*)?$/i.test(request.headers.get("Content-Type")||""))return json({error:"Expected JSON"},415);
  }
  if(!env.DB?.prepare)return json({error:"Database not configured"},503);
  try{
   if(method==="GET"){
    const row=await env.DB.prepare("SELECT value FROM settings WHERE key = ?").bind("message").first();
    if(!row)return json({error:"Message not initialized"},503,{"Access-Control-Allow-Origin":"*"});
    return json({message:row.value},200,{"Access-Control-Allow-Origin":"*"});
   }
   const data=await parseBody(request);
   if(!data||typeof data.message!=="string"||Object.keys(data).length!==1||!data.message.trim()||Array.from(data.message).length>300)
     return json({error:"Message must contain 1–300 characters"},400);
   const value=data.message.trim();
   await env.DB.prepare("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").bind("message",value).run();
   return json({ok:true,message:value});
  }catch{return json({error:"Database unavailable"},503)}
 }
};

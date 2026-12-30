"use strict";
const chapters=[...document.querySelectorAll("[data-chapter]")],links=[...document.querySelectorAll("[data-chapter-link]")],toast=document.querySelector("#toast");let timer;
function showChapter(scroll=false){const m=location.hash.match(/^#bai-([1-6])$/),id=m?m[1]:"1";for(const el of chapters)el.hidden=el.dataset.chapter!==id;for(const a of links){if(a.dataset.chapterLink===id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")}if(scroll&&m)requestAnimationFrame(()=>document.querySelector("#noi-dung").scrollIntoView({block:"start",behavior:"instant"}))}
window.addEventListener("hashchange",()=>showChapter(true));showChapter(Boolean(location.hash.match(/^#bai-/)));function notify(message){toast.textContent=message;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,2300)}
for(const button of document.querySelectorAll(".copy-command"))button.addEventListener("click",async()=>{const code=button.closest(".code-box").querySelector("pre").textContent;try{await navigator.clipboard.writeText(code);notify("Đã sao chép lệnh.")}catch{notify("Hãy chọn và chép lệnh thủ công.")}});
const boxes=[...document.querySelectorAll("[data-check]")],key="bhh-web-guide-check-v1";try{const saved=JSON.parse(localStorage.getItem(key)||"[]");if(Array.isArray(saved))for(const b of boxes)b.checked=saved.includes(b.dataset.check)}catch{}function update(){document.querySelector("#check-count").textContent=boxes.filter(b=>b.checked).length+"/"+boxes.length;try{localStorage.setItem(key,JSON.stringify(boxes.filter(b=>b.checked).map(b=>b.dataset.check)))}catch{}}boxes.forEach(b=>b.addEventListener("change",update));document.querySelector("#reset-checks").addEventListener("click",()=>{boxes.forEach(b=>b.checked=false);update()});update();


/* Only generate links; no network request and no persistent storage. */
function workerLinks(input){
  const text=input.trim();if(!text)return null;
  const u=new URL(text);
  if(u.protocol!=="https:"||u.username||u.password||u.pathname!=="/"||u.search||u.hash)throw Error("Nhập URL HTTPS gốc, không kèm đường dẫn hoặc thông tin đăng nhập.");
  return {base:u.origin,health:u.origin+"/health",api:u.origin+"/api/message",admin:u.origin+"/admin"};
}
const cfBase=document.querySelector("#cf-base"),cfShow=document.querySelector("#cf-show-admin");
if(cfBase&&cfShow){
 const status=document.querySelector("#cf-config-status"),generated=document.querySelector("#cf-generated"),code=document.querySelector("#cf-config");
 function updateLinks(){
  try{
   const links=workerLinks(cfBase.value);
   if(!links){generated.hidden=true;status.textContent="Nhập URL Worker để tạo cấu hình và ba liên kết.";return}
   for(const key of ["health","api","admin"])document.querySelector("#cf-"+key).href=links[key];
   code.textContent="const WORKER_BASE = "+JSON.stringify(links.base)+";\nconst SHOW_ADMIN_LINK = "+String(cfShow.checked)+";";
   generated.hidden=false;status.textContent="Đã tạo liên kết. Chỉ mở nếu đây là Worker của bạn.";
  }catch{generated.hidden=true;code.textContent="";status.textContent="URL chưa hợp lệ. Dùng địa chỉ HTTPS gốc, không kèm /admin, query hoặc thông tin đăng nhập."}
 }
 cfBase.addEventListener("input",updateLinks);cfShow.addEventListener("change",updateLinks);updateLinks();
}

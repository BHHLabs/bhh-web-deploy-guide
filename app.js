"use strict";
// Giữ null để đọc JSON tĩnh; đổi sang endpoint HTTPS của Worker do bạn quản lý nếu cần.
const apiUrl=null;
const status=document.querySelector("#message"),reload=document.querySelector("#reload");
async function load(){reload.disabled=true;status.textContent="Đang tải…";try{const r=await fetch(apiUrl||"./message.json",{cache:"no-store"});if(!r.ok)throw Error("HTTP "+r.status);const data=await r.json();if(typeof data.message!=="string")throw Error("Dữ liệu không hợp lệ");status.textContent=data.message}catch{status.textContent="Không tải được thông báo. Hãy thử lại."}finally{reload.disabled=false}}
reload.addEventListener("click",load);load();

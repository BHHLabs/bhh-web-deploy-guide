import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import worker from "./worker.mjs";
const secret="test-only-"+"x".repeat(32);
function environment(){
 const db=new DatabaseSync(":memory:");
 db.exec(readFileSync(new URL("./schema.sql",import.meta.url),"utf8"));
 return {ADMIN_TOKEN:secret,DB:{prepare(sql){return{bind(...args){return{first:async()=>db.prepare(sql).get(...args),run:async()=>db.prepare(sql).run(...args)}}}}},close:()=>db.close()};
}
const url="https://demo.example";
const call=(path,opts,env)=>worker.fetch(new Request(url+path,opts),env);
const put=(message,env,headers={})=>call("/api/message",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:"Bearer "+secret,...headers},body:JSON.stringify({message})},env);
test("health and admin shell do not reveal credentials",async()=>{const h=await call("/health",{},{});assert.equal(h.status,200);assert.deepEqual(await h.json(),{ok:true});const a=await call("/admin",{},{});assert.equal(a.status,200);assert.ok(a.headers.get("content-security-policy"));assert.ok(!(await a.text()).includes(secret))});
test("missing DB returns 503",async()=>assert.equal((await call("/api/message",{},{})).status,503));
test("public read permits CORS and no cache",async()=>{const e=environment();try{const r=await call("/api/message",{},e);assert.equal(r.status,200);assert.equal(r.headers.get("access-control-allow-origin"),"*");assert.equal(r.headers.get("cache-control"),"no-store");assert.match((await r.json()).message,/Xin chào/)}finally{e.close()}});
test("valid authenticated write persists in SQLite; no write CORS",async()=>{const e=environment();try{const r=await put("Nội dung thử",e,{Origin:url});assert.equal(r.status,200);assert.equal(r.headers.get("access-control-allow-origin"),null);assert.equal((await(await call("/api/message",{},e)).json()).message,"Nội dung thử")}finally{e.close()}});
test("wrong and missing token cannot modify",async()=>{const e=environment();try{assert.equal((await put("Sai",e,{Authorization:"Bearer wrong"})).status,401);const r=await call("/api/message",{method:"PUT",body:"{}"},e);assert.equal(r.status,401);assert.match((await(await call("/api/message",{},e)).json()).message,/Xin chào/)}finally{e.close()}});
test("short or missing configuration fails closed",async()=>{const e=environment();try{e.ADMIN_TOKEN="short";assert.equal((await put("Không",e)).status,401)}finally{e.close()}});
test("reject cross-origin writes",async()=>{const e=environment();try{assert.equal((await put("Không",e,{Origin:"https://other.example"})).status,403)}finally{e.close()}});
test("invalid media type",async()=>{const e=environment();try{assert.equal((await put("Không",e,{"Content-Type":"text/plain"})).status,415)}finally{e.close()}});
test("empty, oversized and invalid payload rejected",async()=>{const e=environment();try{for(const v of ["", " ".repeat(3),"a".repeat(301), "🦜".repeat(600),null,5])assert.equal((await put(v,e)).status,400);const x=await call("/api/message",{method:"PUT",headers:{"Content-Type":"application/json",Authorization:"Bearer "+secret},body:"invalid JSON"},e);assert.equal(x.status,400)}finally{e.close()}});
test("SQL-looking content is stored as data",async()=>{const e=environment();try{const v="'; DROP TABLE settings; --";assert.equal((await put(v,e)).status,200);assert.equal((await(await call("/api/message",{},e)).json()).message,v)}finally{e.close()}});
test("unknown path and forbidden method",async()=>{assert.equal((await call("/unknown",{},{})).status,404);assert.equal((await call("/api/message",{method:"POST"},{})).status,405)});
test("database failure does not reveal internals",async()=>{const r=await call("/api/message",{},{DB:{prepare(){throw Error("internal-secret-detail")}}});assert.equal(r.status,503);assert.ok(!(await r.text()).includes("internal-secret-detail"))});

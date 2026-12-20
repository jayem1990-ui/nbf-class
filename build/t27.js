const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});await ctx.addInitScript(()=>{window.__wl=0;Object.defineProperty(navigator,'wakeLock',{value:{request:async()=>{window.__wl++;const l=new EventTarget();l.release=async()=>{window.__wl--;l.dispatchEvent(new Event('release'))};return l}}})});
const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await pg.click('[data-act=fsSet][data-v="2"]');ck('아주 크게 → zoom 1.25',await E(()=>document.documentElement.style.zoom)==='1.25');
await pg.waitForTimeout(800);await pg.reload();await pg.waitForTimeout(500);ck('새로고침 후 유지',await E(()=>document.documentElement.style.zoom)==='1.25');
await pg.click('nav [data-t=set]');await pg.click('[data-act=fsSet][data-v="0"]');ck('보통 복귀',await E(()=>document.documentElement.style.zoom)==='');
ck('수업 안 열었으면 화면 유지 요청 없음',(await E(()=>window.__wl))===0);
await E(()=>{const D=__app.D;D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});D.sessions.push({id:'s1',mid:'a',date:'2026-12-20',ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'',post:'',note:'',hwd:'',hwf:'',ph:[],hw:[],items:[]});D.ui.sid='s1';D.ui.tab='cls';__app.render()});
await pg.waitForTimeout(3000);ck('수업 기록 중 화면 유지 켜짐',(await E(()=>window.__wl))===1);
await E(()=>{__app.D.ui.sid='';__app.D.ui.tab='cls';__app.render()});await pg.waitForTimeout(3000);ck('수업 끝나면 해제',(await E(()=>window.__wl))===0);
await E(()=>{__app.D.cfg.wake=false;__app.D.ui.sid='s1';__app.render()});await pg.waitForTimeout(3000);ck('끄면 요청 안 함',(await E(()=>window.__wl))===0);
console.log('errors',errs,'fails',fails);await b.close()})()

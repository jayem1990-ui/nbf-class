const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(()=>{const D=__app.D;D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});
 const its=[];for(let i=0;i<6;i++)its.push({sec:'본운동',p:'등',n:'랫풀다운'+i,set:'',kg:'',reps:'',rir:'',t:'',int:'',done:'',memo:''});
 D.sessions.push({id:'s1',mid:'a',date:new Date().toISOString().slice(0,10),ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'',post:'',note:'',hwd:'',hwf:'',ph:[],hw:[],items:its});D.ui.sid='s1';D.ui.tab='cls';__app.render()});
ck('칩 방식이 기본(드롭다운 SET 없음)',!!(await pg.$('.qk'))&&!(await pg.$('select[data-f=set]')));
const card=pg.locator('.card.it').nth(3);
await card.locator('[data-f=set][data-v="3"]').click();await card.locator('[data-f=reps][data-v="10"]').click();await card.locator('[data-f=rir][data-v="2"]').click();
await pg.fill('.card.it:nth-of-type(4) input[data-f=kg]','40').catch(()=>{});
const v=await E(()=>{const i=__app.D.sessions[0].items[3];return [i.set,i.reps,i.rir]});ck('칩 3번 터치로 SET·REPS·RIR 입력',v.join()==='3,10,2',v);
await E(()=>{__app.D.sessions[0].items[3].kg='40';__app.render()});
ck('볼륨 1,200 계산',/Volume 1200|Volume 1,200/.test(await pg.locator('.card.it').nth(3).innerText()),(await pg.locator('.card.it').nth(3).innerText()).slice(-120));
await card.locator('[data-f=reps][data-v="10"]').click();ck('같은 칩 다시 터치하면 해제',await E(()=>__app.D.sessions[0].items[3].reps==='')); 
await pg.locator('.card.it').nth(4).scrollIntoViewIfNeeded();await pg.evaluate(()=>window.scrollBy(0,150));const y0=await E(()=>scrollY);await pg.locator('.card.it').nth(4).locator('[data-f=set][data-v="4"]').click();ck('터치 후 스크롤 위치 유지',Math.abs((await E(()=>scrollY))-y0)<80,[y0,await E(()=>scrollY)]);
await E(()=>{__app.D.cfg=__app.D.cfg||{};__app.D.cfg.slowInput=true;__app.render()});ck('옛 방식 선택 시 드롭다운 복귀',!!(await pg.$('select[data-f=set]'))&&!(await pg.$('.qk')));
console.log('errors',errs,'fails',fails);await b.close()})()

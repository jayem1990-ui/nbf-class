const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
await pg.goto('file:///home/user/nbf-class/index.html');await pg.evaluate(()=>{__app.D.ui.tdOpen=true});
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(([d])=>{const D=__app.D;const mm=(id,name,total)=>({id,name,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total,created:d[40]});
 D.members.push(mm('d','재평가회원','30'),mm('a','빠른회원','12'),mm('b','느린회원','12'),mm('c','쉬는회원','12'));
 const mk=(mid,date,pre)=>D.sessions.push({id:mid+date,mid,date,ct:1,routine:'',purpose:'',cond:'보통',rpe:'3~6',pre,post:'2',note:'',hwd:'',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'30',reps:'12',rir:'2',t:'',int:'',done:'',memo:''}]});
 // a: 최근 4주 8회(주2회) → 12-8=4남음 → 약 2주; 첫 수업 40일 전
 [40,36,30,26,20,15,10,6,3,1].forEach((n,i)=>mk('a',d[n],String(6-Math.min(i,4))));
 // 최근 4주 안: 26,20,15,10,6,3,1 = 7회 → 주1.75
 [40,20,1].forEach(n=>mk('b',d[n],'3'));[40,30,20,10,1].forEach(n=>mk('d',d[n],'3'));
 [60,50,45,40].forEach(n=>mk('c',d[n],'3'));
 __app.render()},[Array.from({length:70},(_,i)=>day(i))]);
await pg.click('nav [data-t=cls]');let T=await pg.innerText('#main');if(await pg.$('[data-act=alMore]')){await pg.click('[data-act=alMore]');T=await pg.innerText('#main')}
console.log(T.match(/재등록 대상[\s\S]{0,400}/)[0].replace(/\n/g,' | '));
ck('소진 예정일 표시(빠른회원)',/빠른회원[\s\S]{0,120}소진 예상/.test(T)&&/주 1\.8회|주 1,75|주 1\.75/.test(T)||/빠른회원[\s\S]{0,160}약 [0-9]+(일|주) 뒤/.test(T));
ck('최근 수업 없으면 계산 불가 표시',/쉬는회원[\s\S]{0,200}예정일 계산 불가/.test(T));
ck('재평가 시점 알림(빠른회원 6주 경과)',/재평가회원 · 첫 수업 후 \d+주 지났어요 → 재평가/.test(T));
ck('한 달 넘게 안 온 회원은 재평가 알림 없음',!/쉬는회원 · 첫 수업 후/.test(T));
ck('백업 알림: 처음엔 안 뜸(기준일 기록)',!/백업/.test(T.split('최근 수업')[0].split('확인할 것')[1]||''));
await E(()=>localStorage.setItem('nbfc_firstseen',String(Date.now()-9*864e5)));await E(()=>__app.render());if(await pg.$('[data-act=alMore]')&&/나머지/.test(await pg.innerText('#main')))await pg.click('[data-act=alMore]');T=await pg.innerText('#main');
ck('9일 지나면 백업 알림',/백업 파일을 받은 적 없이 9일/.test(T));
await pg.click('nav [data-t=set]');const [dl]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=exp]')]);await pg.waitForTimeout(500);
await pg.click('nav [data-t=cls]');if(await pg.$('[data-act=alMore]')&&/나머지/.test(await pg.innerText('#main')))await pg.click('[data-act=alMore]');T=await pg.innerText('#main');ck('백업 받으면 알림 사라짐',!/백업 파일을 받은 적|마지막 백업 후/.test(T));
// 성과 이미지
await E(()=>{__app.D.ui.tab='mem';__app.D.ui.mview='a';__app.D.ui.msub='rep';__app.render()});
await pg.click('[data-act=repImg][data-id=a]');await pg.waitForTimeout(300);
const im=await E(()=>{const i=document.querySelector('#mb img');return i&&{w:i.naturalWidth,h:i.naturalHeight,len:i.src.length}});
ck('성과 이미지 생성(1080폭)',im&&im.w===1080&&im.h>=700&&im.len>20000,im);
await pg.screenshot({path:'s15_img.png'});
const [d2]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=repSave]')]);ck('이미지 저장 파일명',/성과요약_빠른회원/.test(d2.suggestedFilename()),d2.suggestedFilename());
ck('오류 없음',errs.length===0,errs);console.log(fails?'FAILS '+fails:'ALL OK');await b.close()})();

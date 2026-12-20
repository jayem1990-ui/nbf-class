const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');
let T=await pg.innerText('#main');ck('졸업 점검 카드',/구글 시트 졸업 점검/.test(T)&&/아직 \d+가지가 남았어요/.test(T));
await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
ck('DB 불러오면 첫 항목 통과',/✅\s*운동DB·루틴이 앱에 있다/.test((await pg.innerText('#main')).replace(/\n/g,' ')));
await E(()=>{const D=__app.D,t=new Date();D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});
 for(let i=0;i<7;i++){const d=new Date(t.getTime()-i*864e5).toISOString().slice(0,10);D.sessions.push({id:'s'+i,mid:'a',date:d,ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'',post:'',note:'',hwd:'',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'40',reps:'10',rir:'2'}]})}__app.render()});
await pg.click('[data-act=gStart]');ck('병행 시작일 기록',await E(()=>!!__app.D.cfg.grad.start));
await pg.click('[data-act=gCmp]');T=await pg.innerText('#mb');ck('대조 화면: 볼륨 1,200·1RM 56',/본운동 총 볼륨\s*1,200/.test(T)&&/\t56/.test(T)&&/랫풀다운/.test(T),T.slice(0,200));
await pg.click('[data-act=mclose]');
await E(()=>{__app.D.cfg.grad.start=new Date(Date.now()-15*864e5).toISOString().slice(0,10);__app.localStorage;__app.render()});
for(const k of ['cmp','rst','ro'])await pg.click(`[data-k=${k}]`);
await E(()=>{localStorage.setItem('nbfc_lastbk',String(Date.now()));__app.D.cfg.syncToken='x';__app.render()});
T=await pg.innerText('#main');console.log(T.match(/구글 시트 졸업 점검[\s\S]{0,300}/)[0].replace(/\n/g,' | '));
ck('수동 체크 저장',await E(()=>__app.D.cfg.grad.chk.cmp&&__app.D.cfg.grad.chk.rst&&__app.D.cfg.grad.chk.ro));
ck('DB 텍스트 유출 없음',!/"c":"/.test(await pg.content()));
console.log('errors',errs,'fails',fails);await b.close()})()

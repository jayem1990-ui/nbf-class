const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await pg.click('nav [data-t=cls]');let T=await pg.innerText('#main');
ck('새 사용자: 시작 가이드 1/5',/시작 가이드\s*1\/5/.test(T)&&/2\. 회원 등록하기/.test(T));
await pg.click('[data-act=gGo][data-t=mem]');await pg.waitForTimeout(300);
ck('회원 등록 버튼 → 회원 탭 + 바로 상담카드',await E(()=>__app.D.ui.tab==='mem'&&__app.D.ui.msub==='card')&&/PAR-Q/.test(await pg.innerText('#main')));await E(()=>{__app.D.ui.mview='';__app.render()});
await E(()=>{const D=__app.D;document.querySelector('#modal').classList.remove('on');D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});D.ui.tab='cls';__app.render()});
T=await pg.innerText('#main');ck('회원 등록하면 2/5',/시작 가이드\s*2\/5/.test(T)&&/3\. 첫 수업 기록/.test(T));
await E(()=>{const D=__app.D;D.sessions.push({id:'s1',mid:'a',date:'2026-12-01',ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'',post:'',note:'',hwd:'',hwf:'',ph:[],hw:[],items:[]});__app.render()});
T=await pg.innerText('#main');ck('첫 수업 기록하면 3/5',/시작 가이드\s*3\/5/.test(T)&&/4\. 수업 정리 이미지/.test(T));
await pg.click('[data-act=gHide]');ck('숨기기',!/시작 가이드/.test(await pg.innerText('#main')));
await pg.click('nav [data-t=set]');await pg.click('[data-act=gMap]');ck('기능 지도 모달',/수업 탭[\s\S]*설정/.test(await pg.innerText('#mb')));await pg.click('[data-act=mclose]');
await pg.click('[data-act=gShow]');ck('다시 켜기',/시작 가이드/.test(await pg.innerText('#main')));
// 기존 사용자: 수업 3회 이상이면 처음부터 숨김
await E(()=>{const D=__app.D;D.cfg.guide=undefined;for(let i=2;i<5;i++)D.sessions.push({...D.sessions[0],id:'s'+i});__app.render()});
ck('기존 사용자는 가이드 숨김',!/시작 가이드/.test(await pg.innerText('#main')));
console.log('errors',errs,'fails',fails);await b.close()})()

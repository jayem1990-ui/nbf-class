// 연동 테스트: Apps Script와 같은 규칙의 가짜 서버로 기기 2대를 흉내
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();let fails=0;const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
const store={data:{rev:0,data:null},db:{rev:0,data:null}};let TOKEN='',calls=[],VER=1;const photos={};
const handler=async route=>{const req=JSON.parse(route.request().postData());let res;calls.push(req.action+(req.key?':'+req.key:''));
  if(req.token!==TOKEN)res={ok:false,error:'auth'};else if(req.action==='ping')res=VER>1?{ok:true,v:VER}:{ok:true};
  else if(/^ph/.test(req.action)){if(VER<2)res={ok:false,error:'unknown action'};else if(req.action==='phput'){photos[req.id]=req.data;res={ok:true}}else if(req.action==='phget')res={ok:true,data:photos[req.id]||null};else if(req.action==='phdel'){(req.ids||[]).forEach(i=>delete photos[i]);res={ok:true}}}
  else if(req.action==='get'){res=VER>1?{ok:true,v:VER}:{ok:true};for(const k of ['data','db']){res[k]={rev:store[k].rev,updated:store[k].updated||''};if(store[k].rev!==Number((req.have||{})[k]))res[k].data=store[k].data}}
  else if(req.action==='put'){const cur=store[req.key];if(Number(req.baseRev)!==cur.rev&&!req.force)res={ok:false,conflict:true,rev:cur.rev};else{store[req.key]={rev:cur.rev+1,updated:new Date().toISOString(),data:req.data};res={ok:true,rev:cur.rev+1}}}
  await route.fulfill({contentType:'application/json',body:JSON.stringify(res)})};
const mk=async()=>{const cx=await b.newContext({viewport:{width:390,height:844}});const pg=await cx.newPage();pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));pg.on('dialog',d=>d.accept());await cx.route('https://script.google.com/**',handler);await cx.grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{});await pg.goto('file:///home/user/nbf-class/index.html');return pg};
const URL_='https://script.google.com/macros/s/TEST/exec';
const A=await mk(),B=await mk();
// 기기 A: DB 불러오기 → 스크립트 만들기 → 연결
await A.click('nav [data-t=set]');await A.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await A.waitForTimeout(300);
await A.click('summary:has-text("처음 설정하기")');await A.click('[data-act=syncScript]');TOKEN=await A.evaluate(()=>__app.SY.token);
const sc=await A.evaluate(()=>__app.scriptText(__app.SY.token));require('fs').writeFileSync('gas_check.js',sc.replace('const TOKEN','var TOKEN'));
ck('토큰 생성(36자)',TOKEN.length===24,TOKEN.length);
await A.fill('#sy_url',URL_);await A.click('[data-act=syncConnect]');await A.waitForTimeout(800);
ck('A 연결 + DB 올라감',store.db.rev===1&&store.db.data.ex.length===303,[store.db.rev,calls]);
// A에서 회원·수업 작성
await A.evaluate(()=>{__app.D.members.push({id:'m1',name:'테스트회원',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10'});__app.render()});
await A.evaluate(()=>__app.startSess('m1','[교정] 상부교차 A','2026-12-10'));await A.waitForTimeout(4200);
ck('A 기록 자동 업로드',store.data.rev>=1&&store.data.data.members.length===1&&store.data.data.sessions.length===1,store.data.rev);
ck('업로드에 ui·접속정보 없음',!JSON.stringify(store.data.data).includes('TEST/exec')&&!('ui' in store.data.data)&&!('db' in store.data.data));
// 기기 B: 연결 코드로 연결 → DB와 기록 내려받기
const code=await A.evaluate(()=>'NBC1.'+btoa(unescape(encodeURIComponent(JSON.stringify({u:__app.SY.url,t:__app.SY.token})))));
ck('B 처음엔 DB 없음',await B.evaluate(()=>__app.DB().ex.length===0));
await B.click('nav [data-t=set]');await B.fill('#sy_code',code);await B.click('[data-act=syncConnect]');await B.waitForTimeout(900);
ck('B가 DB·기록 받음',await B.evaluate(()=>__app.DB().ex.length===303&&__app.DB().routines.length===32&&__app.D.members.length===1&&__app.D.sessions.length===1));
// B에서 수정 → A가 받음
await B.evaluate(()=>{__app.D.sessions[0].pre='5';__app.D.sessions[0].post='3';__app.render()});await B.waitForTimeout(4200);
await A.evaluate(()=>__app.pull());await A.waitForTimeout(600);
ck('B 수정 → A 반영',await A.evaluate(()=>__app.D.sessions[0].pre==='5'&&__app.D.sessions[0].post==='3'));
// B에서 운동DB 편집 → A가 받음 (기록 rev는 그대로)
const dr=store.data.rev;await B.evaluate(()=>{const d=JSON.parse(JSON.stringify(__app.DB()));d.ex[0].a='테스트별칭';__app.D.db=d;__app.render()});await B.waitForTimeout(4200);
await A.evaluate(()=>__app.pull());await A.waitForTimeout(600);
ck('DB 편집 동기화',store.db.rev===2&&store.data.rev===dr&&await A.evaluate(()=>__app.DB().ex[0].a==='테스트별칭'),[store.db.rev,store.data.rev]);
// 충돌: 둘 다 수정
await A.evaluate(()=>{__app.D.sessions[0].note='A에서 수정';__app.render()});await A.waitForTimeout(4200);
await B.evaluate(()=>{__app.D.sessions[0].note='B에서 수정';__app.render()});await B.waitForTimeout(4500);
ck('충돌 안내창',/두 기기의 내용이 달라요/.test(await B.innerText('#modal')));await B.screenshot({path:'s6_conf.png'});
await B.click('[data-act=syncTake]');await B.waitForTimeout(300);ck('받기 선택 → A 내용',await B.evaluate(()=>__app.D.sessions[0].note==='A에서 수정'));
await A.evaluate(()=>{__app.D.sessions[0].note='A 재수정';__app.render()});await A.waitForTimeout(4200);await B.evaluate(()=>{__app.D.sessions[0].note='B 재수정';__app.render()});await B.waitForTimeout(4500);await B.click('[data-act=syncForce]');await B.waitForTimeout(700);
ck('덮어쓰기 선택 → B 내용이 서버에',store.data.data.sessions[0].note==='B 재수정');
// 사진: 옛 스크립트(v1)에서는 안내만, v2로 올리면 동기화
await A.evaluate(()=>__app.pull());await A.waitForTimeout(700);await A.evaluate(()=>{__app.D.ui.sid=__app.D.sessions[0].id;__app.D.ui.tab='cls';__app.render()});
await A.click('[data-act=phAdd]');await A.setInputFiles('#phf','/home/user/nbf-class/icon-512.png');await A.waitForTimeout(4500);
ck('v1 스크립트: 사진 안 올라감 + 안내',Object.keys(photos).length===0&&await A.evaluate(()=>__app.D.sessions[0].ph.length===1));
await A.evaluate(()=>{__app.D.ui.sid='';__app.D.ui.tab='set';__app.render()});ck('업데이트 안내 표시',/사진 동기화를 켜려면 스크립트를 한 번 업데이트/.test(await A.innerText('#main')));
VER=2;await A.click('[data-act=syncNow]');await A.waitForTimeout(1500);
ck('v2: A 사진 업로드',Object.keys(photos).length===1&&/^data:image\/jpeg;base64,/.test(Object.values(photos)[0]),Object.keys(photos).length);
ck('안내 사라짐',!/사진 동기화를 켜려면/.test(await A.innerText('#main')));
await B.evaluate(()=>__app.pull());await B.waitForTimeout(1500);
ck('B가 사진 받음',await B.evaluate(async()=>{const id=__app.D.sessions[0].ph[0];return !!id&&!!(await __app.IDB.get(id))}));
await B.evaluate(()=>{__app.D.ui.sid=__app.D.sessions[0].id;__app.D.ui.tab='cls';__app.render()});await B.waitForTimeout(400);
ck('B 화면에 사진 표시',await B.evaluate(()=>{const im=document.querySelector('img[data-ph]');return !!im&&im.src.startsWith('data:image')}));
await B.click('[data-act=phDel]');await B.waitForTimeout(4800);ck('B에서 삭제 → 드라이브에서도 삭제',Object.keys(photos).length===0,Object.keys(photos).length);
await B.evaluate(()=>{__app.D.ui.sid='';__app.render()});
// 잘못된 토큰
const C=await mk();await C.click('nav [data-t=set]');await C.fill('#sy_code','NBC1.'+Buffer.from(JSON.stringify({u:URL_,t:'wrong'})).toString('base64'));await C.click('[data-act=syncConnect]');await C.waitForTimeout(500);
ck('틀린 토큰 거부',/토큰이 달라요/.test(await C.innerText('#syres'))&&await C.evaluate(()=>!__app.SY.url));
// 새로고침 후 유지 + 해제
await A.reload();await A.waitForTimeout(800);await A.evaluate(()=>__app.pull());await A.waitForTimeout(600);ck('새로고침 후 연결 유지',await A.evaluate(()=>!!__app.SY.url&&__app.D.sessions[0].note==='B 재수정'&&__app.D.sessions[0].ph.length===0));
await A.click('nav [data-t=set]');await A.screenshot({path:'s6_set.png',fullPage:true});
console.log('errors',A.errs,B.errs,C.errs,'fails',fails);await b.close()})();

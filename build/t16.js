const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},acceptDownloads:true});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
const td=new Date().toISOString().slice(0,10);const add=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const URL='https://script.google.com/macros/s/CENTERFAKE/exec';
const center={members:[{id:'c1',name:'김철수',status:'진행중',baseRemain:5,baseDate:'2020-01-01'}],passes:[],lessons:[],
 leads:[{id:'x1',name:'문의A',status:'체험 예약',when:td,next:'',phone:'010-9999-8888',memo:'비밀'},{id:'x2',name:'문의B',status:'체험 완료',when:add(-3),next:''},{id:'x3',name:'문의C',status:'상담 중',next:add(-2),prob:'높음'},{id:'x4',name:'끝난D',status:'등록 완료',next:add(-5)},{id:'x5',name:'먼미래E',status:'상담 중',next:add(9)}]};
await ctx.route('https://script.google.com/**',async r=>{const body=JSON.parse(r.request().postData()||'{}');r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(body.token==='TK'?{ok:true,rev:1,data:center}:{ok:false,error:'auth'})})});
await pg.goto('file:///home/user/nbf-class/index.html');await pg.evaluate(()=>{__app.D.ui.tdOpen=true});
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
// 사진 2장 + 수업
await E(async()=>{const D=__app.D;const mkp=(col)=>{const c=document.createElement('canvas');c.width=300;c.height=400;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,300,400);x.fillStyle='#fff';x.fillRect(100,100,100,200);return c.toDataURL('image/jpeg',.8)};
 const t0=(Date.now()-60*864e5).toString(36)+'abcd',t1=Date.now().toString(36)+'wxyz';await __app.IDB.put('p_'+t0,mkp('#789'));await __app.IDB.put('p_'+t1,mkp('#987'));
 D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01',ph:{card:['p_'+t0],rv:['p_'+t1]},card:{f:{}}},{id:'n',name:'동의안함',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',ph:{card:['p_'+t0],rv:['p_'+t1]},card:{f:{cons:'아니오'}}});
 D.sessions.push({id:'s1',mid:'a',date:new Date().toISOString().slice(0,10),ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'3',post:'2',note:'',hwd:'',hwf:'주3회',ph:[],hw:[{n:'버드독',set:'2',reps:'10'}],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'30',reps:'12',rir:'2',t:'',int:'',done:'',memo:''}]});__app.render()});
// 전후 사진
await E(()=>{const D=__app.D;D.ui.tab='mem';D.ui.mview='a';D.ui.msub='rep';__app.render()});
await pg.click('[data-act=baOpen][data-id=a]');await pg.waitForTimeout(500);
ck('사진첩 형태: 썸네일 2장·BEFORE/AFTER 칸',await E(()=>document.querySelectorAll('[data-act=baPick]').length===2&&document.querySelectorAll('[data-act=baSlot]').length===2));
await pg.click('[data-act=baSlot][data-k=a]');await pg.click('[data-act=baPick][data-i="0"]');await pg.waitForTimeout(200);
ck('칸을 누르고 사진을 누르면 그 칸에 들어감',await E(()=>/AFTER[\s\S]*· A/.test(document.querySelector('#mb').innerText)||document.querySelectorAll('[data-act=baSlot] img').length===2));
await pg.click('[data-act=baPick][data-i="1"]');await pg.waitForTimeout(200);await pg.click('[data-act=baSlot][data-k=b]');await pg.click('[data-act=baPick][data-i="0"]');await pg.click('[data-act=baSlot][data-k=a]');await pg.click('[data-act=baPick][data-i="1"]');await pg.waitForTimeout(200);
ck('사진 추가 버튼(사진첩·카메라)',await E(()=>!!document.querySelector('[data-act=phAdd][data-t^="r:"]')));
ck('썸네일 사진이 실제로 뜸',await E(()=>[...document.querySelectorAll('[data-act=baPick] img')].every(i=>i.src.startsWith('data:'))));
await pg.click('[data-act=baMake]');await pg.waitForTimeout(600);
const im=await E(()=>{const i=document.querySelector('#mb img');return i&&{w:i.naturalWidth,h:i.naturalHeight}});ck('전후 사진 이미지 생성',im&&im.w===1080&&im.h>=700,im);await pg.screenshot({path:'s16_ba.png'});
const [d1]=await Promise.all([pg.waitForEvent('download'),pg.click('[data-act=repSave]')]);ck('파일명',/김철수/.test(d1.suggestedFilename()),d1.suggestedFilename());
await pg.click('[data-act=mclose]');
// 동의 아니오 차단
await E(()=>{__app.A.baOpen({dataset:{id:'n'}})});await pg.waitForTimeout(200);ck('동의 아니오면 차단',!(await E(()=>document.querySelector('[data-act=baPick]'))));
// 성과 이미지에 전후 사진 포함
await pg.click('[data-act=repImg][data-id=a]');await pg.waitForTimeout(900);
let h1=await E(()=>document.querySelector('#mb img').naturalHeight);ck('성과 이미지(요약+사진+오늘 운동표) 생성',h1>1800,h1);
ck('오늘 수업이 있으면 운동표 기본 포함',await E(()=>[...document.querySelectorAll('#mb [data-act=gTog]')].filter(b=>/운동표/.test(b.textContent))[0].textContent.includes('✔')));
await pg.screenshot({path:'s16_all.png'});
await pg.click('[data-act=gTog][data-k=ph]');await pg.waitForTimeout(700);let h2=await E(()=>document.querySelector('#mb img').naturalHeight);ck('사진 빼기',h2<h1,[h1,h2]);
await pg.click('[data-act=gTog][data-k=wk]');await pg.waitForTimeout(700);let h3=await E(()=>document.querySelector('#mb img').naturalHeight);ck('운동표 빼기',h3<h2,[h2,h3]);
await pg.click('[data-act=gTog][data-k=sum]');await pg.waitForTimeout(700);let h4=await E(()=>document.querySelector('#mb img').naturalHeight);ck('모두 빼도 오류 없음',h4>=700,h4);await pg.click('[data-act=mclose]');
// 수업 정리 이미지
await E(()=>{const D=__app.D;D.ui.tab='cls';D.ui.sid='';__app.render()});
await E(()=>{__app.msgs; document.querySelector('#modal')});
await E(()=>{const D=__app.D;D.ui.sid='s1';D.ui.tab='cls';__app.render()});
ck('휴식 타이머 버튼이 수업 화면에서 보임',await E(()=>getComputedStyle(document.querySelector('#rest')).display!=='none'));
await pg.click('#rest .rp');await pg.click('[data-act=restGo][data-s="60"]');await pg.waitForTimeout(1200);
ck('타이머 카운트다운',/⏱ 0:5\d/.test(await pg.innerText('#rest .rp')),await pg.innerText('#rest .rp'));
await pg.click('#rest .rp');await pg.click('[data-act=restGo][data-s="0"]');ck('타이머 중지',/휴식/.test(await pg.innerText('#rest .rp')));
await E(()=>{const D=__app.D;D.ui.sid='';D.ui.tab='mem';D.ui.mview='';__app.render()});ck('수업 화면 밖에서는 타이머 숨김',await E(()=>getComputedStyle(document.querySelector('#rest')).display==='none'));
// 수업 정리 이미지 (메시지 창)
await E(()=>{const A=__app.A,D=__app.D;D.ui.tab='cls';D.ui.sid='s1';__app.render()});
const btn=await pg.$('[data-act=msg]');console.log('msg btn',!!btn);
await E(()=>{const m=__app.D.members.find(x=>x.id==='a'),s=__app.D.sessions[0];document.body.dataset.t='1';return 1});
await E(()=>{window.__mm=()=>0});
const hasLess=await E(()=>{const s=__app.D.sessions[0],m=__app.D.members.find(x=>x.id==='a');return typeof __app.msgs==='function'&&__app.msgs(m,s).length>0});ck('메시지 생성',hasLess);
await E(()=>{const evt=[...document.querySelectorAll('[data-act]')].map(e=>e.dataset.act).filter(a=>/msg/i.test(a));return evt});
await E(()=>{__app.A.lessImg({dataset:{id:'a',sid:'s1'}})});await pg.waitForTimeout(300);
const li=await E(()=>{const i=document.querySelector('#mb img');return i&&{w:i.naturalWidth,h:i.naturalHeight}});ck('수업 정리 이미지',li&&li.w===1080&&li.h>=700,li);await pg.screenshot({path:'s16_less.png'});await pg.click('[data-act=mclose]');
// 센터 연결 후 팔로업
await pg.click('nav [data-t=set]');await pg.fill('#cn_code','NBF1.'+Buffer.from(JSON.stringify({u:URL,t:'TK'})).toString('base64'));await pg.click('[data-act=cConnect]');await pg.waitForTimeout(700);await pg.click('[data-act=mclose]');
await E(()=>{const D=__app.D;D.ui.tab='cls';D.ui.sid='';__app.render()});const T=await pg.innerText('#main');
console.log(T.match(/신규 문의 팔로업[\s\S]{0,420}/)&&T.match(/신규 문의 팔로업[\s\S]{0,420}/)[0].replace(/\n/g,' | '));
ck('팔로업: 오늘 체험·연락 지남·체험 후',/문의A[\s\S]*오늘 체험/.test(T)&&/문의C[\s\S]*2일 지남/.test(T)&&/문의B[\s\S]*체험 후 3일/.test(T));
ck('등록 완료·먼 미래는 안 나옴',!/끝난D/.test(T)&&!/먼미래E/.test(T));
ck('전화번호·메모 저장 안 됨',!/010-9999|비밀/.test(await E(()=>localStorage.getItem('nbfc_center'))));
ck('오류 없음',errs.length===0,errs);console.log(fails?'FAILS '+fails:'ALL OK');await b.close()})();

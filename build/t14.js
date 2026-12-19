const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
const td=new Date().toISOString().slice(0,10),ym=td.slice(0,7);
const URL='https://script.google.com/macros/s/CENTERFAKE/exec';
const center={members:[{id:'c1',name:'김철수',phone:'010-1111-2222',status:'진행중',baseRemain:2,baseDate:'2020-01-01',adj:0,memo:'비밀메모'},{id:'c2',name:'이영희',phone:'010',status:'진행중'},{id:'c3',name:'박동명',status:'진행중'},{id:'c4',name:'박 동명',status:'진행중'},{id:'c5',name:'센터전용',status:'진행중'},{id:'c6',name:'끝난분',status:'종료',baseRemain:0,baseDate:'2020-01-01'}],
 passes:[{id:'p1',mids:['c1'],date:ym+'-01',count:10,amount:500000},{id:'p0',mids:['c1'],date:'2025-01-01',count:10,amount:1,hist:true},{id:'p2',mids:['c2'],date:'2025-01-05',count:20,amount:9},{id:'p3',mids:['c2'],date:ym+'-02',count:20,amount:9}],
 lessons:[{id:'l1',date:ym+'-03',start:'10:00',mids:['c1'],state:'done'},{id:'l2',date:ym+'-04',start:'10:00',mids:['c1'],state:'done'},{id:'l3',date:td,start:'14:00',mids:['c1'],state:'booked'},{id:'l4',date:td,start:'15:00',mids:['c5'],state:'booked'},{id:'l5',date:'2020-01-01',start:'10:00',mids:['c1'],state:'done'}]};
let posts=[];
await ctx.route('https://script.google.com/**',async r=>{const body=JSON.parse(r.request().postData()||'{}');posts.push(body);
 if(body.token!=='TK')return r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ok:false,error:'auth'})});
 r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,rev:3,data:center})})});
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(()=>{const D=__app.D;D.members.push({id:'m1',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'30',created:'2025-01-01'},{id:'m2',name:'이영희',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:'2025-01-01'},{id:'m3',name:'박동명',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:'2025-01-01'},{id:'m4',name:'혼자회원',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'5',created:'2025-01-01'});__app.render()});
await pg.click('nav [data-t=set]');
let T=await pg.innerText('#main');ck('설정에 센터 앱 연결 카드',/센터 앱 연결/.test(T)&&/NBF1/.test(await pg.innerHTML('#main')));
// 잘못된 코드
await pg.fill('#cn_code','엉터리');await pg.click('[data-act=cConnect]');ck('엉터리 코드 거부',/읽지 못했어요/.test(await pg.innerText('#cnres')));
// 잘못된 토큰
const code=t=>'NBF1.'+Buffer.from(JSON.stringify({u:URL,t})).toString('base64');
await pg.fill('#cn_code',code('BAD'));await pg.click('[data-act=cConnect]');await pg.waitForTimeout(500);
ck('틀린 토큰이면 연결 안 됨',await E(()=>!localStorage.getItem('nbfc_center')||!JSON.parse(localStorage.getItem('nbfc_center')).u));
// 정상
await pg.fill('#cn_code',code('TK')+' ');await pg.click('[data-act=cConnect]');await pg.waitForTimeout(700);
ck('센터 요청은 get만(쓰기 없음)',posts.length>0&&posts.every(p=>p.action==='get'),posts.map(p=>p.action));
const raw=await E(()=>localStorage.getItem('nbfc_center'));
ck('전화번호·금액·메모는 저장 안 됨',!/비밀메모|500000|amount|phone|memo|010-/.test(raw),raw.slice(0,300));
ck('짝 맞추기 창 열림',/회원 짝 맞추기/.test(await pg.innerText('#mt')));
const sels=await E(()=>[...document.querySelectorAll('.pairsel')].map(s=>[s.dataset.id,s.value]));
ck('이름 같으면 자동 선택·동명이인은 비움·없는 이름은 비움',JSON.stringify(sels)===JSON.stringify([['m1','c1'],['m2','c2'],['m3',''],['m4','']]),sels);
ck('센터에만 있는 회원 목록(종료 제외)',/센터전용/.test(await pg.innerText('#mb'))&&!/끝난분[^\n]*\n[^\n]*남은/.test(await pg.innerText('#mb')));
await pg.click('[data-act=cPairSave]');await pg.waitForTimeout(200);
ck('연결 저장(cid)',await E(()=>{const D=__app.D;return D.members.find(m=>m.id==='m1').cid==='c1'&&D.members.find(m=>m.id==='m2').cid==='c2'&&!D.members.find(m=>m.id==='m3').cid}));
// 남은 횟수: c1 = 2 + 10(hist 제외) − 완료 2(2020-01-01 이전 제외: baseDate 같은날 포함 → 3) 
const rem1=await E(()=>__app.remain(__app.D.members.find(m=>m.id==='m1')));
ck('남은 횟수 = 센터 계산식(2+10-3=9)',rem1===9,rem1);
ck('연결 안 한 회원은 기존 방식',await E(()=>__app.remain(__app.D.members.find(m=>m.id==='m4')))===5);
// 동명이인 수동 연결 + 중복 연결 거부
await pg.click('[data-act=cPair]');
await pg.selectOption('.pairsel[data-id=m3]','c3');await pg.selectOption('.pairsel[data-id=m4]','c3');await pg.click('[data-act=cPairSave]');
ck('같은 센터 회원 중복 연결 막힘',await E(()=>!__app.D.members.find(m=>m.id==='m3').cid));
await pg.selectOption('.pairsel[data-id=m4]','');await pg.click('[data-act=cPairSave]');await pg.waitForTimeout(200);
ck('동명이인 수동 연결',await E(()=>__app.D.members.find(m=>m.id==='m3').cid==='c3'));
// 센터에만 있는 회원 추가
await pg.click('[data-act=cPair]');await pg.click('[data-act=cAdd][data-cid=c5]');await pg.waitForTimeout(200);
ck('수업노트에 추가',await E(()=>{const m=__app.D.members.find(x=>x.cid==='c5');return m&&m.name==='센터전용'}));
await pg.click('[data-act=mclose]');
// 홈: 오늘 수업 예정, 재등록 카드
await pg.click('nav [data-t=cls]');T=await pg.innerText('#main');
ck('오늘 수업 예정 버튼(연결된 회원)',/14:00 김철수/.test(T)&&/15:00 센터전용/.test(T),T.match(/오늘 센터 앱[\s\S]{0,80}/)&&T.match(/오늘 센터 앱[\s\S]{0,80}/)[0]);
await pg.click('[data-act=cPick][data-id=m1]');ck('예정 버튼 → 회원 선택',await E(()=>__app.D.ui.mid==='m1'));
// 월간: 신규/재등록 (김철수 첫 결제는 2025... hist 제외 → 이번달 첫 결제 = 신규, 이영희 이번달 두번째 = 재등록)
const mo=await pg.innerText('#main');ck('월간 재등록 1건(이영희)',/재등록 완료\s*\n?\s*1건/.test(mo),mo.match(/재등록 완료[\s\S]{0,20}/)&&mo.match(/재등록 완료[\s\S]{0,20}/)[0]);
// 재등록 완료 버튼: 연결 회원은 안 건드림
await E(()=>{__app.D.members.find(m=>m.id==='m1').total='30';});
await E(()=>__app.A.rrDone({dataset:{id:'m1'}}));ck('연결 회원은 총 횟수 안 바뀜',await E(()=>__app.D.members.find(m=>m.id==='m1').total==='30'&&!(__app.D.members.find(m=>m.id==='m1').renew||[]).length));
// 메시지
await E(()=>__app.A.rrMsg({dataset:{id:'m1'}}));const mt=await pg.innerText('#mb');ck('재등록 메시지: 센터 기준 남은 횟수',/현재 9회 남았습니다/.test(mt),mt.slice(0,100));await pg.click('[data-act=mclose]');
// 수업노트 기록은 그대로
ck('수업노트 기록 변경 없음',await E(()=>__app.D.sessions.length)===0);
// 해제
await pg.click('nav [data-t=set]');await pg.click('[data-act=cOff]');await pg.waitForTimeout(200);
ck('해제하면 기존 방식으로 복귀',await E(()=>__app.remain(__app.D.members.find(m=>m.id==='m1')))===30);
ck('오류 없음',errs.length===0,errs);console.log(fails?'FAILS '+fails:'ALL OK');await b.close()})();

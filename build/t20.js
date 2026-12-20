const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
const td=new Date().toISOString().slice(0,10),tm=(()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)})(),ym=td.slice(0,7);
const URL='https://script.google.com/macros/s/CENTERFAKE/exec';
const center={members:[{id:'c1',name:'김철수',status:'진행중',baseRemain:3,baseDate:'2020-01-01'},{id:'c2',name:'이영희',status:'진행중',baseRemain:20,baseDate:'2020-01-01'},{id:'c9',name:'짝없음',status:'진행중',baseRemain:5,baseDate:'2020-01-01'}],passes:[],leads:[],
 lessons:[{id:'l1',date:td,start:'10:00',mids:['c1'],state:'booked'},{id:'l2',date:td,start:'15:30',mids:['c9'],state:'booked'},{id:'l3',date:td,start:'09:00',mids:['c2'],state:'booked'},{id:'l4',date:tm,start:'11:00',mids:['c1'],state:'booked'}]};
await ctx.route('https://script.google.com/**',async r=>{const body=JSON.parse(r.request().postData()||'{}');r.fulfill({status:200,contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(body.token==='TK'?{ok:true,rev:1,data:center}:{ok:false,error:'auth'})})});
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(async()=>{const D=__app.D;const mkp=col=>{const c=document.createElement('canvas');c.width=300;c.height=400;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,300,400);x.fillStyle='#fff';x.fillRect(100,100,100,200);return c.toDataURL('image/jpeg',.8)};
 const t0=(Date.now()-60*864e5).toString(36)+'abcd',t1=Date.now().toString(36)+'wxyz';await __app.IDB.put('p_'+t0,mkp('#789'));await __app.IDB.put('p_'+t1,mkp('#987'));
 const mm=(id,name,x)=>Object.assign({id,name,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'},x||{});
 D.members.push(mm('a','김철수',{ph:{card:['p_'+t0],rv:['p_'+t1]},card:{f:{cons:'예'}}}),mm('b','이영희'));
 const mk=(mid,date)=>D.sessions.push({id:mid+date,mid,date,ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'3',post:'4',note:'',hwd:'✕ 안함',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'30',reps:'12',rir:'2',t:'',int:'',done:'',memo:''}]});
 mk('a','2026-12-10');mk('b','2026-12-12');__app.render()});
// 일정표: 센터 연결 전 안내
await pg.click('nav [data-t=cls]');ck('연결 전엔 안내 문구',/센터 앱을 연결하면 오늘·내일 수업 일정/.test(await pg.innerText('#main')));
await pg.click('nav [data-t=set]');await pg.fill('#cn_code','NBF1.'+Buffer.from(JSON.stringify({u:URL,t:'TK'})).toString('base64'));await pg.click('[data-act=cConnect]');await pg.waitForTimeout(700);
await E(()=>{const D=__app.D;D.members.find(m=>m.id==='a').cid='c1';D.members.find(m=>m.id==='b').cid='c2';__app.render()});await pg.click('[data-act=mclose]');
await pg.click('nav [data-t=cls]');let T=await pg.innerText('#main');console.log(T.match(/오늘 수업 일정[\s\S]{0,420}/)[0].replace(/\n/g,' | '));
ck('시간순(09:00 이영희 → 10:00 김철수)',T.indexOf('09:00')>0&&T.indexOf('09:00')<T.indexOf('10:00')&&/09:00\s*이영희/.test(T.replace(/\n/g,' '))&&/10:00\s*김철수/.test(T.replace(/\n/g,' ')));
ck('남은 횟수·통증↑·과제 ✕ 표시',/남은 3회/.test(T)&&/남은 20회/.test(T)&&/통증↑/.test(T)&&/과제 ✕/.test(T));
ck('짝 안 맞는 회원은 안내',/짝이 안 맞아요/.test(T));
ck('내일 수업 + 리마인드 버튼',/내일 수업 1건[\s\S]{0,40}11:00 김철수/.test(T)&&!!(await pg.$('[data-act=remMsg][data-id=a]')));
await pg.click('[data-act=remMsg][data-id=a]');ck('리마인드 문구',/내일 수업 안내드려요/.test(await pg.innerText('#mb')));await pg.click('[data-act=mclose]');
await pg.click('[data-act=startFor][data-id=a]');ck('시작 버튼 → 회원 선택',await E(()=>__app.D.ui.mid==='a'));
// 가이드선
await E(()=>{const D=__app.D;D.ui.tab='mem';D.ui.mview='a';D.ui.msub='rep';__app.render()});
await pg.click('[data-act=repImg][data-id=a]');await pg.waitForTimeout(900);
const u0=await E(()=>document.querySelector('#mb img').src);ck('가이드선 버튼 있음(기본 없음)',/가이드선 없음/.test(await pg.innerText('#mb')));
await pg.click('[data-act=gGuide]');await pg.waitForTimeout(800);const u1=await E(()=>document.querySelector('#mb img').src);ck('세로선을 켜면 이미지가 달라짐',u1!==u0&&/세로 중심선/.test(await pg.innerText('#mb')));
await pg.click('[data-act=gGuide]');await pg.waitForTimeout(800);const u2=await E(()=>document.querySelector('#mb img').src);ck('격자선은 또 다름',u2!==u1&&/격자선/.test(await pg.innerText('#mb')));
await pg.click('[data-act=gGuide]');await pg.waitForTimeout(800);ck('한 바퀴 돌면 원래대로',await E(()=>document.querySelector('#mb img').src)===u0);
await pg.click('[data-act=mclose]');
// 슬라이더
await E(()=>__app.A.baOpen({dataset:{id:'a'}}));await pg.waitForTimeout(300);
await pg.click('[data-act=baSlide]');await pg.waitForTimeout(500);
ck('슬라이더 화면(사진 2장·BEFORE/AFTER 표시)',await E(()=>document.querySelectorAll('#bsw img').length===2)&&/BEFORE[\s\S]*AFTER/.test(await pg.innerText('#mb')));
await pg.evaluate(()=>{const r=document.querySelector('#bsR');r.value=80;r.dispatchEvent(new Event('input',{bubbles:true}))});
ck('막대를 움직이면 겹침 위치가 바뀜',await E(()=>document.querySelector('#bsTop').style.clipPath.includes('20%')&&document.querySelector('#bsLine').style.left==='80%'));
await pg.selectOption('#bsGs','grid');ck('슬라이더 가이드선',await E(()=>document.querySelector('#bsG').style.background.includes('gradient')));
await pg.screenshot({path:'s20_slide.png'});await pg.click('#mb [data-act=baOpen]');await pg.waitForTimeout(300);ck('다시 고르기로 돌아가도 선택 유지',await E(()=>document.querySelectorAll('[data-act=baPick]').length===2));
ck('오류 없음',errs.length===0,errs);console.log(fails?'FAILS '+fails:'ALL OK');await b.close()})();

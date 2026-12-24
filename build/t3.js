const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});pg.on('dialog',d=>d.accept());
await pg.goto('file:///home/user/nbf-class/index.html');await pg.evaluate(()=>{__app.D.ui.tdOpen=true});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
const E=f=>pg.evaluate(f);
ck('공개 파일에 운동DB 없음',await E(()=>__app.DB().ex.length===0)&&/운동DB가 아직 없어요/.test(await pg.innerText('#main')));
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(300);ck('운동DB 파일 불러오기',await E(()=>__app.DB().ex.length===303&&__app.DB().routines.length===32));
// 회원 등록 (가짜 표본)
await pg.click('nav [data-t=mem]');await pg.click('[data-act=memNew]');await pg.fill('#main input[data-f=name]','테스트회원');await pg.keyboard.press('Tab');await pg.evaluate(()=>{const m=__app.D.members[__app.D.members.length-1];m.total='24';m.age='40';__app.render()});
ck('회원 등록→상담카드',await E(()=>__app.D.members.length===1&&__app.D.ui.msub==='card'));
// 상담카드 입력 → 자동 태그
await E(()=>{const D=__app.D;(D.ui.cs=D.ui.cs||{})[D.members[0].id]='all';__app.render()}); // 칸 버튼으로 나뉜 상담카드를 한 번에 펼침
const setSel=async(k,v)=>pg.selectOption(`#main select[data-f="${k}"]`,v);
await setSel('b0_1','거북목 중등도');await setSel('b2_2',{index:2});await pg.click('#main .nrs [data-f=q3][data-v="6"]');
await pg.fill('#main input[data-f=q1]','허리 디스크, 무릎 연골');await setSel('p0','예');await setSel('cons','아니오');await setSel('m3_l','단축');await setSel('b6_1','전방경사');
let t=await E(()=>__app.tg(__app.D.members[0]));
ck('자동 체형 태그',['거북목','견갑불안정','골반전방경사','고관절굴곡근단축'].every(x=>t.ab.includes(x)),t.ab);
ck('자동 주의 대상',['허리','무릎','심혈관'].every(x=>t.ac.includes(x))&&!t.ac.includes('목'),t.ac);
ck('카드 경고·태그 표시',/PAR-Q 주의 1건/.test(await pg.innerText('#cwarn'))&&/동의 미확인/.test(await pg.innerText('#cwarn'))&&/거북목/.test(await pg.innerText('#ctags')));
await pg.click('[data-act=rerender]');await pg.screenshot({path:'s3_card.png',fullPage:true});
// 수동 태그 추가
await pg.click('[data-act=msub][data-v=sum]');await pg.click('#main .chip:text-is("균형")');
ck('직접 추가 태그 합쳐짐',await E(()=>__app.tg(__app.D.members[0]).b.includes('균형')));
const sumTxt=await pg.innerText('#main');ck('추천 TOP3·추천운동 표시',/루틴 추천 TOP 3/.test(sumTxt)&&/① 릴리즈/.test(sumTxt)&&/🟢 남은 24회/.test(sumTxt));
await pg.screenshot({path:'s3_sum.png',fullPage:true});
// 루틴 규칙
const r=await E(()=>{const d=__app.DB(),m=__app.D.members[0];const o={};d.routines.forEach(x=>o[x.name]=__app.estMin(x.items));const rk=__app.rtRank(m);return {o,top:rk.slice(0,3).map(x=>[x.name,x.score,x.memo]),sorted:rk.every((x,i)=>!i||rk[i-1].score>=x.score)}});
console.log(Object.entries(r.o).slice(0,6));ck('예상 시간 5분 단위',Object.values(r.o).every(v=>v%5===0&&v>0));ck('추천 정렬',r.sorted,r.top);
ck('재활 +10',r.top.some(x=>/^\[재활\]/.test(x[0])&&/재활 전용/.test(x[2])));
// 수업 1: 루틴으로 시작
await pg.click('[data-act=startFor]');await pg.selectOption('#srt','[재활] 무릎·다이어트 A');await pg.fill('#sdate','2026-12-01');await pg.click('[data-act=start]');
let s=await E(()=>{const s=__app.D.sessions[0];return {n:s.items.length,hw:s.hw.length,cue:!!s.hw[0].cue,t:s.items[0].t}});ck('수업 생성',s.n===13&&s.hw===3&&s.cue,s);
const ed=await pg.innerText('#main');ck('배지·심박',/1회차/.test(ed)&&/PAR-Q 주의/.test(ed)&&/최대심박수 180/.test(ed)&&/🚫 회원 주의 운동/.test(ed));
await pg.fill('#main input[data-f=rhr]','60');await pg.dispatchEvent('#main input[data-f=rhr]','change');
ck('카보넨 구간',/108/.test(await pg.innerText('.zn'))&&/168/.test(await pg.innerText('.zn')),await pg.innerText('.zn'));
const ix=await E(()=>__app.D.sessions[0].items.findIndex(i=>i.sec==='본운동'));
const fillMain=async(i,set,kg,reps,rir)=>{{const q=`.it:has(#calc${i}) button[data-f=set][data-v="${set}"]`;if(!/\bon\b/.test(await pg.getAttribute(q,'class')))await pg.click(q)};await pg.fill(`.it:has(#calc${i}) input[data-f=kg]`,kg);await pg.fill(`.it:has(#calc${i}) input[data-f=reps]`,String(reps));{const q=`.it:has(#calc${i}) button[data-f=rir][data-v="${rir}"]`;if(!/\bon\b/.test(await pg.getAttribute(q,'class')))await pg.click(q)}};
await fillMain(ix,3,'20',15,3);let c=await pg.innerText('#calc'+ix);ck('Volume·1RM(RIR 포함)',/Volume 900/.test(c)&&/1RM\(추정\) 32/.test(c),c);
await fillMain(ix+1,3,'20/25/30',10,2);c=await pg.innerText('#calc'+(ix+1));ck('KG 나눠 적기 볼륨',/Volume 2,250/.test(c),c);
ck('Total Volume',/3,150/.test(await pg.innerText('#tot')),await pg.innerText('#tot'));
await pg.click('.nrs [data-f=pre][data-v="6"]');await pg.click('.nrs [data-f=post][data-v="4"]');ck('통증 변화 문구',/▼ 2 감소 \(개선\)/.test(await pg.innerText('#main')));
await pg.selectOption('#main select[data-f=cond]','불편함');await pg.selectOption('#main select[data-f=rpe]','6~8');
await pg.click('.chip:text-is("주 3회")');
// 직접입력 운동 추가
await pg.click('[data-act=add][data-sec="본운동"]');await pg.click('#mb .chip:text-is("기타(직접입력)")');await pg.fill('#pkc','테스트 신규운동');await pg.click('[data-act=pkC]');
ck('직접입력 추가',await E(()=>__app.D.sessions[0].items.some(i=>i.n==='테스트 신규운동'&&i.sec==='본운동'))&&await E(()=>__app.queue().length===1));
await pg.screenshot({path:'s3_edit.png',fullPage:true});
// 메시지
await pg.click('[data-act=msg]');const mt=await pg.innerText('#mb');ck('수업 후 메시지 형식',/\[뉴트럴바디핏\] 12월 1일 수업 정리 💪/.test(mt)&&/20kg × 15회 × 3세트/.test(mt)&&/■ 홈 과제 \(주 3회\)/.test(mt)&&/24회 중 1회를 진행했고 23회 남았습니다/.test(mt));
console.log(mt.split('\n').slice(2,9).join(' | '));await pg.click('[data-act=mclose]');
await pg.click('[data-act=hoS]');const ho=await pg.innerText('#mb');ck('전달용: 주의 제외·처방',/세트 × /.test(ho)&&!/⚠/.test(ho));await pg.click('[data-act=mclose]');
// 기록 여러 개 (데이터로 직접) → 증량/통증 규칙
await E(()=>{const A=__app,D=A.D,m=D.members[0],nm=D.sessions[0].items.find(i=>i.sec==='본운동').n,p=D.sessions[0].items.find(i=>i.sec==='본운동').p;
  const mk=(d,kg,rir,pre,post,hwd)=>{const s={id:'t'+d,mid:m.id,date:d,ct:1,routine:'',purpose:'',cond:'보통',rpe:'3~6',pre,post,note:'',items:[{sec:'본운동',p,n:nm,set:'3',kg,reps:'15',rir,t:'',int:'',done:'',memo:''}],hw:[],hwf:'',hwd,ph:[]};D.sessions.push(s)};
  mk('2026-12-03','22.5','3','5','4','✔ 완료');mk('2026-12-05','25','3','4','5','△ 일부');mk('2026-12-08','25','1','3','2','✕ 안함');
  for(let i=0;i<6;i++)mk('2026-12-1'+i,String(25+i),'2','2','1','✔ 완료');A.render()});
const L=await E(()=>__app.logOf(__app.D.members[0].id).filter(r=>r.i.kg!==''&&!/\//.test(r.i.kg)).slice(0,5).map(r=>[r.s.date,r.i.kg,r.i.rir,r.rec]));console.log(JSON.stringify(L));
ck('기록로그 다음 추천',L[0][3]==='유지'&&L[1][3]==='증량'&&L[2][3]==='통증'&&L[3][3]==='유지',L.map(x=>x[3]));
// 리포트
await pg.click('nav [data-t=mem]');await pg.click('.li[data-act=memOpen]');await pg.click('[data-act=msub][data-v=rep]');
const P=await E(()=>{const P=__app.report(__app.D.members[0]);return {n:P.n,w:P.weeks,p0:P.p0,p1:P.p1,ok:P.pok,hw:P.hw,sum:P.sum,rr:P.rereg,top:P.top[0]}});console.log(JSON.stringify(P));
ck('리포트 값',P.n===10&&P.w===3&&Math.abs(P.p0-5)<.01&&P.p1===2&&P.ok===true&&Math.abs(P.hw-(7.5/9))<.01&&/3주간 10회 운동 · 통증 60% 감소 \(의미 있는 개선\)/.test(P.sum)&&/🟢 남은 14회/.test(P.rr));
ck('리포트 1RM은 RIR 없이',Math.abs(P.top.r0-30)<.01,P.top);
await pg.screenshot({path:'s3_rep.png',fullPage:true});
// 재평가
await pg.click('[data-act=msub][data-v=rev]');ck('10회 도달 표시',/✔ 도달/.test(await pg.innerText('#main'))&&/대기 \(10회 남음\)/.test(await pg.innerText('#main')));
await pg.click('[data-act=rvEdit][data-i="0"]');await pg.click('[data-act=rvCopy]');await pg.selectOption('#mb select[data-f=b0_1]','거북목 경도');await pg.selectOption('#mb select[data-f=m3_l]','정상');await pg.selectOption('#mb select[data-f=b1_1]',{index:2});
await pg.fill('#mb input[data-f="10"]','22');await pg.click('#mb .nrs [data-v="2"]');await pg.click('[data-act=mdone]');
await pg.click('[data-act=rvEdit][data-i="-1"]');await pg.fill('#mb input[data-f="10"]','28');await pg.click('[data-act=mdone]');
await pg.selectOption('#main select[data-f=gi]','10');await pg.fill('#main input[data-f=gt]','20');await pg.dispatchEvent('#main input[data-f=gt]','change');
const C=await E(()=>{const c=__app.revCmp(__app.D.members[0]);const o={};c.rows.filter(r=>r.j).forEach(r=>o[r.k]=r.j);return {o,sum:c.sum,pri:c.pri.map(p=>p.k),meas:__app.measRow(__app.D.members[0],10).ch,st:__app.strength(__app.D.members[0])}});console.log(JSON.stringify(C));
ck('재평가 판정',C.o.b0_1==='chg'&&C.o.m3_l==='up'&&C.o.b6_1==='same'&&C.o.b2_2==='same'&&C.pri.includes('b6_1')&&C.pri.includes('b0_1')&&!C.pri.includes('m3_l'));
const rvT=await pg.innerText('#main');ck('측정·목표·근력',/▲ 개선 \(-6\)/.test(rvT)&&/달성률 75%/.test(rvT)&&/운동 무게 증가/.test(rvT)&&/▲ 개선 \(-4\)/.test(rvT),rvT.match(/달성률[^\n]*/));
await pg.screenshot({path:'s3_rev.png',fullPage:true});
// 주간요약
await pg.click('[data-act=msub][data-v=log]');const W=await E(()=>__app.weekly(__app.D.members[0]).map(w=>[w.w,w.n,w.vol,w.rpe,w.bad]));console.log(JSON.stringify(W));
ck('주간요약 6회 묶음',W.length===2&&W[0][1]===6&&W[1][1]===4&&W[0][4]===1);ck('다음 재평가',/🔔 지금 재평가/.test(await pg.innerText('#main')));
await pg.screenshot({path:'s3_log.png',fullPage:true});
// 루틴 탭: 주의 배너·대체 후보·편집
await pg.click('nav [data-t=rt]');await pg.selectOption('[data-chg=selRt]','[재활] 무릎·다이어트 A');const rt=await pg.innerText('#main');ck('루틴 보기',/예상 시간 약 \d+분/.test(rt)&&/대체 후보/.test(rt)&&/회원 주의 운동 \d+개/.test(rt),rt.match(/예상[^\n]*/));
await pg.screenshot({path:'s3_rt.png',fullPage:true});
await pg.click('[data-act=rtDup]');await pg.fill('#mb input[data-f=name]','[수업] 테스트 루틴');await pg.click('[data-act=reAdd][data-sec="본운동"]');await pg.click('#pkl .li');await pg.click('[data-act=reSave]');
ck('루틴 복제·편집 저장',await E(()=>__app.DB().routines.length===33&&__app.DB().routines[32].items.length===17&&!!__app.D.db));
// 운동 탭: 대기열 → DB 추가, 운동 편집
await pg.click('nav [data-t=ex]');ck('대기열 표시',/신규 운동 대기열/.test(await pg.innerText('#main')));
await pg.selectOption('select[data-qn]','등');await pg.click('[data-act=qAdd]');ck('대기열→DB',await E(()=>__app.DB().ex.length===304&&__app.queue().length===0));
await pg.fill('[data-inp=exq]','테스트 신규');await pg.click('#exl [data-act=exEdit]');await pg.fill('#mb textarea[data-f=c]','테스트 큐잉');await pg.click('#mb .chip.red:text-is("허리")');await pg.click('[data-act=exSave]');
ck('운동 편집 저장',await E(()=>{const e=__app.DB().ex.find(x=>x.n==='테스트 신규운동');return e.c==='테스트 큐잉'&&e.x[0]==='허리'}));
// 사진
await pg.click('nav [data-t=cls]');await pg.click('.li[data-act=open]');
await pg.setInputFiles('#phf','/home/user/nbf-class/icon-512.png');await E(()=>{window.__t='s:'+__app.D.ui.sid});
await pg.click('[data-act=phAdd]');await pg.setInputFiles('#phf','/home/user/nbf-class/icon-512.png');await pg.waitForTimeout(600);
ck('사진 저장',await E(async()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);return s.ph.length>=1&&!!(await __app.IDB.get(s.ph[0]))}));
await pg.waitForTimeout(300);await pg.reload();ck('새로고침 후 유지',await E(()=>__app.D.sessions.length===10&&__app.tg(__app.D.members[0]).ab.includes('거북목')));
await pg.click('nav [data-t=cls]');await E(()=>{__app.D.ui.sid='';__app.render()});const home=await pg.innerText('#main');ck('홈 알림',/10회 완료 → 재평가|PAR-Q 주의/.test(home),home.split('\n').slice(0,6));
await pg.screenshot({path:'s3_home.png',fullPage:true});await pg.click('nav [data-t=set]');await pg.screenshot({path:'s3_set.png',fullPage:true});
console.log('errors',errs.length,errs.slice(0,5),'fails',fails);await b.close()})();

const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>{if(d.type()==='prompt')d.accept('12');else d.accept()});
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');await pg.evaluate(()=>{__app.D.ui.tdOpen=true});
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
// 가짜 회원 4명: 소진 / 남은3 / 여유 / 카드·미방문
await E(([d1,d2,d3,d20])=>{const A=__app,D=A.D;const mm=(id,name,total)=>({id,name,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total,created:d20});
 D.members.push(mm('a','소진회원','4'),mm('b','임박회원','7'),mm('c','여유회원','30'),mm('d','무카드회원',''));
 const mk=(mid,date,kg,rir,pre,post,hwd)=>D.sessions.push({id:mid+date+kg,mid,date,ct:1,routine:'',purpose:'',cond:'보통',rpe:'3~6',pre,post,note:'',hwd:hwd||'',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg,reps:'12',rir,t:'',int:'',done:'',memo:''},{sec:'웜업',p:'스트레칭',n:'x',set:'2',kg:'',reps:'',rir:'',t:'30s',int:'',done:'',memo:''}]});
 [d20,d3,d2,d1].forEach((d,i)=>mk('a',d,String(30+i),'2','3','4',i?'✕ 안함':''));          // a: 4회 소진, 통증 3연속 상승, 과제 3연속 ✕
 [d3,d2,d1].forEach(d=>mk('b',d,'20','3','3','2','✔ 완료'));[d1].forEach(d=>mk('c',d,'40','3','2','2'));
 mk('d',d1,'10','3','','','');A.render()},[day(1),day(2),day(3),day(20)]);
await pg.click('nav [data-t=cls]');
let T=await pg.innerText('#main');
ck('수업 시작 카드와 재등록 대상 카드가 모두 있음',T.indexOf('수업 시작')>=0&&T.indexOf('재등록 대상')>=0);
ck('재등록 대상: 소진·임박만, 남은 적은 순',/소진회원/.test(T)&&/임박회원/.test(T)&&!/여유회원[^\n]*\n[^\n]*남은/.test(T)&&T.indexOf('소진회원')<T.indexOf('임박회원'),T.match(/재등록 대상[\s\S]{0,260}/)[0].replace(/\n/g,' '));
ck('등록 횟수 없는 회원 안내',/등록 횟수를 안 넣은 회원 1명/.test(T));
await E(()=>{__app.D.ui.alAll=true;__app.render()});T=await pg.innerText('#main');ck('확인할 것: 통증 3연속·과제 3연속·카드 비어 있음',/소진회원 · 수업 후 통증이 3회 연속/.test(T)&&/소진회원 · 홈 과제를 3회 연속/.test(T)&&/상담카드가 빈 회원/.test(T));
ck('빨간 알림이 먼저',await E(()=>{const a=document.querySelectorAll('.bx');return a[0].classList.contains('r')}));
// 월간 숫자
const M=await E(()=>{const t=document.querySelector('h3.grow').parentElement.nextElementSibling.innerText;return t});
console.log(M.replace(/\n/g,' | ').slice(0,400));
ck('월간: 수업 횟수·신규·재등록',/수업 횟수\s*\n?\s*(\d+)회/.test(M)&&/신규 회원 \(목표 5명\)/.test(M)&&/재등록 완료\s*\n?\s*0건/.test(M));
// 재등록 메시지·완료
await pg.click('[data-act=rrMsg][data-id=a]');let mt=await pg.innerText('#mb');ck('재등록 안내 메시지: 남은 횟수',/현재 등록하신 4회 중 4회를 진행했고 0회 남았습니다/.test(mt),mt.slice(0,120));
await pg.click('[data-act=mclose]');
await pg.click('[data-act=rrDone][data-id=a]');await pg.waitForTimeout(200);
ck('재등록 완료: 총 16회·기록',await E(()=>{const m=__app.D.members.find(x=>x.id==='a');return m.total==='16'&&m.renew.length===1&&m.renew[0].add===12}));
T=await pg.innerText('#main');ck('목록에서 빠지고 월간 재등록 1건',!/소진회원[^\n]*\n?[^\n]*횟수 소진/.test(T.split('확인할 것')[0].split('재등록 대상')[1]||'')&&/재등록 완료\s*\n?\s*1건/.test(T));
ck('재등록률 표시',/재등록률[^\n]*\n?[^\n]*(\d+)%/.test(T),T.match(/재등록률[\s\S]{0,60}/)[0].replace(/\n/g,' '));
// 월 이동
await pg.click('[data-act=monGo][data-d="-1"]');const T2=await pg.innerText('#main');ck('지난달로 이동',!/재등록률 \(목표/.test(T2)&&/\d{4}\.\d{2}/.test(T2));await pg.click('[data-act=monGo][data-d="1"]');
// 빠른 기록: 지난 수업 그대로 시작
await E(()=>{__app.D.ui.mid='b';__app.render()});await pg.click('[data-act=startCopy]');await pg.waitForTimeout(300);
let S=await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);return {n:s.items.length,kg:s.items[0].kg,reps:s.items[0].reps,rir:s.items[0].rir,done:s.items[1].done}});
ck('지난 수업 그대로 시작: 목록 복사·무게는 비움',S.n===2&&S.kg===''&&S.reps==='12',S);
ck('입력칸에 지난 값이 흐리게 보임',await E(()=>{const i=document.querySelector('.it input[data-f=kg]');return i.placeholder==='20'}));
// 지난 값 채우기 (개별)
await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);s.items[0].set='';s.items[0].reps='';__app.render()});
await pg.click('[data-act=fillLast]');S=await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);return [s.items[0].kg,s.items[0].set,s.items[0].reps]});ck('지난 값 채우기 (KG·SET·REPS)',S.join()==='20,3,12',S);
// 이미 적은 값은 덮어쓰지 않음 + 모두 채우기
await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);s.items[0].kg='25';s.items.push({sec:'본운동',p:'등',n:'랫풀다운',set:'',kg:'',reps:'',rir:'',t:'',int:'',done:'',memo:''});__app.render()});
await pg.click('[data-act=fillAll]');S=await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);return [s.items[0].kg,s.items[2].kg,s.items[2].set]});ck('모두 채우기: 적은 값 유지, 빈 칸만 채움',S[0]==='25'&&S[1]==='20'&&S[2]==='3',S);
// 모두 ✔
await pg.click('[data-act=doneAll][data-sec="웜업"]');ck('웜업 모두 ✔',await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);return s.items.filter(i=>i.sec==='웜업').every(i=>i.done==='✔')}));
// 지난 값은 '기록'으로 안 잡힘 (복사만으로 증량 추천이 생기지 않음)
ck('입력 전에는 오늘 기록으로 안 셈',await E(()=>{const s=__app.D.sessions.find(x=>x.id===__app.D.ui.sid);s.items[2].kg='';s.items[0].kg='';__app.render();return __app.logOf('b').filter(r=>r.s.id===s.id&&r.i.kg!=='').length===0}));
// 이전 회귀: 새 회원 created, 메시지 목록
await pg.click('nav [data-t=mem]');await pg.click('[data-act=memNew]');await pg.fill('#mb input[data-f=name]','신규테스트');await pg.click('[data-act=memSave]');
ck('신규 회원 created 기록',await E(()=>__app.D.members.find(m=>m.name==='신규테스트').created===new Date().toISOString().slice(0,10)));
await pg.screenshot({path:'s13_a.png'});await pg.click('nav [data-t=cls]');await E(()=>{__app.D.ui.sid='';__app.render()});await pg.screenshot({path:'s13_home.png',fullPage:true});
console.log('errors',errs,'fails',fails);await b.close()})();

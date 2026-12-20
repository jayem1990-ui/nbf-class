const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},permissions:['clipboard-read','clipboard-write']});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
const day=n=>{const d=new Date();d.setDate(d.getDate()-n);return d.toISOString().slice(0,10)};
await pg.goto('file:///home/user/nbf-class/index.html');await pg.evaluate(()=>{__app.D.ui.tdOpen=true});
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(([d])=>{const D=__app.D;const mm=(id,name,x)=>Object.assign({id,name,goal:'다이어트',memo:'',body:[],caut:[],age:'30',rhr:'',total:'20',created:d[90]},x||{});
 D.members.push(mm('n','영양회원',{reval:{cols:[{date:d[30],nrs:'',f:{},meas:{9:'75',10:'28',11:'30',12:'90'}},{date:d[2],nrs:'',f:{},meas:{9:'72',10:'25',11:'31',12:'86'}},{date:'',nrs:'',f:{},meas:{}},{date:'',nrs:'',f:{},meas:{}}],m0:{9:'78',10:'30',11:'29.5',12:'93'},gi:'',gt:'',memo:''}}),mm('r','위험회원'),mm('k','멀쩡회원'),mm('p','임신회원',{age:'30'}));
 const mk=(mid,date,pre,post,hwd)=>D.sessions.push({id:mid+date,mid,date,ct:1,routine:'',purpose:'',cond:'',rpe:'',pre,post,note:'',hwd:hwd||'',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'30',reps:'12',rir:'2',t:'',int:'',done:'',memo:''}]});
 [60,53,46,39,32,20].forEach(n=>mk('r',d[n],'3','4','✕ 안함'));[8,6,4,2].forEach(n=>mk('k',d[n],'3','2','✔ 완료'));[9,6,3].forEach(n=>mk('n',d[n],'3','2'));
 __app.render()},[Array.from({length:100},(_,i)=>day(i))]);
// 이탈 위험
await pg.click('nav [data-t=cls]');let T=await pg.innerText('#main');
ck('챙길 회원 카드에 위험회원',/이번 주 챙길 회원/.test(T)&&/위험회원[\s\S]{0,120}못 왔어요/.test(T)&&/통증 3회 연속 상승/.test(T),T.match(/이번 주 챙길 회원[\s\S]{0,260}/)[0].replace(/\n/g,' | '));
ck('멀쩡한 회원은 안 나옴',!/멀쩡회원/.test((T.split('최근 수업')[0].split('챙길 회원')[1]||'').split('확인할 것')[0]));
// 영양
await E(()=>{const D=__app.D;D.ui.tab='mem';D.ui.mview='n';D.ui.msub='nut';__app.render()});
await pg.selectOption('select[data-f=sex]','남');await pg.fill('input[data-f=ht]','175');await pg.dispatchEvent('input[data-f=ht]','change');
await pg.selectOption('select[data-f=goal]','체중 감량');await pg.waitForTimeout(300);
T=await pg.innerText('#main');console.log(T.match(/하루 목표[\s\S]{0,260}/)&&T.match(/하루 목표[\s\S]{0,260}/)[0].replace(/\n/g,' | '));
// 측정값 체중 72 → bmr=720+1093.75-150+5=1668.75(1669), tdee=2295, 감량=max(1951,1669)=1950
ck('측정 체중으로 계산(BMR 1669·목표 1950·단백질 115~144)',/1669/.test(T)&&/1950 kcal/.test(T)&&/115~144 g/.test(T));
await E(()=>{__app.D.members.find(m=>m.id==='n').nut.wt='75';__app.render()});T=await pg.innerText('#main');
ck('체중 직접 입력(75kg)이 우선: 1990 kcal·120~150g',/1990 kcal/.test(T)&&/120~150 g/.test(T));
await pg.click('[data-act=nutCopy]');const cl=await pg.evaluate(()=>navigator.clipboard.readText());ck('목표 문구 복사(회원 이름 포함·참고 문구)',/영양회원 회원님/.test(cl)&&/단백질: 120~150 g/.test(cl)&&/참고 값/.test(cl));
await pg.selectOption('select[data-f=med]','임신·수유 중');await pg.waitForTimeout(300);T=await pg.innerText('#main');ck('임신·수유면 숫자 계산 안 함',/계산하지 않아요/.test(T)&&!/하루 목표 \(참고\)/.test(T));
await E(()=>{const m=__app.D.members.find(x=>x.id==='n');m.nut.med='해당 없음';m.age='16';__app.render()});T=await pg.innerText('#main');ck('18세 미만은 계산 안 함',/만 18세 미만/.test(T));await E(()=>{__app.D.members.find(x=>x.id==='n').age='30';__app.render()});
await pg.click('[data-act=fbTog][data-k=g][data-i="0"]');await pg.click('[data-act=fbTog][data-k=t][data-i="0"]');T=await pg.innerText('#main');ck('식단 피드백 문구 생성',/좋았던 점[\s\S]{0,40}단백질을 잘 챙기셨어요/.test(T)&&/이번 주 한 가지만 바꿔 봐요/.test(T));
// 측정값 추이
await E(()=>{__app.D.ui.msub='rep';__app.render()});T=await pg.innerText('#main');
ck('리포트에 측정값 추이(체중 78→72·체지방·근육량·허리)',/체중[\s\S]{0,30}78 → 72/.test(T)&&/체지방률[\s\S]{0,30}30 → 25/.test(T)&&/골격근량/.test(T)&&/허리둘레/.test(T));
await pg.click('[data-act=repImg][data-id=n]');await pg.waitForTimeout(900);ck('성과 이미지 정상 생성',await E(()=>document.querySelector('#mb img')&&document.querySelector('#mb img').naturalHeight>800));await pg.click('[data-act=mclose]');
// 상담 노트
await E(()=>{const D=__app.D;D.ui.tab='mem';D.ui.mview='';__app.render()});await pg.click('[data-act=consultOpen]');await pg.waitForTimeout(200);
ck('상담 노트 열림(체크 질문·체험 구성·답변 예시)',/상담 때 확인할 것/.test(await pg.innerText('#mb'))&&/망설일 때 답변 예시/.test(await pg.innerText('#mb')));
await pg.fill('#mb input[data-f=name]','신규손님');await pg.selectOption('#mb select[data-f=goal]','체형교정');await pg.waitForTimeout(200);
ck('목표에 맞는 체험 구성',/자세·움직임 평가/.test(await pg.innerText('#mb'))&&/통증이 편해지는 범위 안에서/.test(await pg.innerText('#mb')));
ck('치료·완치 표현 없음',!/완치|치료해 드|통증이 없어|낫게/.test((await pg.innerText('#mb')).replace(/“통증이 없어져요”/g,'')));
await pg.click('[data-act=consReg]');await pg.waitForTimeout(300);ck('회원으로 등록',await E(()=>{const m=__app.D.members.find(x=>x.name==='신규손님');return m&&m.goal==='체형교정'&&m.created}));
// 설정 가격 문구
await pg.click('nav [data-t=set]');ck('설정에 가격 안내 문구',/가격 안내 문구/.test(await pg.innerText('#main')));
ck('오류 없음',errs.length===0,errs);console.log(fails?'FAILS '+fails:'ALL OK');await b.close()})();

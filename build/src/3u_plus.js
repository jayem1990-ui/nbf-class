/* ---------- 추가 도구 2: 영양 설계 · 이번 주 챙길 회원 · 신규 상담 노트 · 측정값 추이 ---------- */
// ===== 1) 영양 설계 (Mifflin-St Jeor + 목표별 단백질 범위) =====
const NACT={'거의 앉아서 생활 (운동 주 1~2회 이하)':1.2,'가벼운 활동 (주 1~3회 운동)':1.375,'보통 (주 3~5회 운동)':1.55,'활동 많음 (주 6~7회·육체 노동)':1.725};
const NMED=['해당 없음','임신·수유 중','만성질환(당뇨·신장·심혈관 등)','수술 후·회복 중','섭식 문제 이력'];
const NGOAL=['체중 감량','체중 유지','근육 증량'];
function lastMeas(m,ix){const r=m.reval;if(!r)return null;let v=null;[r.m0&&r.m0[ix]].concat((r.cols||[]).map(c=>(c.meas||{})[ix])).forEach(x=>{const n=num(x);if(n!=null)v=n});return v}
function nutCalc(m){const n=m.nut||{};if(n.med&&n.med!=='해당 없음')return{err:`“${n.med}”에 해당하는 회원은 의료진·영양사의 식사 지침을 먼저 확인한 뒤에 진행해야 해요. 앱에서는 칼로리·단백질 숫자를 계산하지 않아요.`};
  const age=num(m.age),ht=num(n.ht),wt=num(n.wt)||lastMeas(m,9),miss=[];if(!n.sex)miss.push('성별');if(!ht)miss.push('키');if(!wt)miss.push('체중');if(!age)miss.push('나이(회원 요약)');if(!n.goal)miss.push('목표');
  if(miss.length)return{err:'먼저 입력해 주세요: '+miss.join(' · ')};
  if(age<18)return{err:'만 18세 미만은 성인 공식을 그대로 쓰지 않아요. 보호자·전문가와 상의해 주세요.'};
  const bmr=10*wt+6.25*ht-5*age+(n.sex==='남'?5:-161),f=NACT[n.act]||1.375,tdee=bmr*f,floor=Math.max(bmr,n.sex==='여'?1200:1500);
  let kcal=n.goal==='체중 감량'?Math.max(tdee*.85,floor):n.goal==='근육 증량'?tdee+250:tdee;kcal=Math.round(kcal/10)*10;
  const pf=n.goal==='체중 감량'?[1.6,2.0]:n.goal==='근육 증량'?[1.6,2.2]:[1.2,1.6],pLo=Math.round(wt*pf[0]),pHi=Math.round(wt*pf[1]),pAvg=(pLo+pHi)/2,fat=Math.round(kcal*.25/9),carb=Math.max(0,Math.round((kcal-pAvg*4-fat*9)/4));
  return{wt,bmr:Math.round(bmr),tdee:Math.round(tdee),kcal,pLo,pHi,perMeal:Math.round(pAvg/4),fat,carb,wk:n.goal==='체중 감량'?[+(wt*.005).toFixed(1),+(wt*.01).toFixed(1)]:null,floored:n.goal==='체중 감량'&&tdee*.85<floor}}
const FOOD_CVS=[['삶은 계란 2개','단백질 약 12g'],['닭가슴살 1팩 (100g 안팎)','약 20~23g'],['그릭요거트 1컵','약 10~15g'],['참치캔 1개 (기름 뺀 것)','약 15~20g'],['두부·순두부 1팩','약 8~12g'],['우유·두유 1팩','약 6~7g'],['프로틴바 1개','약 15~20g'],['샐러드 + 위 단백질 중 하나 추가','채소 + 단백질 한 가지']];
const FOOD_OUT=['샤브샤브: 고기·채소 위주, 밥은 반 공기','포케·샐러드볼: 단백질(닭·연어·두부) 고르고 소스는 따로','순두부찌개·백반: 밥은 2/3, 국물은 적게','불고기·제육 백반: 고기 양 확인, 반찬 채소 먼저','회덮밥: 소스 적게, 밥은 덜어내기','국밥·면류: 염분이 높으니 국물은 남기고 단백질 토핑 추가'];
const NFB={g:{},t:{}};
const FB_GOOD=['단백질을 잘 챙기셨어요','채소가 충분해요','식사 간격이 규칙적이에요','물을 잘 드셨어요','가공식품이 적어요','양 조절이 좋아요'];
const FB_TWEAK=['다음 끼니에 단백질 한 가지를 더해 보세요 (계란·두부·닭가슴살 등)','밥·면의 양을 조금만 줄이고 채소를 늘려 보세요','음료·간식의 당류를 한 가지만 줄여 보세요','식사 시간이 불규칙해서, 한 끼만 시간을 고정해 보세요','운동 전후 식사를 챙겨 보세요','저녁 늦은 시간의 식사량을 조금 줄여 보세요'];
function nutMsg(m,c){const nm=(m.name?m.name+' ':'')+'회원님, ',n=m.nut||{};
  return nm+`목표에 맞춰 하루 식사 기준을 정리해 드려요 🍚\n\n■ 하루 목표(대략)\n• 에너지: 약 ${c.kcal} kcal\n• 단백질: ${c.pLo}~${c.pHi} g (한 끼에 약 ${c.perMeal} g씩)\n${c.wk?`• 체중 변화는 한 주 ${c.wk[0]}~${c.wk[1]}kg 안쪽이면 무리 없는 속도예요\n`:''}\n처음부터 완벽하게 지키지 않아도 괜찮아요. 일주일에 5일만 비슷하게 맞춰도 충분해요. 식사 사진을 편하게 보내 주시면 다음 계획에 반영할게요 :)\n(개인 상태에 따라 달라질 수 있는 참고 값이에요)`}
function vNut(m){m.nut=m.nut||{sex:'',ht:'',wt:'',act:'가벼운 활동 (주 1~3회 운동)',goal:'',med:'해당 없음'};const n=m.nut,c=nutCalc(m),lm=lastMeas(m,9);
  const fb=()=>{const g=FB_GOOD.filter((x,i)=>NFB.g[i]),t=FB_TWEAK.filter((x,i)=>NFB.t[i]);return (m.name?m.name+' ':'')+'회원님, 식사 사진 잘 봤어요 😊\n'+(g.length?'\n✔ 좋았던 점\n'+g.map(x=>'• '+x).join('\n'):'')+(t.length?'\n\n💡 이번 주 한 가지만 바꿔 봐요\n'+t.slice(0,2).map(x=>'• '+x).join('\n'):'')+'\n\n완벽보다 꾸준함이 중요해요. 다음 식사 사진도 기다릴게요!'};
  return `<div class="card"><div class="nm">🍚 영양 설계</div><div class="note">공식(Mifflin-St Jeor)으로 계산한 <b>참고 값</b>이에요. 임신·수유·만성질환·수술 후·섭식 문제가 있으면 계산하지 않고 의료진 소견을 먼저 확인해요.</div>
   <div class="grid g2">${fld('성별',sel(n,'sex',['남','여'],'선택'))}${fld('키 (cm)',inp(n,'ht',{im:'numeric',re:1}))}${fld('체중 (kg)'+(lm?` · 측정값 ${lm}`:''),inp(n,'wt',{im:'decimal',re:1,ph:lm?String(lm):''}))}${fld('나이',inp(m,'age',{im:'numeric',re:1}))}${fld('활동량',sel(n,'act',Object.keys(NACT),'',{}))}${fld('목표',sel(n,'goal',NGOAL,'선택'))}</div>${fld('건강 상태 확인',sel(n,'med',NMED,''))}</div>
  ${c.err?`<div class="bx ${n.med&&n.med!=='해당 없음'?'r':'y'}">${h(c.err)}</div>`:`<div class="card"><div class="nm">하루 목표 (참고)</div>${kv('기초대사량 · 하루 소비',c.bmr+' · '+c.tdee+' kcal')}${kv('목표 섭취',`<span class="up">약 ${c.kcal} kcal</span>`)}${kv('단백질',`${c.pLo}~${c.pHi} g (끼니당 약 ${c.perMeal} g)`)}${kv('지방 · 탄수화물',`약 ${c.fat} g · 약 ${c.carb} g`)}${c.wk?kv('권장 감량 속도',`주 ${c.wk[0]}~${c.wk[1]} kg 이내`):''}
   ${c.floored?'<div class="note">감량 폭이 너무 커지지 않도록 하한(기초대사량·최소 섭취)에 맞췄어요.</div>':''}<div class="note">체중 변화를 보며 2~3주마다 조정해요. 급격한 감량·극단적 제한은 권하지 않아요.</div>
   <button class="btn w" data-act="nutCopy">회원에게 보낼 목표 문구 복사</button></div>`}
  <div class="card"><div class="nm">🏪 편의점 단백질 선택지 <span class="sub">제품·양에 따라 달라요</span></div>${FOOD_CVS.map(x=>kv(x[0],x[1])).join('')}</div>
  <div class="card"><div class="nm">🍽 배달·외식 고르는 법</div>${FOOD_OUT.map(x=>`<div class="li" style="cursor:default"><div class="grow sub" style="font-size:14px">• ${h(x)}</div></div>`).join('')}</div>
  <div class="card"><div class="nm">📸 식단 사진 피드백 문구</div><div class="note">좋았던 점과 바꿀 점(최대 2개 반영)을 골라요</div><div style="margin-bottom:6px">${FB_GOOD.map((x,i)=>`<button class="chip ${NFB.g[i]?'on':''}" data-act="fbTog" data-k="g" data-i="${i}">${h(x)}</button>`).join('')}</div><div>${FB_TWEAK.map((x,i)=>`<button class="chip ${NFB.t[i]?'on':''}" data-act="fbTog" data-k="t" data-i="${i}">${h(x.split('(')[0])}</button>`).join('')}</div><pre class="msg" style="margin-top:8px">${h(fb())}</pre><button class="btn o w" data-act="fbCopy">문구 복사</button></div>`}
// ===== 2) 이번 주 챙길 회원 (이탈 신호 종합) =====
function riskList(){const R=[];D.members.forEach(m=>{const ss=sessAsc(m.id);if(ss.length<3||isHold(m))return;const gap=daysSince(ss[ss.length-1].date);if(gap>75)return;const rs=[];let sc=0;
  const dd=ss.slice(-5).map(s=>s.date),iv=[];for(let i=1;i<dd.length;i++)iv.push((new Date(dd[i])-new Date(dd[i-1]))/864e5);const avg=iv.length?iv.reduce((a,b)=>a+b,0)/iv.length:7;
  if(gap>=14){sc+=3;rs.push(`${Math.floor(gap)}일째 못 왔어요`)}else if(gap>=7&&gap>=1.7*avg){sc+=2;rs.push('평소보다 뜸해요')}
  const l28=ss.filter(s=>daysSince(s.date)<=28).length,p28=ss.filter(s=>daysSince(s.date)>28&&daysSince(s.date)<=56).length;if(p28>=3&&l28<=p28/2){sc+=2;rs.push(`최근 4주 ${l28}회 (직전 ${p28}회)`)}
  const ps=ss.filter(s=>painD(s)!=null).slice(-3);if(ps.length===3&&ps.every(s=>painD(s)>0)){sc+=2;rs.push('통증 3회 연속 상승')}
  const hw=ss.map(s=>s.hwd).filter(Boolean).slice(-3);if(hw.length===3&&hw.every(x=>x[0]==='✕')){sc+=1;rs.push('홈 과제 3회 연속 안 함')}
  const r=remain(m);if(r!=null&&r<=0){sc+=2;rs.push('횟수 소진 · 재등록 상담')}else if(r!=null&&r<=4){sc+=1;rs.push(`남은 ${r}회`)}
  if(sc>=3)R.push({m,sc,rs})});return R.sort((a,b)=>b.sc-a.sc)}
function riskCard(){const L=riskList();if(!L.length)return '';
  return `<div class="card"><div class="nm">🧭 이번 주 챙길 회원 <span class="sub">${L.length}명 · 신호 종합</span></div>${L.slice(0,5).map(x=>`<div class="li" style="cursor:default;flex-wrap:wrap"><div class="grow" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer"><div class="nm">${h(x.m.name)} <span class="tag ${x.sc>=5?'r':'y'}">${x.sc>=5?'우선':'확인'}</span></div><div class="sub">${x.rs.map(h).join(' · ')}</div></div><button class="mini" data-act="absMsg" data-id="${x.m.id}">안부 문구</button></div>`).join('')}<div class="note">방문 간격·최근 4주 횟수·통증·홈 과제·남은 횟수를 합산한 참고 점수예요. 먼저 연락해 이유를 물어보세요.</div></div>`}
// ===== 3) 신규 상담 · 체험수업 노트 =====
let C3={name:'',src:'',goal:'',pain:'',exp:'',freq:'',concern:'',memo:''};
const CONSULT_Q=['통증·불편한 부위와 언제부터인지 (일상에서 불편한 동작)','수술·부상 이력, 복용 중인 약, 임신·만성질환 여부 → 있으면 의료진 소견 확인','운동 경력과 해 본 운동, 지금까지 그만둔 이유','목표와 기한 (언제까지 어떤 모습이면 만족하는지)','일주일에 몇 번, 어느 요일·시간이 가능한지','운동 외 생활: 수면·직업 자세·식사 패턴','센터를 알게 된 경로, 비교 중인 곳이 있는지'];
function trialPlan(g){const base=['① 문진·목표 확인 (10분)','② 자세·움직임 평가: 서기·걷기·앉았다 일어서기 등 (15분)'];
  const mid=/통증|재활|교정/.test(g)?['③ 통증이 편해지는 범위 안에서 가동성·안정화 동작 체험 (15분)','④ 평가 결과를 사진·메모로 설명하고 4~12주 계획 안내 (10분)']:/다이어트/.test(g)?['③ 근력 운동 기본 동작 체험과 강도 확인 (15분)','④ 식사·활동량 기준과 주간 계획 안내 (10분)']:['③ 목표에 맞는 기본 동작 체험 (15분)','④ 결과 설명과 주간 계획 안내 (10분)'];
  return base.concat(mid,['⑤ 질문 받고 등록 여부는 부담 없이 안내 (5분)'])}
const REJ=[['가격이 부담돼요','회원님 상황에서 꼭 필요한 부분이 무엇인지 먼저 정리해 드릴게요. 횟수·주 방문 빈도를 조정한 안도 가능해서, 부담되는 금액대를 알려 주시면 맞는 방법을 같이 찾아볼게요.'],['시간이 안 맞아요','가능한 요일·시간대를 알려 주시면 그에 맞춰 일정을 잡아 볼게요. 처음엔 주 1~2회로 시작해도 충분해요.'],['조금 더 고민해 볼게요','네, 충분히 고민해 보세요. 궁금한 점이 생기면 편하게 연락 주세요. 오늘 체험에서 확인한 점은 정리해서 보내 드릴게요.'],['다른 곳도 알아보는 중이에요','좋아요, 비교해 보시는 게 맞아요. 저희는 자세·움직임 평가를 바탕으로 개인별 계획을 세우는 점이 다르니, 비교하실 때 이 부분을 한 번 확인해 보세요.'],['혼자 해 볼게요','좋은 선택이에요. 오늘 알려 드린 동작은 집에서 꾸준히 해 보시고, 막히는 부분이 있으면 언제든 물어보세요.'],['통증 때문에 걱정돼요','통증이 계속되거나 심해지면 병원 진료를 먼저 권해요. 운동은 의료진 소견 범위 안에서, 편한 강도로 천천히 시작해요.']];
function consultHtml(){const c=C3,price=((D.cfg||{}).priceText||'').trim();
  return `<button class="btn o w" style="margin-bottom:8px" data-act="firstRep">💬 첫 문의 답장 문구 복사 (네이버 톡톡·당근·카톡)</button><div class="card"><div class="grid g2">${fld('이름',inp(c,'name'))}${fld('알게 된 경로',pick(c,'src',SRCQ))}${fld('목표',sel(c,'goal',GOALS,'선택',{}))}${fld('불편 부위',inp(c,'pain',{ph:'예: 어깨·허리'}))}</div>${fld('메모',txa(c,'memo'))}</div>
  <div class="card"><div class="nm">상담 때 확인할 것</div>${CONSULT_Q.map(x=>`<div class="li" style="cursor:default"><div class="grow sub" style="font-size:14px">☐ ${h(x)}</div></div>`).join('')}</div>
  <div class="card"><div class="nm">체험수업 구성 <span class="sub">${h(c.goal||'목표 선택 시 맞춰져요')}</span></div>${trialPlan(c.goal).map(x=>`<div class="li" style="cursor:default"><div class="grow sub" style="font-size:14px">${h(x)}</div></div>`).join('')}</div>
  ${typeof trialCard==='function'?trialCard():''}
  <div class="card"><div class="nm">등록 안내 문구</div><pre class="msg">${h((c.name?c.name+' ':'')+'회원님, 오늘 체험수업 함께해 주셔서 감사해요 😊\n오늘 확인한 자세·움직임을 바탕으로 '+(c.goal?c.goal+' 중심으로 ':'')+'4~12주 단위 계획을 세워 드릴 수 있어요.'+(price?'\n\n'+price:'\n\n(설정 탭 “가격 안내 문구”에 가격표를 넣으면 여기에 들어가요)')+'\n\n궁금한 점은 편하게 물어봐 주세요.')}</pre><button class="btn o w" data-act="consCopy">문구 복사</button></div>
  <div class="card"><div class="nm">망설일 때 답변 예시</div>${REJ.map((x,i)=>`<details><summary>${h(x[0])}</summary><pre class="msg">${h(x[1])}</pre><button class="mini" data-act="rejCopy" data-i="${i}">복사</button></details>`).join('')}</div>
  <div class="row"><button class="btn o grow" data-act="leadSave" data-v="상담">상담만 저장</button><button class="btn o grow" data-act="leadSave" data-v="체험">체험까지 저장</button></div><button class="btn w" style="margin-top:8px" data-act="consReg">회원으로 등록 (이름·목표·메모 가져가기)</button><div class="note">이 화면은 상담 중 참고용이에요. 등록하기 전에는 저장되지 않아요. 등록 안 하셔도 [상담만 저장]·[체험까지 저장]을 누르면 회원 탭 ‘상담·체험 관리’에 남고, 후속 연락 알림이 와요.</div>`}
// ===== 4) 측정값 추이 =====
const MTR=[[9,'체중','kg',0],[10,'체지방률','%',-1],[11,'골격근량','kg',1],[12,'허리둘레','cm',-1]];
function measTrend(m){const r=m.reval;if(!r)return [];const out=[];MTR.forEach(t=>{const vals=[r.m0&&r.m0[t[0]]].concat((r.cols||[]).map(c=>(c.meas||{})[t[0]])).map(num),pts=vals.filter(v=>v!=null);if(pts.length<2)return;
  const a=pts[0],b=pts[pts.length-1],d=+(b-a).toFixed(1),dir=t[0]===9?(m.goal==='다이어트'?-1:0):t[3];out.push({l:t[1],u:t[2],vals,a,b,d,good:dir!==0&&d*dir>0})});return out}
function measCard(m){const T=measTrend(m);if(!T.length)return '';
  return `<h3>📏 측정값 추이 (재평가 입력 기준)</h3><div class="card">${T.map(t=>kv(t.l,`${fmt(t.a)} → ${fmt(t.b)} ${t.u}${t.d?` <span class="${t.good?'up':''}">(${t.d>0?'+':''}${t.d})</span>`:''}`)+spark(t.vals,'#53707f')).join('')}<div class="note">체중·체지방·근육량·허리둘레는 재평가 비교 탭에 입력한 값이에요.</div></div>`}
const PLUS_ACT={
  consultOpen(){C3={name:'',src:'',goal:'',pain:'',exp:'',freq:'',concern:'',memo:''};openM('🆕 신규 상담 · 체험수업 노트',consultHtml)},
  consCopy(){const t=document.querySelector('#mb pre.msg');if(t)copy(t.textContent,'문구를 복사했어요.')},
  rejCopy(b){copy(REJ[+b.dataset.i][1],'답변을 복사했어요.')},
  consReg(){const c=C3;if(!c.name.trim()){toast('이름을 먼저 적어 주세요.');return}
    const m={id:uid(),name:c.name.trim(),goal:c.goal||'',src:SRCQ.includes(c.src)?c.src:'',memo:[c.src&&'경로: '+c.src,c.pain&&'불편 부위: '+c.pain,c.memo].filter(Boolean).join(' / '),body:[],caut:[],age:'',rhr:'',total:'',created:today()};D.members.push(m);leadReg(c,m);D.ui.mview=m.id;D.ui.msub='card';D.ui.mid=m.id;D.ui.tab='mem';closeM();render();toast('회원으로 등록했어요. 상담카드를 채워 주세요.')},
  nutCopy(){const m=mem(D.ui.mview);if(!m)return;const c=nutCalc(m);if(c.err){toast(c.err);return}copy(nutMsg(m,c),'목표 문구를 복사했어요.')},
  fbTog(b){NFB[b.dataset.k][b.dataset.i]=!NFB[b.dataset.k][b.dataset.i];render()},
  fbCopy(){const t=[...document.querySelectorAll('#main pre.msg')].pop();if(t)copy(t.textContent,'피드백 문구를 복사했어요.')}
};

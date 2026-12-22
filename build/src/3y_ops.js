/* ---------- 운영 도구: 재등록 대상 · 확인할 것 · 월간 숫자 · 빠른 기록 ---------- */
const curMon=()=>D.ui.mon||today().slice(0,7);
const shiftMon=(k,d)=>{const p=k.split('-').map(Number),t=new Date(p[0],p[1]-1+d,1);return t.getFullYear()+'-'+String(t.getMonth()+1).padStart(2,'0')};
let _T0=0,_T0at=0;const daysSince=d=>{const n=Date.now();if(n-_T0at>6e4){_T0=+new Date(today());_T0at=n}return (_T0-new Date(d))/864e5};
// 시트에 없는 추가 알림: 상담카드 비어 있음 · 홈 과제 3연속 안 함 · 수업 후 통증 3연속 상승
function moreAlerts(m,o){tiredAlert(m,o);medAlert(m,o);reqAlert(m,o);expAlert(m,o);nxAlert(m,o);holdBackAlert(m,o);goalChkAlert(m,o);earlyAlert(m,o);satReAlert(m,o);annivAlert(m,o);revPlanAlert(m,o);callNextAlert(m,o);satHiAlert(m,o);satAlert(m,o);onbAlert(m,o);rrwAlert(m,o);nosAlert(m,o);bdAlert(m,o);{const x=stgOf(m),i=x?STG2.indexOf(x.s):-1;if(x&&STGW[i]&&stgWk(x)>STGW[i]+2&&!isLost(m)&&!isHold(m)&&lastD(m)!=null&&lastD(m)<21)o.push(['y',`🪜 ${m.name} · ${x.s} ${stgWk(x)}주째 → 재평가로 다음 단계 점검`,m.id])}{const x=holdOf(m);if(x&&x.to&&x.to<=today()&&!x.sent)o.push(['y',`⏸ ${m.name} · 홀딩 끝날 날(${md(x.to)}) → 복귀 연락`,m.id])}revAlert(m,o);sentAlert(m,o);
  if(!Object.values(cf(m)).some(v=>v))(o.cardEmpty=o.cardEmpty||[]).push(m);
  const hw=sessAsc(m.id).map(s=>s.hwd).filter(Boolean).slice(-3);
  if(hw.length===3&&hw.every(x=>x[0]==='✕'))o.push(['y',`🏠 ${m.name} · 홈 과제를 3회 연속 안 했어요 (방법·빈도 조정 고려)`,m.id]);
  const ps=sessAsc(m.id).filter(s=>painD(s)!=null).slice(-3);
  if(ps.length===3&&ps.every(s=>painD(s)>0))o.push(['r',`🟥 ${m.name} · 수업 후 통증이 3회 연속 올라갔어요 (강도·동작 점검, 필요 시 의료진 상담 안내)`,m.id])}
// 재등록 대상: 남은 횟수 8회 이하, 적은 순
function reregList(){return D.members.map(m=>({m,r:remain(m),n:sessAsc(m.id).length})).filter(x=>x.r!=null&&x.r<=8&&!isLost(x.m)).sort((a,b)=>a.r-b.r)}

// 월간 숫자

const OPS_ACT={
  alMore(){D.ui.alAll=!D.ui.alAll;render()},
  rrMsg(b){const m=mem(b.dataset.id);if(!m)return;openM('🔁 재등록 안내 · '+m.name,()=>{MSG=msgs(m,null).filter(x=>x[0][0]==='③');const r=report(m);return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(MSG[0][0])}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn o w" data-act="rrRep" data-id="${m.id}">📈 성과 리포트 보여주러 가기</button><button class="btn o w" style="margin-top:8px" data-act="planOpen" data-id="${m.id}">🗺 다음 12주 계획 만들기</button><div class="note">${r.n?h(r.sum):'수업 기록이 쌓이면 리포트 요약이 나와요.'}</div>`})},
  rrRep(b){closeM();D.ui.tab='mem';D.ui.mview=b.dataset.id;D.ui.msub='rep';D.ui.sid='';render();scrollTo(0,0)},
  rrDone(b){const m=mem(b.dataset.id);if(!m)return;if(cm(m)){toast('센터 앱에 결제를 등록하면 남은 횟수가 자동으로 바뀌어요.');return}const n=parseInt(prompt(`${m.name} 회원이 몇 회를 추가로 등록했나요? (예: 12)\n지금 등록 ${m.total||0}회 · 진행 ${sessAsc(m.id).length}회`),10);if(!(n>0))return;
    m.total=String((num(m.total)||sessAsc(m.id).length)+n);m.renew=(m.renew||[]).concat({date:today(),add:n,ct:Date.now()});render();toast(`${m.name} 회원 재등록 ${n}회를 기록했어요. 남은 ${remain(m)}회`)},
  startCopy(){const m=mem(D.ui.mid);if(!m){toast('회원을 선택해 주세요.');return}if(dupGuard(m.id,($('#sdate')||{}).value||today()))return;const l=sessOf(m.id)[0];if(!l){toast('이 회원의 지난 수업이 아직 없어요.');return}
    const s={id:uid(),mid:m.id,date:($('#sdate')||{}).value||today(),ct:Date.now(),routine:l.routine||'',purpose:l.purpose||'',cond:'',rpe:'',pre:'',post:'',note:'',hwf:l.hwf||'',hwd:'',ph:[],
      items:l.items.map(i=>({sec:i.sec,p:i.p,n:i.n,set:i.set,reps:i.reps,rir:'',kg:'',t:i.t||'',int:i.int||'',done:'',memo:''})),hw:(l.hw||[]).map(x=>Object.assign({},x))};
    D.sessions.push(s);D.ui.sid=s.id;D.ui.tab='cls';render();scrollTo(0,0);toast('지난 수업 운동 목록을 가져왔어요. 무게는 ‘지난 값 채우기’로 넣을 수 있어요.')},
  fillLast(b){const s=curS(),it=s.items[+b.dataset.i],n=fillFrom(s,it);render();toast(n?'지난 값을 채웠어요.':'채울 지난 기록이 없어요.')},
  fillAll(){const s=curS();let n=0;s.items.forEach(it=>{if(it.sec==='본운동'&&fillFrom(s,it))n++});render();toast(n?`${n}개 운동에 지난 값을 채웠어요. 오늘 한 값으로 고쳐 주세요.`:'채울 지난 기록이 없어요.')},
  doneAll(b){const s=curS(),sec=b.dataset.sec;let n=0;s.items.forEach(it=>{if(it.sec===sec&&it.done===''){it.done='✔';n++}});render();toast(n?`${sec} ${n}개를 ✔ 완료로 표시했어요.`:'이미 모두 표시돼 있어요.')}
};
// 빈 칸에만 지난 기록(KG·SET·REPS)을 채운다. 이미 적은 값은 건드리지 않는다.
function fillFrom(s,it){const hn=hint(s,it);if(!hn.last)return 0;const l=hn.last.i;let c=0;
  [['kg',l.kg],['set',l.set],['reps',l.reps]].forEach(p=>{if((it[p[0]]===''||it[p[0]]==null)&&p[1]!==''&&p[1]!=null){it[p[0]]=p[1];c++}});return c}

// 재등록 완료 → 감사 문구 + 연락 기록
(()=>{const f=OPS_ACT.rrDone;OPS_ACT.rrDone=function(b){const m=mem(b.dataset.id),k=m&&(m.renew||[]).length;const r=f.apply(this,arguments);if(m&&(m.renew||[]).length>k){addCall(m,'재등록 안내','재등록 완료');const nm=m.name.split(/[,·]/)[0],add=m.renew[m.renew.length-1].add;
  MSG=[['재등록 감사',`${nm} 회원님, 다시 함께해 주셔서 정말 감사해요 😊\n이번 ${add}회 동안은 지금까지 기록을 바탕으로 다음 단계 목표를 같이 세워서 진행할게요.\n불편한 점이나 바라는 점은 언제든 편하게 말씀해 주세요!`]];
  openM('🔁 재등록 감사 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">재등록 감사</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn o w" data-act="planOpen" data-id="${m.id}">🗺 다음 12주 계획도 같이 보내기</button>`)}return r}})();

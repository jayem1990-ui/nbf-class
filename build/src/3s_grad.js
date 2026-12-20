// 시트 졸업 점검: 앱 사용 실적·백업·대조 도구 (시트는 읽기만, 건드리지 않음)
let GR={mid:''};
const GRAD_MAN=[['cmp','시트와 값 대조: 회원 3명의 최근 수업에서 볼륨·1RM이 같다'],['ph','시트 칸에 넣어 둔 사진 중 필요한 것은 휴대폰·드라이브에 따로 저장했다'],['rst','백업 파일이 제대로 열린다 (아래 ‘백업 파일 점검’ 또는 다른 기기에서 복원)'],['ro','구글 시트를 “읽기 전용 보관본”으로 바꿨다 (삭제 X)']];
function gradData(){const g=(D.cfg=D.cfg||{}).grad=(D.cfg.grad||{start:'',chk:{}});g.chk=g.chk||{};return g}
function gradAuto(){const t=new Date(),d14=iso(new Date(t.getTime()-14*864e5)),rec=D.sessions.filter(s=>s.date>=d14),days=new Set(rec.map(s=>s.date)).size,bk=+localStorage.getItem('nbfc_lastbk')||0,bkd=bk?Math.floor((Date.now()-bk)/864e5):null,d=DB();
  return [
   [d.ex.length>0&&d.routines.length>0,`운동DB·루틴이 앱에 있다 (운동 ${d.ex.length}개 · 루틴 ${d.routines.length}개)`,'설정 → 운동DB 파일 불러오기'],
   [days>=6,`최근 14일 수업 기록 ${rec.length}회 · ${days}일 (6일 이상이면 통과)`,'수업을 앱에만 입력해 보세요'],
   [bkd!=null&&bkd<=7,bkd==null?'백업 파일을 아직 받은 적이 없다':`마지막 백업 ${bkd}일 전 (7일 이내면 통과)`,'아래 “백업 파일 받기”'],
   [syncOn(),syncOn()?'드라이브 연동이 켜져 있다 (기록이 클라우드에도 보관돼요)':'드라이브 연동이 꺼져 있다 (폰 분실·초기화에 취약)','설정 → PC·핸드폰 연동']]}
function gradCard(){const g=gradData(),A1=gradAuto(),st=g.start,dd=st?Math.floor((Date.now()-new Date(st+'T00:00:00'))/864e5):null,okDay=dd!=null&&dd>=14;
  const manOk=GRAD_MAN.every(x=>g.chk[x[0]]),all=A1.every(x=>x[0])&&okDay&&manOk,left=A1.filter(x=>!x[0]).length+(okDay?0:1)+GRAD_MAN.filter(x=>!g.chk[x[0]]).length;
  const row=(ok,t,hint)=>`<div class="row" style="align-items:flex-start;margin-top:6px"><div style="width:22px">${ok?'✅':'⬜'}</div><div class="grow" style="font-size:14px">${h(t)}${ok||!hint?'':`<div class="sub">→ ${h(hint)}</div>`}</div></div>`;
  return `<div class="card"><div class="nm">🎓 구글 시트 졸업 점검</div>
  <div class="bx ${all?'g':'y'}" style="margin-top:6px">${all?'<b>모두 통과했어요.</b> 시트를 읽기 전용 보관본으로 두고 앱만 쓰셔도 돼요.<br><br><b>시트를 읽기 전용으로 바꾸는 법 (PC에서)</b><br>1. 시트 열기 → 맨 아래 시트 탭에서 오른쪽 클릭 → ‘시트 보호’<br>2. ‘권한 설정’ → ‘이 범위를 수정할 때 경고 표시’ 선택 → 완료<br>3. 탭마다 반복 (지우지 마세요 · 예전 기록 보관본이에요)':`아직 <b>${left}가지</b>가 남았어요. 다 통과하기 전에는 시트를 지우지 마세요. 수업 입력은 앱에만 하셔도 돼요.`}</div>
  ${A1.map(x=>row(x[0],x[1],x[2])).join('')}
  <div class="row" style="align-items:flex-start;margin-top:6px"><div style="width:22px">${okDay?'✅':'⬜'}</div><div class="grow" style="font-size:14px">앱으로만 수업 기록 2주 ${st?`(시작 ${h(st)} · ${dd}일째)`:'(아직 시작 안 함)'}<div class="row" style="margin-top:4px">${st?'<button class="mini" data-act="gStart" data-r="1">시작일 지우기</button>':'<button class="mini" data-act="gStart">오늘부터 시작</button>'}</div></div></div>
  ${GRAD_MAN.map(x=>`<label class="row" style="align-items:flex-start;margin-top:8px;font-size:14px"><input type="checkbox" data-act="gTick" data-k="${x[0]}" ${g.chk[x[0]]?'checked':''} style="width:22px;height:22px;margin-right:8px"><span class="grow">${h(x[1])}</span></label>`).join('')}
  <button class="btn o w" style="margin-top:10px" data-act="bkChk">💾 백업 파일 점검 (복원 안 하고 확인만)</button><input type="file" id="bkchk" accept=".json,application/json" style="display:none"><button class="btn o w" style="margin-top:10px" data-act="gCmp">🔍 시트 대조용 계산 보기</button>
  <div class="note">앱이 계산한 볼륨(SET×KG×REPS)과 1RM을 회원별로 보여줘요. 시트의 같은 날 수업 숫자와 비교해 보세요. 이 점검표는 이 기기에만 저장돼요.</div></div>`}
function gradCmp(){const ms=D.members.filter(m=>sessOf(m.id).length).sort((a,b)=>sessOf(b.id)[0].date.localeCompare(sessOf(a.id)[0].date)).slice(0,12);if(!GR.mid&&ms[0])GR.mid=ms[0].id;
  const m=mem(GR.mid),S=m?sessOf(m.id).slice(0,3):[];
  return `<div class="row" style="flex-wrap:wrap;gap:6px">${ms.map(x=>`<button class="mini ${x.id===GR.mid?'':'o'}" data-act="gCmpM" data-id="${h(x.id)}">${h(x.name)}</button>`).join('')||'<div class="note">수업 기록이 있는 회원이 아직 없어요.</div>'}</div>`+S.map(s=>{const it=s.items.filter(i=>i.sec==='본운동'&&i.n);
   return `<div class="card" style="margin-top:8px"><div class="nm" style="font-size:15px">${h(s.date)} · 본운동 총 볼륨 <b>${Math.round(sessVol(s)).toLocaleString()}</b></div>${it.length?`<table style="width:100%;font-size:13px;border-collapse:collapse"><tr style="text-align:left;color:#777"><th>운동</th><th>세트×kg×회</th><th>볼륨</th><th>1RM</th></tr>${it.map(i=>{const v=vol(i),r=rm1s(i);return `<tr style="border-top:1px solid #eee"><td>${h(i.n)}</td><td>${h(i.set)}×${h(i.kg)}×${h(i.reps)}</td><td>${v==null?'-':Math.round(v*10)/10}</td><td>${r?Math.round(r*10)/10:'-'}</td></tr>`}).join('')}</table>`:'<div class="note">본운동 기록 없음</div>'}</div>`}).join('')+'<div class="note">1RM은 시트 주차 규칙(무게×(1+(회수+RIR)/30))이에요. 시트 값과 다르면 그 운동·날짜를 알려 주세요.</div>'}
const GRAD_ACT={
  gStart(b){const g=gradData();g.start=b.dataset.r?'':today();save();render()},
  gTick(b){const g=gradData();g.chk[b.dataset.k]=!!b.checked;save();render()},
  gCmp(){GR.mid='';openM('🔍 시트 대조용 계산',gradCmp)},
  gCmpM(b){GR.mid=b.dataset.id;openM('🔍 시트 대조용 계산',gradCmp)}
};

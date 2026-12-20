/* ---------- 회원 ---------- */
const GOALS=['통증케어','재활','다이어트','체형교정','근력운동','안정성운동'];
const card=m=>m.card||(m.card={date:'',f:{}});
const rv=m=>{m.reval=m.reval&&m.reval.cols?m.reval:{cols:[],m0:{},gi:'',gt:'',memo:''};for(let i=0;i<4;i++)m.reval.cols[i]=m.reval.cols[i]||{date:'',nrs:'',f:{},meas:{}};m.reval.m0=m.reval.m0||{};return m.reval};
const mph=m=>m.ph||(m.ph={card:[],rv:[]});
function vMem(){const m=mem(D.ui.mview);if(m)return vMemD(m);
  $('#main').innerHTML=`<div class="row" style="margin-bottom:10px"><h2 class="grow" style="margin:0">회원 ${D.members.length}명</h2><button class="btn s o" data-act="consultOpen">🆕 상담 노트</button><button class="btn s" data-act="memNew">+ 회원 등록</button></div>
  ${totCard()}${D.members.length>5?memBar():''}<div class="card">${D.members.length?memSorted().map(m=>{const n=sessAsc(m.id).length,r=remain(m),t=tg(m);return `<div class="li" data-act="memOpen" data-id="${m.id}"><div class="grow"><div class="nm">${stDot(m)}${h(m.name)} <span class="sub">${h(m.goal||'')}</span></div><div class="sub">${n}회 진행${r!=null?' · 남은 '+r+'회':''}</div><div>${t.c.map(x=>`<span class="tag r">🚫 ${h(x)}</span>`).join('')}${t.b.map(x=>`<span class="tag">${h(x)}</span>`).join('')}</div></div><span class="sub">›</span></div>`}).join('')+'<div class="note">🔴 횟수 소진 · 🟠 남은 4회 이하 · 🔶 2주 이상 미방문</div>':'<div class="empty">회원을 등록하면 상담카드·수업 기록·리포트를 회원별로 관리할 수 있어요.</div>'}</div>`}
function tagBox(m){const t=tg(m),L=DB().lists;return `<label>체형 태그 <span class="sub">(상담카드에서 자동 감지 + 직접 추가)</span></label>${tgl(m,'body',bodyTags(),'',t.ab)}<label style="margin-top:10px">주의 대상</label>${tgl(m,'caut',L.caut,'red',t.ac)}`}
function top3Html(m){const t=tg(m);if(!t.b.length&&!t.c.length)return '<div class="note">상담카드를 채우거나 태그를 직접 고르면 회원에게 맞는 루틴을 추천해 드려요.</div>';
  const rk=rtRank(m);return rk.slice(0,3).map((r,i)=>`<div class="li" data-act="rtOpen" data-n="${h(r.name)}"><div class="grow"><div class="nm">${i+1}. ${h(r.name)} <span class="sub">${r.score}점</span></div><div class="sub">체형 맞춤 ${r.fit} · 주의 ${r.hit} · 본운동 ${r.n}종</div><div class="sub">${h(r.memo)}</div></div><span class="sub">›</span></div>`).join('')+
   `<details style="margin-top:8px"><summary>전체 루틴 점수</summary><div class="tw"><table><tr><th>루틴</th><th>점수</th><th>맞춤</th><th>주의</th><th class="wr">메모</th></tr>${rk.map(r=>`<tr data-act="rtOpen" data-n="${h(r.name)}"><td>${h(r.name)}</td><td>${r.score}</td><td>${r.fit}</td><td>${r.hit}</td><td class="wr">${h(r.memo)}</td></tr>`).join('')}</table></div></details><div class="note">체형 맞춤 +2점/개 · 주의 −5점/개(본운동 기준) · 주의 부위의 [재활] 루틴은 +10점(감점 없음)</div>`}
function recoHtml(m){const r=recoEx(m),ks=Object.keys(r);if(!ks.length)return '';return `<div class="tw"><table><tr><th>체형 태그</th><th class="wr">① 릴리즈·스트레칭 (1~3주)</th><th class="wr">② 기능·안정화 (1~6주)</th><th class="wr">③ 근력 (기구 → 다관절)</th></tr>${ks.map(k=>`<tr><td><b>${h(k)}</b></td>${r[k].map(g=>`<td class="wr">${h(g.join(', '))||'-'}</td>`).join('')}</tr>`).join('')}</table></div><div class="note">주의 대상에 걸리는 운동은 추천에서 빠져요.</div>`}
function vMemD(m){const sub=D.ui.msub||'sum';$('#hsub').textContent=m.name;const ss=sessOf(m.id);
  let o=`<div class="row" style="margin-bottom:8px"><button class="btn s o" data-act="memBack">‹ 회원 목록</button><span class="grow"></span><button class="btn s" data-act="startFor" data-id="${m.id}">수업 시작</button><button class="btn s o" data-act="msg" data-m="${m.id}">💬</button></div>
  <div class="subt">${[['sum','요약'],['card','📋 상담카드'],['rep','📈 성과 리포트'],['rev','재평가 비교'],['nut','🍚 영양'],['log','운동별 기록·주간요약']].map(t=>`<button class="chip ${sub===t[0]?'on':''}" data-act="msub" data-v="${t[0]}">${t[1]}</button>`).join('')}</div>`;
  if(sub==='sum'){const rr=reregText(m);o+=`<div class="card"><div class="grid g2">${fld('성함',inp(m,'name'))}${fld('운동목적',sel(m,'goal',GOALS,'선택',{nore:1}))}${fld('등록 횟수',inp(m,'total',{im:'numeric',re:1,ph:'예: 24'}))}${fld('진행',`<div class="big">${ss.length}회</div>`)}</div>${rr?`<div class="bx ${rr[0]==='🔴'?'r':rr[0]==='🟢'?'':'y'}">${h(rr)}</div>`:'<div class="note">등록 횟수를 넣으면 남은 횟수와 재등록 상담 시점이 표시돼요.</div>'}${cm(m)?`<div class="note">🏢 센터 앱 기준 남은 ${cm(m).rem}회 (${cAge()} 가져옴). 위 ‘등록 횟수’는 이 회원에겐 쓰지 않아요.</div>`:''}${m.total&&!cm(m)?`<button class="btn o w" style="margin:8px 0" data-act="rrDone" data-id="${m.id}">재등록 완료 기록 (추가 횟수 입력)</button>`:''}${(m.renew||[]).length?`<div class="note">재등록 기록: ${m.renew.map(x=>h(md(x.date))+' +'+x.add+'회').join(' · ')}</div>`:''}${fld('메모',txa(m,'memo'))}</div>
    <div class="card">${tagBox(m)}</div><h3>🎯 루틴 추천 TOP 3</h3><div class="card">${top3Html(m)}</div>${tg(m).b.length?`<h3>추천 운동</h3><div class="card">${recoHtml(m)}</div>`:''}
    <h3>수업 기록 ${ss.length}회</h3><div class="card">${ss.length?ss.slice(0,D.ui.allS===m.id?ss.length:15).map(sessLi).join('')+(ss.length>15&&D.ui.allS!==m.id?`<button class="btn o w" style="margin-top:8px" data-act="allS" data-id="${m.id}">이전 수업 ${ss.length-15}회 더 보기</button>`:''):'<div class="empty">아직 수업 기록이 없어요.</div>'}</div><button class="btn d w" data-act="delMem" data-id="${m.id}">회원 삭제</button>`}
  else if(sub==='card')o+=vCard(m);else if(sub==='rep')o+=vReport(m);else if(sub==='rev')o+=vReval(m);else if(sub==='nut')o+=vNut(m);else o+=vLog(m);
  $('#main').innerHTML=o}

/* ---------- 상담카드 ---------- */
const BODYP=['머리 · 목','어깨','날개뼈 · 쇄골 (정면 = 쇄골 각)','팔 (팔꿈치 · 손목)','흉추 · 흉곽','요추 · ASIS (정면 = ASIS 좌우 높이)','골반','고관절 · 엉덩이','무릎','발목 · 발'];
const EVK={};EV.forEach(e=>EVK[e.k]=e);
const esel=(f,k,ph)=>`<select data-o="${ref(f)}" data-f="${k}" data-up="ctags">${opt(EVK[k].o,f[k]||'',ph)}</select>`;
function cardWarn(m){const f=cf(m),p=parqN(m);return (p?`<div class="bx r">⚠ PAR-Q 주의 ${p}건 — 의료진 소견을 확인한 뒤 진행해 주세요.</div>`:'')+(f.cons==='아니오'?'<div class="bx y">⚠ 동의 미확인 — 사진 촬영·활용 전에 동의를 받아 주세요.</div>':'')}
function ctagsHtml(m){const t=tg(m);return `<div><span class="sub">체형 태그 (자동 감지)</span><br>${t.ab.map(x=>`<span class="tag">${h(x)}</span>`).join('')||'<span class="sub">-</span>'}</div><div style="margin-top:6px"><span class="sub">주의 대상 (자동 감지)</span><br>${t.ac.map(x=>`<span class="tag r">🚫 ${h(x)}</span>`).join('')||'<span class="sub">-</span>'}</div>`}
function vCard(m){const c=card(m),f=c.f,T=(k,l,ph)=>fld(l,inp(f,k,{up:'ctags',ph})),S=(k,l,arr)=>fld(l,`<select data-o="${ref(f)}" data-f="${k}" data-up="ctags">${opt(arr,f[k]||'','선택')}</select>`),P=mph(m);
  return `<div id="cwarn">${cardWarn(m)}</div><div class="card"><div class="grid g2">${fld('성함',inp(m,'name'))}${fld('운동목적',sel(m,'goal',GOALS,'선택',{nore:1}))}${fld('상담일 '+dow(c.date),inp(c,'date',{type:'date',re:1}))}</div></div>
  <h3>문진</h3><div class="card">${T('q0','① 운동 목적')}${T('q1','② 불편한 곳 (가장 불편한 곳)')}<div class="grid g2">${S('q2','③ 통증 양상',['뻐근함','찌릿함','저림','날카로움','묵직함','쑤심','기타'])}${T('q2x','양상 직접 입력')}</div>
   <div class="fld"><label>④ 통증 강도 (NRS 0~10)</label>${nrs(f,'q3')}</div>${T('q4','⑤ 직업 · 업무 패턴')}${T('q5','⑥ 발생 시기 · 원인')}${T('q6','⑦ 악화 동작 / 완화 동작')}
   <div class="grid g2">${S('q7','⑧ 스트레스 · 피로도',['낮음','보통','높음'])}${S('q9','⑩ 수면의 질',['좋음','보통','나쁨'])}</div>${T('q8','⑨ 식습관 · 음주 · 흡연')}
   <label>⑪ PAR-Q</label><div class="grid g2">${S('p0','① 심장질환 · 고혈압',['예','아니오'])}${S('p1','② 운동 중 흉통 · 어지럼',['예','아니오'])}${S('p2','③ 관절 · 뼈 문제',['예','아니오'])}${S('p3','④ 임신 · 최근 수술',['예','아니오'])}</div>
   ${T('q11','⑫ 희망 빈도 · 가능 요일 / 시간')}${S('cons','⑬ 개인정보 · 사진촬영 동의',['예','아니오'])}<div class="note">레슨 중 피드백을 위해 사진·영상을 자주 찍어요. 동의하시면 홍보용으로 활용될 수 있음을 안내</div>
   ${[1,2,3,4].map(i=>T('n'+i,'메모 '+i)).join('')}</div>
  <h3>과거력</h3><div class="card">${['① 병원 진단명','② 사고 · 낙상 이력','③ 시술 · 수술 여부','④ 현재 치료 · 복용 약','⑤ 가족력','⑥ 재발 빈도 · 지속 기간','⑦ 의사 소견 · 주의사항'].map((l,i)=>T('h'+i,l)).join('')}
   <div class="grid g2">${S('h7','⑧ 영상검사 (X-ray · MRI)',['없음','X-ray','MRI','X-ray+MRI','기타'])}${T('h7x','영상검사 내용')}</div>${[1,2,3,4].map(i=>T('hn'+i,'메모 '+i)).join('')}</div>
  <h3>체형분석</h3>${BODYP.map((b,i)=>`<div class="card"><div class="nm">${b}</div><div class="grid g3" style="margin-top:6px">${['정면','측면','후면'].map((v,j)=>fld(v,esel(f,'b'+i+'_'+j,'-'))).join('')}</div>${inp(f,'b'+i+'_m',{ph:'메모 (각도 · 수치 등)'})}</div>`).join('')}
  <div class="card"><div class="nm">척추 측만</div><div class="grid g3" style="margin-top:6px">${fld('흉추',esel(f,'b10_0','-'))}${fld('요추',esel(f,'b10_1','-'))}${fld('형태',esel(f,'b10_2','-'))}</div>${inp(f,'b10_m',{ph:'메모 (Cobb 각 등)'})}</div>
  <h3>동작 검사</h3><div class="card">${[['후면 상지 컴플렉스','좌','우'],['한발 서기','좌','우'],['눈 감고 보행','결과','이탈 방향'],['토마스 테스트','좌','우']].map((r,i)=>`<div class="nm" style="margin-top:${i?10:0}px">${r[0]}</div><div class="grid g2" style="margin-top:4px">${fld(r[1],esel(f,'m'+i+'_l','-'))}${fld(r[2],esel(f,'m'+i+'_r','-'))}</div>${inp(f,'m'+i+'_n',{ph:'비고'})}`).join('')}</div>
  <h3>기타 (부위 직접 입력)</h3><div class="card">${[1,2,3,4].map(i=>`<div class="grid g2" style="margin-bottom:6px">${inp(f,'o'+i+'_n',{ph:'부위'})}${inp(f,'o'+i+'_v',{ph:'내용'})}</div>`).join('')}${fld('특이사항',txa(f,'note',{up:'ctags'}))}${fld('키워드',inp(f,'kw'))}</div>
  <div class="sec"><span>📷 상담 사진 <span class="sub">① 정면 ② 측면 ③ 후면 ④ 동작</span></span><button class="btn s o" data-act="phAdd" data-t="c:${m.id}">+ 사진</button></div><div class="card">${P.card.length?`<div class="phs">${P.card.map(id=>phImg(id,'c:'+m.id)).join('')}</div>`:'<div class="note">정면·측면·후면·동작 사진을 남겨 두면 재평가 때 나란히 비교할 수 있어요.</div>'}</div>
  <h3>🎯 자동 분석 · 추천 운동</h3><div class="card"><div id="ctags">${ctagsHtml(m)}</div><div style="margin-top:10px">${tagBox(m)}</div><button class="btn o w" style="margin-top:10px" data-act="rerender">추천 운동 새로 보기</button></div>
  ${tg(m).b.length?`<div class="card">${recoHtml(m)}</div>`:''}<h3>루틴 추천 TOP 3</h3><div class="card">${top3Html(m)}</div>`}

/* ---------- 성과 리포트 ---------- */
function exStats(m,filterKg){const g={},L=logOf(m.id);L.forEach(r=>{const k=kgNum(r.i);if(filterKg&&!(k>0))return;(g[r.i.n]=g[r.i.n]||[]).push(r)});return g}
function strength(m){const g=exStats(m,true),a=Object.keys(g).filter(n=>g[n].length>=2).map(n=>{const f=g[n][0].i,l=g[n][g[n].length-1].i;return {n,d:(kgNum(l)-kgNum(f))/kgNum(f)}});
  return {y:a.length,x:a.filter(z=>z.d>0).length,avg:avg(a.map(z=>z.d))}}
function report(m){const ss=sessAsc(m.id),n=ss.length,Rp={n,ss};if(!n)return Rp;
  Rp.from=ss[0].date;Rp.to=ss[n-1].date;Rp.weeks=Math.ceil(((new Date(Rp.to)-new Date(Rp.from))/864e5+1)/7);
  const pre=ss.map(s=>num(s.pre)).filter(x=>x!=null);if(pre.length){Rp.p0=avg(pre.slice(0,3));Rp.p1=avg(pre.slice(-3));const d=Rp.p0-Rp.p1;Rp.pd=d;Rp.pp=Rp.p0?d/Rp.p0:0;Rp.pok=d>=2||(d>=1&&Rp.pp>=.3)}
  const vs=ss.map(sessVol).filter(v=>v>0);if(vs.length){Rp.v0=avg(vs.slice(0,3));Rp.v1=avg(vs.slice(-3));Rp.vp=Rp.v0?(Rp.v1-Rp.v0)/Rp.v0:null}
  Rp.hw=hwRate(m.id);Rp.d30=ss.filter(s=>(new Date(today())-new Date(s.date))/864e5<=30).length;
  const g=exStats(m,true);Rp.top=Object.keys(g).map(nm=>{const a=g[nm],f=a[0].i,l=a[a.length-1].i,r0=rm1r(f),r1=rm1r(l);return {n:nm,c:a.length,k0:kgNum(f),k1:kgNum(l),r0,r1,p:a.length>=2&&r0?(r1-r0)/r0:null}}).sort((a,b)=>b.c-a.c).slice(0,20);
  Rp.sp=avg(Rp.top.filter(t=>t.p!=null).map(t=>t.p));const C=revCmp(m);Rp.imp=C.rows.filter(r=>r.j==='up');Rp.pri=C.pri;Rp.rereg=reregText(m);
  const sm=[`${Rp.weeks}주간 ${n}회 운동`];if(Rp.pd>0)sm.push(`통증 ${Math.round(Rp.pp*100)}% 감소${Rp.pok?' (의미 있는 개선)':''}`);if(Rp.sp!=null&&Rp.sp!==0)sm.push(`주요 운동 추정 근력 평균 ${Rp.sp>0?'+':''}${Math.round(Rp.sp*100)}%`);if(Rp.imp.length)sm.push(`재평가 ${Rp.imp.length}개 항목 개선`);if(Rp.hw!=null)sm.push(`홈 과제 수행률 ${pct(Rp.hw)}`);
  Rp.sum=sm.join(' · ');return Rp}
function vReport(m){const P=report(m);if(!P.n)return '<div class="empty">수업 기록이 쌓이면 리포트가 나와요.</div>';const dt=d=>d.replace(/-/g,'.');
  return `<div class="card"><div class="nm">${h(m.name)} 회원님 · ${dt(P.from)} ~ ${dt(P.to)}</div><div class="bx">${h(P.sum)}</div>${P.rereg?`<div class="bx y">📣 ${h(P.rereg)}</div>`:'<div class="note">📣 요약 탭에 등록 횟수를 넣으면 남은 횟수와 재등록 상담 시점이 표시돼요.</div>'}</div>
  <div class="card">${kv('총 운동',P.n+'회')}${kv('운동 기간',P.weeks+'주')}${kv('최근 30일',P.d30+'회')}
   ${P.p0!=null?kv('통증 NRS (처음 3회 → 최근 3회)',`${fmt(P.p0)} → ${fmt(P.p1)}${P.pok?' <span class="up">✅ 의미 있는 개선</span>':''}`):''}
   ${P.v0!=null?kv('회당 볼륨 (처음 3회 → 최근 3회)',`${fmt(P.v0,0)} → ${fmt(P.v1,0)}${P.vp>0?` <span class="up">▲ ${Math.round(P.vp*100)}% 늘었어요</span>`:''}`):''}
   ${P.hw!=null?kv('홈 과제 수행률',pct(P.hw)):''}${kv('재평가 개선 항목',P.imp.length+'개')}</div>
  <h3>통증 변화 (세션별 NRS · 수업 전)</h3><div class="card">${spark(P.ss.map(s=>num(s.pre)),'#e24840',10)}</div>
  <h3>회당 운동량 (볼륨)</h3><div class="card">${spark(P.ss.map(s=>sessVol(s)||null),'#53707f')}</div>
  <h3>주요 운동 중량 변화</h3><div class="card">${P.top.length?`<div class="tw"><table><tr><th>운동</th><th>횟수</th><th>처음 KG</th><th>최근 KG</th><th>변화</th><th>처음 1RM</th><th>최근 1RM</th><th>근력 변화</th></tr>${P.top.map(t=>`<tr><td>${h(t.n)}</td><td>${t.c}</td><td>${fmt(t.k0)}</td><td>${fmt(t.k1)}</td><td>${t.k1>t.k0?`<span class="up">▲ ${fmt(t.k1-t.k0)}</span>`:t.k1<t.k0?`<span class="dn">▼ ${fmt(t.k0-t.k1)}</span>`:'-'}</td><td>${fmt(t.r0)}</td><td>${fmt(t.r1)}</td><td>${t.p==null?'-':(t.p>0?'+':'')+Math.round(t.p*100)+'%'}</td></tr>`).join('')}</table></div><div class="note">※ 추정 1RM = 무게 × (1 + 반복수 ÷ 30) (Epley 공식). 반복수가 달라져도 근력이 얼마나 늘었는지 비교할 수 있어요. 맨몸 운동은 빠져요.</div>`:'<div class="note">무게를 기록한 운동이 아직 없어요.</div>'}</div>
  ${measCard(m)}<h3>😊 재평가에서 좋아진 항목</h3><div class="card">${P.imp.length?P.imp.map(r=>`<div class="kv"><span>${h(r.l)}</span><b>${h(r.i)} → ${h(r.v)}</b></div>`).join(''):'<div class="note">재평가를 입력하면 좋아진 항목이 여기에 모여요.</div>'}</div>
  <h3>🎯 다음 목표</h3><div class="card">${P.pri.length?P.pri.map(r=>`<div class="kv"><span>${h(r.l)}</span><b>${h(r.v)}</b></div>`).join(''):'<div class="note">재평가 비교에서 남은 과제가 여기에 나와요.</div>'}${fld('다음 목표 메모',txa(rv(m),'next'))}</div>
  <button class="btn w noprint" data-act="repImg" data-id="${m.id}">📷 카톡용 성과 이미지 만들기</button><button class="btn o w noprint" style="margin-top:8px" data-act="monImg" data-id="${m.id}">📅 월간 변화 리포트 이미지</button><button class="btn o w noprint" style="margin-top:8px" data-act="planOpen" data-id="${m.id}">🗺 다음 12주 계획 (재등록 상담용)</button><button class="btn o w noprint" style="margin-top:8px" data-act="csvOne" data-id="${m.id}">📤 기록로그 엑셀(CSV) 받기 · 시트 대조용</button><button class="btn o w noprint" style="margin-top:8px" data-act="baOpen" data-id="${m.id}">📸 전후 사진 비교 이미지</button><button class="btn o w noprint" style="margin-top:8px" data-act="print">인쇄 · PDF 저장</button>`}

/* ---------- 재평가 비교 ---------- */
const MDIR=[1,1,1,1,1,1,1,1,-1,0,-1,1,-1];
function revCmp(m){const r=rv(m),f=cf(m),rows=[],li=(()=>{let x=-1;r.cols.forEach((c,i)=>{if(c.date||Object.keys(c.f||{}).some(k=>c.f[k])||c.nrs!=='')x=i});return x})();
  EV.forEach(e=>{const i=f[e.k]||'';let v='';r.cols.forEach(c=>{if(c.f&&c.f[e.k])v=c.f[e.k]});
    const j=!i||!v?'':v===i?'same':v===e.n?'up':i===e.n?'down':'chg';rows.push({k:e.k,l:e.l,n:e.n,i,v,j})});
  const cnt=j=>rows.filter(x=>x.j===j).length;
  return {rows,li,sum:`개선 ${cnt('up')} · 악화 ${cnt('down')} · 그대로 ${cnt('same')} · 변화 ${cnt('chg')}`,pri:rows.filter(x=>x.j==='down'||x.j==='chg'||(x.j==='same'&&x.v!==x.n))}}
const JT={up:'<span class="up">▲ 개선</span>',down:'<span class="bad">▼ 악화</span>',same:'동일',chg:'<span class="dn">변화</span>','':''};
function blockStat(m,i){const ss=sessAsc(m.id).slice(i*10,i*10+10);if(!ss.length)return null;const a=f=>avg(ss.map(f).filter(x=>x!=null));
  return {pre:a(s=>num(s.pre)),post:a(s=>num(s.post)),rpe:a(s=>RPEMID[s.rpe]||null),rir:a(sessRir),vol:ss.reduce((t,s)=>t+sessVol(s),0)}}
function measRow(m,ix){const r=rv(m),vals=[r.m0[ix]].concat(r.cols.map(c=>(c.meas||{})[ix])).map(num),i=vals[0];let l=null;vals.slice(1).forEach(v=>{if(v!=null)l=v});
  let ch='';if(i!=null&&l!=null){const d=l-i,dr=MDIR[ix];ch=d===0?'동일':dr===0?(d>0?'+':'')+fmt(d):(d*dr>0?`<span class="up">▲ 개선 (${d>0?'+':''}${fmt(d)})</span>`:`<span class="bad">▼ 악화 (${d>0?'+':''}${fmt(d)})</span>`)}
  return {vals,i,l,ch}}
function vReval(m){const r=rv(m),f=cf(m),n=sessAsc(m.id).length,C=revCmp(m),st=strength(m),H=['초기(상담)','10회','20회','30회','40회'];
  const shown=C.rows.filter(x=>x.i||x.v||r.cols.some(c=>c.f&&c.f[x.k]));
  let nl='';r.cols.forEach(c=>{if(c.nrs!==''&&c.nrs!=null)nl=c.nrs});const n0=f.q3,nd=n0!==''&&n0!=null&&nl!==''?num(nl)-num(n0):null;
  const gi=r.gi===''||r.gi==null?null:+r.gi,gm=gi==null?null:measRow(m,gi),gt=num(r.gt);let gtxt='';
  if(gm&&gm.i!=null&&gm.l!=null&&gt!=null&&gt!==gm.i){const rate=Math.max(0,(gm.l-gm.i)/(gt-gm.i));gtxt=`${fmt(gm.i)} → ${fmt(gm.l)} (${gt<gm.i?'줄이기':'늘리기'}) · 달성률 ${Math.round(rate*100)}%${rate>=1?' 🎉 달성':''}`}
  return `<div class="card"><div class="nm">재평가 비교 <span class="sub">10회 간격</span></div><div class="bx">${h(C.sum)}</div>
   <div class="tw" style="margin-top:8px"><table><tr><th></th>${H.map(x=>`<th>${x}</th>`).join('')}</tr>
    <tr><td>측정일</td><td>${h(card(m).date||'-')}</td>${r.cols.map(c=>`<td>${h(c.date||'-')}</td>`).join('')}</tr>
    <tr><td>진행 상태</td><td>-</td>${r.cols.map((c,i)=>`<td>${n>=(i+1)*10?'✔ 도달':`대기 (${(i+1)*10-n}회 남음)`}</td>`).join('')}</tr>
    <tr><td></td><td><button class="mini" data-act="rvEdit" data-i="-1">초기 수치</button></td>${r.cols.map((c,i)=>`<td><button class="mini" data-act="rvEdit" data-i="${i}">${c.date?'수정':'입력'}</button></td>`).join('')}</tr></table></div></div>
  <h3>통증 · 운동 요약 (자동)</h3><div class="card"><div class="tw"><table><tr><th></th>${H.map(x=>`<th>${x}</th>`).join('')}<th>변화</th></tr>
   <tr><td>통증 강도 NRS</td><td>${h(n0==null?'':n0)}</td>${r.cols.map(c=>`<td>${h(c.nrs==null?'':c.nrs)}</td>`).join('')}<td>${nd==null?'':nd<0?`<span class="up">▲ 개선 (${nd})</span>`:nd>0?`<span class="bad">▼ 악화 (+${nd})</span>`:'동일'}</td></tr>
   ${[['평균 통증 (전)','pre',1],['평균 통증 (후)','post',1],['평균 RPE','rpe',1],['평균 RIR','rir',1],['총 볼륨','vol',0]].map(k=>`<tr><td>${k[0]}</td><td>-</td>${[0,1,2,3].map(i=>{const b=blockStat(m,i);return `<td>${b&&b[k[1]]!=null?fmt(b[k[1]],k[2]):''}</td>`}).join('')}<td></td></tr>`).join('')}</table></div><div class="note">각 칸은 해당 10회 구간(1~10회, 11~20회 …)의 수업 기록에서 자동 계산돼요.</div></div>
  <h3>체형 · 동작 비교</h3><div class="card">${shown.length?`<div class="tw"><table><tr><th>항목</th>${H.map(x=>`<th>${x}</th>`).join('')}<th>최근값</th><th>변화</th></tr>${shown.map(x=>`<tr><td>${h(x.l)}</td><td>${h(x.i)}</td>${r.cols.map(c=>`<td>${h((c.f||{})[x.k]||'')}</td>`).join('')}<td>${h(x.v)}</td><td>${JT[x.j]}</td></tr>`).join('')}</table></div>`:'<div class="note">상담카드의 체형분석·동작 검사를 채우고, 10회마다 재평가를 입력하면 자동으로 비교돼요.</div>'}
   <div class="note">판정 규칙: 최근값이 처음과 같으면 동일 · 정상(양호/없음)이 되면 ▲ 개선 · 정상이었다가 달라지면 ▼ 악화 · 그 밖은 변화</div></div>
  <h3>🎯 다음 사이클 우선 과제</h3><div class="card">${C.pri.length?C.pri.map(x=>`<div class="kv"><span>${h(x.l)}</span><b>${h(x.v)} ${JT[x.j]}</b></div>`).join(''):'<div class="note">재평가를 입력하면 남은 과제가 자동으로 정리돼요.</div>'}</div>
  <h3>측정 수치</h3><div class="card"><div class="tw"><table><tr><th>지표</th>${H.map(x=>`<th>${x}</th>`).join('')}<th>최근값</th><th>변화</th></tr>${MEAS.map((nm,ix)=>{const q=measRow(m,ix);return `<tr><td>${h(nm)}</td>${q.vals.map(v=>`<td>${v==null?'':fmt(v)}</td>`).join('')}<td>${q.l==null?'':fmt(q.l)}</td><td>${q.ch}</td></tr>`}).join('')}</table></div></div>
  <h3>목표 지표</h3><div class="card"><div class="grid g2">${fld('지표 선택',`<select data-o="${ref(r)}" data-f="gi" data-re="1"><option value="">선택</option>${MEAS.map((x,i)=>`<option value="${i}" ${String(r.gi)===String(i)?'selected':''}>${h(x)}</option>`).join('')}</select>`)}${fld('목표값',inp(r,'gt',{im:'decimal',re:1}))}</div>${gtxt?`<div class="bx">${gtxt}</div>`:'<div class="note">지표와 목표값을 넣고, 초기·최근 수치가 있으면 달성률이 나와요.</div>'}
   ${kv('근력 향상 (자동)',st.y?`${st.x} / ${st.y}개 운동 무게 증가 · 평균 ${st.avg>=0?'+':''}${Math.round(st.avg*100)}%`:'기록이 2회 이상인 운동이 아직 없어요')}</div>
  <h3>종합 메모</h3><div class="card">${txa(r,'memo',{ph:'변화 요약, 다음 단계 계획'})}</div>
  <div class="sec"><span>📷 사진 비교 <span class="sub">정면 · 측면 · 후면 · 동작</span></span><button class="btn s o" data-act="phAdd" data-t="r:${m.id}">+ 사진</button></div><div class="card">${mph(m).card.length||mph(m).rv.length?`${mph(m).card.length?`<div class="sub">초기 (상담)</div><div class="phs">${mph(m).card.map(id=>phImg(id)).join('')}</div>`:''}${mph(m).rv.length?`<div class="sub" style="margin-top:8px">재평가</div><div class="phs">${mph(m).rv.map(id=>phImg(id,'r:'+m.id)).join('')}</div>`:''}`:'<div class="note">상담 사진과 재평가 사진을 나란히 볼 수 있어요.</div>'}</div>`}
function rvForm(m,ci){const r=rv(m);if(ci<0)return `<div class="note">초기 체형·동작 값은 상담카드에서 가져와요. 여기서는 초기 측정 수치만 넣어요.</div><div class="card">${MEAS.map((nm,ix)=>fld(nm,inp(r.m0,ix,{im:'decimal'}))).join('')}</div><button class="btn w" data-act="mdone">저장</button>`;
  const c=r.cols[ci],f=cf(m);c.f=c.f||{};c.meas=c.meas||{};
  return `<div class="card">${fld('측정일',inp(c,'date',{type:'date'}))}<label>통증 강도 NRS</label>${nrs(c,'nrs')}<button class="btn o w" style="margin-top:10px" data-act="rvCopy" data-i="${ci}">이전 값 불러와서 달라진 것만 고치기</button></div>
  <h3>체형 · 동작</h3><div class="card">${EV.map(e=>`<div class="fld"><label>${h(e.l)} <span class="sub">· 초기 ${h(f[e.k]||'-')}</span></label><select data-o="${ref(c.f)}" data-f="${e.k}">${opt(e.o,c.f[e.k]||'','-')}</select></div>`).join('')}</div>
  <h3>측정 수치</h3><div class="card">${MEAS.map((nm,ix)=>fld(nm,inp(c.meas,ix,{im:'decimal'}))).join('')}</div><button class="btn w" data-act="mdone">저장</button>`}

/* ---------- 운동별 기록 · 주간요약 ---------- */
// 주차 묶기: 시트에서 가져온 수업(주차 번호 wk가 모두 있을 때)은 시트의 주차 그대로, 아니면 수업 6회 = 1주차
const wkIdx=(ss,i)=>ss.every(s=>+s.wk>0)?+ss[i].wk-1:Math.floor(i/6);
function weekly(m){const ss=sessAsc(m.id),W=[];ss.forEach((s,i)=>{const w=wkIdx(ss,i);(W[w]=W[w]||[]).push(s)});
  return W.map((a,w)=>a&&{a,w}).filter(Boolean).map(({a,w})=>{const A=f=>avg(a.map(f).filter(x=>x!=null)),v=a.reduce((t,s)=>t+sessVol(s),0),hw=a.map(s=>s.hwd).filter(Boolean);
    return {w:w+1,n:a.length,vol:v,avgv:v/a.length,rpe:A(s=>RPEMID[s.rpe]||null),rir:A(sessRir),pre:A(s=>num(s.pre)),post:A(s=>num(s.post)),bad:a.filter(s=>s.cond==='불편함'||s.cond==='힘듬').length,hw:hw.length?hw.reduce((t,x)=>t+(x[0]==='✔'?1:x[0]==='△'?.5:0),0)/hw.length:null}})}
function vLog(m){const ss=sessAsc(m.id),n=ss.length;if(!n)return '<div class="empty">수업 기록이 쌓이면 주간요약과 운동별 기록이 나와요.</div>';
  const W=weekly(m),g=exStats(m,false),names=Object.keys(g).sort((a,b)=>g[b].length-g[a].length),pa=avg(ss.map(s=>num(s.pre)).filter(x=>x!=null)),po=avg(ss.map(s=>num(s.post)).filter(x=>x!=null));
  const cur=g[D.ui.lex]?D.ui.lex:names[0],recs=cur?g[cur]:[];
  return `<h3 style="margin-top:0">주간요약</h3><div class="card">${kv('총 운동 횟수',n+'회')}${kv('마지막 운동일',ss[n-1].date)}${kv('다음 재평가',n%10===0?'🔔 지금 재평가':(10-n%10)+'회 후')}${kv('평균 통증 (전 → 후)',pa==null?'-':fmt(pa)+' → '+(po==null?'-':fmt(po)))}${kv('PAR-Q',parqN(m)?'<span class="bad">⚠ 확인 필요</span>':'이상 없음')}</div>
  <div class="card"><div class="tw"><table><tr><th>주차</th><th>운동</th><th>총 볼륨</th><th>회당 평균</th><th>전주 대비</th><th>RPE</th><th>RIR</th><th>통증 전</th><th>통증 후</th><th>변화</th><th>컨디션 주의</th><th>과제</th></tr>${W.map((w,i)=>{const p=i&&W[i-1].vol?(w.vol-W[i-1].vol)/W[i-1].vol:null,d=w.pre!=null&&w.post!=null?w.post-w.pre:null;return `<tr><td>${w.w}주차</td><td>${w.n}회</td><td>${fmt(w.vol,0)}</td><td>${fmt(w.avgv,0)}</td><td>${p==null?'-':`<span class="${p>=0?'up':'dn'}">${p>=0?'▲':'▼'} ${Math.abs(Math.round(p*100))}%</span>`}</td><td>${w.rpe==null?'':fmt(w.rpe)}</td><td>${w.rir==null?'':fmt(w.rir)}</td><td>${w.pre==null?'':fmt(w.pre)}</td><td>${w.post==null?'':fmt(w.post)}</td><td>${d==null?'':d<0?`<span class="up">▼ ${fmt(-d)}</span>`:d>0?`<span class="bad">▲ ${fmt(d)}</span>`:'0'}</td><td>${w.bad||''}</td><td>${w.hw==null?'':pct(w.hw)}</td></tr>`}).join('')}</table></div><div class="note">시트와 같이 수업 6회를 1주차로 묶어요.</div></div>
  ${partSetsHtml(m)}<h3>운동별 기록</h3><div class="card">${names.length?`<div class="tw"><table><tr><th>운동</th><th>처음 KG</th><th>최근 KG</th><th>최고 KG</th><th>최고 기록일</th><th>최근 REPS</th><th>수행</th><th>누적 볼륨</th></tr>${names.map(nm=>{const a=g[nm],k=a.filter(r=>kgNum(r.i)!=null),mx=k.slice().sort((x,y)=>kgNum(y.i)-kgNum(x.i))[0];return `<tr data-act="lex" data-n="${h(nm)}"><td>${h(nm)}</td><td>${k.length?fmt(kgNum(k[0].i)):''}</td><td>${k.length?fmt(kgNum(k[k.length-1].i)):''}</td><td>${mx?fmt(kgNum(mx.i)):''}</td><td>${mx?md(mx.s.date):''}</td><td>${h(a[a.length-1].i.reps)}</td><td>${a.length}회</td><td>${fmt(a.reduce((t,r)=>t+(vol(r.i)||0),0),0)}</td></tr>`}).join('')}</table></div><div class="note">운동 이름을 누르면 아래에 날짜별 기록과 그래프가 나와요.</div>`:'<div class="note">본운동 기록이 아직 없어요.</div>'}</div>
  ${cur?`<div class="card"><label>운동 선택</label><select data-chg="lexSel">${names.map(x=>`<option ${x===cur?'selected':''}>${h(x)}</option>`).join('')}</select>${spark(recs.map(r=>kgNum(r.i)),'#53707f')}<div class="tw"><table><tr><th>날짜</th><th>SET</th><th>KG</th><th>REPS</th><th>RIR</th><th>볼륨</th><th>다음 추천</th></tr>${recs.slice().reverse().map(r=>`<tr><td>${r.s.date}</td><td>${h(r.i.set)}</td><td>${h(r.i.kg)}</td><td>${h(r.i.reps)}</td><td>${h(r.i.rir)}</td><td>${fmt(vol(r.i),0)}</td><td>${r.rec==='증량'?'🟩 증량':r.rec==='통증'?'🟥 통증':r.rec}</td></tr>`).join('')}</table></div></div>`:''}`}

/* ---------- 회원 전달용 · 메시지 ---------- */
function handout(title,items,min){const rows=items.filter(i=>i.n).map(i=>{const e=exOf(i.p,i.n);return {s:i.s||i.sec,n:i.n.replace(/\+/g,' → '),rx:prescMember({n:i.n,set:i.set,reps:i.reps,sec:i.s?i.sec:i.t}),c:i.cue||(e?e.c:'')}});
  const txt=`[${CENTER}] ${title}${min?' · ⏱ 약 '+min+'분':''}\n\n`+rows.map(r=>`[${r.s}] ${r.n}\n  ${r.rx}${r.c?'\n  '+r.c:''}`).join('\n\n');
  return {txt,html:`<div class="card"><div class="nm">${h(title)}${min?` <span class="sub">⏱ 약 ${min}분</span>`:''}</div><div class="tw" style="margin-top:8px"><table><tr><th>구간</th><th>운동</th><th>처방</th><th class="wr">이렇게 해보세요</th></tr>${rows.map(r=>`<tr><td>${h(r.s)}</td><td class="wr" style="min-width:110px"><b>${h(r.n)}</b></td><td>${h(r.rx)}</td><td class="wr">${h(r.c)}</td></tr>`).join('')}</table></div><div class="note">주의사항·내부 메모는 빠지고, 회원에게 보여줄 내용만 담겨요.</div></div><div class="row noprint"><button class="btn grow" data-act="copyT">전체 복사</button><button class="btn o" data-act="print">인쇄 · PDF</button></div>`}}
let COPY='';
function msgs(m,s){const nm=(m.name?m.name+' ':'')+'회원님, ',o=[],n=sessAsc(m.id).length,tot=num(m.total);
  if(s){const d=new Date(s.date+'T00:00:00'),ex0=s.items.filter(i=>i.sec==='본운동'&&i.n),ex=uniq(ex0.map(i=>i.n)).map(n=>{const k=ex0.filter(i=>i.n===n).length;return [ex0.find(i=>i.n===n),k]}).map(([i,k])=>'• '+i.n.replace(/\+/g,' → ')+(String(i.kg||'').trim()!==''?' '+i.kg+'kg':'')+(i.reps!==''&&i.reps!=null?' × '+i.reps+'회':'')+(i.set?' × '+i.set+'세트':'')+(k>1?'  ×'+k:'')),
    hw=(s.hw||[]).filter(x=>x.n).map(x=>'• '+x.n+(x.set?' '+x.set+'세트':'')+(x.reps?' × '+x.reps+'회':x.t?' × '+String(x.t).replace(/s$/,'')+'초':''));
    o.push(['수업 후 메시지',`[${CENTER}] ${d.getMonth()+1}월 ${d.getDate()}일 수업 정리 💪\n\n■ 오늘 한 운동\n${ex.join('\n')||'• (기록 없음)'}${s.good?`\n\n■ 오늘 좋았던 점\n${s.good}`:''}${hw.length?`\n\n■ 홈 과제${s.hwf?' ('+s.hwf+')':''}\n${hw.join('\n')}`:''}\n\n${m.name?m.name+' 회원님, ':''}오늘도 수고 많으셨어요. 운동 후 통증이나 불편한 느낌이 있으면 편하게 말씀해 주세요. 다음 수업 때 뵙겠습니다 :)`])}
  o.push(['① 수업 전날 리마인드',nm+'내일 수업 안내드려요 😊 편한 운동복과 물만 챙겨 오시면 됩니다. 몸 상태가 평소와 다르거나 통증이 있으면 미리 알려 주세요. 내일 뵙겠습니다!']);
  o.push(['② 결석한 날',nm+'오늘 수업에 못 오셔서 연락드려요. 혹시 몸이 안 좋으시거나 일이 생기신 건 아닌지요? 편하실 때 다음 수업 가능한 날짜 알려 주시면 일정 맞춰 드리겠습니다.']);
  o.push(['③ 남은 횟수 안내 (남은 횟수 자동)',cm(m)?nm+`현재 ${Math.max(cm(m).rem,0)}회 남았습니다. 남은 기간에 재평가를 한 번 진행해서 처음과 달라진 점을 같이 확인하고, 다음 단계 계획도 상의드리고 싶어요. 편하신 수업 날에 10분 정도 시간 괜찮으실까요?`:tot?nm+`현재 등록하신 ${tot}회 중 ${n}회를 진행했고 ${Math.max(tot-n,0)}회 남았습니다. 남은 기간에 재평가를 한 번 진행해서 처음과 달라진 점을 같이 확인하고, 다음 단계 계획도 상의드리고 싶어요. 편하신 수업 날에 10분 정도 시간 괜찮으실까요?`:'(회원 요약 탭에 등록 횟수를 넣으면 남은 횟수가 들어간 문구가 나와요)']);
  o.push(['④ 식단 사진 요청',nm+'오늘 드신 식사 사진 편하게 보내 주세요. 잘 드신 날도, 아쉬운 날도 그대로 보내 주시면 됩니다. 평가하려는 게 아니라 다음 주 계획을 잡기 위한 거예요 :)']);
  o.push(['⑤ 2주 이상 못 오신 회원',nm+'요즘 어떻게 지내세요? 한동안 못 뵈어서 안부 겸 연락드려요. 다시 시작하실 때는 강도를 낮춰서 천천히 맞춰 드릴 테니 부담 없이 편하신 날짜 알려 주세요.']);o.push(reviewMsg(m));return o}
let MSG=[];
function msgModal(m,s){openM('💬 회원 메시지 · '+m.name,()=>{MSG=msgs(m,s);return (s?`<button class="btn w" data-act="lessImg" data-id="${m.id}" data-sid="${s.id}" style="margin-bottom:8px">📷 수업 정리를 이미지 한 장으로 보내기</button>`:'')+MSG.map((x,i)=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(x[0])}</div><button class="btn s" data-act="copyM" data-i="${i}">복사</button></div><pre class="msg">${h(x[1])}</pre></div>`).join('')+'<div class="note">카톡에 붙여넣기 전에 내용을 한 번 읽어 보고 보내 주세요.</div>'})}

/* ---------- 화면 공통 ---------- */
const R=[];const ref=o=>{let i=R.indexOf(o);if(i<0)i=R.push(o)-1;return i};
const dirty=()=>{TC={};LC={}};
const inp=(o,f,x)=>{x=x||{};return `<input data-o="${ref(o)}" data-f="${f}" value="${h(o[f]==null?'':o[f])}" ${x.type?`type="${x.type}"`:''} ${x.im?`inputmode="${x.im}"`:''} ${x.ph?`placeholder="${h(x.ph)}"`:''} ${x.up?`data-up="${x.up}"`:''} ${x.re?'data-re="1"':''} ${x.at||''}>`};
const txa=(o,f,x)=>{x=x||{};return `<textarea data-o="${ref(o)}" data-f="${f}" ${x.ph?`placeholder="${h(x.ph)}"`:''} ${x.up?`data-up="${x.up}"`:''} ${x.at||''}>${h(o[f]||'')}</textarea>`};
const sel=(o,f,arr,ph,x)=>{x=x||{};return `<select data-o="${ref(o)}" data-f="${f}" ${x.up?`data-up="${x.up}"`:''} ${x.nore?'':'data-re="1"'} ${x.at||''}>${opt(arr,o[f]==null?'':o[f],ph==null?'':ph)}</select>`};
const fld=(l,c)=>`<div class="fld"><label>${l}</label>${c}</div>`;
const pick=(o,f,arr,cls)=>`<div class="chips">${arr.map(x=>`<button class="chip ${cls||''} ${String(o[f]==null?'':o[f])===String(x)?'on':''}" data-act="pick" data-o="${ref(o)}" data-f="${f}" data-v="${h(x)}">${h(x)}</button>`).join('')}</div>`;
const tgl=(o,f,arr,cls,lock)=>`<div class="chips">${arr.map(x=>{const L=(lock||[]).includes(x);return `<button class="chip ${cls||''} ${L||(o[f]||[]).includes(x)?'on':''}" ${L?'disabled style="opacity:.75"':`data-act="tgl" data-o="${ref(o)}" data-f="${f}" data-v="${h(x)}"`}>${h(x)}${L?' ·자동':''}</button>`}).join('')}</div>`;
const nrs=(o,f)=>{let s='';for(let i=0;i<=10;i++)s+=`<button data-act="pick" data-o="${ref(o)}" data-f="${f}" data-v="${i}" class="${String(o[f]==null?'':o[f])===String(i)?'on':''}">${i}</button>`;return `<div class="nrs">${s}</div>`};
const kv=(k,v)=>`<div class="kv"><span>${k}</span><b>${v}</b></div>`;
const TABS=[['cls','📝','수업'],['mem','👤','회원'],['rt','📋','루틴'],['ex','🔎','운동'],['set','⚙️','설정']];
function nav(){$('#nav').innerHTML=TABS.map(t=>`<button data-act="tab" data-t="${t[0]}" class="${D.ui.tab===t[0]?'on':''}"><i>${t[1]}</i>${t[2]}</button>`).join('')}
let MODAL=null;
function render(){R.length=0;dirty();nav();$('#hsub').textContent='';({cls:vCls,mem:vMem,rt:vRt,ex:vEx,set:vSet})[D.ui.tab]();if(MODAL){$('#mt').textContent=MODAL.t;$('#mb').innerHTML=MODAL.f()}hydrate();save()}
function openM(t,f){MODAL={t,f:typeof f==='function'?f:()=>f};$('#mt').textContent=t;$('#mb').innerHTML=MODAL.f();$('#modal').classList.add('on');$('#mb').scrollTop=0;hydrate()}
function closeM(){MODAL=null;PK=null;$('#modal').classList.remove('on');$('#mb').innerHTML=''}
const memSel=(id,ph)=>`<select data-chg="selMem">${`<option value="">${ph||'회원 선택'}</option>`+D.members.map(m=>`<option value="${m.id}" ${id===m.id?'selected':''}>${h(m.name)}</option>`).join('')}</select>`;
function spark(vals,color,max){const v=vals.map((x,i)=>[i,x]).filter(p=>p[1]!=null);if(v.length<2)return '<div class="note">기록이 2회 이상 쌓이면 그래프가 보여요.</div>';
  const W=320,H=90,mx=max||Math.max(...v.map(p=>p[1]))||1,n=vals.length-1||1,X=i=>8+i/n*(W-16),Y=y=>H-14-(y/mx)*(H-34);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><polyline fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" points="${v.map(p=>X(p[0])+','+Y(p[1])).join(' ')}"/>${v.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="3" fill="${color}"/>`).join('')}<text x="8" y="12" font-size="11" fill="#6b767b">${fmt(v[0][1])}</text><text x="${W-8}" y="12" font-size="11" fill="#6b767b" text-anchor="end">${fmt(v[v.length-1][1])}</text></svg>`}

/* ---------- 수업 ---------- */
const hwRate=mid=>{const a=sessAsc(mid).map(s=>s.hwd).filter(Boolean);if(a.length<3)return null; // 기록 3회 미만이면 수행률을 내지 않음(1회 '안함'이 0%로 보이는 오해 방지)
 return a.reduce((t,x)=>t+(x[0]==='✔'?1:x[0]==='△'?.5:0),0)/a.length};
const remain=m=>{const c=cm(m);if(c)return c.rem;return num(m.total)==null||m.total===''?null:num(m.total)-sessAsc(m.id).length};
function reregText(m){const r=remain(m);if(r==null)return '';return r<=0?'🔴 등록 횟수 소진 → 오늘 재등록 상담 · 성과 리포트로 변화 공유':r<=4?`🟠 남은 ${r}회 → 이번 주 재등록 상담 (재평가 비교·성과 리포트 보여주기)`:r<=8?`🟡 남은 ${r}회 (약 4주 전) → 재평가 진행하고 변화 공유 준비`:`🟢 남은 ${r}회 → 진행 중`}
function queue(){const c={};D.sessions.forEach(s=>s.items.forEach(i=>{if(i.p==='기타(직접입력)'&&i.n&&!EXN[i.n])c[i.n]=(c[i.n]||0)+1}));return Object.keys(c).map(n=>({n,c:c[n]}))}
const customNames=()=>uniq([].concat(...D.sessions.map(s=>s.items.filter(i=>i.p==='기타(직접입력)'&&i.n).map(i=>i.n))));
function alerts(){const o=[];D.members.forEach(m=>{const n=sessAsc(m.id).length,r=remain(m),t=tg(m);
    if(parqN(m))o.push(['r',`⚠ ${m.name} · PAR-Q 주의 ${parqN(m)}건 (의료진 소견 확인)`,m.id]);
    if(cf(m).cons==='아니오')o.push(['y',`⚠ ${m.name} · 개인정보·사진촬영 동의 미확인`,m.id]);
    if(n&&n%10===0&&!((m.reval&&m.reval.cols||[])[n/10-1]||{}).date)o.push(['y',`🔔 ${m.name} · ${n}회 완료 → 재평가 할 차례`,m.id]);
    if(r!=null&&r<=4)o.push([r<=0?'r':'y',`${m.name} · ${reregText(m)}`,m.id]);
    moreAlerts(m,o)});
  {const rv=o.filter(x=>/재평가 할 (차례|시점)/.test(x[1]));if(rv.length>2){const ids=uniq(rv.map(x=>x[2])),nm=ids.map(i=>(mem(i)||{}).name);rv.forEach(x=>o.splice(o.indexOf(x),1));o.push(['y',`🔄 재평가 할 때가 된 회원 ${ids.length}명 · ${nm.slice(0,5).join(', ')}${ids.length>5?' 외 '+(ids.length-5)+'명':''} (눌러서 목록 보기)`,ids[0],'rev:'+ids.join(',')])}}
  if(o.cardEmpty){const L=o.cardEmpty;o.push(['y',`📋 상담카드가 빈 회원 ${L.length}명 · ${L.slice(0,4).map(m=>m.name).join(', ')}${L.length>4?' 외 '+(L.length-4)+'명':''} (눌러서 목록 보기)`,L[0].id,'card:'+L.map(m=>m.id).join(',')])}
  {const L=D.members.filter(m=>!cm(m)&&!(num(m.total)>0)&&sessAsc(m.id).length);if(L.length)o.push(['y',`🧮 등록 횟수가 빈 회원 ${L.length}명 · 넣어야 재등록 알림이 떠요 (눌러서 한꺼번에 넣기)`,'','tot:'])}
  D.members.forEach(m=>{const l=(m.lost||[]).slice(-1)[0];if(l&&l.re&&!l.reDone&&l.re<=today()&&isLost(m))o.push(['y',`📞 ${m.name} · 다시 연락할 날이에요 (재등록 안 함 ${md(l.date)} · ${(l.why||[]).join(', ')})`,m.id])});
  D.members.forEach(m=>{const a=sessAsc(m.id),n=a.length;if(!n)return;const l=a[n-1];
    if(n<=2&&!m.w1&&daysSince(a[0].date)>=1&&daysSince(a[0].date)<=7)o.push(['y',`👋 ${m.name} · 첫 수업 후 안부 보낼 때예요 (눌러서 문구)`,m.id,'w1:'+m.id]);
    if(n>=10&&n%10===0&&daysSince(l.date)<=7&&!(m.ms||[]).includes(n))o.push(['y',`🎉 ${m.name} · ${n}회 달성! 축하 메시지 보낼 때예요 (눌러서 문구)`,m.id,'cel:'+m.id])});
  {const od=oddDates();if(od.length)o.push(['y',`📅 날짜 확인이 필요한 수업 ${od.length}건 · 시트에서 가져온 기록 (눌러서 고치기)`,'','date:'])}
  bkAlert(o);const q=queue();if(q.length)o.push(['y',`➕ 신규 운동 대기 ${q.length}개 → 운동 탭에서 운동DB에 추가`,'']);return o.map((a,i)=>[a,i]).sort((x,y)=>((x[0][0]==='r')?0:1)-((y[0][0]==='r')?0:1)||x[1]-y[1]).map(x=>x[0])}
function vCls(){const s=D.sessions.find(x=>x.id===D.ui.sid);if(s)return vEdit(s);
  if(!DB().ex.length){$('#main').innerHTML=`<div class="card"><div class="nm">운동DB가 아직 없어요</div><div class="note" style="font-size:14px">운동DB·루틴은 앱 파일에 들어 있지 않아요. 아래 둘 중 하나로 한 번만 불러오면 돼요.<br><br>• 이미 다른 기기에서 쓰고 있다면 → 설정에서 <b>연결 코드</b>로 연동<br>• 처음이라면 → 설정에서 <b>운동DB 파일 불러오기</b></div><button class="btn w" data-act="tab" data-t="set">설정으로 가기</button></div>`;return}
  const u=D.ui,al=alerts(),rec=D.sessions.slice().sort((a,b)=>-chrono(a,b)).slice(0,15),m=mem(u.mid),lastS=m?sessOf(m.id)[0]:null,alShow=u.alAll?al:al.slice(0,6);
  $('#main').innerHTML=`${newsCard()}${startGuide()}${goalBar()}${scheduleCard()}<div class="card"><div class="nm">수업 시작</div><div class="grid g2" style="margin-top:8px"><div><label>회원</label>${memSel(u.mid)}</div><div><label>운동일</label><input type="date" id="sdate" value="${today()}"></div></div>
   <div class="fld" style="margin-top:8px"><label>루틴 (선택 안 하면 빈 수업)</label><select id="srt"><option value="">루틴 없이 시작</option>${(m?rtRank(m):DB().routines.map(r=>({name:r.name}))).map((r,i)=>`<option value="${h(r.name)}">${m&&i<3&&(tg(m).b.length||tg(m).c.length)?'🎯 ':''}${h(r.name)}${m&&r.hit&&!r.rehab?' ⚠'+r.hit:''}</option>`).join('')}</select></div>
   ${m&&(tg(m).c.length||tg(m).b.length)?`<div class="note">${tg(m).c.map(x=>`<span class="tag r">🚫 ${h(x)}</span>`).join('')}${tg(m).b.map(x=>`<span class="tag">${h(x)}</span>`).join('')}</div>`:''}
   ${todayLessons()}${m&&sessOf(m.id)[0]?`<button class="btn o w" style="margin-bottom:8px" data-act="brief" data-id="${m.id}">⚡ 30초 브리핑 (지난 수업·주의·증량)</button>`:''}<button class="btn w" data-act="start">수업 기록 시작</button>${lastS?`<button class="btn o w" style="margin-top:8px" data-act="startCopy">지난 수업 그대로 시작 <span class="sub">(${md(lastS.date)} · ${h(lastS.routine||'루틴 없음')})</span></button>`:''}${D.members.length?'':'<div class="note">먼저 회원 탭에서 회원을 등록해 주세요.</div>'}</div>
  ${todoBox([['🔁',reregCard()],['😴',absentCard()],['🧭',riskCard()],['📞',leadCard()],['⭐',reviewCard()],['🔔',al.length?`<div class="card"><div class="nm">🔔 확인할 것 <span class="sub">${al.length}건</span></div>${alShow.map(a=>`<div class="bx ${a[0]}" ${a[3]?`data-act="alGrp" data-k="${a[3]}" style="cursor:pointer"`:a[2]?`data-act="memOpen" data-id="${a[2]}" style="cursor:pointer"`:''}>${h(a[1])}</div>`).join('')}${al.length>6?`<button class="mini" style="margin-top:8px" data-act="alMore">${u.alAll?'접기':'나머지 '+(al.length-6)+'건 더 보기'}</button>`:''}</div>`:'']])}
  <h3>최근 수업</h3><div class="card">${rec.length?rec.map(sessLi).join(''):'<div class="empty">아직 수업 기록이 없어요.</div>'}</div>${monthCard()}${ideaCard()}`}
function sessLi(s){const m=mem(s.mid),v=sessVol(s),p=(s.pre!==''&&s.post!==''&&s.pre!=null&&s.post!=null)?` · 통증 ${s.pre}→${s.post}${s.pa?' ('+s.pa.replace(/ \/ /g,'·')+')':''}`:(s.pa?` · 불편: ${s.pa.replace(/ \/ /g,'·')}`:'');
  return `<div class="li" data-act="open" data-id="${s.id}"><div class="grow"><div class="nm">${h(m?m.name:'(삭제된 회원)')} <span class="sub">${noOf(s)}회차</span>${(()=>{const p=prOf(s);return p.length?` <span class="bdg y" title="${h(p.join(', '))}">🏅 최고 무게 ${p.length}</span>`:''})()}</div><div class="sub">${s.date} ${dow(s.date).slice(0,1)} · ${h(s.routine||exSum(s))}${v?' · 볼륨 '+fmt(v,0):''}${p}</div>${hwNeed(s)?`<div class="hwq" style="margin-top:6px;display:flex;gap:4px;align-items:center;flex-wrap:wrap"><span class="bdg r" style="margin:0">🏠 지난 과제 체크 전</span>${HWD.map(x=>`<button class="mini" data-act="hwQ" data-id="${s.id}" data-v="${x}">${x}</button>`).join('')}</div>`:''}</div><span class="sub">›</span></div>`}
// 지난 수업에 과제를 냈는데 이번 수업에서 수행 체크를 안 한 경우 (최근 14일 · 시트에서 가져온 기록 제외)
function hwNeed(s){if(s.hwd||s.src==='sheet'||(new Date(today())-new Date(s.date))/864e5>14)return false;const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id);return i>0&&(a[i-1].hw||[]).length>0}
function exSum(s){const n=[...new Set((s.items||[]).filter(i=>i.sec==='본운동'&&i.n).map(i=>i.n))];return n.length?n.slice(0,2).join('·')+(n.length>2?' 외 '+(n.length-2):''):'루틴 없음'}
function painText(s){const d=painD(s);return d==null?'':d<0?`▼ ${-d} 감소 (개선)`:d>0?`▲ ${d} 증가 (확인)`:'변화 없음'}
function zones(m){const a=num(m.age),r=num(m.rhr);if(!a)return '';const mx=220-a;if(r==null)return `<div class="note">최대심박수 ${mx} · 안정시심박수를 넣으면 목표 심박 구간이 나와요.</div>`;
  return `<div class="note">최대심박수 ${mx} (220−나이) · 카보넨 공식</div><div class="zn">${[40,50,60,70,80,90].map(p=>`<div>${p}%<b>${Math.round((mx-r)*p/100+r)}</b></div>`).join('')}</div>`}
function vEdit(s){const m=mem(s.mid)||{id:'',name:'(삭제된 회원)'},no=noOf(s),hr=hwRate(s.mid);$('#hsub').textContent=m.name+' · '+no+'회차';
  const prevHw=(()=>{const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id);return i>0?a[i-1].hw||[]:[]})();
  let o=`<div class="row" style="margin-bottom:8px"><button class="btn s o" data-act="back">‹ 목록</button><span class="grow"></span><button class="btn s o" data-act="brief" data-id="${m.id}">⚡ 브리핑</button><button class="btn s o" data-act="msg" data-id="${s.id}">💬 메시지</button><button class="btn s o" data-act="hoS" data-id="${s.id}">🧾 전달용</button></div>
  <div class="card"><div><span class="bdg">${no}회차</span>${no%10===0?'<span class="bdg y">🔔 재평가</span>':''}${parqN(m)?'<span class="bdg r">⚠ PAR-Q 주의</span>':''}${hr!=null?`<span class="bdg g">🏠 과제 ${pct(hr)}</span>`:''}${tg(m).c.map(x=>`<span class="bdg r">🚫 ${h(x)}</span>`).join('')}</div>
   <div class="grid g2" style="margin-top:6px">${fld('운동일 · '+dow(s.date),inp(s,'date',{type:'date',re:1}))}${fld('운동목적',sel(s,'purpose',PURPOSE,'선택'))}${fld('컨디션',pick(s,'cond',CONDS))}${fld('운동 강도 (RPE)',pick(s,'rpe',RPES))}
   ${fld('나이',inp(m,'age',{im:'numeric',re:1}))}${fld('안정시심박수',inp(m,'rhr',{im:'numeric',re:1}))}</div>${zones(m)}
   <div class="fld" style="margin-top:10px"><label>루틴</label><select data-chg="chRt">${`<option value="">루틴 없음</option>`+DB().routines.map(r=>`<option ${s.routine===r.name?'selected':''}>${h(r.name)}</option>`).join('')}</select></div>
   ${fld('📌 다음 수업에 할 것 (트레이너 메모 · 회원에게 안 보여요)',txa(s,'tnx',{ph:'예: 데드리프트 2.5kg 올리기 / 왼쪽 고관절 가동성 먼저'})+txChips(s,'tnx',TNXQ))}${fld('일상 기록 · 코멘트',txa(s,'note',{ph:'수면·식사·컨디션·특이사항'})+txChips(s,'note',NOTEQ))}
   <div class="fld" style="margin-top:10px"><label>😊 오늘 좋았던 점 <span class="sub">(수업 정리 메시지·이미지에 들어가요)</span></label>${txa(s,'good',{ph:'예: 스쿼트 때 무릎 모임이 줄었어요 / 계단이 편해졌다고 하셨어요'})+txChips(s,'good',prOf(s).map(p=>p+' 최고 기록!').concat(GOODQ))}<button class="mini" style="margin-top:6px" data-act="voice" data-o="${ref(s)}" data-f="good">🎤 말로 입력</button></div></div>
  <div class="card"><label>통증 (수업 전) NRS</label>${nrs(s,'pre')}<label style="margin-top:10px">통증 (수업 후) NRS</label>${nrs(s,'post')}<label style="margin-top:10px">불편한 부위 <span class="sub">(여러 개 가능)${(()=>{const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id),p=i>0?a[i-1]:null;return p&&p.pa?' · 지난번: '+h(p.pa.replace(/ \/ /g,'·')):''})()}</span></label>${txChips(s,'pa',PAREA)}${painText(s)?`<div class="bx ${painD(s)>0?'r':''}">통증 변화: ${painText(s)}</div>`:''}</div>`;
  {const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id),pv=i>0?a[i-1]:null;if(pv&&pv.tnx)o+=`<div class="bx g" style="margin-bottom:10px">📌 지난 수업 메모 (${md(pv.date)}): ${h(pv.tnx)}</div>`}
  if(prevHw.length||no>1)o+=`<div class="card"><div class="nm">🏠 지난 과제 수행</div>${prevHw.length?`<div class="sub">${prevHw.map(x=>h(x.n)).join(' · ')}</div>`:'<div class="sub">지난 수업에 적은 과제는 없어요. 말로 준 과제가 있었다면 골라 주세요.</div>'}<div style="margin-top:8px">${pick(s,'hwd',HWD)}</div></div>`;
  SECS.forEach(sec=>{const idx=s.items.map((it,ix)=>[it,ix]).filter(p=>p[0].sec===sec);
    o+=`<div class="sec"><span>${SECI[sec]} ${sec} <span class="sub">${idx.length}종목</span></span>${sec==='본운동'?'<button class="btn s o" data-act="fillAll">지난 값 모두 채우기</button>':sec==='홈과제'?'':'<button class="btn s o" data-act="doneAll" data-sec="'+sec+'">모두 ✔</button>'}<button class="btn s o" data-act="add" data-sec="${sec}">+ 추가</button></div>`+(idx.length?idx.map(p=>itCard(s,m,p[0],p[1])).join(''):'<div class="note">운동을 추가해 주세요.</div>');
    if(sec==='본운동'){const v=sessVol(s),r=sessRir(s);o+=`<div class="card" id="tot"><div class="row"><div class="grow"><div class="sub">Total Volume</div><div class="big">${fmt(v,0)}</div></div><div class="grow"><div class="sub">평균 RIR</div><div class="big">${r==null?'-':fmt(r)}</div></div></div></div>`}});
  o+=`<div class="sec" id="es_hw"><span>🏠 이번 홈 과제</span>${prevHw.length&&!s.hw.length?`<button class="btn s o" data-act="hwCopy">지난 과제 그대로</button>`:''}<button class="btn s o" data-act="add" data-sec="홈과제">+ 추가</button></div><div class="card">${hwFavHtml(s)}${fld('과제 빈도',pick(s,'hwf',HWF))}
   ${(s.hw||[]).map((x,i)=>`<div style="border-top:1px solid var(--ln);padding-top:8px;margin-top:8px"><div class="row"><div class="grow"><span class="nm">${h(x.n)}</span> <span class="sub">${h(x.p)}</span></div><button class="mini d" data-act="hwDel" data-i="${i}">삭제</button></div>
     ${qkOn()?`<div style="margin-top:6px">${qkSub(x,0)}</div>`:`<div class="grid g3" style="margin-top:6px">${fld('SET',sel(x,'set',[1,2,3,4,5,6],'-',{nore:1}))}${fld('시간',sel(x,'t',['30s','60s','90s','120s','150s','180s'],'-',{nore:1}))}${fld('횟수',sel(x,'reps',[5,8,10,12,15,20],'-',{nore:1}))}</div>`}${fld('방법·큐잉 (고쳐 써도 돼요)',txa(x,'cue'))}</div>`).join('')||'<div class="note">과제 운동을 추가하면 회원 메시지에 함께 들어가요.</div>'}</div>
  <div class="sec" id="es_ph"><span>📷 사진 <span class="sub">${(s.ph||[]).length}/12</span></span><button class="btn s o" data-act="phAdd" data-t="s:${s.id}">+ 사진</button></div><div class="card">${(s.ph||[]).length?`<div class="phs">${s.ph.map(id=>phImg(id,'s:'+s.id)).join('')}</div>`:'<div class="note">자세·동작 사진을 12장까지 남길 수 있어요.</div>'}</div>
  <div class="row" style="margin:16px 0"><button class="btn grow" data-act="back">저장하고 닫기</button><button class="btn d" data-act="delSess" data-id="${s.id}">삭제</button></div>`;
  $('#main').innerHTML=o}
function calcText(s,it){const v=vol(it),r=rm1s(it),hn=hint(s,it),k=kgNum(it);let o=[];
  if(v!=null)o.push('Volume '+fmt(v,0));if(r)o.push('1RM(추정) '+fmt(r));
  if(hn.last){const lk=hn.last.i.kg,ln=kgNum(hn.last.i);o.push(`<span class="${k!=null&&ln!=null?(k>ln?'up':k<ln?'dn':''):''}">지난 ${h(lk)}kg${hn.last.i.reps!==''?' × '+h(hn.last.i.reps)+'회':''}${k!=null&&ln!=null&&k>ln?' ▲':k!=null&&ln!=null&&k<ln?' ▼':''}</span> <span class="sub">(${md(hn.last.s.date)})</span>`)}
  return o.join(' · ')}
function itCard(s,m,it,ix){const e=exOf(it.p,it.n),hit=hits(e,m),main=it.sec==='본운동',hn=main?hint(s,it):{},al=hit.length?alts(it.p,it.n,m):[];
  const flags=(hit.length?`<span class="tag r">🚫 회원 주의 운동 · ${h(hit.join('·'))}</span>`:'')+(hn.rec==='통증'?'<span class="tag r">🟥 지난 세션 통증↑</span>':hn.rec==='증량'?'<span class="tag g">🟩 증량 추천</span>':'')+fits(e,m).map(x=>`<span class="tag y">맞춤 ${h(x)}</span>`).join('');
  return `<div class="card it ${hit.length?'hit':''}"><div class="row"><div class="grow"><span class="nm">${h(it.n.replace(/\+/g,' + '))}</span> <span class="sub">${h(it.p)}</span></div><button class="mini" data-act="swap" data-i="${ix}">교체</button><button class="mini" data-act="mv" data-i="${ix}" data-d="-1">▲</button><button class="mini" data-act="mv" data-i="${ix}" data-d="1">▼</button><button class="mini d" data-act="del" data-i="${ix}">✕</button></div>
   ${flags?`<div style="margin-top:6px">${flags}</div>`:''}${e&&e.c?`<div class="cue">💡 ${h(e.c)}</div>`:''}${e&&e.w?`<div class="warn">⚠ ${h(e.w)}</div>`:''}${e&&e.v?`<div class="sub"><a href="${h(e.v)}" target="_blank" rel="noopener">▶ 영상</a></div>`:''}
   ${hit.length?`<div class="note">대체 후보: ${al.length?al.map(a=>`<button class="mini" data-act="swapTo" data-i="${ix}" data-k="${h(a.p+'|'+a.n)}">${h(a.n)}</button>`).join(' '):'(같은 부위에 대체 없음 → 강도·가동범위 조절)'}</div>`:''}
   ${main?`${qkOn()?qkRows(it):''}<div class="inp">${qkOn()?'':`<div><label>SET</label>${sel(it,'set',[1,2,3,4,5,6],'-')}</div>`}<div><label>KG</label>${inp(it,'kg',{up:'calc',at:`data-i="${ix}"`,ph:hn.last&&String(hn.last.i.kg)!==''?String(hn.last.i.kg):'20/25'})}</div><div><label>REPS</label>${inp(it,'reps',{im:'numeric',up:'calc',ph:hn.last&&hn.last.i.reps!==''?String(hn.last.i.reps):'',at:`data-i="${ix}" list="dlr"`})}</div>${qkOn()?'':`<div><label>RIR</label>${sel(it,'rir',[0,1,2,3,4,5,6],'-')}</div>`}</div><div class="calc" id="calc${ix}">${calcText(s,it)}</div>${hist3(s,it)}${hn.last?`<div style="margin-top:6px"><button class="mini" data-act="fillLast" data-i="${ix}">지난 값 채우기 (${h(hn.last.i.kg)}kg × ${h(hn.last.i.reps)}회)</button></div>`:''}${stepRow(ix)}`
     :(qkOn()?qkSub(it,1):`<div class="inp"><div><label>SET</label>${sel(it,'set',[1,2,3,4,5,6],'-',{nore:1})}</div><div><label>시간</label>${sel(it,'t',['30s','60s','90s','120s','150s','180s'],'-',{nore:1})}</div><div><label>횟수</label>${sel(it,'reps',[5,8,10,12,15,20],'-',{nore:1})}</div><div><label>강도</label>${sel(it,'int',['약','중','강'],'-',{nore:1})}</div></div>`)+`<div class="row" style="margin-top:8px"><span class="sub">완료</span>${pick(it,'done',['✔','△','✕'])}</div>`}
   <div style="margin-top:8px">${inp(it,'memo',{ph:'메모'})}</div></div>`}
const secT=v=>v?String(v).replace(/s$/,'')+'s':'';
function newItem(sec,p,n,g){g=g||{};return {sec,p,n,set:g.set||'',kg:'',reps:g.reps||'',rir:'',t:secT(g.sec),int:'',done:'',memo:''}}
const hwItem=(p,n,g)=>{g=g||{};const e=exOf(p,n);return {p,n,set:g.set||'',t:secT(g.sec),reps:g.reps||'',cue:e?e.c:''}};
function applyRt(s,name){s.routine=name;const r=DB().routines.find(x=>x.name===name);s.items=[];s.hw=[];if(!r)return;
  r.items.forEach(i=>{if(i.s==='홈과제')s.hw.push(hwItem(i.p,i.n,i));else s.items.push(newItem(i.s,i.p,i.n,i))})}
function startSess(mid,rt,date){const m=mem(mid);if(!m){toast('회원을 선택해 주세요.');return}
  const last=sessOf(mid)[0],s={id:uid(),mid,date:date||today(),ct:Date.now(),routine:'',purpose:last?last.purpose:(PURPOSE.includes(m.goal)?m.goal:''),cond:'',rpe:'',pre:'',post:'',note:'',items:[],hw:[],hwf:'',hwd:'',ph:[]};
  if(rt)applyRt(s,rt);D.sessions.push(s);D.ui.sid=s.id;D.ui.tab='cls';render();scrollTo(0,0)}
const curS=()=>D.sessions.find(x=>x.id===D.ui.sid);

/* ---------- 운동 고르기 ---------- */
let PK=null;
function picker(sec,cb){PK={sec,cb,q:'',p:''};openM(sec+' 운동 고르기',pkHtml)}
function pkHtml(){const L=DB().lists,parts=PK.sec==='본운동'?L.main:PK.sec==='홈과제'?L.parts:L.wu;
  return `<input id="pkq" placeholder="운동 이름·별칭 검색" value="${h(PK.q)}" data-inp="pkq"><div class="chips" style="margin:8px 0">${parts.map(p=>`<button class="chip ${PK.p===p?'on':''}" data-act="pkP" data-v="${h(p)}">${h(p)}</button>`).join('')}</div><div id="pkl">${pkList()}</div>`}
function pkList(){const s=curS(),m=s?mem(s.mid):mem(D.ui.mid),L=DB().lists,ok=PK.sec==='본운동'?L.main:PK.sec==='홈과제'?L.parts:L.wu,q=PK.q.trim().toLowerCase();
  if(PK.p==='기타(직접입력)')return `<div class="card"><label>운동 이름 직접 입력</label><input id="pkc" list="dlc" placeholder="운동 이름"><datalist id="dlc">${customNames().map(n=>`<option value="${h(n)}">`).join('')}</datalist>${customNames().length?`<div class="chips" style="margin-top:8px">${customNames().map(n=>`<button class="chip" data-act="pkCn" data-v="${h(n)}">${h(n)}</button>`).join('')}</div>`:''}<button class="btn w" style="margin-top:8px" data-act="pkC">추가</button><div class="note">직접 적은 운동은 운동 탭의 ‘신규 운동 대기열’에 모여요.</div></div>`;
  const r=DB().ex.filter(e=>(PK.p?e.p===PK.p:(q?true:ok.includes(e.p)))&&(!q||(e.n+' '+(e.a||'')).toLowerCase().includes(q))).sort((a,b)=>isFav(b)-isFav(a));
  return `<div class="note">${r.length}개${r.length>60?' · 60개만 보여요. 부위나 검색어로 좁혀 주세요.':''}</div><div class="card">${r.slice(0,60).map(e=>{const hit=hits(e,m);return `<div class="li" data-act="pk" data-k="${h(e.p+'|'+e.n)}"><div class="grow"><div class="nm">${isFav(e)?'⭐ ':''}${h(e.n)}</div><div class="sub">${h(e.p)}${e.e?' · '+h(e.e):''} ${hit.length?`<span class="tag r">🚫 ${h(hit.join('·'))}</span>`:''}${fits(e,m).map(x=>`<span class="tag y">${h(x)}</span>`).join('')}</div></div></div>`}).join('')||'<div class="empty">조건에 맞는 운동이 없어요.</div>'}</div>`}

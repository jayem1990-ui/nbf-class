/* ---------- 현장 도구: 30초 브리핑 · 좋았던 점/음성 · 세트 한 번 터치 · 미방문·후기 카드 · 월간 변화 이미지 ---------- */
const lastD=m=>{const l=sessOf(m.id)[0];return l?Math.floor(daysSince(l.date)):null};
// (2) 수업 전 30초 브리핑
function briefHtml(m){const ss=sessAsc(m.id),n=ss.length,l=ss[n-1],r=remain(m),t=tg(m);
  if(!l)return `<div class="empty">아직 수업 기록이 없어요. 첫 수업이에요 👋</div>${cardWarn(m)}`;
  const LG=logOf(m.id),LS=LG.some(x=>x.si===n-1)?n-1:Math.max(-1,...LG.map(x=>x.si)),L=LG.filter(x=>x.si===LS),pd=painD(l),rk=rtRank(m)[0],nxt=n+1,hw=(l.hw||[]).filter(x=>x.n);
  const rec=x=>x.rec==='통증'?'<span class="tag r">🟥 통증↑ → 강도 유지·낮춤</span>':x.rec==='증량'?'<span class="tag g">🟩 증량 추천</span>':'';
  const gn=gainF(m);
  return `${gn.length?`<div class="bx g">💬 오늘 해 줄 말: ${gn.length>1?'<br>':''}${gn.map(g=>`${gn.length>1?'· ':''}${h(sdNm(g.l.slice(g.l.indexOf(' ')+1)))} <b>${g.a} → ${g.b}</b>`).join('<br>')}</div>`:''}${(()=>{const T=stallTop(m),W=duoNames(m)?uniq(T.map(o=>o.x.w)).map(w=>T.find(o=>o.x.w===w)):T.slice(0,1);return W.map(o=>`<div class="bx" style="margin-top:6px">🎯 오늘 올려 볼 것: ${h(o.x.n)} <b>${o.p.t}</b><div class="sub" style="margin-top:2px">지금 ${fmt(o.x.g)}kg로 ${o.x.c}번째 · ${o.p.why}</div></div>`).join('')})()}${m.memo?`<div class="bx y">📌 ${h(m.memo)}</div>`:''}${cardWarn(m)}${bdLeft(m)!=null&&bdLeft(m)<=3?`<div class="bx y">🎂 ${bdLeft(m)===0?'오늘 생일이에요!':bdLeft(m)+'일 뒤 생일이에요'}</div>`:''}${nosOf(m,30).filter(x=>x.t!=='일정 변경').length>=2?`<div class="sub" style="margin-bottom:6px">❌ 최근 30일 취소·노쇼 ${nosOf(m,30).filter(x=>x.t!=='일정 변경').length}번 → 다음 일정 확실히 잡기</div>`:''}${m.wk?`<div class="sub" style="margin-bottom:6px">🎯 목표 주 ${m.wk}회</div>`:''}${(()=>{const x=satOf(m);return x&&daysSince(x.date)<=90?`<div class="sub" style="margin-bottom:6px;${x.v<=6?'color:var(--r)':''}">🙂 만족도 ${x.v}점 (${md(x.date)})${x.v<=6?' → 오늘 아쉬운 점 직접 여쭤보기':''}</div>`:''})()}${stgOf(m)?`<div class="sub" style="margin-bottom:6px">🪜 ${stgTxt(m)}</div>`:''}${t.c.length?`<div class="bx r">🚫 주의 대상: ${t.c.map(h).join(' · ')}</div>`:''}
  <div class="card"><div class="nm">${h(m.name)} <span class="sub">다음 ${nxt}회차${nxt%10===0?' · 🔔 재평가 차례':''}${r!=null?' · 남은 '+r+'회':''}</span></div>
   ${t.b.length?`<div class="sub">체형 태그: ${t.b.map(h).join(' · ')}</div>`:''}
   ${l.tnx?`<div class="bx g">📌 지난번 메모: ${h(l.tnx)}</div>`:''}<div class="sub" style="margin-top:6px">지난 수업 ${md(l.date)} (${Math.floor(daysSince(l.date))}일 전) · ${h(l.routine||exSum(l))}${l.cond?' · 컨디션 '+h(l.cond):''}</div>
   ${pd!=null?`<div class="bx ${pd>0?'r':''}">지난 불편감 ${l.pre} → ${l.post}점</div>`:nPre(l)!=null?`<div class="bx">지난 불편감 ${h(l.pre)}점${painSt(m.id).id!==l.id?` · 처음 ${h(painSt(m.id).pre)}점`:''}</div>`:''}${l.pa?`<div class="sub">📍 지난 불편 부위: ${h(l.pa.replace(/ \/ /g,' · '))}</div>`:''}${freqTxt(m)}${nextRevTxt(m)}
   ${ss.slice(-8).filter(s=>num(s.pre)!=null).length>=2?`<div class="sub" style="margin-top:6px">불편감 변화 (최근 8회)</div>${spark(ss.slice(-8).map(s=>num(s.pre)),'#e24840',10)}`:''}
   ${m.goalTxt?`<div class="bx g">🎯 목표: ${h(m.goalTxt)}</div>`:''}
   ${l.note?`<div class="note">📝 ${h(l.note)}</div>`:''}${l.good?`<div class="note">😊 ${h(l.good)}</div>`:''}</div>
  ${brMain(m,L,ss[LS],LS===n-1,rec)}
  ${hw.length?`<div class="card"><div class="nm">🏠 지난 홈 과제</div><div class="sub">${hw.map(x=>h(x.n)).join(' · ')}</div>${brHw(m,l)}</div>`:''}
  ${rk?`<div class="note">추천 루틴: <b>${h(rk.name)}</b></div>`:''}`}
// 2주 이상 못 온 회원: 재등록 안 함·횟수 소진·최근 14일 안에 연락한 회원은 빼고, 최근에 빠진 회원(되돌리기 쉬운 순)부터
function absentList(){return D.members.map(m=>({m,d:lastD(m)})).filter(x=>x.d!=null&&x.d>=14&&x.d<=90&&!isLost(x.m)&&!isHold(x.m)&&!(remain(x.m)!=null&&remain(x.m)<=0)&&!(x.m.absAsk&&daysSince(x.m.absAsk)<14)&&!(x.m.calls||[]).some(c=>daysSince(c.date)<14)).sort((a,b)=>a.d-b.d)}
const absentOld=()=>D.members.filter(m=>{const d=lastD(m);return d!=null&&d>90&&!isLost(m)&&!isHold(m)}).length;
function slowList(){return D.members.map(m=>{const a=sessAsc(m.id).slice(-6);if(a.length<4)return null;const gap=daysSince(a[0].date)-daysSince(a[a.length-1].date),g=gap/(a.length-1),d=Math.floor(daysSince(a[a.length-1].date));
    return {m,d,g:Math.round(g*10)/10}}).filter(x=>x&&!isHold(x.m)&&x.d<14&&x.g>0&&x.d>=Math.max(5,x.g*1.8)).sort((a,b)=>b.d/b.g-a.d/a.g)}

// '이번 주 챙길 회원'(riskCard)과 겹치지 않게: 거기 안 나오는 장기 미방문만 따로 보여준다
function absentCard(){const ids=(typeof riskList==='function'?riskList():[]).map(x=>x.m.id);return absentCard0(ids)}
function absentCard0(skip){const L=absentList().filter(x=>!(skip||[]).includes(x.m.id));if(!L.length)return '';
  return `<div class="card"><div class="nm">😴 2주 이상 못 온 회원 <span class="sub">${L.length}명</span></div>${L.slice(0,5).map(x=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer"><div class="nm">${h(x.m.name)} <span class="tag y">${x.d}일째</span></div></div><button class="btn s" data-act="absMsg" data-id="${x.m.id}">안부 문구</button><button class="btn s o" data-act="absAsk" data-id="${x.m.id}">연락함</button></div>`).join('')}${L.length>5?`<div class="note">나머지 ${L.length-5}명은 회원 탭 ‘오래 안 온 순’에서 확인</div>`:''}<div class="note">빠진 지 얼마 안 된 회원부터 보여요. [연락함]을 누르면 2주 동안 숨겨요.${absentOld()?` 90일 넘게 안 온 회원 ${absentOld()}명은 여기서 빠져요 — 회원 화면 요약에서 ‘재등록 안 함’으로 정리해 두세요.`:''}</div></div>`}
// (8) 후기 요청 타이밍
function reviewList(){return D.members.map(m=>({m,n:sessAsc(m.id).length})).filter(x=>x.n>=10&&!x.m.rvAsk&&(lastD(x.m)||0)<=21&&!consentNoFeedback(x.m)).map(x=>{const P=report(x.m);return Object.assign(x,{up:P.pd!=null&&P.pd>0})}).sort((a,b)=>((typeof satHi==='function'&&satHi(b.m))-(typeof satHi==='function'&&satHi(a.m)))||(b.up-a.up)||(b.n-a.n))}
const consentNoFeedback=m=>false;
function reviewMsg(m){const n=sessAsc(m.id).length,url=((D.cfg||{}).reviewUrl||'').trim(),nm=(m.name?m.name+' ':'')+'회원님, ';
  return ['⑥ 후기 요청 (10회 이상 · 만족 확인 후)',nm+`${n>=10?`벌써 ${n}회를 함께했네요 😊 `:''}꾸준히 해 주셔서 감사해요.${n>=10?'':' 😊'} 혹시 수업이 도움이 되셨다면 네이버 플레이스에 솔직한 후기를 남겨 주실 수 있을까요? 느끼신 그대로 편하게 적어 주시면 되고, 부담되시면 안 쓰셔도 전혀 괜찮아요.${url?'\n'+url:''}`]}

// (5) 세트 한 번 터치
const stepRow=ix=>`<div class="row" style="margin-top:6px;flex-wrap:wrap;gap:6px"><span class="sub">KG</span><button class="mini" data-act="step" data-i="${ix}" data-f="kg" data-d="-2.5">−2.5</button><button class="mini" data-act="step" data-i="${ix}" data-f="kg" data-d="2.5">+2.5</button><button class="mini" data-act="step" data-i="${ix}" data-f="kg" data-d="5">+5</button><span class="sub">회</span><button class="mini" data-act="step" data-i="${ix}" data-f="reps" data-d="-1">−1</button><button class="mini" data-act="step" data-i="${ix}" data-f="reps" data-d="1">+1</button><span class="sub">세트</span><button class="mini" data-act="step" data-i="${ix}" data-f="set" data-d="1">+1 ✔</button></div>`;
// (1)(6) 이미지: 오늘 좋았던 점 · 수업 사진 · 월간 변화
const lineN=(c,t,w)=>Math.max(1,wrapLines(c,t,w).length);
function drawGood(c,y,s){if(!s.good)return y;c.font='30px sans-serif';const gt=gdB(s.good),n=lineN(c,gt,880),hh=n*44+90;
  c.fillStyle='#fff';c.fillRect(60,y,960,hh);c.fillStyle='#ffd84d';c.fillRect(60,y,8,hh);c.fillStyle='#222';c.font='bold 34px sans-serif';c.fillText('😊 오늘 좋았던 점',90,y+52);
  c.fillStyle='#444';c.font='30px sans-serif';wrapTxt(c,gt,90,y+100,880,44);return y+hh+20}
let drawSess=async function(c,y,s){const L=(s.ph||[]).slice(0,2),ims=[];for(const id of L){try{const v=await IDB.get(id);if(v)ims.push(await loadImg(v))}catch(e){}}
  if(!ims.length)return y;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('오늘의 수업 사진',70,y);y+=24;
  if(ims.length===1){drawCover(c,ims[0],60,y,960,620);y+=640}else{drawCover(c,ims[0],60,y,470,560);drawCover(c,ims[1],550,y,470,560);y+=580}return y+10};
const monLab=k=>k.replace('-','년 ')+'월';
function drawMon(c,y,m,k){const S=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k),Pv=sessAsc(m.id).filter(s=>s.date.slice(0,7)===shiftMon(k,-1));
  c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('이번 달 기록',70,y);y+=40;
  if(!S.length){c.fillStyle='#666';c.font='32px sans-serif';return wrapTxt(c,'이 달에는 수업 기록이 없어요.',70,y+50,940,48)+20}
  const pre=avg(S.map(s=>num(s.pre)).filter(x=>x!=null)),post=avg(S.map(s=>num(s.post)).filter(x=>x!=null)),v=S.reduce((t,s)=>t+sessVol(s),0),pv=Pv.reduce((t,s)=>t+sessVol(s),0),hws=S.map(s=>s.hwd).filter(Boolean),hw=hws.length>=3?hws.reduce((t,x)=>t+(x[0]==='✔'?1:x[0]==='△'?.5:0),0)/hws.length:null;
  const rows=[['수업 출석',`${S.length}회`+(Pv.length&&S.length>=Pv.length?`  (지난달 ${Pv.length}회)`:''),S.length>=Pv.length&&Pv.length>0]];
  const sp=painSpan(m.id,k);if(sp&&sp.b<sp.a)rows.push(['불편감 (처음 → 이번 달)',`${fmt(sp.a)} → ${fmt(sp.b)}`,true]);
  else if(!sp&&pre!=null&&post!=null&&post<pre)rows.push(['수업 전 → 후 통증 평균',`${fmt(pre)} → ${fmt(post)}`,post<pre]);
  if(v){const sv=S.filter(s=>sessVol(s)>0),pvs=Pv.filter(s=>sessVol(s)>0),a1=sv.length?v/sv.length:0,a0=pvs.length?pv/pvs.length:0; // 달 중간엔 총량 비교가 불리 → 회당 평균으로 비교
    rows.push(['총 운동량(볼륨)',fmt(v,0),false]);if(a1&&a0&&sv.length>=2&&pvs.length>=2){const p=Math.round((a1/a0-1)*100);if(p>0)rows.push(['회당 운동량 (지난달 대비)',`${fmt(a1,0)}  (${p>=0?'+':''}${p}%)`,p>0])}}
  if(hw!=null&&hw>=.6)rows.push(['홈 과제 수행률',pct(hw),hw>=.7]);
  {const x=stgOf(m);if(x)rows.push(['지금 단계',`${STG2.indexOf(x.s)+1}. ${x.s} (${stgWk(x)}주째)`,false])}
  try{measTrend(m).filter(t=>!t.bad).forEach(t=>rows.push([t.l,`${fmt(t.a)} → ${fmt(t.b)} ${t.u}`,t.good]))}catch(e){}
  rows.forEach(r=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,100);c.fillStyle='#555';c.font='30px sans-serif';c.fillText(r[0],90,y+72);c.textAlign='right';c.fillStyle=r[2]?'#e24840':'#222';c.font='bold 38px sans-serif';c.fillText(r[1],990,y+74);c.textAlign='left';y+=116});
  y=monStamps(c,y,S,k);y=monGain(c,y,S);
  const cnt={};S.forEach(s=>s.items.forEach(i=>{if(i.sec==='본운동'&&i.n)cnt[i.n]=(cnt[i.n]||0)+1}));const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).slice(0,5);
  if(top.length){y+=56;c.fillStyle='#222';c.font='bold 38px sans-serif';c.fillText('이번 달 자주 한 운동',70,y);y+=16;top.forEach(n=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,64);c.fillStyle='#222';c.font='28px sans-serif';c.fillText(n.replace(/\+/g,' → ').slice(0,22),90,y+53);c.textAlign='right';c.fillStyle='#53707f';c.font='bold 28px sans-serif';c.fillText(cnt[n]+'회',990,y+53);c.textAlign='left';y+=72})}
  const gd=S.filter(s=>s.good).slice(-3);if(gd.length){y+=56;c.fillStyle='#222';c.font='bold 38px sans-serif';c.fillText('😊 이번 달 좋았던 점',70,y);y+=16;
    gd.forEach(s=>{c.font='28px sans-serif';const nn=lineN(c,s.good,880),hh=nn*40+60;c.fillStyle='#fff';c.fillRect(60,y+10,960,hh);c.fillStyle='#888';c.font='24px sans-serif';c.fillText(md(s.date),90,y+46);c.fillStyle='#333';c.font='28px sans-serif';wrapTxt(c,s.good,90,y+84,880,40);y+=hh+10})}
  y=monGoalBox(c,y,m,k);
  return y+20}
let CKD='';
function missingOf(s){const o=[];if(!s.items.length)return o;
  s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||i.ok)return;const nk=String(i.kg==null?'':i.kg).trim()==='',nr=i.reps===''||i.reps==null;if(nk||nr)o.push('본운동 '+(nk&&nr?'KG·REPS':nk?'KG(무게)':'REPS(횟수)')+' 비어 있음: '+i.n)});
  if(s.pre===''||s.pre==null)o.push('오늘 불편감 점수(NRS)');if(s.date===today())s.items.forEach(i=>{const x=isOdd(i)&&oddMap().get(i);if(x)o.push(`🔎 숫자 확인: ${i.n} ${i[x.f]}${x.f==='kg'?'kg':x.f==='set'?'세트':'회'} · ${x.why}`)});
  const a=sessAsc(s.mid),ix=a.findIndex(x=>x.id===s.id);if(ix>0&&(a[ix-1].hw||[]).length&&!s.hwd)o.push('지난 홈 과제 수행 여부');
  if(!s.good)o.push('😊 오늘 좋았던 점');if(!(s.hw||[]).filter(x=>x.n).length)o.push('이번 홈 과제');return o}
const PRO_ACT={
  back(){const s=curS();const close=()=>leaveSess();if(!s||CKD===s.id){CKD='';close();return}
    const L=missingOf(s);if(!L.length){close();return}CKD=s.id;
    openM('✅ 마무리 체크',()=>`<div class="note">빠진 게 있어요. 채우거나, 괜찮으면 그냥 닫으세요.</div><div class="card">${L.slice(0,10).map((x,i)=>`<div class="bx y" data-act="ckGo" data-i="${i}" style="cursor:pointer"><div class="row"><span class="grow">${h(x)}</span><b>›</b></div></div>`).join('')}${L.length>10?`<div class="note">외 ${L.length-10}건</div>`:''}</div><button class="btn w" data-act="ckKeep">계속 입력하기</button><button class="btn o w" style="margin-top:8px" data-act="backForce">그냥 닫기</button>`)},
  ckKeep(){closeM();CKD=''},
  ckGo(b){const s=curS(),x=missingOf(s||{items:[]})[+b.dataset.i];closeM();CKD='';if(!s||!x)return;ckJump(s,x)},
  backForce(){closeM();CKD='';leaveSess()},
  brief(b){const m=mem(b.dataset.id)||mem(D.ui.mid);if(!m){toast('회원을 선택해 주세요.');return}
    openM('⚡ 30초 브리핑 · '+m.name,()=>briefHtml(m)+brGo(m))},
  goalSet(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt('이 회원의 목표를 짧게 적어 주세요 (예: 3개월 안에 계단 오를 때 무릎 불편 줄이기, -4kg)',m.goalTxt||'');if(v===null)return;m.goalTxt=v.trim();m.goalDone='';save();closeM();A.brief({dataset:{id:m.id}})},
  briefGo(b){D.ui.mid=b.dataset.id;closeM();D.ui.tab='cls';D.ui.sid='';A.startCopy()},
  briefNew(b){closeM();startSess(b.dataset.id,'')},
  absMsg(b){const m=mem(b.dataset.id);if(!m)return;openM('😴 안부 문구 · '+m.name,()=>{MSG=msgs(m,null).filter(x=>x[0][0]==='⑤');return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(MSG[0][0])}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><div class="note">보내기 전에 한 번 읽어 보세요.</div>`})},
  step(b){const s=curS();if(!s)return;const ix=+b.dataset.i,it=s.items[ix],f=b.dataset.f,d=+b.dataset.d;if(!it)return;const hn=hint(s,it),ls=hn.last?hn.last.i:null;let v=String(it[f]==null?'':it[f]).trim(),nv;
    if(v!==''&&!/^\d+(\.\d+)?$/.test(v)){toast('숫자가 아닌 값이 들어 있어 직접 고쳐 주세요.');return}
    if(f==='kg'){const base=v!==''?+v:(ls&&num(ls.kg)>0?num(ls.kg):(d>0?0:0));nv=Math.max(0,Math.round((base+d)*2)/2)}
    else if(f==='reps'){const base=v!==''?+v:(ls&&num(ls.reps)>0?num(ls.reps):10);nv=Math.max(1,base+d)}
    else{const base=v!==''?+v:0;nv=Math.min(20,Math.max(1,base+d))}
    it[f]=String(nv);dirty();const el=document.querySelector(`#main [data-o="${ref(it)}"][data-f="${f}"]`);if(el)el.value=String(nv);const cc=$('#calc'+ix);if(cc)cc.innerHTML=calcText(s,it);totUp(s);try{const card=b.closest('.it');if(card)card.querySelectorAll(`.qk [data-act=pick][data-f="${f}"]`).forEach(c=>c.classList.toggle('on',c.dataset.v===String(nv)))}catch(e){}save()},
  monImg(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 있어야 만들 수 있어요.');return}G={mid:m.id,sum:false,ph:false,wk:'',mon:today().slice(0,7),a:null,b:null};showImg()},
  gMon(b){if(!G||!G.mon)return;G.mon=shiftMon(G.mon,+b.dataset.d);showImg()},
  voice(b){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('이 브라우저는 음성 입력이 안 돼요. 키보드의 🎤 마이크 버튼을 써 주세요.');return}
    if(VR){try{VR.stop()}catch(e){}return}const o=R[b.dataset.o],f=b.dataset.f,r=new SR();r.lang='ko-KR';r.continuous=true;r.interimResults=false;
    r.onresult=e=>{let t='';for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)t+=e.results[i][0].transcript;t=t.trim();if(!t)return;o[f]=(o[f]?o[f]+' ':'')+t;dirty();save();const el=document.querySelector(`#main [data-o="${b.dataset.o}"][data-f="${f}"]`);if(el)el.value=o[f]};
    r.onend=()=>{VR=null;b.textContent='🎤 말로 입력'};r.onerror=e=>{toast(e&&e.error==='not-allowed'?'마이크 권한을 허용해 주세요.':'음성 입력이 잘 안 됐어요.')};
    VR=r;b.textContent='⏹ 듣는 중… (눌러서 끝)';try{r.start()}catch(e){VR=null}}
};
let VR=null;

// 이번 달 목표 한 줄 (수업 탭 맨 위)
function goalBar(){const o=`${wkLine()}${ygLine()}`;return o.trim()?`<div class="card">${o}</div>`:''}

// 회원 목록 상태 점
function stDot(m){const r=remain(m),d=isHold(m)?null:lastD(m);return (r!=null&&r<=0?'🔴':r!=null&&r<=4?'🟠':'')+(d!=null&&d>=14?'🔶':'')+(((r!=null&&r<=4)||(d!=null&&d>=14))?' ':'')}

// 월말 정리: 한 일 · 놓친 일
let MSM='';
function monSumHtml(){const k=MSM,S=D.sessions.filter(s=>s.date.slice(0,7)===k),mids=uniq(S.map(s=>s.mid)).filter(id=>mem(id)),
  noPain=S.filter(s=>s.items.length&&(s.pre===''||s.pre==null)).length,noGood=S.filter(s=>s.items.length&&!s.good).length,noKg=S.filter(s=>s.items.some(i=>i.sec==='본운동'&&i.n&&String(i.kg||'').trim()==='')).length,
  nohw=S.filter(s=>s.items.length&&!(s.hw||[]).some(x=>x.n)).length,ph=S.reduce((t,s)=>t+(s.ph||[]).length,0);
  const per=mids.map(id=>[mem(id).name,S.filter(s=>s.mid===id).length]).sort((a,b)=>b[1]-a[1]);
  const gone=absentList(),slow=slowList(),rv=reviewList(),rr=reregList().filter(x=>x.r<=4);
  const li=(t,a)=>a.length?`<div class="bx y">${t} ${a.length}명: ${a.slice(0,8).map(x=>h(x.m?x.m.name:x)).join(', ')}${a.length>8?' 외':''}</div>`:'';
  return `<div class="row" style="margin-bottom:8px"><button class="mini" data-act="msMove" data-d="-1">‹</button><b class="grow" style="text-align:center">${monLab(k)}</b><button class="mini" data-act="msMove" data-d="1">›</button></div>
  <div class="card"><div class="nm">✅ 이번 달 한 일</div>${kv('수업 횟수',S.length+'회')}${kv('수업한 회원',mids.length+'명')}${kv('남긴 수업 사진',ph+'장')}
   ${per.length?`<div class="note">${per.slice(0,10).map(x=>h(x[0])+' '+x[1]+'회').join(' · ')}</div>`:''}</div>
  <div class="card"><div class="nm">⚠ 놓친 기록 (${k.replace('-','.')} 수업 기준)</div>${kv('통증 점수 빠진 수업',noPain+'건')}${kv('KG 안 적은 수업',noKg+'건')}${kv('좋았던 점 안 적은 수업',noGood+'건')}${kv('홈과제 안 낸 수업',nohw+'건')}</div>
  <div class="card"><div class="nm">📌 챙길 회원 (지금 기준)</div>${li('🔁 남은 4회 이하·소진',rr)||''}${li('🐢 평소보다 뜸함',slow)}${li('😴 2주 이상 미방문',gone)}${li('⭐ 후기 요청 대상',rv)}${li('❌ 취소·노쇼 2번 이상 (30일)',D.members.filter(m=>nosOf(m,30).filter(x=>x.t!=='일정 변경').length>=2).map(m=>({m})))}${li('📞 30일 넘게 연락 기록 없음',noCallList())}${li('🎂 이달 생일',bdList(k).map(m=>({m})))}${li('⏸ 홀딩 중',D.members.filter(isHold).map(m=>({m})))}${li('💤 90일 이상 미방문',sleepList())}${li('🪜 단계 점검 (오래 머묾)',stgLate())}${(()=>{const mk=monSendKey();return mk?li('📅 '+(+mk.slice(5))+'월 리포트 안 보냄',monSendList(mk).filter(x=>!(x.m.monSent||[]).includes(mk))):''})()}${(rr.length+slow.length+gone.length+rv.length)?'':'<div class="note">챙길 회원이 없어요 👏</div>'}</div>
  <div class="note">대략적인 참고 정리예요. 숫자는 앱에 기록한 것만 기준이에요.</div>`}

PRO_ACT.msMove=function(b){MSM=shiftMon(MSM,+b.dataset.d);$('#mb').innerHTML=monSumHtml()};

// 회원 목록 검색·정렬
function memSorted(){const q=(D.ui.mq||'').trim().toLowerCase(),k=D.ui.msort||'',f=D.ui.mf||'';let L=D.members.filter(m=>(!q||String(m.name||'').toLowerCase().includes(q))&&(f!=='hold'||isHold(m))&&(f!=='nostg'||(!stgOf(m)&&!isLost(m)&&(lastD(m)??999)<=60)));
  const last=m=>{const l=sessOf(m.id)[0];return l?l.date:''},rv=m=>{const r=remain(m);return r==null?999:r};
  if(k==='remain')L=L.slice().sort((a,b)=>rv(a)-rv(b));else if(k==='recent')L=L.slice().sort((a,b)=>last(b).localeCompare(last(a)));else if(k==='old')L=L.slice().sort((a,b)=>(last(a)||'9').localeCompare(last(b)||'9'));else if(k==='name')L=L.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko'));
  return L}
function memBar(){const k=D.ui.msort||'',b=(v,t)=>`<button class="chip ${k===v?'on':''}" data-act="mSort" data-v="${v}">${t}</button>`;
  return `<div class="card"><input placeholder="🔎 이름 · 초성 · 번호 뒷자리 · 기록" value="${h(D.ui.mq||'')}" data-inp="memq" type="search" name="nbf-mq" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"><div class="chips" style="margin-top:8px">${b('','등록순')}${b('name','이름순')}${b('remain','남은 횟수 적은 순')}${b('recent','최근 수업 순')}${b('old','오래 안 온 순')}${b('sat','만족도 낮은 순')}${b('call','연락 오래된 순')}<button class="chip ${D.ui.mact?'on':''}" data-act="mAct">재등록 안 함 숨기기</button><button class="chip ${D.ui.mf==='hold'?'on':''}" data-act="mFil" data-v="hold">⏸ 홀딩</button><button class="chip ${D.ui.mf==='nostg'?'on':''}" data-act="mFil" data-v="nostg">🪜 단계 미선택</button></div></div>`}
PRO_ACT.mSort=function(b){D.ui.msort=b.dataset.v;render()};
// 재등록 상담: 다음 12주 계획 (통증 관리 → 가동성 → 안정화 → 강화 → 목표 운동)
const STG=[['통증 관리·움직임 회복','불편한 동작을 줄이고 통증 없는 범위에서 움직이기 · 호흡·릴리즈·가벼운 활성화'],
  ['가동성','고관절·흉추·발목 등 관절 움직임 범위 넓히기 · 스트레칭 + 가동성 운동'],
  ['안정화','코어·견갑·골반 안정 · 한 발 서기·자세 유지 힘 기르기'],
  ['근력 강화','기구 → 다관절 운동 · 무게를 조금씩 올려 일상·운동 능력 높이기'],
  ['목표 운동','다이어트: 순환·대사 운동 비중 ↑ / 근성장: 분할·중량 진행 / 유지: 지금 몸 지키기']];
function stageGuess(m){const P=report(m);const p=P.p1!=null?P.p1:null;if(p==null)return 3;return p>=5?0:p>=3?1:p>=1.5?2:3}
let PL=null;
function planOf(m,st){const ph=[0,1,2].map(i=>Math.min(st+i,4));return ph.map((s,i)=>({w:`${i*4+1}~${i*4+4}주`,s}))}
function planText(m){const P=report(m),pl=planOf(m,PL.st),nm=(m.name?m.name+' ':'')+'회원님, ',fr=PL.fr,price=((D.cfg||{}).priceText||'').trim();
  const ch=[];if(P.n)ch.push(`${P.weeks}주 동안 ${P.n}회 운동`);if(P.pd>0)ch.push(`불편감 점수 처음 ${fmt(P.p0)} → 최근 ${fmt(P.p1)}`);if(P.vp>0)ch.push(`회당 운동량 +${Math.round(P.vp*100)}%`);if(P.hw>=.6)ch.push(`홈 과제 수행률 ${pct(P.hw)}`);
  return `${nm}그동안 함께한 기록을 정리해 봤어요 😊\n\n■ 지금까지\n${ch.map(x=>'• '+x).join('\n')||'• 기록 정리 중'}\n\n■ 다음 12주 계획 (주 ${fr}회 · 총 ${fr*12}회)\n${pl.map(x=>`• ${x.w}: ${STG[x.s][0]} — ${STG[x.s][1]}`).join('\n')}${m.goalTxt?`\n\n■ 목표\n${m.goalTxt}`:''}${price?`\n\n■ 등록 안내\n${price}`:''}\n\n몸 상태에 따라 단계는 조절해요. 편하실 때 같이 이야기 나눠요!`}
function drawPlan(m){const P=report(m),pl=planOf(m,PL.st),W=1080,cv0=document.createElement('canvas');cv0.width=W;cv0.height=4000;const c=cv0.getContext('2d');
  c.fillStyle='#f4f3f0';c.fillRect(0,0,W,4000);c.fillStyle='#53707f';c.fillRect(0,0,W,300);c.fillStyle='#ffd84d';c.fillRect(0,300,W,10);c.fillStyle='#fff';
  c.font='bold 40px sans-serif';c.fillText(CENTER+' 다음 12주 계획',70,110);c.font='bold 76px sans-serif';c.fillText(nmS(m)+' 회원님',70,215);c.font='34px sans-serif';c.fillText(`주 ${PL.fr}회 · 총 ${PL.fr*12}회 · ${today().replace(/-/g,'.')}`,70,268);
  let y=390;const rows=[];if(P.n)rows.push(['운동 기간',`${P.weeks}주 · ${P.n}회`]);if(P.pd>0)rows.push(['불편감 (처음 → 최근)',`${fmt(P.p0)} → ${fmt(P.p1)}`]);if(P.vp>0)rows.push(['회당 운동량',`+${Math.round(P.vp*100)}%`]);if(P.hw>=.6)rows.push(['홈 과제 수행률',pct(P.hw)]);
  c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('지금까지',70,y);y+=20;
  rows.forEach(r=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,90);c.fillStyle='#555';c.font='30px sans-serif';c.fillText(r[0],90,y+68);c.textAlign='right';c.fillStyle='#e24840';c.font='bold 38px sans-serif';c.fillText(r[1],990,y+70);c.textAlign='left';y+=104});
  y+=50;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('다음 12주',70,y);y+=20;
  pl.forEach((x,i)=>{c.font='28px sans-serif';const n=lineN(c,STG[x.s][1],820),hh=n*40+110;c.fillStyle='#fff';c.fillRect(60,y+10,960,hh);c.fillStyle=['#e8a33d','#53707f','#6aa17a'][i];c.fillRect(60,y+10,10,hh);
    c.fillStyle='#888';c.font='bold 26px sans-serif';c.fillText(x.w,100,y+56);c.fillStyle='#222';c.font='bold 36px sans-serif';c.fillText(STG[x.s][0],260,y+58);c.fillStyle='#555';c.font='28px sans-serif';wrapTxt(c,STG[x.s][1],100,y+108,820,40);y+=hh+16});
  if(m.goalTxt){y+=30;c.fillStyle='#fff';c.fillRect(60,y,960,10);c.fillStyle='#222';c.font='bold 34px sans-serif';c.fillText('🎯 목표',70,y+50);c.font='30px sans-serif';y=wrapTxt(c,m.goalTxt,70,y+100,940,44)}
  c.fillStyle='#888';c.font='25px sans-serif';const fy=wrapTxt(c,'※ 수업 기록을 바탕으로 한 개인별 계획이에요. 몸 상태에 따라 단계와 기간은 조절해요. 의학적 진단이나 치료를 의미하지 않으며, 의료진 소견이 필요한 경우 그 범위 안에서 진행해요.',70,y+60,940,36);
  const H=fy+40,cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').drawImage(cv0,0,0,W,H,0,0,W,H);return cv}
function planHtml(){const m=mem(PL.mid);if(!m)return '';const cv=drawPlan(m);REPIMG={name:m.name,fn:'12주계획',cvs:[cv],sid:''};MSG=[['다음 12주 계획',planText(m)]];
  const sb=(i,t)=>`<button class="chip ${PL.st===i?'on':''}" data-act="plSt" data-v="${i}">${t}</button>`,fb=f=>`<button class="chip ${PL.fr===f?'on':''}" data-act="plFr" data-v="${f}">주 ${f}회</button>`;
  return `<div class="note">지금 단계 (자동 추천: ${STG[stageGuess(m)][0]} · 최근 통증 기준)</div><div class="chips">${STG.map((s,i)=>sb(i,(i+1)+'. '+s[0])).join('')}</div><div class="chips" style="margin-top:6px">${fb(2)}${fb(3)}</div>
   <img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px;margin-top:8px">
   <div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">이미지 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div>
   <div class="card" style="margin-top:8px"><div class="row"><div class="nm grow" style="font-size:14px">카톡 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div>
   <div class="note">가격 문구는 설정 탭 ‘가격 안내 문구’에 넣으면 들어가요. 목표는 ⚡브리핑의 🎯 버튼에서 적어요.</div>`}
PRO_ACT.planOpen=function(b){const m=mem(b.dataset.id);if(!m)return;PL={mid:m.id,st:stgOf(m)?Math.max(0,STG2.indexOf(stgOf(m).s)):stageGuess(m),fr:2};openM('🗺 다음 12주 계획 · '+m.name,planHtml)};
PRO_ACT.plSt=function(b){PL.st=+b.dataset.v;$('#mb').innerHTML=planHtml()};
PRO_ACT.plFr=function(b){PL.fr=+b.dataset.v;$('#mb').innerHTML=planHtml()};
// 체험수업 결과 한 장 (상담 노트 화면 안)







// 운동별 지난 3번 기록 (증량 판단용)
function hist3(s,it){if(!it.n)return '';const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(x=>x.id===s.id),r=[];
  for(let j=L.length-1;j>=0&&r.length<3;j--){const x=L[j];if((si<0||x.si<si)&&x.i.n===it.n&&(String(x.i.kg||'').trim()!==''||x.i.reps))r.push(x)}
  if(!r.length)return '';const rec=r[0].rec;
  return `<div class="sub" style="margin-top:4px">📜 지난 기록 ${r.map(x=>`<span style="white-space:nowrap">${md(x.s.date)} <b>${h(kgW(x.i.kg,x.i.n)||'-')}×${h(x.i.reps||'-')}${x.i.set?'×'+h(x.i.set):''}</b>${x.i.rir!==''&&x.i.rir!=null?' R'+h(x.i.rir):''}</span>`).join(' · ')}${rec==='증량'?' <span class="tag g">→ 증량 고려</span>':rec==='통증'?' <span class="tag r">→ 무게 유지·낮춤</span>':''}</div>`}

// 수업 탭: 알림 카드들을 '오늘 챙길 것' 한 칸으로 접기
function todoBox(L){L=L.filter(x=>x[1]);if(!L.length)return '';const cnt=x=>{const n=(x[1].match(/class="(li|bx [ry]?)"/g)||[]).length;return n||1};
  const tot=L.reduce((t,x)=>t+cnt(x),0),open=!!D.ui.tdOpen;
  return `<div class="card" data-act="tdTog" style="cursor:pointer"><div class="row"><div class="nm grow">📌 오늘 챙길 것 <span class="sub">${tot}건</span></div><span class="sub">${open?'접기 ▲':'펼치기 ▼'}</span></div><div class="chips" style="margin-top:6px">${L.map(x=>`<span class="chip">${x[0]} ${cnt(x)}</span>`).join('')}</div></div>${open?L.map(x=>x[1]).join(''):''}`}
PRO_ACT.tdTog=function(){D.ui.tdOpen=!D.ui.tdOpen;render()};
// 기록로그 내려받기 (시트 '기록로그'와 같은 열 순서 · 엑셀에서 바로 열림)
function logRows(m){const ss=sessAsc(m.id),out=[];let seq=0;const L=logOf(m.id);
  L.forEach(r=>{seq++;const n=r.si+1,v=vol(r.i),pd=painD(r.s);out.push([m.name,seq,Math.ceil(n/6),(n-1)%6+1,r.i.p||'',r.i.n,r.i.kg,r.i.reps,r.i.set,v==null?'':Math.round(v*10)/10,r.s.date,r.i.rir,pd==null?'':pd,r.rec||'',r.i.memo||''])});return out}
function csvDown(name,ms){const hd=['회원','seq','주차','회차','부위','운동종목','KG','REPS','SET','볼륨','운동일','RIR','통증 변화','다음 추천','메모'],rows=[hd].concat(...ms.map(logRows));
  if(rows.length<2){toast('내려받을 본운동 기록이 없어요.');return}
  const q=x=>{const s=String(x==null?'':x);return /[",\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s},txt='\uFEFF'+rows.map(r=>r.map(q).join(',')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv'}));a.download=`기록로그_${name}_${today()}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);toast(`${rows.length-1}줄을 내려받았어요.`)}
PRO_ACT.csvOne=function(b){const m=mem(b.dataset.id);if(m)csvDown(m.name,[m])};
PRO_ACT.csvAll=function(){csvDown('전체회원',D.members)};

// 주간요약 '부위별 세트 수' (시트와 같은 규칙: 세트 운동은 종목별로 나눠 셈 · 등:밀기 = 등 ÷ (가슴+어깨))
const PSP=['하체전면','하체후면','가슴','등','어깨','팔·전완','코어·전신','기능','스트레칭','기타'];
function partSets(m){const ix={};DB().ex.forEach(e=>{if(!ix[e.n])ix[e.n]=e.p});const W=[];
  const SA=sessAsc(m.id);SA.forEach((s,i)=>{const w=wkIdx(SA,i),o=W[w]=W[w]||{};s.items.forEach(it=>{if(it.sec!=='본운동'||!it.n)return;const k=num(it.set)||0;if(!k)return;
    const cs=it.n.split('+').map(x=>x.trim()).filter(Boolean),ps=cs.length>1?cs.map(c=>ix[c]):[PSP.includes(it.p)?it.p:ix[it.n]];
    ps.forEach(p=>{p=PSP.includes(p)?p:'기타';o[p]=(o[p]||0)+k})})});return W}
function partSetsHtml(m){const W=partSets(m);if(!W.length)return '';const tot={};W.forEach(o=>PSP.forEach(p=>{if(o&&o[p])tot[p]=(tot[p]||0)+o[p]}));
  const col=(p,v)=>!v||!['하체전면','하체후면','가슴','등','어깨'].includes(p)?'':v<=3?'background:#fff3bf':v<=15?'background:#d3f0d8':'background:#ffd8b0';
  const ratio=o=>{const pu=(o['가슴']||0)+(o['어깨']||0);return pu&&o['등']?(o['등']/pu).toFixed(2):''};
  const row=(t,o)=>`<tr><td>${t}</td>${PSP.map(p=>`<td style="${col(p,o[p])}">${o[p]||''}</td>`).join('')}<td><b>${ratio(o)}</b></td></tr>`;
  return `<h3>부위별 세트 수 <span class="sub">본운동 · 세트 운동은 종목별로 나눠서 셈</span></h3><div class="card"><div class="tw"><table><tr><th>주차</th>${PSP.map(p=>`<th>${p}</th>`).join('')}<th>등:밀기</th></tr>${W.map((o,i)=>row((i+1)+'주차',o||{})).join('')}${row('합계',tot)}</table></div>
   <div class="note">세트 색 (하체·가슴·등·어깨, 시니어·재활 기준): 🟨 1~3세트 부족 · 🟩 4~15세트 적정 · 🟧 16세트 이상 많음. 등:밀기 1.0 이상이면 당기기 충분 (라운드숄더 1.0~1.5 권장) · 후면:전면 1 미만이면 둔근·햄스트링 보강</div></div>`}
/* 시트 기록 가져오기 (기존 기록은 그대로, 없는 수업만 더함) */
function importSheet(j){const nz=s=>String(s||'').replace(/[\s·,.\/()]/g,''),AL={'세민':'윤세민','정민':'조정민'};
  const find=nm=>{const k=nz(nm),a=nz(AL[nm]);let m=D.members.find(x=>nz(x.name)===k)||(a&&D.members.find(x=>nz(x.name)===a));if(m)return m;
    const c=D.members.filter(x=>{const q=nz(x.name);return q.length>=2&&k.length>=2&&(q.includes(k)||k.includes(q))});return c.length===1?c[0]:null};
  const names=Object.keys(j.members||{}),tot=names.reduce((a,n)=>a+j.members[n].length,0);
  const cn=Object.keys(j.cards||{});
  if(!confirm(names.length?`시트 기록 ${names.length}명 · 수업 ${tot}회를 앱에 더할까요?\n(지금 앱 기록은 지우지 않고, 없는 수업만 더해요)`:`시트 상담카드 ${cn.length}명분을 앱에 더할까요?\n(앱에 이미 적힌 칸은 그대로 두고, 빈 칸만 채워요)`))return;
  let cf0=0;cn.forEach(nm=>{const m=find(nm);if(!m)return;const x=j.cards[nm],c=card(m);let k0=0;
    Object.keys(x.f||{}).forEach(k=>{if(!c.f[k]&&x.f[k]){c.f[k]=x.f[k];k0++}});if(!c.date&&x.date)c.date=x.date;
    if(!m.goal){const t=[x.goal,x.f&&x.f.q0].filter(Boolean).join(' ');const g=GOALS.includes(x.goal)?x.goal:[[/통증|디스크|협착/,'통증케어'],[/재활|수술/,'재활'],[/체형|교정|자세/,'체형교정'],[/다이어트|감량/,'다이어트'],[/근육|근력|체력/,'근력운동'],[/안정/,'안정성운동']].reduce((r,[re,v])=>r||(re.test(t)?v:''),'');if(g)m.goal=g}
    m.body=uniq((m.body||[]).concat(x.body||[]));m.caut=uniq((m.caut||[]).concat(x.caut||[]));if(k0||(x.body||[]).length||(x.caut||[]).length)cf0++});
  if(!names.length){migrate();reindex();render();save();alert(`상담카드를 채웠어요: ${cf0}명\n회원 → 📋 상담카드에서 확인해 주세요.`);return}
  let add=0,skip=0;const nw=[];
  names.forEach(nm=>{let m=find(nm);if(!m){m={id:uid(),name:nm,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:today()};D.members.push(m);nw.push(nm)}
    j.members[nm].forEach(x=>{const id='sh_'+m.id+'_'+x.no;
      if(D.sessions.some(s=>s.id===id||(s.src!=='sheet'&&s.mid===m.id&&s.date===x.date&&s.items.length))){skip++;return}
      D.sessions.push({id,mid:m.id,date:x.date,ct:Date.parse(x.date)||0,routine:x.routine||'',purpose:x.purpose||'',cond:x.cond||'',rpe:x.rpe||'',pre:x.pre||'',post:x.post||'',note:x.note||'',good:x.good||'',
        items:(x.items||[]).map(i=>Object.assign({sec:'본운동',p:'',n:'',set:'',kg:'',reps:'',rir:'',t:'',int:'',done:'',memo:''},i)),hw:(x.hw||[]).map(h=>Object.assign({p:'',n:'',set:'',t:'',reps:'',cue:''},h)),hwf:x.hwf||'',hwd:x.hwd||'',ph:[],src:'sheet',wk:+(x.wk||x.week||x['주차'])||0});add++})});
  migrate();reindex();render();if(typeof save==='function')save();
  alert(`시트 기록을 가져왔어요.\n· 더한 수업 ${add}회\n· 이미 있어서 건너뜀 ${skip}회`+(nw.length?`\n· 앱에 없어서 새로 만든 회원: ${nw.join(', ')}`:''))}
/* 등록 횟수 한꺼번에 넣기 */
function totCard(){const n=D.members.filter(m=>!(num(m.total)>0)).length;if(!n)return '';
  return `<div class="li" data-act="totOpen" style="margin:0 0 8px;padding:8px 12px;border-radius:10px;background:#fff7e6"><div class="grow sub">🧮 등록 횟수 빈 회원 <b>${n}명</b> <span style="opacity:.7">(재등록 알림용)</span></div><span class="sub">넣기 ›</span></div>`}
Object.assign(PRO_ACT,{
  hwQ(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;s.hwd=b.dataset.v;save();render();toast('지난 과제 '+b.dataset.v.slice(2)+' 체크했어요')},
  hwCopy(){const s=curS();if(!s)return;const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id),p=i>0?a[i-1]:null;if(!p||!(p.hw||[]).length)return;s.hw=JSON.parse(JSON.stringify(p.hw));if(!s.hwf)s.hwf=p.hwf||'';save();render();toast('지난 과제 '+s.hw.length+'개를 그대로 넣었어요')},
  allS(e){D.ui.allS=e.dataset.id;render()},
  totOpen(o){const neg=o&&o.neg,L=D.members.slice().filter(m=>!neg||(remain(m)!=null&&remain(m)<0)).sort((a,b)=>(remain(a)!=null&&remain(a)<0?0:1)-(remain(b)!=null&&remain(b)<0?0:1)||(num(a.total)>0)-(num(b.total)>0)||a.name.localeCompare(b.name,'ko'));
    openM('🧮 등록 횟수 넣기',()=>`${neg?'<div class="bx r">앱은 ‘지금까지 등록한 횟수 전체(누적)’로 계산해요. 30회권을 넣으면 이전 등록권에서 한 수업까지 빼서 마이너스가 돼요. 아래 <b>‘남은’</b> 칸에 <b>지금 남은 횟수</b>만 넣어 주세요.</div>':''}<div class="note"><b>둘 중 편한 칸 하나만</b> 넣으면 돼요. ① <b>누적</b>: 지금까지 등록한 총 횟수(재등록 포함) ② <b>남은</b>: 지금 남은 횟수 → 누적은 자동 계산(진행 횟수 + 남은 횟수). 진행 횟수는 앱 기록 기준이에요.</div>
    ${L.map(m=>{const n=sessAsc(m.id).length;return `<div class="row" style="margin-top:8px;align-items:center"><div class="grow"><b>${h(m.name)}</b> <span class="sub">진행 ${n}회</span></div><div style="width:78px"><div class="sub" style="font-size:11px">누적</div>${inp(m,'total',{im:'numeric',ph:'24',up:'totR',at:`data-mid="${m.id}" id="tt_${m.id}"`})}</div><div style="width:78px;margin-left:6px"><div class="sub" style="font-size:11px">남은</div><input inputmode="numeric" placeholder="8" data-o="${ref({v:''})}" data-f="v" data-up="remR" data-mid="${m.id}" value="${remain(m)!=null&&remain(m)>=0?remain(m):''}"></div></div><div id="tr_${m.id}" style="text-align:right;font-size:13px">${totRem(m)}</div>`}).join('')}
    <button class="btn w" style="margin-top:14px" data-act="totDone">저장하고 닫기</button>`)},
  totDone(){save();closeM();render();toast('등록 횟수를 저장했어요.')}});
/* 묶은 알림 → 회원 목록 */
Object.assign(PRO_ACT,{
  alGrp(e){if(/^(w1|cel):/.test(e.dataset.k))return celOpen(e.dataset.k);if(e.dataset.k.startsWith('ltr:'))return PRO_ACT.leadEdit({dataset:{id:e.dataset.k.slice(4)}});if(e.dataset.k==='lead:'){D.ui.tab='mem';D.ui.mview='';render();scrollTo(0,0);return}if(e.dataset.k.startsWith('rth:'))return PRO_ACT.refThxOpen({dataset:{id:e.dataset.k.slice(4)}});if(e.dataset.k==='date:')return dateFix();if(e.dataset.k==='tot:')return PRO_ACT.totOpen();if(e.dataset.k==='neg:')return PRO_ACT.totOpen({neg:1});const [k,ids]=e.dataset.k.split(':'),L=ids.split(',').map(mem).filter(Boolean),rv=k==='rev';
    const info=m=>{const a=sessAsc(m.id),r=remain(m),l=a[a.length-1];return `${a.length}회 진행${r!=null?' · 남은 '+r+'회':''}${l?' · 마지막 '+md(l.date):''}`};
    const S=rv?L.slice().sort((a,b)=>(remain(a)??999)-(remain(b)??999)):L;
    openM(rv?'🔄 재평가 할 회원':'📋 상담카드가 빈 회원',()=>`<div class="note">${rv?'남은 횟수가 적은 회원부터 보여요. 재등록 상담 전에 재평가를 해 두면 변화를 숫자로 보여줄 수 있어요.':'다음 수업 때 5분만 물어보고 채워 주세요. 주의 부위가 들어가야 루틴 추천에서 위험한 운동이 빠져요.'}</div>
    ${S.map(m=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${m.id}" style="cursor:pointer"><div class="nm">${h(m.name)}</div><div class="sub">${info(m)}</div></div><button class="btn s o" data-act="alGo" data-id="${m.id}" data-s="${rv?'rev':'card'}">${rv?'재평가 입력':'카드 채우기'}</button></div>`).join('')}`)},
  alGo(e){closeM();D.ui.tab='mem';D.ui.mview=e.dataset.id;D.ui.msub=e.dataset.s;D.ui.sid='';render();scrollTo(0,0)}});
function totRem(m){const r=remain(m);if(r==null)return '';return r<0?`<span style="color:#c0392b">남은 ${r}회 — 누적 횟수로 넣어 주세요</span>`:`<span class="sub">→ 남은 ${r}회</span>`}
/* 상담카드: 칸 버튼으로 나눠 보기 + 요약 */


/* 수업 기록 화면: 바로가기 줄 */

/* 웜업·쿨다운·홈과제도 한 번 터치 입력 */
const qkL=(it,f,arr,lab,show)=>{const cur=String(it[f]==null?'':it[f]),L=arr.map(String),all=cur&&!L.includes(cur)?L.concat(cur):L;show=show||(x=>x);
  return `<div class="row qk"><span class="sub">${lab}</span><div class="chips">${all.map(x=>`<button class="chip ${cur===x?'on':''}" data-act="pick" data-o="${ref(it)}" data-f="${f}" data-v="${h(x)}">${h(show(x))}</button>`).join('')}</div></div>`};
const qkSetS=it=>{const r=qkL(it,'set',qkSets(it),'SET'),o=ref(it),bt=d=>`<button class="mini chip" data-act="subStep" data-o="${o}" data-d="${d}">${d<0?'−1':'+1'}</button>`;return r.replace('class="row qk"','class="row qk setr"').replace(/<\/div><\/div>$/,bt(-1)+bt(1)+'</div></div>')};
const qkSub=(it,int)=>qkSetS(it)+qkL(it,'t',['30s','45s','60s','90s','120s'],'시간',x=>/^\d+s$/.test(x)?x.replace('s','초'):x)+qkL(it,'reps',[5,8,10,12,15,20],'횟수')+(int?qkL(it,'int',['약','중','강'],'강도'):'');
/* 화면 → 카톡용 이미지 (재평가 비교·영양·운동별 기록) */
const SCRT={rev:'재평가 비교',nut:'영양 · 식단 가이드',log:'운동별 기록 · 주간요약'};
function scrBlocks(root){const B=[],SKIP='#side,button,.noprint,.subt,#ctabs,#ejump,script,style,.chips,details:not([open])>*:not(summary),summary,[data-act="scrImg"],.noimg,.kv:has(.bad)';
  const hidden=el=>{const cs=getComputedStyle(el);return cs.display==='none'||cs.visibility==='hidden'};
  const txt=el=>{let o='';const go=n=>{if(n.nodeType===3){o+=n.nodeValue;return}if(n.nodeType!==1)return;if(n.matches(SKIP)||hidden(n))return;
      if(n.tagName==='INPUT'){if(n.type==='checkbox'){o+=n.checked?'✔ ':'';return}if(n.value)o+=' '+n.value+' ';return}
      if(n.tagName==='TEXTAREA'){if(n.value)o+=' '+n.value+' ';return}
      if(n.tagName==='SELECT'){const x=n.options[n.selectedIndex];if(x&&x.value)o+=' '+x.text+' ';return}
      if(n.tagName==='BR'){o+='\n';return}
      if(n.classList.contains('fld')){const lb=n.querySelector('label'),c2=n.cloneNode(true);const l=lb?lb.textContent.trim():'';const sv=o;o='';[...n.childNodes].filter(x=>x!==lb).forEach(go);const v=o.replace(/\s+/g,' ').trim();o=sv;if(v)o+=(o&&!o.endsWith('\n')?'\n':'')+(l?l+': ':'')+v+'\n';return}
      if(o&&!/[\s\n]$/.test(o))o+=' ';const blk=/^(DIV|P|LI|H\d|TR|LABEL)$/.test(n.tagName);if(blk&&o&&!o.endsWith('\n'))o+='\n';n.childNodes.forEach(go);if(blk&&!o.endsWith('\n'))o+='\n'};
    go(el);return o.split('\n').map(x=>x.replace(/\s+/g,' ').trim()).filter(Boolean).join('\n')};
  const table=t=>{const rows=[...t.querySelectorAll('tr')].filter(r=>!hidden(r)&&!r.matches('.noimg')&&!r.querySelector('.bad')).map(r=>[...r.children].map(c=>txt(c).replace(/\n/g,' ')));if(!rows.length)return;
    const hd=t.querySelector('tr')&&t.querySelector('tr').querySelector('th')?rows.shift():null,nc=Math.max(...rows.concat(hd?[hd]:[]).map(r=>r.length));
    const keep=[...Array(nc).keys()].filter(i=>i===0||rows.some(r=>r[i]&&r[i]!=='-'));if(keep.length<2)return;
    const R=rows.filter(r=>keep.slice(1).some(i=>r[i]&&r[i]!=='-'));if(!R.length)return;rows.length=0;R.forEach(r=>rows.push(r));
    B.push({t:'tb',hd:hd?keep.map(i=>hd[i]||''):null,rows:rows.map(r=>keep.map(i=>r[i]||''))})};
  const walk=el=>{for(const ch of el.children){if(ch.matches(SKIP)||hidden(ch))continue;
    if(ch.tagName==='TABLE'){table(ch);continue}
    if(/^H[1-4]$/.test(ch.tagName)||ch.classList.contains('sec')){const cl=ch.cloneNode(true);cl.querySelectorAll('.sub,button').forEach(x=>x.remove());const x=cl.textContent.replace(/\s+/g,' ').trim();if(x)B.push({t:'h',x});continue}
    if(ch.querySelector('table,h2,h3,h4,.sec,.card')){walk(ch);continue}
    if(ch.classList.contains('note')||ch.classList.contains('empty'))continue;
    const x=txt(ch);if(x&&!/입력하|입력해|넣으면|넣어 주|넣고|채우|고르세요|골라요|눌러|버튼|판정 규칙|자동 계산|자동으로 정리|볼 수 있어요|피드백 문구/.test(x))B.push({t:'p',x,hi:ch.classList.contains('bx')})}};
  walk(root);return B.filter((b,i)=>b.t!=='h'||(B[i+1]&&B[i+1].t!=='h'))}
function drawScr(m,title,B){const W=1080,PH=2600,pages=[];let c,cv,y;
  const page=()=>{cv=document.createElement('canvas');cv.width=W;cv.height=PH+400;c=cv.getContext('2d');c.fillStyle='#f4f3f0';c.fillRect(0,0,W,cv.height);
    const first=!pages.length,hh=first?250:150;c.fillStyle='#53707f';c.fillRect(0,0,W,hh);c.fillStyle='#ffd84d';c.fillRect(0,hh,W,10);c.fillStyle='#fff';
    if(first){c.font='bold 38px sans-serif';c.fillText(CENTER+' '+title,70,95);c.font='bold 66px sans-serif';c.fillText(nmS(m)+' 회원님',70,180);c.font='30px sans-serif';c.fillText(today().replace(/-/g,'.')+' 기준',70,228)}
    else{c.font='bold 40px sans-serif';c.fillText(nmS(m)+' 회원님 · '+title+' (이어서)',70,92)}
    y=hh+70;pages.push({cv,c,get y(){return y}})};
  const lines=(t,w,font)=>{c.font=font;return wrapLines(c,t,w)};
  const need=hgt=>{if(y+hgt>PH&&y>400)page()};
  page();
  B.forEach(b=>{
    if(b.t==='h'){need(140);y+=20;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText(b.x.split('\n')[0],70,y+20);y+=56;return}
    if(b.t==='p'){const f=b.note?'24px sans-serif':'29px sans-serif',lh=b.note?34:42,L=lines(b.x,900,f),hgt=L.length*lh+(b.note?16:40);need(hgt);
      if(!b.note){c.fillStyle=b.hi?'#fff8dc':'#fff';c.fillRect(60,y,960,hgt);if(b.hi){c.fillStyle='#ffd84d';c.fillRect(60,y,8,hgt)}}
      c.fillStyle=b.note?'#888':'#333';c.font=f;L.forEach((l,i)=>c.fillText(l,b.note?70:90,y+(b.note?26:48)+i*lh-(b.note?0:6)));y+=hgt+14;return}
    if(b.t==='tb'){const n=(b.hd||b.rows[0]).length,fsz=n>=9?21:n>=7?23:n>=5?25:28,font=fsz+'px sans-serif',bf='bold '+fsz+'px sans-serif',lh=fsz+10;
      c.font=font;const all=(b.hd?[b.hd]:[]).concat(b.rows),mn=[...Array(n).keys()].map(i=>{c.font=bf;const x=b.hd?c.measureText(b.hd[i]||'').width+22:60;c.font=font;return Math.max(60,x)}),wm=mn.map((x,i)=>Math.max(x,Math.min(i===0&&n>=7?280:360,Math.max(60,...b.rows.map(r=>c.measureText(r[i]||'').width+24)))));
      const S1=wm.reduce((a,x)=>a+x,0),S0=mn.reduce((a,x)=>a+x,0),w=S1<=960?wm.map(x=>x*960/S1):S0>=960?mn.map(x=>x*960/S0):wm.map((x,i)=>mn[i]+(x-mn[i])*(960-S0)/(S1-S0)),X=w.reduce((a,x,i)=>(a.push(i?a[i-1]+w[i-1]:60),a),[]);
      const rowH=(r,f)=>Math.max(...r.map((t,i)=>lines(t||'',w[i]-16,f).length))*lh+22;
      const drawRow=(r,hd,k)=>{const f=hd?bf:font,hgt=rowH(r,f);need(hgt);c.fillStyle=hd?'#53707f':(k%2?'#faf9f6':'#fff');c.fillRect(60,y,960,hgt);
        r.forEach((t,i)=>{c.fillStyle=hd?'#fff':i===0?'#222':'#444';const L=lines(t||'',w[i]-16,i===0&&!hd?bf:f);c.font=i===0&&!hd?bf:f;L.forEach((l,j)=>c.fillText(l,X[i]+8,y+lh+2+j*lh))});y+=hgt};
      need(200);if(b.hd)drawRow(b.hd,true,0);b.rows.forEach((r,k)=>drawRow(r,false,k));y+=30}});
  const out=pages.map((p,i)=>{let H=(i===pages.length-1?y:PH)+40;const last=i===pages.length-1;
    if(last){const cc=p.c;cc.fillStyle='#888';cc.font='24px sans-serif';const L=lines('※ 수업 기록을 바탕으로 한 개인별 요약이에요. 의학적 진단이나 치료 효과를 의미하지 않아요. 통증이 계속되면 의료진 상담을 권해요.',940,'24px sans-serif');cc.font='24px sans-serif';L.forEach((l,j)=>cc.fillText(l,70,y+30+j*34));H=y+30+L.length*34+30}
    const cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const c2=cv2.getContext('2d');c2.drawImage(p.cv,0,0,W,H,0,0,W,H);
    if(pages.length>1){c2.fillStyle='#fff';c2.font='bold 36px sans-serif';c2.textAlign='right';c2.fillText(`${i+1} / ${pages.length}`,1010,i?92:95);c2.textAlign='left'}return cv2});
  return out}
PRO_ACT.scrImg=function(b){const m=mem(b.dataset.id),k=b.dataset.s;if(!m)return;const B=scrBlocks($('#main'));const i0=B.findIndex(x=>x.t!=='p'||!/회원 목록|수업 시작/.test(x.x));
  B.forEach(x=>{if(x.t==='p')x.x=x.x.replace(/ · 악화 \d+/,'')});const cvs=drawScr(m,SCRT[k]||'',B.slice(Math.max(0,i0)));if(!cvs.length){toast('담을 내용이 없어요.');return}
  REPIMG={name:m.name,fn:SCRT[k].split(' ')[0],cvs,sid:''};
  openM('📷 '+SCRT[k]+' 이미지',()=>`${cvs.map(cv=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px;margin-bottom:8px">`).join('')}
   <div class="row" style="margin-top:6px"><button class="btn grow" data-act="repShare">이미지 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div>
   <div class="note">${cvs.length>1?`길어서 ${cvs.length}장으로 나눴어요. `:''}회원에게 보내기 전에 내용을 한 번 확인해 주세요. 메모 칸에 적은 내부 메모도 그대로 들어가요.</div>`)};

// 시트에서 가져온 수업 중 날짜가 앞뒤 회차와 안 맞는 것(04-07 등) · 같은 날 두 번 들어간 것 찾기
function oddDates(){const G={},out=[];D.sessions.forEach(s=>{const r=/^sh_(.+)_(\d+)$/.exec(s.id);if(r)(G[s.mid]=G[s.mid]||[]).push([+r[2],s])});
  Object.values(G).forEach(L=>{L.sort((a,b)=>a[0]-b[0]);const d=i=>L[i]&&L[i][1].date;
    L.forEach(([no,s],i)=>{if(s.dok)return;const dt=s.date,p=d(i-1),n=d(i+1);let why='';
      if(p&&n&&p<=n&&(dt<p||dt>n))why='앞뒤 회차와 날짜 순서가 안 맞아요';
      else if(!p&&n&&d(i+2)&&dt>n&&n<=d(i+2))why='다음 회차보다 날짜가 늦어요';
      else if(!n&&p&&d(i-2)&&dt<p&&d(i-2)<=p)why='이전 회차보다 날짜가 빨라요';
      else if((p&&dt===p)||(n&&dt===n))why='같은 날 수업이 2번 있어요';
      if(why)out.push({s,no,p,n,why})})});return out}
function dateFix(){openM('📅 날짜 확인이 필요한 수업',()=>{const L=oddDates();if(!L.length)return '<div class="empty">확인할 수업이 없어요. 모두 정리됐어요 👍</div>';
  return `<div class="note">시트에서 가져올 때 날짜가 잘못 들어갔을 수 있는 수업이에요(빈 날짜가 04-07로 들어간 경우 등). 앞·뒤 회차 날짜를 보고 맞는 날짜로 고치거나, 맞으면 [이대로 맞아요]를 눌러 주세요.</div>`+
  L.map(x=>{const m=mem(x.s.mid)||{name:'?'};return `<div class="card" style="margin-top:8px"><div class="nm">${h(m.name)} <span class="sub">시트 ${x.no}회차 · ${h(exSum(x.s))}</span></div><div class="sub">${x.why} · 앞 ${x.p?md(x.p):'-'} / 뒤 ${x.n?md(x.n):'-'}</div>
    <div style="display:flex;gap:6px;align-items:center;margin-top:6px">${inp(x.s,'date',{type:'date',re:1})}<button class="mini" style="white-space:nowrap" data-act="dOk" data-id="${x.s.id}">이대로 맞아요</button></div>${x.p&&x.n&&x.p<x.n&&(x.s.date<x.p||x.s.date>x.n)?`<button class="mini" style="margin-top:6px" data-act="dMid" data-id="${x.s.id}" data-d="${midDate(x.p,x.n)}">앞뒤 사이 날짜(${md(midDate(x.p,x.n))})로 넣기</button>`:''}</div>`}).join('')})}
Object.assign(PRO_ACT,{dOk(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(s){s.dok=1;save();render()}}});

// 재등록 상담 준비: 한 화면에서 순서대로 (재평가 → 성과 이미지 → 12주 계획 → 안내 메시지 → 완료)
function lastRev(m){let d='';rv(m).cols.forEach(c=>{if(c.date&&c.date>d)d=c.date});return d}
function rrPrepHtml(m){const P=report(m),r=remain(m),ld=lastRev(m),age=ld?Math.round((new Date(today())-new Date(ld))/864e5):null,revOk=age!=null&&age<=30;
  const nums=[];if(P.n)nums.push(`${P.weeks}주 · ${P.n}회 운동`);if(P.p0!=null&&P.p1!=null)nums.push(`불편감 처음 ${fmt(P.p0)} → 최근 ${fmt(P.p1)}`);if(P.vp>0)nums.push(`회당 운동량 +${Math.round(P.vp*100)}%`);if(P.hw!=null)nums.push(`홈 과제 ${pct(P.hw)}`);if(P.imp&&P.imp.length)nums.push(`재평가 개선 ${P.imp.length}개`);
  const st=(ok,t)=>`<span class="bdg ${ok?'g':'y'}" style="margin:0 6px 0 0">${ok?'✔':'!'} ${t}</span>`;
  const row=(no,t,stat,btn,tip)=>`<div class="card" style="margin-top:8px"><div class="nm">${no}. ${t}</div><div style="margin-top:4px">${stat}</div>${tip?`<div class="note">${tip}</div>`:''}<div style="margin-top:6px">${btn}</div></div>`;
  return `<div class="bx">${h(m.name)} 회원 · ${r==null?'등록 횟수 미입력':r<=0?'횟수 소진':'남은 '+r+'회'}${r>0?h(etaTxt(m,r)):''}<br>${nums.length?h(nums.join(' · ')):'아직 숫자로 보여줄 기록이 적어요'}</div>`+
   row(1,'재평가 하기',st(revOk,ld?`최근 재평가 ${md(ld)} (${age}일 전)`:'아직 재평가 기록 없음'),`<button class="btn s o" data-act="goSub" data-id="${m.id}" data-v="rev">재평가 입력하러 가기</button>`,revOk?'':'남은 2~3회 안에 해 두면 상담 때 변화를 숫자로 보여줄 수 있어요.')+
   row(2,'성과 이미지 보여주기',st(P.n>=4,P.n>=4?'보여줄 기록 충분':'기록 4회 이상부터 보기 좋아요'),`<button class="btn s o" data-act="repImg" data-id="${m.id}">📷 성과 이미지 만들기</button>`,'상담 때 휴대폰으로 보여주거나 카톡으로 미리 보내요.')+
   row(3,'다음 12주 계획 제안',st(true,stgOf(m)?'지금 '+stgTxt(m)+(m.stg.length>1?' (지나온 단계 '+m.stg.length+'개)':'')+' → 이 단계부터 제안':'통증 단계에 맞춰 자동 제안'),`<button class="btn s o" data-act="planOpen" data-id="${m.id}">🗺 12주 계획 보기</button>`,'\"그다음엔 무엇을 하나요?\"에 대한 답이에요. 재등록 이유가 돼요.')+
   row(4,'안내 메시지 보내기','',`<button class="btn s o" data-act="rrMsg" data-id="${m.id}">💬 재등록 안내 메시지</button>${rrqHtml()}`,'')+
   row(5,'상담 후 기록',isLost(m)?st(false,'재등록 안 함 기록됨 · '+lostWhy(m.lost.slice(-1))):'',`<button class="btn s" data-act="rrDone" data-id="${m.id}">✅ 재등록 완료</button> <button class="btn s o" data-act="lostOpen" data-id="${m.id}">재등록 안 함 · 이유 고르기</button>${rrwBtns(m)}${rrwOf(m)?`<div class="sub" style="margin-top:4px">🤔 고민 중 · ${md(rrwOf(m).re)}에 다시 연락</div>`:''}`,'안 하신 이유를 골라 두면 월간 숫자에 이유별로 쌓여요. 어떤 이유가 많은지 보고 가격·시간표·상담 방식을 고칠 수 있어요.')}
Object.assign(PRO_ACT,{rrPrep(b){const m=mem(b.dataset.id);if(m)openM('🔁 재등록 상담 준비 · '+m.name,()=>rrPrepHtml(m))},
  goSub(b){closeM();D.ui.tab='mem';D.ui.mview=b.dataset.id;D.ui.msub=b.dataset.v;render();scrollTo(0,0)}});

// 재등록 안 함 + 이유 기록 (가장 최근 재등록보다 나중이면 '안 함' 상태)
const LOSTW=['가격 부담','시간·일정','효과 체감 부족','이사·이직','건강·의료 사유','다른 운동으로','목표 달성','연락 안 됨','군 입대·학업','기타'];
// 메모만 적었을 때 이유 짐작 (못 맞히면 기타)
const WHYK=[[/군대|입대|입영|군 ?복무|학업|개강|수능|유학|시험/,'군 입대·학업'],[/가격|비싸|비용|금액|부담/,'가격 부담'],[/이사|이직|전근|발령|멀어/,'이사·이직'],[/수술|입원|병원|진료|임신|출산|부상/,'건강·의료 사유'],[/효과|변화가? 없/,'효과 체감 부족'],[/필라|요가|수영|골프|다른 (센터|헬스|운동)/,'다른 운동으로'],[/목표/,'목표 달성'],[/안 ?받|부재|연락이? ?(안|없)|답이? 없/,'연락 안 됨'],[/시간|일정|바빠|바쁘|야근|교대/,'시간·일정']];
const whyGuess=t=>{const x=WHYK.find(([r])=>r.test(t||''));return x?x[1]:'기타'};
function isLost(m){const l=(m.lost||[]).slice(-1)[0];if(!l)return false;const r=(m.renew||[]).slice(-1)[0];return !r||(l.date||'')>(r.date||'')||((l.date||'')===(r.date||'')&&(l.ct||0)>(r.ct||0))}
function lostWhy(L){const c={};L.forEach(x=>(x.why||[]).forEach(w=>c[w]=(c[w]||0)+1));return Object.entries(c).sort((a,b)=>b[1]-a[1]).map(([w,n])=>w+' '+n).join(' · ')}
let LOT=null;
Object.assign(PRO_ACT,{lostOpen(b){const m=mem(b.dataset.id);if(!m)return;LOT={id:m.id,why:[],memo:'',re:3};openM('재등록 안 함 · '+m.name,()=>`<div class="note">해당하는 이유를 누르거나 메모에 한 줄만 적어도 돼요. 회원에게는 보이지 않아요.</div>
    <div class="chips" style="margin-top:8px">${LOSTW.map(w=>`<button class="chip ${LOT.why.includes(w)?'on':''}" data-act="lostW" data-v="${w}">${w}</button>`).join('')}</div>
    <div class="fld" style="margin-top:10px"><label>다시 연락할 때</label><div class="chips">${[[0,'안 함'],[1,'1개월 뒤'],[3,'3개월 뒤'],[6,'6개월 뒤']].map(([v,t])=>`<button class="chip ${LOT.re===v?'on':''}" data-act="lostRe" data-v="${v}">${t}</button>`).join('')}</div></div><div class="fld" style="margin-top:10px"><label>메모 (선택)</label><textarea id="lostMemo" rows="2" placeholder="예: 3월에 다시 연락 · 주말 수업이면 가능">${h(LOT.memo)}</textarea></div>
    <button class="btn w" style="margin-top:10px" data-act="lostSave">저장</button>`)},
  lostW(b){const v=b.dataset.v,a=LOT.why;LOT.memo=($('#lostMemo')||{}).value||LOT.memo;LOT.why=a.includes(v)?a.filter(x=>x!==v):a.concat(v);render()},
  lostSave(){const m=mem(LOT.id);if(!m)return;const memo=(($('#lostMemo')||{}).value||'').trim();let gs='';if(!LOT.why.length){if(!memo){toast('이유를 고르거나 메모에 한 줄 적어 주세요');return}gs=whyGuess(memo);LOT.why=[gs]}
    m.lost=(m.lost||[]).concat({date:today(),why:LOT.why.slice(),memo,ct:Date.now(),re:LOT.re?addMon(today(),LOT.re):''});save();closeM();render();toast(gs?`기록했어요 · 메모를 보고 넣은 이유: ${gs}`:m.name+' 회원 재등록 안 함을 기록했어요')}});

const midDate=(a,b)=>{const t=(new Date(a).getTime()+new Date(b).getTime())/2;return new Date(t).toISOString().slice(0,10)};
const addMon=(d,n)=>{const x=new Date(d);x.setMonth(x.getMonth()+n);return x.toISOString().slice(0,10)};
function lostBox(m){if(isHold(m))return '';if(!isLost(m)){const r=remain(m),d=lastD(m);return (r!=null&&r<=0)||(d!=null&&d>60)?`<div class="bx y" style="margin-bottom:8px">${r!=null&&r<=0?'등록 횟수를 다 썼어요.':d+'일째 수업이 없어요.'} 재등록하지 않으셨다면 이유를 남겨 두세요.<div style="margin-top:6px"><button class="mini" data-act="lostOpen" data-id="${m.id}">재등록 안 함 · 이유 고르기</button> <button class="mini" data-act="rrPrep" data-id="${m.id}">상담 준비</button></div></div>`:''}const l=m.lost[m.lost.length-1];
  return `<div class="bx y" style="margin-bottom:8px">🔁 재등록 안 함 (${md(l.date)}) · ${h((l.why||[]).join(', '))}${l.memo?'<br>메모: '+h(l.memo):''}${l.re?`<br>${l.reDone?'✔ 다시 연락함':'📞 다시 연락할 날: '+md(l.re)}`:''}${l.re&&!l.reDone?`<div style="margin-top:6px"><button class="mini" data-act="lostDone" data-id="${m.id}">연락했어요</button> <button class="mini" data-act="msg" data-m="${m.id}">💬 메시지 만들기</button></div>`:''}</div>`}
Object.assign(PRO_ACT,{dMid(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(s){s.date=b.dataset.d;save();render()}},
  lostRe(b){LOT.memo=($('#lostMemo')||{}).value||LOT.memo;LOT.re=+b.dataset.v;render()},
  lostDone(b){const m=mem(b.dataset.id),l=m&&(m.lost||[]).slice(-1)[0];if(l){l.reDone=today();save();render();toast('연락 완료로 표시했어요')}}});

// 블로그·인스타 사례 글 초안: 이름 없이 · 과장 표현(치료·완치·통증 소멸) 없이 · 회원 동의 전제
function anonOf(m){const a=num(m.age),sx=(m.nut||{}).sex||'';return (a?Math.floor(a/10)*10+'대 ':'')+(sx?sx+' ':'')+'회원님'}
function blogDraft(m){const P=report(m),T=tg(m).b.slice(0,3),g=m.goal||'',who=anonOf(m),L=[];
  const kw=['서산PT','서산 헬스','예천동 PT',g==='체형교정'||T.length?'서산 체형교정':'',g==='통증케어'||g==='재활'?'서산 재활운동':'',g==='다이어트'?'서산 다이어트 PT':''].filter(Boolean);
  L.push(`[제목] ${who} ${g||'PT'} ${P.weeks}주 기록${T.length?' | '+T.join('·'):''} | 서산 예천동 ${CENTER}`,'');
  L.push(`안녕하세요, 서산 예천동 ${CENTER}입니다.`,`오늘은 ${who}의 ${P.weeks}주(${P.n}회) 운동 기록을 회원님 동의를 받아 공유드려요.`,'');
  L.push('■ 처음 오셨을 때');const cc=card(m);if(T.length)L.push(`- 체형 평가에서 ${T.join(', ')} 경향이 보였어요.`);if(P.p0!=null)L.push(`- 운동 전 불편감 점수(회원님이 느끼는 정도, 0~10)는 ${fmt(P.p0)}점이었어요.`);if(g)L.push(`- 목표: ${g}`);L.push('');
  L.push('■ 이렇게 진행했어요',(m.stg||[]).length>1?'- 단계별로 진행했어요: '+stgFlow(m)+'.':'- 불편감 관리 → 가동성 → 안정화 → 근력 강화 순서로 단계를 나눠 진행했어요.');const tp=(P.top||[]).slice(0,3).map(t=>t.n);if(tp.length)L.push(`- 자주 한 운동: ${tp.join(', ')}`);L.push('- 매 수업 전·후 불편감 점수와 운동량을 기록해서 다음 수업 강도를 정했어요.','');
  L.push('■ 기록으로 본 변화');let any=0;if(P.p0!=null&&P.p1!=null&&P.p1<P.p0){L.push(`- 불편감 점수 처음 ${fmt(P.p0)} → 최근 ${fmt(P.p1)}`);any=1}
  (P.top||[]).filter(t=>t.k0&&t.k1&&t.k1>t.k0).slice(0,2).forEach(t=>{L.push(`- ${t.n} ${fmt(t.k0)}kg → ${fmt(t.k1)}kg`);any=1});
  if(P.vp>0){L.push(`- 회당 운동량 +${Math.round(P.vp*100)}%`);any=1}(P.imp||[]).slice(0,3).forEach(r=>{L.push(`- 재평가: ${r.l} 개선`);any=1});if(!any)L.push('- (기록이 더 쌓이면 숫자 변화가 여기에 들어가요)');L.push('');
  L.push('■ 트레이너 한마디',`- ${who}께서 꾸준히 나와 주셔서 가능했던 변화예요. (직접 고쳐 써 주세요)`,'');
  L.push('※ 개인별 운동 기록을 정리한 글이며, 같은 결과를 보장하지 않아요. 의학적 진단·치료를 대신하지 않으며, 통증이 계속되면 의료진 상담을 먼저 권해 드려요.','');
  L.push(kw.map(k=>'#'+k.replace(/\s/g,'')).join(' '));return L.join('\n')}
Object.assign(PRO_ACT,{blogOpen(b){const m=mem(b.dataset.id);if(!m)return;openM('📝 사례 글 초안 · 익명',()=>`${consentNo(m)?'<div class="bx r">⚠ 상담카드에 사진·사례 공개 <b>비동의</b>로 되어 있는 회원이에요. 올리지 마세요.</div>':''}<div class="bx y">올리기 전에 꼭: ① 회원님께 공개 동의 받기 ② 사진은 얼굴·문신 등 알아볼 수 있는 부분 가리기 ③ ‘치료·완치·통증 없어짐’ 같은 표현 쓰지 않기</div>
    <pre class="msg" style="white-space:pre-wrap">${h(blogDraft(m))}</pre><div class="row"><button class="btn grow" data-act="blogCopy">글 복사</button><button class="btn o grow" data-act="caseImg" data-id="${m.id}">📷 인스타 카드 이미지</button></div><div class="note">네이버 블로그에 붙여 넣은 뒤 전후 사진(📸 전후 사진 비교 이미지)과 운동 사진을 넣으면 좋아요.</div>`)},
  blogCopy(){const t=document.querySelector('#mb pre.msg');if(t)copy(t.textContent,'글을 복사했어요.')}});

// 인스타용 익명 사례 카드 (1080×1350)
function caseFacts(m){const P=report(m),F=[];if(P.p0!=null&&P.p1!=null&&P.p1<P.p0)F.push(['불편감 점수 (0~10)',`${fmt(P.p0)} → ${fmt(P.p1)}`]);
  (P.top||[]).filter(t=>t.k0&&t.k1&&t.k1>t.k0).slice(0,2).forEach(t=>F.push([t.n,`${fmt(t.k0)} → ${fmt(t.k1)}kg`]));
  if(P.vp>0)F.push(['회당 운동량',`+${Math.round(P.vp*100)}%`]);(P.imp||[]).slice(0,2).forEach(r=>F.push(['재평가 · '+r.l,'개선']));return F.slice(0,5)}
function drawCase(m){const P=report(m),T=tg(m).b.slice(0,3),cv=document.createElement('canvas');cv.width=1080;cv.height=1350;const c=cv.getContext('2d');
  c.fillStyle='#f4f2ee';c.fillRect(0,0,1080,1350);c.fillStyle='#53707f';c.fillRect(0,0,1080,430);c.fillStyle='#ffd84d';c.fillRect(0,430,1080,10);
  c.fillStyle='#ffd84d';c.font='bold 34px sans-serif';c.fillText('REAL RECORD · 서산 예천동',70,100);
  c.fillStyle='#fff';c.font='bold 72px sans-serif';c.fillText(anonOf(m),70,200);c.font='bold 52px sans-serif';c.fillText(`${m.goal||'PT'} ${P.weeks}주 · ${P.n}회`,70,285);
  if(T.length){c.font='34px sans-serif';c.fillStyle='#dfe7ea';c.fillText(T.join(' · '),70,360)}
  const F=caseFacts(m);let y=520;c.fillStyle='#222';c.font='bold 44px sans-serif';c.fillText('기록으로 본 변화',70,y);y+=40;
  if(!F.length){c.fillStyle='#666';c.font='34px sans-serif';c.fillText('기록이 더 쌓이면 변화가 표시돼요.',70,y+60)}
  F.forEach(([k,v])=>{c.fillStyle='#fff';c.fillRect(60,y,960,110);c.fillStyle='#ffd84d';c.fillRect(60,y,8,110);c.fillStyle='#444';c.font='36px sans-serif';c.fillText(k.length>16?k.slice(0,16)+'…':k,95,y+68);
    c.textAlign='right';c.fillStyle='#e24840';c.font='bold 44px sans-serif';c.fillText(v,990,y+70);c.textAlign='left';y+=126});
  c.fillStyle='#53707f';c.font='bold 40px sans-serif';c.fillText(CENTER+' PT&헬스 서산점',70,1220);
  c.fillStyle='#888';c.font='24px sans-serif';wrapTxt(c,'※ 회원 동의 후 공개한 개인 기록이에요. 같은 결과를 보장하지 않으며 의학적 진단·치료를 대신하지 않아요.',70,1268,940,34);return cv}
PRO_ACT.caseImg=function(b){const m=mem(b.dataset.id);if(!m)return;const cv=drawCase(m);REPIMG={name:'사례',fn:'사례카드',cvs:[cv],sid:''};
  openM('📷 인스타 사례 카드',()=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px"><div class="row" style="margin-top:6px"><button class="btn grow" data-act="repShare">이미지 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div><div class="note">이름은 들어가지 않아요. 올리기 전에 회원님 동의를 꼭 받아 주세요.</div>`)};

PRO_ACT.mAct=function(){D.ui.mact=!D.ui.mact;render()};

// 자주 낸 홈 과제 칩: 이 회원 → 센터 전체 순으로 많이 낸 과제 8개 (최근 값 그대로)
function hwFav(mid){const c={},last={};sessAsc(mid).concat(D.sessions).forEach((s,ix)=>(s.hw||[]).forEach(x=>{if(!x.n)return;c[x.n]=(c[x.n]||0)+(s.mid===mid?100:1);last[x.n]=x}));
  return Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,8).map(n=>last[n])}
function hwFavHtml(s){const have=new Set((s.hw||[]).map(x=>x.n)),L=hwFav(s.mid).filter(x=>!have.has(x.n));if(!L.length)return '';
  return `<div style="margin-bottom:8px"><label>자주 낸 과제 <span class="sub">(누르면 바로 추가)</span></label><div class="chips">${L.map(x=>`<button class="chip" data-act="hwFavAdd" data-n="${h(x.n)}">+ ${h(x.n)}</button>`).join('')}</div></div>`}
PRO_ACT.hwFavAdd=function(b){const s=curS();if(!s)return;const x=hwFav(s.mid).find(y=>y.n===b.dataset.n);if(!x)return;(s.hw=s.hw||[]).push(Object.assign({},x));save();render()};

PRO_ACT.absAsk=function(b){const m=mem(b.dataset.id);if(m){m.absAsk=today();save();render();toast('연락함으로 표시했어요. 2주 뒤에 다시 보여요.')}};

// 기록 빠르게: 자주 쓰는 문구 칩 → 누르면 글칸에 덧붙임 (다시 누르면 빼기)
const NOTEQ=['수면 부족','야근·피로','식사 불규칙','회식·음주','스트레스','근육통 있음','생리 기간','컨디션 좋음'];
const GOODQ=['자세가 안정적이었어요','무게를 올렸어요','불편감 없이 마쳤어요','움직임 범위가 넓어졌어요','호흡이 좋아졌어요','끝까지 집중하셨어요','과제를 잘 해 오셨어요'];
const txParts=v=>String(v||'').split(/\s*\/\s*/).filter(Boolean);
function txChips(o,f,L){const on=new Set(txParts(o[f]));return `<div class="chips" style="margin-top:6px">${L.map(x=>`<button class="chip ${on.has(x)?'on':''}" data-act="txQ" data-o="${ref(o)}" data-f="${f}" data-v="${h(x)}">${h(x)}</button>`).join('')}</div>`}
PRO_ACT.txQ=function(b){const o=R[b.dataset.o],f=b.dataset.f,v=b.dataset.v;if(!o)return;const a=txParts(o[f]);o[f]=(a.includes(v)?a.filter(x=>x!==v):a.concat(v)).join(' / ');save();render()};
const PAREA=['목','어깨','등·날개뼈','허리','골반·엉덩이','무릎','발목','손목·팔꿈치'];
// 부위별 불편감 요약: 처음 4회 vs 최근 4회 등장 횟수와 평균 NRS
function areaSum(m){const ss=sessAsc(m.id).filter(s=>s.pa);if(ss.length<2)return [];const c={};ss.forEach((s,i)=>txParts(s.pa).forEach(a=>{(c[a]=c[a]||[]).push({i,pre:num(s.pre)})}));
  return Object.entries(c).map(([a,L])=>{const f=L.filter(x=>x.i<4).length,l=L.filter(x=>x.i>=ss.length-4).length,p=avg(L.map(x=>x.pre).filter(x=>x!=null));return {a,n:L.length,f,l,p}}).sort((x,y)=>y.n-x.n)}
function areaCard(m){const A=areaSum(m);if(!A.length)return '';return `<h3>📍 불편한 부위 기록</h3><div class="card">${A.map(x=>kv(x.a,`${x.n}회 기록${x.p!=null?' · 수업 전 평균 '+fmt(x.p):''} ${sessAsc(m.id).filter(s=>s.pa).length>=8?`<span class="sub">(처음 4회 중 ${x.f}회 → 최근 4회 중 ${x.l}회)</span>`:''}`)).join('')}<div class="note">수업 기록의 ‘불편한 부위’를 모은 거예요. 최근에 덜 나오면 좋아지는 신호로 볼 수 있지만, 진단은 아니에요.</div></div>`}

// 유입 경로 · 요일별 수업 (월간 숫자)
const SRCQ=['네이버 검색','네이버 플레이스','블로그','인스타그램','당근','지인 소개','간판·지나가다','기존 회원 재방문','기타'];




// 📣 콘텐츠 아이디어: 우리 회원에게 많은 체형 태그·목표·불편 부위로 블로그/인스타 주제 추천 (과장 표현 없이)
const IDEA_T={'거북목':'목이 앞으로 나온 자세','라운드숄더':'둥근 어깨','골반전방경사':'골반 앞 기울기','골반후방경사':'골반 뒤 기울기','흉추후만':'굽은 등','골반비대칭':'골반 좌우 차이','무릎':'무릎 불편'};
function ideaList(){const act=D.members.filter(m=>!isLost(m)&&(lastD(m)??999)<=60),tc={},gc={},ac={};
  act.forEach(m=>{tg(m).b.forEach(t=>tc[t]=(tc[t]||0)+1);if(m.goal)gc[m.goal]=(gc[m.goal]||0)+1;sessAsc(m.id).slice(-6).forEach(s=>txParts(s.pa).forEach(a=>ac[a]=(ac[a]||0)+1))});
  const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]),I=[];
  const TT=top(tc).filter(x=>x[1]>=2).slice(0,2);if(!TT.length)I.push({t:'[서산 체형교정] 거북목·둥근 어깨, 집에서 해 볼 운동 3가지',w:'사무직·스마트폰 사용이 많은 분께 흔한 주제예요. 상담카드가 더 채워지면 우리 회원에게 많은 체형으로 바뀌어요',k:['서산체형교정','서산PT','거북목']});TT.forEach(([t,n])=>I.push({t:`[서산 체형교정] ${t}${IDEA_T[t]?'('+IDEA_T[t]+')':''}, 집에서 해 볼 운동 3가지`,w:`우리 센터 회원 ${n}명에게 보이는 체형 경향이에요. 원인 설명 짧게 → 체크 방법 → 운동 3가지(사진) → "개인차가 있어요, 불편하면 상담" 순서`,k:['서산체형교정','서산PT',t.replace(/\s/g,'')]}));
  const [ga]=top(gc)[0]||[];if(ga)I.push({t:`[서산 PT] ${ga} 회원님들이 처음 4주에 하는 운동`,w:`가장 많은 목표(${ga}). 단계별 진행(불편감 관리 → 가동성 → 안정화 → 강화)을 보여주면 전문성이 드러나요`,k:['서산PT','예천동헬스',ga]});
  const [aa]=top(ac)[0]||[];if(aa)I.push({t:`${aa}${josa(aa)} 불편할 때 운동, 이렇게 시작해요`,w:`최근 수업에서 가장 많이 기록된 불편 부위(${aa}). ‘무리하지 않는 범위’, ‘의료진 상담이 먼저인 경우’를 꼭 함께 적기`,k:['서산재활운동','서산PT']});
  const cs=D.members.filter(m=>sessAsc(m.id).length>=12&&!consentNo(m)&&!isLost(m)).length;if(cs)I.push({t:'회원 사례 글 (익명)',w:`12회 이상 진행한 회원 ${cs}명. 회원 화면 → 📈 성과 리포트 → 📝 사례 글 초안 (동의 먼저)`,k:['서산PT후기']});
  return I}


// 첫 주 안부 · 10회 단위 달성 축하 메시지
function celMsg(m,k){const nm=nmA(m),n=sessAsc(m.id).length;
  if(k==='w1')return `${nm} 회원님, 첫 수업 후 몸은 괜찮으세요? 😊\n처음엔 근육이 조금 뻐근할 수 있어요. 불편한 곳이 있으면 편하게 말씀해 주세요.\n다음 수업 때 오늘 움직임을 기준으로 하나씩 맞춰 갈게요!`;
  const F=caseFacts(m).slice(0,2).map(([a,b])=>`· ${a} ${b}`).join('\n');
  return `${nm} 회원님, 지난 수업으로 ${n}회 운동을 채우셨어요 🎉\n${F?'그동안 기록으로 보면\n'+F+'\n':''}꾸준히 나와 주셔서 가능한 변화예요. 다음 ${n+10}회까지 같이 가 봐요! 💪`}
function celOpen(key){const [k,id]=key.split(':'),m=mem(id);if(!m)return;MSG=[[k==='w1'?'첫 주 안부':'달성 축하',celMsg(m,k)]];
  openM((k==='w1'?'👋 첫 수업 안부 · ':'🎉 달성 축하 · ')+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(MSG[0][0])}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div>
   <button class="btn w" data-act="celDone" data-k="${key}">보냈어요 (알림 끄기)</button>${k==='cel'?`<button class="btn o w" style="margin-top:8px" data-act="caseImg" data-id="${m.id}">📷 함께 보낼 기록 카드 이미지</button>`:''}${k==='cel'?`<button class="btn o w" style="margin-top:8px" data-act="refAskOpen" data-id="${m.id}">🎁 소개 부탁 문구</button>`:''}<div class="note">보내기 전에 한 번 읽어 보세요. 회원 이름은 첫 번째 이름만 들어가요.</div>`)}
PRO_ACT.celDone=function(b){const [k,id]=b.dataset.k.split(':'),m=mem(id);if(!m)return;if(k==='w1')m.w1=today();else m.ms=(m.ms||[]).concat(sessAsc(m.id).length);save();closeM();render();toast('알림을 껐어요')};

// 회원 수업 기록 검색 · 다음 재평가 안내
function sessSearch(mid,q){q=(q||'').trim().toLowerCase();if(!q)return '';const L=sessOf(mid).filter(s=>[s.routine,s.note,s.good,s.pa,s.say,s.tnx,...(s.items||[]).map(i=>i.n+' '+(i.memo||'')),...(s.hw||[]).map(x=>x.n)].join(' ').toLowerCase().includes(q));
  return `<div class="bx">‘${h(q)}’ 들어간 수업 ${L.length}회</div>${L.slice(0,20).map(s=>{const it=(s.items||[]).filter(i=>(i.n+' '+(i.memo||'')).toLowerCase().includes(q)).map(i=>`${i.n}${i.kg?' '+kgW(i.kg,i.n):''}${i.reps?'×'+i.reps:''}${i.set?' '+i.set+'세트':''}`);return sessLi(s)+(it.length?`<div class="sub" style="margin:-4px 0 8px 12px">↳ ${h(it.join(' · '))}</div>`:'')}).join('')}<div style="border-bottom:2px solid #eee;margin:6px 0 10px"></div>`}
function nextRevTxt(m){const n=sessAsc(m.id).length;if(n<3)return '';const done=rv(m).cols.filter(c=>c.date).length,nx=(done+1)*10,left=nx-n;if(!done&&n>=10)return `<div class="note" style="margin-top:6px">🔄 재평가 기록이 아직 없어요 (지금 ${n}회차) — 재평가 비교 탭에서 한 번 해 두면 변화를 숫자로 보여줄 수 있어요</div>`;
  return `<div class="note" style="margin-top:6px">🔄 재평가: ${done?`${done}번 했어요 · `:''}${left>0?`다음은 ${nx}회차 (${left}회 남음)`:`${nx}회차가 지났어요 — 재평가 비교 탭에서 해 주세요`}</div>`}

// 출석 빈도: 최근 4주 vs 이전 4주
function freqTxt(m){const a=sessAsc(m.id);if(a.length<4)return '';const c=(f,t)=>a.filter(s=>{const d=daysSince(s.date);return d>=f&&d<t}).length,r=c(0,28),p=c(28,56);if(!r&&!p)return '';
  const tx=`📆 최근 4주 주 ${fmt(r/4)}회${p?` (이전 4주 주 ${fmt(p/4)}회)`:''}${wkGoalTxt(m,r)}`;return `<div class="${p&&r<p*0.6?'bx y':'note'}" style="margin-top:6px">${tx}${p&&r<p*0.6?' — 빈도가 줄었어요. 일정이 괜찮은지 물어봐 주세요':''}</div>`}



// 최고 무게(PR): 같은 운동의 이전 최고 kg보다 무거우면 표시 (이전 기록이 있을 때만)
function prOf(s){if(duoNames(mem(s.mid)))return [];const a=sessAsc(s.mid),ix=a.findIndex(x=>x.id===s.id);if(ix<1)return [];const best={};
  a.slice(0,ix).forEach(p=>(p.items||[]).forEach(i=>{const k=kgNum(i);if(i.sec==='본운동'&&i.n&&k!=null&&!(best[i.n]>=k)&&!isOdd(i))best[i.n]=k}));
  return uniq((s.items||[]).filter(i=>i.sec==='본운동'&&!isAst(i.n)&&best[i.n]!=null&&kgNum(i)!=null&&kgNum(i)>best[i.n]).map(i=>`${i.n} ${fmt(best[i.n])}→${fmt(kgNum(i))}kg`))}

// 🆕 새 기능 안내 (한 번 닫으면 다음 업데이트까지 숨김)
const NEWS_V='2027-01-13a',NEWS=[
 ['⚖ 체중 보고 밥 양 바꾸기 (2주 점검)','회원 → 영양 → 매주 관리 · 줄일지 그대로 갈지 늘릴지 추천해 줘요 · 누르면 식단표와 이미지에도 반영돼요 · 보낼 문구도 있어요','2026-12-28'],
 ['🍚 한 달 식단: 집밥 그대로','따로 요리하지 않고 가족 반찬 그대로, 내 밥 양과 단백질 양만 정해요 · 요리를 주 2번만 하는 방식도 있어요 · 한 달 식단표 맨 위에서 골라요','2026-12-28'],
 ['✕ 세트에서 운동 빼기 · ＋ 더하기','운동 이름 옆 ✕로 빼고, [↩]로 다시 넣고, [＋ 세트에 운동 더하기]로 더 넣어요 · 무게도 같이 돌아와요','2026-12-28'],
 ['🏋 운동하는 날 먹기','회원 → 영양 → 운동 전후 · 수업 시간에 맞춰 언제 무엇을 먹을지 나와요 · 이미지·글로 보내기 · 보충제 답변도 있어요','2026-12-28'],
 ['⇄ 세트 안의 운동 하나만 바꾸기','수업 기록에서 운동 이름(⇄)을 누르면 그 운동만 바꾸거나 뺄 수 있어요 · 나머지 운동의 무게와 횟수는 그대로예요','2026-12-28'],
 ['📆 한 달 식단표','회원 → 영양 → 하루 식단 아래 [📆 한 달 식단표] · 4주 점심·저녁이 한 장에 나와요 · 주마다 밥 양과 장보기가 든 자세한 표를 보내요 · 보낼 차례인 회원은 [🍚 식단 챙길 회원]에 떠요','2026-12-28'],
 ['🍱 메뉴 15가지 추가','닭갈비 · 김치찌개 · 청국장 · 카레 · 월남쌈 · 참치 샐러드 등','2026-12-28'],
 ['📅 맥에서 일정이 지난주에 멈추던 문제','날이 바뀌면 이번 주로 넘어가요 · 창을 계속 켜 둬도 3분마다 새로 읽어요 · 🔄를 누르면 몇 개 불러왔는지, 안 되면 이유가 나와요','2026-12-28'],
 ['📌 웜업 누를 때 화면이 안 움직여요','✔ 했어요를 누르거나 운동을 넣어도 보던 자리에 그대로 있어요 · 마지막 웜업을 눌러도 칸이 갑자기 접히지 않아요','2026-12-28'],
 ['🧭 영양 상담 순서','회원 → 🍚 영양 → 하루 목표 맨 위 · ① 키·나이 ② 먹은 것 ③ 하루 식단 ④ 약속을 누르면 그 자리로 가요 · 일주일 안에 한 것은 ✔','2026-12-28'],
 ['🗓 일주일 식단표 · 장보기 목록','회원 → 🍚 영양 → 하루 목표 → 하루 식단 만들기 아래 · 집밥 위주 / 평일 점심은 사 먹기 · 이미지로 보내고 장보기는 글로 복사','2026-12-28'],
 ['🍱 메뉴 바로 고르기','하루 식단에서 메뉴 이름을 누르면 목록에서 골라요 · 국밥·비빔밥·김밥·도시락처럼 사 먹는 메뉴도 추가 · 외식·상황에 운동 전후·카페·명절 추가','2026-12-28'],
 ['💾 먹은 단백질 저장','회원 → 🍚 영양 → 하루 목표 → 오늘 먹은 단백질 · [오늘 기록으로 저장] · 누르면 고치고 ✕로 지워요 · 한 달 이미지에도 들어가요','2026-12-28'],
 ['💡 모자란 단백질 채우는 조합','먹은 것을 누르면 무엇을 더하면 되는지 바로 나오고 문구로 보낼 수 있어요 · 찌개·김밥·외식 음식도 추가','2026-12-28'],
 ['📅 식단 한 달 이미지','회원 → 🍚 영양 → 🤝 매주 관리 → [식단 한 달 이미지 만들기] · 지킨 약속과 좋아진 것만 들어가요 · 아쉬운 숫자는 나만 봐요','2026-12-28'],
 ['🍱 하루 식단 만들기','회원 → 🍚 영양 → 하루 목표 · 목표 칼로리와 단백질에 맞춰 네 끼를 짜 줘요 · ↻로 메뉴 바꾸기 · 못 먹는 음식 빼기','2026-12-28'],
 ['🤝 바꿀 점을 바로 약속으로','인아웃 기록이나 식단 피드백에서 고른 바꿀 점을 한 번에 이번 주 약속으로 정해요','2026-12-28'],
 ['🤝 영양에 「매주 관리」가 생겼어요','회원 → 🍚 영양 → 🤝 매주 관리 · 이번 주 약속 하나 · 체중 흐름 · 인아웃 기록이 한곳에 · 다음 수업 브리핑에서 지켰는지 눌러요','2026-12-28'],
 ['🍚 식단 챙길 회원을 한눈에','회원 탭 위 그림칸 [🍚 식단] · 일주일 넘게 비어 있는 회원부터 나와요','2026-12-28'],
 ['🏠 하루 1분 루틴 카드를 홈 과제로 보내요','수업 기록 → 이번 홈 과제 → [🗞 하루 1분 루틴 카드로 보내기] · 보내면 홈 과제에도 적혀요','2026-12-28'],
 ['🗞 식단 카드뉴스를 앱에서 바로 보내요','회원 → 🍚 영양 → [🗞 식단 카드뉴스 보내기] · 12장 중 골라서 한 번에','2026-12-28'],
 ['📱 영양에서 인아웃 기록을 같이 봐요','회원 → 🍚 영양 · 쓰는 법 문구 복사 · 하루 평균만 적으면 목표와 비교하고 보낼 문구까지','2026-12-28'],
 ['📸 사진을 8컷까지 넣을 수 있어요','4컷 리포트와 수업 이미지 · 처음엔 앞 4장이 들어가 있고, 더 넣을 사진을 누르면 8장까지','2026-12-28'],
 ['🙈 수업 아닌 일정은 숨길 수 있어요','📅 일정에서 그 칸을 눌러 [수업 아니에요] · 한 번에 숨기려면 [회원 수업만 보기] · 구글 캘린더는 그대로예요','2026-12-28'],
 ['👥 두 분 수업은 [✏ 고치기]에서도 무게 칸이 따로','무게가 비었거나 하나만 적힌 운동도 두 분 칸으로 나와요','2026-12-28'],
 ['📷 보낼 사진을 고를 때 화면이 안 움직여요','4컷에서 사진을 빼고 넣어도 그 자리 그대로 · 수업 이미지에서도 넣을 사진 4장을 고를 수 있어요','2026-12-28'],
 ['📒 수업 기록 목록에 그날 운동 이름이 다 나와요','회원 → 수업 기록 · 「외 3」으로 줄지 않아서 열어 보지 않아도 돼요','2026-12-28'],
 ['⏰ 「7일 미루기」가 다른 줄을 숨기던 문제를 고쳤어요','회원 탭 → 📌 오늘 챙길 것 · 누른 줄만 7일 뒤에 다시 보여요','2026-12-28'],
 ['📅 캘린더에서 옮긴 수업이 옛 날짜에도 뜨던 문제를 고쳤어요','구글 캘린더에서 옮기거나 지우면 옛 자리는 사라져요 · 캘린더를 고치고 앱으로 돌아오면 바로 새로 읽어요','2026-12-28'],
 ['📋 전 수업을 나란히 보고 오늘 운동을 골라요','⚡브리핑, 수업 시작 창, 그리고 수업 기록·회원 화면의 [📋 지난 수업] (PC·태블릿은 옆 칸에 바로) · 옆으로 밀면 그 전 수업 · [＋]를 누르면 오늘 수업에 들어가요','2026-12-28'],
 ['⚡ 오늘 수업을 미리 만들어도 브리핑은 지난 수업으로','오늘 것이 「지난 수업」으로 나오던 문제를 고쳤어요','2026-12-28'],
 ['⚡ 브리핑에서 오래 안 한 운동을 바로 담아요','적었던 부위와 오래 안 한 운동이 나와요 · [＋]를 누르고 시작하면 오늘 수업에 같이 들어가요','2026-12-28'],
 ['🏠 브리핑에서 홈 과제 확인','했는지 물어보고 ✔ △ ✕만 누르면 오늘 수업에 적혀요 · 지난 과제의 결과가 한 칸 밀려 보이던 것도 고쳤어요','2026-12-28'],
 ['🧾 오늘 마무리에서 두 분 점수까지','수업을 열지 않고 한 분씩 눌러요 · 비어 있는 칸 이름 · [예약은 나중에] · 내일 첫 수업','2026-12-28'],
 ['🍚 영양: 체중만 넣어도 하루 단백질이 나와요','키·나이까지 넣으면 에너지도 나와요 · 오늘 먹은 단백질 더하기 · 2인은 두 분 따로 넣고 문구는 하나로','2026-12-28'],
 ['🏪 편의점 한 끼 조합 · 외식 상황별 한마디','고깃집·회식·야식처럼 상황을 고르면 회원께 보낼 문구가 만들어져요','2026-12-28'],
 ['🏋 운동별 기록을 목록으로','최근 무게가 바로 보여요 · 이름을 누르면 날짜별 기록과 그래프 · 「오래 안 한」 운동만 보기','2026-12-28'],
 ['📤 성과 화면에서 「무엇을 보낼까요?」','월간 리포트·성과 이미지·재평가 결과·전후 사진을 한곳에서 골라요 · 이번 달 것을 보냈는지도 보여요','2026-12-28'],
 ['👥 2인 월간 리포트에 두 분 이름과 두 분 무게','제목·안내 문구에 두 분 이름이 함께 나와요 · 늘어난 무게도 한 분씩 나와요 (한 분이라도 줄었으면 빼요)','2026-12-28'],
 ['🏋 늘어난 무게만 먼저','무게가 늘어난 운동만 위에 · 그대로인 운동과 자세한 표는 접어 뒀어요','2026-12-28'],
 ['📐 재평가가 한 화면으로','회원 → 재평가를 누르면 ⚡3분 재평가 · 처음과 지금 · 사진 · 결과 한 장이 순서대로 나와요 · 빈 표는 숨겼어요','2026-12-28'],
 ['📈 재평가를 안 적었어도 달라진 점이 나와요','수업 기록에서 운동량·무게·불편감 변화를 저절로 뽑아 보여요 · 아쉬운 숫자는 🔒 나만 보기로 따로','2026-12-28'],
 ['👥 2인 재평가 결과 이미지에 두 분 이름','결과 한 장 제목에 두 분 이름이 함께 나와요','2026-12-28'],
 ['🙋 회원 등록이 한 화면으로','이름·연락처만 적고 나머지는 눌러서 끝내요 · 운동 목적·불편한 곳·건강 문진·동의·오신 경로 · 자세한 문진은 나중에 이어 적어도 돼요','2026-12-28'],
 ['🧭 등록하면 다음 할 일이 바로','첫 수업 예약 → 결제 → 문진이 요약 화면 맨 위에 순서대로 떠요 · 첫 수업을 기록하면 사라져요','2026-12-28'],
 ['📋 상담카드 문진은 고르기로','펼쳐서 고르던 칸을 누르는 단추로 · 자주 쓰는 답을 누르면 적혀요 · 빠진 중요한 항목은 위에 알려 줘요','2026-12-28'],
 ['👥 회원 목록 한눈에','카드를 낮춰 한 화면에 두 배 가까이 보여요 · 오늘 수업 있는 분이 맨 앞에 시간과 함께 · 만기 7일 이내면 카드에 표시','2026-12-28'],
 ['🔎 회원 찾기를 맨 위로','이름·초성(ㅎㄱㄷ)·전화번호 뒷자리로 찾아요 · 찾는 동안 다른 칸은 숨고 결과만 보여요','2026-12-28'],
 ['🔢 회원 숫자 칸을 누르면 그분들만','활동 중·신규·4회 이하·홀딩을 누르면 해당 회원만 나와요 · 한 번 더 누르면 전체','2026-12-28'],
 ['🏠 수업 홈: 남은 수업만 먼저','끝난 수업이 2건이 되면 「✔ 끝난 수업」으로 접혀요(누르면 펼침) · 다음 수업이 몇 분 뒤인지 표시 · 이름을 누르면 회원 화면','2026-12-28'],
 ['🌙 저녁에는 마무리부터','오늘 수업이 모두 끝나면 「오늘 마무리」가 먼저 열리고, 내일 첫 수업 시간을 한 줄로 알려 줘요','2026-12-28'],
 ['⏭ 다음 수업 칸','두 분 수업은 이름을 붙여, 푸시업은 칸으로 보여요 · [외 3가지]를 누르면 지난 운동이 모두 나와요','2026-12-28'],
 ['📅 일정: 빈 시간 바로 보기','요일을 누르면 그날 목록에 비어 있는 시간이 나와요 · 누르면 그 시간으로 예약 창이 열리고, 평소 그 시간에 오던 분이 맨 위에 · 겹치면 바로 알려 줘요 · 매출 쪽에서 취소한 수업은 여기서도 취소로 보여요','2026-12-28'],
 ['📅 일정: 하루 목록 보기 편하게','[‹][›]로 하루씩 넘기기 · 지금 수업과 다음 수업 표시 · 이름을 누르면 회원 화면 · 지난 수업 날짜와 얼마 안 남은 횟수·만기도 작게','2026-12-28'],
 ['📅 일정 표에서 빠지던 수업','매출 쪽 일정에만 있는 수업도 주간 표에 점선으로 나와요 · 같은 시간에 두 분이 있으면 위아래로 나눠 보여서 한 분이 가려지지 않아요','2026-12-28'],
 ['👤 회원 화면 짧게','맨 위 카드에서 만기와 결제가 한 줄로, 좋아진 점은 넓게 · 기본 정보의 [관리]는 접혀 있고 누르면 펼쳐져요','2026-12-28'],
 ['📒 지난 무게: 운동 이름을 누르면 전체 기록','두 분 수업은 이름을 붙여 따로 보여 주고 오른 분에게만 ▲ · 푸시업 숫자는 칸으로 · 어시스트는 도움 무게가 줄면 좋아진 것으로 표시 · 두 분 순서가 뒤바뀐 날은 [⇄ 바꾸기]로 바로잡을 수 있어요','2026-12-28'],
 ['🏁 수업 마치기 단추','본운동을 다 적으면 바로 아래에 나와요 · 마무리 창에서 [✨ 추천대로 적고 보내기]를 누르면 좋았던 점·다음 수업이 적히고 보낼 화면이 바로 떠요 (마지막에 쓴 이미지·글 중 하나로)','2026-12-28'],
 ['👥 두 분 수업 기록 줄에도 이름','운동 줄마다 「길동 18 · 철수 36kg」으로 보여요 · 점수 설명은 접어서 화면이 짧아졌어요','2026-12-28'],
 ['⚡ 브리핑이 짧아졌어요','꼭 볼 것만 남기고 나머지는 「더 보기」로 접었어요 · 시작 단추는 항상 아래에 떠 있어요 · 지난 본운동은 한 줄씩, 두 분 수업은 이름이 붙어요','2026-12-28'],
 ['🧩 시작 창도 두 분 이름','하던 운동에서 고르기에 「길동 5 · 철수 15kg」처럼 나와요 · 루틴은 접어 뒀어요','2026-12-28'],
 ['📤 보내는 글·이미지 읽기 쉽게','2인 수업은 「길동님 107 · 철수님 65kg」처럼 이름이 붙어요 · 묶은 운동은 운동마다 한 줄 · 좋았던 점도 한 줄씩 · 운동 설명은 운동 아래에 넓게 펴서 이미지가 짧아졌어요 · 4컷 홈 과제에 세트와 횟수','2026-12-28'],
 ['⇄ 보내기 전 순서 확인','두 분 무게 순서가 지난번과 반대로 적힌 운동이 있으면 보내기 칸에 노랗게 떠요 · 맞으면 그냥 보내고, 틀렸으면 ⇄ 한 번','2026-12-28'],
 ['🙈 홍보용 이름 가리기 보완','2인 수업 4컷에서 이름 가리기를 켜면 무게와 좋았던 점에 나오는 이름도 A님·B님으로 바뀌어요','2026-12-28'],
 ['👥 2인 세트 운동도 칸 나눔','하이로우+미드로우처럼 묶은 운동도 두 분 무게를 따로 눌러요 · 운동마다 무게가 다르면 [운동마다 다르게 적기]로 네 칸 · 전에 메모에 적은 「107/65, 110/57」도 무게로 이어 받아요','2026-12-28'],
 ['👥 두 분 세트도 성장 표시','운동마다, 한 분씩 비교해서 좋았던 점과 회원 화면에 나와요 · 두 분 순서가 지난번과 반대면 ⇄ 단추가 노랗게 알려 줘요','2026-12-28'],
 ['🔗 세트 운동도 하나씩 비교','「5칸/5」처럼 적으면 푸시업은 바 높이, 숄더프레스는 무게로 따로 봐요 · 하이로우+미드로우 같은 세트도 하나만 올라도 좋았던 점·성과·월간 리포트에 나와요','2026-12-28'],
 ['🎯 세트 운동 올릴 때','같은 숫자로 4번째면 둘 중 하나만 올려 보는 단추가 나와요 · 불편감이 있거나 주의 운동이면 안 나와요','2026-12-28'],
 ['📏 백익스텐션도 높이로','「1칸」으로 적고, 0칸으로 내려가면 더 어렵게 한 것으로 봐요 · 4 이하 숫자만 적은 것도 칸으로 보여요','2026-12-28'],
 ['📏 푸시업은 바 높이로 기록','스미스머신 바 높이를 「바 높이 7칸」으로 보여 주고 [−1칸][＋1칸]으로 바꿔요 · 숫자가 작아지면 더 낮게 성공한 것으로 좋았던 점에 나와요 · 운동량(무게)에는 안 들어가요','2026-12-28'],
 ['🗑 잘못 넣은 운동 바로 빼기','운동 카드 오른쪽 아래 [🗑]를 누르면 오늘 기록에서 빠져요 · 여러 개는 본운동 맨 아래 [🗑 빼기] · 아래에 뜨는 [↩ 되돌리기]로 하나씩 되살려요','2026-12-28'],
 ['🔢 이상한 무게 숫자','엑셀이 날짜로 바꿔 46181kg처럼 보이던 무게를 원래 숫자(6/8)로 보여 주고, 오늘 기록에도 원래 숫자로 이어 받아요 · 푸시업에 숫자만 적은 것은 kg가 아니라 칸으로 보여요','2026-12-28'],
 ['🧩 운동이 두 번 들어간 수업 정리','같은 날 기록을 합칠 때 똑같은 운동이 한 번 더 붙던 것을 고쳤어요 · 이미 겹친 수업은 수업 탭 → 먼저 할 일 → 🕐 시간 날 때 → 「운동이 두 번 들어간 수업」에서 확인하고 정리해요','2026-12-28'],
 ['✨ 마무리 한 번에 적기','마무리 창의 [✨ 추천대로 다 적기]를 누르면 좋았던 점·다음 수업·과제가 한 번에 들어가요 · 추천 글이 잘리지 않고 다 보여요','2026-12-28'],
 ['✏ 수업 시작 창 줄이기','그 전 수업은 한 줄로 접었어요 · 5회 넘은 분께는 「신규 첫 수업」 루틴을 권하지 않아요 · 비어 있는 웜업·쿨다운은 한 줄만 보여요','2026-12-28'],
 ['💬 보내는 글·이미지 고침 10가지','맨몸 운동의 「0kg」 안 나옴 · 릴리즈·스트레칭만 한 날도 한 것이 적혀 나가요(전에는 「기록 없음」) · 무게를 나눠 적은 날은 무게별로 다 나가요 · 4컷은 사진이 없어도 깔끔하게, 운동이 많으면 「외 N가지」 · 월간 이미지에서 줄어든 달과 0회인 달은 빼요 · 수업 뒤 통증 점수가 오른 날은 4컷에 안 넣어요','2026-12-28'],
 ['🔗 네이버 후기 링크 넣는 칸이 생겼어요','더보기 → 설정 → 🎯 목표·문구 → 맨 아래 「후기 링크」 · 네이버에서 공유한 글을 통째로 붙여 넣어도 주소만 골라 담아요 · 후기 요청 글 끝에 자동으로 붙어요','2026-12-28'],
 ['📷 카톡용 이미지에서 나빠진 숫자 빼기','재평가·운동별 화면을 이미지로 만들 때 ▼ 떨어진 무게와 「악화」는 들어가지 않아요 · 앱 화면에서는 그대로 보여요','2026-12-28'],
 ['🔒 넓은 화면 이미지에서 회원 명단 빼기','맥·태블릿에서 카톡용 이미지를 만들면 왼쪽 회원 명단까지 같이 찍히던 것을 막았어요','2026-12-28'],
 ['🩺 건강 문진 표시 고침','안 적은 회원도 「이상 없음」으로 나오던 것을 「아직 안 적음」으로 고쳤어요 · 상담카드에서 다 여쭤봤으면 [✔ 네 가지 다 여쭤봤고 해당 없음] 한 번으로 적어요','2026-12-28'],
 ['💬 회원에게 보내는 글의 무게 글자 고침','「바/밴드」「5칸」「체어」처럼 적은 무게 뒤에 kg가 붙어 나가던 것을 고쳤어요 · 후기 요청 글에 설정 안내문이 같이 복사되던 것도 고쳤어요','2026-12-28'],
 ['🧹 화면 덜어내기 8가지','메시지 창은 상황별 문구를 한 줄씩 접어 뒀어요(누르면 펼침, 복사는 바로) · 회원의 수업 기록은 월별로 묶고 이름·볼륨을 뺐어요 · 회원 목록의 「목표 미입력」, 회원 카드의 「연락처 없음·진행중」, 0으로 뜨던 운동량, 그대로인 힘 추정 숫자는 안 보여요','2026-12-28'],
 ['📋 내 수업 방식으로 만든 루틴 8개','실제로 하신 수업 기록을 보고 순서·세트·횟수까지 맞췄어요 · 예전 루틴은 지우지 않고 📦 보관함에 접어 뒀어요 · 꺼내고 싶으면 그 루틴을 열고 [📤 보관함에서 꺼내기]','2026-12-28'],
 ['⬆ 올려 볼 운동이 고를 때 보여요','같은 무게로 여러 번 한 운동에 ⬆가 붙어요 · 미리 담기 창에서는 어떻게 올릴지도 한 줄로 나와요 · 루틴 화면의 겹치는 주의 문구를 한 줄로 합쳤어요','2026-12-28'],
 ['✋ 수기 릴리즈, 버튼 두 번이면 채워져요','운동 탭에서 [✋ 수기 릴리즈]를 누르면 넣기 창이 바로 열려요 · 자주 푸는 곳이 미리 골라져 있고, 목·어깨 / 가슴·팔 / 등·허리 / 엉덩이·다리로 나눠 놨어요','2026-12-28'],
 ['🛠 루틴 화면 네 칸이 세로로 찌그러지던 것 고침','웜업 · 본운동 · 쿨다운 · 홈과제가 다시 한 줄로 나와요','2026-12-28'],
 ['🧩 내일 수업, 이어서 담기 · 빨간 숫자 줄이기','한 분을 담으면 내일 다음 분으로 바로 넘어가요 · 조심할 곳과 지난번에 적은 할 일도 같이 보여요 · 홈에서 두 번씩 뜨던 빨간 숫자를 없앴어요','2026-12-27'],
 ['🧩 다음 수업 운동 미리 담기','내일 수업 줄의 🧩 또는 일정에서 예약을 누르고 [🧩 할 운동 미리 담기] · 담아 두면 수업 시작할 때 이미 골라져 있어요 · 직접 적은 운동(스퀏/런 등)도 맞는 부위 칸으로 들어가요','2026-12-27'],
 ['🧩 하던 운동에서 골라 수업 시작','[✏ 수업]을 누르면 그 회원이 하던 운동이 부위별로 나와요 · 오래 쉰 부위가 위로 · 지난 무게와 며칠 전인지 보고 여러 개 눌러 바로 시작해요','2026-12-27'],
 ['✅ 마무리 창이 한 화면에 들어와요','좋았던 점 · 다음 수업 · 이번 과제가 한 줄씩 나오고, 앱이 고른 추천을 한 번 누르면 바로 적혀요 · 다른 걸 고르려면 ▾를 누르세요','2026-12-27'],
 ['📒 지난 무게를 한 표로','회원을 누르면 운동마다 최근 3번의 무게와 횟수가 나란히 나와요 · 오른 운동은 ▲ · 숫자를 누르면 그날 수업이 열려요','2026-12-27'],
 ['👤 회원 화면 그림칸을 한 줄로','자주 쓰는 칸만 남기고 달력·메모·가동범위·배지 등은 [🗂 더 보기]에 있어요 · 입력칸은 [👤 기본 정보]를 누를 때만 펴져요','2026-12-27'],
 ['📝 수업 기록, 운동이 바로 보여요','위에 떠 있던 질문·재평가·더 적기를 작은 버튼 한 줄로 모았어요 · 누르면 그 자리에서 펴져요 · 겹치던 버튼과 설명도 치웠어요 · [🧾 전달용]은 맨 아래 「⋯ 이 수업으로 더 하기」에 있어요','2026-12-27'],
 ['↩ 잘못 눌렀을 때 되돌리기','[모두 지난번과 같음]·[모두 ✔]를 누르면 아래에 [↩ 되돌리기]가 잠깐 떠요 · 하나만 잘못 눌렀으면 그 운동을 눌러 [↩ 체크 취소]','2026-12-27'],
 ['📌 회원 탭도 조용해졌어요','빨간 숫자는 위쪽 4칸(챙길 것 · 예약 없음 · 만기·미수 · 재평가)에만 떠요 · 나머지 칸은 [🗂 더 보기]에 있어요 · 축하·안부·보내기처럼 안 해도 되는 일은 「💬 원할 때」로 접었어요','2026-12-27'],
 ['👉 먼저 할 일은 많아야 3개만','급한 것 3개만 위에 보이고 나머지는 「🕐 시간 날 때」로 접혀요 · 같은 일을 두 번 말하던 줄은 하나로 합쳤어요 · 없어진 기능은 없어요','2026-12-27'],
 ['🧾 오늘 마무리, 한 화면에서 끝내기','오늘 오신 분마다 ✏ 기록 · 😊 점수 · 📅 다음 예약이 됐는지 보이고, 안 된 것만 눌러서 바로 채워요 · 이미지도 여기서 보내요 · 마지막 수업이 끝나면 홈 「먼저 할 일」에 떠요','2026-12-27'],
 ['👥 두 분 수업은 불편감 점수도 따로','이름 옆 숫자를 눌러 한 분씩 적어요 · 불편한 부위도 따로 · 한 분만 불편하면 다른 분은 무게 올리기 추천이 나와요 · 보내는 이미지와 글은 그대로 한 장이에요','2026-12-27'],
 ['👥 두 분 수업도 무게 올릴 때를 따로 알려 줘요','한 분만 같은 무게에 오래 머물러도 찾아서 「○○님 17.5kg」처럼 알려 줘요 · 적은 순서가 바뀌어도 무게를 보고 두 분을 구분해요 · 회원 탭 [🎯 올릴 때], ⚡브리핑, 수업 기록, 마무리 창','2026-12-27'],
 ['📌 다음 수업에 할 것, 눌러서 적기','마무리 창이 오늘 기록을 보고 올릴 무게·못 한 운동·오래 안 한 부위를 골라 줘요 · 다음 수업 때 맨 위에 체크 목록으로 나오고, 못 한 것은 다음으로 넘겨요','2026-12-27'],
 ['🛟 없어진 기록 되살리기','안 지웠는데 수업·회원·부위·운동이 없어지면 앱이 알아채서 30일 동안 따로 보관해요 · 설정 → [백업·복원] → [🛟 없어진 기록 찾기]','2026-12-27'],
 ['🛟 앱을 두 개 열어 둬도 기록이 안 사라져요','같은 기기에 합친 앱과 예전 앱(또는 탭 두 개)이 같이 열려 있으면, 나중에 저장한 쪽이 먼저 적은 것을 덮어쓸 수 있었어요 · 이제 저장하기 전에 서로 적은 것을 합쳐요','2026-12-27'],
 ['✋ 수기 릴리즈는 늘 있는 부위로','부위 목록에서 빠지지 않아요 · 직접 만든 부위도 그 안에 운동이 남아 있으면 저절로 다시 나와요','2026-12-27'],
 ['⚡ 3분 재평가','불편감 점수와 그 회원에게 맞는 3~4가지만 눌러서 끝 · 처음 기록이 없어도 오늘이 기준이 되고 다음번엔 같은 것만 물어봐요 · 심함→중등도→경도로 줄면 이제 개선으로 세요','2026-12-27'],
 ['🧹 운동 탭 할 일이 줄었어요','새 운동 대기열과 이름 잇기에 겹쳐 나오던 이름을 한 곳으로 · 묶음 운동(A+B)은 저절로 이어지니 숫자에서 뺐어요 · 자주 하는 묶음만 눌러서 넣기','2026-12-27'],
 ['🔎 새로 넣은 운동도 잘 찾아요','띄어쓰기·줄임말이 달라도 검색돼요(발가락 릴 → 발가락 수기 릴리즈) · 이름 잇기에서는 내가 만든 부위 운동이 먼저 나오고, 없으면 그 자리에서 새 운동으로 넣기','2026-12-27'],
 ['📌 이름 잇기 — 보던 자리 그대로','없애거나 이어도 목록이 접히거나 맨 위로 돌아가지 않아요','2026-12-27'],
 ['✕ 이름 잇기 목록 없애기','이름마다 [없애기] · 비슷한 이름을 못 찾은 것은 [모두 없애기]로 한 번에 · 수업 기록은 그대로 남아요','2026-12-27'],
 ['✋ 수기 릴리즈는 톡톡 눌러 기록','웜업 위에 [✋ 풀어 준 곳] 칸이 생겨요 · 누르면 기록, 다시 누르면 빼기 · [지난번처럼] 한 번에 · 카톡 글·이미지·4컷에는 「직접 풀어 드린 곳」으로 묶여 나가요','2026-12-27'],
 ['✋ 운동 부위를 직접 추가해요','운동 탭 부위 그림 맨 끝 [＋ 부위 추가] · 수업 중 운동 고르기에서도 [＋ 부위] · 수기 릴리즈는 근육 이름을 골라 한 번에 넣기','2026-12-27'],
 ['🔗 줄여 쓴 운동 이름을 이어 줘요','운동 탭 → [이름 잇기] · 볼릴·폼 대흉 릴처럼 줄여 쓴 이름을 원래 운동과 이어요 · 되돌리기도 돼요 · A+B 묶음 운동은 저절로 주의점이 보여요','2026-12-27'],
 ['⚠ 이미 하고 계신 주의 운동은 더 안 물어봐요','알고 시키시는 운동이니 주의점만 작은 한 줄로 보여요 · 처음 하는 주의 운동이거나 조심할 곳이 새로 생겼을 때만 한 번 알려 줘요','2026-12-27'],
 ['⚠ 주의 운동 표시가 조용하고 똑똑해졌어요','빨간 딱지 대신 무엇을 조심할지 한 줄로 보여요 · [조심해서 할게요]나 [이분은 괜찮아요]를 한 번만 누르면 다시 안 물어봐요 · 괜찮다고 한 운동도 다른 부위가 새로 생기면 다시 알려 줘요','2026-12-27'],
 ['📣 회원 사례를 홍보 글감으로','회원 탭 → ✍️ 글감 맨 위 · 여쭤보는 문구 → 동의 적기 → 이름 가린 글감 복사 → 얼굴 가린 전후 사진 · 동의하신 분만 나오고, 마음이 바뀌시면 내려야 할 글을 알려 줘요','2026-12-27'],
 ['🎯 목표에 맞춰 좋아진 점이 먼저 보여요','회원 화면 위쪽에 목표와 관련된 변화부터 나와요 · 아직 비교할 기록이 없으면 무엇을 적으면 되는지 알려 줘요 · 다이어트는 4주마다 체중, 체형교정은 첫 전신 사진을 수업 때 여쭤봐요','2026-12-27'],
 ['🙋 수업 때 하나씩만 여쭤봐요','조심할 곳이나 목표가 비어 있는 회원은 수업 기록 위쪽에 질문이 하나 나와요 · 한 번 누르면 끝 · [다음에]는 2주 뒤에 다시 · 조심할 곳을 적으면 주의 운동 표시와 추천이 정확해져요','2026-12-27'],
 ['📋 맥·PC에서 카톡으로 보내기 쉬워졌어요','보낼 이미지 창에서 [이미지 복사]를 누르고 카톡 대화창에 붙여넣으면 끝 · 무게·횟수를 안 적은 운동이 있으면 보내기 전에 알려 줘요','2026-12-27'],
 ['👥 두 분 수업도 좋아진 점을 찾아 줘요','57/117처럼 적은 무게도 한 분씩 비교해요 · 순서가 바뀌어 적힌 날은 [⇄]로 바로잡아요 · 4컷에도 두 분 무게가 나와요','2026-12-27'],
 ['📤 기록 화면에서 바로 보내기','수업 기록 맨 아래 [저장하고 닫기] 위에 📷 이미지 · 💬 글 · 📸 4컷 버튼이 있어요 · 닫은 뒤에는 오늘 수업 줄의 [⋯]에서 보내요','2026-12-27'],
 ['✔ 마무리 창이 짧아졌어요','다 적고 다음 칸을 누르면 앞 칸이 한 줄로 접혀요 · 잘못 눌렀으면 그 줄을 눌러 다시 고쳐요','2026-12-27'],
 ['📤 마무리 창에서 바로 보내기','수업을 다시 열지 않아도 [📷 이미지로]·[💬 글로] 보낼 수 있어요 · 글로 복사해 보낸 것도 이제 「보냄」으로 남아 안 보냈다는 알림이 안 떠요','2026-12-27'],
 ['🏠 마무리 창에서 홈 과제까지 한 번에','오늘 웜업·쿨다운에서 한 동작이 버튼으로 나와요 · 누르면 과제로 들어가고 [지난 과제 그대로]도 있어요 · 주의 부위에 걸리는 동작은 빼고 보여 줘요','2026-12-27'],
 ['😊 오늘 좋았던 점을 기록에서 찾아 줘요','「레그컬 18 → 23kg」처럼 오늘 좋아진 것이 버튼으로 나와요 · 누르면 수업 후 메시지와 이미지에 들어가요 · 떨어진 숫자는 안 나와요','2026-12-27'],
 ['🗑 잘못 연 빈 수업이 안 남아요','아무것도 안 적고 나가면 지울지 물어봐요 · 예전에 남은 빈 수업은 홈 「먼저 할 일」에서 지워요 · 빈 수업이 회차로 세지 않게 돼요','2026-12-27'],
 ['🔎 잘못 적힌 것 같은 숫자를 찾아 줘요','무게가 갑자기 2배로 뛰거나 57세트처럼 이상한 숫자를 홈 「먼저 할 일」에서 알려 줘요 · 한 번 눌러 고치거나 [맞아요] · 확인 전에는 성과와 추천에서 빼요','2026-12-27'],
 ['🎯 추천대로 했으면 한 번만 누르면 적혀요','수업 기록에서 [마지막 세트 18회 했어요] 같은 버튼을 누르면 끝 · 두 번 연속 해내면 다음 무게로 올리라고 알려 줘요 · 무게가 그대로여도 횟수가 늘면 「오늘 해 줄 말」에 나와요','2026-12-27'],
 ['🎯 무게가 멈춘 운동, 다음 단계를 알려 줘요','같은 무게로 4번 이상 한 운동을 모아서 센터 기구의 다음 무게와 횟수를 추천해요 · 회원 탭 [🎯 올릴 때], ⚡브리핑, 수업 기록 화면에 나와요 · 어시스트 풀업은 숫자가 작아져야 좋아진 것으로 세요','2026-12-27'],
 ['💬 회원을 열면 좋아진 것이 바로 보여요','이름 아래에 불편감과 무게가 처음보다 얼마나 좋아졌는지 나와요 · 누르면 성과 리포트로 가요 · 수업 전 ⚡브리핑에도 「오늘 해 줄 말」로 나와요','2026-12-27'],
 ['😊 불편감은 하루에 한 번만 적어요','처음 적은 점수가 시작점이 되고, 그 뒤엔 오늘 점수 하나만 누르면 돼요 · 리포트는 「처음 → 최근」으로 비교 · 지난번보다 2점 이상 오르면 알려 줘요 · 수업 후 점수는 [더 적기]에서 원할 때만','2026-12-27'],
 ['🔥 웜업이 많아도 본운동이 바로 보여요','웜업·쿨다운이 5개 이상이면 3개만 보이고 나머지는 [더 보기]로 펴요 · 마무리 창의 닫기 버튼은 화면 아래에 늘 보여요','2026-12-27'],
 ['🔀 두 기기에서 따로 적어도 자동으로 합쳐요','휴대폰과 태블릿에서 서로 다른 것을 적으면 둘 다 남아요 · 같은 칸을 다르게 적었을 때만 어느 쪽을 쓸지 물어봐요','2026-12-27'],
 ['📟 태블릿 가로 화면에서 한눈에 기록','가로로 두면 왼쪽에 점수·웜업·쿨다운·지난 수업, 오른쪽에 본운동이 나란히 나와요 · ⏱ 휴식 타이머는 맨 위로 옮겨서 다른 버튼을 가리지 않아요','2026-12-27'],
 ['✏ 고치기를 열면 지난 무게가 채워져 있어요','바뀐 숫자만 고치고 [다 적었어요]를 누르세요 · 두 분 수업·세트 운동에서 한 칸만 적어도 나머지 무게가 안 빠져요 · 펼친 운동은 이름을 누르면 접혀요','2026-12-26'],
 ['☑ 운동 고르기는 처음부터 여러 개','운동을 한 개든 여러 개든 누르고 맨 아래 [넣기]를 누르면 돼요 · 예전처럼 누르자마자 넣으려면 오른쪽 위 [한 개씩 바로 넣기]','2026-12-26'],
 ['⚖ 세트 운동 무게를 운동별로 적기','하이로우+미드로우 같은 세트는 운동마다 무게 칸과 [−] [＋]가 따로 나와요 · 숫자를 눌러 바로 적어도 돼요 · 두 분이 같이 하는 수업은 사람별로 나와요','2026-12-26'],
 ['✕ 촬영 화면에서 사진 빼기','겹쳐 보는 사진을 고르고 [✕ 빼기]를 누르면 여기서만 빼거나 지워요 · 잘못 찍었으면 [✕ 방금 사진 빼기]를 누르고 다시 찍으세요','2026-12-26'],
 ['🏋 운동 고르기가 편해졌어요','이 회원 최근 운동이 20개까지 나와요 · 말풍선을 여러 개 누르고 한 번에 넣어요 · 가슴·등·어깨 / 하체·복부 / 상체+하체 세트가 생겼어요 · 기타(직접입력)은 빼고 [➕ 목록에 없는 새 운동 넣기]로 합쳤어요 · 새로 넣은 운동이 누르지 않아도 ✅로 뜨던 것을 고쳤어요','2026-12-26'],
 ['✏ 수업 기록이 훨씬 짧아졌어요','맨 위에서 불편한 정도를 한 번 누르고, 운동은 [✔ 지난번과 같음]이나 [＋2.5]만 누르면 끝나요 · 수업 후 점수는 [닫기]를 누를 때 물어봐요 · 날짜·컨디션·강도·체중은 [⚙ 더 적기]에 있어요 · 불편하면 [더 적기] 맨 아래 [예전 화면으로]','2026-12-26'],
 ['🔒 떨어진 숫자는 나만 보기','회원에게 보내는 이미지·문구·성과 리포트에서 나빠진 숫자를 모두 뺐어요 · 대신 회원 탭 [🔒 나만 보기]에 왜 그런지와 수업 때 할 일을 모아 줘요 · 회원 화면과 이미지 창에서는 접혀 있어서 같이 봐도 안 보여요','2026-12-26'],
 ['📅 이달의 리포트, 한 명씩 넘기며 보내기','회원 탭 [📅 리포트]에 아직 안 보낸 분만 모여요 · 이미지를 보고 보내면 저절로 다음 분으로 · 25일부터 다음 달 5일까지는 수업 홈에도 떠요 · 이미지도 새 모양이 됐고 수업 사진·월별 출석 그래프·추천 한마디를 넣을 수 있어요','2026-12-26'],
 ['📄 재평가 결과 한 장','재평가 [시작] 화면의 [📄 결과 한 장 만들기]를 누르면 처음과 지금 사진, 달라진 숫자, 다음 8주 계획이 한 장에 담겨요 · 넣을 내용을 고르고 한마디를 적은 뒤 보여 드리거나 저장해요','2026-12-26'],
 ['🖼 처음 사진을 사진첩에서 고르기','재평가 [시작] 화면에서 예전에 찍어 둔 사진을 처음 사진이나 지금 사진으로 골라 넣어요 · 찍은 날짜를 읽어 순서대로 놓아요 · 촬영 화면의 [🖼 사진첩]으로도 기준 사진을 바로 골라요','2026-12-26'],
 ['📷 처음 사진을 겹쳐 보며 찍기','재평가 [시작] 화면의 [📷 처음과 같은 자세로 찍기]를 누르면 처음 사진이 흐리게 겹쳐 보여요 · 한 장 찍으면 다음 사진으로 넘어가요 · 첫 사진은 가운데선에 맞춰 찍어요 · 운동 사진도 지난번 같은 운동 사진을 겹칠 수 있어요','2026-12-26'],
 ['불편감 점수를 수업 마치는 창에서 바로 눌러요','수업을 닫을 때 점수가 비어 있으면 그 창에서 전·후 점수와 부위를 바로 골라요 · 불편한 곳이 없으면 [😊 불편한 곳 없음] 한 번 · 지난 과제와 좋았던 점도 같은 창에서 · 점수마다 기준 설명도 붙였어요','2026-12-26'],
 ['그만두신 분이 소개해 준 것도 적을 수 있어요','회원 탭 → 🗂 자료·정리 → 🎁 소개에서 「✏ 그만두신 분·회원 아닌 분 이름 적기」를 고르면 이름을 직접 적어요 · 잘못 골랐으면 아래 「적은 내용 고치기」에서 되돌려요','2026-12-26'],
 ['회원 탭 그림칸을 둘로 나눴어요','위에는 「챙길 분」 칸만 보이고, 라카·홀딩·소개·글감·숫자는 [🗂 자료·정리]를 누르면 펴져요 · 한 번 펴 두면 그대로 있어요 · 재평가와 첫 4주 알림은 「챙길 것」과 겹치지 않게 한 곳에서만 보여요','2026-12-26'],
 ['「재등록 안 함」 이유, 메모만 적어도 저장돼요','이유 단추를 안 눌러도 메모를 보고 알맞은 이유를 넣어요 · 「군 입대·학업」 이유도 새로 생겼어요','2026-12-26'],
 ['📐 재평가할 때를 알려 줘요','남은 횟수가 5회 이하인 회원을 회원 탭 [📐 재평가]와 수업 홈 「먼저 할 일」에 띄워요 · 오늘 수업이 있는 분이 맨 위 · [시작]을 누르면 5분 순서, 처음과 지금 비교, 다음 8주 이야기까지 한 화면에','2026-12-26'],
 ['🌱 신규 첫 4주 챙기기','회원 탭 [🌱 첫 4주]에서 예약이 없거나 수업이 뜸한 신규 회원을 바로 보고 예약까지 잡아요','2026-12-26'],
 ['🎁 소개 회원 기록','회원 탭 [🎁 소개]에서 누가 누구를 소개했는지 고르면 소개를 많이 해 주신 분이 보여요 · 말로 부탁드리기 좋은 분도 골라 줘요','2026-12-26'],
 ['✍️ 글감 뽑기','회원 탭 [✍️ 글감]에서 최근 30일 수업에 많이 나온 주제로 블로그·인스타 제목과 글 순서를 뽑아요 · 회원 이름과 사진은 안 들어가요','2026-12-26'],
 ['☁️ 기기 연동 버튼 크게','휴대폰에서 글자가 두 줄로 끊기던 [📱 새 기기 연결 코드 복사] 버튼을 한 줄로 크게 바꿨어요','2026-12-26'],
 ['☁️ 연결됐는지 한눈에','설정 → 기기 연동 맨 위에 이 기기의 수업·매출 연결 상태가 나와요 · 둘 다 초록이면 할 일이 없어요','2026-12-26'],
 ['📱 새 기기 연결이 한 번으로','설정 → 기기 연동 → [📱 새 기기 연결 코드 복사] → 새 기기에 붙여넣으면 수업과 매출이 같이 연결돼요 · 이 코드는 비밀번호와 같으니 본인 기기끼리만 옮기고 바로 지워 주세요','2026-12-26'],
 ['💾 매출의 백업 버튼도 두 앱 함께','매출의 「챙길 것」에서 백업을 누르면 설정의 백업·복원이 바로 열려요 · 거기서 [💾 두 앱 함께 백업]','2026-12-26'],
 ['👉 먼저 할 일에 만기·미수도','수업 홈의 「먼저 할 일」에 만기·미수 회원 수가 같이 나와요 · 누르면 명단이 열리고 거기서 바로 [💰 결제]','2026-12-26'],
 ['🖥 컴퓨터에서 넓게 보기','맥처럼 넓은 화면에서는 오늘 수업과 다음 수업, 하루 목록과 주간 표가 나란히 보여요 · 회원과 설정 칸도 한 줄에 더 많이 · 휴대폰과 태블릿은 그대로예요','2026-12-26'],
 ['💰 회원 탭에 만기·미수 칸','회원 탭 → [만기·미수]에서 만기 14일 이내·지난 회원, 미수, 남은 횟수 3회 이하를 급한 순서로 한 번에 봐요 · 바로 [💰 결제]로 이어져요 · 위쪽 숫자 「만기 임박」은 실제로 남은 횟수 기준이라 「4회 이하」로 이름을 고쳤어요','2026-12-26'],
 ['📖 설정에 업데이트 내역·사용법','설정 → [업데이트 내역]에서 바뀐 내용을 날짜별로 언제든 다시 볼 수 있어요 · [사용법]에는 자주 하는 일을 순서대로 적어 뒀어요','2026-12-26'],
 ['👤 매출에서 회원 등록으로 바로','매출 → 결제 장부의 [＋ 새 회원은 회원 탭에서]를 누르면 등록 화면이 바로 열려요','2026-12-26'],
 ['💰 방금 등록한 회원도 바로 결제','결제를 저장하고 돌아오면 남은 횟수와 만기일이 바로 바뀌어요 · 새 회원을 등록하고 곧바로 [💰 결제]를 눌러도 회원 정보를 먼저 올린 다음 매출로 넘어가요','2026-12-26'],
 ['👤 회원 화면에 만기일·미수금','회원 맨 위 카드에 매출 쪽의 만기일과 미수금이 같이 보여요 · 고치는 건 옆의 [💰 결제]에서','2026-12-26'],
 ['💾 백업 한 번으로 수업·매출 함께','설정 → 백업·복원 → [두 앱 함께 백업] 한 번이면 수업 기록·사진과 매출 기록이 파일 하나에 담겨요 · 되살리기도 한 번에 · 되살린 직후에는 [방금 복원 되돌리기]로 원래대로','2026-12-26'],
 ['⏱ 수업 중 버튼 가림 줄이기','휴식 버튼은 운동을 기록하는 구간에서만 작은 동그라미로 · 통증 점수를 가리지 않아요 · 다음 수업 칸에 「📌 다음 수업에 할 것」 메모도 보여요 · 센터 앱과 이어진 회원의 횟수는 보기만(매출에서 고쳐요)','2026-12-26'],
 ['⚙ 설정을 한 화면으로','한 앱 주소에서 더보기 → 설정 하나로 · 함께 쓰는 설정(연동·백업·잠금) / 수업 / 매출로 나눠 보여요 · 매출 칸을 누르면 그 설정으로 바로 가요','2026-12-25'],
 ['⏭ 수업 탭에 다음 수업 준비 칸','곧 올 회원의 주의할 점·지난 운동과 무게·남은 횟수를 한 칸에 · [수업 시작]으로 바로 기록 · 제목 줄을 누르면 접혀요','2026-12-25'],
 ['📋 일정 탭 하루 목록 접기','「○월 ○일 수업」 줄을 누르면 접히고 다시 누르면 펴져요 · 접어 두면 다음에 열어도 접혀 있고, 오늘은 다음 수업만 한 줄로 보여요','2026-12-25'],
 ['🔗 센터 앱 연결을 버튼 하나로','한 앱 주소에서 쓰면 코드 복사 없이 설정 → 센터 앱 → 바로 연결하기 · 이름이 같은 회원은 회원 카드의 [센터 앱과 잇기]로 바로 이어져요','2026-12-25'],
 ['🔑 회원 탭에 라카·홀딩·복귀 연락·정보 확인·횟수 축하','센터 앱에 있던 회원 관리 기능을 옮겨 왔어요 · 라카는 1~50번 그림에서 눌러 배정·비우기 · 정보 확인은 연락처·라카·남은 횟수를 여쭤보고 확인 날짜를 남겨요','2026-12-25'],
 ['💰 회원 화면에서 바로 결제로','한 앱 주소(수업·회원 / 매출·결제)로 열면 회원 카드에 💰 결제 버튼이 보여요 · 누르면 센터 앱의 그 회원 결제 창이 열려요'],
 ['📋 수업·일정 탭도 핵심이 위로','수업 탭: 오늘 수업 → 바로가기 → 할 일 순서 · 기록 안 한 수업과 알림도 그림 버튼으로 · 일정 탭: 열면 오늘 수업 목록이 표 위에 바로 보여요 (요일을 누르면 다른 날)'],
 ['👤 회원 화면 순서 정리','회원 카드(남은 횟수·연락처·상태·메모)와 그림 버튼을 맨 위로 · 기본 정보가 바로 열려요 · 챙길 것·운동 추천도 그림 버튼으로 · 상담카드·성과·재평가·영양·운동별 탭도 같은 방식 (예전 화면은 맨 아래 「전체 펼쳐 보기」)'],
 ['🧪 체험 (횟수 제외) 버튼','수업 기록 맨 위 회차 옆 · 누르면 등록 횟수에서 빠지고 센터 앱도 차감하지 않아요 · 다시 누르면 되돌아가요 · 센터 앱에서 결제를 넣은 새 회원은 짝 맞추기 없이 자동으로 이어져요'],
 ['🗂 수업 탭 「월 마감」 줄 없앰','눌러도 빈 창만 뜨던 줄이에요 · 지출·월 정리는 센터 앱에서 해요'],
 ['📇 회원 정보는 수업노트가 원본','회원 상세 → 👤 기본 정보에 연락처·상태(진행중·휴면·종료)·라카·홀딩 등록 칸 · 센터 앱에 있던 값은 한 번 옮겨 와요(설정 → 센터 앱 → 지금 가져오기) · 2주 넘게 안 온 회원은 😴 복귀 연락 알림'],
 ['🙋 새 회원: 저장하면 요약 화면','[+ 회원 등록]을 누르면 상담카드가 바로 열리고, [✔ 저장하고 요약 화면으로]를 누르면 요약(링 카드·타일)으로 가요'],
 ['🎤 웜업 말로 입력 고침','웜업·쿨다운에서 🎤 말로를 눌러 말한 내용이 메모 칸에 바로 보여요 · 듣는 중에는 버튼이 빨갛게'],
 ['🔍 지난 기록 글씨 크게 + 웜업·쿨다운에도','지난 기록이 “12월 21일 2/5×15×3”처럼 날짜가 풀려서 크게 보여요 · 웜업·쿨다운 카드에도 지난 3번 기록(세트·시간·횟수)'],
 ['📊 지난 3번 기록 + 볼륨을 한 줄로','운동 이름 아래에 지난 수업 → 그 전 → 그 전전 기록(무게×횟수×세트), 오른쪽 끝에 볼륨 · 아래쪽 지난 수업 칸은 없애고 지난 메모는 메모 칸 위에 글로'],
 ['🧰 도구 버튼 한 줄로','촬영·말로·큐·기록·비슷한 운동·원판·영상이 접기 없이 한 줄에 · 좌우 버튼은 뺐어요 · 주의 운동의 대체 후보는 4개까지 · 볼륨은 운동 이름 바로 아래로 · 세트 체크 동그라미 줄은 없앴어요(세트 수는 SET 줄에 표시)'],
 ['👥 2인 수업은 KG 두 칸','2인 회원은 KG 칸이 사람별로 두 개(±버튼은 마지막에 누른 칸에 적용) · 웜업·쿨다운도 지난 값 자동 채우기 · REPS 칩 3·5·8·10·12·15'],
 ['↩ 지난 값 자동 채우기 + 지난 기록 크게','오늘 수업의 본운동은 지난 수업의 무게·횟수·세트가 자동으로 채워져요(바꾸고 싶으면 그대로 고치면 돼요) · 지난 기록과 📝 지난 메모가 큰 칸으로 · 볼륨 글씨도 크게'],
 ['🔧 마무리 체크 이동 고침','빠진 항목(KG·REPS)을 누르면 홈 과제가 아니라 그 운동 카드로 바로 가요'],
 ['🔎 빠진 칸을 정확히 알려 줘요','저장 전 확인에서 KG가 비었는지 REPS가 비었는지 따로 표시 · KG 칸의 회색 글씨는 “지난 23”처럼 지난 값임을 표시(입력된 값 아님)'],
 ['＋운동 → 새 운동으로 바로 이동','운동을 넣으면 화면이 방금 넣은 운동으로 가요(주황 테두리) · SET 칩은 1·2·3 + −1·+1로 짧게 (넘긴 값은 칩으로 표시)'],
 ['🔢 웜업·쿨다운 세트도 −1·+1','웜업·쿨다운·과제의 SET 줄도 1~5 옆에 −1·+1 · 5세트를 넘겨도 지금 값이 보여요'],
 ['🔢 세트는 1~5 + −1·+1','SET 칩을 1~5로 줄이고 옆에 −1·+1 (최대 20세트) · 5세트·15회를 넘겨도 지금 값이 칩으로 보여요'],
 ['🗣 코칭 큐는 촬영·말로 옆 버튼','접혀 있던 코칭 큐 줄을 없애고 📷 촬영 · 🎤 말로 옆 [🗣 큐] 버튼으로 옮겼어요 · 누르면 아래에 펼쳐져요'],
 ['🎤 웜업도 촬영·말로 나란히','웜업·쿨다운 카드를 펼치면 📷 촬영 옆에 🎤 말로가 붙어 있어요'],
 ['📅 캘린더 이름 인식 보완','캘린더 제목에 성을 빼고 적어도 수업으로 잡혀요 · 예: 제목 “길동,영희” = 회원 “홍길동,김영희” · 1인은 제목이 이름과 똑같을 때만'],
 ['🔧 정기 점검: 누르기 쉽게','통증 점수 0~10 버튼을 두 줄로 크게 · 일정 ‹ › 버튼 넓게 · 회원 상세 탭 6개(요약·상담카드·성과·재평가·영양·운동별)가 한 줄에 다 보이게 · 잘린 부위 이름 수정'],
 ['📋 루틴 구간도 타일로','루틴을 고르면 웜업·본운동·쿨다운·홈과제가 타일로 나와요 · 누른 구간만 아래에 보여서 길게 내리지 않아도 돼요'],
 ['📅 일정: 요일을 누르면 그날 목록','주간 표의 요일 칸(월 21 등)을 누르면 그날 수업만 큰 목록으로 · 이름 옆 ✔ 출석·✏ 수업·⋯ · 다시 누르거나 ✕로 닫기 · 표는 그대로'],
 ['👤 회원 상세·⚙ 설정도 그림 타일','회원 상세: 남은 횟수 링 요약 + 타일(수업 기록·기본 정보·체형·루틴 추천·출석 달력…) — 설정: 항목 타일을 누르면 그 칸만 열려요 · 맨 아래 [전체 펼쳐 보기]로 예전 화면'],
 ['📝 수업 탭 정리','홈 그림칸 + 오늘 수업만 남기고, 먼저 할 일·내일 수업·오늘 마무리·최근 수업은 그림 타일로 · 오늘 수업은 한 줄(이름 옆 ✔ 출석·✏ 수업, 나머지는 ⋯) · 새 기능 안내는 설정으로'],
 ['📋 루틴 탭도 타일로','운동 탭처럼 루틴 아이콘 타일을 눌러 고르기 · 새 루틴·사용 순위·편집·복제는 위 타일 — 회원 탭 타일 순서도 바꿨어요'],
 ['📚 운동·루틴 탭 그림형','운동: 부위 아이콘을 눌러 고르기 · 새 운동·대기열/많이 한 운동/즐겨찾기/운동 추가는 위 타일 · 필터는 접힘 — 루틴: 루틴 카드를 눌러 고르기'],
 ['👥 회원 탭 그림형','위: 아이콘 타일(예약 없음·챙길 것·재등록 근거…)을 누르면 그 칸만 아래에 펼쳐져요 · 회원은 남은 횟수 링 카드로 · ✏로 바로 기록 · 오른쪽 위 ☰로 예전 목록형 전환'],
 ['🧹 수업 기록 화면 정리','REPS 한 줄(8·10·12·15·−1·+1) · 자주 낸 과제·좋았던 점·회원이 한 말·맨 아래 버튼은 접힘 · 사진 안내 축소 — 기능은 그대로'],
 ['🎤 말로 버튼 위치','메모 칸 오른쪽에 있던 🎤를 아래 📷 촬영 바로 옆으로 옮겼어요'],
 ['＋운동 버튼 다시 꺼냄','본운동 카드 위쪽 ⋯ 옆에 [＋운동] · 누르면 그 운동 바로 아래에 새 운동이 들어가요'],
 ['📷 웜업·쿨다운도 사진','웜업·쿨다운 운동 카드에도 📷 촬영 버튼 · RIR 입력은 뺐어요 (예전 기록의 RIR은 그대로 보관)'],
 ['🔁 지난 수업 3개 중 골라 시작','회원 이름 → 오늘 운동 기록 창에서 최근 수업 3개(날짜·루틴·주요 운동)가 보여요 · 골라서 그대로 시작'],
 ['🧹 내부 정리','센터 앱으로 옮긴 기능(상담·매출·가격·지출)의 남은 코드 42개를 정리했어요 · 화면·기능은 그대로'],
 ['📟 태블릿 2단 화면','가로가 넓은 화면(태블릿 가로·PC)에서 회원 상세는 왼쪽에 회원 목록, 수업 기록은 왼쪽에 오늘 수업 목록과 지난 수업 기록이 함께 보여요 · 핸드폰은 그대로'],
 ['🔁 재등록 근거 카드','남은 횟수 3회 이하 회원은 회원 탭 위·회원 요약에 운동 성과(불편감 점수·무게 변화·출석률·과제)가 자동으로 · 📋 상담 요약 복사'],
 ['☁ 영상 드라이브 보관','남길 영상만 [☁ 드라이브]로 올리면 태블릿 등 다른 기기에서 [☁ 받기]로 볼 수 있어요 · 처음 한 번 연동 스크립트 업데이트 필요(PC)'],
 ['✔ 자동 출석','오늘부터 캘린더 수업에 수업 기록이 있으면 자동으로 ✔ 출석 · 노쇼·취소만 누르면 돼요 · 출석률이 쌓여요'],
 ['📦 대기열 정리 도우미','운동 탭 신규 운동 대기열: 슈퍼세트(A+B)는 세트 부위를 추천해 한 번에 넣기 · 오타·비슷한 이름은 ≈ 합치기'],
 ['🔍 카메라 줌','앱 카메라에서 두 손가락으로 벌리거나 아래 1x·2x·3x 버튼으로 줌 · 폰이 지원하면 카메라 자체 줌'],
 ['📏 수업 기록 화면 절반으로','본운동 카드: SET → KG(±) → REPS → RIR 한 흐름 · 위·아래·교체·삭제는 ⋯ · 도구는 ⋯ 더보기 · 홈 과제는 한 줄 요약(누르면 펼침) · 메모 예시 문구 접기'],
 ['🎥 영상 촬영','수업 화면 📷 촬영 → 위에서 [🎥 영상] → ● 녹화 · ■ 저장 (최대 60초) · 사진 칸 아래에서 재생·📤 보내기·저장 · 영상은 이 기기에만 보관'],
 ['➕ 수업 중 새 운동 넣기','운동 고르기에서 [➕ 목록에 없는 새 운동 넣기] · 검색해서 없으면 바로 뜸 · 부위 고르면 운동DB에도 저장'],
 ['📌 입력 중엔 안 접혀요','웜업·새로 추가한 운동은 값을 넣거나 ✔를 눌러도 펼쳐진 채로 · 접기는 이름 누르거나 ▴ 접기로 직접'],
 ['🧹 화면 간소화','수업 탭은 수업에 필요한 것만 · 다음 예약 없는 회원·이번 달 숫자·올 것 같은 회원·6개월 추이는 회원 탭 위에 접어 둠 · 운동+루틴은 📚 한 탭 · 최근 수업 5건만'],
 ['➕ 새 운동 바로 넣기','운동 탭 ‘신규 운동 대기열’에서 이름만 적고 넣기 · 부위를 고르면 운동DB로 바로, 비워 두면 대기열에 남겨 두고 나중에 정리'],
 ['🎨 센터 앱과 같은 디자인','초록 색감 · 둥근 카드 · 탭 제목 크게 · 📊 이번 달 숫자(수업·출석률·이번 주·관리 누락) · 🎯 오늘 할 일만 보기'],
 ['🏠 수업 홈','맨 위에 오늘 요약 · 자주 쓰는 버튼 8개(빨간 숫자 = 할 것) · 👉 오늘 먼저 할 일 · 버튼은 ✎ 버튼 바꾸기로 순서·종류 변경'],
 ['🗂 오래된 사진은 드라이브에만','구글 드라이브에 올라간 사진 중 90일 지난 건 기기에서 비워 가볍게 · 열면 그때 드라이브에서 받아 와요 · 기간은 운영 도구 💾 저장 공간 점검에서'],
 ['⏸ 홀딩은 센터 앱에서','센터 앱에서 등록한 홀딩을 읽어 ⏸ 홀딩 중으로 표시해요 (결석·예약 알림 꺼짐 · 복귀 연락 문구는 그대로) · 등록·종료·만기 연장은 센터 앱'],
 ['💬 내일 수업 리마인드','📋 오늘 수업 아래 ‘내일 수업’에 회원별 [💬 안내] → 문구 복사하면 ✔ 보냄 표시 (취소 제외 · 캘린더 일정 포함)'],
 ['📅 다음 예약 없는 회원 (전체)','오늘 안 온 회원까지: 진행 중 · 남은 1회 이상 · 예약 없음 · 마지막 수업 45일 이내(신규 포함) · 고정 요일 제외 → [💬 문구][📅 예약][안내함(5일 숨김)]'],
 ['➕ 추가한 운동으로 바로 이동','＋아래·＋추가로 운동을 넣으면 화면이 그 운동 칸으로 바로 가고 초록 테두리로 깜빡여요'],
 ['📝 수업 탭 순서 정리','새 기능 → 오늘 수업 → 수업 시작 → 운동 기록 → 오늘 마무리 → 다음 수업 안 잡은 회원 → 최근 수업. 📌 오늘 챙길 것은 👤 회원 탭 맨 위로, 시트 졸업은 ⚙️ 설정에서 봐요'],
 ['⚙ 설정 순서 바꿈','사용 안내 → 운영 도구 → 알림 끄기 → 보기 편의 → 주간 목표 → 취소 규정 순으로 위에, 동기화·백업·센터 연결은 맨 아래로'],
 ['👆 운동 이름을 누르면 접혀요','웜업·본운동·쿨다운 모두 이름을 누르면 한 줄로 접히고, 다시 누르면 펼쳐져요. 본운동은 접어도 ‘3세트 · 20kg × 10회’가 보여요'],
 ['✅ 마무리 체크에서 바로 이동','빠진 항목을 누르면 그 칸(무게·통증·좋았던 점·과제)으로 바로 가요'],
 ['📷 누르면 바로 찍혀요','📷 촬영이 앱 안 카메라로 열려요. 셔터를 누르면 확인 없이 바로 저장되고 계속 찍을 수 있어요. (안 되면 ‘휴대폰 기본 카메라로 찍기’)'],
 ['🔁 운동을 바꿔도 사진 유지','운동 종목을 바꾸면 그 운동에 찍어 둔 사진도 새 운동으로 따라가요'],
 ['📅 다음 수업 바로 잡기','수업 기록을 닫거나 📅 다음 수업을 누르면, 예약이 없을 때 평소 요일·시간으로 추천해요. 누르면 캘린더 예약 + 안내 문구까지 한 번에'],
 ['✏ 기록 안 한 수업 알림','지난 14일 캘린더 수업 중 운동 기록이 없는 걸 수업 탭에 띄워요. [✏ 기록] 또는 [안 함]'],
 ['👤 캘린더 일정 ↔ 회원 기억','이름이 없는 일정(예: ‘오전 PT’)을 눌러 회원을 한 번 고르면 다음부터 자동 연결'],
 ['🪶 앱이 가벼워졌어요','매출·상담·홍보·지출·가격 기능은 센터 앱으로 옮겼어요. 수업노트는 일정·출결·운동 기록·회원 운동 관리에 집중해요.'],
 ['🔗 출결은 센터 앱이 가져가요','수업노트에서 누른 출석·노쇼·취소를 센터 앱이 읽어 가서 횟수를 맞춰요 (센터 앱 설정 → 📓 수업노트 출결 연결 1회)'],
 ['✔ 출석·노쇼·취소는 수업노트에서','수업 탭 맨 위 📋 오늘 수업: [✔ 출석][노쇼][취소][✏ 수업하기][📅 다음 수업] · 📅 일정 탭 수업 칸에도 같은 버튼 · 출석은 센터 앱 횟수에 자동 반영(노쇼는 차감 없음)'],
 ['📅 일정 탭 (구글 캘린더 주간 시간표)','아래 메뉴 📅 일정: 이번 주 시간표 · 구글 캘린더 일정 + 앱 예약 · 빈 칸 누르면 회원 골라 예약(캘린더에도 들어감) · 수업 누르면 바로 운동 기록 · 처음 한 번 PC에서 스크립트 새 버전 배포 필요'],
 ['🧍 체형 사진 따로 · 운동 사진엔 운동 이름','전후(BEFORE·AFTER) 비교는 체형 사진(상담·재평가)만 써요 · 수업 화면 사진 칸 [🧍 체형 사진]으로 바로 촬영 · 4컷·수업정리 이미지의 운동 사진엔 운동 이름이 붙어요'],
 ['📏 웜업·쿨다운 한 줄로','값을 넣은 웜업·쿨다운은 한 줄 요약 + 완료 버튼만 · 이름을 누르면 펼쳐져요'],
 ['✓ 주의 운동 “이 회원은 괜찮아요”','🚫 주의 운동 표시 옆 [✓ 이 회원은 괜찮아요] → 이 회원·이 운동은 다시 안 떠요 (회원 화면에서 되돌리기)'],
 ['🧭 수업 화면 바로가기 줄','수업 화면 위에 [통증·웜업·본운동·쿨다운·메모·과제·사진] 바로가기가 따라다녀요 · 나이·심박수·루틴은 ⚙ 접기 · 메모 칸은 운동 아래로'],
 ['↩ 닫으면 온 곳으로','회원 화면에서 기록을 열었으면 닫을 때 그 회원 화면으로 돌아가요'],
 ['🧩 같은 날 수업이 두 번 잡히지 않게','오늘 기록이 이미 있으면 새로 만들지 않고 그 기록을 열어요 · 이미 나뉜 기록은 [하나로 합치기]'],
 ['✏ 운동 기록 바로 가기','수업 탭 맨 위 회원 이름 누르기 · 회원 목록 [✏ 기록] · 회원 화면 큰 [✏ 오늘 운동 기록] → 오늘 기록이 있으면 바로 열리고, 없으면 지난 수업 그대로/루틴/빈 수업 중 하나만 누르면 시작'],
 ['📷 촬영은 카메라로 바로','운동 카드 [📷 촬영]은 카메라가 바로 열려요 · 사진 칸에 [📷 촬영]·[🖼 앨범] 따로'],
 ['🎤 메모 칸마다 말로 입력','웜업·쿨다운·홈과제·수업 메모 칸 아래 [🎤 말로] 버튼'],
 ['🎤 운동마다 말로 입력·📷 사진','본운동 카드마다 [🎤 말로] → 그 운동 메모에 바로 · [📷 사진] → 이 수업 사진에 추가 (운동 이름 표시)'],
 ['＋ 운동 중간에 추가','운동 카드마다 [＋아래]로 바로 아래에 운동 추가 · 각 구간 맨 끝에도 [+ 추가] 버튼'],
 ['🔄 새 버전 알림','앱을 켜 둔 채로 새 버전이 나오면 위에 [지금 적용] 알림 — 앱 껐다 켤 필요 없음'],
 ['📂 펼친 칸 유지','버튼을 눌러도 펼쳐 둔 칸(코칭 큐·달력·회원 정보 등)이 접히지 않아요'],
 ['👤 회원 정보 한 칸으로','회원 화면의 소통 스타일·라벨·취향·연락 선호를 [👤 회원 정보 더 보기] 하나로'],
 ['🐞 오류 기록','운영 도구 > 데이터: 앱 오류가 나면 기록 → [복사]해서 보내 주시면 바로 고쳐요'],
 ['🔐 개인정보 정리·📄 동의 안내문','1년 넘게 그만둔 회원 연락처·메모 지우기 · 개인정보·사진 활용 동의 안내문'],
 ['👀 회원에게 보여주기','수업 화면 위 [👀 보여주기]: 트레이너 메모·주의 표시·코칭 큐를 숨기고 회원에게 화면 보여 주기'],
 ['🏅 회원 배지','회원 요약: 10·30·50·100회 · 연속 출석 · 첫 신기록 · 통증 안정 · 목표 체중 도착 등 모은 배지'],
 ['📝 지난 메모·▶ 내 영상','운동 카드에 이 운동 지난번 메모 · [＋영상]으로 내 유튜브 등 영상 링크 저장'],
 ['💾 루틴으로 저장·👥 2:1 수업','수업 화면 맨 아래: 오늘 수업을 루틴으로 · 같은 운동 구성을 다른 회원 수업으로 복사'],
 ['📈 일상 통증·🥗 식단 체크','회원 요약: 수업 밖에서 들은 통증 점수 기록 · 다이어트 회원 하루 3끼 ✔△✕ 체크'],
 ['⏰ 수업 10분 전 알림·📝 이달 메모 모음','예약 시간 10분 전 화면 알림 + [브리핑] · 회원 요약에 이번 달 수업 메모·좋았던 점 모음'],
 ['🔍 기능 찾기','운영 도구 맨 위: ‘혈압’ ‘원판’ ‘공지’처럼 적으면 어디 있는지 바로 · 수업 탭에 💡 오늘의 기능 팁'],
 ['🗓 이달 운영 달력','운영 도구: 날짜별 수업·예약·휴무·공휴일·생일·끝나는 회원 한눈에'],
 ['📞 연락 선호 시간','회원 화면 [📞 연락 선호]: 오전·저녁·카톡만 등 → 회원 화면에 표시'],
 ['💬 회원이 한 말 모음','운영 도구: 수업 화면에 적은 회원 소감 모아 보기 → 동의 받으면 ⭐ 후기로 저장'],
 ['↔ 좌우 따로 기록','본운동 카드 [↔ 좌우]: 왼쪽·오른쪽 횟수 따로 → 15% 넘게 차이 나면 표시 · 회원 요약에 좌우 차이 모음'],
 ['📐 가동범위 기록','회원 요약 [📐 가동범위]: 어깨·고관절·발목·흉추 등 좌우 각도 → 처음 대비 변화·좌우 차이'],
 ['⏱ 템포·🔄 비슷한 운동','본운동 카드 [⏱ 템포] 3-1-1 등 · [🔄 비슷한 운동]으로 기구가 차 있을 때 같은 부위로 바로 바꾸기'],
 ['📶 피라미드 채우기','[🏋 원판·워밍업] 창: 시작 무게·올리는 폭·세트 수 → 세트별 무게(40/45/50) 한 번에'],
 ['🩺 오늘 혈압','심혈관 주의 회원은 수업 화면 위에 혈압 칸 · 높으면 강도·휴식 안내 (다른 회원은 [🩺] 누르면 나와요)'],
 ['🎯 이번 주 진행·🎉 회차 축하','주 목표 횟수가 있으면 회원 화면에 ‘이번 주 1/2회’ · 10·30·50·100회째 수업이면 축하 문구'],
 ['💬 회원이 한 말','수업 화면에 ‘회원이 한 말’ 칸 → 운영 도구에서 모아 보고 동의 받으면 후기로 저장'],
 ['🔥 요일·시간대 수업 표','운영 도구: 최근 12주 수업이 몰리는 요일·시간 한눈에 (빈 시간 홍보·시간표 짤 때)'],
 ['🎌 공휴일 알림','수업 탭: 2일 안에 공휴일이면 휴무 공지 챙기기 · 휴무일 도구에서 공휴일 한 번에 넣기'],
 ['💤 컨디션 강도 제안','수업 화면 컨디션 ‘불편함·힘듬’이면 강도 조절 안내'],
 ['📇 연락처 파일·💾 저장 공간','운영 도구: 회원 연락처를 폰 연락처로 한 번에 저장(.vcf) · 이 폰 저장 공간·사진 수 점검'],
 ['⚖ 체중 변화 모아 보기','운영 도구: 최근 30일 체중 기록이 있는 회원 변화 순'],
 ['🗓 출석 달력','회원 요약 [🗓 출석 달력]: 달마다 수업한 날·예약한 날 한눈에 (◀ ▶로 달 이동)'],
 ['⭕ 세트 체크','본운동 카드에 세트 수만큼 동그라미 → 한 세트 끝날 때마다 터치 (휴식 자동 ON이면 타이머도 시작)'],
 ['⏲ 수업 끝나기 5분 전 알림','오늘 수업 화면에서 수업 시간(기본 50분) 5분 전에 진동·알림 · 진행 막대의 [⏲]로 시간 바꾸기'],
 ['⚖ 오늘 체중·목표 체중','수업 화면 위 ⚖ 칸에 체중 → 회원 요약에 체중 그래프 · 목표 체중까지 남은 kg'],
 ['❤ 좋아하는·😖 싫어하는 운동·수준','회원 화면 [❤ 운동 취향·수준]: 적어 두면 브리핑과 운동 카드에 표시'],
 ['📊 1RM % 표','[🏋 원판·워밍업] 창에 이 운동 1RM(추정) 기준 50~95% 무게표'],
 ['🔎 운동 초성 검색','운동 고르기에서 ㅅㅋㅌ → 스쿼트'],
 ['🔀 수업 기록 옮기기·👥 회원 합치기','수업 화면 맨 아래 [다른 회원으로 옮기기] · 데이터 점검에서 같은 이름 회원 합치기'],
 ['🏋 원판·워밍업 계산','수업 화면 본운동 [🏋 원판]: 무게 넣으면 한쪽에 끼울 원판 + 워밍업 세트(빈 봉→40·60·80%)'],
 ['🗣 코칭 큐 한 번 터치','운동 카드 [🗣 코칭 큐]: 자주 하는 말(허리 중립·무릎 방향 등)을 눌러 메모에 바로 · 내 큐 추가'],
 ['📈 운동 기록·🏅 최고 기록','본운동 카드 [📈 기록]: 이 운동 전체 기록·무게/1RM 그래프 · 카드에 지금까지 최고 무게, 넘으면 ‘오늘 신기록!’'],
 ['↩ 운동 지우기 되돌리기·⌨ 다음 칸','✕로 지워도 6초 안에 되돌리기 · 키보드 [다음]으로 KG→REPS→다음 운동'],
 ['🕘 최근 운동·⏱ 휴식 자동','운동 고르기 맨 위에 이 회원 최근 운동 · 휴식 타이머 [자동]을 켜면 REPS 적을 때마다 휴식 시작 · 본운동 기록 진행 표시'],
 ['📸 4컷 운동 리포트','회원 메시지 창 맨 위 · 수업 화면 사진 칸 [📸 4컷]: 오늘 사진 4장 + 한 운동·최고 기록·통증·좋았던 점·과제 한 장'],
 ['↔ 전후 사진만 보내기','회원 메시지 창 맨 위: 상담·재평가 사진 2장 이상이면 바로'],
 ['📷 수업 사진 4장까지·이달의 4컷','수업정리 이미지 사진 최대 4장 · 4컷 창에서 [12월 전체 사진] → 이달의 4컷 · 수업 화면에 사진 안내·동의 표시'],
 ['◀ 뒤로 버튼','폰 뒤로 버튼: 창 닫기 → 회원·수업 화면에서 목록 → 수업 탭 (앱이 바로 꺼지지 않아요)'],
 ['🕘 최근 본 회원·↩ 목록 위치 기억','회원 탭 맨 위 최근 본 회원 · 회원 화면에서 돌아오면 보던 위치 그대로'],
 ['🔎 검색 편하게','✕ 지우기 · 섞어서 찾기(김ㄷ → 김도연)'],
 ['👆 누르기 쉽게','작은 버튼 크게 · 숫자 칸 누르면 전체 선택 · ⬆ 맨 위로 · 이름 누르면 회원 화면'],
 ['🎯 새해 목표','운영 도구: 연 신규·재등록률·결제 목표 → 새해부터 목표 줄에 진행률'],
 ['🎊 올해 기록 감사 문구','12·1월 회원 메시지 창: 회원별 올해 수업 수·성장·통증 변화'],
 ['🏷 라벨·📍 동네','회원 화면 맨 위 접힌 줄: 동네 고르기 · 라벨(VIP·가족·아침반) → 회원 목록 필터'],
 ['⭐ 즐겨찾기·📱 전화/문자','회원 화면 맨 위: ☆ 누르면 목록 맨 위 · 📱 번호 넣으면 📞 전화·💬 문자 · 메시지 창에서 문자 앱으로 바로'],
 ['🔴 탭 배지·📣 주 글 목표','아래 수업 탭에 급한 알림 수 · 설정에 주 글 목표 → 목표 줄'],
 ['🧯 수업 화면 안내','수업 전 통증 6점 이상·수업 후 2점 이상 상승 안내 · 오늘 최고 기록 + 축하 문구 · 수업 몇 분째'],
 ['🪜 다음 단계 기준','진행 단계 아래에 다음 단계로 넘어가는 현장 참고 기준 + 최근 통증 평균'],
 ['😮‍💨 피로 신호·🩺 의사 소견','RPE 8~10 3회 연속·컨디션 나쁨 2회 연속 알림 · 진단/수술 이력 있는데 소견 칸 빈 회원'],
 ['🔄 루틴 변화·🏋 추정 1RM','⚡ 브리핑: 같은 루틴 6회 연속 안내 · 주요 운동 추정 1RM(참고)'],
 ['🙋 요청사항','회원 화면 맨 위 [🙋 요청 기록] → 처리 전이면 맨 위에 표시 · 3일 넘으면 알림'],
 ['⏳ 이용 기간','회원별 마지막 날 → 2주 전부터 알림'],
 ['🔁 고정 요일·🗓 7일 예약','회원 화면 맨 위 [🔁 고정 요일] (예: 월목 19:00) → 수업 탭 예약 카드 · 운영 도구 앞으로 7일 · 예약 지킴률'],
 ['💬 내일 수업 안내','수업 탭 예약 카드의 내일 회원 [💬 안내] → 리마인드 문구'],
 ['📅 다음 수업 안 잡은 회원','오늘 수업 마무리 아래: 눌러서 바로 날짜 잡기'],
 ['🗣 소통 스타일·🏖 휴무일·☀ 오늘 한눈에','회원별 소통 방식 → 브리핑 · 휴무일 등록 · 오늘 할 일 복사 · 📤 회원 명단 CSV · 월간 숫자에 상담→체험→등록'],
 ['📅 다음 수업 잡기','회원 화면 맨 위 버튼 → 수업 탭에 오늘·내일 예약 · 예약일에 기록 없으면 알림'],
 ['⚡ 브리핑 더 똑똑하게','오랜만의 수업 주의 · 4회째 같은 무게 · 통증 오른 날 자주 있던 운동 · 주별 운동량 그래프 · 오늘 브리핑 한 번에'],
 ['✍ 블로그 제목·🏋 운동 TOP·❓ FAQ 답장','운영 도구 · 내 문구에 자주 묻는 질문 6개 · 데이터 점검에 비슷한 운동 이름'],
 ['🔤 초성 검색·목적별 보기','회원 탭: ㄱㄷㅇ처럼 초성으로 찾기 · 통증케어/체형교정 등 목적별 칩'],
 ['🧭 오늘 부위 추천','⚡ 브리핑: 최근 2회 본운동 부위 → 오늘 차례일 부위'],
 ['🩺 PAR-Q·🎯 목표 빈 회원','회원 탭 위 버튼으로 모아보기·한꺼번에 넣기 · 목표 8주 점검 알림'],
 ['📈 성장 기록·🏅 꾸준왕 글','운영 도구: 이름 가린 홍보 글 (올리기 전 동의) · 월간 숫자에 목적별 재등록률'],
 ['📆 끝나는 날 예상','회원 요약: 남은 횟수 ÷ 최근 4주 빈도 → 약 며칠쯤 끝나는지'],
 ['🔥 연속 출석','3주 이상 연속 출석 회원에 표시 + 칭찬 문구'],
 ['📞 오늘 연락할 사람','운영 도구: 알림을 회원별로 모아 한 번에 복사'],
 ['🧾 지난 7일 빠진 기록·💤 90일 정리·🌙 어두운 화면','알림 · 운영 도구 · 월간 숫자에 요일별 수업'],
 ['🔴 오늘 꼭','홈 목표 줄 아래에 가장 급한 할 일 3개'],
 ['🔮 오늘 올 것 같은 회원','수업 탭: 최근 8주 같은 요일 출석 기준 + ⚡ 브리핑'],
 ['⚠ 주의 회원·🪜🎂 한꺼번에','회원 탭 위 버튼: 주의 회원 모아보기 · 단계/생일 한 번에 넣기'],
 ['💬 상황별 문구','회원 메시지 창 아래: 안부·일정 조율·만족도·재등록·소개·복귀·생일'],
 ['🧹 점검·📋 지난주·🔠 큰 글씨','설정 > 운영 도구: 데이터 점검 · 지난주 정리 복사 · 큰 글씨 · 연락 기록 ✏ 메모'],
 ['💡 재등록 고민 답','상담 준비 4번 → 가격·시간·효과·혼자 해 볼게요·몸 상태별 답'],
 ['📈 6개월 추이','수업 탭 아래: 월별 수업·회원·신규·재등록·안 함·상담·올린 글 + 재등록 안 함 이유 TOP'],
 ['🌱 초반 이탈·복귀 확인','시작 2~5주 출석 저조 알림 · 홀딩 끝나고 복귀 안 한 회원 · 낮은 만족도 한 달 뒤 다시 묻기 · 회원 탭 위 요약'],
 ['🗑 삭제 복구','설정 → 최근 삭제한 기록 (30일 · 이 기기)에서 수업·회원 되살리기'],
 ['🔕 알림 종류 끄기','설정에서 홍보·만족도·재평가·생일 등 필요 없는 알림 묶음 끄기'],
 ['🗓 기념일','함께한 지 100일·1년 알림·축하 문구 · 🎊 명절·새해 인사(운영 도구)'],
 ['📋 회원 요약 정리','주 목표·취소·만족도·생일은 ‘관리 기록’ 안에 접혀 있어요 · 검색에 고정 메모·목표 포함'],
 ['⚠ 표현 점검','플레이스·당근·블로그 초안에 과장으로 보일 수 있는 표현이 있으면 바로 경고'],
 ['🔢 회원 화면','맨 위에 진행·남은·주 평균·만족도·단계 한 줄 · 📌 고정 메모(수업 화면·브리핑 맨 위) · 🗓 최근 8주 출석 칸'],
 ['🔄 재평가 날짜 잡기','회원 요약에서 날짜 고르면 안내 문구 · 그 전까진 재평가 알림 숨김 · 당일 알림'],
 ['🎯 목표 달성','목표에 [달성했어요] → 축하 문구·기록 카드·소개 부탁'],
 ['📞 다시 연락할 날','연락 기록에서 3일·1주·한 달 뒤 → 그날 알림 · 회원 목록 ‘만족도 낮은 순’·‘연락 오래된 순’'],
 ['📣 올린 글 기록','블로그·인스타·플레이스·당근 초안 아래 [올렸어요] · 7일 넘게 없으면 알림 · 월간 채널별 건수'],
 ['📷 인스타 캡션','사례 카드 이미지 아래 캡션 문구(해시태그 포함)'],
 ['🧾 오늘 수업 마무리','수업 탭에 오늘 수업 중 빠진 기록(통증·KG·좋았던 점·과제)을 모아 보여줘요'],
 ['🧮 남은 횟수 고치기','마이너스 회원은 회원 화면 맨 위에서 ‘실제로 남은 횟수’만 넣고 저장'],
 ['📅 미래 날짜','알림 누르면 오늘·어제로 한 번에 고치기'],
 ['💾 백업 점검','설정 → 시트 졸업 점검 → 백업 파일을 복원하지 않고 열어서 개수 확인'],
 ['📅 미래 날짜','내일 이후 날짜로 저장된 수업 알림'],
 ['⏰ 알림 미루기','알림마다 [⏰ 7일] → 7일 동안 숨김 · 아래 ‘미룬 알림 다시 보기’'],
 ['📌 회원 챙길 것','회원 화면 맨 위에 그 회원 알림만 모아서 보여요'],
 ['💚 만족도 9~10점','소개 부탁·후기 요청 알림 · 후기 요청 목록 맨 앞 · 만족도 지난 기록 · 브리핑에 표시'],
 ['📋 월말 정리','30일 넘게 연락 기록이 없는 회원'],
 ['🙂 만족도','회원 요약에서 0~10점 기록 · 8회차·3개월마다 묻기 알림·문구 · 6점 이하면 상담 알림 · 월간 평균'],
 ['👋 신규 안부','첫 수업 2주·한 달째 안부 알림·문구 (한 달엔 기록 이미지 함께)'],
 ['🤔 재등록 고민 중','상담 준비 5번에서 ‘3일·1주·2주 뒤’ 다시 연락 → 그날 알림·후속 문구 · 재등록 목록에 표시'],
 ['🔎 기록 검색','회원 탭 검색에 ‘무릎’처럼 넣으면 모든 회원의 수업 기록에서 찾아요'],
 ['❌ 취소·노쇼','회원 요약에서 [+ 당일 취소][+ 노쇼] 한 번 누르기 → 30일 2번 이상이면 알림·일정 조율 문구 · 월간 집계 · 설정에 취소 규정 문구'],
 ['🎂 생일','회원 요약에 생일(예: 3-15) → 3일 전부터 알림·축하 문구 · 수업 시작 때 알림 · 월간 숫자에 이달 생일'],
 ['🎯 주 목표 횟수','회원 요약에서 주 1~4회 목표 → 최근 4주 평균과 비교해 부족한 횟수 표시'],
 ['🪜 단계 응원','단계를 올리면 회원에게 보낼 ‘다음 단계’ 응원 문구 · 성과 리포트·월간 이미지에 단계 표시 · 블로그 초안에 단계 흐름'],
 ['⏸ 홀딩 확인 문구','홀딩 저장하면 쉬는 동안 할 가벼운 과제가 들어간 확인 문구 (부상·병원이면 의료진 안내 우선)'],
 ['👤 회원 목록','⏸ 홀딩 · 🪜 단계 미선택 필터 · 오늘 일정에 단계 표시'],
 ['🪜 진행 단계','회원 요약에서 통증 관리→가동성→안정화→근력 강화→목표 운동 중 지금 단계 선택 → 몇 주째인지 표시·오래 머물면 점검 알림 · 12주 계획 시작 단계에 반영'],
 ['📅 월말 리포트','25일~다음 달 5일 수업 탭에 ‘리포트 보내기’ 체크 카드 (회원별 이미지·보냄 표시)'],
 ['⏸ 홀딩','회원 요약 → [⏸ 홀딩] 여행·부상으로 쉬는 동안 결석·빈도 알림 끄기 · 끝날 날 복귀 연락 알림·문구'],
 ['🔔 알림 정리','마이너스 회원·재등록 안 함 회원은 ‘등록 횟수 소진’ 알림이 따로 뜨지 않아요'],
 ['🆕 신규 회원 체크','등록 후 2주 동안 회원 요약 위에 상담카드·등록 횟수·유입 경로·첫 수업·첫 주 안부 체크 · 설정에서 월 신규 목표 숫자 변경'],
 ['🎁 지인 소개','회원 요약에서 ‘지인 소개’면 소개한 회원 선택 → 감사 문구·알림 · 후기 타이밍/달성 축하에 [소개 부탁] 문구 · 설정에 소개 혜택 문구'],
 ['🧮 남은 횟수','마이너스 회원 알림 → ‘남은’ 칸으로 고치기 · 수업 시작할 때 남은 3회 이하·초과 알림 · 수업 화면 위에 남은 횟수'],
 ['🔁 재등록','[재등록 완료] 후 감사 문구 · 재등록 대상에 마지막 안내일 · 상담 준비에 소진 예상일'],
 ['🔎 운동 탭','최근 90일 많이 한 본운동 TOP 15'],
 ['📝 불편한 부위','지난 수업에 누른 부위가 옆에 보여요'],
 ['📞 연락 기록','회원 요약 → 연락 기록에서 안부·결석 확인·재등록 안내 등을 한 번에 기록 (월간 숫자에 집계)'],
 ['🧭 유입 경로','회원 탭 → 유입 경로 빈 회원 → 한꺼번에 넣기'],
 ['👤 회원 목록','마지막 수업 n일 전 · 빈도 ↓ 표시 · 회원 화면 위 ⚡ 브리핑 버튼'],
 ['📋 루틴','루틴 사용 순위 · 루틴별 사용 횟수·마지막 사용일'],
 ['📝 다음 수업 메모','‘무게 올리기·가동성 먼저’ 등 칩으로 바로'],
 ['📝 수업 기록','컨디션·RPE·일상 기록·좋았던 점·불편한 부위를 누르기만 하면 들어가요'],
 ['📝 수업 기록','📌 다음 수업에 할 것 메모 → 다음 수업·30초 브리핑 맨 위에 떠요'],
 ['🏠 홈 과제','자주 낸 과제 칩 · [지난 과제 그대로] · 최근 수업 목록에서 바로 ✔△✕'],
 ['🏅 최고 무게','무게 기록을 넘으면 수업 목록에 🏅 표시 + 좋았던 점 칩'],
 ['🔔 알림','첫 수업 안부 · 10회 단위 달성 축하 · 다시 연락할 회원 · 등록 횟수 빈 회원'],
 ['🔁 재등록','[상담 준비] 한 화면 · 재등록 안 함 이유 기록 → 월간 숫자에 집계'],
 ['👤 회원 요약','유입 경로 · 출석 빈도(최근 4주) · 다음 재평가 회차 · 수업 기록 검색'],
 ['📊 월간 숫자','유입 경로 · 요일별 수업 · 출석 많은 회원 · 📣 블로그·인스타 주제 추천'],
 ['📈 성과 리포트','📝 블로그 사례 글 초안(익명) · 📷 인스타 사례 카드 · 불편한 부위 요약'],
 ['🧮 등록 횟수','‘남은’ 칸에 남은 횟수만 넣으면 누적은 자동 계산']];
function newsCard(){if((D.ui||{}).news===NEWS_V)return '';return `<details class="card" style="border:2px solid #ffd84d"><summary class="nm">🆕 새로 생긴 기능 ${NEWS.length}가지 <span class="sub">눌러서 보기</span></summary>${NEWS.map(x=>`<div class="sub" style="margin-top:6px"><b>${x[0]}</b> · ${h(x[1])}</div>`).join('')}<button class="btn s o" style="margin-top:10px" data-act="newsOk">다 봤어요 (닫기)</button></details>`}
PRO_ACT.newsOk=function(){D.ui.news=NEWS_V;save();render()};

const TNXQ=['무게 올리기','같은 루틴 한 번 더','가동성 먼저','자세 다시 확인','강도 낮추기','새 운동 넣기','재평가 하기','사진 찍기'];

function freqDrop(m){const a=sessAsc(m.id);if(a.length<4||isLost(m)||isHold(m))return false;const c=(f,t)=>a.filter(s=>{const d=daysSince(s.date);return d>=f&&d<t}).length,r=c(0,28),p=c(28,56);return p>=3&&r<p*0.6}
// 유입 경로 한꺼번에 넣기




// 루틴 사용 통계
function rtUse(){const u={};D.sessions.forEach(s=>{if(!s.routine)return;const x=u[s.routine]||(u[s.routine]={n:0,last:'',m:new Set()});x.n++;x.m.add(s.mid);if(s.date>x.last)x.last=s.date});return u}
function rtUseCard(rts){const u=rtUse(),L=rts.map(r=>({n:r.name,u:u[r.name]})).sort((a,b)=>((b.u||{}).n||0)-((a.u||{}).n||0)),z=L.filter(x=>!x.u).length;
  return `<details class="card"><summary class="nm">📊 루틴 사용 순위 <span class="sub">${rts.length-z}개 사용 · ${z}개 안 씀</span></summary><div class="tw"><table><tr><th>루틴</th><th>횟수</th><th>마지막</th></tr>${L.map(x=>`<tr data-act="rtPick" data-n="${h(x.n)}"><td>${h(x.n)}</td><td>${x.u?x.u.n:0}</td><td>${x.u?md(x.u.last):'-'}</td></tr>`).join('')}</table></div><div class="note">한 번도 안 쓴 루틴은 정리하거나, 잘 맞는 회원에게 써 볼 후보예요.</div></details>`}
PRO_ACT.rtPick=function(b){D.ui.rt=b.dataset.n;render();scrollTo(0,0)};

// 📞 연락 기록: 회원별로 누가·언제·왜 연락했는지 (관리 누락 방지)
const CALLT=['안부','결석 확인','일정 조율','재등록 안내','식단 피드백','후기 요청','소개 부탁','소개 감사','기타'];
const addCall=(m,t,memo)=>{m.calls=(m.calls||[]).concat({date:today(),t,memo:memo||''});save()};
function callBox(m){const L=(m.calls||[]).slice(-3).reverse();return `<details style="margin-top:8px"><summary class="sub">📞 연락 기록 ${(m.calls||[]).length}건${L[0]?` · 마지막 ${md(L[0].date)} ${h(L[0].t)}`:''}${m.callNext?` · 📅 ${md(m.callNext)} 다시 연락`:''}</summary>
  <div class="chips" style="margin-top:6px">${CALLT.map(t=>`<button class="chip" data-act="callAdd" data-id="${m.id}" data-v="${t}">+ ${t}</button>`).join('')}<button class="chip" data-act="callMemo" data-id="${m.id}">✏ 메모</button></div>
  ${callNextBox(m)}${L.map(c=>`<div class="sub">${md(c.date)} · ${h(c.t)}${c.memo?' · '+h(c.memo):''}</div>`).join('')}<div class="note">메시지·전화한 뒤 눌러 두면 ‘언제 마지막으로 연락했는지’가 남아요.</div></details>`}
PRO_ACT.callAdd=function(b){const m=mem(b.dataset.id);if(!m)return;addCall(m,b.dataset.v);render();toast(`${b.dataset.v} 연락을 기록했어요`)};
// 기존 버튼도 연락 기록에 남기기
(()=>{const w=(k,t)=>{const f=PRO_ACT[k];if(!f)return;PRO_ACT[k]=function(b){const id=b&&b.dataset&&(b.dataset.id||(b.dataset.k||'').split(':')[1]),m=id&&mem(id);const r=f.apply(this,arguments);if(m)addCall(m,typeof t==='function'?t(b):t);return r}};
  w('absAsk','결석 확인');w('lostDone','재등록 안내');w('celDone',b=>b.dataset.k.startsWith('w1')?'안부':'축하')})();

// 운동 탭: 최근 90일 많이 한 운동
function exUseCard(){const c={};D.sessions.filter(s=>daysSince(s.date)<=90).forEach(s=>uniq((s.items||[]).filter(i=>i.sec==='본운동'&&i.n).map(i=>i.n)).forEach(n=>{const x=c[n]||(c[n]={n:0,m:new Set()});x.n++;x.m.add(s.mid)}));
  const L=Object.entries(c).sort((a,b)=>b[1].n-a[1].n).slice(0,15);if(!L.length)return '';
  return `<details class="card"><summary class="nm">📊 최근 90일 많이 한 본운동 TOP ${L.length}</summary><div class="tw"><table><tr><th>운동</th><th>수업</th><th>회원</th></tr>${L.map(([n,x])=>`<tr><td>${h(n)}</td><td>${x.n}</td><td>${x.m.size}</td></tr>`).join('')}</table></div><div class="note">자주 쓰는 운동은 블로그·인스타 운동 설명 콘텐츠로 쓰기 좋아요.</div></details>`}
// 식단 피드백 복사 → 연락 기록 자동
(()=>{const f=PLUS_ACT.fbCopy,g=PLUS_ACT.nutCopy;PLUS_ACT.fbCopy=function(){const r=f.apply(this,arguments),m=mem(D.ui.mview);if(m)addCall(m,'식단 피드백');return r};if(g)PLUS_ACT.nutCopy=function(){const r=g.apply(this,arguments),m=mem(D.ui.mview);if(m)addCall(m,'식단 피드백');return r}})();

// 수업 시작할 때 남은 횟수 안내 (0 이하면 재등록 확인)
(()=>{const f=startSess;startSess=function(mid){const r=f.apply(this,arguments),m=mem(mid);if(m){const x=remain(m);if(x!=null){if(x<0)setTimeout(()=>toast(`⚠ ${m.name} 회원 등록 횟수를 넘었어요. 재등록·남은 횟수를 확인해 주세요`),600);else if(x<=3)setTimeout(()=>toast(`${m.name} 회원 남은 ${x}회 — 재등록 안내할 때예요`),600)}}return r}})();
// 유입 경로별 성과 · 만기 예정



// 🎁 지인 소개: 소개 부탁 문구 · 소개해 준 회원 감사 · 소개 순위
function refAsk(m){const nm=nmA(m),b=((D.cfg||{}).refBenefit||'').trim();
  return `${nm} 회원님, 늘 열심히 해 주셔서 감사해요 😊\n혹시 주변에 자세나 허리·어깨가 불편하거나 운동을 시작해 보고 싶은 분이 계시면 편하게 소개해 주세요. 상담과 체험수업부터 부담 없이 도와드릴게요.${b?'\n🎁 '+b:''}\n(부담 갖지 않으셔도 괜찮아요!)`}
function refThanks(m,nw){const nm=nmA(m),b=((D.cfg||{}).refBenefit||'').trim();return `${nm} 회원님, ${nw?nmA(nw)+' 님을 ':''}소개해 주셔서 정말 감사해요 🙏\n믿고 소개해 주신 만큼 더 꼼꼼하게 챙길게요.${b?'\n🎁 '+b:''}`}


Object.assign(PRO_ACT,{refAskOpen(b){const m=mem(b.dataset.id);if(!m)return;MSG=[['소개 부탁',refAsk(m)]];openM('🎁 소개 부탁 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">소개 부탁</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="callAdd" data-id="${m.id}" data-v="소개 부탁">보냈어요 (연락 기록)</button><div class="note">만족을 직접 확인한 회원에게만 보내세요. 소개 혜택은 설정 탭 ‘지인 소개 혜택 문구’에서 바꿔요.</div>`)},
  refThxOpen(b){const nw=mem(b.dataset.id),m=nw&&mem(nw.refBy);if(!m)return;MSG=[['소개 감사',refThanks(m,nw)]];openM('🙏 소개 감사 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">소개 감사</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="callAdd" data-id="${m.id}" data-v="소개 감사">보냈어요 (연락 기록)</button>`)}});

// 네이버 플레이스 ‘소식’ 짧은 글 초안 (꾸준히 올리면 플레이스 활동 점수에 도움)
function placeDraft(x){const t=x.t.replace(/^\[[^\]]+\]\s*/,'');return `${t}\n\n안녕하세요, 서산 예천동 ${CENTER}입니다 😊\n요즘 상담에서 이 고민을 자주 들어요.\n\n✔ 먼저 자세·움직임을 체크하고\n✔ 불편감 관리 → 가동성 → 안정화 → 근력 순서로\n✔ 무리하지 않는 범위에서 하나씩 진행해요.\n\n같은 고민이라도 사람마다 원인이 달라요. 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.\n\n📍 ${CENTER} PT&헬스 서산점 · 체험 상담은 네이버 예약·톡톡으로 편하게 문의 주세요.\n${x.k.map(k=>'#'+k.replace(/\s/g,'')).join(' ')}`}
PRO_ACT.placeOpen=function(b){const x=ideaList()[+b.dataset.i];if(!x)return;MSG=[['플레이스 소식',placeDraft(x)]];openM('📍 플레이스 소식 초안',()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">플레이스 소식</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg" style="white-space:pre-wrap">${h(MSG[0][1])}</pre></div><div class="note">네이버 스마트플레이스 → 소식 → 새 소식에 붙여 넣고, 운동 사진 1~3장을 함께 올리세요. 주 1회 정도 꾸준히 올리면 좋아요.</div>`)};

// ===== 🆕 상담·체험 → 등록 전환 관리 (D.fav.__leads 에 저장: 기존 동기화·백업에 그대로 포함) =====
const LEADS=()=>(D.fav=D.fav||{},Array.isArray(D.fav.__leads)?D.fav.__leads:(D.fav.__leads=[]));





// 체험 예약일 · 보류 이유별 대응 문구
// 신규 회원 체크리스트 (등록 후 14일): 관리 누락 방지
function newCheck(m){const c=[m.created,(sessAsc(m.id)[0]||{}).date].filter(Boolean).sort()[0];if(!c||daysSince(c)>14)return '';const a=sessAsc(m.id),it=[['상담카드',Object.values(cf(m)).some(v=>v)],['등록 횟수',num(m.total)>0||!!cm(m)],['유입 경로',!!m.src],['첫 수업 기록',a.length>0],['첫 주 안부',!!m.w1||(m.calls||[]).some(x=>x.t==='안부')]];
  const left=it.filter(x=>!x[1]).length;if(!left)return '';return `<div class="bx y" style="margin-bottom:8px">🆕 신규 회원 체크 (${it.length-left}/${it.length}) ${it.map(([t,ok])=>`<span style="margin-right:8px;${ok?'opacity:.5;text-decoration:line-through':''}">${ok?'✔':'☐'} ${t}</span>`).join('')}</div>`}
function leadHist(m){const l=LEADS().find(x=>x.mid===m.id);if(!l||l.date===l.done)return '';return `<div class="note" style="margin-top:6px">🆕 상담 ${md(l.date)} → 등록 ${md(l.done)} (${Math.round(daysSince(l.date)-daysSince(l.done))}일)${(l.hist||[]).length?' · 후속 연락 '+l.hist.length+'번':''}</div>`}

// ⏸ 홀딩(일시 정지): 여행·부상 등으로 쉬는 회원은 결석·빈도 알림에서 빼고, 끝날 날에 복귀 연락 알림
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const HOLDW=['부상·통증','병원·수술','여행·출장','업무·시험','개인 사정'];
function holdOf(m){const c=cm(m);if(c&&c.hd){const t=today(),x=c.hd.find(x=>x.s<=t&&(!x.e||x.e>=t));return x?{id:x.id,from:x.s,to:x.e,why:x.why?[x.why]:[],memo:'',cen:1,sent:(D.fav.__holdSent||{})[m.id+'|'+x.id]}:null}const L=m&&m.hold;if(!L||!L.length)return null;const h0=L[L.length-1];if(h0.end)return null;if(sessAsc(m.id).some(s=>s.date>h0.from))return null;return h0}
const isHold=m=>!!holdOf(m);
function holdMsg(m,x){const nm=nmA(m);const med=/병원|부상/.test((x.why||[]).join());return `${nm} 회원님, 안녕하세요! 뉴트럴바디핏입니다 🙂\n${x.to?md(x.to)+'까지 쉬기로 하셨는데, ':''}그동안 잘 지내셨나요?\n${med?'몸 상태는 좀 어떠신지 궁금해요. 병원에서 운동해도 된다는 이야기를 들으셨다면 알려 주세요. 지금 상태에 맞춰 강도를 낮춰서 다시 시작할게요.':'다시 시작하실 때 지금 컨디션에 맞춰 무리 없이 이어 갈게요.'}\n편하신 요일·시간 알려 주시면 일정 잡아 드릴게요!`}
function holdBox(m){const x=holdOf(m);if(!x)return `<div style="margin-bottom:8px;text-align:right"><button class="mini" data-act="holdInfo" data-id="${m.id}">⏸ 홀딩은 센터 앱에서</button></div>`;
  const due=x.to&&x.to<=today();return `<div class="bx ${due?'y':''}" style="margin-bottom:8px">⏸ 홀딩 중 (${md(x.from)}~${x.to?md(x.to):'미정'}) · ${h((x.why||[]).join(', '))}${x.memo?'<br>메모: '+h(x.memo):''}${/병원/.test((x.why||[]).join())?'<br>복귀 전 의료진 소견(운동 가능 여부·주의 동작)을 확인해 주세요.':''}<div class="sub" style="margin-top:4px">수업을 기록하면 홀딩은 자동으로 끝나요. 홀딩 중에는 결석·빈도 알림이 뜨지 않아요.</div><div style="margin-top:6px"><button class="mini" data-act="holdMsg" data-id="${m.id}">💬 복귀 연락 문구</button> <button class="mini" data-act="holdEnd" data-id="${m.id}">홀딩 끝</button></div></div>`}
let HOT=null;
Object.assign(PRO_ACT,{
  holdOpen(b){const m=mem(b.dataset.id);if(!m)return;HOT={id:m.id,why:[],to:addDays(today(),14),memo:''};openM('⏸ 홀딩 · '+m.name,()=>`<div class="note">여행·부상 등으로 잠시 쉬는 동안 결석·빈도 알림을 끄고, 끝날 날에 복귀 연락 알림을 띄워요.</div>
    <div class="fld" style="margin-top:8px"><label>이유</label><div class="chips">${HOLDW.map(w=>`<button class="chip ${HOT.why.includes(w)?'on':''}" data-act="holdW" data-v="${w}">${w}</button>`).join('')}</div></div>
    <div class="fld" style="margin-top:8px"><label>언제까지</label><div class="chips">${[[7,'1주'],[14,'2주'],[30,'1개월'],[60,'2개월'],[0,'미정']].map(([v,t])=>`<button class="chip ${HOT.to===(v?addDays(today(),v):'')?'on':''}" data-act="holdTo" data-v="${v}">${t}</button>`).join('')}</div><input id="holdDate" type="date" value="${HOT.to}" style="margin-top:6px"></div>
    <div class="fld" style="margin-top:8px"><label>메모 (선택)</label><textarea id="holdMemo" rows="2" placeholder="예: 무릎 수술 · 2월 초 복귀 예정">${h(HOT.memo)}</textarea></div>
    <button class="btn w" style="margin-top:10px" data-act="holdSave">저장</button>`)},
  holdW(b){const v=b.dataset.v;HOT.memo=($('#holdMemo')||{}).value||HOT.memo;HOT.why=HOT.why.includes(v)?HOT.why.filter(x=>x!==v):HOT.why.concat(v);render()},
  holdTo(b){const v=+b.dataset.v;HOT.memo=($('#holdMemo')||{}).value||HOT.memo;HOT.to=v?addDays(today(),v):'';render()},
  holdSave(){const m=mem(HOT&&HOT.id);if(!m)return;if(!HOT.why.length){toast('이유를 하나 골라 주세요');return}const to=($('#holdDate')||{}).value||HOT.to||'';
    m.hold=(m.hold||[]).concat({from:today(),to,why:HOT.why.slice(),memo:($('#holdMemo')||{}).value||'',ct:Date.now()});addCall(m,'안부','홀딩 '+HOT.why.join(','));save();closeM();render();toast(m.name+' 회원 홀딩을 기록했어요')},
  holdEnd(b){const m=mem(b.dataset.id),x=holdOf(m);if(!x)return;x.end=today();save();render();toast('홀딩을 끝냈어요')},
  holdMsg(b){const m=mem(b.dataset.id),x=holdOf(m);if(!x)return;MSG=[['복귀 연락',holdMsg(m,x)]];openM('💬 복귀 연락 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">복귀 연락</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="holdSent" data-id="${m.id}">보냈어요</button>`)},
  holdSent(b){const m=mem(b.dataset.id),x=holdOf(m);if(!x)return;x.sent=today();addCall(m,'안부','복귀 연락');save();closeM();render();toast('기록했어요')}});

// 📅 월말 리포트 보내기: 25일~다음 달 5일, 그 달 2회 이상 수업한 회원에게 월간 변화 리포트 보냈는지 체크
function monSendKey(){const t=today(),d=+t.slice(8,10);return d>=25?t.slice(0,7):d<=5?shiftMon(t.slice(0,7),-1):''}
function monSendList(k){return D.members.filter(m=>!isLost(m)).map(m=>({m,n:sessAsc(m.id).filter(s=>s.date.slice(0,7)===k).length})).filter(x=>x.n>=2).sort((a,b)=>b.n-a.n)}
function monSendCard(){const k=monSendKey();if(!k)return '';const L=monSendList(k);if(!L.length)return '';const sent=x=>(x.m.monSent||[]).includes(k),dn=L.filter(sent).length;
  return `<details class="card"><summary class="nm">📅 ${+k.slice(5)}월 리포트 보내기 <span class="sub">${dn}/${L.length}명 보냄</span></summary><div class="note">한 달 기록을 이미지로 보내면 회원님이 변화를 직접 확인해요. 재등록 상담 때 가장 좋은 근거가 돼요.</div>${L.map(x=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer"><div class="nm">${sent(x)?'✔ ':''}${h(x.m.name)}</div><div class="sub">${+k.slice(5)}월 ${x.n}회</div></div>${sent(x)?'<span class="sub">보냄</span>':`<button class="mini" data-act="monSendImg" data-id="${x.m.id}" data-k="${k}">📷 이미지</button> <button class="mini" data-act="monSent" data-id="${x.m.id}" data-k="${k}">보냈어요</button>`}</div>`).join('')}</details>`}
Object.assign(PRO_ACT,{
  monSendImg(b){const m=mem(b.dataset.id);if(!m)return;G={mid:m.id,sum:false,ph:false,wk:'',mon:b.dataset.k,a:null,b:null};showImg()},
  monSent(b){const m=mem(b.dataset.id),k=b.dataset.k;if(!m)return;m.monSent=uniq((m.monSent||[]).concat(k));addCall(m,'기타',+k.slice(5)+'월 리포트');save();render();toast(m.name+' 회원 리포트 보냄 ✔')}});

// 🔁 재등록률 (최근 90일): 재등록 ÷ (재등록 + 재등록 안 함 + 횟수 다 쓰고 대기) · 목표 70%



// 🪜 단계 관리 (체형교정·통증 회원): 통증 관리 → 가동성 → 안정화 → 근력 강화 → 목표 운동, 몇 주째인지 표시 + 6주 넘으면 점검 알림
const STG2=STG.map(x=>x[0]),STGW=[4,4,6,0,0];
function stgOf(m){const a=m&&m.stg;return a&&a.length?a[a.length-1]:null}
function stgWk(x){return Math.floor(daysSince(x.date)/7)+1}
function stgTxt(m){const x=stgOf(m);return x?`${STG2.indexOf(x.s)+1}단계 ${x.s} · ${stgWk(x)}주째`:''}
function stgBox(m){const x=stgOf(m),i=x?STG2.indexOf(x.s):-1;
  return `<div class="fld" style="margin-top:8px"><label>🪜 진행 단계 ${x?`<span class="sub">${md(x.date)}부터 · ${stgWk(x)}주째</span>`:'<span class="sub">(지금 단계를 골라 두면 몇 주째인지·점검 시점이 떠요)</span>'}</label><div class="chips">${STG2.map((s,j)=>`<button class="chip ${j===i?'on':''}" data-act="stgSet" data-id="${m.id}" data-v="${s}">${j+1}. ${s}</button>`).join('')}</div>${x&&STGW[i]&&stgWk(x)>STGW[i]?`<div class="sub" style="margin-top:4px;color:var(--r)">${STGW[i]}주가 지났어요 → 재평가로 다음 단계로 넘어갈지 점검해 보세요</div>`:''}${(m.stg||[]).length>1?`<div class="sub" style="margin-top:4px">${m.stg.map(y=>md(y.date)+' '+y.s).join(' → ')}</div>`:''}</div>`}
PRO_ACT.stgSet=function(b){const m=mem(b.dataset.id),v=b.dataset.v;if(!m)return;const x=stgOf(m);if(x&&x.s===v)return;if(x&&x.date===today()&&m.stg.length>1&&m.stg[m.stg.length-2].s===v)m.stg.pop();else if(x&&x.date===today())x.s=v;else m.stg=(m.stg||[]).concat({s:v,date:today()});save();render();toast(v+' 단계로 기록했어요')};

// 💤 휴면 회원(90일+ 미방문) 복귀 연락: 재평가 1회 제안 문구 · 연락함(60일 숨김) · 재등록 안 함으로 정리
function sleepList(){return D.members.map(m=>({m,d:lastD(m)})).filter(x=>x.d!=null&&x.d>90&&!isLost(x.m)&&!isHold(x.m)&&!(x.m.wbAsk&&daysSince(x.m.wbAsk)<60)).sort((a,b)=>a.d-b.d)}
function sleepMsg(m){const nm=nmA(m),a=sessAsc(m.id);return `${nm} 회원님, 안녕하세요! 뉴트럴바디핏입니다 🙂\n예전에 ${a.length}회 함께 운동했던 기록을 보다가 생각나서 연락드려요.\n요즘 몸은 좀 어떠세요? 예전에 불편하셨던 부분은 괜찮으신지 궁금해요.\n혹시 다시 운동을 생각하고 계시면, 지금 몸 상태를 한 번 체크(자세·움직임 재평가)하고 예전 기록과 비교해 드릴게요. 부담 없이 편하실 때 연락 주세요!`}

Object.assign(PRO_ACT,{
  sleepMsg(b){const m=mem(b.dataset.id);if(!m)return;MSG=[['복귀 안부',sleepMsg(m)]];openM('💤 복귀 연락 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">복귀 안부</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="sleepSent" data-id="${m.id}">보냈어요 (60일 숨기기)</button>`)},
  sleepSent(b){const m=mem(b.dataset.id);if(!m)return;m.wbAsk=today();addCall(m,'안부','복귀 연락');save();closeM();render();toast('기록했어요')}});
PRO_ACT.mFil=function(b){D.ui.mf=D.ui.mf===b.dataset.v?'':b.dataset.v;render()};
const stgFlow=m=>(m.stg||[]).map(x=>x.s).filter((s,i,a)=>s!==a[i-1]).join(' → ');
function stgLate(){return D.members.filter(m=>{const x=stgOf(m),i=x?STG2.indexOf(x.s):-1;return x&&STGW[i]&&stgWk(x)>STGW[i]+2&&!isLost(m)&&!isHold(m)&&lastD(m)!=null&&lastD(m)<21}).map(m=>({m}))}
// 🪜 단계가 올라가면 회원에게 보낼 응원 문구 (재등록 동기)
function stgUpMsg(m,from,to){const nm=nmA(m);return `${nm} 회원님, 오늘 수업 고생 많으셨어요! 🙌\n그동안 ‘${from}’ 단계를 잘 해 주셔서 다음 단계인 ‘${to}’로 넘어가요.\n${STG[STG2.indexOf(to)][1]}\n한 단계씩 차근차근 가고 있어요. 다음 수업 때 뵐게요!`}
(()=>{const f=PRO_ACT.stgSet;PRO_ACT.stgSet=function(b){const m=mem(b.dataset.id),x=stgOf(m),fr=x&&x.s,up=x&&x.date!==today(),to=b.dataset.v;const r=f.apply(this,arguments);if(m&&up&&STG2.indexOf(to)>STG2.indexOf(fr)){MSG=[['다음 단계 응원',stgUpMsg(m,fr,to)]];openM('🪜 다음 단계 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">다음 단계 응원 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="stgSent" data-id="${m.id}">보냈어요</button><div class="note">단계가 오르는 순간을 알려 주면 회원님이 변화를 실감해요. 재등록 이유가 돼요.</div>`)}return r}})();
PRO_ACT.stgSent=function(b){const m=mem(b.dataset.id);if(!m)return;addCall(m,'안부','다음 단계 안내');closeM();render();toast('기록했어요')};
// 성과 리포트: 단계 흐름
function stgCard(m){const a=m.stg||[];if(!a.length)return '';return `<h3>🪜 진행 단계</h3><div class="card">${a.map((x,i)=>{const nx=a[i+1],w=Math.max(1,Math.round(((nx?new Date(nx.date):new Date(today()))-new Date(x.date))/6048e5));return kv(`${STG2.indexOf(x.s)+1}. ${x.s}`,`${md(x.date)}부터 · ${w}주${nx?'':' (지금)'}`)}).join('')}</div>`}

// ⏸ 홀딩 시작 문구: 쉬는 동안 가벼운 홈 과제(최근 과제) · 부상·병원이면 의료진 안내 우선
function holdStartMsg(m,x){const nm=nmA(m),med=/병원|부상/.test((x.why||[]).join()),hw=uniq([].concat(...sessAsc(m.id).slice(-4).map(s=>(s.hw||[]).filter(y=>y.n).map(y=>y.n)))).slice(0,3);
  return `${nm} 회원님, ${x.to?md(x.to)+'까지 ':''}쉬어 가는 일정 확인했어요 🙂\n${med?'지금은 병원·의료진 안내를 먼저 따라 주세요. 불편한 동작은 무리하지 마시고, 운동을 다시 해도 된다는 이야기를 들으시면 알려 주세요.':hw.length?`쉬는 동안 아래 동작만 가볍게 해 두시면 다시 시작할 때 훨씬 편해요 (불편하면 쉬셔도 돼요).\n${hw.map(n=>'• '+n).join('\n')}`:'쉬는 동안에도 가볍게 걷기·스트레칭 정도만 해 두시면 다시 시작할 때 편해요.'}\n${x.to?'끝날 즈음 제가 먼저 연락드릴게요!':'다시 시작하실 때 편하게 연락 주세요!'}`}
(()=>{const f=PRO_ACT.holdSave;PRO_ACT.holdSave=function(){const id=HOT&&HOT.id,r=f.apply(this,arguments),m=mem(id),x=holdOf(m);if(x&&x.ct&&Date.now()-x.ct<5000){MSG=[['홀딩 확인',holdStartMsg(m,x)]];openM('⏸ 홀딩 확인 문구 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">홀딩 확인 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="mclose">닫기</button>`)}return r}})();

// 🚫 당일 취소·노쇼 기록: 회원 요약에서 한 번 누르기 → 30일 2회 이상이면 알림·일정 조율 문구 · 월간 집계
const NOST=['당일 취소','노쇼','일정 변경'];
const nosOf=(m,d)=>(m.nos||[]).filter(x=>daysSince(x.date)<=(d||30));
function nosBox(m){const L=nosOf(m,30),a=m.nos||[];return `<div class="fld" style="margin-top:8px"><label>❌ 취소·노쇼 기록 ${a.length?`<span class="sub">최근 30일 ${L.length}건 · 전체 ${a.length}건${a.length?' · 마지막 '+md(a[a.length-1].date)+' '+a[a.length-1].t:''}</span>`:'<span class="sub">(누르면 오늘 날짜로 기록돼요)</span>'}</label><div class="chips">${NOST.map(t=>`<button class="chip" data-act="nosAdd" data-id="${m.id}" data-v="${t}">+ ${t}</button>`).join('')}${a.length?`<button class="chip" data-act="nosUndo" data-id="${m.id}">↩ 마지막 취소</button>`:''}</div>${L.filter(x=>x.t!=='일정 변경').length>=2?`<div class="sub" style="margin-top:4px;color:var(--r)">한 달에 ${L.filter(x=>x.t!=='일정 변경').length}번 빠졌어요 → <button class="mini" data-act="nosMsg" data-id="${m.id}">💬 일정 조율 문구</button></div>`:''}</div>`}
function nosMsg(m){const nm=nmA(m),pol=((D.cfg||{}).cancelPolicy||'').trim();return `${nm} 회원님, 안녕하세요! 뉴트럴바디핏입니다 🙂\n요즘 일정이 많이 바쁘시죠? 최근 수업이 몇 번 어긋나서, 회원님께 더 편한 요일·시간이 있는지 여쭤보고 싶어요.\n운동은 꾸준히 이어 가는 게 가장 중요해서, 지금 생활에 맞게 시간을 다시 맞춰 보면 좋겠어요.${pol?'\n\n참고로 '+pol:''}\n편하신 시간대 알려 주시면 맞춰 볼게요!`}
Object.assign(PRO_ACT,{
  nosAdd(b){const m=mem(b.dataset.id);if(!m)return;m.nos=(m.nos||[]).concat({date:today(),t:b.dataset.v});save();render();toast(b.dataset.v+' 기록했어요')},
  nosUndo(b){const m=mem(b.dataset.id);if(!m||!(m.nos||[]).length)return;m.nos=m.nos.slice(0,-1);save();render();toast('마지막 기록을 지웠어요')},
  nosMsg(b){const m=mem(b.dataset.id);if(!m)return;MSG=[['일정 조율',nosMsg(m)]];openM('💬 일정 조율 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">일정 조율</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="nosSent" data-id="${m.id}">보냈어요</button><div class="note">탓하기보다 시간을 다시 맞추자는 문구예요. 취소 규정은 설정 → ‘취소 규정 문구’에 넣으면 함께 들어가요.</div>`)},
  nosSent(b){const m=mem(b.dataset.id);if(!m)return;m.nosAsk=today();addCall(m,'일정 조율','취소·노쇼 후');closeM();render();toast('기록했어요')}});
function nosAlert(m,o){const L=nosOf(m,30).filter(x=>x.t!=='일정 변경');if(L.length>=2&&!(m.nosAsk&&daysSince(m.nosAsk)<30)&&!isLost(m))o.push(['y',`❌ ${m.name} · 최근 30일 취소·노쇼 ${L.length}번 → 일정 조율 연락`,m.id])}


// 🎂 생일: 회원 요약에 MM-DD 입력 → 당일·3일 전 알림 + 축하 문구
const bdOk=v=>/^\d{1,2}-\d{1,2}$/.test(String(v||'').trim());
function bdNext(m){if(!bdOk(m.bd))return null;const [mm,dd]=m.bd.split('-').map(Number),t=today(),y=+t.slice(0,4);let d=`${y}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`;if(d<t)d=`${y+1}-${d.slice(5)}`;return d}
function bdAlert(m,o){const d=bdNext(m);if(!d||isLost(m))return;const left=-Math.round(daysSince(d));if(left<=3&&!(m.bdSent===d))o.push([left===0?'r':'y',`🎂 ${m.name} · ${left===0?'오늘 생일이에요!':left+'일 뒤 생일 ('+md(d)+')'} → 축하 문구`,m.id,'bd:'+m.id])}
function bdMsg(m){const nm=nmA(m);return `${nm} 회원님, 생일 축하드려요! 🎂🎉\n늘 꾸준히 운동하러 와 주셔서 감사해요.\n올해도 몸 편하고 건강하게 지내실 수 있게 옆에서 잘 챙길게요.\n행복한 하루 보내세요! — 뉴트럴바디핏`}
function bdOpen(id){const m=mem(id);if(!m)return;MSG=[['생일 축하',bdMsg(m)]];openM('🎂 생일 축하 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">생일 축하</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="bdDone" data-id="${m.id}">보냈어요 (알림 끄기)</button>`)}
PRO_ACT.bdDone=function(b){const m=mem(b.dataset.id);if(!m)return;m.bdSent=bdNext(m);addCall(m,'안부','생일 축하');closeM();render();toast('알림을 껐어요')};
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('bd:'))return bdOpen(k.slice(3));return f.apply(this,arguments)}})();
function bdList(k){return D.members.filter(m=>bdOk(m.bd)&&!isLost(m)&&+m.bd.split('-')[0]===+k.slice(5)).sort((a,b)=>+a.bd.split('-')[1]-+b.bd.split('-')[1])}

// 🎯 주 목표 횟수: 회원별 주 1·2·3회 → 최근 4주 평균과 비교
function wkGoalHtml(m){return `<div class="fld" style="margin-top:8px"><label>🎯 주 목표 횟수</label>${pick(m,'wk',['1','2','3','4'])}</div>`}
function wkGoalTxt(m,r){const g=num(m.wk);if(!g)return '';const a=r/4;return a>=g?` · 목표 주 ${g}회 ✔`:` · 목표 주 ${g}회 <b style="color:var(--r)">(${fmt(g-a)}회 부족)</b>`}

// 🥕 당근 비즈프로필 소식 초안
function carrotDraft(x){const t=x.t.replace(/^\[[^\]]+\]\s*/,'');return `[예천동] ${t}\n\n안녕하세요, 예천동 이웃 여러분 😊 ${CENTER}입니다.\n요즘 상담에서 이런 이야기를 자주 들어요.\n\n• 자세·움직임부터 먼저 확인하고\n• 무리하지 않는 강도에서 하나씩 쌓아 가요.\n\n사람마다 원인이 달라서, 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.\n궁금한 점은 채팅으로 편하게 물어봐 주세요!\n\n📍 예천동 ${CENTER} PT&헬스 서산점`}
PRO_ACT.carrotOpen=function(b){const x=ideaList()[+b.dataset.i];if(!x)return;MSG=[['당근 소식',carrotDraft(x)]];openM('🥕 당근 소식 초안',()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">당근 비즈프로필 소식</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg" style="white-space:pre-wrap">${h(MSG[0][1])}</pre></div><div class="note">당근 → 비즈프로필 → 소식 쓰기에 붙여 넣고 센터·운동 사진을 함께 올리세요. 동네 이웃에게 말하듯 짧게 쓰는 게 반응이 좋아요.</div>`)};
// 수업 시작·브리핑·회원 목록에 생일·취소 표시
const bdLeft=m=>{const d=bdNext(m);return d==null?null:-Math.round(daysSince(d))};
(()=>{const f=startSess;startSess=function(mid){const r=f.apply(this,arguments),m=mem(mid);if(m&&bdLeft(m)===0)setTimeout(()=>toast(`🎂 오늘 ${m.name} 회원 생일이에요! 축하 인사 잊지 마세요`),1400);return r}})();
function memMini(m){const o=[],b=bdLeft(m),n=nosOf(m,30).filter(x=>x.t!=='일정 변경').length;if(b!=null&&b<=7)o.push(`<span class="tag y">🎂 ${b===0?'오늘':b+'일 뒤'}</span>`);if(n>=2)o.push(`<span class="tag y">❌ ${n}</span>`);return o.length?' '+o.join(' '):''}

// 🙂 만족도 (0~10 · "주변에 추천할 마음"): 8회차·3개월마다 묻기 알림 · 6 이하면 상담 알림 · 월간 평균
const satOf=m=>{const a=m.sat||[];return a.length?a[a.length-1]:null};
function satBox(m){const x=satOf(m);return `<div class="fld" style="margin-top:8px"><label>🙂 만족도 <span class="sub">${x?`마지막 ${md(x.date)} · ${x.v}점`:'(0~10 · 회원님 답을 그대로 눌러요)'}</span></label><div class="chips">${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<button class="chip" style="min-width:34px;padding:6px 0" data-act="satSet" data-id="${m.id}" data-v="${v}">${v}</button>`).join('')}</div><div style="margin-top:4px"><button class="mini" data-act="satAsk" data-id="${m.id}">💬 만족도 묻는 문구</button></div>${satHist(m)}${x&&x.v<=6?`<div class="sub" style="margin-top:4px;color:var(--r)">${x.v}점 — 아쉬운 점을 직접 여쭤보고 수업에 반영해 주세요</div>`:''}</div>`}
function satAskMsg(m){const nm=nmA(m);return `${nm} 회원님, 늘 열심히 해 주셔서 감사해요 😊\n수업을 더 잘 맞춰 드리고 싶어서 짧게 여쭤봐요!\n\n1) 지금 수업을 주변 분께 추천하고 싶은 마음은 0~10점 중 몇 점인가요?\n2) 좋았던 점 한 가지, 아쉬웠던 점 한 가지만 알려 주세요.\n\n솔직하게 말씀해 주시면 바로 반영할게요 🙏`}
function satDue(m){const n=sessAsc(m.id).length,x=satOf(m);if(isLost(m)||isHold(m)||(lastD(m)??99)>21)return false;if(!x)return n>=8;return daysSince(x.date)>=90&&n>=8}
Object.assign(PRO_ACT,{
  satSet(b){const m=mem(b.dataset.id),v=+b.dataset.v;if(!m)return;const x=satOf(m);if(x&&x.date===today())x.v=v;else m.sat=(m.sat||[]).concat({date:today(),v});save();render();toast(`만족도 ${v}점 기록했어요`+(v<=6?' · 아쉬운 점을 꼭 여쭤봐 주세요':''))},
  satAsk(b){const m=mem(b.dataset.id);if(!m)return;MSG=[['만족도 묻기',satAskMsg(m)]];openM('🙂 만족도 묻기 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">만족도 묻는 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="satSent" data-id="${m.id}">보냈어요 (알림 30일 끄기)</button><div class="note">답이 오면 회원 요약 ‘만족도’에서 점수를 눌러 기록하세요. 수업 중에 직접 물어봐도 돼요.</div>`)},
  satSent(b){const m=mem(b.dataset.id);if(!m)return;m.satAsk=today();addCall(m,'기타','만족도 질문');closeM();render();toast('기록했어요')}});
function satAlert(m,o){const x=satOf(m);if(x&&x.v<=6&&daysSince(x.date)<=30&&!(m.calls||[]).some(c=>c.date>x.date))o.push(['r',`🙁 ${m.name} · 만족도 ${x.v}점 (${md(x.date)}) → 아쉬운 점 직접 여쭤보기`,m.id]);
  else if(satDue(m)&&!(m.satAsk&&daysSince(m.satAsk)<30))o.push(['y',`🙂 ${m.name} · 만족도 물어볼 때예요 (${sessAsc(m.id).length}회차)`,m.id,'sat:'+m.id])}


// 👋 신규 2주·4주 안부 (첫 수업 기준)
function onbMsg(m,k){const nm=nmA(m),n=sessAsc(m.id).length;return k==='w2'?`${nm} 회원님, 운동 시작하신 지 2주가 됐어요 👏 벌써 ${n}회 하셨네요!\n처음보다 몸이 조금 익숙해지셨나요? 불편한 곳이나 일정 고민이 있으면 편하게 말씀해 주세요.\n다음 수업도 지금 몸 상태에 맞춰 하나씩 쌓아 갈게요!`:`${nm} 회원님, 운동 시작하신 지 한 달이 됐어요 🎉 ${n}회 꾸준히 해 주셨어요!\n한 달 동안 처음과 비교해 좋아진 점이 있다면 알려 주세요. 다음 수업 때 기록도 함께 보여 드릴게요.\n앞으로도 무리하지 않게 차근차근 가요!`}
function onbAlert(m,o){const a=sessAsc(m.id);if(!a.length||isLost(m)||isHold(m))return;const d=daysSince(a[0].date);if(d>=12&&d<=18&&!m.w2&&a.length<=8)o.push(['y',`👋 ${m.name} · 시작 2주 안부 보낼 때예요 (눌러서 문구)`,m.id,'w2:'+m.id]);else if(d>=26&&d<=35&&!m.w4&&a.length<=14)o.push(['y',`🎉 ${m.name} · 시작 한 달 안부 보낼 때예요 (눌러서 문구)`,m.id,'w4:'+m.id])}
function onbOpen(k,id){const m=mem(id);if(!m)return;MSG=[[k==='w2'?'2주 안부':'한 달 안부',onbMsg(m,k)]];openM((k==='w2'?'👋 2주 안부 · ':'🎉 한 달 안부 · ')+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${MSG[0][0]}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="onbDone" data-k="${k}" data-id="${m.id}">보냈어요 (알림 끄기)</button>${k==='w4'?`<button class="btn o w" style="margin-top:8px" data-act="monImg" data-id="${m.id}">📷 한 달 기록 이미지</button>`:''}`)}
PRO_ACT.onbDone=function(b){const m=mem(b.dataset.id),k=b.dataset.k;if(!m)return;m[k]=today();addCall(m,'안부',k==='w2'?'시작 2주':'시작 한 달');closeM();render();toast('알림을 껐어요')};

// 🤔 재등록 고민 중: 다시 연락할 날 정하기 → 그날 알림 · 재등록 목록에 표시
const rrwOf=m=>{const x=m.rrw;if(!x||x.done)return null;if((m.renew||[]).some(r=>r.date>=x.date)||isLost(m))return null;return x};
function rrwMsg(m){const nm=nmA(m);return `${nm} 회원님, 안녕하세요 😊\n지난번 말씀 나눈 다음 일정은 편하게 생각해 보셨어요?\n궁금하신 점(횟수·요일·시간·금액)이 있으면 편하게 물어봐 주세요. 상황에 맞게 같이 맞춰 볼게요.\n어떤 결정이든 괜찮으니 편하실 때 답 주세요!`}
Object.assign(PRO_ACT,{
  rrwSet(b){const m=mem(b.dataset.id),d=+b.dataset.v;if(!m)return;m.rrw={date:today(),re:addDays(today(),d)};addCall(m,'재등록 안내','고민 중 · '+md(m.rrw.re)+' 다시 연락');save();closeM();render();toast(md(m.rrw.re)+'에 다시 알려 드릴게요')},
  rrwMsg(b){const m=mem(b.dataset.id);if(!m)return;MSG=[['고민 중 후속',rrwMsg(m)]];openM('🤔 재등록 후속 연락 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">후속 연락</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="rrwSent" data-id="${m.id}">보냈어요</button><div class="note">재촉보다 궁금한 점을 묻는 문구예요. 답을 받으면 [재등록 완료] 또는 [재등록 안 함]을 눌러 정리하세요.</div>`)},
  rrwSent(b){const m=mem(b.dataset.id),x=rrwOf(m);if(!x)return;x.done=today();addCall(m,'재등록 안내','고민 중 후속');closeM();render();toast('기록했어요')}});
function rrwAlert(m,o){const x=rrwOf(m);if(x&&x.re<=today())o.push(['y',`🤔 ${m.name} · 재등록 고민 중 (${md(x.date)} 상담) → 다시 연락할 날`,m.id,'rrw:'+m.id])}
const rrwBtns=m=>`<div class="sub" style="margin-top:8px">🤔 고민 중이세요? 다시 연락할 날: ${[[3,'3일 뒤'],[7,'1주 뒤'],[14,'2주 뒤']].map(([v,t])=>`<button class="mini" data-act="rrwSet" data-id="${m.id}" data-v="${v}">${t}</button>`).join(' ')}</div>`;

(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(/^w[24]:/.test(k))return onbOpen(k.slice(0,2),k.slice(3));if(k.startsWith('sat:'))return PRO_ACT.satAsk({dataset:{id:k.slice(4)}});if(k.startsWith('rrw:'))return PRO_ACT.rrwMsg({dataset:{id:k.slice(4)}});return f.apply(this,arguments)}})();

// 🔎 전체 수업 기록 검색 (회원 탭): 메모·좋았던 점·부위·운동·과제
function allSearch(q){q=(q||'').trim().toLowerCase();if(q.length<2)return '';const L=D.sessions.filter(s=>mem(s.mid)&&[s.note,s.good,s.pa,s.tnx,s.say,...(s.items||[]).map(i=>i.n+' '+(i.memo||'')),...(s.hw||[]).map(x=>x.n)].join(' ').toLowerCase().includes(q)).sort((a,b)=>-chrono(a,b));if(!L.length)return `<div class="note" style="margin-top:6px">수업 기록에는 ‘${h(q)}’가 없어요.</div>`;
  const by={};L.forEach(s=>by[s.mid]=(by[s.mid]||0)+1);return `<div class="bx" style="margin-top:8px">📝 수업 기록에 ‘${h(q)}’ ${L.length}회 · 회원 ${Object.keys(by).length}명: ${Object.keys(by).sort((a,b)=>by[b]-by[a]).slice(0,8).map(id=>`<a data-act="memOpen" data-id="${id}" style="text-decoration:underline;cursor:pointer">${h(mem(id).name)} ${by[id]}</a>`).join(' · ')}</div>${L.slice(0,8).map(sessLi).join('')}`}
// 만족도 묻기 알림이 3명 이상이면 1줄로 묶고 목록 창에서 하나씩
function satGrpOpen(){const L=D.members.filter(m=>satDue(m)&&!(m.satAsk&&daysSince(m.satAsk)<30));openM('🙂 만족도 물어볼 회원 '+L.length+'명',()=>`<div class="note">한 번에 다 보내지 말고 이번 주 수업 오는 회원부터 2~3명씩 물어보세요. 수업 중 직접 물어보고 점수만 눌러도 돼요.</div>${L.map(m=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${m.id}" style="cursor:pointer"><div class="nm">${h(m.name)}</div><div class="sub">${sessAsc(m.id).length}회차${satOf(m)?' · 지난 '+satOf(m).v+'점':''}</div></div><button class="mini" data-act="satAsk" data-id="${m.id}">💬 문구</button></div>`).join('')}`)}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k==='satg:')return satGrpOpen();return f.apply(this,arguments)}})();

// ⏰ 알림 미루기: 알림마다 [⏰ 7일] → 7일 동안 숨김 (동기화되는 fav에 저장) · 미룬 알림 다시 보기
const SNZ=()=>{D.fav=D.fav||{};return D.fav.__snz=D.fav.__snz||{}};
const alKey=a=>(a[3]||'')+'|'+(a[2]||'')+'|'+[...String(a[1])].slice(0,2).join('');
let ALRAW=null;
{const _al=alerts;alerts=function(){const all=_al.apply(this,arguments),S=SNZ(),t=today();Object.keys(S).forEach(k=>{if(S[k]<t)delete S[k]});ALRAW=all;const f=all.filter(a=>!(S[alKey(a)]>=t));ALRAW.nf=f.length;return f}}
const snzN=()=>ALRAW?ALRAW.length-ALRAW.nf:0;
Object.assign(PRO_ACT,{
  alSnz(b){const k=b.dataset.k;if(!k)return;SNZ()[k]=addDays(today(),7);save();render();toast('7일 동안 숨겼어요 (알림 아래 ‘미룬 알림’에서 다시 보기)')},
  alSnzClr(){D.fav.__snz={};save();render();toast('미룬 알림을 다시 보여요')}});

// 👤 회원 화면 맨 위: 이 회원에게 지금 걸린 알림만 모아 보기
function memTodo(m){const L=alerts().filter(a=>a[2]===m.id&&a[1].includes(m.name+' ·'));if(!L.length)return '';return `<div class="card" style="border:2px solid #ffd84d;margin-bottom:8px"><div class="nm">📌 ${h(nmA(m))} 회원 챙길 것 ${L.length}건</div>${L.map(a=>`<div class="bx ${a[0]}" ${a[3]?`data-act="alGrp" data-k="${a[3]}" style="cursor:pointer"`:''}>${h(a[1].replace(m.name+' · ',''))}</div>`).join('')}</div>`}

// 🙂 만족도 9~10점 → 소개 부탁·후기 요청 연결
const satHi=m=>{const x=satOf(m);return x&&x.v>=9&&daysSince(x.date)<=60};
function satHiAlert(m,o){if(!satHi(m)||isLost(m))return;const asked=(m.calls||[]).some(c=>c.t==='소개 부탁'&&daysSince(c.date)<=90);if(!asked&&!(m.shAsk&&daysSince(m.shAsk)<60))o.push(['y',`💚 ${m.name} · 만족도 ${satOf(m).v}점 → 소개 부탁·후기 요청하기 좋은 때`,m.id,'sh:'+m.id])}
function shOpen(id){const m=mem(id);if(!m)return;openM('💚 만족도 높은 회원 · '+m.name,()=>`<div class="note">만족을 직접 확인한 지금이 소개·후기를 부탁드리기 가장 자연스러운 때예요. 둘 중 하나만 골라 부탁하세요.</div><button class="btn w" style="margin-top:8px" data-act="refAskOpen" data-id="${m.id}">🎁 소개 부탁 문구</button><button class="btn o w" style="margin-top:8px" data-act="memOpen" data-id="${m.id}">⭐ 회원 화면에서 후기 요청</button><button class="btn o w" style="margin-top:8px" data-act="shLater" data-id="${m.id}">이번엔 넘기기 (60일 숨김)</button>`)}
PRO_ACT.shLater=function(b){const m=mem(b.dataset.id);if(!m)return;m.shAsk=today();save();closeM();render()};
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('sh:'))return shOpen(k.slice(3));return f.apply(this,arguments)}})();
(()=>{const f=PRO_ACT.satSet;PRO_ACT.satSet=function(b){const r=f.apply(this,arguments);if(+b.dataset.v>=9)setTimeout(()=>toast('💚 9~10점! 소개 부탁·후기 요청하기 좋은 때예요 (알림에 떠요)'),900);return r}})();
const satHist=m=>(m.sat||[]).length>1?`<div class="sub" style="margin-top:4px">지난 기록: ${m.sat.map(x=>md(x.date)+' '+x.v+'점').join(' → ')}</div>`:'';

// 📞 연락 공백: 30일 넘게 기록된 연락이 없는 활성 회원 (월말 정리)
const lastCall=m=>{const a=m.calls||[];return a.length?a.map(c=>c.date).sort().pop():null};
function noCallList(){return D.members.filter(m=>!isLost(m)&&!isHold(m)&&(lastD(m)??99)<=21&&sessAsc(m.id).length>=4).filter(m=>{const c=lastCall(m);return !c||daysSince(c)>30}).map(m=>({m}))}

// 🎓 시트 졸업 점검 보강: 앱에 직접 입력한 수업만 세기 + 데이터 정리 항목(마이너스·날짜·미래 날짜·등록 횟수)
const futSess=()=>D.sessions.filter(s=>s.date>today()&&mem(s.mid)&&!s.fok);
const appSess=d=>D.sessions.filter(s=>s.src!=='sheet'&&daysSince(s.date)>=0&&daysSince(s.date)<=d);
{const _g=gradAuto;gradAuto=function(){const A=_g.apply(this,arguments),R=appSess(14),days=new Set(R.map(s=>s.date)).size;
  A[1]=[days>=6,`최근 14일 앱에 직접 입력한 수업 ${R.length}회 · ${days}일 (6일 이상이면 통과 · 시트에서 가져온 기록은 빼고 셈)`,'이제 수업은 앱에만 입력하세요'];
  const neg=D.members.filter(m=>!cm(m)&&!isLost(m)&&remain(m)!=null&&remain(m)<0).length,od=oddDates().length,fu=futSess().length,nt=D.members.filter(m=>remain(m)==null&&sessAsc(m.id).length&&!isLost(m)).length;
  A.push([neg===0,neg?`남은 횟수가 마이너스인 회원 ${neg}명`:'남은 횟수 마이너스 회원 없음','🔔 알림 ‘마이너스 회원’ → ‘남은’ 칸 고치기']);
  A.push([nt===0,nt?`등록 횟수가 빈 회원 ${nt}명`:'모든 회원 등록 횟수 입력됨','🔔 알림 ‘등록 횟수 빈 회원’ → 한꺼번에 넣기']);
  A.push([od===0&&fu===0,(od||fu)?`날짜 확인 필요 ${od}건${fu?` · 미래 날짜 수업 ${fu}건`:''}`:'수업 날짜 이상 없음','🔔 알림 ‘날짜 확인’에서 고치기']);
  return A}}
PRO_ACT.gradGo=function(){D.ui.tab='set';render();setTimeout(()=>{const e=[...document.querySelectorAll('.nm')].find(x=>x.textContent.includes('구글 시트 졸업 점검'));if(e)e.scrollIntoView({block:'start'})},50)};
function futAlert(o){const L=futSess();if(L.length)o.push(['y',`📅 미래 날짜로 저장된 수업 ${L.length}건 · ${L.slice(0,3).map(s=>(mem(s.mid)||{}).name+' '+md(s.date)).join(', ')} → 날짜 확인 (눌러서 고치기)`,'','fut:'])}
// 💾 백업 파일 점검: 복원하지 않고 파일만 열어서 회원·수업·사진 수가 지금과 같은지 확인
document.addEventListener('change',e=>{const t=e.target;if(!t||t.id!=='bkchk'||!t.files||!t.files[0])return;const r=new FileReader();r.onload=()=>{let j=null;try{j=JSON.parse(r.result);if(j&&j.app==='nbf-one-backup')j=j.cls}catch(x){}
  if(!j||!Array.isArray(j.members)||!Array.isArray(j.sessions)){openM('💾 백업 파일 점검',()=>'<div class="bx r">수업노트 백업 파일이 아니거나 망가진 파일이에요. 설정 → [백업 파일 받기]로 새로 받아 주세요.</div>');return}
  const ph=Object.keys(j.ph||{}).length,cur=[D.members.length,D.sessions.length],ok=j.members.length===cur[0]&&j.sessions.length===cur[1];
  openM('💾 백업 파일 점검',()=>`<div class="bx ${ok?'g':'y'}">${ok?'✅ 이 백업 파일로 지금 기록을 그대로 되살릴 수 있어요.':'⚠ 지금 기록과 개수가 달라요. 최근 기록이 빠진 예전 파일일 수 있어요. 새로 받아 두세요.'}</div>${kv('받은 날',h((j.at||'').slice(0,10)||'-'))}${kv('회원',j.members.length+'명 (지금 '+cur[0]+'명)')}${kv('수업 기록',j.sessions.length+'회 (지금 '+cur[1]+'회)')}${kv('사진',ph+'장')}${kv('운동DB',((j.db||{}).ex||[]).length+'개')}<div class="note">복원은 하지 않았어요. 파일을 열어 보기만 했어요.</div>${ok?'<button class="btn w" style="margin-top:8px" data-act="bkOk">확인했어요 (졸업 점검에 체크)</button>':''}`)};r.readAsText(t.files[0])});
PRO_ACT.bkChk=function(){const i=$('#bkchk');if(i){i.value='';i.click()}};
PRO_ACT.bkOk=function(){const g=gradData();g.chk.rst=true;save();closeM();render();toast('졸업 점검에 체크했어요')};

// 📅 미래 날짜 수업 고치기: 오늘·어제로 한 번에 · 맞으면 [예정 수업이에요]
function futFix(){openM('📅 미래 날짜로 저장된 수업',()=>{const L=futSess().filter(s=>!s.fok);if(!L.length)return '<div class="empty">미래 날짜 수업이 없어요 👍</div>';return `<div class="note">수업 기록은 보통 수업한 날짜로 저장해요. 날짜를 잘못 고르셨다면 고쳐 주세요.</div>`+L.map(s=>{const m=mem(s.mid)||{name:'?'};return `<div class="card" style="margin-top:8px"><div class="nm">${h(m.name)} <span class="sub">${md(s.date)} · ${h(exSum(s))}</span></div><div class="row" style="margin-top:6px;gap:6px;flex-wrap:wrap"><button class="mini" data-act="futTo" data-id="${s.id}" data-d="0">오늘(${md(today())})로</button><button class="mini" data-act="futTo" data-id="${s.id}" data-d="-1">어제(${md(addDays(today(),-1))})로</button><button class="mini o" data-act="futOk" data-id="${s.id}">맞아요 (미리 만든 수업)</button></div></div>`}).join('')})}
Object.assign(PRO_ACT,{
  futTo(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;s.date=addDays(today(),+b.dataset.d);save();futFix();render();toast(md(s.date)+'로 바꿨어요')},
  futOk(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;s.fok=1;save();futFix();render()}});
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k==='fut:')return futFix();return f.apply(this,arguments)}})();

// 🧾 오늘 수업 마무리: 오늘 수업 중 빠진 기록(통증·KG·좋았던 점·과제) 모아 보기
function todayDone(){const L=D.sessions.filter(s=>s.date===today()&&mem(s.mid)&&s.items.length).map(s=>({s,miss:missingOf(s)}));if(!L.length)return '';const bad=L.filter(x=>x.miss.length);
  return `<div class="card"><div class="nm">🧾 오늘 수업 마무리 <span class="sub">${L.length}건 · ${bad.length?'빠진 기록 '+bad.length+'건':'✅ 모두 채움'}</span></div>${bad.map(x=>`<div class="li" data-act="open" data-id="${x.s.id}"><div class="grow"><div class="nm" style="font-size:14px">${h(mem(x.s.mid).name)}</div><div class="sub">${h(x.miss.slice(0,3).join(' · '))}${x.miss.length>3?' 외 '+(x.miss.length-3):''}</div></div><span class="sub">›</span></div>`).join('')}${bad.length?'<div class="note">퇴근 전에 한 번만 채우면 리포트·재등록 상담 숫자가 정확해져요.</div>':''}</div>`}

// 🎓 앱 입력 연속일 + 졸업 D-day
// ☁ 동기화 성공 시각 기록 → 2일 넘게 실패하면 알림 (폰 분실 대비)
{const _s=setSync;setSync=function(m){try{if(String(m).startsWith('☁ 동기화됨'))localStorage.setItem('nbfc_lastsync',String(Date.now()))}catch(e){}return _s.apply(this,arguments)}}
function syncAlert(o){try{if(!syncOn())return;const t=+localStorage.getItem('nbfc_lastsync')||0;if(!t){localStorage.setItem('nbfc_lastsync',String(Date.now()));return}const d=Math.floor((Date.now()-t)/864e5);if(d>=2)o.push(['r',`☁ 드라이브 동기화가 ${d}일째 안 됐어요 → 인터넷 연결 확인 후 설정 → PC·핸드폰 연동에서 [지금 동기화]`,''])}catch(e){}}
// 🧮 회원 요약: 남은 횟수 마이너스면 바로 고치는 칸
function negBox(m){const r=remain(m);if(cm(m)||r==null||r>=0)return '';return `<div class="bx r" style="margin-bottom:8px">🧮 등록 ${h(m.total)}회인데 벌써 ${sessAsc(m.id).length}회 진행해서 남은 횟수가 ${r}회로 나와요. 등록권 크기(10·20·30회권)를 넣으신 것 같아요.<div class="row" style="margin-top:6px;gap:6px;align-items:center"><span class="sub" style="white-space:nowrap">실제로 남은 횟수</span><input type="number" inputmode="numeric" placeholder="예: 3" data-neg="${m.id}" style="max-width:90px"><button class="mini" data-act="negSave" data-id="${m.id}">저장</button></div></div>`}
PRO_ACT.negSave=function(b){const m=mem(b.dataset.id),i=document.querySelector(`[data-neg="${b.dataset.id}"]`);if(!m||!i)return;const v=num(i.value);if(v==null||v<0){toast('남은 횟수를 숫자로 넣어 주세요');return}m.total=String(sessAsc(m.id).length+v);save();render();toast(`남은 ${v}회로 고쳤어요 (등록 ${m.total}회)`)};


// 📣 올린 글 기록: 블로그·인스타·플레이스·당근 → 월간 채널별 건수 · 7일 넘게 없으면 알림 · 주간 체크
const PCH=['블로그','인스타','플레이스','당근'];
const POSTS=()=>{D.fav=D.fav||{};return D.fav.__posts=D.fav.__posts||[]};
const postBtn=(ch,t)=>`<button class="btn o w" style="margin-top:8px" data-act="postLog" data-ch="${ch}" data-t="${h(String(t||'').slice(0,40))}">✅ ${ch}에 올렸어요 (기록)</button>`;
PRO_ACT.postLog=function(b){POSTS().push({date:today(),ch:b.dataset.ch,t:b.dataset.t||''});save();closeM();render();toast(b.dataset.ch+' 올린 글을 기록했어요 👍')};

function postOpen(){const I=ideaList();openM('📣 이번 주 홍보 글',()=>`<div class="note">하나만 골라 올리고 [올렸어요]를 눌러 주세요. 주 1개면 충분해요.</div>${I.slice(0,5).map((x,i)=>`<div class="card" style="margin-top:8px"><div class="nm" style="font-size:14px">${h(x.t)}</div><div class="sub">${h(x.w)}</div>${x.t.startsWith('회원 사례')?'':`<button class="mini" data-act="placeOpen" data-i="${i}">📍 플레이스</button> <button class="mini" data-act="carrotOpen" data-i="${i}">🥕 당근</button>`}</div>`).join('')}<div class="fld" style="margin-top:10px"><label>앱 밖에서 직접 올렸다면</label><div class="chips">${PCH.map(c=>`<button class="chip" data-act="postLog" data-ch="${c}">+ ${c}</button>`).join('')}</div></div>`)}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k==='post:')return postOpen();return f.apply(this,arguments)}})();

// 📷 인스타 캡션 (사례 카드와 함께 · 과장 표현 없이)
function instaCap(m){const P=report(m),g=m.goal||'퍼스널트레이닝',T=tg(m).b.slice(0,2),L=[`${anonOf(m)}의 ${P.weeks||''}주 기록 📒`,''];if(T.length)L.push(`처음엔 ${T.join('·')} 경향이 있었어요.`);L.push(`매 수업 전·후 불편감 점수와 운동량을 기록하면서 단계별로 진행했어요.`);
  if(P.p0!=null&&P.p1!=null&&P.p1<P.p0)L.push(`불편감 점수 처음 ${fmt(P.p0)} → 최근 ${fmt(P.p1)} (회원님이 느끼는 정도)`);if(P.vp>0)L.push(`회당 운동량 +${Math.round(P.vp*100)}%`);
  L.push('','사람마다 원인과 속도는 달라요. 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.','',`📍 서산 예천동 ${CENTER} PT&헬스 서산점`,`#서산PT #예천동PT #서산헬스 #서산체형교정 #${String(g).replace(/\s/g,'')}`);return L.join('\n')}
(()=>{const f=PRO_ACT.caseImg;PRO_ACT.caseImg=function(b){const r=f.apply(this,arguments),m=mem(b.dataset.id);if(m){const mb=$('#mb');if(mb){MSG=[['인스타 캡션',instaCap(m)]];mb.insertAdjacentHTML('beforeend',`<div class="card" style="margin-top:8px"><div class="row"><div class="nm grow" style="font-size:14px">인스타 캡션</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg" style="white-space:pre-wrap">${h(MSG[0][1])}</pre></div>${postBtn('인스타','사례 카드')}`)}}return r}})();
(()=>{for(const [k,ch] of [['placeOpen','플레이스'],['carrotOpen','당근'],['blogOpen','블로그']]){const f=PRO_ACT[k];PRO_ACT[k]=function(b){const r=f.apply(this,arguments),mb=$('#mb');if(mb&&!mb.querySelector('[data-act="postLog"]'))mb.insertAdjacentHTML('beforeend',postBtn(ch,(MSG[0]||[])[1]?String(MSG[0][1]).split('\n')[0]:''));return r}}})();

// 🎯 주간 수업 목표 · 💰 수업 매출(추정)
const wkStart=()=>{const d=new Date(today()),w=(d.getDay()+6)%7;return addDays(today(),-w)};
function wkLine(){const g=num((D.cfg||{}).goalWeek);const n=D.sessions.filter(s=>s.date>=wkStart()&&s.date<=today()&&mem(s.mid)).length;return g?`<div class="sub" style="margin-top:4px">🗓 이번 주 수업 ${n}/${g}회${n>=g?' ✅':''}</div>`:''}


// ✅ 이번 주 운영 체크 (월요일 기준 · 기록으로 자동 체크)


// 🔄 재평가 일정 잡기: 문구 + 예정일 → 예정일 전까진 재평가 알림 숨기고, 당일엔 '오늘 재평가' 알림
const revPlanned=m=>!!(m&&m.revPlan&&m.revPlan>=addDays(today(),-1)&&!(lastRev(m)&&lastRev(m)>=addDays(m.revPlan,-14)));
function revPlanMsg(m,d){const nm=nmA(m);return `${nm} 회원님, ${md(d)} 수업 때는 처음과 비교하는 재평가(자세·움직임 체크)를 해요 📋\n그동안 얼마나 달라졌는지 숫자로 보여 드릴게요.\n편한 옷으로 오시고, 요즘 불편한 곳이 있으면 미리 알려 주세요!`}
function revPlanOpen(id){const m=mem(id);if(!m)return;openM('🔄 재평가 일정 · '+m.name,()=>`<div class="note">재평가할 수업 날짜를 고르면, 그날 알림이 뜨고 그 전까지 ‘재평가 할 차례’ 알림은 숨겨요.</div><div class="chips" style="margin-top:8px">${[0,1,2,3,7].map(d=>`<button class="chip" data-act="revPlanSet" data-id="${m.id}" data-v="${d}">${d===0?'오늘':md(addDays(today(),d))}</button>`).join('')}</div><input type="date" id="rpDate" style="margin-top:6px"><button class="btn w" style="margin-top:8px" data-act="revPlanSet" data-id="${m.id}" data-v="x">고른 날짜로</button>`)}
Object.assign(PRO_ACT,{
  revPlanSet(b){const m=mem(b.dataset.id);if(!m)return;const d=b.dataset.v==='x'?(($('#rpDate')||{}).value||''):addDays(today(),+b.dataset.v);if(!d){toast('날짜를 골라 주세요');return}m.revPlan=d;save();MSG=[['재평가 안내',revPlanMsg(m,d)]];
    openM('🔄 재평가 안내 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">재평가 안내 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="mclose">닫기</button>`);render()}});
function revPlanAlert(m,o){if(m.revPlan===today()&&!(lastRev(m)===today()))o.push(['r',`🔄 ${m.name} · 오늘 재평가 예정이에요 (재평가 비교 탭)`,m.id])}

// 📌 고정 메모: 수업·브리핑 맨 위에 늘 보이는 한 줄 (예: 왼무릎 수술 2023 · 깊은 굴곡 피하기)
const pinBox=m=>`<div class="fld" style="margin-bottom:8px"><label>📌 고정 메모 <span class="sub">(수업 화면·브리핑 맨 위에 늘 보여요)</span></label>${inp(m,'memo',{ph:'예: 왼무릎 수술(2023) · 깊은 무릎 굽힘 피하기'})}</div>`;

// 🗓 출석 8주 표: 주별 횟수 칸
function attGrid(m){const a=sessAsc(m.id);if(a.length<2)return '';const ws=wkStart(),W=[];for(let i=7;i>=0;i--){const s=addDays(ws,-7*i),e=addDays(s,6);W.push({s,n:a.filter(x=>x.date>=s&&x.date<=e).length})}const g=num(m.wk)||0;
  return `<div class="sub" style="margin-top:6px">🗓 최근 8주 출석</div><div style="display:flex;gap:3px;margin-top:3px">${W.map(w=>`<div title="${md(w.s)}~" style="flex:1;text-align:center;border-radius:4px;padding:3px 0;font-size:12px;background:${w.n===0?'#eee':g&&w.n>=g?'#6aa17a':'#bcd3c3'};color:${w.n===0?'#999':'#123'}">${w.n}</div>`).join('')}</div><div style="display:flex;gap:3px">${W.map((w,i)=>`<div style="flex:1;text-align:center;font-size:10px;color:#999">${i===7?'이번 주':md(w.s)}</div>`).join('')}</div>`}

// 🎯 목표 달성 기록 → 축하 문구
function goalDoneBox(m){if(!m.goalTxt)return '';const d=m.goalDone;return `<div class="sub" style="margin-top:6px">🎯 목표: ${h(m.goalTxt)} ${d?`<b style="color:#2e7d32">✔ 달성 (${md(d)})</b>`:`<button class="mini" data-act="goalDone" data-id="${m.id}">달성했어요 🎉</button>`}</div>`}
PRO_ACT.goalDone=function(b){const m=mem(b.dataset.id);if(!m)return;m.goalDone=today();save();const nm=nmA(m);MSG=[['목표 달성 축하',`${nm} 회원님, 축하드려요! 🎉\n처음에 정한 목표 ‘${m.goalTxt}’를 해내셨어요.\n꾸준히 와 주신 덕분이에요. 이제 다음 목표를 같이 정해 볼까요?`]];openM('🎉 목표 달성 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">축하 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn o w" data-act="caseImg" data-id="${m.id}">📷 기록 카드 이미지</button><button class="btn o w" style="margin-top:8px" data-act="refAskOpen" data-id="${m.id}">🎁 소개 부탁 문구</button><div class="note">⚡브리핑의 🎯 버튼에서 다음 목표를 새로 적을 수 있어요.</div>`);render()};

// 📞 다시 연락할 날: 연락 기록에서 날짜 정해 두면 그날 알림
function callNextBox(m){const n=m.callNext;return `<div class="sub" style="margin-top:4px">📅 다시 연락할 날: ${n?`<b>${md(n)}</b> <button class="mini" data-act="callNextClr" data-id="${m.id}">지우기</button>`:[[3,'3일 뒤'],[7,'1주 뒤'],[30,'한 달 뒤']].map(([v,t])=>`<button class="mini" data-act="callNextSet" data-id="${m.id}" data-v="${v}">${t}</button>`).join(' ')}</div>`}
Object.assign(PRO_ACT,{callNextSet(b){const m=mem(b.dataset.id);if(!m)return;m.callNext=addDays(today(),+b.dataset.v);save();render();toast(md(m.callNext)+'에 알려 드릴게요')},callNextClr(b){const m=mem(b.dataset.id);if(!m)return;m.callNext='';save();render()}});
function callNextAlert(m,o){if(m.callNext&&m.callNext<=today())o.push(['y',`📅 ${m.name} · 다시 연락하기로 한 날 (${md(m.callNext)})`,m.id,'cn:'+m.id])}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('cn:')){const m=mem(k.slice(3));if(m){m.callNext='';save();A.memOpen({dataset:{id:m.id}});toast('연락한 뒤 연락 기록에 남겨 주세요')}return}return f.apply(this,arguments)}})();

// 🔢 회원 화면 핵심 숫자 한 줄
function keyBar(m){const n=sessAsc(m.id).length,r=remain(m),x=satOf(m),s=stgOf(m),a=sessAsc(m.id),c4=a.filter(q=>daysSince(q.date)<28).length;
  const it=[[`${n}회`,'진행'],[r==null?'-':r<0?'확인':r+'회','남은'],[fmt(c4/4),'주 평균']].concat(x?[[x.v+'점','만족도']]:[],s?[[String(STG2.indexOf(s.s)+1)+'단계','단계']]:[]),G=gainF(m);
  return `<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">${it.map(([v,l])=>`<div style="flex:1;background:#fff;border-radius:8px;padding:6px 2px;text-align:center"><div style="font-weight:800;font-size:15px">${v}</div><div style="font-size:11px;color:#888">${l}</div></div>`).join('')}${G.length?`<button class="kgn" data-act="msub" data-v="rep" aria-label="성과 리포트 보기">${G.map(g=>`<span><small>${h(g.l)}</small><b>${g.a} → ${g.b}</b></span>`).join('')}</button>`:''}</div>`}
// 처음보다 좋아진 것만 (불편감 · 3번 이상 한 운동의 무게). 나빠진 것은 🔒 나만 보기에만
function gainF(m){const o=dpGain(m).map(x=>({k:'p',l:`😊 ${x.w}님 불편감`,a:fmt(x.a),b:fmt(x.b)+'점'})),p=dpSplit(m)?null:painSpan(m.id);if(p&&p.b<p.a)o.push({k:'p',l:'😊 불편감',a:fmt(p.a),b:fmt(p.b)+'점'});if(duoNames(m))return o.concat(duoGain(m)).slice(0,3);const g=exStats(m,true);
  Object.keys(g).map(n=>{const a=g[n].filter(r=>r.i.sec==='본운동'&&!isOdd(r.i));return a.length>=3?{n,c:a.length,a:kgNum(a[0].i),b:kgNum(a[a.length-1].i)}:null}).filter(x=>x&&x.a<500&&x.b<500&&(isAst(x.n)?x.b<x.a:x.b>x.a)).sort((x,y)=>y.c-x.c).slice(0,2).forEach(x=>o.push({k:'k',l:'💪 '+x.n+(isAst(x.n)?' (도움 무게)':''),a:fmt(x.a),b:fmt(x.b)+'kg'}));
  if(o.length<3)Object.keys(g).map(n=>{const a=g[n].filter(r=>r.i.sec==='본운동'&&num(r.i.reps)>0&&!isOdd(r.i)),k=kgNum((a[a.length-1]||{}).i||{}),b=a.filter(r=>kgNum(r.i)===k),e=r=>lrOf(r.i)||num(r.i.reps);return b.length>=3&&k<500&&kgNum(a[0].i)===k&&e(b[b.length-1])>e(b[0])?{n,k,c:b.length,a:e(b[0]),b:e(b[b.length-1])}:null}).filter(Boolean).sort((x,y)=>y.c-x.c).slice(0,3-o.length).forEach(x=>o.push({k:'r',l:`💪 ${x.n} ${fmt(x.k)}kg`,a:fmt(x.a),b:fmt(x.b)+'회'}));return o.slice(0,3)}
{const st=document.createElement('style');st.textContent='.kgn{flex:1 0 100%;display:grid;gap:2px;margin-top:4px;padding:8px 10px;border:0;border-radius:10px;background:#e6f4f1;color:var(--t);font:inherit;text-align:left;cursor:pointer}.kgn span{display:flex;gap:8px;align-items:baseline}.kgn small{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.5px}.kgn b{flex:none;font-size:14px;color:var(--b)}';document.head.appendChild(st)}
PRO_ACT.revPlanO=function(b){revPlanOpen(b.dataset.id)};
// 정렬: 만족도 낮은 순 · 연락 오래된 순
(()=>{const f=memSorted;memSorted=function(){const L=f.apply(this,arguments),k=D.ui.msort||'';if(k==='sat')return L.slice().sort((a,b)=>((satOf(a)||{v:99}).v)-((satOf(b)||{v:99}).v));if(k==='call')return L.slice().sort((a,b)=>(lastCall(a)||'0').localeCompare(lastCall(b)||'0'));return L}})();

// 🧰 운영 도구 (설정): 홍보 문구 점검 · 리뷰 답글 · 휴무 공지 · 가격 문의 답장 · 월간 정리 복사
const BADW=[['완치','좋아지는 데 도움'],['치료','관리'],['통증 소멸','불편감 관리'],['통증이 사라','불편감이 줄어'],['통증 제로','불편감 관리'],['100%','꾸준히 하면'],['무조건','대부분'],['보장','함께 목표로'],['확실히 낫','좋아지도록 돕'],['즉시 효과','차근차근 변화'],['부작용 없','무리 없는 범위에서'],['1위',''],['최고의',''],['디스크 치료','허리 불편감 관리 운동'],['교정해 드립니다','바른 자세를 함께 만들어 가요'],['병원 안 가도','의료진 상담과 함께']];
function badCheck(t){t=String(t||'');return BADW.filter(([w])=>t.includes(w))}
function badWarn(t){const L=badCheck(t);return L.length?`<div class="bx r" style="margin-top:8px">⚠ 과장으로 보일 수 있는 표현: ${L.map(([w,s])=>`‘${h(w)}’${s?` → ‘${h(s)}’`:' → 빼기'}`).join(' · ')}</div>`:''}
let TOOL={k:'',txt:'',rv:'',star:'5',off:'',offTo:'',why:'센터 휴무'};
function toolsCard(){return `<div class="card"><div class="nm">🧰 운영 도구</div><div class="grid g2" style="margin-top:8px"><button class="btn o" data-act="toolO" data-k="bad">📝 홍보 문구 점검</button><button class="btn o" data-act="toolO" data-k="rv">⭐ 리뷰 답글</button><button class="btn o" data-act="toolO" data-k="off">📢 휴무·공지 문구</button><button class="btn o" data-act="toolO" data-k="price">💬 가격 문의 답장</button><button class="btn o" data-act="toolO" data-k="mon">📋 이번 달 정리 복사</button><button class="btn o" data-act="toolO" data-k="holi">🎊 명절·새해 인사</button><button class="btn o" data-act="toolO" data-k="tag">#️⃣ 해시태그 세트</button><button class="btn o" data-act="toolO" data-k="week">📋 지난주 정리 복사</button><button class="btn o" data-act="toolO" data-k="chk">🧹 데이터 점검</button><button class="btn o" data-act="toolO" data-k="year">📅 연말 결산</button><button class="btn o" data-act="toolO" data-k="yg">🎯 새해 목표</button><button class="btn o" data-act="toolO" data-k="jan">🎉 1월 이벤트 문구</button><button class="btn o" data-act="toolO" data-k="back">💤 새해 복귀 문구</button><button class="btn o" data-act="toolO" data-k="refc">🎁 소개 부탁하기 좋은 회원</button><button class="btn o" data-act="toolO" data-k="rvs">⭐ 받은 후기 모음</button><button class="btn o" data-act="toolO" data-k="oc">🔓 오픈·마감 체크</button><button class="btn o" data-act="toolO" data-k="eq">🔧 장비 점검</button><button class="btn o" data-act="toolO" data-k="story">📷 이번 주 스토리 문구</button><button class="btn o" data-act="toolO" data-k="roster">📋 활동 회원 명단</button><button class="btn o" data-act="toolO" data-k="calc">🧮 할인 계산·견적</button><button class="btn o" data-act="toolO" data-k="oldl">🧹 오래된 상담 정리</button><button class="btn o" data-act="toolO" data-k="day">☀ 오늘 한눈에</button><button class="btn o" data-act="toolO" data-k="nxw">🗓 앞으로 7일 예약</button><button class="btn o" data-act="toolO" data-k="offd">🏖 휴무일</button><button class="btn o" data-act="rosterCsv">📤 회원 명단 CSV</button><button class="btn o" data-act="toolO" data-k="ttl">✍ 블로그 제목 만들기</button><button class="btn o" data-act="toolO" data-k="ex">🏋 많이 쓰는 운동 TOP</button><button class="btn o" data-act="toolO" data-k="ends">📆 3주 안에 끝나는 회원</button><button class="btn o" data-act="toolO" data-k="grow">📈 이달 성장 기록 글</button><button class="btn o" data-act="toolO" data-k="mvp">🏅 이달 꾸준왕 글</button><button class="btn o" data-act="toolO" data-k="todo">🗒 센터 할 일</button><button class="btn o" data-act="toolO" data-k="tpl">💬 내 문구</button><button class="btn o" data-act="toolO" data-k="calls">📞 오늘 연락할 사람</button><button class="btn o" data-act="toolO" data-k="old">💤 90일 미방문 정리</button><button class="btn o" data-act="darkTog">🌙 어두운 화면 ${(D.cfg||{}).dark?'끄기':'켜기'}</button><button class="btn o" data-act="bigTog">🔠 큰 글씨 ${(+cmf().fs||0)>0?'끄기':'켜기'}</button></div></div>`}
function toolHtml(){const k=TOOL.k;
  
  
  
  
  
  
  
  
  
  
  
  if(k==='yg')return ygHtml();
  
  
  
  
  if(k==='story'||k==='roster'){const t=k==='story'?storyText():rosterText();MSG=[[k,t]];return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${k==='story'?'스토리 문구':'활동 회원 명단'}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>`}
  
  if(k==='nxw')return nxwHtml();
  if(k==='offd')return offdHtml();
  if(k==='day'){MSG=[['오늘 한눈에',dayText()]];return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">오늘 한눈에</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div>`}
  if(k==='ex')return exTopHtml();
  if(k==='grow')return growHtml();
  if(k==='mvp')return mvpHtml();
  if(k==='tpl')return tplHtml();
  
  
  if(k==='week'){MSG=[['지난주 정리',weekText()]];return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">지난주 정리</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div>`}
  if(k==='chk'){const L=dataCheck();const G={};L.forEach(x=>(G[x[0]]=G[x[0]]||[]).push(x));return L.length?`<div class="note">확인해 볼 만한 것 ${L.length}건이에요. 시트에서 옮겨 온 옛 기록이면 그대로 두셔도 돼요.</div>`+Object.entries(G).map(([t,a])=>`<details class="card"><summary class="nm" style="font-size:14px">${t} ${a.length}건</summary>`+a.map(([t,v,id])=>`<div class="li" ${id?`data-act="memOpen" data-id="${id}"`:''}><div class="grow"><div class="sub">${h(v)}</div></div>${id?'<span class="sub">›</span>':''}</div>`).join('')+'</details>').join(''):'<div class="empty">이상한 데이터가 없어요 👍</div>'}
  
  
  
  return ''}




Object.assign(PRO_ACT,{
  toolO(b){TOOL.k=b.dataset.k;openM({week:'📋 지난주 정리',chk:'🧹 데이터 점검',tpl:'💬 내 문구',grow:'📈 이달 성장 기록',mvp:'🏅 이달 꾸준왕',ex:'🏋 많이 쓰는 운동 TOP',nxw:'🗓 앞으로 7일 예약',offd:'🏖 휴무일',day:'☀ 오늘 한눈에',roster:'📋 활동 회원 명단',yg:'🎯 새해 목표',stor:'💾 저장 공간 점검',vcf:'📇 회원 연락처 저장 파일',heat:'🔥 요일·시간대 수업 표',wtl:'⚖ 체중 변화 모아 보기',find:'🔍 기능 찾기',say:'💬 회원이 한 말 모음',priv:'🔐 개인정보 정리',errs:'🐞 오류 기록',allnews:'📜 전체 기능 목록'}[TOOL.k],toolHtml)},
  });
// 초안 창에 자동 표현 점검
(()=>{for(const k of ['placeOpen','carrotOpen','blogOpen']){const f=PRO_ACT[k];PRO_ACT[k]=function(b){const r=f.apply(this,arguments),mb=$('#mb'),pre=mb&&mb.querySelector('pre.msg');if(pre)pre.insertAdjacentHTML('afterend',badWarn(pre.textContent));return r}}})();

// ⏰ 시간대별 수업 (앱에서 시작한 수업 기준)


// 🎯 재등록률 목표 설정 (기본 70%)

// 🧪 체험 당일 체크리스트
const TRC=['건강 문진(PAR-Q)·통증·수술 이력','개인정보·사진 동의','자세·움직임 평가','체험 운동 3~4개 (통증 없는 범위)','결과 설명 + 12주 진행 단계','등록 안내·가격 (부담 주지 않기)','다음 연락일 정하기'];
function trialChk(id){const l=LEADS().find(x=>x.id===id);if(!l)return;l.tc=l.tc||{};openM('🧪 체험 당일 체크 · '+l.name,()=>`${TRC.map((t,i)=>`<label class="row" style="margin-top:8px;font-size:14px;align-items:flex-start"><input type="checkbox" data-act="trTick" data-id="${l.id}" data-i="${i}" ${l.tc[i]?'checked':''} style="width:22px;height:22px;margin-right:8px"><span class="grow">${h(t)}</span></label>`).join('')}<div class="note">수술 후·만성질환·임신 중이면 의료진 소견을 먼저 확인해 주세요.</div><button class="btn o w" style="margin-top:8px" data-act="leadEdit" data-id="${l.id}">상담 기록 열기</button>`)}
PRO_ACT.trTick=function(b){const l=LEADS().find(x=>x.id===b.dataset.id);if(!l)return;l.tc=l.tc||{};l.tc[b.dataset.i]=!!b.checked;save()};
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('ltr:'))return trialChk(k.slice(4));return f.apply(this,arguments)}})();

// ⚡ 알림 계산을 화면 한 번 그리는 동안 재사용 (여러 카드가 alerts()를 부름)
{const _a=alerts;let C=null;alerts=function(){if(C&&C.sac===SAC&&SAC)return C.r.slice();const r=_a.apply(this,arguments);sessAsc('');C={sac:SAC,r};return r.slice()}}

// 🗑 삭제 복구: 수업·회원 삭제 직전 이 기기에 30일 보관 (사진은 복구 안 됨)
const GOX=new Set(); // 일부러 없앤 것(합치기·부위 지우기) — 🛟 없어진 기록에 안 넣음
const TRK='nbfc_trash';const TRASH=()=>{try{return JSON.parse(localStorage.getItem(TRK))||[]}catch(e){return []}};
const trashSave=a=>{try{localStorage.setItem(TRK,JSON.stringify(a.filter(x=>Date.now()-x.at<30*864e5).slice(-30)))}catch(e){}};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-act="delSess"],[data-act="delMem"]');if(!b)return;const a=TRASH();
  if(b.dataset.act==='delSess'){const s=D.sessions.find(x=>x.id===b.dataset.id);if(s)a.push({at:Date.now(),k:'s',s:JSON.parse(JSON.stringify(s)),nm:(mem(s.mid)||{}).name||''})}
  else{const m=mem(b.dataset.id);if(m)a.push({at:Date.now(),k:'m',m:JSON.parse(JSON.stringify(m)),ss:JSON.parse(JSON.stringify(D.sessions.filter(x=>x.mid===m.id)))})}trashSave(a)},true);
function trashList(){return TRASH().map((x,i)=>Object.assign({i},x)).filter(x=>x.k==='s'?!D.sessions.some(y=>y.id===x.s.id):!mem(x.m.id)).reverse()}
function trashCard(){const L=trashList();if(!L.length)return '';return `<details class="card"><summary class="nm">🗑 최근 삭제한 기록 <span class="sub">${L.length}건 · 30일 보관</span></summary>${L.map(x=>`<div class="li" style="cursor:default"><div class="grow"><div class="nm" style="font-size:14px">${x.k==='s'?`${h(x.nm)} · ${md(x.s.date)} 수업`:`👤 ${h(x.m.name)} 회원 (수업 ${x.ss.length}회)`}</div><div class="sub">${new Date(x.at).toLocaleDateString()} 삭제</div></div><button class="mini" data-act="trashRe" data-i="${x.i}">되살리기</button></div>`).join('')}<div class="note">이 기기에서 지운 것만 보여요. 사진은 되살아나지 않아요.</div></details>`}
PRO_ACT.trashRe=function(b){const a=TRASH(),x=a[+b.dataset.i];if(!x)return;if(x.k==='s'){if(!D.sessions.some(y=>y.id===x.s.id))D.sessions.push(Object.assign(x.s,{ph:[]}))}else{if(!mem(x.m.id))D.members.push(Object.assign(x.m,{ph:[]}));x.ss.forEach(s=>{if(!D.sessions.some(y=>y.id===s.id))D.sessions.push(Object.assign(s,{ph:[]}))})}a.splice(+b.dataset.i,1);trashSave(a);save();render();toast('되살렸어요')};

// 🔕 알림 종류 끄기 (설정): 필요 없는 알림 묶음은 꺼 두기
const ALT=[['📣','홍보 글'],['🙂','만족도 묻기'],['🔄','재평가'],['➕','신규 운동 대기'],['🎂','생일'],['🪜','단계 점검'],['📨','수업 정리 안 보냄'],['💾','백업']];
const altOff=()=>((D.cfg||{}).altOff)||[];
{const _a=alerts;alerts=function(){const off=altOff();const r=_a.apply(this,arguments);return off.length?r.filter(a=>!off.some(e=>String(a[1]).startsWith(e))):r}}
function altCard(){const off=altOff();return `<div class="card"><div class="nm">🔕 알림 종류 끄기</div><div class="note">필요 없는 알림만 꺼 두세요. 마이너스 회원·재등록·결석 같은 중요한 알림은 끌 수 없어요.</div><div class="chips" style="margin-top:6px">${ALT.map(([e,t])=>`<button class="chip ${off.includes(e)?'':'on'}" data-act="altTog" data-v="${e}">${e} ${t} ${off.includes(e)?'꺼짐':'켜짐'}</button>`).join('')}</div></div>`}
PRO_ACT.altTog=function(b){const v=b.dataset.v,o=altOff();D.cfg.altOff=o.includes(v)?o.filter(x=>x!==v):o.concat(v);save();render()};

// 🆕 새 기능 카드: 최근 8개만, 나머지는 더 보기
{const _n=newsCard;newsCard=function(){const t=_n.apply(this,arguments);if(!t||NEWS.length<=8)return t;const all=NEWS.slice();try{NEWS.splice(8);const r=_n.apply(this,arguments);return r.replace('</summary>',`</summary><div class="note">최근 8가지만 보여요 (전체 ${all.length}가지는 설정 → 사용 안내)</div>`)}finally{NEWS.splice(0,NEWS.length,...all)}}}

// 🗓 등록 100일·1주년 알림 + 문구
function annivOf(m){const f=(sessAsc(m.id)[0]||{}).date;if(!f||isLost(m))return null;for(const [d,t] of [[100,'함께한 지 100일'],[365,'함께한 지 1년'],[730,'함께한 지 2년']]){const day=addDays(f,d),left=-Math.round(daysSince(day));if(left<=2&&left>=-3)return {d,t,day}}return null}
function annivAlert(m,o){const x=annivOf(m);if(x&&!(m.anv||[]).includes(x.d)&&(lastD(m)??99)<=45)o.push(['y',`🗓 ${m.name} · ${x.t} (${md(x.day)}) → 축하 문구`,m.id,'anv:'+m.id])}
function annivOpen(id){const m=mem(id),x=m&&annivOf(m);if(!x)return;const nm=nmA(m),n=sessAsc(m.id).length;MSG=[['기념일',`${nm} 회원님, 오늘로 저희와 ${x.t.replace('함께한 지 ','')}째예요 🎉\n그동안 ${n}회 함께 운동했어요. 꾸준히 와 주셔서 정말 감사해요.\n앞으로도 몸 편하게, 목표까지 옆에서 잘 챙길게요!`]];openM('🗓 '+x.t+' · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">축하 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="anvDone" data-id="${m.id}" data-d="${x.d}">보냈어요 (알림 끄기)</button><button class="btn o w" style="margin-top:8px" data-act="caseImg" data-id="${m.id}">📷 기록 카드 이미지</button>`)}
PRO_ACT.anvDone=function(b){const m=mem(b.dataset.id);if(!m)return;m.anv=(m.anv||[]).concat(+b.dataset.d);addCall(m,'안부','기념일 축하');closeM();render();toast('알림을 껐어요')};
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('anv:'))return annivOpen(k.slice(4));return f.apply(this,arguments)}})();

// 📋 회원 요약: 자주 안 쓰는 관리 칸(생일·취소·만족도·주 목표)은 접어 두기
function mgWrap(m,html){const L=[];if(m.bd)L.push('🎂 '+m.bd);if(m.wk)L.push('주 '+m.wk+'회');const x=satOf(m);if(x)L.push('🙂 '+x.v+'점');const n=nosOf(m,30).length;if(n)L.push('❌ '+n);return `<details style="margin-top:8px" ${D.ui.mgOpen?'open':''} data-mg="1"><summary class="sub" style="cursor:pointer">📋 관리 기록 (주 목표·취소·만족도·생일)${L.length?' · '+L.join(' · '):''}</summary>${html}</details>`}
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.mg)D.ui.mgOpen=t.open},true);

// 🔎 기록 검색: 회원 고정 메모·목표도 함께
{const _s=allSearch;allSearch=function(q){const r=_s.apply(this,arguments);const qq=(q||'').trim().toLowerCase();if(qq.length<2)return r;const M=D.members.filter(m=>[m.memo,m.goalTxt,(m.nos||[]).map(x=>x.t).join(' ')].join(' ').toLowerCase().includes(qq));return (M.length?`<div class="bx" style="margin-top:8px">👤 메모·목표에 ‘${h(qq)}’: ${M.map(m=>`<a data-act="memOpen" data-id="${m.id}" style="text-decoration:underline;cursor:pointer">${h(m.name)}</a>`).join(' · ')}</div>`:'')+r}}

// 🎊 명절·새해 인사 (운영 도구)


// 🔁 재등록 고민 이유별 답 (상담 준비)
const RRQ=[['💰 가격이 부담돼요','부담되실 수 있어요. 주 2회 대신 주 1회+홈 과제로 횟수를 줄이거나, 지금 단계에 꼭 필요한 횟수만 먼저 정해 볼 수도 있어요. 지금까지 기록(통증·운동량 변화)을 보고 어떤 방식이 맞을지 같이 정해요.'],['⏰ 시간이 안 맞아요','요즘 가장 편한 요일·시간대를 알려 주시면 그 시간 위주로 다시 맞춰 볼게요. 바쁜 주엔 1회만 하고 홈 과제로 이어 가는 방법도 있어요.'],['🤔 효과가 잘 모르겠어요','그렇게 느끼실 수 있어요. 처음 재평가와 지금을 숫자로 같이 비교해 볼게요. 좋아진 부분과 아직 남은 부분을 나눠서, 다음 12주는 남은 부분에 집중하는 계획을 보여 드릴게요.'],['💪 이제 혼자 해 볼게요','좋아요! 혼자 하실 때 꼭 지킬 3가지와 루틴을 정리해 드릴게요. 한 달에 1~2번 점검 수업으로 자세만 확인하는 방법도 있어요.'],['🏥 몸이 안 좋아요','몸이 먼저예요. 병원 진료를 받으시고, 운동해도 된다는 이야기를 들으시면 그 상태에 맞춰 강도를 낮춰 다시 시작해요. 그동안은 홀딩해 둘게요.']];
function rrqHtml(){return `<details style="margin-top:6px"><summary class="sub" style="cursor:pointer">💡 고민 이유별 답 (눌러서 보기)</summary>${RRQ.map(([q,a])=>`<div class="bx" style="margin-top:6px"><b>${q}</b><br>${h(a)}</div>`).join('')}<div class="note">밀어붙이기보다 회원님 상황에 맞는 선택지를 드리는 게 재등록·소개로 이어져요.</div></details>`}

// 📈 최근 6개월 추이: 수업·회원·신규·재등록·안 함·상담·올린 글
function trendCard(){const ks=[];for(let i=5;i>=0;i--)ks.push(shiftMon(today().slice(0,7),-i));const first={};D.members.forEach(m=>{const a=sessAsc(m.id);if(a.length)first[m.id]=a[0].date.slice(0,7)});
  const row=k=>{const S=D.sessions.filter(s=>s.date.slice(0,7)===k&&mem(s.mid));return [S.length,new Set(S.map(s=>s.mid)).size,Object.values(first).filter(x=>x===k).length,[].concat(...D.members.map(m=>(m.renew||[]).filter(r=>(r.date||'').slice(0,7)===k))).length,D.members.filter(m=>(m.lost||[]).some(l=>l.date.slice(0,7)===k)).length,LEADS().filter(l=>(l.date||'').slice(0,7)===k).length,POSTS().filter(p=>p.date.slice(0,7)===k).length]};
  const R=ks.map(row),H=['수업','회원','신규','재등록','안 함','상담','글'];
  const why={};D.members.forEach(m=>(m.lost||[]).forEach(l=>{if(daysSince(l.date)<=183)(l.why||[]).forEach(w=>why[w]=(why[w]||0)+1)}));const wt=Object.entries(why).sort((a,b)=>b[1]-a[1]).slice(0,3);
  return `<details class="card"><summary class="nm">📈 최근 6개월 추이</summary><div style="overflow-x:auto"><table style="width:100%;font-size:12px;border-collapse:collapse;margin-top:6px"><tr style="color:#888"><th style="text-align:left">월</th>${H.map(x=>`<th>${x}</th>`).join('')}</tr>${ks.map((k,i)=>`<tr style="border-top:1px solid #eee;text-align:center"><td style="text-align:left">${+k.slice(5)}월</td>${R[i].map(v=>`<td>${v||'·'}</td>`).join('')}</tr>`).join('')}</table></div>${wt.length?`<div class="note">재등록 안 함 이유 TOP (6개월): ${wt.map(([w,n])=>h(w)+' '+n).join(' · ')}</div>`:''}<div class="note">신규는 첫 수업 기준이에요. 재등록·상담·글은 앱에 기록한 것만 세요.</div></details>`}

// 🌸 계절 콘텐츠 주제 (월별)
const SEAS={1:['새해 운동 시작, 첫 4주는 이렇게','다이어트'],2:['설 연휴 뒤 허리·어깨 뻐근할 때','허리통증'],3:['봄맞이 등산 전 무릎·발목 준비 운동','무릎통증'],4:['벚꽃 걷기 후 종아리·발바닥 관리','걷기'],5:['가정의 달, 부모님 무릎·허리 운동','시니어운동'],6:['여름 전 뱃살, 무리 없이 시작하기','다이어트'],7:['장마철 관절이 뻐근할 때 실내 운동','관절운동'],8:['휴가 뒤 다시 운동 시작하는 법','운동습관'],9:['추석 장거리 운전 후 허리 풀기','허리통증'],10:['가을 골프·등산 전 어깨·고관절 가동성','골프'],11:['수능·시험 뒤 학생 자세 체크','거북목'],12:['연말 회식 시즌 체중 관리 팁','다이어트']};
{const _i=ideaList;ideaList=function(){const I=_i.apply(this,arguments),mo=+today().slice(5,7),s=SEAS[mo];if(s)I.splice(Math.min(1,I.length),0,{t:`[${mo}월 주제] ${s[0]}`,w:'이맘때 많이 찾는 주제예요. 우리 센터 방식(체크 → 단계별 진행)과 연결해 짧게 써 보세요',k:['서산PT','예천동PT',s[1]]});return I}}

// 🗓 4주 홍보 계획: 주제 × 채널을 한 주에 하나씩


// #️⃣ 해시태그 세트 (운영 도구)

// ⏸ 홀딩 끝난 뒤 7일 넘게 수업 없음 → 복귀 확인
function holdBackAlert(m,o){const c=cm(m),L=(c&&c.hd)?c.hd.filter(x=>x.e&&x.e<today()).map(x=>({from:x.s,end:x.e})):(m.hold||[]);if(!L.length||isLost(m))return;const x=L[L.length-1],end=x.end||x.sent;if(!end)return;if(sessAsc(m.id).some(s=>s.date>x.from))return;const d=daysSince(end);if(d>=7&&d<=45&&!(m.calls||[]).some(c=>c.date>end))o.push(['y',`⏸ ${m.name} · 홀딩 뒤 ${Math.floor(d)}일째 아직 복귀 전 → 일정 다시 여쭤보기`,m.id])}

// 🌱 신규 첫 4주 출석 저조 → 초반 이탈 위험
function earlyAlert(m,o){const a=sessAsc(m.id);if(!a.length||isLost(m)||isHold(m))return;const d=daysSince(a[0].date);if(d<14||d>35)return;const n=a.filter(s=>daysSince(s.date)<=14).length;if(n<2&&!(m.calls||[]).some(c=>daysSince(c.date)<=7))o.push(['y',`🌱 ${m.name} · 시작 ${Math.floor(d/7)}주째인데 최근 2주 ${n}회 → 초반 이탈 위험, 일정 확인`,m.id])}

// 🙂 낮은 만족도 30일 뒤 다시 묻기
function satReAlert(m,o){const x=satOf(m);if(x&&x.v<=6&&daysSince(x.date)>=30&&daysSince(x.date)<=60&&!(m.satAsk&&m.satAsk>x.date)&&!isLost(m))o.push(['y',`🙂 ${m.name} · 한 달 전 만족도 ${x.v}점 → 지금은 어떤지 다시 여쭤보기`,m.id,'sat:'+m.id])}

// 👥 회원 탭 맨 위 요약
const MNUM={act:['활동 중',m=>!isLost(m)&&(lastD(m)??99)<=30],nw:['신규 30일',m=>{const a=sessAsc(m.id);return a.length&&daysSince(a[0].date)<=30}],due:['4회 이하',m=>{const r=remOf(m);return r!=null&&r>=0&&r<=4&&!isLost(m)}],hd:['홀딩',m=>isHold(m)],lo:['재등록 안 함',m=>isLost(m)]};
function memSumBar(){return `<div class="mnum">${Object.keys(MNUM).map(k=>{const n=D.members.filter(MNUM[k][1]).length,on=D.ui.mf==='n:'+k;return `<button data-act="mNum" data-k="${k}"${on?' class="on"':''}${n||on?'':' disabled'}><b>${n}</b><span>${MNUM[k][0]}</span></button>`}).join('')}</div>`}

// 🔴 오늘 꼭 할 일 3개 (목표 바): 빨간 알림 먼저

// 💬 회원 메시지 창에 상황별 문구 바로가기
{const _mm=msgModal;msgModal=function(m,s){_mm.apply(this,arguments);if(!m||!MODAL)return;const f0=MODAL.f,ex=()=>`<div class="card"><div class="nm" style="font-size:14px">상황별 문구 더 보기</div><div class="chips" style="margin-top:6px"><button class="chip" data-act="absMsg" data-id="${m.id}">😴 안부</button><button class="chip" data-act="nosMsg" data-id="${m.id}">❌ 일정 조율</button><button class="chip" data-act="satAsk" data-id="${m.id}">🙂 만족도 묻기</button><button class="chip" data-act="rrMsg" data-id="${m.id}">🔁 재등록 안내</button><button class="chip" data-act="refAskOpen" data-id="${m.id}">🎁 소개 부탁</button>${isHold(m)?`<button class="chip" data-act="holdMsg" data-id="${m.id}">⏸ 복귀 연락</button>`:''}${m.bd?`<button class="chip" data-act="bdO" data-id="${m.id}">🎂 생일 축하</button>`:''}</div></div>`;MODAL.f=()=>f0()+ex();$('#mb').innerHTML=MODAL.f();hydrate()}}
PRO_ACT.bdO=function(b){bdOpen(b.dataset.id)};

// 🎂 생일 한꺼번에 넣기 · 🪜 단계 한꺼번에 고르기 (회원 탭)
function bulkOpen(k){const L=D.members.filter(m=>!isLost(m)&&(lastD(m)??999)<=60&&(k==='bd'?!m.bd:!stgOf(m)));openM(k==='bd'?'🎂 생일 한꺼번에 넣기':'🪜 단계 한꺼번에 고르기',()=>L.length?`<div class="note">${k==='bd'?'아는 회원만 ‘3-15’처럼 넣으세요. 입력하면 바로 저장돼요.':'회원마다 지금 단계를 하나씩 누르세요.'}</div>`+L.map(m=>k==='bd'?`<div class="row" style="margin-top:8px;align-items:center"><div class="grow" style="font-size:14px">${h(m.name)}</div><div style="width:110px">${inp(m,'bd',{ph:'예: 3-15'})}</div></div>`:`<div style="margin-top:10px"><div style="font-size:14px;font-weight:700">${h(m.name)}</div><div class="chips">${STG2.map((s,j)=>`<button class="chip" data-act="stgBulk" data-id="${m.id}" data-v="${s}">${j+1}. ${s}</button>`).join('')}</div></div>`).join(''):'<div class="empty">다 넣었어요 👍</div>')}
PRO_ACT.bulkO=function(b){bulkOpen(b.dataset.k)};
PRO_ACT.stgBulk=function(b){const m=mem(b.dataset.id);if(!m)return;m.stg=[{s:b.dataset.v,date:today()}];save();bulkOpen('stg');toast(m.name+' · '+b.dataset.v)};

// ⚠ 주의 회원 한눈에 (회원 탭): 고정 메모·주의 부위·PAR-Q
function cautList(){return D.members.filter(m=>!isLost(m)&&(m.memo||tg(m).c.length||parqN(m)))}
function cautOpen(){const L=cautList();openM('⚠ 주의할 회원 '+L.length+'명',()=>L.length?L.map(m=>`<div class="li" data-act="memOpen" data-id="${m.id}"><div class="grow"><div class="nm" style="font-size:14px">${h(m.name)}</div><div class="sub">${[m.memo?'📌 '+h(m.memo):'',tg(m).c.length?'🚫 '+tg(m).c.map(h).join('·'):'',parqN(m)?'PAR-Q 주의 '+parqN(m)+'건':''].filter(Boolean).join(' · ')}</div></div><span class="sub">›</span></div>`).join('')+'<div class="note">수술 후·만성질환·임신 중인 회원은 의료진 소견을 먼저 확인해 주세요.</div>':'<div class="empty">주의 표시된 회원이 없어요.</div>')}
PRO_ACT.cautO=function(){cautOpen()};
function memTools(){const nb=D.members.filter(m=>!isLost(m)&&(lastD(m)??999)<=60&&!m.bd).length,ns=D.members.filter(m=>!isLost(m)&&(lastD(m)??999)<=60&&!stgOf(m)).length,c=cautList().length;return `<div class="chips" style="margin-bottom:8px">${c?`<button class="chip" data-act="cautO">⚠ 주의 회원 ${c}</button>`:''}${ns?`<button class="chip" data-act="bulkO" data-k="stg">🪜 단계 미선택 ${ns} → 한꺼번에</button>`:''}${nb?`<button class="chip" data-act="bulkO" data-k="bd">🎂 생일 빈 회원 ${nb} → 한꺼번에</button>`:''}</div>`}

// 🔮 오늘 올 것 같은 회원 (최근 8주 같은 요일 출석 3번 이상 · 오늘 아직 기록 없음)
function likelyToday(){const dw=new Date(today()).getDay();return D.members.filter(m=>!isLost(m)&&!isHold(m)).map(m=>{const a=sessAsc(m.id).filter(s=>daysSince(s.date)<=56&&daysSince(s.date)>0&&new Date(s.date).getDay()===dw);return {m,n:a.length}}).filter(x=>x.n>=3&&!sessAsc(x.m.id).some(s=>s.date===today())).sort((a,b)=>b.n-a.n)}
function likelyCard(){if(cOn&&cOn())return '';const L=likelyToday();if(!L.length)return '';return `<div class="card"><div class="nm">🔮 오늘(${'일월화수목금토'[new Date(today()).getDay()]}) 올 것 같은 회원 <span class="sub">최근 8주 같은 요일 기준</span></div>${L.slice(0,8).map(x=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer"><div class="nm" style="font-size:14px">${h(x.m.name)} › <span class="sub">${x.n}/8주</span></div><div class="sub">${stgOf(x.m)?'🪜 '+h(stgOf(x.m).s)+' · ':''}${x.m.memo?'📌 '+h(x.m.memo):''}</div></div><button class="mini" data-act="brief" data-id="${x.m.id}">⚡ 브리핑</button></div>`).join('')}</div>`}

// 📋 지난주 정리 복사 (운영 도구)
function weekText(){const s=addDays(wkStart(),-7),e=addDays(s,6),S=D.sessions.filter(x=>x.date>=s&&x.date<=e&&mem(x.mid)),calls=[].concat(...D.members.map(m=>(m.calls||[]).filter(c=>c.date>=s&&c.date<=e))),L=LEADS().filter(l=>l.date>=s&&l.date<=e),P=POSTS().filter(p=>p.date>=s&&p.date<=e);
  return `[${CENTER} 지난주 정리 ${md(s)}~${md(e)}]\n• 수업 ${S.length}회 · 회원 ${new Set(S.map(x=>x.mid)).size}명\n• 연락 ${calls.length}건${calls.length?' ('+Object.entries(calls.reduce((o,c)=>(o[c.t]=(o[c.t]||0)+1,o),{})).map(([k,v])=>k+' '+v).join(', ')+')':''}\n• 새 상담 ${L.length}건 · 올린 글 ${P.length}건\n• 지금 재등록 대상 ${reregList().filter(x=>x.r<=4).length}명 · 2주 이상 못 온 회원 ${absentList().length}명`}

// 🔠 큰 글씨 (설정)
function bigApply(){document.body.style.zoom=''}
PRO_ACT.bigTog=function(){const c=cmf();c.fs=(+c.fs||0)>0?0:Math.min(2,FS_OPT.length-1);D.cfg.big=+c.fs>0;save();fsApply();render()};
setTimeout(()=>{try{bigApply()}catch(e){}},0);

// 📞 연락 기록에 한 줄 메모
PRO_ACT.callMemo=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt(`${m.name} 회원 연락 메모 (예: 다음 주 월요일 가능하다고 함)`);if(!v)return;addCall(m,'기타',v.trim());render();toast('메모를 남겼어요')};

// 🧹 데이터 점검 (운영 도구): 이름 중복·같은 날 중복 수업·빈 수업·수업 없는 회원
function dataCheck(){const out=[],nm={};D.members.forEach(m=>{const k=String(m.name||'').replace(/\s/g,'');(nm[k]=nm[k]||[]).push(m)});Object.values(nm).filter(a=>a.length>1).forEach(a=>out.push(['👥 같은 이름 회원',a.map(m=>m.name).join(', '),a[0].id]));
  const dd={};D.sessions.forEach(s=>{const k=s.mid+'|'+s.date;(dd[k]=dd[k]||[]).push(s)});Object.values(dd).filter(a=>a.length>1).forEach(a=>out.push(['📅 같은 날 수업 2건',`${(mem(a[0].mid)||{}).name||'?'} ${md(a[0].date)}`,a[0].mid]));
  D.sessions.filter(s=>mem(s.mid)&&!s.items.length&&daysSince(s.date)>=1).forEach(s=>out.push(['📝 운동이 빈 수업',`${mem(s.mid).name} ${md(s.date)}`,s.mid]));
  D.sessions.filter(s=>!mem(s.mid)).length&&out.push(['❓ 회원 없는 수업',D.sessions.filter(s=>!mem(s.mid)).length+'건','']);
  D.members.filter(m=>!sessAsc(m.id).length&&m.created&&daysSince(m.created)>30).forEach(m=>out.push(['👤 30일 넘게 수업 없는 회원',m.name,m.id]));return out}

// ===== Batch F =====
// 📆 남은 횟수 끝나는 날 예상 (최근 4주 빈도 기준)
function endEst(m){const r=remain(m);if(r==null||r<=0||isHold(m))return null;const n=sessAsc(m.id).filter(s=>daysSince(s.date)>=0&&daysSince(s.date)<28).length;if(!n)return null;const wk=n/4,d=addDays(today(),Math.round(r/wk*7));return {r,wk,d}}
{const _f=freqTxt;freqTxt=function(m){const o=_f.apply(this,arguments),e=endEst(m);if(!e)return o;return o+`<div class="note" style="margin-top:4px">📆 남은 ${e.r}회 · 지금 속도(주 ${fmt(e.wk)}회)면 <b>${md(e.d)}쯤</b> 끝나요${daysSince(e.d)>-21?' → 재등록 상담 준비':''}</div>`}}

// 🗒 센터 할 일 (동기화됨)
const TODO=()=>{D.fav=D.fav||{};return D.fav.__todo=Array.isArray(D.fav.__todo)?D.fav.__todo:[]};

Object.assign(PRO_ACT,{todoTog(b){const x=TODO()[+b.dataset.i];if(!x)return;x.ok=!x.ok;save();render();PRO_ACT.toolO({dataset:{k:'todo'}})},
  });


// 💬 내 문구 (직접 만든 문구, {이름} 자동 바뀜)
const TPL=()=>{D.fav=D.fav||{};return D.fav.__tpl=Array.isArray(D.fav.__tpl)?D.fav.__tpl:[]};
function tplHtml(){const L=TPL();MSG=L.map(x=>[x.n,x.t]);return `<div class="note">자주 보내는 문구를 저장해 두세요. <b>{이름}</b>이라고 쓰면 회원 이름으로 바뀌어요.</div><input id="tplN" placeholder="문구 이름 (예: 주말 운동 숙제)"><textarea id="tplT" rows="4" placeholder="{이름} 회원님, ..." style="margin-top:6px"></textarea><button class="btn w" data-act="tplAdd" style="margin-top:6px">저장</button><button class="btn o w" data-act="faqAdd" style="margin-top:6px">❓ 자주 묻는 질문 답장 6개 넣기</button>${L.map((x,i)=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(x.n)}</div><button class="btn s" data-act="copyM" data-i="${i}">복사</button><button class="mini" data-act="tplDel" data-i="${i}">✕</button></div><pre class="msg">${h(x.t)}</pre></div>`).join('')}`}
Object.assign(PRO_ACT,{tplAdd(){const n=($('#tplN')||{}).value||'',t=($('#tplT')||{}).value||'';if(!t.trim()){toast('문구를 적어 주세요');return}TPL().push({n:n.trim()||'내 문구 '+(TPL().length+1),t:t.trim()});save();toast('저장했어요');PRO_ACT.toolO({dataset:{k:'tpl'}})},
  tplDel(b){if(!confirm('이 문구를 지울까요?'))return;TPL().splice(+b.dataset.i,1);save();PRO_ACT.toolO({dataset:{k:'tpl'}})},
  tplUse(b){const m=mem(b.dataset.id),x=TPL()[+b.dataset.i];if(!m||!x)return;const t=x.t.replace(/\{이름\}/g,m.name);MSG=[[x.n,t]];openM('💬 '+x.n+' · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(x.n)}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>${badWarn?badWarn(t):''}`)}});
{const _mm=msgModal;msgModal=function(m,s){_mm.apply(this,arguments);if(!m||!MODAL||!TPL().length)return;const f0=MODAL.f;MODAL.f=()=>f0()+`<div class="card"><div class="nm" style="font-size:14px">내 문구</div><div class="chips" style="margin-top:6px">${TPL().map((x,i)=>`<button class="chip" data-act="tplUse" data-id="${m.id}" data-i="${i}">${h(x.n)}</button>`).join('')}</div></div>`;$('#mb').innerHTML=MODAL.f();hydrate()}}

// 🌙 어두운 화면
function darkApply(){const on=!!(D.cfg||{}).dark;document.documentElement.style.filter=on?'invert(0.92) hue-rotate(180deg)':'';let st=$('#darkSt');if(on&&!st){st=document.createElement('style');st.id='darkSt';st.textContent='img,video,canvas{filter:invert(1) hue-rotate(180deg)}';document.head.appendChild(st)}if(!on&&st)st.remove()}
PRO_ACT.darkTog=function(){D.cfg.dark=!D.cfg.dark;save();darkApply();render()};
setTimeout(()=>{try{darkApply()}catch(e){}},0);

// 🔥 연속 출석 주 (이번 주 또는 지난주까지 끊김 없이)
function streakWk(m){const W=new Set(sessAsc(m.id).filter(s=>daysSince(s.date)>=0).map(s=>{const d=new Date(s.date),w=(d.getDay()+6)%7;return addDays(s.date,-w)}));let w=wkStart();if(!W.has(w))w=addDays(w,-7);let n=0;while(W.has(w)){n++;w=addDays(w,-7)}return n}
function streakBox(m){const n=streakWk(m);if(n<3)return '';return `<div class="bx g" style="margin-bottom:8px">🔥 ${n}주 연속 출석 중 <button class="mini" data-act="streakMsg" data-id="${m.id}">칭찬 문구</button></div>`}
PRO_ACT.streakMsg=function(b){const m=mem(b.dataset.id);if(!m)return;const n=streakWk(m),t=`${nmS(m)} 회원님, 벌써 ${n}주 연속으로 빠짐없이 나오셨어요 👏\n꾸준함이 몸을 바꾸는 가장 확실한 방법이에요. 이번 주도 같이 힘내요 😊\n- ${CENTER} PT&헬스 서산점`;MSG=[['칭찬',t]];openM('🔥 칭찬 문구 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">칭찬 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>`)};

// 💤 90일 넘게 안 온 회원 정리 (재등록 안 함으로 기록)




// 📅 요일별 수업 (최근 4주)


// 🧾 지난 7일 빠진 기록
const missCore=s=>missingOf(s).filter(x=>/KG|REPS|NRS/.test(x));
function missWeek(){return D.sessions.filter(s=>{const d=daysSince(s.date);return d>=1&&d<=7&&mem(s.mid)&&s.items.length&&missCore(s).length})}
function missAlert(o){const L=missWeek();if(L.length)o.push(['y',`🧾 지난 7일 수업 중 무게·통증 기록 빠짐 ${L.length}건 · ${[...new Set(L.map(s=>mem(s.mid).name))].slice(0,3).join(', ')} — 눌러서 채우기`,null,'miss:'])}
function missOpen(){const L=missWeek();openM('🧾 지난 7일 빠진 기록 '+L.length+'건',()=>L.length?L.map(s=>`<div class="li" data-act="open" data-id="${s.id}"><div class="grow"><div class="nm" style="font-size:14px">${h(mem(s.mid).name)} <span class="sub">${md(s.date)}</span></div><div class="sub">${h(missCore(s).slice(0,3).join(' · '))}${missCore(s).length>3?' 외 '+(missCore(s).length-3):''}</div></div><span class="sub">›</span></div>`).join('')+'<div class="note">무게·횟수와 통증 점수(NRS)는 성과 리포트·재등록 상담의 근거가 돼요.</div>':'<div class="empty">모두 채웠어요 👍</div>')}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k==='miss:')return missOpen();return f.apply(this,arguments)}})();

// 📞 오늘 연락할 사람 한 번에 (복사용)


// ===== Batch G =====
// 🔤 초성 검색 (ㄱㄷㅇ → 김도연) + 🎯 목적별 필터
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const choOf=s=>String(s||'').split('').map(c=>{const k=c.charCodeAt(0)-0xAC00;return k>=0&&k<11172?CHO[Math.floor(k/588)]:c}).join('');
const isCho=q=>/^[ㄱ-ㅎ]+$/.test(q);
{const _ms=memSorted;memSorted=function(){const q=(D.ui.mq||'').trim(),f=D.ui.mf||'',cho=isCho(q),g=f.startsWith('g:')?f.slice(2):'';if(!cho&&!g)return _ms.apply(this,arguments);
  if(cho)D.ui.mq='';if(g)D.ui.mf='';try{let L=_ms.apply(this,arguments);if(cho)L=L.filter(m=>choOf(m.name).replace(/\s/g,'').includes(q));if(g)L=L.filter(m=>m.goal===g);return L}finally{D.ui.mq=q;D.ui.mf=f}}}
{const _mb=memBar;memBar=function(){const o=_mb.apply(this,arguments),f=D.ui.mf||'',c={};D.members.forEach(m=>{if(m.goal&&!isLost(m))c[m.goal]=(c[m.goal]||0)+1});const G=GOALS.filter(g=>c[g]);if(!G.length)return o;const i=o.lastIndexOf('</div>');return o.slice(0,i)+`<div class="chips" style="margin-top:6px">${G.map(g=>`<button class="chip ${f==='g:'+g?'on':''}" data-act="mFil" data-v="g:${g}">${g} ${c[g]}</button>`).join('')}</div>`+o.slice(i)}}

// 🧭 다음 수업 부위 추천 (⚡ 브리핑)
function partHint(m){const ss=sessAsc(m.id).slice(-10);if(ss.length<3)return '';const P=s=>uniq(s.items.filter(i=>i.sec==='본운동'&&i.p&&i.p!=='기타(직접입력)').map(i=>i.p));const all=uniq([].concat(...ss.map(P))),rec=uniq([].concat(...ss.slice(-2).map(P)));const rest=all.filter(p=>!rec.includes(p));if(!all.length)return '';
  return `<div class="note" style="margin-top:6px">🧭 최근 2회 본운동: ${rec.map(h).join('·')||'-'}${rest.length?` → 오늘은 <b>${rest.slice(0,2).map(h).join('·')}</b> 차례일 수 있어요`:''}</div>`}
{const _bh=briefHtml;briefHtml=function(m){return _bh.apply(this,arguments)+partHint(m)}}

// 🎯 목표 점검 (목표 적은 지 8주)
{const _gs=PRO_ACT.goalSet;PRO_ACT.goalSet=function(b){const m=mem(b.dataset.id),old=m&&m.goalTxt;const r=_gs.apply(this,arguments);if(m&&m.goalTxt&&m.goalTxt!==old){m.goalAt=today();save()}return r}}
function goalChkAlert(m,o){if(!m.goalTxt||!m.goalAt||m.goalDone||isLost(m)||isHold(m))return;const d=daysSince(m.goalAt);if(d>=56&&m.goalChk!==m.goalAt)o.push(['y',`🎯 ${m.name} · 목표 적은 지 ${Math.floor(d/7)}주 — 진행 확인·재평가로 점검해요 (‘${String(m.goalTxt).slice(0,20)}’)`,m.id,'gck:'+m.id])}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('gck:')){const m=mem(k.slice(4));if(m){m.goalChk=m.goalAt;save();A.brief({dataset:{id:m.id}})}return}return f.apply(this,arguments)}})();

// 🩺 PAR-Q 안 한 회원 · 🎯 목표 빈 회원 (회원 탭)
const actv=m=>!isLost(m)&&(lastD(m)??999)<=60;
const noParq=()=>D.members.filter(m=>actv(m)&&!['p0','p1','p2','p3'].some(k=>cf(m)[k]));
{const _co=cautOpen;cautOpen=function(){_co.apply(this,arguments);const L=noParq();if(!L.length||!MODAL)return;const f0=MODAL.f;MODAL.f=()=>f0()+`<h3>🩺 PAR-Q 아직 안 한 회원 ${L.length}명</h3><div class="note">안전을 위해 회원 화면 → 상담카드 ⑪ PAR-Q를 채워 주세요.</div>`+L.map(m=>`<div class="li" data-act="memOpen" data-id="${m.id}"><div class="grow" style="font-size:14px">${h(m.name)}</div><span class="sub">›</span></div>`).join('');$('#mb').innerHTML=MODAL.f();hydrate()}}
{const _bo=bulkOpen;bulkOpen=function(k){if(k!=='goal')return _bo.apply(this,arguments);const L=D.members.filter(m=>actv(m)&&!m.goalTxt);openM('🎯 목표 한꺼번에 넣기',()=>L.length?`<div class="note">회원이 말한 목표를 짧게 (예: 계단 오를 때 무릎 불편 줄이기, -4kg). 입력하면 바로 저장돼요.</div>`+L.map(m=>`<div style="margin-top:8px"><div style="font-size:14px;font-weight:700">${h(m.name)}${m.goal?` <span class="sub">${h(m.goal)}</span>`:''}</div>${inp(m,'goalTxt',{ph:'목표'})}</div>`).join(''):'<div class="empty">다 넣었어요 👍</div>')}}
{const _mt=memTools;memTools=function(){const o=_mt.apply(this,arguments),ng=D.members.filter(m=>actv(m)&&!m.goalTxt).length,np=noParq().length;const add=`${np&&!cautList().length?`<button class="chip" data-act="cautO">🩺 PAR-Q 미작성 ${np}</button>`:''}${ng?`<button class="chip" data-act="bulkO" data-k="goal">🎯 목표 빈 회원 ${ng} → 한꺼번에</button>`:''}`;if(!add)return o;return o?o.replace(/<\/div>$/,add+'</div>'):`<div class="chips" style="margin-bottom:8px">${add}</div>`}}

// 🧭 목적별 회원·재등록 (월간 숫자)


// 📆 3주 안에 끝나는 회원 (운영 도구)


// 📈 이달 회원 성장 기록 → 홍보 문구 (이름 가림)
const nmHide=n=>{n=String(n||'');return n.slice(0,1)+'*'.repeat(Math.max(1,Math.min(2,n.length-1)))};
function growList(){const k=today().slice(0,7),out=[];D.members.forEach(m=>{const before={},now={};sessAsc(m.id).forEach(s=>{s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||isAst(i.n)||isOdd(i))return;const g=kgNum(i);if(!(g>0))return;const T=s.date.slice(0,7)===k?now:s.date<k?before:null;if(T)T[i.n]=Math.max(T[i.n]||0,g)})});
  Object.keys(now).forEach(n=>{if(before[n]&&now[n]>before[n])out.push({m,n,a:before[n],b:now[n],p:(now[n]-before[n])/before[n]})})});
  const by={};out.sort((a,b)=>b.p-a.p).forEach(x=>{if(!by[x.m.id])by[x.m.id]=x});return Object.values(by).slice(0,5)}
function growText(){const L=growList();if(!L.length)return '';return `[${CENTER} 이달의 회원 성장 기록 💪]\n\n${L.map(x=>`• ${nmHide(x.m.name)} 회원님 · ${x.n} ${fmt(x.a)}kg → ${fmt(x.b)}kg${x.m.goal?' ('+x.m.goal+')':''}`).join('\n')}\n\n무리하게 무게를 올리기보다 통증 없는 범위에서 자세부터 단계적으로 쌓아 온 결과예요.\n변화 속도는 사람마다 달라요. 지금 몸 상태에 맞는 시작점이 궁금하시면 편하게 문의 주세요 😊\n\n#서산PT #예천동PT #서산체형교정 #${CENTER}`}
function growHtml(){const t=growText();if(!t)return '<div class="empty">이번 달에 지난 최고 무게를 넘은 기록이 아직 없어요.</div>';MSG=[['성장 기록',t]];return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">이달 성장 기록</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div><div class="note">이름은 가렸어요. 올리기 전에 회원에게 한 번 동의를 받아 주세요.</div>`}

// 🏅 이달 꾸준왕 (이름 가림)
function mvpText(){const k=today().slice(0,7),c={};D.sessions.forEach(s=>{if(s.date.slice(0,7)===k&&mem(s.mid))c[s.mid]=(c[s.mid]||0)+1});const L=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3);if(!L.length)return '';
  return `[${CENTER} ${+k.slice(5)}월 꾸준왕 🏅]\n\n${L.map(([id,n],i)=>`${['🥇','🥈','🥉'][i]} ${nmHide(mem(id).name)} 회원님 · 이번 달 ${n}회${streakWk(mem(id))>=3?` · ${streakWk(mem(id))}주 연속`:''}`).join('\n')}\n\n몸의 변화는 특별한 하루보다 꾸준한 한 주 한 주에서 만들어져요.\n함께해 주셔서 감사합니다 🙏\n\n#서산PT #서산헬스 #예천동헬스 #${CENTER}`}
function mvpHtml(){const t=mvpText();if(!t)return '<div class="empty">이번 달 수업 기록이 아직 없어요.</div>';MSG=[['꾸준왕',t]];return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">이달 꾸준왕</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div><div class="note">이름은 가렸어요. 올리기 전에 회원에게 동의를 받아 주세요.</div>`}

// ===== Batch H =====
const sVol=s=>s.items.filter(i=>i.sec==='본운동').reduce((a,i)=>a+(vol(i)||0),0);
// 📈 주별 볼륨 (최근 8주) · 🟥 통증 오른 날 공통 운동 · ⏸ 정체 종목 · 🔙 오랜만의 수업
function wkVol(m){const W=[];for(let k=7;k>=0;k--){const s=addDays(wkStart(),-7*k),e=addDays(s,6);W.push(sessAsc(m.id).filter(x=>x.date>=s&&x.date<=e).reduce((a,x)=>a+sVol(x),0)||null)}return W}
function volBox(m){const W=wkVol(m);if(W.filter(x=>x).length<3)return '';return `<div class="sub" style="margin-top:6px">📈 주별 운동량 (최근 8주, 무게×횟수×세트)</div>${spark(W,'#2a7de1')}`}
function painEx(m){const ss=sessAsc(m.id).slice(-20),up=ss.filter(painUp),ok=ss.filter(s=>!painUp(s)&&nPre(s)!=null);if(up.length<2)return [];const c={},t={};const nm=s=>uniq(s.items.filter(i=>i.sec==='본운동'&&i.n).map(i=>i.n));up.forEach(s=>nm(s).forEach(n=>c[n]=(c[n]||0)+1));ok.forEach(s=>nm(s).forEach(n=>t[n]=(t[n]||0)+1));
  return Object.entries(c).filter(([n,k])=>k>=2&&k/up.length>=0.6&&(t[n]||0)/Math.max(1,ok.length)<0.5).map(([n,k])=>[n,k,up.length]).slice(0,3)}
function painExBox(m){const L=painEx(m);return L.length?`<div class="bx y" style="margin-top:6px">🟥 불편감이 오르기 전에 자주 했던 운동: ${L.map(([n,k,u])=>`${h(n)} (${k}/${u}번)`).join(', ')}<br><span class="sub">원인이라고 단정할 수는 없어요. 각도·무게·범위를 조절해 보고 반응을 기록해 주세요.</span></div>`:''}
// 🎯 올릴 때: 같은 운동을 4번 이상 같은 무게·횟수로 한 것 → 센터에서 실제로 쓰는 다음 무게와 할 수 있을 횟수(추정)로 다음 단계를 제안
let KGL=null;
function kgSteps(n){if(!KGL||KGL.a!==D.sessions||KGL.n!==D.sessions.length){const m={};D.sessions.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||isOdd(i))return;const g=kgNum(i);if(g>0&&g<500){const o=m[i.n]=m[i.n]||{};o[g]=(o[g]||0)+1}}));KGL={a:D.sessions,n:D.sessions.length,m}}
  return Object.entries(KGL.m[n]||{}).filter(x=>x[1]>=2).map(x=>+x[0]).sort((a,b)=>a-b)}
const kgNext=(n,k)=>isAst(n)?kgSteps(n).filter(g=>g<k*.96).pop()||Math.max(0,k-5):kgSteps(n).find(g=>g>k*1.04)||k+kgGap(n);
const kgGap=n=>{const a=kgSteps(n);return a.length>=3?Math.max(2.5,a[a.length-1]-a[a.length-2]):2.5}; // 센터에서 아직 안 써 본 무게면 마지막 칸 간격만큼
function stallEx(m,sid){const by={};sessAsc(m.id).forEach(s=>{if(s.id===sid)return;s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||isOdd(i))return;const g=kgNum(i);if(!(g>0)||g>=500)return;const a=by[i.n]=by[i.n]||[],x={g,lr:lrOf(i),r:num(i.reps),st:num(i.set),rir:num(i.rir),d:s.date,p:i.p,s};if(a.length&&a[a.length-1].d===x.d)a[a.length-1]=x;else a.push(x)})});
  const sk=m.stSkip||{},v=x=>x.r!=null&&x.st!=null?x.r*x.st:null;return Object.entries(by).map(([n,a])=>{const l=a[a.length-1];if(daysSince(l.d)>45||(sk[n]&&daysSince(sk[n])<28))return null;let i=a.length-1;while(i>0&&a[i-1].g===l.g)i--;const run=a.slice(i),vs=run.map(v).filter(x=>x!=null);if(run.length<4||vs.length>1&&vs[vs.length-1]>vs[0])return null;
    const rp=run.map(x=>x.r).filter(x=>x!=null),ri=run.slice(-3).map(x=>x.rir).filter(x=>x!=null);let ln=0;for(let q=run.length-1;q>=0&&run[q].lr>=(run[q].r||99)+3;q--)ln++;return {n,p:l.p,g:l.g,ln,lr:l.lr,c:run.length,from:run[0].d,r:rp.length?rp[rp.length-1]:null,st:l.st||3,rir:ri.length?ri[ri.length-1]:null}}).filter(Boolean).sort((a,b)=>b.c-a.c)}
function stallPlan(m,x){const pl=x.w?dpHist(m,x.j):painL(m.id),lp=pl[pl.length-1],lq=lp&&(x.w?pl[pl.length-2]:painPv(lp)),pn=lp&&daysSince(lp.date)<=21&&(nPre(lp)>=4||(lq&&nPre(lp)-nPre(lq)>=2)),ht=hits(exOf(x.p,x.n),m);
  if(pn)return {hold:1,t:'지금은 그대로',why:`${x.w?(lp.one?h(x.w)+'님 ':'두 분을 합쳐 적은 '):''}최근 불편감이 ${h(lp.pre)}점이에요. 불편감이 가라앉은 뒤에 올리세요.`};
  if(ht.length)return {hold:1,t:'지금은 그대로',why:`${h(ht.join('·'))} 주의 운동이에요. 무게보다 편한 범위와 자세를 먼저 보세요.`};
  const nk=kgNext(x.n,x.g),r=x.r||15;if(isAst(x.n))return {act:{kg:nk,r:Math.max(5,r-5),st:x.st},t:`도움 무게 ${fmt(nk)}kg로 줄여 ${Math.max(5,r-5)}회쯤`,why:'어시스트는 숫자가 작을수록 힘들어요. 횟수는 줄여도 괜찮아요.'};
  const e=x.g*(1+(r+(x.rir==null?2:x.rir))/30),t=Math.floor(30*(e/nk-1))-1; // 다음 무게에서 1번 남기고 할 수 있을 횟수(추정)
  if(x.ln>=2){const a=Math.min(r-1,Math.max(5,Math.floor(30*(x.g*(1+(x.lr+1)/30)/nk-1))-1));return {act:{kg:nk,r:a,st:x.st},t:`${fmt(nk)}kg × ${a}회 × ${x.st}세트`,why:`마지막 세트 ${x.lr}회를 두 번 연속 해냈어요. 이제 무게를 올릴 때예요. 횟수는 줄어도 괜찮아요.`}}
  if(t>=8){const a=Math.min(t,r-1);return {act:{kg:nk,r:a,st:x.st},t:`${fmt(nk)}kg × ${a}회 × ${x.st}세트`,why:`${kgSteps(x.n).includes(nk)?'센터에서 쓰는 다음 무게예요.':'기구의 다음 칸이에요 (칸이 다르면 가까운 무게로).'} ${x.rir==null?`${r}회 하고 2번쯤 더 할 수 있을 때 올리세요.`:'최근 여유를 보면 올려 볼 만해요.'}`}}
  if(r<18)return {act:{kg:x.g,r,st:x.st,lr:r+3},t:`${fmt(x.g)}kg 그대로, 마지막 세트만 ${r+3}회까지`,why:x.ln?`지난번에 해냈어요. 한 번 더 되면 다음엔 ${fmt(nk)}kg예요.`:`다음 무게 ${fmt(nk)}kg는 한 번에 크게 올라가요. 두 번 연속 ${r+3}회가 되면 ${fmt(nk)}kg로 넘어가세요.`};
  return {act:{kg:x.g,r,st:x.st+1},t:`${fmt(x.g)}kg × ${r}회 × ${x.st+1}세트`,why:`다음 무게 ${fmt(nk)}kg는 크게 올라가요. 한 세트를 먼저 늘려 보세요.`}}
const stallTop=(m,sid)=>stallEx(m,sid).map(x=>({x,p:stallPlan(m,x)})).filter(o=>!o.p.hold);
function stallAll(){const T=td2();return hubAct().filter(m=>!isHold(m)&&!isLost(m)).map(m=>({m,t:T[m.id]||'',L:stallEx(m)})).filter(x=>x.L.length).sort((a,b)=>(!!b.t)-(!!a.t)||String(a.t).localeCompare(String(b.t))||b.L[0].c-a.L[0].c)}
const stRow=(m,x,p)=>`<div style="padding:9px 0;border-top:1px solid var(--ln);margin-top:8px"><div class="row" style="align-items:center;gap:8px"><div class="grow"><b>${h(x.n)}</b> <span class="sub">${fmt(x.g)}kg${x.r?` × ${x.r}회`:''} · ${md(x.from)}부터 ${x.c}번째</span></div><button class="mini" data-act="stSkip" data-id="${m.id}" data-n="${h(x.n)}">그대로 둘래요</button></div><div class="bx g" style="margin-top:6px;font-weight:400">🎯 <b>${p.t}</b><div class="sub" style="margin-top:2px">${p.why}</div></div></div>`;
const stGo=()=>stallAll().filter(a=>stallTop(a.m).length);
function stallHtml(){const go=stGo(),A=stallAll(),hd=A.map(a=>({m:a.m,H:a.L.map(x=>({x,p:stallPlan(a.m,x)})).filter(o=>o.p.hold)})).filter(a=>a.H.length),nm=(m,t)=>`<div class="row" style="align-items:center"><div class="nm grow" data-act="hubMem" data-id="${m.id}" style="cursor:pointer">${h(m.name)} <span class="sub">›</span></div>${t?pyl([[`오늘 ${t} 수업`,'g']]):''}</div>`;
  return `<div class="sub" style="margin-bottom:8px">같은 무게와 횟수로 4번 이상 한 운동이에요. 추천은 기록으로 계산한 추정이라, 자세가 흔들리지 않을 때만 올리세요.</div>${go.length?go.map(({m,t})=>{const L=stallTop(m);return `<div class="card">${nm(m,t)}${L.slice(0,3).map(o=>stRow(m,o.x,o.p)).join('')}${L.length>3?`<div class="sub">그 밖에 ${L.length-3}개</div>`:''}</div>`}).join(''):'<div class="bx g">지금 올릴 때가 된 운동이 없어요 👍</div>'}${hd.length?`<details class="card"><summary class="nm">✋ 지금은 그대로 둘 회원 ${hd.length}명</summary>${hd.map(({m,H})=>`<div style="padding:9px 0;border-top:1px solid var(--ln);margin-top:8px"><b data-act="hubMem" data-id="${m.id}" style="cursor:pointer">${h(m.name)}</b> <span class="sub">${H.map(o=>h(o.x.n)).join(' · ')}</span><div class="sub" style="margin-top:2px">${[...new Set(H.map(o=>o.p.why))].join('<br>')}</div></div>`).join('')}</details>`:''}`}
function backBox(m){const l=sessOf(m.id)[0];if(!l)return '';const d=Math.floor(daysSince(l.date));return d>=14?`<div class="bx y" style="margin-bottom:8px">🔙 ${d}일 만의 수업이에요 → 지난 무게보다 낮춰서 시작하고, 쉬는 동안 몸 상태를 먼저 물어보세요</div>`:''}
{const _bh=briefHtml;briefHtml=function(m){return backBox(m)+_bh.apply(this,arguments)+painExBox(m)+volBox(m)}}

// 📅 다음 수업 날짜 (수동 예약) → 수업 탭 오늘·내일 예약 · 안 온 예약 확인
PRO_ACT.nxSet=function(b){const m=mem(b.dataset.id);if(!m)return;const cur=m.nx?`${m.nx.date.slice(5)} ${m.nx.time||''}`.trim():'';const v=prompt(`${m.name} 다음 수업 (예: 12-24 19:00 / 지우려면 비우기)`,cur);if(v===null)return;const t=v.trim();if(!t){m.nx=null;save();render();toast('예약을 지웠어요');return}
  const r=t.match(/^(\d{1,2})[-/.](\d{1,2})(?:\s+(\d{1,2})(?::(\d{2}))?)?/);if(!r){toast('‘12-24 19:00’처럼 적어 주세요');return}const y=+today().slice(0,4),mm=+r[1],dd=+r[2];let d=`${y}-${String(mm).padStart(2,'0')}-${String(dd).padStart(2,'0')}`;if(daysSince(d)>60)d=`${y+1}${d.slice(4)}`;
  m.nx={date:d,time:r[3]?`${String(r[3]).padStart(2,'0')}:${r[4]||'00'}`:''};save();render();toast(`${md(d)} ${m.nx.time} 예약`)};
function nxBtn(m){return `<button class="mini" data-act="nxSet" data-id="${m.id}">📅 ${m.nx&&daysSince(m.nx.date)<=0?`다음 ${md(m.nx.date)} ${m.nx.time||''}`:'다음 수업 잡기'}</button>`}
function nxCard(){if(cOn&&cOn())return '';const t=today(),tm=addDays(t,1),L=D.members.filter(m=>m.nx&&(m.nx.date===t||m.nx.date===tm)).sort((a,b)=>(a.nx.date+a.nx.time).localeCompare(b.nx.date+b.nx.time));if(!L.length)return '';
  return `<div class="card"><div class="nm">📅 예약한 수업 <span class="sub">회원 화면에서 잡은 날짜</span></div>${L.map(m=>`<div class="li" style="cursor:default"><div class="grow"><div class="nm" style="font-size:14px">${m.nx.date===t?'오늘':'내일'} ${m.nx.time||''} · ${h(m.name)}</div></div>${m.nx.date===t?`<button class="mini" data-act="brief" data-id="${m.id}">⚡ 브리핑</button>`:''}</div>`).join('')}</div>`}
function nxAlert(m,o){if(!m.nx||isLost(m))return;const d=m.nx.date;if(daysSince(d)<1||daysSince(d)>7)return;if(sessAsc(m.id).some(s=>s.date===d)){return}o.push(['y',`📅 ${m.name} · ${md(d)} 예약했는데 수업 기록이 없어요 — 취소·노쇼였는지 기록하고 다음 날짜 잡기`,m.id,'nx:'+m.id])}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('nx:')){const m=mem(k.slice(3));if(m){m.nx=null;save();A.memOpen({dataset:{id:m.id}})}return}return f.apply(this,arguments)}})();
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+`<div style="margin:-2px 0 8px">${nxBtn(m)}</div>`}}

// ⚡ 오늘 올 회원 브리핑 한 번에
PRO_ACT.briefAll=function(){const ids=uniq(likelyToday().map(x=>x.m.id).concat(bookOn(today()).map(x=>x.m.id)));openM('⚡ 오늘 브리핑 '+ids.length+'명',()=>ids.map(id=>`<h3>${h(mem(id).name)}</h3>`+briefHtml(mem(id))).join('<hr>'))};
{const _lc=likelyCard;likelyCard=function(){const o=_lc.apply(this,arguments);if(!o)return o;return o.slice(0,-6)+'<button class="btn o w" data-act="briefAll" style="margin-top:8px">⚡ 오늘 브리핑 한 번에 보기</button></div>'}}

// 🏋 많이 쓰는 운동 TOP (최근 4주)
function exTopHtml(){const c={},mm={};D.sessions.forEach(s=>{const d=daysSince(s.date);if(d<0||d>=28)return;s.items.forEach(i=>{if(!i.n)return;c[i.n]=(c[i.n]||0)+1;(mm[i.n]=mm[i.n]||new Set()).add(s.mid)})});const L=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,20);
  return L.length?`<div class="note">최근 4주 수업에 들어간 횟수예요. 장비 점검·운동DB 정리·콘텐츠 주제에 참고하세요.</div>`+L.map(([n,k],i)=>`<div class="li" style="cursor:default"><div class="grow"><div style="font-size:14px">${i+1}. ${h(n)}</div><div class="sub">${k}번 · 회원 ${mm[n].size}명</div></div></div>`).join(''):'<div class="empty">최근 4주 기록이 없어요.</div>'}

// ✍ 블로그 제목 만들기 (지역 + 고민)



// ❓ 자주 묻는 질문 답장 → 내 문구에 넣기
const FAQ=[['FAQ 주차','안녕하세요 😊 주차는 (주차 안내를 적어 주세요) 이용하시면 돼요. 도착하시면 편하게 연락 주세요!'],['FAQ 운영시간','운영 시간은 (평일 00~00시 / 주말 00~00시) 이에요. PT는 예약제라 원하시는 시간 말씀해 주시면 맞춰 드릴게요 😊'],['FAQ 준비물','편한 운동복과 실내 운동화만 챙겨 오시면 돼요. 수건·물은 (안내를 적어 주세요). 첫 수업 전에 불편한 부위가 있으면 미리 알려 주세요!'],['FAQ 체험','체험수업은 상담 → 자세·움직임 체크 → 맞춤 운동 맛보기 순서로 약 50분 진행돼요. 부담 없이 받아 보시고 결정하셔도 괜찮아요 😊'],['FAQ 통증 문의','불편한 부위가 있으시군요. 수업 전에 상태와 이력을 자세히 여쭤보고, 무리가 없는 범위부터 단계적으로 진행해요. 진단이 필요한 경우엔 병원 진료를 먼저 권해 드려요.'],['FAQ 홀딩·환불','홀딩·환불 기준은 (센터 규정을 적어 주세요) 이에요. 사정이 생기시면 편하게 말씀해 주세요.']];
PRO_ACT.faqAdd=function(){const have=new Set(TPL().map(x=>x.n));let n=0;FAQ.forEach(([a,t])=>{if(!have.has(a)){TPL().push({n:a,t});n++}});save();toast(n?`${n}개 넣었어요. ( ) 부분을 고쳐 주세요`:'이미 들어 있어요');PRO_ACT.toolO({dataset:{k:'tpl'}})};

// 🧹 데이터 점검: 비슷한 운동 이름
{const _dc=dataCheck;dataCheck=function(){const out=_dc.apply(this,arguments),c={};D.sessions.forEach(s=>s.items.forEach(i=>{if(i.n)c[i.n]=(c[i.n]||0)+1}));const g={};Object.keys(c).forEach(n=>{const k=n.replace(/[\s\-_()·/]/g,'').toLowerCase();(g[k]=g[k]||[]).push(n)});Object.values(g).filter(a=>a.length>1).forEach(a=>out.push(['🔤 비슷한 운동 이름',a.map(n=>`${n} (${c[n]})`).join(' / '),'']));return out}}

// ===== Batch I =====
const DOWS='일월화수목금토';
// 🗓 휴무일 (동기화)
const OFFD=()=>{D.fav=D.fav||{};return D.fav.__off=Array.isArray(D.fav.__off)?D.fav.__off:[]};
const isOff=d=>OFFD().includes(d);
function offdHtml(){const L=OFFD().filter(d=>daysSince(d)<=0).sort();return `<div class="note">휴무일을 넣어 두면 그날 예약·‘올 것 같은 회원’ 대신 휴무 표시가 나오고, 예약 잡을 때 알려 줘요.</div><div class="row"><input id="offIn" type="date" class="grow"><button class="btn s" data-act="offAdd">추가</button></div>${L.map(d=>`<div class="li" style="cursor:default"><div class="grow">${md(d)} (${DOWS[new Date(d).getDay()]})</div><button class="mini" data-act="offDel" data-v="${d}">✕</button></div>`).join('')||'<div class="empty">등록한 휴무일이 없어요.</div>'}`}
Object.assign(PRO_ACT,{offAdd(){const v=($('#offIn')||{}).value;if(!v)return;if(!isOff(v))OFFD().push(v);save();render();PRO_ACT.toolO({dataset:{k:'offd'}})},offDel(b){D.fav.__off=OFFD().filter(x=>x!==b.dataset.v);save();render();PRO_ACT.toolO({dataset:{k:'offd'}})}});

// 🔁 고정 요일 수업 (예: 월목 19:00)
PRO_ACT.fixSet=function(b){const m=mem(b.dataset.id);if(!m)return;const cur=m.fix?m.fix.days.map(i=>DOWS[i]).join('')+(m.fix.time?' '+m.fix.time:''):'';const v=prompt(`${m.name} 고정 수업 요일 (예: 월목 19:00 / 지우려면 비우기)`,cur);if(v===null)return;const t=v.trim();if(!t){m.fix=null;save();render();return}
  const days=[...new Set(t.replace(/\d.*$/,'').split('').map(c=>DOWS.indexOf(c)).filter(i=>i>=0))].sort(),tm=(t.match(/(\d{1,2})(?::(\d{2}))?\s*$/)||[]);if(!days.length){toast('‘월목 19:00’처럼 적어 주세요');return}m.fix={days,time:tm[1]?`${String(tm[1]).padStart(2,'0')}:${tm[2]||'00'}`:''};save();render();toast('고정 요일 저장')};
// 날짜별 예약(수동 예약 + 고정 요일)
function bookOn(d){if(isOff(d))return [];const w=new Date(d).getDay();return D.members.filter(m=>!isLost(m)&&!isHold(m)).map(m=>m.nx&&m.nx.date===d?{m,time:m.nx.time||'',fx:false}:(m.fix&&m.fix.days.includes(w)&&!(m.nx&&daysSince(m.nx.date)<=0&&m.nx.date!==d&&daysSince(m.nx.date)>-7&&new Date(m.nx.date).getDay()===w)?{m,time:m.fix.time||'',fx:true}:null)).filter(Boolean).sort((a,b)=>(a.time||'99').localeCompare(b.time||'99'))}
{const _nb=nxBtn;nxBtn=function(m){return _nb.apply(this,arguments)+` <button class="mini" data-act="fixSet" data-id="${m.id}">🔁 ${m.fix?'고정 '+m.fix.days.map(i=>DOWS[i]).join('')+(m.fix.time?' '+m.fix.time:''):'고정 요일'}</button>`+(()=>{const L=(m.nxLog||[]).slice(-10);return L.length>=3?` <span class="sub">예약 지킴 ${L.filter(x=>x.ok).length}/${L.length}</span>`:''})()}}
nxCard=function(){if(cOn&&cOn())return '';const t=today(),tm=addDays(t,1);if(isOff(t))return `<div class="card"><div class="nm">🏖 오늘은 휴무일이에요</div>${bookOn(tm).length?`<div class="sub">내일 예약 ${bookOn(tm).length}건</div>`:''}</div>`;
  const R=[...bookOn(t).map(x=>Object.assign({d:t},x)),...bookOn(tm).map(x=>Object.assign({d:tm},x))].filter(x=>!(x.d===t&&sessAsc(x.m.id).some(s=>s.date===t)));if(!R.length)return '';
  return `<div class="card"><div class="nm">📅 예약한 수업 <span class="sub">수동 예약·고정 요일</span></div>${R.map(x=>`<div class="li" style="cursor:default"><div class="grow" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer"><div class="nm" style="font-size:14px">${x.d===t?'오늘':'내일'} ${x.time} · ${h(x.m.name)} ›${x.fx?' <span class="sub">🔁</span>':''}</div></div>${x.d===t?`<button class="mini" data-act="brief" data-id="${x.m.id}">⚡ 브리핑</button>`:`<button class="mini" data-act="remind" data-id="${x.m.id}" data-v="${x.time}">💬 안내</button>`}</div>`).join('')}</div>`};
// 💬 내일 수업 안내 문구
PRO_ACT.remind=function(b){const m=mem(b.dataset.id);if(!m)return;const tm=addDays(today(),1),t=`${nmS(m)} 회원님, 내일(${md(tm)} ${DOWS[new Date(tm).getDay()]}) ${b.dataset.v?b.dataset.v+' ':''}수업 안내드려요 😊\n편한 운동복으로 오시고, 몸 상태가 평소와 다르면 미리 말씀해 주세요.\n일정 변경이 필요하시면 오늘 중으로 편하게 연락 주세요!\n- ${CENTER} PT&헬스 서산점`;MSG=[['내일 안내',t]];openM('💬 내일 수업 안내 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">내일 수업 안내</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>`)};
// 📅 예약 지킴 기록: 새 예약을 잡거나 알림을 누를 때 지난 예약 결과를 남김
const nxLog=m=>{if(!m.nx||daysSince(m.nx.date)<1)return;m.nxLog=(m.nxLog||[]).concat({date:m.nx.date,ok:sessAsc(m.id).some(s=>s.date===m.nx.date)}).slice(-30)};
{const _ns=PRO_ACT.nxSet;PRO_ACT.nxSet=function(b){const m=mem(b.dataset.id);if(m)nxLog(m);const r=_ns.apply(this,arguments);if(m&&m.nx&&isOff(m.nx.date))toast(`⚠ ${md(m.nx.date)}은 휴무일로 등록돼 있어요`);return r}}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('nx:')){const m=mem(k.slice(3));if(m)nxLog(m)}return f.apply(this,arguments)}})();
// 🗓 앞으로 7일 예약
function nxwHtml(){const out=[];for(let i=0;i<7;i++){const d=addDays(today(),i),L=bookOn(d);out.push(`<div class="card"><div class="nm" style="font-size:14px">${md(d)} (${DOWS[new Date(d).getDay()]})${i===0?' 오늘':''} <span class="sub">${isOff(d)?'🏖 휴무':L.length+'건'}</span></div>${L.map(x=>`<div class="sub" data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer">${x.time||'시간 미정'} · ${h(x.m.name)}${x.fx?' 🔁':''} ›</div>`).join('')}</div>`)}return out.join('')+'<div class="note">🔁 = 고정 요일. 회원 화면 맨 위 [📅 다음 수업]·[🔁 고정 요일]로 넣어요.</div>'}

// 🧾 오늘 수업한 회원 중 다음 날짜 안 잡은 회원
{const _td=todayDone;todayDone=function(){return _td.apply(this,arguments)+nxNoneCard()}}

// 🗣 소통 스타일 (브리핑에 표시)
const CST=['칭찬 많이','숫자로 설명','짧고 간단히','자세히 설명','조용히 집중'];
PRO_ACT.csTog=function(b){const m=mem(b.dataset.id);if(!m)return;const v=b.dataset.v;m.cs=(m.cs||[]).includes(v)?m.cs.filter(x=>x!==v):(m.cs||[]).concat(v);save();render()};
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+`<details style="margin:-2px 0 8px"><summary class="sub">🗣 소통 스타일${(m.cs||[]).length?': '+m.cs.map(h).join('·'):' (눌러서 고르기)'}</summary><div class="chips">${CST.map(c=>`<button class="chip ${(m.cs||[]).includes(c)?'on':''}" data-act="csTog" data-id="${m.id}" data-v="${c}">${c}</button>`).join('')}</div></details>`}}
{const _bh=briefHtml;briefHtml=function(m){const o=_bh.apply(this,arguments);return (m.cs||[]).length?`<div class="sub" style="margin-bottom:6px">🗣 ${m.cs.map(h).join(' · ')}</div>`+o:o}}

// 🔻 이달 상담 → 체험 → 등록 (월간 숫자)


// 📤 회원 명단 CSV
PRO_ACT.rosterCsv=function(){const q=v=>`"${String(v==null?'':v).replace(/"/g,'""')}"`;const hd=['이름','목적','단계','남은 횟수','총 수업','마지막 수업','등록일','유입','목표','고정 요일','다음 예약','상태'];
  const rows=D.members.map(m=>{const a=sessAsc(m.id);return [m.name,m.goal,stgOf(m)?stgOf(m).s:'',remain(m),a.length,a.length?a[a.length-1].date:'',m.created||(a[0]||{}).date||'',m.src,m.goalTxt,m.fix?m.fix.days.map(i=>DOWS[i]).join('')+' '+(m.fix.time||''):'',m.nx?m.nx.date+' '+(m.nx.time||''):'',isLost(m)?'재등록 안 함':isHold(m)?'홀딩':'진행']});
  const txt='\ufeff'+[hd].concat(rows).map(r=>r.map(q).join(',')).join('\n');const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/csv'}));a.download=`회원명단_${today()}.csv`;a.click();toast('회원 명단을 내려받았어요')};

// ☀ 오늘 한눈에 (복사용)
function dayText(){const t=today(),B=bookOn(t),lk=likelyToday().filter(x=>!B.some(b=>b.m.id===x.m.id)),bd=D.members.filter(m=>bdLeft&&bdLeft(m)===0),al=alerts(),r=al.filter(a=>a[0]==='r');
  return `[${md(t)} (${DOWS[new Date(t).getDay()]}) 오늘 한눈에]${isOff(t)?'\n🏖 휴무일':''}\n\n📅 예약 ${B.length}건\n${B.map(x=>`• ${x.time||'시간 미정'} ${x.m.name}${x.m.memo?' (📌'+x.m.memo+')':''}`).join('\n')||'• 없음'}\n\n🔮 올 수도 있는 회원\n${lk.slice(0,6).map(x=>'• '+x.m.name).join('\n')||'• 없음'}${bd.length?`\n\n🎂 오늘 생일: ${bd.map(m=>m.name).join(', ')}`:''}\n\n🔴 꼭 할 일 ${r.length}건 · 전체 알림 ${al.length}건\n${r.slice(0,3).map(a=>'• '+String(a[1]).replace(/ — .*$/,'').slice(0,50)).join('\n')}\n\n🗒 센터 할 일 ${TODO().filter(x=>!x.ok).length}개`}
{const _lc=likelyCard;likelyCard=function(){return isOff(today())?'':_lc.apply(this,arguments)}}
{const _lt=likelyToday;likelyToday=function(){const B=new Set(bookOn(today()).map(x=>x.m.id));return _lt.apply(this,arguments).filter(x=>!B.has(x.m.id))}}

// ===== Batch J: 매출·영업 =====
const manw=n=>{n=Math.round(n||0);return n>=10000?(Math.round(n/1000)/10).toLocaleString()+'만원':n.toLocaleString()+'원'};
// 💰 결제 기록 (회원별)
const payOf=m=>m.pay||[];
function payParse(v){const t=String(v||'').replace(/,/g,'').trim();const a=t.match(/(\d+(?:\.\d+)?)\s*(만)?/);if(!a)return null;let amt=+a[1];if(a[2]||amt<10000)amt=amt*10000;const n=(t.slice(a.index+a[0].length).match(/(\d+)\s*회/)||[])[1];const memo=t.slice(a.index+a[0].length).replace(/\d+\s*회/,'').trim();return {amt,n:n?+n:'',memo}}





// 재등록 기록 뒤 결제 금액도 이어서
{PRO_ACT.rrDone=function(b){const m=mem(b.dataset.id),n0=m&&(m.renew||[]).length;const r=OPS_ACT.rrDone.apply(this,arguments);if(m&&(m.renew||[]).length>n0){save();const add=m.renew[m.renew.length-1].add;setTimeout(()=>{const v=prompt(`결제 금액도 기록할까요? (예: 132만 카드) — 건너뛰려면 취소`);const p=v&&payParse(v);if(p){m.pay=payOf(m).concat({date:today(),amt:p.amt,n:p.n||add,memo:p.memo,ct:Date.now()});save();render();toast('결제도 기록했어요')}},50)}return r}}

// ⏳ 이용 기간 (만료일) + 2주 전 알림

function expAlert(m,o){if(!m.exp||isLost(m))return;const left=-Math.round(daysSince(m.exp));const r=remain(m);if(left<0||left>14||(r!=null&&r<=0))return;o.push([left<=3?'r':'y',`⏳ ${m.name} · 이용 기간 ${left===0?'오늘 끝나요':left+'일 남음'}${r!=null?` (남은 ${r}회)`:''} — 남은 횟수 소진 일정·연장 안내`,m.id])}

// 📊 이달 매출 (결제 기록 기준) · 지난달 비교 · 객단가
const payMon=k=>[].concat(...D.members.map(m=>payOf(m).filter(x=>x.date.slice(0,7)===k)));

// 🎯 월 매출 목표 (목표 줄)


// 🧮 할인 계산기 + 견적 문구 + 빈도별 추천 패키지



// 🧭 유입 경로별 이달 상담 (월간 숫자)


// 🧹 오래된 상담 정리 (60일 넘게 진행 중)



// ===== Batch K: 수업 화면·PT 판단 =====
// 🧯 수업 화면 배너: 수업 전 통증 높음 · 수업 후 통증 크게 오름 · 오늘 최고 기록 · 경과 시간
function sessBanner(s){const o=[],pre=num(s.pre),post=num(s.post);
  if(pre!=null&&pre>=6)o.push(`<div class="bx r">🧯 ${(()=>{const v=dpOf(s),n=v&&duoNames(mem(s.mid));return n?h(n.filter((_,j)=>v[j]===pre).join('·'))+'님 ':''})()}오늘 불편감 ${pre}점 — 오늘은 강도를 낮추고 호흡·가동성·통증 없는 범위 위주로. 평소와 다른 통증(저림·힘 빠짐·밤에 심해짐)이면 진료를 먼저 권해 주세요.</div>`);
  if(pre!=null&&post!=null&&post-pre>=2)o.push(`<div class="bx y">⚠ 수업 후 통증이 ${post-pre}점 올랐어요 — 원인 동작을 📌 다음 수업 메모에 남기고, 오늘 저녁·내일 상태를 한 번 물어봐 주세요.</div>`);
  const dV=dpOf(s),dN=dV&&duoNames(mem(s.mid));if(dN)dV.forEach((v,j)=>{const H=dpHist(mem(s.mid),j),i=H.findIndex(x=>x.id===s.id),a=H[i-1];if(v!=null&&a&&a.one&&v-nPre(a)>=2)o.push(`<div class="bx y">⚠ ${h(dN[j])}님이 지난번(${md(a.date)} ${h(a.pre)}점)보다 ${v-nPre(a)}점 올랐어요. 그 사이 무리한 일이 있었는지 묻고, 무게나 범위를 줄여 시작해 보세요.</div>`)});
  const pv=!dN&&pre!=null&&painPv(s);if(pv&&pre-nPre(pv)>=2)o.push(`<div class="bx y">⚠ 지난번(${md(pv.date)} ${h(pv.pre)}점)보다 ${pre-nPre(pv)}점 올랐어요. 그 사이 무리한 일이 있었는지 묻고, 무게나 범위를 줄여 시작해 보세요.</div>`);
  const pr=s.date===today()?prOf(s):[];if(pr.length)o.push(`<div class="bx g">🏅 오늘 최고 기록: ${pr.map(h).join(', ')} <button class="mini" data-act="prMsg" data-id="${s.id}">축하 문구</button></div>`);
  return o.length?`<div style="margin-bottom:8px">${o.join('')}</div>`:''}
PRO_ACT.prMsg=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!m)return;const t=`${nmS(m)} 회원님, 오늘 ${prOf(s).join(', ')} 최고 기록 세우셨어요 🎉\n자세를 지키면서 올린 기록이라 더 의미가 있어요. 오늘 정말 수고 많으셨어요!\n- ${CENTER} PT&헬스 서산점`;MSG=[['최고 기록',t]];openM('🏅 최고 기록 축하 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">축하 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>`)};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const mn=$('#main'),b=sessBanner(s);if(b&&mn&&mn.firstElementChild)mn.firstElementChild.insertAdjacentHTML('afterend',b);if(s.date===today()&&s.ct){const mi=Math.floor((Date.now()-s.ct)/60000);if(mi>=0&&mi<180){const hs=$('#hsub');if(hs)hs.textContent+=` · ⏱ ${mi}분째`}}}catch(e){}return r}}

// 🪜 다음 단계로 넘어가는 기준 (현장 참고 기준)
const STGNX=['일상 동작 통증이 3점 이하로 2주 이상 유지 · 수업 후 통증이 오르지 않음','목표 관절 움직임 범위가 늘고 · 그 범위에서 통증 없이 움직임','한 발 서기·플랭크 등 자세 유지 30초 안팎 · 보상 동작(허리 꺾임·무릎 모임) 줄어듦','주요 운동 자세가 안정적이고 · 무게를 올려도 통증 반응이 없음'];
{const _sb=stgBox;stgBox=function(m){const o=_sb.apply(this,arguments),x=stgOf(m),i=x?STG2.indexOf(x.s):-1;if(i<0||!STGNX[i])return o;const ps=sessAsc(m.id).slice(-4).map(s=>num(s.pre)).filter(v=>v!=null),av=ps.length?ps.reduce((a,b)=>a+b,0)/ps.length:null;
  return o+`<div class="note" style="margin-top:4px">➡ ‘${STG2[i+1]}’ 단계로 넘어가는 기준(현장 참고): ${STGNX[i]}${av!=null?` · 최근 ${ps.length}회 수업 전 통증 평균 ${fmt(av)}점`:''}</div>`}}

// 😮‍💨 피로 신호: 최근 3회 RPE 8~10 · 컨디션 ‘힘듬/불편함’ 2회 연속
function tiredAlert(m,o){if(isLost(m))return;const a=sessAsc(m.id).filter(s=>daysSince(s.date)<=21);const r=a.slice(-3);if(r.length===3&&r.every(s=>s.rpe==='8~10'))o.push(['y',`😮‍💨 ${m.name} · 최근 3회 운동 강도(RPE)가 모두 8~10 — 회복·수면 확인, 다음 수업은 강도 조절 고려`,m.id]);
  const c=a.slice(-2);if(c.length===2&&c.every(s=>s.cond==='힘듬'||s.cond==='불편함'))o.push(['y',`😮‍💨 ${m.name} · 컨디션 ‘${c[1].cond}’이 2회 연속 — 생활(수면·업무·식사) 안부 묻기`,m.id])}

// 🔄 같은 루틴 6회 연속 → 변화 제안 · 🏋 추정 1RM (브리핑)
function rtSame(m){const a=sessAsc(m.id).slice(-6);return a.length===6&&a[0].routine&&a.every(s=>s.routine===a[0].routine)?a[0].routine:''}
const e1=i=>{const k=kgNum(i),r=num(i.reps);return k>0&&r>0&&r<=20?k*(1+r/30):null};
function e1Box(m){const ss=sessAsc(m.id),c={};ss.slice(-8).forEach(s=>s.items.forEach(i=>{if(i.sec==='본운동'&&e1(i))c[i.n]=(c[i.n]||0)+1}));const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);if(!top.length)return '';
  const best=(n,L)=>Math.max(0,...[].concat(...L.map(s=>s.items.filter(i=>i.n===n).map(i=>e1(i)||0))));const R=top.map(n=>{const now=Math.round(best(n,ss.slice(-4))),old=Math.round(best(n,ss.slice(-12,-4)));return old&&now>old?`${h(n)} <b>${fmt(old)} → ${fmt(now)}kg</b>`:''}).filter(Boolean);
  return R.length?`<div class="note" style="margin-top:6px">🏋 힘이 는 운동 (한 번에 들 수 있는 무게 추정): ${R.join(' · ')}</div>`:''}
{const _bh=briefHtml;briefHtml=function(m){const o=_bh.apply(this,arguments),r=rtSame(m);return o+(r?`<div class="note" style="margin-top:6px">🔄 ‘${h(r)}’ 루틴을 6회 연속 했어요 → 운동 순서·도구·템포를 하나 바꿔 자극 변화를 줘 보세요</div>`:'')+e1Box(m)}}

// 🩺 진단·수술 이력은 있는데 의사 소견 칸이 비어 있음
function medAlert(m,o){if(isLost(m)||(lastD(m)??999)>60)return;const f=cf(m);if((String(f.h0||'').trim()||String(f.h2||'').trim())&&!String(f.h6||'').trim())o.push(['y',`🩺 ${m.name} · 진단·수술 이력이 있는데 ‘의사 소견’ 칸이 비어 있어요 — 확인해서 적어 두기`,m.id,'med:'+m.id])}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k.startsWith('med:')){closeM&&closeM();D.ui.tab='mem';D.ui.mview=k.slice(4);D.ui.msub='card';render();scrollTo(0,0);return}return f.apply(this,arguments)}})();

// 🙋 회원 요청사항 (처리 체크 · 3일 넘으면 알림)
PRO_ACT.reqAdd=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt(`${m.name} 회원 요청사항 (예: 다음 주부터 저녁 7시로 변경)`);if(!v||!v.trim())return;m.req=(m.req||[]).concat({date:today(),t:v.trim(),ct:Date.now()});save();render()};
PRO_ACT.reqDone=function(b){const m=mem(b.dataset.id),x=m&&(m.req||[]).find(x=>String(x.ct)===b.dataset.v);if(!x)return;x.done=today();save();render();toast('처리 완료')};
function reqBox(m){const L=(m.req||[]).filter(x=>!x.done);return `${L.map(x=>`<div class="bx y" style="margin-bottom:6px">🙋 요청 (${md(x.date)}): ${h(x.t)} <button class="mini" data-act="reqDone" data-id="${m.id}" data-v="${x.ct}">✔ 처리</button></div>`).join('')}`}
function reqAlert(m,o){(m.req||[]).filter(x=>!x.done&&daysSince(x.date)>=3).forEach(x=>o.push(['y',`🙋 ${m.name} · 요청사항 ${Math.floor(daysSince(x.date))}일째 처리 전: ${String(x.t).slice(0,25)}`,m.id]))}
{const _kb=keyBar;keyBar=function(m){return reqBox(m)+_kb.apply(this,arguments)}}
{const _nb=nxBtn;nxBtn=function(m){return _nb.apply(this,arguments)+` <button class="mini" data-act="reqAdd" data-id="${m.id}">🙋 요청 기록</button>`}}

// ===== Batch L: 운영·연락 =====
// 🔓 오픈·마감 체크 (매일 새로)




// 🔧 장비 점검 (주기 지나면 알림)
const EQ=()=>{D.fav=D.fav||{};return D.fav.__eq=Array.isArray(D.fav.__eq)?D.fav.__eq:[]};
const eqDue=e=>daysSince(e.last||'2000-01-01')>=(+e.cyc||30);

function eqAlert(o){const L=EQ().filter(eqDue);if(L.length)o.push(['y',`🔧 장비 점검할 때 ${L.length}개 · ${L.slice(0,3).map(e=>e.n).join(', ')}`,null,'eq:'])}
(()=>{const f=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(k==='eq:')return PRO_ACT.toolO({dataset:{k:'eq'}});return f.apply(this,arguments)}})();

// ⭐ 즐겨찾는 회원 (목록 맨 위) · 📱 전화번호 · 바로 전화·문자
PRO_ACT.starTog=function(b){const m=mem(b.dataset.id);if(!m)return;m.star=!m.star;save();render()};
PRO_ACT.phoneSet=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt(`${m.name} 전화번호 (예: 010-1234-5678 / 지우려면 비우기)`,m.phone||'');if(v===null)return;m.phone=v.replace(/[^\d-]/g,'');save();render()};
const telOf=m=>String(m&&m.phone||'').replace(/\D/g,'');
{const _nb=nxBtn;nxBtn=function(m){const t=telOf(m);return `<button class="mini" data-act="starTog" data-id="${m.id}">${m.star?'⭐':'☆'}</button> `+_nb.apply(this,arguments)+(t?` <a class="mini" href="tel:${t}">📞 전화</a> <a class="mini" href="sms:${t}">💬 문자</a> <button class="mini" data-act="phoneSet" data-id="${m.id}">✎</button>`:` <button class="mini" data-act="phoneSet" data-id="${m.id}">📱 번호</button>`)}}
{const _ms=memSorted;memSorted=function(){const L=_ms.apply(this,arguments);return L.filter(m=>m.star).concat(L.filter(m=>!m.star))}}
// 💬 회원 메시지 창에서 문자 앱으로 바로
const smsHref=(m,t)=>`sms:${telOf(m)}${/iPhone|iPad/.test(navigator.userAgent)?'&':'?'}body=${encodeURIComponent(t)}`;
{const _mm=msgModal;msgModal=function(m,s){_mm.apply(this,arguments);if(!m||!MODAL||!telOf(m))return;const f0=MODAL.f;MODAL.f=()=>{const o=f0();return o+`<div class="card"><div class="nm" style="font-size:14px">📱 문자 앱으로 보내기 <span class="sub">${h(m.phone)}</span></div><div class="chips" style="margin-top:6px">${(MSG||[]).slice(0,8).map(x=>`<a class="chip" href="${h(smsHref(m,x[1]))}">${h(String(x[0]).slice(0,12))}</a>`).join('')}</div></div>`};$('#mb').innerHTML=MODAL.f();hydrate()}}

// 🔴 아래 탭에 급한 알림 수
{const _nv=nav;nav=function(){_nv.apply(this,arguments);try{const n=alerts().filter(a=>a[0]==='r').length;const b=document.querySelector('#nav [data-t="cls"] i');if(n&&b)b.insertAdjacentHTML('beforeend',`<span style="position:absolute;margin:-4px 0 0 -2px;background:#e24840;color:#fff;border-radius:9px;font-size:10px;padding:0 5px;font-style:normal">${n}</span>`)}catch(e){}}}

// ⚠ 상담 목록에 이미 회원인 이름


// 📣 이번 주 글 목표 (목표 줄)



// 📷 인스타 스토리 문구 (이름 없이)
function storyText(){const S=D.sessions.filter(s=>daysSince(s.date)>=0&&daysSince(s.date)<7&&mem(s.mid)),c={};S.forEach(s=>s.items.forEach(i=>{if(i.sec==='본운동'&&i.n)c[i.n]=(c[i.n]||0)+1}));const top=Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>x[0]);const pd=S.filter(s=>painD(s)!=null),dn=pd.filter(s=>painD(s)<0).length;
  return `이번 주 ${CENTER} 💪\n\n수업 ${S.length}회${top.length?`\n많이 한 운동: ${top.join(' · ')}`:''}${pd.length?`\n수업 후 통증 점수가 내려간 날 ${dn}/${pd.length}회 (회원 자기 보고)`:''}\n\n통증 없는 범위에서, 자세부터 차근차근.\n#서산PT #예천동PT #서산체형교정`}

// 📋 활동 회원 명단 복사 (공지 대상)
function rosterText(){const L=D.members.filter(m=>!isLost(m)&&(lastD(m)??999)<=60).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko'));return `[활동 회원 ${L.length}명 · ${md(today())}]\n`+L.map(m=>m.name+(m.phone?' '+m.phone:'')).join('\n')}

// ===== Batch M: 회원 케어·분석 =====
// 🎁 소개 부탁하기 좋은 회원 (만족도 9~10 · 4주+ 연속 출석 · 목표 달성, 90일 안에 소개 부탁 안 함)



// ⭐ 받은 후기 모음 (동의 여부 함께)
const RVS=()=>{D.fav=D.fav||{};return D.fav.__rv=Array.isArray(D.fav.__rv)?D.fav.__rv:[]};
PRO_ACT.rvAdd=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt(`${m.name} 회원에게 받은 후기 (카톡·말로 들은 내용 그대로)`);if(!v||!v.trim())return;const ok=confirm('홍보에 써도 된다고 동의받았나요? (확인=예 / 취소=아직)');RVS().push({mid:m.id,name:m.name,t:v.trim(),date:today(),ok});save();render();toast('후기를 저장했어요')};




// 🏷 라벨·📍 동네 (회원 화면) → 목록 필터 · 분포
const AREAS=['예천동','동문동','읍내동','석림동','수석동','음암면','기타'];
PRO_ACT.areaSet=function(b){const m=mem(b.dataset.id);if(!m)return;m.area=m.area===b.dataset.v?'':b.dataset.v;save();render()};
PRO_ACT.lblSet=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt('라벨 (쉼표로 여러 개, 예: VIP, 가족, 아침반)',(m.lbl||[]).join(', '));if(v===null)return;m.lbl=uniq(v.split(',').map(x=>x.trim()).filter(Boolean));save();render()};
const allLbl=()=>uniq([].concat(...D.members.filter(m=>!isLost(m)).map(m=>m.lbl||[])));
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+`<details style="margin:-2px 0 8px"><summary class="sub">🏷 ${(m.lbl||[]).length?m.lbl.map(h).join('·'):'라벨'} · 📍 ${m.area?h(m.area):'동네'}</summary><div class="chips">${AREAS.map(a=>`<button class="chip ${m.area===a?'on':''}" data-act="areaSet" data-id="${m.id}" data-v="${a}">${a}</button>`).join('')}<button class="chip" data-act="lblSet" data-id="${m.id}">🏷 라벨 고치기</button><button class="chip" data-act="rvAdd" data-id="${m.id}">⭐ 후기 저장</button></div></details>`}}
{const _ms=memSorted;memSorted=function(){const f=D.ui.mf||'';if(!f.startsWith('l:'))return _ms.apply(this,arguments);D.ui.mf='';try{return _ms.apply(this,arguments).filter(m=>(m.lbl||[]).includes(f.slice(2)))}finally{D.ui.mf=f}}}
{const _mb=memBar;memBar=function(){const o=_mb.apply(this,arguments),L=allLbl(),f=D.ui.mf||'';if(!L.length)return o;const i=o.lastIndexOf('</div>');return o.slice(0,i)+`<div class="chips" style="margin-top:6px">${L.map(l=>`<button class="chip ${f==='l:'+l?'on':''}" data-act="mFil" data-v="l:${h(l)}">🏷 ${h(l)}</button>`).join('')}</div>`+o.slice(i)}}

// 📊 분석 (월간 숫자, 이번 달 화면에서만)







// ===== Batch N: 연말 결산·새해 =====
function yrData(y){const S=D.sessions.filter(s=>s.date.slice(0,4)===y&&mem(s.mid)),first={};D.members.forEach(m=>{const a=sessAsc(m.id);if(a.length)first[m.id]=a[0].date});
  const mon=[];for(let i=1;i<=12;i++){const k=`${y}-${String(i).padStart(2,'0')}`;mon.push({k,s:S.filter(s=>s.date.slice(0,7)===k).length,n:Object.values(first).filter(d=>d.slice(0,7)===k).length,p:payMon(k).reduce((a,x)=>a+x.amt,0)})}
  const c={},ex={};S.forEach(s=>{c[s.mid]=(c[s.mid]||0)+1;s.items.forEach(i=>{if(i.sec==='본운동'&&i.n)ex[i.n]=(ex[i.n]||0)+1})});
  const ren=[].concat(...D.members.map(m=>(m.renew||[]).filter(r=>r.date.slice(0,4)===y))).length,lead=LEADS().filter(l=>(l.date||'').slice(0,4)===y).length;
  return {S,mon,nw:Object.values(first).filter(d=>d.slice(0,4)===y).length,mem:Object.keys(c).length,ren,lead,pay:mon.reduce((a,x)=>a+x.p,0),top:Object.entries(c).sort((a,b)=>b[1]-a[1]).slice(0,5),ex:Object.entries(ex).sort((a,b)=>b[1]-a[1]).slice(0,5)}}




// 🎯 새해 목표 (동기화) + 목표 줄 진행
const YG=()=>{D.fav=D.fav||{};return D.fav.__yg=D.fav.__yg||{}};
function ygHtml(){const y=String(+today().slice(0,4)+(today().slice(5,7)==='12'?1:0)),g=YG()[y]||(YG()[y]={});return `<div class="note">${y}년 목표를 적어 두면 ${y}년부터 목표 줄에 진행률이 떠요. (센터 기준: 월 신규 5명 → 연 60명, 재등록률 70%)</div><div class="grid g2"><div class="fld"><label>연 신규 회원</label>${inp(g,'nw',{im:'numeric',ph:'예: 60'})}</div><div class="fld"><label>재등록률 %</label>${inp(g,'rr',{im:'numeric',ph:'예: 70'})}</div><div class="fld"><label>연 결제 매출(만원)</label>${inp(g,'pay',{im:'numeric',ph:'예: 9600'})}</div><div class="fld"><label>한 줄 다짐</label>${inp(g,'memo',{ph:'예: 회원 관리 누락 0건'})}</div></div>`}
function ygLine(){const y=today().slice(0,4),g=YG()[y];if(!g||!(num(g.nw)||num(g.pay)))return '';const d=yrData(y),p=[];if(num(g.nw))p.push(`신규 ${d.nw}/${num(g.nw)}명`);if(num(g.pay))p.push(`결제 ${manw(d.pay)}/${manw(num(g.pay)*10000)}`);return `<div class="sub" style="margin-top:4px">🎯 ${y}년 목표: ${p.join(' · ')}${g.memo?` · ‘${h(g.memo)}’`:''}</div>`}

// 🎊 회원별 올해 기록 감사 문구 (회원 메시지 창)
function yrMemText(m){const y=today().slice(0,4),a=sessAsc(m.id).filter(s=>s.date.slice(0,4)===y);if(!a.length)return '';const pr={};a.forEach(s=>s.items.forEach(i=>{const k=kgNum(i);if(i.sec==='본운동'&&k>0){if(!pr[i.n])pr[i.n]=[k,k];pr[i.n][1]=Math.max(pr[i.n][1],k)}}));const best=Object.entries(pr).filter(([n,[a0,b0]])=>b0>a0).sort((x,z)=>(z[1][1]-z[1][0])/z[1][0]-(x[1][1]-x[1][0])/x[1][0])[0];
  const ps=a.map(s=>num(s.pre)).filter(v=>v!=null),p0=ps.slice(0,3),p1=ps.slice(-3),av=x=>x.reduce((q,w)=>q+w,0)/x.length;
  return `${nmS(m)} 회원님, ${y}년 한 해 정말 수고 많으셨어요 🙏\n\n• 함께한 수업 ${a.length}회 (${md(a[0].date)}~)${best?`\n• ${best[0]} ${fmt(best[1][0])}kg → ${fmt(best[1][1])}kg`:''}${ps.length>=6&&av(p1)<av(p0)?`\n• 수업 전 통증 점수 평균 ${fmt(av(p0))} → ${fmt(av(p1))} (직접 적어 주신 점수 기준)`:''}\n\n꾸준히 나와 주셔서 만든 변화예요. ${+y+1}년에도 다치지 않고 더 편한 몸 만들어 가요!\n새해 복 많이 받으세요 😊\n- ${CENTER} PT&헬스 서산점`}
PRO_ACT.yrMem=function(b){const m=mem(b.dataset.id),t=m&&yrMemText(m);if(!t){toast('올해 수업 기록이 없어요');return}MSG=[['올해 기록',t]];openM('🎊 올해 기록 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">올해 기록 감사 문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(t)}</pre></div>`)};
{const _mm=msgModal;msgModal=function(m,s){_mm.apply(this,arguments);const mo=+today().slice(5,7);if(!m||!MODAL||(mo!==12&&mo!==1))return;const f0=MODAL.f;MODAL.f=()=>f0()+`<button class="btn o w" data-act="yrMem" data-id="${m.id}" style="margin-top:8px">🎊 올해 기록 감사 문구</button>`;$('#mb').innerHTML=MODAL.f();hydrate()}}

// 🎉 1월 이벤트 문구 · 💤 쉬는 회원 새해 복귀 문구




// 👆 회원 이름 누르면 회원 화면 (창이 열려 있으면 닫고 요약으로)
PRO_ACT.memOpen=function(b){const id=b&&b.dataset&&b.dataset.id;if(!id||!mem(id))return;if(MODAL)closeM();D.ui.tab='mem';D.ui.mview=id;D.ui.msub='sum';D.ui.sid='';render();scrollTo(0,0)};

// ⌨ 한글 입력 끊김 방지: 글자를 조합하는 동안에는 화면을 다시 그리지 않고, 조합이 끝나면 한 번에 반영
document.addEventListener('input',e=>{if(!e.isComposing)return;const t=e.target;if(t.dataset.inp==='memq'){D.ui.mq=t.value;e.stopImmediatePropagation();return}if(t.dataset.o!=null&&t.dataset.re){try{R[t.dataset.o][t.dataset.f]=t.value}catch(x){}e.stopImmediatePropagation()}},true);
document.addEventListener('compositionend',e=>{const t=e.target;if(!t||!t.dataset)return;if(t.dataset.inp==='memq'||(t.dataset.o!=null&&t.dataset.re))setTimeout(()=>{if(document.body.contains(t))t.dispatchEvent(new Event('input',{bubbles:true}))},0)});
{const _as=allSearch;allSearch=function(q){return isCho(String(q||'').trim())?`<div class="note">초성으로 회원 이름을 찾고 있어요 (예: ㄱㄷㅇ → 김도연)</div>`:_as.apply(this,arguments)}}

// ===== Batch O: 폰에서 쓰기 편하게 =====
// ◀ 안드로이드 뒤로 버튼: 앱이 꺼지지 않고 한 단계씩 뒤로 (창 → 회원/수업 화면 → 수업 탭)
function appBack(){if(MODAL){closeM();render();return true}if(D.ui.tab==='cls'&&D.ui.sid){A.back();return true}if(D.ui.tab==='mem'&&D.ui.mview){D.ui.mview='';render();memScrollRestore();return true}if(D.ui.tab!=='cls'){D.ui.tab='cls';D.ui.sid='';render();scrollTo(0,0);return true}return false}
try{history.pushState({nbf:1},'');addEventListener('popstate',()=>{if(appBack())history.pushState({nbf:1},'');else history.back()})}catch(e){}

// ↩ 회원 목록 스크롤 위치 기억 · 🕘 최근 본 회원
let MEMY=0;
function memScrollRestore(){const y=MEMY;setTimeout(()=>scrollTo(0,y),0)}
{const _mo=PRO_ACT.memOpen;PRO_ACT.memOpen=function(b){if(D.ui.tab==='mem'&&!D.ui.mview)MEMY=scrollY;const id=b&&b.dataset&&b.dataset.id;if(id&&mem(id)){D.ui.recent=[id].concat((D.ui.recent||[]).filter(x=>x!==id)).slice(0,6)}return _mo.apply(this,arguments)}}
PRO_ACT.tab=function(b){const was=D.ui.tab==='mem'&&D.ui.mview,t=b.dataset.t;D.ui.tab=t;if(t!=='cls')D.ui.sid='';if(t==='mem')D.ui.mview='';render();if(was&&t==='mem')memScrollRestore();else scrollTo(0,0)};
function recentBar(){const L=(D.ui.recent||[]).map(mem).filter(Boolean);return L.length?`<div class="chips" style="margin-bottom:8px"><span class="sub" style="align-self:center">🕘 최근</span>${L.map(m=>`<button class="chip" data-act="memOpen" data-id="${m.id}">${h(m.name)}</button>`).join('')}</div>`:''}
{const _mt=memTools;memTools=function(){return recentBar()+_mt.apply(this,arguments)}}

// ✕ 검색어 지우기 · 섞인 초성 검색 (예: 김ㄷ → 김도연)
PRO_ACT.mqClr=function(){D.ui.mq='';render();const e=document.querySelector('[data-inp=memq]');if(e)e.focus()};
{const _mb=memBar;memBar=function(){const o=_mb.apply(this,arguments);if(!(D.ui.mq||'').trim())return o;return o.replace('data-inp="memq"','data-inp="memq" style="padding-right:40px"').replace(/(<input[^>]*data-inp="memq"[^>]*>)/,'<div style="position:relative">$1<button class="mini" data-act="mqClr" style="position:absolute;right:6px;top:50%;transform:translateY(-50%)">✕</button></div>')}}
const mixMatch=(name,q)=>{const n=String(name||'').replace(/\s/g,''),c=choOf(n);for(let i=0;i+q.length<=n.length;i++){let ok=true;for(let j=0;j<q.length;j++){const x=q[j];if(!(n[i+j]===x||(/[ㄱ-ㅎ]/.test(x)&&c[i+j]===x))){ok=false;break}}if(ok)return true}return false};
{const _ms=memSorted;memSorted=function(){const q=(D.ui.mq||'').trim().replace(/\s/g,'');if(!q||isCho(q)||!/[ㄱ-ㅎ]/.test(q)||!/[가-힣]/.test(q))return _ms.apply(this,arguments);D.ui.mq='';try{return _ms.apply(this,arguments).filter(m=>mixMatch(m.name,q))}finally{D.ui.mq=q}}}

// 👆 작은 버튼 크게 (손가락으로 누르기 쉽게)
{const st=document.createElement('style');st.textContent='.mini{min-height:32px;padding:6px 10px;font-size:13px;display:inline-flex;align-items:center;gap:2px;text-decoration:none}.chip{min-height:34px}';document.head.appendChild(st)}

// 🔢 숫자 칸 누르면 전체 선택 (무게·횟수 바로 고쳐 쓰기)
document.addEventListener('focusin',e=>{const t=e.target;if(t.tagName==='INPUT'&&/numeric|decimal/.test(t.getAttribute('inputmode')||'')&&t.value)setTimeout(()=>{try{t.select()}catch(x){}},0)});

// ⬆ 맨 위로 버튼 (길게 내려갔을 때)
{const bt=document.createElement('button');bt.textContent='⬆';bt.setAttribute('aria-label','맨 위로');bt.style.cssText='position:fixed;left:14px;bottom:86px;z-index:40;width:44px;height:44px;border-radius:22px;border:0;background:#53707fdd;color:#fff;font-size:18px;display:none;box-shadow:0 2px 6px #0003';bt.onclick=()=>scrollTo({top:0,behavior:'smooth'});document.body.appendChild(bt);addEventListener('scroll',()=>{bt.style.display=scrollY>1200&&!MODAL?'block':'none'},{passive:true})}


// ===== Batch P: 📸 4컷 운동 리포트 · ↔ 전후 사진 간단 보내기 =====
// 기존 수업정리 이미지 ‘오늘의 수업 사진’: 최대 4장(2×2)
drawSess=async function(c,y,s){const L=spSel(s),ims=[];for(const id of L){try{const v=await IDB.get(id);if(v){const im=await loadImg(v);im._cap=phCap(id);ims.push(im)}}catch(e){}}
  if(!ims.length)return y;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('오늘의 수업 사진',70,y);y+=24;return gridPh(c,ims,60,y,960)+60};
function gridPh(c,ims,x,y,W){const g=20,n=ims.length;if(n===1){drawCover(c,ims[0],x,y,W,Math.round(W*0.66));return y+Math.round(W*0.66)+g}const w=(W-g)/2,hh=Math.round(w*1.15);
  if(n===2){drawCover(c,ims[0],x,y,w,hh);drawCover(c,ims[1],x+w+g,y,w,hh);return y+hh+g}
  if(n===3){drawCover(c,ims[0],x,y,w,hh);drawCover(c,ims[1],x+w+g,y,w,hh);drawCover(c,ims[2],x,y+hh+g,W,Math.round(w*0.8));return y+hh+g+Math.round(w*0.8)+g}
  const h2=Math.round(w*1.0);ims.forEach((im,i)=>{const wd=i===n-1&&n%2;drawCover(c,im,x+(i%2)*(w+g),y+Math.floor(i/2)*(h2+g),wd?W:w,h2)});return y+Math.ceil(n/2)*(h2+g)}
const PHM=8;
// 📸 4컷 운동 리포트 (사진 최대 4장 + 오늘 운동 요약 한 장)
let F4=null;
const F4OPT=[['ex','오늘 한 운동'],['good','좋았던 점'],['pain','불편감 점수'],['hw','홈 과제'],['hide','이름 가리기(홍보용)']];
async function drawFour(m,s){const sel=(F4.sel||[]).filter(id=>F4.pool.includes(id)).slice(0,PHM),ims=[];for(const id of sel){try{const v=await IDB.get(id);if(v){const im=await loadImg(v);im._cap=phCap(id);ims.push(im)}}catch(e){}}
  const o=F4.o,cv=document.createElement('canvas');cv.width=1080;cv.height=4600;const c=cv.getContext('2d'),nc=Math.max(4,ims.length);c.fillStyle='#fff';c.fillRect(0,0,1080,4600);
  c.fillStyle='#53707f';c.fillRect(0,0,1080,150);c.fillStyle='#fff';c.font='bold 46px sans-serif';c.fillText(F4.mon?`📸 ${+F4.mon.slice(5)}월의 운동 ${nc}컷`:`📸 오늘의 운동 ${nc}컷`,60,72);c.font='30px sans-serif';const nm=o.hide?nmHide(m.name):nmS(m);c.fillText(F4.mon?`${nm} 회원님 · ${F4.mon.replace('-','.')} · 이번 달 ${F4.n}회`:`${nm} 회원님 · ${md(s.date)} (${'일월화수목금토'[new Date(s.date).getDay()]}) · ${noOf(s)}회차`,60,122);
  let y=190;if(ims.length)y=gridPh(c,ims,60,y,960);else y-=20;
  c.fillStyle='#222';const sec=(t)=>{y+=40;c.font='bold 36px sans-serif';c.fillStyle='#53707f';c.fillText(t,60,y);y+=54;c.fillStyle='#222';c.font='32px sans-serif'};
  if(o.ex&&F4.mon){const MS=sessAsc(m.id).filter(x=>x.date.slice(0,7)===F4.mon),pr=uniq([].concat(...MS.map(prOf)));sec('💪 이번 달');c.fillText(`• 수업 ${MS.length}회${streakWk(m)>=3?` · ${streakWk(m)}주 연속 출석`:''}`,70,y);y+=48;pr.slice(0,3).forEach(p=>{c.fillStyle='#2a9d5c';c.fillText('🏅 '+p,70,y);y+=48});c.fillStyle='#222';y+=6}
  else if(o.ex){const L0=sendEx(s),L=L0.slice(0,L0.length>7?6:7);if(L.length){sec('💪 오늘 한 운동');L.forEach(({i})=>{const w=sdW(i,m,o.hide),r=sdRp(i),tl=lrOf(i)?` (마지막 ${lrOf(i)}회)`:'';if(w.length>1){y=wrapTxt(c,`• ${sdNm(i.n)}${r?'  '+r:''}${tl}`,70,y,940,46);c.fillStyle='#555';w.forEach(x=>{y=wrapTxt(c,x,100,y,910,44)});c.fillStyle='#222';y+=2}else y=wrapTxt(c,`• ${sdNm(i.n)}${w[0]||r?'  ':''}${[w[0],r].filter(Boolean).join(' × ')}${tl}`,70,y,940,46)+2});if(L0.length>L.length){c.fillStyle='#64748b';c.fillText(`외 ${L0.length-L.length}가지`,70,y);y+=48;c.fillStyle='#222'}const lw=sdLow(L.map(x=>x.i),m);if(lw){c.fillStyle='#888';c.font='26px sans-serif';c.fillText('※ '+lw,70,y);y+=44;c.fillStyle='#222';c.font='32px sans-serif'}const pr=prOf(s).filter(p=>!o.good||!gdL(s.good).some(g=>g.split(' ')[0]===p.split(' ')[0]&&g.includes('→')));if(pr.length){c.fillStyle='#2a9d5c';c.fillText('🏅 최고 기록: '+pr.slice(0,2).join(', '),70,y);y+=48;c.fillStyle='#222'}y+=14}const hd=hdOf(s);if(hd.length){sec('✋ 직접 풀어 드린 곳');y=wrapTxt(c,hd.join(' · '),70,y,940,46)+14}}
  if(!F4.mon&&o.pain&&num(s.pre)!=null&&num(s.post)!=null&&num(s.post)>num(s.pre));
  else if(!F4.mon&&o.pain&&num(s.pre)!=null&&num(s.post)!=null){sec('🩹 통증 점수 (수업 전 → 후)');c.fillText(`${s.pre} → ${s.post}  (직접 적어 주신 점수)`,70,y);y+=62}
  else if(!F4.mon&&o.pain&&dpSplit(m)){const G=dpGain(m,s);if(G.length){sec('🩹 불편감 점수 (처음 → 오늘)');c.fillText(G.map(x=>`${x.w}님 ${fmt(x.a)} → ${fmt(x.b)}`).join(' · ')+'  (직접 적어 주신 점수)',70,y);y+=62}}
  else if(!F4.mon&&o.pain&&nPre(s)!=null){const a=painSt(m.id);if(a&&a.id!==s.id&&nPre(s)<nPre(a)){sec('🩹 불편감 점수 (처음 → 오늘)');c.fillText(`${a.pre} → ${s.pre}  (직접 적어 주신 점수)`,70,y);y+=62}}
  if(!F4.mon&&o.good&&s.good){sec('😊 오늘 좋았던 점');y=wrapTxt(c,o.hide?hdDn(gdB(s.good),m):gdB(s.good),70,y,940,46)+14}
  if(!F4.mon&&o.hw){const hw=(s.hw||[]).filter(x=>x.n);if(hw.length){sec('🏠 홈 과제');hw.slice(0,4).forEach(x=>{y=wrapTxt(c,'• '+x.n+(x.r?' · '+x.r:sdRp(x)?' · '+(x.set?x.set+'세트':'')+(x.reps?(x.set?' × ':'')+x.reps+'회':x.t?(x.set?' × ':'')+String(x.t).replace(/s$/,'')+'초':''):''),70,y,940,46)+2});y+=14}}
  y+=10;c.fillStyle='#eee';c.fillRect(60,y,960,2);y+=50;c.fillStyle='#888';c.font='26px sans-serif';c.fillText(`${CENTER} PT&헬스 서산점`,60,y);y+=40;
  const out=document.createElement('canvas');out.width=1080;out.height=y;out.getContext('2d').drawImage(cv,0,0);return out}
// 이미지에 넣을 사진: 고른 것을 두 창(수업 이미지·4컷)이 같이 씀 (저장 안 함)
const SPS={};const spSel=s=>SPS[s.id]?SPS[s.id].filter(id=>(s.ph||[]).includes(id)).slice(0,PHM):(s.ph||[]).slice(0,4);
function spPick(a,v){return a.includes(v)?a.filter(x=>x!==v):a.length>=PHM?(toast(PHM+'장까지예요. 먼저 하나를 눌러 빼 주세요'),a):a.concat(v)}
const spHtml=s=>{const P=s&&s.ph||[],S=s?spSel(s):[];return P.length<2?'':`<div class="note noimg" style="margin-top:4px">사진 고르기 (최대 ${PHM}장 · 누른 순서대로)</div><div class="spg noimg">${P.map(id=>{const i=S.indexOf(id);return `<div class="${i>=0?'on':''}" data-act="gPh" data-v="${id}"><img data-ph="${id}" alt="">${i>=0?`<span>${i+1}</span>`:''}</div>`}).join('')}</div>`};
PRO_ACT.gPh=function(b){const s=G&&D.sessions.find(x=>x.id===G.wk);if(!s)return;b.style.opacity=.5;SPS[s.id]=spPick(spSel(s),b.dataset.v);showImg()};
let FSQ=0;
async function fourShow(){const fq=++FSQ;const m=mem(F4.mid),s=D.sessions.find(x=>x.id===F4.sid);if(!m||!s)return;if(F4.mon){const MS=sessAsc(m.id).filter(x=>x.date.slice(0,7)===F4.mon);F4.pool=[].concat(...MS.map(x=>x.ph||[]));F4.n=MS.length}else F4.pool=s.ph||[];const cv=await drawFour(m,s);if(fq!==FSQ)return;REPIMG={name:m.name,fn:F4.mon?'월간4컷':'4컷리포트',cvs:[cv],sid:F4.mon?'':s.id};const P=F4.pool;
  const thumbs=await Promise.all(P.map(async id=>{try{return [id,await IDB.get(id)]}catch(e){return [id,'']}}));if(fq!==FSQ)return;
  openM('📸 4컷 운동 리포트 · '+m.name,()=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;aspect-ratio:${cv.width}/${cv.height};border-radius:10px">
   ${consentNo(m)?'<div class="bx y">상담카드 사진 촬영 동의가 ‘아니오’예요. 사진은 회원 본인에게만 보내고, 홍보에는 쓰지 마세요.</div>':''}
   <div class="chips" style="margin-top:6px"><button class="chip ${F4.mon?'':'on'}" data-act="f4Mon" data-v="">이 수업</button><button class="chip ${F4.mon?'on':''}" data-act="f4Mon" data-v="${s.date.slice(0,7)}">${+s.date.slice(5,7)}월 전체 사진</button></div><div class="note" style="margin-top:6px">${P.length?'':'<b>사진이 없어서 글만 들어가요.</b> 아래 [📷 이 수업에 사진 추가]로 넣으면 4컷이 돼요. '}사진 고르기 (최대 ${PHM}장 · 누른 순서대로) — ${F4.mon?'이달':'이 수업'} 사진 ${P.length}장</div><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px">${thumbs.map(([id,v])=>{const i=(F4.sel||[]).indexOf(id);return `<div data-act="f4Pick" data-v="${id}" style="position:relative;aspect-ratio:1;border-radius:8px;overflow:hidden;border:3px solid ${i>=0?'#2a9d5c':'transparent'}">${v?`<img src="${v}" style="width:100%;height:100%;object-fit:cover">`:''}${i>=0?`<span style="position:absolute;left:4px;top:4px;background:#2a9d5c;color:#fff;border-radius:10px;padding:0 7px;font-size:12px">${i+1}</span>`:''}</div>`}).join('')}</div>
   <button class="btn o w" style="margin-top:8px" data-act="phAdd" data-t="s:${s.id}">📷 이 수업에 사진 추가</button>
   <div class="note" style="margin-top:6px">넣을 내용</div><div class="chips">${F4OPT.map(([k,t])=>`<button class="chip ${F4.o[k]?'on':''}" data-act="f4Tog" data-k="${k}">${t}</button>`).join('')}</div>
   <div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div>`)}
function fourOpen(m,s){F4={mid:m.id,sid:s.id,mon:'',pool:[],sel:spSel(s),o:{ex:true,good:true,pain:true,hw:true,hide:false}};fourShow()}
Object.assign(PRO_ACT,{
  fourO(b){const m=mem(b.dataset.id),s=b.dataset.sid?D.sessions.find(x=>x.id===b.dataset.sid):sessOf(b.dataset.id)[0];if(!m||!s){toast('수업 기록이 먼저 있어야 해요');return}fourOpen(m,s)},
  f4Pick(b){b.style.opacity=.5;F4.sel=spPick(F4.sel||[],b.dataset.v);if(!F4.mon)SPS[F4.sid]=F4.sel.slice();fourShow()},
  f4Tog(b){F4.o[b.dataset.k]=!F4.o[b.dataset.k];fourShow()},
  f4Mon(b){F4.mon=b.dataset.v;const m=mem(F4.mid);if(F4.mon){const all=[].concat(...sessAsc(m.id).filter(x=>x.date.slice(0,7)===F4.mon).map(x=>x.ph||[]));const k=all.length;F4.sel=k<=4?all.slice():[all[0],all[Math.floor(k/3)],all[Math.floor(2*k/3)],all[k-1]]}else{const s=D.sessions.find(x=>x.id===F4.sid);F4.sel=spSel(s)}fourShow()}});
// 사진을 추가하면 열려 있던 4컷 창을 새로 그림
{const _ap=addPhotos;addPhotos=async function(){const t=PHT,r=await _ap.apply(this,arguments);try{if(F4&&MODAL&&String(MODAL.t).startsWith('📸 4컷')&&t==='s:'+F4.sid){const s=D.sessions.find(x=>x.id===F4.sid);(s.ph||[]).forEach(id=>{if(!F4.sel.includes(id)&&F4.sel.length<PHM)F4.sel.push(id)});fourShow()}}catch(e){}return r}}
// ↔ 전후 사진만 간단히 (사진 2장 이상일 때)
PRO_ACT.baQuick=function(b){const m=mem(b.dataset.id);if(!m)return;if(baPhotos(m).length<2){toast('전후 비교는 체형 사진(정면·측면)이 2장 이상 있어야 해요. 수업 화면 사진 칸 [🧍 체형 사진]으로 찍어 두세요.');return}if(consentNo(m)){toast('사진 촬영 동의가 ‘아니오’라 전후 사진을 만들 수 없어요');return}G=newG(m,{ph:true});showImg()};
// 회원 메시지 창 · 수업 화면에 바로가기
{const _mm=msgModal;msgModal=function(m,s){_mm.apply(this,arguments);if(!m||!MODAL)return;const f0=MODAL.f,ss=s||sessOf(m.id)[0];MODAL.f=()=>{const o=f0(),btn=`<div class="row" style="margin-bottom:8px">${ss?`<button class="btn grow" data-act="fourO" data-id="${m.id}" data-sid="${ss.id}">📸 4컷 운동 리포트</button>`:''}<button class="btn o grow" data-act="baQuick" data-id="${m.id}">↔ 체형 전후 사진</button></div>`;return btn+o};$('#mb').innerHTML=MODAL.f();hydrate()}}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const sec=document.getElementById('es_ph'),mm=mem(s.mid);if(sec&&mm&&!sec.dataset.nb){sec.dataset.nb=1;if(consentNo(mm))sec.insertAdjacentHTML('afterend','<div class="bx y" style="margin:4px 0 8px">📷 이 회원은 사진 촬영 동의가 ‘아니오’예요. 사진은 찍지 않거나 본인 확인용으로만 써 주세요.</div>');else if(s.date===today()&&!(s.ph||[]).length&&s.items.length>=3)sec.insertAdjacentHTML('afterend','<div class="note" style="margin:4px 0 8px">💡 오늘 운동 사진을 1~4장 찍어 두면 수업 끝나고 📸 4컷 리포트로 바로 보낼 수 있어요.</div>')}if(sec&&(s.ph||[]).length&&!sec.querySelector('[data-act="fourO"]'))sec.insertAdjacentHTML('beforeend',`<button class="btn s" data-act="fourO" data-id="${s.mid}" data-sid="${s.id}">📸 4컷</button>`)}catch(e){}return r}}

/* ---------- 수업 현장 도구: 원판·워밍업 · 코칭 큐 · 증량 채우기 · 운동 기록 · 되돌리기 · 다음 칸 · 최근 운동 · 휴식 자동 · 진행 표시 ---------- */
const PLATES=[25,20,15,10,5,2.5,1.25],r25=x=>Math.round(x/2.5)*2.5;
function plateTxt(kg,bar){if(!(kg>0))return '';if(!bar)return '덤벨·머신 (원판 계산 없음)';let r=(kg-bar)/2;if(r<-1e-9)return '빈 봉('+bar+'kg)보다 가벼워요';const g={};for(const p of PLATES){while(r>=p-1e-9){g[p]=(g[p]||0)+1;r-=p}}
  const k=Object.keys(g).map(Number).sort((a,b)=>b-a);return (k.length?'한쪽에 '+k.map(p=>fmt(p,2)+'kg'+(g[p]>1?'×'+g[p]:'')).join(' + '):'원판 없이 빈 봉만')+(r>1e-6?` <span class="sub">(${fmt(r*2,2)}kg 남음)</span>`:'')}
function warmSets(kg,bar){if(!(kg>0))return[];const L=[];if(bar&&kg>=bar*1.5)L.push([bar,10]);[[.4,8],[.6,5],[.8,3]].forEach(([p,r])=>{const w=r25(kg*p),pv=L.length?L[L.length-1][0]:0;if(w>=pv+5&&w<=kg-5&&w>=(bar||2.5))L.push([w,r])});return L}
let PLB={i:0,bar:20,kg:0};
function plRes(){const{kg,bar}=PLB;if(!(kg>0))return '<div class="note">작업 무게(kg)를 넣어 주세요.</div>';const W=warmSets(kg,bar);
  return `<div class="card"><div class="nm">${fmt(kg,2)}kg</div><div style="margin-top:4px">${plateTxt(kg,bar)}</div></div><div class="card"><div class="nm">🔥 워밍업 세트 (참고)</div>${W.length?W.map(([w,r],j)=>`<div class="li" style="cursor:default;display:block"><b>${j+1}. ${fmt(w,2)}kg × ${r}회</b>${bar?`<div class="sub">${plateTxt(w,bar)}</div>`:''}</div>`).join(''):'<div class="note">가벼운 무게라 워밍업 세트 없이 1세트 가볍게 시작해도 돼요.</div>'}<div class="note">쉬는 시간 30~60초 · 통증 있으면 그 무게에서 멈추고 범위·강도 조절</div></div>`}
function plHtml(){return `<label>작업 무게 (kg)</label><input id="plkg" type="text" inputmode="decimal" value="${PLB.kg||''}" placeholder="예: 60"><div class="chips" style="margin:8px 0">${[[20,'봉 20kg'],[15,'봉 15kg'],[10,'봉 10kg'],[0,'덤벨·머신']].map(([v,l])=>`<button class="chip ${PLB.bar===v?'on':''}" data-act="plBar" data-v="${v}">${l}</button>`).join('')}</div><div id="plres">${plRes()}</div>`}
PRO_ACT.plO=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(!it)return;const hn=hint(s,it);PLB={i:+b.dataset.i,bar:PLB.bar,kg:kgNum(it)||(hn.last?kgNum(hn.last.i):0)||0};openM('🏋 원판·워밍업 · '+it.n,plHtml)};
PRO_ACT.plBar=function(b){PLB.bar=+b.dataset.v;$('#mb').innerHTML=MODAL.f();hydrate()};
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='plkg'){PLB.kg=parseFloat(t.value)||0;const r=$('#plres');if(r)r.innerHTML=plRes()}});
// 코칭 큐
const CUE0=['허리 중립 유지','무릎 발끝 방향','갈비뼈 내리기','내쉬며 힘주기','3초 천천히 내리기','가동범위 끝까지','어깨 으쓱 금지','엉덩이로 밀기','통증 없는 범위로','좌우 차이 있음'];
const cueList=()=>CUE0.concat((D.fav.__cue||[]).filter(x=>!CUE0.includes(x)));
function cueBox(it){const o=ref(it),a=String(it.memo||''),mn=it.sec==='본운동';return `<details class="cueb" style="margin-top:6px"><summary class="sub" style="cursor:pointer">🗣 코칭 큐${mn?' · ⏱ 템포'+(it.tempo?' <b>'+h(it.tempo)+'</b>':''):''}</summary>${mn?`<div class="chips" style="margin-top:6px"><span class="sub">템포 (내리기-멈춤-올리기)</span>${TEMPO.map(t=>`<button class="chip ${it.tempo===t?'on':''}" data-act="pick" data-o="${o}" data-f="tempo" data-v="${t}">${t}</button>`).join('')}</div>`:''}<div class="chips" style="margin-top:6px">${cueList().map(c=>`<button class="chip ${a.includes(c)?'on':''}" data-act="cueAdd" data-o="${o}" data-v="${h(c)}">${h(c)}</button>`).join('')}<button class="chip" data-act="cueNew">＋ 내 큐</button></div></details>`}
PRO_ACT.cueAdd=function(b){const it=R[b.dataset.o],v=b.dataset.v;if(!it)return;const a=String(it.memo||'').split(' / ').map(x=>x.trim()).filter(Boolean);const on=a.includes(v);it.memo=(on?a.filter(x=>x!==v):a.concat(v)).join(' / ');b.classList.toggle('on',!on);try{dirty()}catch(x){}save();const el=document.querySelector(`#main [data-o="${b.dataset.o}"][data-f="memo"]`);if(el)el.value=it.memo};
PRO_ACT.cueNew=function(){const v=(prompt('자주 쓰는 코칭 큐를 적어 주세요 (예: 발바닥 전체로 밀기)')||'').trim();if(!v)return;D.fav.__cue=(D.fav.__cue||[]).filter(x=>x!==v).concat(v).slice(-20);save();render();toast('내 큐에 넣었어요.')};
// 증량 채우기 · 운동 기록
function exHist(mid,n){return logOf(mid).filter(x=>x.i.n===n)}
PRO_ACT.exH=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(!it)return;const L=exHist(s.mid,it.n),ks=L.map(x=>kgNum(x.i)),es=L.map(x=>{const r=rm1s(x.i);return r?Math.round(r*10)/10:null});
  const vk=ks.filter(x=>x!=null),best=vk.length?Math.max(...vk):null,f=vk[0],l=vk[vk.length-1];
  openM('📈 '+it.n+' 기록',()=>L.length?`<div class="card">${kv('기록',L.length+'회')}${best!=null?kv('최고 무게',fmt(best,2)+'kg'):''}${vk.length>1?kv('처음 → 최근',`${fmt(f,2)} → ${fmt(l,2)}kg <span class="${l>f?'up':''}">${l>f?'▲'+fmt(l-f,2):l<f?'▼'+fmt(f-l,2):'같음'}</span>`):''}</div>
    <div class="sub">무게 추이</div>${spark(ks,'#2a7de1')}${es.filter(x=>x).length>1?`<div class="sub" style="margin-top:6px">1RM(추정) 추이</div>${spark(es,'#e2793a')}`:''}
    <div class="card" style="margin-top:8px">${L.slice().reverse().slice(0,30).map(x=>`<div class="li" style="cursor:default"><div class="grow">${md(x.s.date)} <span class="sub">${x.si+1}회차</span></div><b>${h(x.i.kg)}${x.i.kg!==''?'kg':''}${x.i.reps!==''?' × '+h(x.i.reps)+'회':''}${x.i.set?' × '+h(x.i.set)+'세트':''}</b>${x.s.id===s.id?' <span class="tag g">오늘</span>':''}</div>`).join('')}</div>`:'<div class="note">아직 이 운동 기록이 없어요.</div>')};
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{const main=it.sec==='본운동';r=r.replace(/<input data-o=/g,'<input enterkeyhint="next" data-o=');
  const pb=main?exHist(s.mid,it.n).filter(x=>x.s.id!==s.id).map(x=>kgNum(x.i)).filter(x=>x!=null):[],best=pb.length?Math.max(...pb):null,k=main?kgNum(it):null;
  const tools=main?`<div class="row" style="margin-top:6px;flex-wrap:wrap;gap:4px;align-items:center"><button class="mini" data-act="plO" data-i="${ix}">🏋 원판·워밍업</button><button class="mini" data-act="exH" data-i="${ix}">📈 기록</button>${best!=null?`<span class="sub">🏅 최고 ${fmt(best,2)}kg${k!=null&&it.kg!==''&&k>best?' → <b class="up">오늘 신기록!</b>':''}</span>`:''}</div>`:'';
  r=r.slice(0,-6)+tools+cueBox(it)+'</div>'}catch(e){}return r}}
// 운동 지우기 되돌리기
let UNDO=null,undoT;
PRO_ACT.del=function(b){const s=curS();if(!s)return;const i=+b.dataset.i,it=s.items[i];if(!it)return;s.items.splice(i,1);UNDO={sid:s.id,i,it};render();
  let u=$('#undo');if(!u){u=document.createElement('div');u.id='undo';u.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:40;background:#333;color:#fff;border-radius:12px;padding:10px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 2px 10px #0005;font-size:14px';document.body.appendChild(u)}
  u.innerHTML=`<span style="flex:1">‘${h(it.n||'운동')}’ 지웠어요</span><button class="mini" data-act="undoDel" style="background:#ffd84d;color:#222">↩ 되돌리기</button>`;u.style.display='flex';clearTimeout(undoT);undoT=setTimeout(()=>{u.style.display='none';UNDO=null},6000)};
PRO_ACT.undoDel=function(){const u=$('#undo');if(u)u.style.display='none';if(!UNDO)return;const s=D.sessions.find(x=>x.id===UNDO.sid);if(s){s.items.splice(Math.min(UNDO.i,s.items.length),0,UNDO.it);save();render();toast('되돌렸어요.')}UNDO=null};
// 키보드 [다음]: KG → REPS → 다음 운동
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||e.keyCode===229)return;const t=e.target;if(!t||t.tagName!=='INPUT'||!t.closest('#main .card.it'))return;
  const L=[...document.querySelectorAll('#main .card.it input:not([type=hidden]):not([type=checkbox])')].filter(x=>x.offsetParent);const i=L.indexOf(t);if(i<0)return;e.preventDefault();const n=L[i+1];if(n){n.focus();try{n.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}}else t.blur()});
// 운동 고르기: 이 회원 최근 운동 (없으면 자주 쓴 운동)
function pkRecent(){if(!PK||PK.sec==null||PK.p)return '';const s=curS(),mid=s?s.mid:D.ui.mid,m=mem(mid),hw=PK.sec==='홈과제',N=20,LS0=x=>hw?(x.hw||[]):(x.items||[]).filter(i=>i.sec===PK.sec);
  const key=i=>{if(!i.n)return '';const k=i.p+'|'+i.n;if(EX[k])return k;const e=EXN[i.n];return e?e.p+'|'+e.n:i.p==='기타(직접입력)'&&i.n.length<=22&&!i.n.includes(',')?k:''},seen=new Set(s?LS0(s).map(key):[]),A1=[],A2=[];
  if(mid)for(const x of sessOf(mid)){if(s&&x.id===s.id)continue;for(const i of LS0(x)){const k=key(i);if(k&&!seen.has(k)){seen.add(k);A1.push(k)}}}
  if(A1.length<N){const c={};D.sessions.slice(-300).forEach(x=>LS0(x).forEach(i=>{const k=key(i);if(k&&EX[k]&&!seen.has(k))c[k]=(c[k]||0)+1}));Object.keys(c).sort((a,b)=>c[b]-c[a]).slice(0,N-A1.length).forEach(k=>A2.push(k))}
  const chip=k=>{const ht=m&&EX[k]?hits(EX[k],m):[];return `<button class="chip${(PK.sel||[]).includes(k)?' on':''}" data-act="pk" data-k="${h(k)}"${ht.length?` aria-label="${h(k.slice(k.indexOf('|')+1))} 주의 ${h(ht.join(' '))}"`:''}>${ht.length?'🚫 ':''}${h(cmShort(k))}</button>`},box=(t,L)=>L.length?`<div class="sub">${t}</div><div class="chips pkc" style="margin:4px 0 8px">${cmPack(L).map(chip).join('')}</div>`:'';
  const L=PK.all?A1:A1.slice(0,N);return box('🕘 이 회원 최근',L)+(A1.length>L.length?`<button class="btn s o w" style="margin-bottom:8px" data-act="pkAll">최근 운동 ${A1.length-L.length}개 더 보기</button>`:'')+box('⭐ 우리 센터에서 자주 한 운동',A2)}
{const _pk=pkHtml;pkHtml=function(){let r=_pk.apply(this,arguments);try{r=pkRecent()+r}catch(e){}return r}}
// 휴식 자동 시작 (REPS 적으면) · 마지막 휴식 시간 기억
document.addEventListener('click',e=>{const b=e.target.closest('#rest [data-act=restGo]');if(b&&+b.dataset.s){D.ui.restS=+b.dataset.s;save()}},true);
PRO_ACT.restAuto=function(b){D.ui.restA=!D.ui.restA;save();b.textContent='자동 '+(D.ui.restA?'ON':'OFF');b.style.background=D.ui.restA?'#2a9d5c':'';toast(D.ui.restA?`REPS를 적으면 ${D.ui.restS||90}초 휴식이 자동으로 시작돼요.`:'휴식 자동 시작을 껐어요.')};
{const _ri=restInit;restInit=function(){_ri.apply(this,arguments);try{const rr=document.querySelector('#rest .rr');if(rr&&!rr.querySelector('[data-act=restAuto]'))rr.insertAdjacentHTML('beforeend',`<button data-act="restAuto" style="${D.ui.restA?'background:#2a9d5c':''}">자동 ${D.ui.restA?'ON':'OFF'}</button>`)}catch(e){}}}
document.addEventListener('change',e=>{const t=e.target;if(!D.ui.restA||!t||t.dataset.f!=='reps'||!t.value||!t.closest('#main .card.it'))return;const s=D.ui.restS||90,b=document.querySelector(`#rest [data-act=restGo][data-s="${s}"]`)||document.querySelector('#rest [data-act=restGo][data-s="90"]');if(b&&!REST.end)b.click()});
// 본운동 기록 진행 표시
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const M=s.items.filter(i=>i.sec==='본운동'&&i.n);if(M.length>=2){const d=M.filter(i=>qDone(s,i)).length,c=document.querySelector('#main .card.it');
  if(c&&!document.getElementById('prgb'))c.insertAdjacentHTML('beforebegin',`<div id="prgb" style="margin:4px 0 8px"><div class="sub">💪 본운동 기록 ${d}/${M.length}${d===M.length?' ✅':''}</div><div style="height:6px;background:#0001;border-radius:4px;overflow:hidden"><div style="height:100%;width:${Math.round(d/M.length*100)}%;background:#2a9d5c"></div></div></div>`)}}catch(e){}return r}}

/* ---------- 회원·수업 기록 보강: 출석 달력 · 1RM % 표 · 기록 옮기기 · 회원 합치기 · 체중 · 운동 취향 · 세트 체크 · 종료 알림 · 초성 운동 검색 · 첫 상담 ---------- */
// 🗓 출석 달력
let CALM={};
function calHtml(m){const off=CALM[m.id]||0,b=new Date(today());b.setDate(1);b.setMonth(b.getMonth()+off);const y=b.getFullYear(),mo=b.getMonth(),ym=y+'-'+String(mo+1).padStart(2,'0');
  const ss=sessAsc(m.id),no={};ss.forEach((x,i)=>{if(x.date.slice(0,7)===ym)no[x.date]=i+1});const nd=new Date(y,mo+1,0).getDate(),st=new Date(y,mo,1).getDay(),cnt=Object.keys(no).length,t=today();
  let c='';for(let i=0;i<st;i++)c+='<div></div>';for(let d=1;d<=nd;d++){const ds=ym+'-'+String(d).padStart(2,'0'),n=no[ds],bk=m.nx&&m.nx.date===ds;c+=`<div style="text-align:center;padding:3px 0;border-radius:8px;font-size:12px;${n?'background:#2a9d5c;color:#fff;font-weight:700':bk?'outline:2px solid #2a7de1':''}${ds===t?';box-shadow:inset 0 0 0 2px #ffd84d':''}">${d}${n?`<div style="font-size:9px">${n}회</div>`:'<div style="font-size:9px">&nbsp;</div>'}</div>`}
  return `<details class="card" ${D.ui.calO===m.id?'open':''} data-calo="${m.id}"><summary class="nm" style="font-size:14px">🗓 출석 달력 <span class="sub">${mo+1}월 ${cnt}회</span></summary><div class="row" style="margin:6px 0"><button class="mini" data-act="calMv" data-id="${m.id}" data-d="-1">◀</button><div class="grow" style="text-align:center;font-weight:700">${y}년 ${mo+1}월</div><button class="mini" data-act="calMv" data-id="${m.id}" data-d="1">▶</button></div><div style="display:grid;grid-template-columns:repeat(7,1fr);gap:2px">${'일월화수목금토'.split('').map((w,i)=>`<div style="text-align:center;font-size:11px;color:${i?i===6?'#2a7de1':'#888':'#e24840'}">${w}</div>`).join('')}${c}</div><div class="sub" style="margin-top:4px">🟩 수업한 날 · 🟦 테두리 다음 예약</div></details>`}
PRO_ACT.calMv=function(b){const id=b.dataset.id;CALM[id]=(CALM[id]||0)+(+b.dataset.d);D.ui.calO=id;render()};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.calo){D.ui.calO=t.open?t.dataset.calo:''}},true);
// ⚖ 체중 그래프 · 목표 체중
function wtBox(m){const L=wtAll(m);const g=num(m.goalWt);if(L.length<1&&g==null)return '';const v=L.map(x=>num(x.wt)),last=v[v.length-1];
  return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">⚖ 체중</div><button class="mini" data-act="goalWt" data-id="${m.id}">목표 ${g!=null?fmt(g)+'kg':'정하기'}</button></div>${L.length?kv('최근',`${fmt(last)}kg <span class="sub">(${md(L[L.length-1].date)})</span>`)+(L.length>1?kv('처음 → 최근',`${fmt(v[0])} → ${fmt(last)}kg (${last-v[0]>0?'+':''}${fmt(last-v[0])})`):''):''}${g!=null&&last!=null?kv('목표까지',Math.abs(last-g)<0.05?'✅ 도착':`${fmt(Math.abs(last-g))}kg ${last>g?'감량':'증량'}`):''}${L.length>1?spark(v.slice(-20),'#2a9d5c'):''}</div>`}
PRO_ACT.goalWt=function(b){const m=mem(b.dataset.id);if(!m)return;const v=prompt('목표 체중(kg)을 적어 주세요. 지우려면 비워 두세요.',m.goalWt||'');if(v==null)return;m.goalWt=v.trim()?String(parseFloat(v)||''):'';save();render()};
{const _sb=streakBox;streakBox=function(m){let o=_sb.apply(this,arguments);try{o+=calHtml(m)+wtBox(m)}catch(e){}return o}}
// ❤ 운동 취향 · 수준
const LV=['입문','초급','중급','상급'];
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+`<details style="margin:-2px 0 8px"><summary class="sub">❤ 운동 취향·수준${m.lv?' · '+h(m.lv):''}${m.likes?' · ❤ '+h(m.likes):''}${m.hates?' · 😖 '+h(m.hates):''}</summary><div class="chips">${LV.map(v=>`<button class="chip ${m.lv===v?'on':''}" data-act="lvSet" data-id="${m.id}" data-v="${v}">${v}</button>`).join('')}<button class="chip" data-act="likeSet" data-id="${m.id}" data-f="likes">❤ 좋아하는 운동</button><button class="chip" data-act="likeSet" data-id="${m.id}" data-f="hates">😖 싫어하는 운동</button></div></details>`}}
PRO_ACT.lvSet=function(b){const m=mem(b.dataset.id);m.lv=m.lv===b.dataset.v?'':b.dataset.v;save();render()};
PRO_ACT.likeSet=function(b){const m=mem(b.dataset.id),f=b.dataset.f;const v=prompt((f==='likes'?'좋아하는':'싫어하는')+' 운동을 쉼표로 적어 주세요 (예: 스쿼트, 버피)',m[f]||'');if(v==null)return;m[f]=v.trim();save();render()};
const likeHit=(m,n,f)=>!!(m&&m[f]&&n&&m[f].split(/[,，·/]/).map(x=>x.trim()).filter(Boolean).some(x=>n.includes(x)||x.includes(n)));
{const _bh=briefHtml;briefHtml=function(m){const o=_bh.apply(this,arguments),a=[];if(m.lv)a.push('수준 '+h(m.lv));if(m.likes)a.push('❤ '+h(m.likes));if(m.hates)a.push('😖 '+h(m.hates));return a.length?`<div class="sub" style="margin-bottom:6px">${a.join(' · ')}</div>`+o:o}}
// 1RM % 표 (원판 창)
const PCT=[[95,2],[90,4],[85,6],[80,8],[75,10],[70,12],[65,15],[60,20],[50,25]];
{const _pr=plRes;plRes=function(){let o=_pr.apply(this,arguments);try{if(PLB.e1>0)o+=`<div class="card"><div class="nm">📊 1RM % 표 <span class="sub">추정 1RM ${fmt(PLB.e1,1)}kg 기준</span></div>${PCT.map(([p,r])=>kv(p+'%',`${fmt(r25(PLB.e1*p/100),2)}kg <span class="sub">· 약 ${r}회 가능</span>`)).join('')}<div class="note">지난 기록(무게·횟수·RIR)으로 계산한 추정값이에요. 통증·재활 회원은 표보다 그날 움직임을 우선해 주세요.</div></div>`}catch(e){}return o}}
{const _po=PRO_ACT.plO;PRO_ACT.plO=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];const e=it?exHist(s.mid,it.n).map(x=>rm1s(x.i)).filter(x=>x):[];PLB.e1=e.length?Math.max(...e):0;const r=_po.apply(this,arguments);PLB.e1=e.length?Math.max(...e):0;$('#mb')&&($('#mb').innerHTML=MODAL.f(),hydrate());return r}}
// ⭕ 세트 체크 · 접기 · ⚖ 오늘 체중
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{if(it.sec!=='본운동')return r;const n=Math.min(num(it.set)||0,8),d=Math.min(+it.sd||0,n);
  if(D.ui.fold&&!qFast()&&n&&d>=n)return `<div class="card it" style="padding:10px 14px;opacity:.75"><div class="row"><div class="grow"><b>✅ ${h(it.n.replace(/\+/g,' + '))}</b> <span class="sub">${h(it.kg)}${it.kg!==''?'kg':''}${it.reps!==''?' × '+h(it.reps):''} × ${n}세트</span></div><button class="mini" data-act="sdReset" data-i="${ix}">펼치기</button></div></div>`;
  const tag=(likeHit(m,it.n,'hates')?'<span class="tag r">😖 회원이 싫어하는 운동</span> ':'')+(likeHit(m,it.n,'likes')?'<span class="tag g">❤ 좋아하는 운동</span>':'');
  const dots=n?`<div class="row" style="margin-top:8px;gap:6px;align-items:center"><span class="sub">세트 체크</span>${Array.from({length:n},(_,k)=>`<button class="sdot ${k<d?'on':''}" data-act="sdTap" data-o="${ref(it)}" data-k="${k+1}" style="width:34px;height:34px;border-radius:17px;border:2px solid #2a9d5c;background:${k<d?'#2a9d5c':'transparent'};color:${k<d?'#fff':'#2a9d5c'};font-weight:700">${k+1}</button>`).join('')}</div>`:'';
  const i=r.indexOf('</div>',r.indexOf('data-act="del"'))+6;if(tag&&i>5)r=r.slice(0,i)+(tag?`<div style="margin-top:6px">${tag}</div>`:'')+r.slice(i);
  const j=r.lastIndexOf('<details class="cueb"');if(j>0)r=r.slice(0,j)+dots+r.slice(j)}catch(e){}return r}}
PRO_ACT.sdTap=function(b){const it=R[b.dataset.o];if(!it)return;const k=+b.dataset.k,was=+it.sd||0;it.sd=was===k?k-1:k;save();const box=b.parentNode;box.querySelectorAll('.sdot').forEach((x,i)=>{const on=i<it.sd;x.classList.toggle('on',on);x.style.background=on?'#2a9d5c':'transparent';x.style.color=on?'#fff':'#2a9d5c'});
  const n=Math.min(num(it.set)||0,8);if(it.sd>was&&it.sd<n&&D.ui.restA&&typeof REST!=='undefined'&&!REST.end){const sb=document.querySelector(`#rest [data-act=restGo][data-s="${D.ui.restS||90}"]`)||document.querySelector('#rest [data-act=restGo][data-s="90"]');if(sb)sb.click()}
  if(it.sd>=n&&n){toast('✅ '+it.n+' 끝!');if(D.ui.fold)render()}};
PRO_ACT.sdReset=function(b){const it=curS().items[+b.dataset.i];it.sd=0;save();render()};
PRO_ACT.foldTog=function(){D.ui.fold=!D.ui.fold;save();render()};
PRO_ACT.lessonMin=function(){const v=prompt('한 번 수업 시간(분)을 적어 주세요. 끝나기 5분 전에 알려 드려요. 0이면 알림 끔.',D.cfg.lessonMin==null?50:D.cfg.lessonMin);if(v==null)return;D.cfg.lessonMin=Math.max(0,parseInt(v)||0);save();render()};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const mn=$('#main'),pg=document.getElementById('prgb'),c=document.querySelector('#main .card.it'),lm=D.cfg.lessonMin==null?50:D.cfg.lessonMin;
  const bar=`<div class="row" style="gap:6px;align-items:center;margin:4px 0 8px;flex-wrap:wrap"><span class="sub">⚖ 오늘 체중</span><input data-o="${ref(s)}" data-f="wt" value="${h(s.wt||'')}" inputmode="decimal" placeholder="kg" style="width:80px;padding:6px 8px"><button class="mini" data-act="foldTog">${D.ui.fold?'📂 다 펼치기':'📁 끝난 운동 접기'}</button>${s.date===today()?`<button class="mini" data-act="lessonMin">⏲ ${lm?lm+'분':'알림 끔'}</button>`:''}</div>`;
  if(pg)pg.insertAdjacentHTML('afterend',bar);else if(c)c.insertAdjacentHTML('beforebegin',bar);
  if(mn&&!mn.querySelector('[data-act=sessMv]'))mn.insertAdjacentHTML('beforeend',`<div style="text-align:center;margin:14px 0 4px"><button class="mini" data-act="sessMv" data-id="${s.id}">🔀 이 수업 기록을 다른 회원으로 옮기기</button></div>`)}catch(e){}return r}}
// ⏲ 수업 끝나기 5분 전
const LWARN={};setInterval(()=>{try{const s=D.ui.tab==='cls'&&curS();if(!s||s.date!==today()||!s.ct)return;const lm=D.cfg.lessonMin==null?50:D.cfg.lessonMin;if(!lm||LWARN[s.id])return;const el=(Date.now()-s.ct)/60000;
  if(el>=lm-5&&el<lm+20){LWARN[s.id]=1;try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(x){}toast('⏲ 수업 5분 남았어요 — 통증 점수·좋았던 점·홈 과제·다음 예약');}}catch(e){}},20000);
// 🔀 수업 기록 다른 회원으로
PRO_ACT.sessMv=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;const q=(prompt('옮길 회원 이름을 적어 주세요 (일부만 적어도 돼요)')||'').trim();if(!q)return;
  const L=D.members.filter(m=>m.id!==s.mid&&String(m.name||'').includes(q));if(!L.length)return toast('그 이름의 회원이 없어요.');if(L.length>1)return toast(`${L.length}명이 찾아져요: ${L.slice(0,4).map(m=>m.name).join(', ')} — 이름을 더 정확히 적어 주세요.`);
  const fr=mem(s.mid);if(!confirm(`${md(s.date)} 수업 기록을 ${fr?fr.name:'(이전 회원)'} → ${L[0].name} 회원으로 옮길까요?`))return;s.mid=L[0].id;dirty();save();render();toast(L[0].name+' 회원 기록으로 옮겼어요.')};
// 👥 같은 이름 회원 합치기
function dupGroups(){const g={};D.members.forEach(m=>{const k=String(m.name||'').replace(/\s/g,'');if(k)(g[k]=g[k]||[]).push(m)});return Object.values(g).filter(a=>a.length>1)}
PRO_ACT.memMerge=function(b){const a=mem(b.dataset.a),c=mem(b.dataset.b);if(!a||!c)return;const na=sessOf(a.id).length,nc=sessOf(c.id).length;
  if(!confirm(`${a.name}(수업 ${na}회)에 같은 이름 회원(수업 ${nc}회)의 기록을 합칠까요?\n빈 칸 정보도 채워 넣고, 합친 회원 하나는 지워져요.`))return;if(!confirm('합치기 전에 백업을 해 두셨나요? 계속할까요?'))return;
  D.sessions.forEach(x=>{if(x.mid===c.id)x.mid=a.id});Object.keys(c).forEach(k=>{if(k==='id')return;const va=a[k],vc=c[k];if(Array.isArray(va)&&Array.isArray(vc))a[k]=va.concat(vc.filter(x=>!va.includes(x)));else if((va==null||va==='')&&vc!=null&&vc!=='')a[k]=vc});
  GOX.add('m'+c.id);D.members=D.members.filter(m=>m.id!==c.id);dirty();save();render();toast('합쳤어요.');if(MODAL)PRO_ACT.toolO({dataset:{k:'chk'}})};
// 🔎 운동 초성 검색
{const _pl=pkList;pkList=function(){const q=(PK.q||'').replace(/\s/g,'');if(!q||!/^[ㄱ-ㅎ]+$/.test(q))return _pl.apply(this,arguments);const s=curS(),m=s?mem(s.mid):mem(D.ui.mid);
  const r=DB().ex.filter(e=>(!PK.p||cmIn(e,PK.p))&&choOf(e.n).replace(/\s/g,'').includes(q));return `<div class="note">초성 ‘${h(q)}’ ${r.length}개</div><div class="card">${r.slice(0,60).map(e=>{const ht=m?hits(e,m):[];return `<div class="li" data-act="pk" data-k="${h(e.p+'|'+e.n)}"><div class="grow"><span class="nm">${h(e.n)}</span> <span class="sub">${h(e.p)}</span>${ht.length?' <span class="tag r">🚫 주의</span>':''}</div></div>`}).join('')||'<div class="note">없어요.</div>'}</div>`}}
// 📝 첫 상담 질문
const CONS=()=>{D.ui.cons=D.ui.cons||{};return D.ui.cons};

document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.cq!=null){CONS()[t.dataset.cq]=t.value;save()}});


{const _th=toolHtml;toolHtml=function(){const k=TOOL.k;let o=_th.apply(this,arguments);if(k==='chk'){const G=dupGroups();if(G.length)o+=`<div class="card" style="margin-top:8px"><div class="nm" style="font-size:14px">👥 같은 이름 회원 합치기</div>${G.map(a=>{const s2=a.slice().sort((x,y)=>sessOf(y.id).length-sessOf(x.id).length);return s2.slice(1).map(c=>`<div class="li" style="cursor:default"><div class="grow">${h(s2[0].name)} <span class="sub">수업 ${sessOf(s2[0].id).length}회 ← ${sessOf(c.id).length}회${c.phone?' · '+h(c.phone):''}</span></div><button class="mini" data-act="memMerge" data-a="${s2[0].id}" data-b="${c.id}">합치기</button></div>`).join('')}).join('')}<div class="note">서로 다른 사람이면 합치지 마세요. 합치기 전에 백업 권장.</div></div>`}return o}}
{const _tc=toolsCard;toolsCard=function(){const o=_tc.apply(this,arguments),i=o.lastIndexOf('</div></div>');return o.slice(0,i)+`<button class="btn o" data-act="toolO" data-k="cons">📝 첫 상담 질문</button>`+o.slice(i)}}
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&['2','3','4'].includes(t.dataset.cq)&&TOOL.k==='cons'&&MODAL){const y=$('#mb').scrollTop;$('#mb').innerHTML=toolHtml();$('#mb').scrollTop=y}});

/* ---------- 운영 보강: 빈 시간 안내 · 요일·시간 표 · 공휴일 · 컨디션 강도 · 시간당 매출 · 연락처 파일 · 저장 공간 · 체중 변화 · 상담 노트 저장 ---------- */
const KHOL={'2026-12-25':'성탄절','2027-01-01':'신정','2027-02-06':'설 연휴','2027-02-07':'설날','2027-02-08':'설 연휴','2027-03-01':'삼일절','2027-05-05':'어린이날','2027-05-13':'부처님오신날','2027-06-06':'현충일','2027-08-15':'광복절','2027-09-14':'추석 연휴','2027-09-15':'추석','2027-09-16':'추석 연휴','2027-10-03':'개천절','2027-10-09':'한글날','2027-12-25':'성탄절'};
function holSoon(){const t=today();for(let i=0;i<=2;i++){const d=addDays(t,i);if(KHOL[d]&&!isOff(d))return[d,i]}return null}
{const _nc=nxCard;nxCard=function(){const o=_nc.apply(this,arguments);try{const x=holSoon();if(x){const[d,i]=x;return `<div class="bx y" style="margin-bottom:8px">🎌 ${i===0?'오늘':i===1?'내일':'모레'} ${md(d)}(${dow(d)[0]}) ${KHOL[d]} — 문을 여는지 회원들에게 알렸나요? <button class="mini" data-act="toolO" data-k="off">📢 공지 문구</button> <button class="mini" data-act="holOff" data-d="${d}">🏖 휴무로</button><div class="sub">대체공휴일은 달력으로 한 번 확인해 주세요.</div></div>`+o}}catch(e){}return o}}
PRO_ACT.holOff=function(b){const d=b.dataset.d;if(!isOff(d))OFFD().push(d);save();render();toast(md(d)+' 휴무일로 넣었어요.')};
PRO_ACT.holAll=function(){const t=today();let n=0;Object.keys(KHOL).forEach(d=>{if(d>=t&&daysSince(d)>=-90&&!isOff(d)){OFFD().push(d);n++}});save();toast(n?`앞으로 90일 공휴일 ${n}일을 휴무로 넣었어요.`:'넣을 공휴일이 없어요.');PRO_ACT.toolO({dataset:{k:'offd'}})};
{const _oh=offdHtml;offdHtml=function(){const t=today(),L=Object.keys(KHOL).filter(d=>d>=t&&daysSince(d)>=-90);return _oh.apply(this,arguments)+(L.length?`<div class="card" style="margin-top:8px"><div class="nm" style="font-size:14px">🎌 앞으로 90일 공휴일</div><div class="sub">${L.map(d=>`${md(d)} ${KHOL[d]}${isOff(d)?' ✅':''}`).join(' · ')}</div><button class="btn s o" style="margin-top:6px" data-act="holAll">공휴일 한 번에 휴무로 넣기</button><div class="note">문 여는 공휴일은 넣지 마세요. 대체공휴일은 따로 확인.</div></div>`:'')}}
// 💤 컨디션 강도 제안
{const _sb=sessBanner;sessBanner=function(s){let o=_sb.apply(this,arguments);try{if(s.cond==='힘듬'||s.cond==='불편함'){const b=`<div class="bx y">💤 컨디션 ‘${h(s.cond)}’ — 오늘은 지난 무게의 80~90% · 세트 1개 줄이기 · 쉬는 시간 넉넉히를 권해요. 아픈 곳이 있으면 그 부위는 가동성·호흡 위주로.</div>`;o=o?o.replace('<div style="margin-bottom:8px">','<div style="margin-bottom:8px">'+b):`<div style="margin-bottom:8px">${b}</div>`}}catch(e){}return o}}
// ⏱ 시간당 매출

// 🕐 이번 주 빈 시간




// 🔥 요일·시간대 표
function heatHtml(){const c={},W=['월','화','수','목','금','토','일'];let mx=0,n=0;D.sessions.forEach(s=>{if(s.src==='sheet'||!s.ct||!mem(s.mid))return;const d=daysSince(s.date);if(d<0||d>84)return;const t=new Date(s.ct);if(t.toISOString().slice(0,10)!==s.date&&Math.abs(Date.parse(s.date)-s.ct)>86400000)return;const k=((t.getDay()+6)%7)+'_'+t.getHours();c[k]=(c[k]||0)+1;mx=Math.max(mx,c[k]);n++});
  if(n<10)return '<div class="note">수업 화면에서 기록한 수업이 10회 넘게 쌓이면 보여요. (수업 시작 시각 기준)</div>';const H=[];for(let hh=6;hh<=22;hh++)if(W.some((_,i)=>c[i+'_'+hh])||(hh>=9&&hh<=21))H.push(hh);
  return `<div class="note">최근 12주 · 수업 화면을 연 시각 기준 ${n}회. 진할수록 많아요.</div><div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:12px;width:100%"><tr><th></th>${W.map(w=>`<th>${w}</th>`).join('')}</tr>${H.map(hh=>`<tr><td class="sub" style="padding:2px 4px">${hh}시</td>${W.map((_,i)=>{const v=c[i+'_'+hh]||0;return `<td style="text-align:center;padding:4px 0;background:${v?`rgba(42,157,92,${.15+.85*v/mx})`:'#0000000a'};color:${v/mx>.5?'#fff':'inherit'}">${v||''}</td>`}).join('')}</tr>`).join('')}</table></div><div class="note">비어 있는 시간대 → 🕐 빈 시간 안내 문구로 체험 홍보에 써 보세요.</div>`}
// 📇 연락처 파일
function vcfList(){return D.members.filter(m=>!isLost(m)&&telOf(m).length>=9)}
PRO_ACT.vcfGo=function(){const pre=(($('#vPre')||{}).value||'').replace(/^\s+/,'');D.cfg.vpre=pre;save();const L=vcfList();if(!L.length)return toast('번호가 있는 회원이 없어요.');
  const t=L.map(m=>['BEGIN:VCARD','VERSION:3.0','FN:'+pre+m.name,'N:'+pre+m.name+';;;;','TEL;TYPE=CELL:'+telOf(m),'NOTE:뉴바핏 수업노트','END:VCARD'].join('\r\n')).join('\r\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/vcard'}));a.download='회원연락처_'+today()+'.vcf';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast(L.length+'명 연락처 파일을 만들었어요.')};
function vcfHtml(){const L=vcfList();return `<div class="note">번호가 적힌 활동 회원 ${L.length}명을 폰 연락처에 한 번에 넣는 파일(.vcf)을 만들어요. 파일을 열면 ‘연락처로 가져오기’가 떠요.</div><label>이름 앞에 붙일 말</label><input id="vPre" value="${h(D.cfg.vpre==null?'PT ':D.cfg.vpre)}" placeholder="예: PT "><button class="btn w" style="margin-top:8px" data-act="vcfGo">📇 연락처 파일 만들기</button><div class="note">이미 저장된 번호는 폰에서 ‘중복 합치기’로 정리돼요. 파일은 다른 사람에게 보내지 마세요.</div>`}
// 💾 저장 공간
function storHtml(){setTimeout(storCalc,0);return '<div id="storres" class="note">계산 중…</div>'}
async function storCalc(){const el=$('#storres');if(!el)return;const kb=Math.round(((localStorage.getItem(LS)||'').length*2)/1024);let ph=0;D.sessions.forEach(s=>ph+=(s.ph||[]).length);let mp=0;try{D.members.forEach(m=>mp+=mPhotos(m).length)}catch(e){}
  let est=null;try{est=navigator.storage&&navigator.storage.estimate?await navigator.storage.estimate():null}catch(e){}
  const per=est&&est.quota?est.usage/est.quota:null;const top=D.members.map(m=>[m,sessOf(m.id).reduce((a,s)=>a+(s.ph||[]).length,0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);
  el.outerHTML=`<div class="card">${kv('기록 데이터',kb>=1024?fmt(kb/1024,1)+'MB':kb+'KB')}${kv('수업 사진',ph+'장')}${kv('상담·재평가 사진',mp+'장')}${est?kv('이 폰에서 쓰는 공간',`${fmt(est.usage/1048576,1)}MB / ${fmt(est.quota/1048576/1024,1)}GB (${fmt(per*100,1)}%)`):''}</div>${kb>3500?'<div class="bx y">기록 데이터가 큰 편이에요. 설정에서 백업해 두세요.</div>':'<div class="bx g">✅ 여유 있어요.</div>'}${top.length?`<div class="card"><div class="nm" style="font-size:14px">사진 많은 회원</div>${top.map(([m,n])=>kv(h(m.name),n+'장')).join('')}</div>`:''}<div class="note">사진은 폰 안(브라우저 저장소)에 있어요. 폰을 바꾸거나 앱 데이터를 지우기 전에 꼭 백업하세요.</div>`}
// ⚖ 체중 변화 모아 보기
function wtlHtml(){const L=D.members.map(m=>{const a=sessAsc(m.id).filter(x=>num(x.wt)!=null&&daysSince(x.date)<=30);return a.length>=2?[m,num(a[0].wt),num(a[a.length-1].wt),a.length]:null}).filter(Boolean).sort((a,b)=>(a[2]-a[1])-(b[2]-b[1]));
  return L.length?`<div class="note">최근 30일 수업 화면 ⚖ 체중 기록 2회 이상 회원 · 많이 빠진 순</div><div class="card">${L.map(([m,f,l,n])=>`<div class="li" data-act="memOpen" data-id="${m.id}"><div class="grow">${h(m.name)} <span class="sub">${n}회 기록${m.goalWt?' · 목표 '+h(m.goalWt)+'kg':''}</span></div><b class="${l<f?'up':''}">${fmt(f)} → ${fmt(l)}kg (${l-f>0?'+':''}${fmt(l-f)})</b></div>`).join('')}</div><div class="note">홍보에 쓸 땐 이름 빼고 회원 동의 후에.</div>`:'<div class="note">최근 30일에 체중을 2번 이상 적은 회원이 없어요. 수업 화면 위 ⚖ 칸에 적어 보세요.</div>'}
// 📝 상담 → 상담 노트


{const _th=toolHtml;toolHtml=function(){const k=TOOL.k;if(k==='heat')return heatHtml();if(k==='vcf')return vcfHtml();if(k==='stor')return storHtml();if(k==='wtl')return wtlHtml();return _th.apply(this,arguments)}}
{const _tc=toolsCard;toolsCard=function(){const o=_tc.apply(this,arguments),i=o.lastIndexOf('</div></div>');return o.slice(0,i)+[['free','🕐 이번 주 빈 시간 안내'],['heat','🔥 요일·시간대 수업 표'],['wtl','⚖ 체중 변화 모아 보기'],['vcf','📇 회원 연락처 파일'],['stor','💾 저장 공간 점검']].map(([k,l])=>`<button class="btn o" data-act="toolO" data-k="${k}">${l}</button>`).join('')+o.slice(i)}}


/* ---------- 체형교정·수업 보강: 좌우 기록 · 가동범위 · 템포 · 비슷한 운동 · 피라미드 · 혈압 · 주 목표 · 회차 축하 · 회원이 한 말 ---------- */
const TEMPO=['3-1-1','2-0-2','4-1-1','2-2-2','빠르게'];
const lrDiff=it=>{const a=num(it.L),b=num(it.R);if(a==null||b==null||!Math.max(a,b))return null;return {a,b,p:Math.abs(a-b)/Math.max(a,b)}};
const lrTxt=it=>{const d=lrDiff(it);return d?(d.p>=.15?`⚠ 좌우 차이 ${Math.round(d.p*100)}% (${d.a<d.b?'왼쪽':'오른쪽'}이 약해요)`:`✅ 좌우 차이 ${Math.round(d.p*100)}%`):''};
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{if(it.sec!=='본운동'||r.indexOf('data-act="plO"')<0)return r;const o=ref(it);
  const btn=`<button class="mini ${it.lr?'on':''}" data-act="lrTog" data-o="${o}">↔ 좌우</button><button class="mini" data-act="simO" data-i="${ix}">🔄 비슷한 운동</button>`;
  const q='📈 기록</button>',k=r.indexOf(q);if(k>0)r=r.slice(0,k+q.length)+btn+r.slice(k+q.length);
  const lr=it.lr?`<div class="inp" style="margin-top:6px"><div><label>왼쪽 횟수</label>${inp(it,'L',{im:'numeric',ph:'L'})}</div><div><label>오른쪽 횟수</label>${inp(it,'R',{im:'numeric',ph:'R'})}</div></div><div class="sub lrd" style="margin-top:2px">${lrTxt(it)}</div>`:'';
  const tp='';
  const j=r.lastIndexOf('<details class="cueb"');if(j>0)r=r.slice(0,j)+lr+tp+r.slice(j)}catch(e){}return r}}
PRO_ACT.lrTog=function(b){const it=R[b.dataset.o];if(!it)return;it.lr=!it.lr;save();render()};
document.addEventListener('input',e=>{const t=e.target;if(!t||!t.dataset||(t.dataset.f!=='L'&&t.dataset.f!=='R'))return;const it=R[t.dataset.o],c=t.closest('.card.it'),d=c&&c.querySelector('.lrd');if(it&&d){it[t.dataset.f]=t.value;d.textContent=lrTxt(it)}});
// 🔄 비슷한 운동
PRO_ACT.simO=function(b){const s=curS(),i=+b.dataset.i,it=s&&s.items[i];if(!it)return;const m=mem(s.mid),L=DB().ex.filter(x=>x.p===it.p&&x.n!==it.n&&!x.n.includes('+')),ok=L.filter(x=>!m||!hits(x,m).length),bad=L.length-ok.length;
  openM('🔄 '+it.n+' 대신',()=>`<div class="note">같은 부위(${h(it.p)}) · 회원 주의 운동 ${bad}개는 뺐어요. 누르면 바로 바뀌어요 (기록한 무게·횟수는 그대로).</div><div class="card">${ok.slice(0,15).map(x=>`<div class="li" data-act="simTo" data-i="${i}" data-k="${h(x.p+'|'+x.n)}"><div class="grow"><span class="nm">${h(x.n)}</span>${likeHit(m,x.n,'hates')?' <span class="tag r">😖</span>':''}${likeHit(m,x.n,'likes')?' <span class="tag g">❤</span>':''}</div><span class="sub">바꾸기 ›</span></div>`).join('')||'<div class="note">같은 부위에 다른 운동이 없어요.</div>'}</div>`)};
PRO_ACT.simTo=function(b){const s=curS(),it=s&&s.items[+b.dataset.i],e=EX[b.dataset.k];if(!it||!e)return;closeM();const was=it.n;it.p=e.p;it.n=e.n;phRen(s,was,e.n);it.memo=((it.memo?it.memo+' / ':'')+'(원래 '+was+')');save();render();toast(e.n+'(으)로 바꿨어요.')};
// 📶 피라미드
{const _pr=plRes;plRes=function(){let o=_pr.apply(this,arguments);try{const st=PLB.ps!=null?PLB.ps:r25((PLB.kg||0)*.8),sp=PLB.pp||5,n=PLB.pn||3;const L=Array.from({length:n},(_,i)=>Math.round((st+sp*i)*100)/100);
  o+=`<div class="card"><div class="nm">📶 세트별 무게 (피라미드)</div><div class="inp" style="margin-top:6px"><div><label>시작 kg</label><input id="pyS" inputmode="decimal" value="${st||''}"></div><div><label>올리는 폭</label><input id="pyP" inputmode="decimal" value="${sp}"></div><div><label>세트</label><input id="pyN" inputmode="numeric" value="${n}"></div></div><div class="sub" id="pyL" style="margin-top:4px">${L.filter(x=>x>0).map(x=>fmt(x,2)).join(' / ')} kg</div><button class="btn s w" style="margin-top:6px" data-act="pyGo">이 운동 KG 칸에 채우기</button></div>`}catch(e){}return o}}
const pyRead=()=>{PLB.ps=parseFloat(($('#pyS')||{}).value)||0;PLB.pp=parseFloat(($('#pyP')||{}).value);if(isNaN(PLB.pp))PLB.pp=5;PLB.pn=Math.max(1,Math.min(8,parseInt(($('#pyN')||{}).value)||3));return Array.from({length:PLB.pn},(_,i)=>Math.round((PLB.ps+PLB.pp*i)*100)/100).filter(x=>x>0)};
document.addEventListener('input',e=>{const t=e.target;if(t&&['pyS','pyP','pyN'].includes(t.id)){const L=pyRead(),el=$('#pyL');if(el)el.textContent=L.map(x=>fmt(x,2)).join(' / ')+' kg'}});
PRO_ACT.pyGo=function(){const L=pyRead(),s=curS(),it=s&&s.items[PLB.i];if(!it||!L.length)return;it.kg=L.map(x=>String(x)).join('/');it.set=L.length;save();closeM();render();toast('세트별 무게를 채웠어요: '+it.kg)};
// 🩺 혈압
const bpOf=s=>{const m=String(s.bp||'').match(/(\d{2,3})\s*[\/\-]\s*(\d{2,3})/);return m?[+m[1],+m[2]]:null};
const bpWarn=s=>{const b=bpOf(s);if(!b)return '';const[a,d]=b;if(a>=200||d>=110)return `<div class="bx r" style="margin:4px 0">🩺 ${a}/${d} — 쉬는 상태 혈압이 매우 높아요. 오늘 운동은 쉬고 의료진 확인을 권해 주세요.</div>`;if(a>=160||d>=100)return `<div class="bx y" style="margin:4px 0">🩺 ${a}/${d} — 높은 편이에요. 5분 쉬고 다시 재기 · 강도 낮추기 · 숨 참고 힘주기 피하기 · 머리 아래로 가는 자세 피하기.</div>`;return ''};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const m=mem(s.mid),need=m&&tg(m).c.includes('심혈관'),wt=document.querySelector('#main input[data-f=wt]');if(wt){const bar=wt.parentNode;
  if(need||s.bp||s.bpo)bar.insertAdjacentHTML('beforeend',`<span class="sub">🩺 혈압</span><input data-o="${ref(s)}" data-f="bp" value="${h(s.bp||'')}" placeholder="130/85" style="width:90px;padding:6px 8px">`);else bar.insertAdjacentHTML('beforeend',`<button class="mini" data-act="bpOn">🩺</button>`);
  const w=bpWarn(s);if(w)bar.insertAdjacentHTML('afterend',w)}}catch(e){}return r}}
PRO_ACT.bpOn=function(){const s=curS();if(!s)return;s.bpo=1;save();render()};
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.f==='bp'&&t.closest('#main')){const s=curS();if(s){s.bp=t.value;save();render()}}});
// 🎉 회차 축하
const MILE=[10,20,30,50,70,100,150,200,300];
{const _sb=sessBanner;sessBanner=function(s){let o=_sb.apply(this,arguments);try{if(s.date===today()){const n=sessAsc(s.mid).findIndex(x=>x.id===s.id)+1;if(MILE.includes(n)){const b=`<div class="bx g">🎉 오늘 ${n}회째 수업이에요! <button class="mini" data-act="mileMsg" data-id="${s.id}">축하 문구</button></div>`;o=o?o.replace('<div style="margin-bottom:8px">','<div style="margin-bottom:8px">'+b):`<div style="margin-bottom:8px">${b}</div>`}}}catch(e){}return o}}
PRO_ACT.mileMsg=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!m)return;const n=sessAsc(m.id).findIndex(x=>x.id===s.id)+1,nm=nmA(m),f=sessAsc(m.id)[0];
  MSG=[['회차 축하',`${nm} 님, 오늘이 함께한 ${n}번째 수업이었어요 🎉\n${f?md(f.date)+'부터 ':''}꾸준히 나와 주셔서 정말 감사해요. 처음보다 ${s.good?s.good:'움직임이 훨씬 안정적이에요'}.\n다음 ${n<50?n+10:n+50}회까지 같이 가 봐요! 💪`]];openM('🎉 '+n+'회 축하 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg" style="white-space:pre-wrap">${h(MSG[0][1])}</pre></div>`)};
// 💬 회원이 한 말
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const hw=document.getElementById('es_hw');if(hw&&!document.querySelector('#main [data-f=say]'))hw.insertAdjacentHTML('beforebegin',`<div class="fld" style="margin:10px 0"><label>💬 회원이 한 말 <span class="sub">(좋은 변화·소감 · 동의 받으면 후기로)</span></label>${inp(s,'say',{re:1,ph:'예: “계단 오를 때 무릎이 덜 불편해요”'})}</div>`)}catch(e){}return r}}
// 🎯 주 목표 횟수
const wkSt0=()=>{const d=new Date(today());const k=(d.getDay()+6)%7;return addDays(today(),-k)};
const wkCnt=m=>{const st=wkSt0();return sessOf(m.id).filter(s=>s.date>=st&&s.date<=today()).length};
{const _kb=keyBar;keyBar=function(m){const o=_kb.apply(this,arguments),g=num(m.wk)||0;if(!g)return o;const c=wkCnt(m);return o+`<div class="sub" style="margin:-2px 0 8px">🎯 이번 주 <b style="color:${c>=g?'#2a9d5c':'inherit'}">${c}/${g}회</b>${c>=g?' ✅ 목표 달성':' · '+(g-c)+'회 남음'}</div>`}}
// 📐 가동범위
const ROMT=[['sf','어깨 굽힘 (팔 위로)','°'],['ser','어깨 바깥돌림','°'],['hf','고관절 굽힘','°'],['slr','다리 펴고 들기 (SLR)','°'],['ank','발목 (무릎-벽 거리)','cm'],['tr','흉추 회전','°']];
const romOf=m=>Array.isArray(m.rom)?m.rom:[];
function romBox(m){const R0=romOf(m);const rows=ROMT.map(([k,l,u])=>{const L=R0.filter(x=>x.k===k);if(!L.length)return '';const f=L[0],z=L[L.length-1],asy=(num(z.L)!=null&&num(z.R)!=null)?Math.abs(num(z.L)-num(z.R)):null,th=u==='cm'?2:10;
  return kv(l,`L ${h(z.L||'-')} · R ${h(z.R||'-')}${u}${L.length>1?` <span class="sub">(처음 ${h(f.L||'-')}/${h(f.R||'-')}, ${md(f.d)})</span>`:''}${asy!=null&&asy>=th?` <span class="tag y">좌우 ${fmt(asy)}${u}</span>`:''}`)}).join('');
  return `<details class="card"><summary class="nm" style="font-size:14px">📐 가동범위 <span class="sub">${R0.length?'최근 '+md(R0[R0.length-1].d):'기록 없음'}</span></summary>${rows||'<div class="note">아직 기록이 없어요.</div>'}<button class="btn s o" style="margin-top:6px" data-act="romO" data-id="${m.id}">+ 오늘 측정 넣기</button><div class="note">같은 자세·같은 방법으로 재야 비교가 돼요. 측정은 참고용이고 진단이 아니에요.</div></details>`}
PRO_ACT.romO=function(b){const m=mem(b.dataset.id);if(!m)return;openM('📐 가동범위 · '+m.name,()=>`<div class="note">잰 것만 적으세요. 비우면 안 넣어요.</div>${ROMT.map(([k,l,u])=>`<div style="margin-top:8px"><label>${l} (${u})</label><div class="inp"><div>${'<input data-rom="'+k+'_L" inputmode="decimal" placeholder="왼쪽">'}</div><div><input data-rom="${k}_R" inputmode="decimal" placeholder="오른쪽"></div></div></div>`).join('')}<button class="btn w" style="margin-top:10px" data-act="romSave" data-id="${m.id}">저장</button>`)};
PRO_ACT.romSave=function(b){const m=mem(b.dataset.id);if(!m)return;const d=today();let n=0;m.rom=romOf(m).slice();ROMT.forEach(([k])=>{const L=($(`[data-rom="${k}_L"]`)||{}).value||'',R=($(`[data-rom="${k}_R"]`)||{}).value||'';if(L||R){m.rom=m.rom.filter(x=>!(x.k===k&&x.d===d));m.rom.push({d,k,L:L.trim(),R:R.trim()});n++}});if(!n)return toast('적은 값이 없어요.');save();closeM();render();toast(n+'개 저장했어요.')};
// ↔ 좌우 차이 모음
function lrBox(m){const seen={},out=[];sessOf(m.id).filter(s=>daysSince(s.date)<=90).forEach(s=>s.items.forEach(it=>{if(it.sec!=='본운동'||!it.n||seen[it.n])return;const d=lrDiff(it);if(d){seen[it.n]=1;out.push([it.n,d,s.date])}}));
  return out.length?`<div class="card"><div class="nm" style="font-size:14px">↔ 좌우 차이 (최근 90일, 운동별 마지막 기록)</div>${out.map(([n,d,dt])=>kv(h(n),`L ${d.a} · R ${d.b} <span class="${d.p>=.15?'':'up'}">${Math.round(d.p*100)}%${d.p>=.15?' ⚠':''}</span> <span class="sub">${md(dt)}</span>`)).join('')}</div>`:''}
{const _sb=streakBox;streakBox=function(m){let o=_sb.apply(this,arguments);try{o+=romBox(m)+lrBox(m)}catch(e){}return o}}

/* ---------- 운영 보강 2: 기능 찾기 · 오늘의 팁 · 지출/순이익 · 공지 일괄 · 이용 규정 · 운영 달력 · 연락 선호 · 소개 문구 · 회원이 한 말 · 유지 기간 ---------- */
// 🔍 기능 찾기
function findRes(q){q=(q||'').trim().toLowerCase();if(!q)return '<div class="note">예: 혈압 · 원판 · 공지 · 사진 · 재등록 · 백업</div>';const W=q.split(/\s+/);const src=NEWS.map(x=>['🆕',x[0],x[1]]).concat((typeof MAP!=='undefined'?MAP:[]).map(x=>['📖',x[0],x[1]]));
  const L=src.filter(x=>W.every(w=>(x[1]+' '+x[2]).toLowerCase().includes(w)||choOf(x[1]+' '+x[2]).includes(w)));return L.length?`<div class="card">${L.slice(0,25).map(x=>`<div class="li" style="cursor:default;display:block"><div class="nm" style="font-size:14px">${h(x[1])}</div><div class="sub">${h(x[2])}</div></div>`).join('')}</div>`:'<div class="note">못 찾았어요. 다른 말로 적어 보세요.</div>'}
function findHtml(){return `<input id="findQ" type="search" autocomplete="off" placeholder="찾을 기능 (예: 혈압)" value="${h(TOOL.fq||'')}"><div id="findR" style="margin-top:8px">${findRes(TOOL.fq)}</div>`}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='findQ'&&!e.isComposing){TOOL.fq=t.value;const r=$('#findR');if(r)r.innerHTML=findRes(t.value)}});
document.addEventListener('compositionend',e=>{const t=e.target;if(t&&t.id==='findQ'){TOOL.fq=t.value;const r=$('#findR');if(r)r.innerHTML=findRes(t.value)}});
// 💡 오늘의 기능 팁
function tipCard(){if(D.ui.tipD===today()||!NEWS.length)return '';const d=Math.floor(Date.parse(today())/86400000),x=NEWS[d%NEWS.length];return `<div class="note" style="background:#fff8d6;border-radius:10px;padding:8px 10px;margin-bottom:8px">💡 <b>${h(x[0])}</b> — ${h(x[1])} <button class="mini" data-act="tipOff">닫기</button> <button class="mini" data-act="toolO" data-k="find">🔍 기능 찾기</button></div>`}
PRO_ACT.tipOff=function(){D.ui.tipD=today();save();render()};
{const _nc=nxCard;nxCard=function(){const o=_nc.apply(this,arguments);try{return o+tipCard()}catch(e){return o}}}
// 💸 지출

// 📢 공지 일괄


document.addEventListener('input',e=>{const t=e.target;if(t&&t.id==='bulkTx'){D.ui.bulkT=t.value;save();const a=t.parentNode.querySelector('a[href^="sms:"]');if(a)a.href=a.href.split('?')[0]+'?body='+encodeURIComponent(t.value)}});
Object.assign(PRO_ACT,{bulkT(b){TOOL.bt=b.dataset.v;$('#mb').innerHTML=toolHtml()},});
// 📋 이용 규정

// 🗓 이달 운영 달력


// 📞 연락 선호
const CTM=['오전','점심','오후','저녁','주말','카톡 선호','전화 OK','전화 X'];
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+`<details style="margin:-2px 0 8px"><summary class="sub">📞 연락 선호${(m.ctm||[]).length?': <b>'+m.ctm.map(h).join('·')+'</b>':' (눌러서 고르기)'}</summary><div class="chips">${CTM.map(c=>`<button class="chip ${(m.ctm||[]).includes(c)?'on':''}" data-act="ctmTog" data-id="${m.id}" data-v="${c}">${c}</button>`).join('')}</div></details>`}}
PRO_ACT.ctmTog=function(b){const m=mem(b.dataset.id),v=b.dataset.v,a=m.ctm||[];m.ctm=a.includes(v)?a.filter(x=>x!==v):a.concat(v);save();render()};
{const _mm=msgModal;msgModal=function(m){_mm.apply(this,arguments);try{if(m&&MODAL&&(m.ctm||[]).length){const f0=MODAL.f;MODAL.f=()=>`<div class="sub" style="margin-bottom:6px">📞 연락 선호: <b>${m.ctm.map(h).join(' · ')}</b></div>`+f0();$('#mb').innerHTML=MODAL.f();hydrate()}}catch(e){}}}
// 🙋 트레이너 소개
const BIO=()=>{D.fav=D.fav||{};return D.fav.__bio=D.fav.__bio&&typeof D.fav.__bio==='object'?D.fav.__bio:{}};


document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.bio&&!e.isComposing){BIO()[t.dataset.bio]=t.value;save()}});
document.addEventListener('compositionend',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.bio){BIO()[t.dataset.bio]=t.value;save()}});

// 💬 회원이 한 말 모음
function sayHtml(){const L=D.sessions.filter(s=>s.say&&mem(s.mid)).sort((a,b)=>b.date.localeCompare(a.date));return L.length?`<div class="note">수업 화면 ‘💬 회원이 한 말’에 적은 것 ${L.length}개. 홍보에 쓰려면 동의를 받고 ⭐ 후기로 저장하세요 (이름은 빼고).</div><div class="card">${L.slice(0,50).map(s=>`<div class="li" style="cursor:default;display:block"><div>“${h(s.say)}”</div><div class="row" style="margin-top:4px"><span class="sub grow">${h(mem(s.mid).name)} · ${md(s.date)}</span>${s.sayRv?'<span class="tag g">⭐ 저장됨</span>':`<button class="mini" data-act="sayRv" data-id="${s.id}">⭐ 후기로</button>`}</div></div>`).join('')}</div>`:'<div class="note">아직 없어요. 수업 화면 아래쪽 ‘💬 회원이 한 말’ 칸에 회원이 한 좋은 말을 적어 보세요.</div>'}
PRO_ACT.sayRv=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!m)return;const ok=confirm('홍보에 써도 된다고 동의받았나요? (확인=예 / 취소=아직)');RVS().push({mid:m.id,name:m.name,t:s.say,date:s.date,ok});s.sayRv=1;save();$('#mb').innerHTML=toolHtml();toast('후기 모음에 저장했어요.')};
{const _th=toolHtml;toolHtml=function(){const k=TOOL.k;const F={find:findHtml,say:sayHtml}[k];return F?F():_th.apply(this,arguments)}}
{const _tc=toolsCard;toolsCard=function(){let o=_tc.apply(this,arguments);const i=o.lastIndexOf('</div></div>');o=o.slice(0,i)+[['exp','💸 지출 기록'],['bulk','📢 공지 한 번에 보내기'],['rule','📋 이용 규정 안내문'],['mcal','🗓 이달 운영 달력'],['bio','🙋 트레이너 소개 문구'],['say','💬 회원이 한 말 모음']].map(([k,l])=>`<button class="btn o" data-act="toolO" data-k="${k}">${l}</button>`).join('')+o.slice(i);
  const j=o.indexOf('<div class="grid g2"');return j>0?o.slice(0,j)+`<button class="btn w" style="margin-top:8px" data-act="toolO" data-k="find">🔍 기능 찾기</button>`+o.slice(j):o}}

/* ---------- 수업·회원 보강 3: 보여주기 모드 · 배지 · 지난 메모 · 내 영상 · 루틴 저장 · 2:1 복사 · 일상 통증 · 식단 체크 · 수업 전 알림 · 이달 메모 ---------- */
// 👀 회원에게 보여주기
{const st=document.createElement('style');st.textContent=`.mshow #main [data-f=tnx],.mshow #main .fld:has([data-f=tnx]),.mshow #main [data-f=memo],.mshow #main details.cueb,.mshow #main .tag.r,.mshow #main .bx.r,.mshow #main .bx.y,.mshow #main .warn,.mshow #main [data-act=sessMv],.mshow #main [data-act=sessDup],.mshow #main [data-act=rtFromS]{display:none!important}#mshowb{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:60;background:#2a7de1;color:#fff;border-radius:20px;padding:6px 14px;font:700 13px sans-serif;box-shadow:0 2px 8px #0004;display:none}.mshow #mshowb{display:block}`;document.head.appendChild(st);
  const b=document.createElement('div');b.id='mshowb';b.innerHTML='👀 회원 보기 중 <button class="mini" data-act="showTog" style="margin-left:6px">끄기</button>';document.body.appendChild(b)}
PRO_ACT.showTog=function(){D.ui.show=!D.ui.show;document.body.classList.toggle('mshow',!!D.ui.show);save();render();toast(D.ui.show?'트레이너 메모·주의 표시를 숨겼어요.':'다시 다 보여요.')};
setTimeout(()=>{try{document.body.classList.toggle('mshow',!!D.ui.show)}catch(e){}},0);
// 🏅 배지
function badges(m){const a=sessAsc(m.id),n=a.length,B=[];[[1,'🌱 첫 수업'],[10,'🔟 10회'],[30,'🥉 30회'],[50,'🥈 50회'],[100,'🥇 100회'],[200,'💎 200회']].forEach(([k,l])=>{if(n>=k)B.push([l,a[k-1].date])});
  try{const w=streakWk(m);if(w>=4)B.push(['🔥 '+(w>=12?'12':'4')+'주 연속',''])}catch(e){}
  for(const x of a.slice(-40)){try{if(prOf(x).length){B.push(['🏅 신기록',x.date]);break}}catch(e){}}
  const pre=a.filter(x=>num(x.pre)!=null).slice(-4);if(pre.length===4&&pre.every(x=>num(x.pre)<=2))B.push(['🌤 통증 안정 4회',pre[3].date]);
  const g=num(m.goalWt),w=a.filter(x=>num(x.wt)!=null);if(g!=null&&w.length>=2){const f=num(w[0].wt),l=num(w[w.length-1].wt);if((f>g&&l<=g)||(f<g&&l>=g))B.push(['⚖ 목표 체중',w[w.length-1].date])}
  if(romOf(m).length>=3)B.push(['📐 가동범위 꾸준히','']);if(a.some(x=>(x.ph||[]).length))B.push(['📸 첫 사진','']);return B}
function badgeBox(m){const B=badges(m);if(B.length<2)return '';return `<details class="card"><summary class="nm" style="font-size:14px">🏅 배지 ${B.length}개 <span class="sub">${B.slice(-3).map(x=>x[0].split(' ')[0]).join('')}</span></summary><div class="chips" style="margin-top:6px">${B.map(([l,d])=>`<span class="chip on" style="cursor:default">${h(l)}${d?' <span class="sub">'+md(d)+'</span>':''}</span>`).join('')}</div><button class="mini" style="margin-top:6px" data-act="badgeMsg" data-id="${m.id}">💬 축하 문구</button></details>`}
PRO_ACT.badgeMsg=function(b){const m=mem(b.dataset.id);if(!m)return;const B=badges(m),nm=nmA(m);MSG=[['배지',`${nm} 님, 지금까지 모은 기록이에요 🏅\n${B.map(x=>'· '+x[0]).join('\n')}\n\n꾸준히 와 주셔서 만든 결과예요. 다음 배지도 같이 모아 봐요! 💪`]];openM('🏅 배지 문구',()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">문구</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg" style="white-space:pre-wrap">${h(MSG[0][1])}</pre></div>`)};
// 📝 지난 메모 · ▶ 내 영상
const VIDS=()=>{D.fav=D.fav||{};return D.fav.__vid=D.fav.__vid&&typeof D.fav.__vid==='object'?D.fav.__vid:{}};
function lastMemo(s,n){const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(x=>x.id===s.id);for(let j=L.length-1;j>=0;j--){const x=L[j];if((si<0||x.si<si)&&x.i.n===n&&String(x.i.memo||'').trim())return x}return null}
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{if(it.sec!=='본운동'||!it.n)return r;const lm=lastMemo(s,it.n),v=VIDS()[it.n];
  const q='🔄 비슷한 운동</button>',k=r.indexOf(q);if(k>0){const b=v?`<a class="mini" href="${h(v)}" target="_blank" rel="noopener" style="text-decoration:none">▶ 내 영상</a><button class="mini" data-act="vidSet" data-n="${h(it.n)}">✎</button>`:`<button class="mini" data-act="vidSet" data-n="${h(it.n)}">＋영상</button>`;r=r.slice(0,k+q.length)+b+r.slice(k+q.length)}
  if(lm){const j=r.lastIndexOf('<details class="cueb"');if(j>0)r=r.slice(0,j)+`<div class="sub" style="margin-top:6px">📝 지난 메모 (${md(lm.s.date)}): ${h(lm.i.memo)}</div>`+r.slice(j)}}catch(e){}return r}}
PRO_ACT.vidSet=function(b){const n=b.dataset.n,V=VIDS();const v=prompt(`‘${n}’ 영상 링크 (유튜브 등). 지우려면 비워 두세요.`,V[n]||'');if(v==null)return;const t=v.trim();if(t&&!/^https?:\/\//.test(t))return toast('http로 시작하는 링크를 넣어 주세요.');if(t)V[n]=t;else delete V[n];save();render()};
// 💾 루틴으로 · 👥 2:1
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const mv=document.querySelector('#main [data-act=sessMv]');if(mv&&!document.querySelector('#main [data-act=rtFromS]'))mv.insertAdjacentHTML('beforebegin',`<button class="mini" data-act="rtFromS" data-id="${s.id}">💾 이 수업을 루틴으로 저장</button> <button class="mini" data-act="sessDup" data-id="${s.id}">👥 같은 구성으로 다른 회원 수업 만들기</button><br>`);
  const bar=document.querySelector('#main input[data-f=wt]');if(bar&&!document.querySelector('#main [data-act=showTog]'))bar.parentNode.insertAdjacentHTML('beforeend',`<button class="mini" data-act="showTog">👀 ${D.ui.show?'보여주기 끄기':'보여주기'}</button>`)}catch(e){}return r}}
PRO_ACT.rtFromS=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!s||!s.items.length)return toast('운동이 없어요.');const nm=(prompt('루틴 이름',`${m?m.name+' ':''}${md(s.date)}`)||'').trim();if(!nm)return;const d=ownDb();if(d.routines.some(x=>x.name===nm))return toast('같은 이름 루틴이 있어요.');
  const r={name:nm,items:s.items.filter(i=>i.n).map(i=>({s:i.sec,o:0,p:i.p,n:i.n,set:String(i.set||(i.sec==='본운동'?'3':'2')),reps:String(i.reps||(i.sec==='본운동'?'12':'')),sec:i.sec==='본운동'?'':String(i.t||'30').replace(/s$/,'')}))};try{sortRt(r)}catch(e){}d.routines.push(r);save();toast(`‘${nm}’ 루틴으로 저장했어요. (루틴 탭)`)};
PRO_ACT.sessDup=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;const q=(prompt('같이 수업할 회원 이름')||'').trim();if(!q)return;const L=D.members.filter(m=>m.id!==s.mid&&String(m.name||'').includes(q));if(!L.length)return toast('그 이름의 회원이 없어요.');if(L.length>1)return toast(`${L.length}명: ${L.slice(0,4).map(m=>m.name).join(', ')} — 더 정확히 적어 주세요.`);
  const m=L[0],ex=D.sessions.find(x=>x.mid===m.id&&x.date===s.date);if(ex&&!confirm(`${m.name} 회원은 ${md(s.date)} 수업이 이미 있어요. 하나 더 만들까요?`))return;
  const n={id:uid(),mid:m.id,date:s.date,ct:Date.now(),routine:s.routine||'',purpose:'',cond:'',rpe:'',pre:'',post:'',note:'',items:s.items.map(i=>Object.assign({},i,{kg:'',reps:'',rir:'',memo:'',sd:0,L:'',R:'',done:''})),hw:[],hwf:'',hwd:'',ph:[]};D.sessions.push(n);dirty();save();
  if(confirm(`${m.name} 회원 수업을 만들었어요. 지금 열까요?`)){D.ui.sid=n.id;D.ui.tab='cls'}render()};
// 📈 일상 통증 · 🥗 식단 · 📝 이달 메모
function plBox(m){const L=Array.isArray(m.pl)?m.pl:[];return `<details class="card"><summary class="nm" style="font-size:14px">📈 일상 통증 (수업 밖) <span class="sub">${L.length?`최근 ${L[L.length-1].v}점 · ${md(L[L.length-1].d)}`:'기록 없음'}</span></summary>${L.length>1?spark(L.slice(-20).map(x=>x.v),'#e24840',10):''}${L.slice(-6).reverse().map(x=>kv(md(x.d),`${x.v}점 ${h(x.memo||'')}`)).join('')}<button class="mini" style="margin-top:6px" data-act="plAdd" data-id="${m.id}">+ 오늘 통증 적기</button><div class="note">카톡·전화로 들은 일상 통증(0~10)을 적어 두면 수업 기록과 같이 볼 수 있어요.</div></details>`}
PRO_ACT.plAdd=function(b){const m=mem(b.dataset.id);const v=prompt('통증 점수(0~10)와 메모 (예: 4 아침에 허리 뻐근)');if(!v)return;const k=v.match(/(\d+(?:\.\d)?)/);if(!k||+k[1]>10)return toast('0~10 점수를 먼저 적어 주세요.');m.pl=(Array.isArray(m.pl)?m.pl:[]).concat({d:today(),v:+k[1],memo:v.replace(k[1],'').trim()});save();render()};
const FDV=['','✔','△','✕'],FDC=['','#2a9d5c','#e2a43a','#e24840'];
const fdOn=m=>/다이어트|감량/.test((m.goal||'')+' '+(m.purpose||''))||(m.fd&&Object.keys(m.fd).length);
function fdBox(m){if(!fdOn(m))return '';const F=m.fd||{},days=[];for(let i=6;i>=0;i--)days.push(addDays(today(),-i));let ok=0,all=0;days.forEach(d=>(F[d]||[]).forEach(v=>{if(v){all++;if(v===1)ok++;else if(v===2)ok+=.5}}));
  return `<details class="card"><summary class="nm" style="font-size:14px">🥗 식단 체크 (최근 7일) <span class="sub">${all?'지킴 '+Math.round(ok/all*100)+'%':'기록 없음'}</span></summary><div style="display:grid;grid-template-columns:52px repeat(3,1fr);gap:3px;margin-top:6px;font-size:12px"><div></div><div class="sub" style="text-align:center">아침</div><div class="sub" style="text-align:center">점심</div><div class="sub" style="text-align:center">저녁</div>${days.map(d=>`<div class="sub">${md(d)}</div>${[0,1,2].map(k=>{const v=(F[d]||[])[k]||0;return `<button class="mini" data-act="fdTap" data-id="${m.id}" data-d="${d}" data-k="${k}" style="background:${v?FDC[v]:''};color:${v?'#fff':''}">${FDV[v]||'·'}</button>`}).join('')}`).join('')}</div><div class="note">누를 때마다 ✔ 잘 지킴 → △ 조금 → ✕ 못 지킴 → 비움. 회원이 보낸 식단 사진 보고 체크해요.</div></details>`}
PRO_ACT.fdTap=function(b){const m=mem(b.dataset.id),d=b.dataset.d,k=+b.dataset.k;m.fd=m.fd||{};const a=(m.fd[d]||[0,0,0]).slice();a[k]=((a[k]||0)+1)%4;m.fd[d]=a;save();b.textContent=FDV[a[k]]||'·';b.style.background=a[k]?FDC[a[k]]:'';b.style.color=a[k]?'#fff':''};
function monMemo(m){const k=today().slice(0,7),L=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k);const rows=L.map(s=>{const t=[s.note,s.good&&'😊 '+s.good,s.say&&'💬 '+s.say,...s.items.filter(i=>i.memo).map(i=>i.n+': '+i.memo)].filter(Boolean);return t.length?`<div class="li" style="cursor:default;display:block"><b>${md(s.date)}</b><div class="sub">${t.map(h).join('<br>')}</div></div>`:''}).filter(Boolean);
  return rows.length?`<details class="card"><summary class="nm" style="font-size:14px">📝 이번 달 수업 메모 <span class="sub">${rows.length}회</span></summary>${rows.join('')}</details>`:''}
{const _sb=streakBox;streakBox=function(m){let o=_sb.apply(this,arguments);try{o=badgeBox(m)+o+fdBox(m)+plBox(m)+monMemo(m)}catch(e){}return o}}
// ⏰ 수업 10분 전 알림
const PREW={};setInterval(()=>{try{if(isOff(today()))return;const now=new Date(),hm=now.getHours()*60+now.getMinutes();bookOn(today()).forEach(x=>{const t=String(x.time||'').match(/(\d{1,2}):?(\d{2})?/);if(!t)return;const at=+t[1]*60+(+t[2]||0),k=x.m.id+today();if(PREW[k]||at-hm>10||at-hm<0)return;PREW[k]=1;
  let el=$('#prew');if(!el){el=document.createElement('div');el.id='prew';el.style.cssText='position:fixed;left:12px;right:12px;top:10px;z-index:61;background:#fff;border:2px solid #2a7de1;border-radius:12px;padding:10px 12px;box-shadow:0 4px 14px #0003;font-size:14px';document.body.appendChild(el)}
  el.innerHTML=`⏰ <b>${at-hm}분 뒤</b> ${h(x.m.name)} 회원 수업 (${h(x.time)}) <div class="row" style="margin-top:6px;gap:6px"><button class="mini" data-act="brief" data-id="${x.m.id}">⚡ 브리핑</button><button class="mini" data-act="prewX">닫기</button></div>`;el.style.display='block';try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}})}catch(e){}},30000);
PRO_ACT.prewX=function(){const e=$('#prew');if(e)e.style.display='none'};
document.addEventListener('click',e=>{const b=e.target.closest('#prew [data-act=brief]');if(b)setTimeout(()=>PRO_ACT.prewX(),0)});

/* ---------- 운영 보강 3: 월 마감 · 가격표/후기 이미지 · 체험 확정 · 소개 보상 · 반복 할 일 · 개인정보 정리 · 동의 안내문 · 다음 달 예상 · 연락 통계 ---------- */
// 🗂 월 마감
const MCL=[['💸 이달 지출 넣기','exp'],['📋 이달 정리 복사','mon'],['📅 월간 리포트 보내기',''],['📆 끝나는 회원 연락','ends'],['🏖 다음 달 휴무 공지','off'],['💾 백업','']];
const MCD=()=>{D.fav=D.fav||{};const k=today().slice(0,7);D.fav.__mc=D.fav.__mc||{};return D.fav.__mc[k]=Array.isArray(D.fav.__mc[k])?D.fav.__mc[k]:[]};


function mcloseCard(){const dd=+today().slice(8,10);if(dd<25)return '';const d=MCD();if(d.length>=MCL.length)return '';return `<div class="card" style="border:2px solid #ffd84d"><div class="row"><div class="nm grow" style="font-size:14px">🗂 ${+today().slice(5,7)}월 마감 ${d.length}/${MCL.length}</div><button class="mini" data-act="toolO" data-k="mclose">열기</button></div></div>`}
{const _nc=nxCard;nxCard=function(){const o=_nc.apply(this,arguments);try{return mcloseCard()+o}catch(e){return o}}}
// 이미지 카드 공통



// 🏷 가격표


// ⭐ 후기 카드


// 📅 체험 확정 문구

// 🎁 소개 보상


// 🔁 반복 할 일
function todoReset(){const ws=wkSt0(),mk=today().slice(0,7);let ch=0;TODO().forEach(x=>{if(!x.rp||!x.ok||!x.okd)return;if((x.rp==='w'&&x.okd<ws)||(x.rp==='m'&&x.okd.slice(0,7)<mk)){x.ok=false;ch=1}});if(ch)save()}


{const _tt=PRO_ACT.todoTog;PRO_ACT.todoTog=function(b){const x=TODO()[+b.dataset.i];if(x&&!x.ok)x.okd=today();return _tt.apply(this,arguments)}}

setTimeout(()=>{try{todoReset()}catch(e){}},0);
// 🔐 개인정보 정리
function privList(){return D.members.filter(m=>isLost(m)&&(m.phone||m.memo)&&((lastD(m)??0)>365))}
function privHtml(){const L=privList();return `<div class="note">그만둔 지(마지막 수업) 1년 넘은 회원 ${L.length}명의 <b>전화번호·고정 메모</b>를 지워요. 이름·수업 기록·통계는 남아요. 보관 기간은 센터 개인정보 처리 방침에 맞춰 주세요.</div>${L.length?`<div class="card">${L.slice(0,30).map(m=>kv(h(m.name),`마지막 수업 ${lastD(m)}일 전${m.phone?' · 번호 있음':''}`)).join('')}</div><button class="btn w" data-act="privGo">${L.length}명 번호·메모 지우기</button>`:'<div class="bx g">✅ 정리할 회원이 없어요.</div>'}`}
PRO_ACT.privGo=function(){const L=privList();if(!confirm(`${L.length}명의 전화번호·고정 메모를 지울까요? 되돌릴 수 없어요.`))return;L.forEach(m=>{m.phone='';m.memo=''});save();render();PRO_ACT.toolO({dataset:{k:'priv'}});toast('지웠어요.')};
// 📄 동의 안내문

// 📈 다음 달 예상 · 📞 이달 연락

{const _th=toolHtml;toolHtml=function(){const F={priv:privHtml}[TOOL.k];return F?F():_th.apply(this,arguments)}}
{const _tc=toolsCard;toolsCard=function(){const o=_tc.apply(this,arguments),i=o.lastIndexOf('</div></div>');return o.slice(0,i)+[['mclose','🗂 월 마감 체크'],['pimg','🏷 가격표 이미지'],['rvimg','⭐ 후기 카드 이미지'],['trial','📅 체험 확정 문구'],['rwd','🎁 소개 보상 체크'],['agree','📄 동의 안내문'],['priv','🔐 개인정보 정리']].map(([k,l])=>`<button class="btn o" data-act="toolO" data-k="${k}">${l}</button>`).join('')+o.slice(i)}}

/* ---------- 정리·안정화: 새 버전 알림 · 오류 기록 · 운영 도구 묶음 · 기능 찾기 바로 열기 · 새 기능 카드 · 회원 정보 묶음 · 펼친 칸 유지 · 보여주기 자동 끔 · 월간 숫자 캐시 ---------- */
// 🔄 새 버전
let NVB=false;async function verCheck(){if(NVB||location.protocol==='file:')return;try{const r=await fetch(location.pathname+'?v='+Date.now(),{cache:'no-store'});const t=await r.text(),m=t.match(/NEWS_V='([^']+)'/);if(m&&m[1]!==NEWS_V){NVB=true;let b=$('#nvb');if(!b){b=document.createElement('div');b.id='nvb';b.style.cssText='position:fixed;left:12px;right:12px;top:10px;z-index:70;background:#2a9d5c;color:#fff;border-radius:12px;padding:10px 12px;box-shadow:0 4px 14px #0003;font-size:14px;display:flex;align-items:center;gap:8px';document.body.appendChild(b)}b.innerHTML='<span style="flex:1">🔄 새 버전이 나왔어요</span><button class="mini" data-act="nvGo" style="background:#fff;color:#2a9d5c">지금 적용</button><button class="mini" data-act="nvX">나중에</button>'}}catch(e){}}
PRO_ACT.nvGo=function(){try{lsPut()}catch(e){}location.reload()};PRO_ACT.nvX=function(){const b=$('#nvb');if(b)b.remove()};
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')verCheck()});setInterval(verCheck,30*60000);setTimeout(verCheck,15000);
// 🐞 오류 기록
const errLog=(m,src)=>{try{D.ui.errs=(D.ui.errs||[]).concat({t:new Date().toISOString().slice(0,16).replace('T',' '),m:String(m).slice(0,200),s:String(src||'').slice(0,80),tab:D.ui.tab}).slice(-20);lsPut()}catch(e){}};
window.addEventListener('error',e=>errLog(e.message,(e.filename||'').split('/').pop()+':'+e.lineno));window.addEventListener('unhandledrejection',e=>errLog('promise: '+((e.reason&&e.reason.message)||e.reason)));
function errsHtml(){const L=(D.ui.errs||[]).slice().reverse();MSG=[['오류',`[수업노트 오류 기록 · ${NEWS_V}]\n`+L.map(x=>`${x.t} [${x.tab}] ${x.m} (${x.s})`).join('\n')]];return L.length?`<div class="note">이 폰에서 난 오류 ${L.length}건이에요. [복사]해서 Claude에게 보내 주시면 고쳐요. (회원 정보는 안 들어가요)</div><div class="card">${L.map(x=>`<div class="sub" style="margin-top:4px">${h(x.t)} · ${h(x.tab)}<br><b>${h(x.m)}</b></div>`).join('')}</div><div class="row" style="margin-top:6px"><button class="btn grow" data-act="copyM" data-i="0">복사</button><button class="btn o" data-act="errClr">지우기</button></div>`:'<div class="bx g">✅ 기록된 오류가 없어요.</div>'}
PRO_ACT.errClr=function(){D.ui.errs=[];save();$('#mb').innerHTML=toolHtml()};
// 📜 새 기능 카드: 안 본 것만
newsCard=function(){const u=D.ui||{};if(u.news===NEWS_V)return '';const seen=+u.newsN||0,n=seen?Math.max(1,NEWS.length-seen):15,L=NEWS.slice(0,Math.min(n,25));return `<details class="card" style="border:2px solid #ffd84d"><summary class="nm">🆕 새로 생긴 기능 ${L.length}가지 <span class="sub">눌러서 보기</span></summary>${L.map(x=>`<div class="sub" style="margin-top:6px"><b>${x[0]}</b> · ${h(x[1])}</div>`).join('')}<div class="row" style="margin-top:10px;gap:6px"><button class="btn s o" data-act="newsOk">다 봤어요 (닫기)</button><button class="btn s o" data-act="toolO" data-k="allnews">📜 전체 ${NEWS.length}가지</button></div></details>`};
{const _no=PRO_ACT.newsOk;PRO_ACT.newsOk=function(){D.ui.newsN=NEWS.length;return _no.apply(this,arguments)}}
function allnewsHtml(){return `<div class="note">지금까지 생긴 기능 ${NEWS.length}가지 (최신 순). 찾을 땐 🔍 기능 찾기가 빨라요.</div>`+NEWS.map(x=>`<div class="sub" style="margin-top:6px"><b>${x[0]}</b> · ${h(x[1])}</div>`).join('')}
// 🧰 운영 도구 묶음
const TDROP=['calls','ends','old','back','refc','rwd','cons','price','calc','trial','free','oldl','rule','agree','obj','bad','rv','ttl','tag','story','rvs','rvimg','pimg','bio','jan','holi','mon','year','exp','mclose','mcal','off','todo','oc','eq','bulk'];
const TGRP=[['👥 회원 운동 관리',['grow','mvp','say','wtl','yg']],['📊 수업 숫자',['week','heat','ex']],['🗓 수업 운영',['day','nxw','offd','tpl']],['🗄 데이터·설정',['chk','roster','vcf','stor','priv','errs','allnews']]];
const TGL={};
{const _tc=toolsCard;toolsCard=function(){const o=_tc.apply(this,arguments);try{const B=o.match(/<button[^>]*>[\s\S]*?<\/button>/g)||[],G=TGRP.map(g=>[g[0],[]]),etc=[];
  B.forEach(b=>{const k=(b.match(/data-k="([^"]+)"/)||[])[1];if(k==='find'||TDROP.includes(k))return;const lab=b.replace(/<[^>]+>/g,'').trim();TGL[k||lab]=lab;const i=TGRP.findIndex(g=>g[1].includes(k));if(i>=0)G[i][1].push(b);else if(/darkTog|bigTog|rosterCsv/.test(b))G[3][1].push(b);else etc.push(b)});
  G[3][1].push('<button class="btn o" data-act="toolO" data-k="errs">🐞 오류 기록</button>');if(etc.length)G.push(['🧩 기타',etc]);const op=D.ui.tgo||'';
  return `<div class="card"><div class="nm">🧰 운영 도구</div><button class="btn w" style="margin-top:8px" data-act="toolO" data-k="find">🔍 기능 찾기</button>${G.filter(g=>g[1].length).map(([t,L])=>`<details data-tgo="${h(t)}" ${op===t?'open':''} style="margin-top:8px"><summary class="nm" style="font-size:14px;cursor:pointer">${t} <span class="sub">${L.length}</span></summary><div class="grid g2" style="margin-top:6px">${L.join('')}</div></details>`).join('')}</div>`}catch(e){return o}}}
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.tgo){if(t.open)D.ui.tgo=t.dataset.tgo;else if(D.ui.tgo===t.dataset.tgo)D.ui.tgo=''}},true);
// 🔍 기능 찾기 → 도구 바로 열기
{const _fr=findRes;findRes=function(q){const o=_fr.apply(this,arguments);try{q=(q||'').trim().toLowerCase();if(!q)return o;if(!Object.keys(TGL).length)toolsCard();const W=q.split(/\s+/),T=Object.entries(TGL).filter(([k,l])=>/^[a-z0-9]+$/i.test(k)&&W.every(w=>l.toLowerCase().includes(w)||choOf(l).includes(w)));
  return (T.length?`<div class="card"><div class="nm" style="font-size:14px">🧰 바로 열기</div><div class="chips" style="margin-top:6px">${T.slice(0,10).map(([k,l])=>`<button class="chip" data-act="toolO" data-k="${h(k)}">${h(l)}</button>`).join('')}</div></div>`:'')+o}catch(e){return o}}}
// 👤 회원 정보 묶음
{const _kb=keyBar;keyBar=function(m){let o=_kb.apply(this,arguments);try{const re=/<details style="margin:-2px 0 8px">[\s\S]*?<\/details>/g,L=o.match(re)||[];if(L.length<2)return o;o=o.replace(re,'');const sm=L.map(x=>(x.match(/<summary[^>]*>([\s\S]*?)<\/summary>/)||[])[1]||'').map(x=>x.replace(/<[^>]+>/g,'')).filter(x=>!/눌러서|^\s*🏷 라벨 · 📍 동네\s*$|^\s*❤ 운동 취향·수준\s*$/.test(x)).map(x=>x.trim()).filter(Boolean);
  return o+`<details class="kbx" style="margin:-2px 0 8px"><summary class="sub" style="cursor:pointer">👤 회원 정보 더 보기${sm.length?' · '+h(sm.join(' · ').slice(0,60)):' (소통·라벨·취향·연락)'}</summary><div style="padding:4px 0 0 8px">${L.join('')}</div></details>`}catch(e){return o}}}
// 📂 펼친 칸 유지 · 👀 보여주기 자동 끔
const dKey=d=>{const s=d.querySelector('summary');return s?s.textContent.replace(/[\d\s·:/()%,.]+/g,'').slice(0,14):''};
{const _r=render;render=function(){const ctx=D.ui.tab+'|'+(D.ui.mview||'')+'|'+(D.ui.sid||'')+'|'+(D.ui.msub||'');let keep=[];try{const mn=$('#main');if(mn&&mn.dataset.ctx===ctx)keep=[...mn.querySelectorAll('details[open]')].map(dKey).filter(Boolean)}catch(e){}
  if(D.ui.show&&!(D.ui.tab==='cls'&&D.ui.sid)){D.ui.show=false;document.body.classList.remove('mshow')}
  const r=_r.apply(this,arguments);try{const mn=$('#main');mn.dataset.ctx=ctx;if(keep.length){const ks=new Set(keep);mn.querySelectorAll('details').forEach(d=>{if(!d.open&&ks.has(dKey(d)))d.open=true})}}catch(e){}return r}}
// 💨 월간 숫자 캐시 (클릭·입력 때마다 새로)
let VER=0;['click','input','change'].forEach(ev=>document.addEventListener(ev,()=>{VER++},true));

{const _th=toolHtml;toolHtml=function(){const F={errs:errsHtml,allnews:allnewsHtml}[TOOL.k];return F?F():_th.apply(this,arguments)}}

/* ---------- 현장 요청(12/24): 운동마다 말로 입력·사진 · 중간에 운동 추가 ---------- */
let PHIT=null;
const phnCnt=(s,n)=>{const M=s.phn||{};return (s.ph||[]).filter(id=>M[id]===n).length};
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{
  const sw='<button class="mini" data-act="swap"';const k=r.indexOf(sw);if(k>0)r=r.slice(0,k)+`<button class="mini" data-act="addAt" data-i="${ix}">＋아래</button>`+r.slice(k);
  if(it.sec==='본운동'&&it.n){const q='<button class="mini" data-act="plO"',j=r.indexOf(q),c=phnCnt(s,it.n);if(j>0)r=r.slice(0,j)+`<button class="mini" data-act="voice" data-o="${ref(it)}" data-f="memo" style="background:#e6f1ff">🎤 말로</button><button class="mini" data-act="phIt" data-i="${ix}" style="background:#e6f1ff">📷 촬영${c?' '+c:''}</button>`+r.slice(j)}
  if(it.sec!=='본운동'&&it.sec!=='홈과제'&&it.n){const q='<div class="row" style="margin-top:8px"><span class="sub">완료</span>',j=r.indexOf(q),c=phnCnt(s,it.n);if(j>0)r=r.slice(0,j)+`<div class="row" style="margin-top:8px;gap:6px"><button class="mini" data-act="phIt" data-i="${ix}" style="background:#e6f1ff">📷 촬영${c?' '+c:''}</button></div>`+r.slice(j)}
  const nx=s.items[ix+1];if(!nx||nx.sec!==it.sec)r+=`<button class="btn s o w" data-act="add" data-sec="${h(it.sec)}" style="margin:-2px 0 12px">+ ${h(it.sec)} 추가</button>`}catch(e){}return r}}
PRO_ACT.addAt=function(b){const s=curS(),i=+b.dataset.i,it=s&&s.items[i];if(!it)return;picker(it.sec,(p,n)=>{s.items.splice(i+1,0,newItem(it.sec,p,n));toast(it.n+' 아래에 넣었어요.')})};
PRO_ACT.phIt=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(!it)return;if((s.ph||[]).length>=12)return toast('사진은 수업당 12장까지예요.');PHIT={sid:s.id,n:it.n,before:(s.ph||[]).slice()};A.phAdd({dataset:{t:'s:'+s.id,cam:'1'}})};
{const _ap=addPhotos;addPhotos=async function(){const P=PHIT;PHIT=null;const r=await _ap.apply(this,arguments);try{if(P){const s=D.sessions.find(x=>x.id===P.sid);if(s){s.phn=s.phn||{};(s.ph||[]).filter(id=>!P.before.includes(id)).forEach(id=>s.phn[id]=P.n);save();render()}}}catch(e){}return r}}
// 말로 입력 버튼 글자 되돌리기 (운동 카드용은 짧게)
{const _v=PRO_ACT.voice;PRO_ACT.voice=function(b){const short=b.textContent.includes('말로')&&!b.textContent.includes('입력');const r=_v.apply(this,arguments);if(short&&VR){const rr=VR,oe=rr.onend;rr.onend=function(){oe&&oe.apply(this,arguments);b.textContent='🎤 말로'}}return r}}

// Z: 메모 칸마다 🎤 (수업 기록 화면)
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(D.ui.tab==='cls'&&$('#es_ph')){const mn=$('#main');
  mn.querySelectorAll('textarea[data-o][data-f], input[data-f="memo"][data-o]').forEach(el=>{const o=el.dataset.o,f=el.dataset.f;
    if(mn.querySelector(`[data-act="voice"][data-o="${o}"][data-f="${f}"]`))return;
    const b=document.createElement('button');b.className='mini';b.dataset.act='voice';b.dataset.o=o;b.dataset.f=f;b.style.cssText='background:#e6f1ff;margin-top:4px';b.textContent='🎤 말로';el.insertAdjacentElement('afterend',b)})}}catch(e){}return r}}

// AA: 운동 기록 바로 가기
const todayS=mid=>D.sessions.find(x=>x.mid===mid&&x.date===today());
function recBig(m){const t=todayS(m.id);return `<button class="btn w" style="margin:0 0 10px;font-size:17px;padding:14px" data-act="rec" data-id="${m.id}">${t?'✏ 오늘 기록 이어서 하기':'✏ 오늘 운동 기록'}</button>`}
function quickRec(){if(!D.members.length)return '';const now=Date.now(),act=D.members.filter(m=>!isLost(m)&&!holdOf(m));
  const CT=calTodayMap();const sc=m=>{const t=todayS(m.id);if(t)return 2e13+(t.ct||0);if(CT[m.id])return 1e13+(1e8-CT[m.id].s/1e5);const l=sessOf(m.id)[0];return l?(l.ct||Date.parse(l.date)||0):0};
  const L=act.slice().sort((a,b)=>sc(b)-sc(a)).slice(0,D.ui.qrAll?60:12);
  return `<div class="card" style="border:2px solid var(--p,#537)"><div class="nm">✏ 운동 기록 <span class="sub">회원 이름을 누르세요</span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${L.map(m=>{const t=todayS(m.id);return `<button class="btn s ${t?'':'o'}" style="font-size:15px;padding:9px 12px" data-act="rec" data-id="${m.id}">${t?'✏ ':''}${CT[m.id]&&!t?`<span style="font-size:11px;opacity:.75">${hm(CT[m.id].s)}</span> `:''}${h(m.name)}</button>`}).join('')}${act.length>12?`<button class="mini" data-act="qrAll">${D.ui.qrAll?'접기':'전체 '+act.length+'명'}</button>`:''}</div><div class="sub" style="margin-top:6px">진한 버튼 = 오늘 기록 중 · 시간 = 오늘 일정 · 그다음 최근 수업한 회원 순</div></div>`}
PRO_ACT.qrAll=function(){D.ui.qrAll=!D.ui.qrAll;render()};
function recOpen(id){const m=mem(id);if(!m)return;const t=todayS(id);if(t){D.ui.mid=id;D.ui.sid=t.id;D.ui.tab='cls';closeM();render();scrollTo(0,0);return}
  const l=sessOf(id)[0],R3=rtRank(m).slice(0,3);
  openM('✏ '+m.name+' 오늘 운동 기록',()=>`${m.memo?`<div class="bx y">📌 ${h(m.memo)}</div>`:''}${tg(m).c.length?`<div class="note">${tg(m).c.map(x=>`<span class="tag r">🚫 ${h(x)}</span>`).join('')}</div>`:''}
   ${rsTop(m)}${rsHtml(m)}${l?(()=>{const has=rsL(m).length,A=sessOf(id).filter(x=>(x.items||[]).length).slice(has?1:0,3);if(!A.length)return '';const B=A.map((x,i)=>{const it=cpItems(x),mn=uniq(it.filter(q=>q.sec==='본운동'&&q.n).map(q=>q.n)),nm=mn.map(sdNm).join(', ')||uniq(it.filter(q=>q.n).map(q=>q.n)).slice(0,4).join(', ');return `<button class="btn ${i||has?'o ':''}w" style="margin-top:6px;padding:12px;font-size:15px;text-align:left;white-space:normal" data-act="recGo" data-id="${id}" data-k="copy" data-s="${x.id}"><b>${md(x.date)}</b>${x.routine?' · '+h(x.routine):''}${mn.length?` · 본운동 ${mn.length}개`:''}<br><span class="sub" style="color:inherit;opacity:.8">${h(nm||'릴리즈·스트레칭만')}</span></button>`}).join('');return has?`<details class="rsold"><summary>🔁 그 전 수업에서 고르기 <span class="sub">${A.map(x=>md(x.date)).join(' · ')}</span></summary>${B}</details>`:`<div class="sub" style="margin-top:14px">🔁 지난 수업 그대로 시작</div>${B}`})():''}
   ${R3.length?`${rsL(m).length?`<details class="rsold"><summary>📋 루틴으로 시작 <span class="sub">${R3.length}개</span></summary>`:'<div class="sub" style="margin-top:10px">루틴으로 시작</div>'}${R3.map(r=>`<button class="btn o w" style="margin-top:6px" data-act="recGo" data-id="${id}" data-k="rt" data-n="${h(r.name)}">📋 ${h(r.name)}</button>`).join('')}${rsL(m).length?'</details>':''}`:''}
   <button class="btn o w" style="margin-top:10px" data-act="recGo" data-id="${id}" data-k="">＋ 빈 수업으로 시작 (운동 직접 추가)</button>`)}
PRO_ACT.rec=function(b){RSL=null;D.ui.from=D.ui.tab==='mem'&&D.ui.mview?'mem:'+D.ui.mview:'';recOpen(b.dataset.id)};
PRO_ACT.recGo=function(b){const id=b.dataset.id,k=b.dataset.k;D.ui.mid=id;closeM();if(k==='copy'){D.ui.tab='cls';D.ui.sid='';const l=b.dataset.s&&D.sessions.find(y=>y.id===b.dataset.s);if(!l||l===sessOf(id)[0]){A.startCopy();return}if(dupGuard(id,today()))return;
  const s={id:uid(),mid:id,date:today(),ct:Date.now(),routine:l.routine||'',purpose:l.purpose||'',cond:'',rpe:'',pre:'',post:'',note:'',hwf:l.hwf||'',hwd:'',ph:[],
    items:cpItems(l).map(i=>({sec:i.sec,p:i.p,n:i.n,set:i.set,reps:i.reps,rir:'',kg:'',t:i.t||'',int:i.int||'',done:'',memo:''})),hw:(l.hw||[]).map(x=>Object.assign({},x))};
  D.sessions.push(s);D.ui.sid=s.id;dirty();save();render();scrollTo(0,0);toast(`${md(l.date)} 수업 운동 목록을 가져왔어요. 했으면 [✔ 같음]을 눌러 주세요.`);return}startSess(id,k==='rt'?b.dataset.n:'')};

// AB: 같은 날 중복 수업 방지·합치기
const sameDay=(mid,date)=>D.sessions.filter(x=>x.mid===mid&&x.date===date).sort((a,b)=>(a.ct||0)-(b.ct||0));
function dupGuard(mid,date){const L=sameDay(mid,date);if(!L.length)return false;const m=mem(mid);
  if(!confirm(`${m?m.name:''} 회원의 ${md(date)} 기록이 이미 있어요.\n\n[확인] 그 기록 이어서 쓰기 (추천)\n[취소] 새 수업 하나 더 만들기 (하루 2번 수업일 때만)`))return false;
  const t=L[L.length-1];D.ui.mid=mid;D.ui.sid=t.id;D.ui.tab='cls';closeM();render();scrollTo(0,0);toast('기존 기록을 열었어요.');return true}
const itData=i=>['kg','reps','done','memo','rir','t','int','L','R'].some(k=>i[k]!=null&&String(i[k])!=='')||(i.sd&&i.sd.some&&i.sd.some(Boolean));
function mergeSess(mid,date){const L=sameDay(mid,date);if(L.length<2)return null;
  const sc=x=>x.items.filter(itData).length*3+x.items.length+(x.note?2:0);const base=L.slice().sort((a,b)=>sc(b)-sc(a))[0];
  L.forEach(o=>{if(o===base)return;
    o.items.forEach(it=>{const S=base.items.filter(b=>b.sec===it.sec&&b.n===it.n),t=S.find(b=>itSame(b,it));if(t)itFill(t,it);else base.items.push(it)});
    (o.hw||[]).forEach(x=>{base.hw=base.hw||[];if(!base.hw.some(y=>y.n===x.n))base.hw.push(x)});
    base.ph=(base.ph||[]).concat(o.ph||[]);if(o.phn)base.phn=Object.assign({},o.phn,base.phn||{});
    Object.keys(o).forEach(k=>{if(['id','mid','date','ct','items','hw','ph','phn'].includes(k))return;const a=base[k],b=o[k];
      if(a==null||a===''||(Array.isArray(a)&&!a.length))base[k]=b;else if(typeof a==='string'&&typeof b==='string'&&b&&a!==b&&!a.includes(b)&&b.length>3&&/note|pre|post|tnx|good|say|memo|cue/.test(k))base[k]=a+' / '+b});
    GOX.add('s'+o.id);D.sessions=D.sessions.filter(x=>x!==o)});
  const sec={};SECS.forEach((x,i)=>sec[x]=i);base.items.sort((a,b)=>(sec[a.sec]??9)-(sec[b.sec]??9));dirty();save();return base}
function dupAll(days){const c={},lim=days?addDays(today(),-days):'';D.sessions.forEach(s=>{if(lim&&s.date<lim)return;const k=s.mid+'|'+s.date;c[k]=(c[k]||0)+1});
  return Object.keys(c).filter(k=>c[k]>1).map(k=>{const [mid,date]=k.split('|');return {mid,date,n:c[k],m:mem(mid)}}).filter(x=>x.m).sort((a,b)=>a.date<b.date?1:-1)}
PRO_ACT.sMerge=function(b){const mid=b.dataset.m,date=b.dataset.d,L=sameDay(mid,date);if(!confirm(`${md(date)} 기록 ${L.length}개를 하나로 합칠까요?\n운동·메모·사진을 모두 한 기록에 모아요. (회차·남은 횟수도 바로잡혀요)`))return;
  const s=mergeSess(mid,date);if(!s)return;if(D.ui.sid&&!D.sessions.some(x=>x.id===D.ui.sid))D.ui.sid=s.id;if(D.ui.tab==='cls'&&D.ui.sid)D.ui.sid=s.id;
  if(MODAL&&MODAL.t.includes('같은 날')){const L2=dupAll(0);if(L2.length)MODAL.f=dupHtml;else closeM()}render();toast('하나로 합쳤어요.')};
function dupHtml(){const L=dupAll(0);return `<div class="note">한 번의 수업이 여러 기록으로 나뉘면 회차·남은 횟수가 더 빠져요. 하루 2번 수업한 게 아니라면 합쳐 주세요.</div>`+L.map(x=>`<div class="li" style="cursor:default"><div class="grow"><div class="nm" style="font-size:14px">${h(x.m.name)} · ${md(x.date)}</div><div class="sub">기록 ${x.n}개</div></div><button class="btn s" data-act="sMerge" data-m="${x.mid}" data-d="${x.date}">하나로 합치기</button></div>`).join('')}
PRO_ACT.dupO=function(){openM('🧩 같은 날 나뉜 수업 기록',dupHtml)};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const L=sameDay(s.mid,s.date);if(L.length>1)$('#main').insertAdjacentHTML('afterbegin',`<div class="bx y" style="margin-bottom:8px">🧩 ${md(s.date)}에 이 회원 기록이 <b>${L.length}개</b>로 나뉘어 있어요. <button class="btn s" style="margin-top:6px" data-act="sMerge" data-m="${s.mid}" data-d="${s.date}">하나로 합치기</button></div>`)}catch(e){}return r}}
{const _q=quickRec;quickRec=function(){let r=_q.apply(this,arguments);try{const n=dupAll(60).length;if(n&&r)r=r.replace(/<\/div>$/,`<button class="btn s o w" style="margin-top:8px;background:#fff6dd" data-act="dupO">🧩 같은 날 두 번 잡힌 기록 ${n}건 → 확인·합치기</button></div>`)}catch(e){}return r}}

// AC: 수업 화면 바로가기·돌아가기
function leaveSess(){const f=D.ui.from||'',cs=curS();D.ui.sid='';D.ui.from='';if(cs&&f==='mem:'+cs.mid&&mem(cs.mid)){D.ui.tab='mem';D.ui.mview=cs.mid}render();scrollTo(0,0)}
const JMP=[['es_pain','통증'],['es_0','웜업'],['es_1','본운동'],['es_2','쿨다운'],['es_memo','메모'],['es_hw','과제'],['es_ph','사진']];
function jmpTo(id){const el=document.getElementById(id);if(!el)return;const hd=document.querySelector('header'),jb=$('#jmpb'),off=(hd?hd.offsetHeight:0)+(jb?jb.offsetHeight:0)+6;scrollTo({top:el.getBoundingClientRect().top+scrollY-off,behavior:'smooth'})}
PRO_ACT.jmp=function(b){jmpTo(b.dataset.k)};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const mn=$('#main');
  const pc=[...mn.querySelectorAll('.card')].find(c=>c.querySelector('.pstd'));if(pc)pc.id='es_pain';
  const hd=document.querySelector('header'),top=hd?hd.offsetHeight:0,f=D.ui.from||'';
  const bar=`<div id="jmpb" style="position:sticky;top:${top}px;z-index:4;background:var(--bg,#f4f3f1);margin:0 -12px 8px;padding:6px 12px;display:flex;gap:3px;overflow-x:auto;white-space:nowrap;box-shadow:0 2px 6px #0001">${JMP.filter(x=>document.getElementById(x[0])).map(x=>`<button class="mini" style="flex:none;padding:6px 6px;font-size:13px" data-act="jmp" data-k="${x[0]}">${x[1]}</button>`).join('')}<button class="mini" style="flex:none;padding:6px 7px;font-size:13px;margin-left:auto;background:var(--b);color:#fff" data-act="back">닫기</button></div>`;
  const row=mn.querySelector('.row');if(row){row.insertAdjacentHTML('afterend',bar);const bk=row.querySelector('[data-act="back"]');if(bk&&f==='mem:'+s.mid)bk.textContent='‹ 회원 화면'}}catch(e){}return r}}

// AD: 웜업·쿨다운 한 줄 접기
const WXO=new WeakSet(),WXC=new WeakSet();
const wxSum=it=>[it.set?it.set+'세트':'',it.t?String(it.t).replace('s','초'):'',it.reps?it.reps+'회':'',it.int||''].filter(Boolean).join(' · ');
const wxFold=it=>it.sec==='본운동'?WXC.has(it):(!WXO.has(it)&&(WXC.has(it)||!!(it.set||it.t||it.reps||it.done)));
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{r=r.replace('<div class="grow"><span class="nm">',`<div class="grow" data-act="wxT" data-i="${ix}" style="cursor:pointer"><span class="nm">`);
  if(it.sec==='본운동'){if(!wxFold(it))return r;const ab=r.lastIndexOf('<button class="btn s o w" data-act="add"'),tail=ab>0?r.slice(ab):'',e=exOf(it.p,it.n),hit=hits(e,m),sm=[it.set?it.set+'세트':'',kgW(it.kg,it.n)+(it.reps?' × '+it.reps+'회':''),it.rir!==''&&it.rir!=null?'RIR '+it.rir:''].filter(x=>String(x).trim()).join(' · ');
    return `<div class="card it ${hit.length?'hit':''}" style="padding:8px 12px"><div data-act="wxT" data-i="${ix}" style="cursor:pointer"><div style="font-weight:700;font-size:15px">${hit.length?'🚫 ':''}${h(it.n.replace(/\+/g,' + '))} <span class="sub">${h(it.p)}</span></div><div class="sub">${h(sm||'입력 없음')} · ▾ 펼치기</div></div>${it.memo?`<div class="sub" style="margin-top:4px">📝 ${h(it.memo)}</div>`:''}</div>`+tail}
  if(!wxFold(it)){const k=r.indexOf('<button class="mini" data-act="addAt"');return k>0?r.slice(0,k)+`<button class="mini" data-act="wxT" data-i="${ix}">▴ 접기</button>`+r.slice(k):r}
  const ab=r.lastIndexOf('<button class="btn s o w" data-act="add"'),tail=ab>0?r.slice(ab):'',e=exOf(it.p,it.n),hit=hits(e,m);
  return `<div class="card it ${hit.length?'hit':''}" style="padding:8px 12px"><div class="row" style="flex-wrap:nowrap;gap:6px"><div class="grow" data-act="wxT" data-i="${ix}" style="cursor:pointer;min-width:0"><div style="font-weight:700;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${hit.length?'🚫 ':''}${h(it.n.replace(/\+/g,' + '))}</div><div class="sub">${h(wxSum(it)||'설정 없음')} · ▾ 펼치기</div></div><div style="flex:none">${pick(it,'done',['✔','△','✕'])}</div></div>${it.memo?`<div class="sub" style="margin-top:4px">📝 ${h(it.memo)}</div>`:''}</div>`+tail}catch(e){return r}}}
PRO_ACT.wxT=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(!it)return;if(wxFold(it)){WXO.add(it);WXC.delete(it)}else{WXO.delete(it);WXC.add(it)}render()};
// AE: 주의 운동 “이 회원은 괜찮아요”
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{const e=exOf(it.p,it.n);if(!e||!m)return r;
  const q='회원 주의 운동 · ',k=r.indexOf(q);if(k>0){const j=r.indexOf('</span>',k)+7;r=r.slice(0,j)+`<button class="mini" style="margin-left:4px" data-act="okEx" data-m="${m.id}" data-n="${h(e.n)}">✓ 이 회원은 괜찮아요</button>`+r.slice(j)}}catch(x){}return r}}
PRO_ACT.okEx=function(b){const m=mem(b.dataset.m);if(!m)return;m.okEx=m.okEx||[];if(!m.okEx.includes(b.dataset.n))m.okEx.push(b.dataset.n);dirty();save();render();toast(`${m.name} 회원은 ‘${b.dataset.n}’ 주의 표시를 안 띄워요.`)};
PRO_ACT.okExDel=function(b){const m=mem(b.dataset.m);if(!m)return;m.okEx=(m.okEx||[]).filter(x=>x!==b.dataset.n);dirty();save();render();toast('주의 표시를 다시 띄워요.')};
function okExBox(m){const L=m.okEx||[];if(!L.length)return '';return `<details style="margin:-2px 0 8px"><summary class="sub">✓ 괜찮다고 한 주의 운동 ${L.length}개</summary><div class="note">주의 부위(${h(tg(m).c.join('·')||'-')})에 걸리지만 이 회원은 해도 된다고 확인한 운동이에요. ✕를 누르면 다시 주의 표시가 떠요.</div>${L.map(n=>`<span class="tag">${h(n)} <a data-act="okExDel" data-m="${m.id}" data-n="${h(n)}" style="cursor:pointer;color:var(--r)">✕</a></span>`).join(' ')}</details>`}
{const _kb=keyBar;keyBar=function(m){return _kb.apply(this,arguments)+okExBox(m)}}

// AF: 체형(전후) 사진과 운동 사진 나누기
const isBody=p=>/상담카드|재평가/.test(p.lab||'');
const baPhotos=m=>mPhotos(m).filter(isBody);
function phCap(id){for(const s of D.sessions){if((s.ph||[]).includes(id)){const n=(s.phn||{})[id];return n?n.replace(/\+/g,' + '):''}}return ''}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const sec=$('#es_ph'),m=mem(s.mid);if(sec&&m&&!consentNo(m)){const box=sec.nextElementSibling;const n=baPhotos(m).length;
  if(box)box.insertAdjacentHTML('beforeend',`<div class="row" style="margin-top:10px;align-items:center"><div class="grow sub">🧍 체형 사진 (전후 비교용 · 정면·측면) ${n}장</div><button class="btn s o" data-act="phAdd" data-t="r:${m.id}" data-cam="1">🧍 체형 사진</button></div><div class="sub">위 사진은 ‘운동 사진’, 🧍 체형 사진은 BEFORE·AFTER 비교에만 써요.</div>`)}}catch(e){}return r}}

// AG: 📅 일정 탭 — 구글 캘린더 연동 주간 시간표
const calOn=()=>syncOn()&&SY.v>=3;
let CALERR='';const CALK='nbfc_cal';let CEV0=null,calBusy=false;const cevG=()=>CEV0||(CEV0=(()=>{try{return JSON.parse(localStorage.getItem(CALK))||{}}catch(e){return{}}})());
const wkMon=d=>{const x=new Date(d+'T12:00:00'),w=(x.getDay()+6)%7;x.setDate(x.getDate()-w);return iso(x)};
const dAdd=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return iso(x)};
const hm=t=>{const x=new Date(t);return String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0')};
const lessonLen=()=>+(D.cfg.lessonMin||50);
function calMatch(t){const T=String(t||'').replace(/\s+/g,'');let best=null;D.members.forEach(m=>{const n=String(m.name||'').replace(/\s+/g,'');if(n.length>=2&&T.includes(n)&&(!best||n.length>best.name.replace(/\s+/g,'').length))best=m});if(best)return best;
  // 성을 빼고 적은 제목도 인식: 2인 수업 '길동,영희' = 회원 '홍길동,김영희' (모든 사람이 다 들어 있을 때만) · 1인은 제목이 이름(성 뺀 것)과 똑같고 겹치는 회원이 없을 때만
  const SEP=/[,·&\/+]/,part=x=>T.includes(x)||(x.length>=3&&T.includes(x.slice(1)));let sc=0;D.members.forEach(m=>{if(isLost(m))return;const ps=String(m.name||'').replace(/\s+/g,'').split(SEP).filter(x=>x.length>=2);if(ps.length<2||!ps.every(part))return;const v=ps.join('').length;if(v>sc){sc=v;best=m}});if(best)return best;
  const K=T.replace(/[^가-힣]/g,'');if(K.length>=2){const c=D.members.filter(m=>{if(isLost(m))return false;const n=String(m.name||'').replace(/\s+/g,'');return !SEP.test(n)&&n.length>=3&&n.slice(1)===K});if(c.length===1)return c[0]}
  return null}
let calQ=null,CALT=0;
async function calFetch(wk,force){if(!calOn())return;if(calBusy&&Date.now()-CALT<45000){calQ=[wk,force||(calQ&&calQ[1])];return}const c=cevG()[wk];if(!force&&c&&Date.now()-c.at<120000)return;calBusy=true;const my=CALT=Date.now(),re=()=>{if(D.ui.tab==='cal'&&!MODAL)render()};
  try{const a=new Date(wk+'T00:00:00').getTime(),b=a+7*864e5;const r=await Promise.race([api({action:'calget',from:a,to:b}),new Promise((_,no)=>setTimeout(()=>no(new Error('slow')),40000))]);if(r.ok){CALERR='';const old=JSON.stringify((cevG()[wk]||{}).ev||null);cevG()[wk]={at:Date.now(),ev:r.ev||[]};const ks=Object.keys(cevG()).sort();while(ks.length>8)delete cevG()[ks.shift()];lsSet(CALK,cevG());if(D.ui.tab==='cls'&&!D.ui.sid&&!MODAL&&old!==JSON.stringify(r.ev||[]))render();else re()}else if(r.error==='unknown action'){SY.v=2;syncSave();re()}else{CALERR='srv';re()}}
  catch(e){CALERR=navigator.onLine===false?'off':e&&e.message==='slow'?'slow':e instanceof TypeError&&cevG()[wk]?'net':'perm';re()}if(CALT===my){calBusy=false;const q=calQ;calQ=null;if(q&&(q[0]!==wk))await calFetch(q[0],q[1])}}
// 하루 블록: 구글 일정 + 앱 예약(캘린더에 없는 것) + 기록 여부
function calDay(d,wk){const ev=calEvs(cevG()[wk]),t0=new Date(d+'T00:00:00').getTime(),t1=t0+864e5,out=[],allday=[];
  ev.forEach(e=>{if(e.s>=t1||e.e<=t0)return;if(e.ad){allday.push(e.t);return}const m=calMatch(e.t);out.push({k:'g',id:e.id,app:e.app,t:e.t,s0:e.s,s:Math.max(e.s,t0),e:Math.min(e.e,t1),m})});
  bookOn(d).forEach(x=>{if(out.some(o=>o.m&&o.m.id===x.m.id))return;const tm=x.time||'';if(!tm)return;const s=new Date(d+'T'+tm+':00').getTime();out.push({k:'a',t:x.m.name+(x.fx?' (고정)':''),s,e:s+lessonLen()*6e4,m:x.m,fx:x.fx})});
  out.forEach(o=>{o.done=!!(o.m&&D.sessions.some(s=>s.mid===o.m.id&&s.date===d))});return {out:out.sort((a,b)=>a.s-b.s),allday}}
// 날이 바뀌면 지난주에 멈춰 있지 않고 이번 주로 (오늘 직접 넘겨 본 주는 그대로)
function calNow(){const w=wkMon(today());if(D.ui.calW&&D.ui.calW<w&&D.ui.calWt!==today()){D.ui.calW=w;if(!D.ui.calD||D.ui.calD<today())D.ui.calD=today()}}
function vCal(){calNow();const wk=D.ui.calW||wkMon(today());D.ui.calW=wk;calFetch(wk);$('#hsub').textContent='';
  const days=[...Array(7)].map((_,i)=>dAdd(wk,i)),DD=days.map(d=>calGrid(d,wk,1)),RH=52,td=today();
  let oh=+(D.cfg.oh||9),ch=+(D.cfg.ch||22);DD.forEach(x=>x.out.forEach(o=>{const a=new Date(o.s).getHours(),b=Math.ceil((new Date(o.e).getHours()*60+new Date(o.e).getMinutes())/60);if(a<oh)oh=a;if(b>ch)ch=Math.min(24,b)}));
  const H=(ch-oh)*RH,y=t=>{const x=new Date(t);return ((x.getHours()-oh)*60+x.getMinutes())/60*RH};
  const c=cevG()[wk],st=calOn()&&CALERR==='perm'?`<div class="bx r"><b>구글 캘린더 권한이 아직 없어요 (PC 1분)</b><ol style="padding-left:18px;margin:6px 0;line-height:1.7"><li>script.google.com → <b>뉴바핏 수업노트 연동</b> 열기</li><li>위쪽 함수 선택 칸에서 <b>setup</b> 고르기 → <b>▶ 실행</b></li><li>권한 검토 → 내 계정 → (고급 → 이동) → <b>허용</b></li><li>여기서 [🔄] 누르기</li></ol><span class="sub">배포는 다시 안 해도 돼요. 그래도 안 되면 배포 관리에서 ‘새 버전’으로 배포했는지 확인해 주세요.</span></div>`:calOn()&&CALERR&&CALEW[CALERR]?`<div class="bx y">캘린더를 새로 못 불러왔어요. ${CALEW[CALERR]}. 아래는 전에 받아 둔 일정이에요.</div>`:!syncOn()?'<div class="bx y">☁ 연동(설정 탭)을 먼저 켜면 구글 캘린더와 이어져요. 지금은 앱 예약(다음 수업·고정 요일)만 보여요.</div>':!calOn()?`<div class="bx y"><b>구글 캘린더 연결이 한 번 필요해요 (PC 5분)</b><ol style="padding-left:18px;margin:6px 0;line-height:1.7"><li>PC 수업노트 → 설정 → [스크립트 복사]</li><li>script.google.com → 기존 수업노트 프로젝트 → 코드 전체 지우고 붙여넣기 → 저장</li><li>배포 → <b>배포 관리</b> → ✏ 수정 → 버전: <b>새 버전</b> → 배포</li><li>‘권한 검토’가 뜨면 내 계정 → 허용 (캘린더 권한)</li><li>앱으로 돌아와 [🔄] 누르기</li></ol><span class="sub">주소(URL)는 그대로라 핸드폰은 다시 연결할 필요 없어요.</span></div>`:'';
  const now=Date.now(),nowY=days.includes(td)&&new Date().getHours()>=oh&&new Date().getHours()<ch?y(now):-1;
  let o=`<div class="row" style="margin-bottom:8px;align-items:center"><button class="btn s o" data-act="calW" data-d="-7">‹</button><div class="grow" style="text-align:center;font-weight:800">${md(days[0])} ~ ${md(days[6])}</div><button class="btn s o" data-act="calW" data-d="7">›</button><button class="btn s o" data-act="calW" data-d="0">이번 주</button>${calOn()?`<button class="btn s o" data-act="calRf">🔄</button>`:''}</div>${st}${calHidBar(wk)}
  ${calOn()?`<div class="sub" style="margin-bottom:6px">📅 구글 캘린더 ${c?'· '+hm(c.at)+' 불러옴':'불러오는 중…'} · 빈 칸을 누르면 예약 추가</div>`:'<div class="sub" style="margin-bottom:6px">빈 칸을 누르면 예약 추가</div>'}
  <div style="display:grid;grid-template-columns:30px repeat(7,1fr);background:#fff;border-radius:12px;overflow:hidden;font-size:11px;position:relative">
  <div></div>${days.map((d,i)=>`<div style="text-align:center;padding:4px 0;border-left:1px solid var(--ln);${d===td?'background:var(--b);color:#fff;font-weight:800':''}">${'월화수목금토일'[i]}<br>${+d.slice(8)}${(n=>n?`<div style="font-size:10px;opacity:.8">${n}건</div>`:'')(DD[i].out.filter(o=>o.m&&o.st!=='cancel').length)}</div>`).join('')}
  <div></div>${days.map((d,i)=>`<div style="border-left:1px solid var(--ln);min-height:2px">${DD[i].allday.map(t=>`<div style="background:#eef3dd;font-size:10px;padding:1px 2px;overflow:hidden;white-space:nowrap">${h(t)}</div>`).join('')}</div>`).join('')}
  <div style="position:relative;height:${H}px">${[...Array(ch-oh)].map((_,k)=>`<div style="position:absolute;top:${k*RH}px;right:3px;font-size:10px;color:var(--m)">${oh+k}</div>`).join('')}</div>
  ${days.map((d,i)=>`<div style="position:relative;height:${H}px;border-left:1px solid var(--ln);background:${d===td?'#f3f7f9':'#fff'}" data-act="calNew" data-d="${d}" data-oh="${oh}">${[...Array(ch-oh)].map((_,k)=>`<div style="position:absolute;left:0;right:0;top:${k*RH}px;border-top:1px solid #eef0ee"></div>`).join('')}
    ${DD[i].out.map((b,j)=>{const top=y(b.vs),hh=Math.max(b.nt?17:20,y(b.ve)-top-(b.nt?1:2)),dsh=b.k==='a'||b.k==='c',col=b.st==='noshow'?'#e24840':b.st==='cancel'?'#c9cfd2':(b.done||b.st==='done')?'#2f8f5b':dsh?'#fff':b.m?'#53707f':'#9aa5aa';return `<div data-act="calEv" data-d="${d}" data-j="${j}" style="position:absolute;left:1px;right:1px;top:${top}px;height:${hh}px;background:${col};color:${dsh&&col==='#fff'?'#53707f':'#fff'};border:${dsh?'1.5px dashed #53707f':'0'};border-radius:5px;padding:${b.nt?'1px 3px;white-space:nowrap;box-sizing:border-box':'2px 3px'};overflow:hidden;line-height:1.2;font-weight:700;z-index:2">${b.nt?'':`<div style="font-size:9px;opacity:.85">${hm(b.s)}</div>`}${b.st==='noshow'?'노쇼 ':b.st==='cancel'?'<s>':''}${b.done?'✓':''}${h(b.m?b.m.name:b.t)}${b.st==='cancel'?'</s>':''}</div>`}).join('')}
    ${d===td&&nowY>=0?`<div style="position:absolute;left:0;right:0;top:${nowY}px;border-top:2px solid var(--r);z-index:3"></div>`:''}</div>`).join('')}
  </div><div class="sub" style="margin-top:6px">■ 진한색 = 회원 수업(캘린더) · ■ 초록 = 출석·기록 · ■ 빨강 = 노쇼 · ▢ 점선 = 앱 예약·매출 쪽 일정(캘린더에 없음) · ■ 회색 = 회원이 아닌 일정</div>`;
  $('#main').innerHTML=o}
PRO_ACT.calW=function(b){const n=+b.dataset.d;D.ui.calWt=today();D.ui.calW=n?dAdd(D.ui.calW||wkMon(today()),n):wkMon(today());render()};
const CALEW={off:'인터넷이 끊겨 있어요',slow:'구글이 늦게 답하고 있어요. 1분 뒤 다시 눌러 주세요',net:'구글에 연결하지 못했어요. 인터넷이나 광고 차단 프로그램을 확인해 주세요',perm:'구글 캘린더 권한을 확인해 주세요',srv:'연결 코드가 맞지 않아요. 설정 → 기기 연동을 확인해 주세요'};
PRO_ACT.calRf=async function(){toast('캘린더 새로 불러오는 중…');const w=D.ui.calW||wkMon(today()),t=Date.now();await calFetch(w,true);let n=0;while(calBusy&&n++<150)await new Promise(z=>setTimeout(z,300));const c=cevG()[w];if(c&&c.at>=t)toast(`✔ ${md(w)} 주 일정 ${c.ev.length}개를 불러왔어요`);else toast('못 불러왔어요. '+(CALEW[CALERR]||'잠시 뒤 다시 눌러 주세요'))};
let CALSEL=null;
PRO_ACT.calEv=function(b){const d=b.dataset.d,wk=D.ui.calW,x=calGrid(d,wk,b.dataset.all?0:1).out[+b.dataset.j];if(!x)return;CALSEL={d,x};const m=x.m,canEd=calOn()&&x.k==='g'&&x.app;
  openM(`${md(d)} ${hm(x.s)} · ${x.m?x.m.name:x.t}`,()=>`${x.k==='g'?`<div class="sub">📅 구글 캘린더: ${h(x.t)} (${hm(x.s)}~${hm(x.e)})${x.app?' · 수업노트에서 잡은 예약':''}</div>`:x.k==='c'?'<div class="sub">💰 매출 쪽 일정에만 있는 수업이에요 · 구글 캘린더엔 없어요</div>':`<div class="sub">앱 예약 (${x.fx?'고정 요일':'다음 수업'}) · 구글 캘린더엔 없어요</div>`}
   ${m?`<button class="btn w" style="margin-top:10px;padding:14px;font-size:16px" data-act="calRec">${x.done?'✏ 기록 열기':'✏ 운동 기록 시작'}</button><button class="btn o w" style="margin-top:8px" data-act="memOpen" data-id="${m.id}">👤 회원 화면</button>`:'<div class="note">일정 제목에 회원 이름이 들어가면 회원과 연결돼요. (예: PT 홍길동)</div>'}
   ${x.k==='a'&&calOn()?`<button class="btn o w" style="margin-top:8px" data-act="calPush">📅 구글 캘린더에 넣기</button>`:''}
   ${canEd?`<div class="row" style="margin-top:8px"><button class="btn o grow" data-act="calMove">🕐 시간 바꾸기</button><button class="btn d grow" data-act="calDel">🗑 예약 지우기</button></div>`:''}
   ${x.k==='g'&&!x.app?'<div class="note">구글 캘린더에서 직접 만든 일정은 보기만 해요. 바꾸거나 지우는 건 캘린더 앱에서 해 주세요.</div>':''}`)};
PRO_ACT.calRec=function(){const c=CALSEL;if(!c||!c.x.m)return;const m=c.x.m,L=sameDay(m.id,c.d);closeM();if(L.length){D.ui.mid=m.id;D.ui.sid=L[L.length-1].id;D.ui.tab='cls';render();scrollTo(0,0);return}if(c.d===today()){recOpen(m.id);return}
  if(confirm(`${m.name} 회원의 ${md(c.d)} 수업 기록을 새로 만들까요?`)){const l=sessOf(m.id)[0];startSess(m.id,'',c.d)}};
async function calPut(o){try{const r=await api(Object.assign({action:'calput'},o));if(!r.ok)throw new Error(r.error||'x');await calFetch(D.ui.calW,true);return r.id}catch(e){toast('캘린더에 못 넣었어요. 인터넷이나 스크립트 연결을 확인해 주세요.');return null}}
PRO_ACT.calPush=async function(){const c=CALSEL;if(!c)return;closeM();const id=await calPut({t:'PT '+c.x.m.name,s:c.x.s,e:c.x.e,d:c.x.m.id});if(id)toast('구글 캘린더에 넣었어요.')};
PRO_ACT.calDel=async function(){const c=CALSEL;if(!c||!confirm('이 예약을 구글 캘린더에서 지울까요?'))return;closeM();try{const r=await api({action:'caldel',id:c.x.id});if(!r.ok)throw 0;if(c.x.m&&c.x.m.nx&&c.x.m.nx.date===c.d){c.x.m.nx=null;save()}await calFetch(D.ui.calW,true);toast('지웠어요.')}catch(e){toast('지우지 못했어요.')}};
PRO_ACT.calMove=async function(){const c=CALSEL;if(!c)return;const v=prompt('새 날짜·시간 (예: 12/23 19:00 또는 19:30)',`${md(c.d)} ${hm(c.x.s)}`);if(!v)return;const r=v.match(/(?:(\d{1,2})[\/.\-](\d{1,2})\s+)?(\d{1,2}):?(\d{2})?/);if(!r){toast('‘12/23 19:00’처럼 적어 주세요');return}
  const y0=c.d.slice(0,4),d=r[1]?`${y0}-${String(r[1]).padStart(2,'0')}-${String(r[2]).padStart(2,'0')}`:c.d,tm=`${String(r[3]).padStart(2,'0')}:${r[4]||'00'}`,s=new Date(d+'T'+tm+':00').getTime();if(!isFinite(s)){toast('날짜를 못 읽었어요');return}closeM();
  const id=await calPut({id:c.x.id,t:c.x.t,s,e:s+(c.x.e-c.x.s)});if(id){if(c.x.m&&d>=today()){c.x.m.nx={date:d,time:tm};save()}toast(`${md(d)} ${tm}로 옮겼어요.`)}};
let LASTY=0;document.addEventListener('click',e=>{LASTY=e.clientY},true);
PRO_ACT.calNew=function(b){const d=b.dataset.d,r=b.getBoundingClientRect(),oh=+b.dataset.oh||9,fr=(LASTY-r.top)/52;const mins=Math.max(0,Math.floor(fr*2))*30+oh*60;
  const tm=`${String(Math.min(23,Math.floor(mins/60))).padStart(2,'0')}:${String(mins%60).padStart(2,'0')}`;CALSEL={d,tm,len:lessonLen()};calNewOpen()};
function calNewOpen(){const c=CALSEL,act=D.members.filter(m=>!isLost(m)),sc=m=>{const l=sessOf(m.id)[0];return l?(l.ct||Date.parse(l.date)||0):0};const L=act.slice().sort((a,b)=>sc(b)-sc(a)),U=calUsual(c.d,c.tm).filter(m=>L.includes(m)),bt=m=>`<button class="btn s o" style="font-size:15px;padding:9px 12px" data-act="calBook" data-id="${m.id}">${h(m.name)}</button>`,wr=x=>`<div style="display:flex;flex-wrap:wrap;gap:6px">${x}</div>`;
  openM(`📅 예약 추가 · ${md(c.d)}(${dow(c.d).slice(0,1)}) ${c.tm}`,()=>{const s=new Date(c.d+'T'+c.tm+':00').getTime(),K=calClash(c.d,s,s+c.len*6e4);return `<div class="row" style="gap:6px;align-items:center"><span class="sub">시간</span><input id="cnT" type="time" value="${c.tm}" style="width:120px"><span class="sub">길이</span>${[30,50,60].map(n=>`<button class="chip ${c.len===n?'on':''}" data-act="calLen" data-v="${n}">${n}분</button>`).join('')}</div>${K.length?`<div class="bx y" style="margin-top:8px">⚠ ${K.map(o=>`${hm(o.s)} ${h(o.m?o.m.name:o.t)}`).join(' · ')} 일정과 겹쳐요. 그래도 예약할 수 있어요.</div>`:''}
   <div class="sub" style="margin:10px 0 4px">회원을 누르면 바로 예약돼요${calOn()?' (구글 캘린더에도 들어가요)':' (앱 예약 · 구글 캘린더 연결 전)'}</div>${U.length?`<div class="sub" style="margin:6px 0 4px"><b>🔁 평소 이 요일·시간에 오던 분</b></div>${wr(U.map(bt).join(''))}<div class="sub" style="margin:12px 0 4px">다른 회원</div>`:''}${wr(L.filter(m=>!U.includes(m)).map(bt).join(''))}`})}
PRO_ACT.calLen=function(b){const t=$('#cnT');if(t)CALSEL.tm=t.value||CALSEL.tm;CALSEL.len=+b.dataset.v;calNewOpen()};
PRO_ACT.calBook=async function(b){const c=CALSEL,m=mem(b.dataset.id);if(!c||!m)return;const tm=(($('#cnT')||{}).value||c.tm),s=new Date(c.d+'T'+tm+':00').getTime();closeM();
  if(c.d>=today()&&(!m.nx||daysSince(m.nx.date)>0||m.nx.date>=c.d)){m.nx={date:c.d,time:tm};save()}
  if(calOn()){const id=await calPut({t:'PT '+m.name,s,e:s+c.len*6e4,d:m.id});if(id)toast(`${m.name} ${md(c.d)} ${tm} 예약 · 구글 캘린더에 넣었어요.`)}else{render();toast(`${m.name} ${md(c.d)} ${tm} 예약했어요.`)}};
const calWake=()=>{try{if(document.visibilityState==='hidden'||!D.ui||D.ui.tab!=='cal')return;const w=D.ui.calW;calNow();if(D.ui.calW!==w&&!MODAL)render();calFetch(D.ui.calW||wkMon(today()))}catch(e){}};
document.addEventListener('visibilitychange',calWake);addEventListener('focus',calWake);
// 맥처럼 창을 계속 켜 두는 기기: 3분마다 새로 읽기 (입력 중이거나 창이 떠 있으면 쉼)
setInterval(()=>{if(MODAL||/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))return;if(D.ui&&D.ui.tab==='cls'&&!D.ui.sid&&document.visibilityState==='visible')calFetch(wkMon(today()));else calWake()},180000);

function calTodayMap(){const d=today(),M={};try{calDay(d,wkMon(d)).out.forEach(o=>{if(o.m&&(!M[o.m.id]||o.s<M[o.m.id].s))M[o.m.id]={s:o.s}})}catch(e){}return M}
{const _vc=vCls;vCls=function(){const r=_vc.apply(this,arguments);try{if(calOn()&&!D.ui.sid)calFetch(wkMon(today()))}catch(e){}return r}}


// AH: ✔ 출석·노쇼·취소 (수업노트에서 처리 → 센터 앱 횟수에 자동 반영)
const ATT_ST={booked:['예정',''],done:['✔ 출석','g'],noshow:['노쇼','r'],cancel:['취소','']};
const attL=()=>{D.fav=D.fav||{};return D.fav.__att=(D.fav.__att&&typeof D.fav.__att==='object'&&!Array.isArray(D.fav.__att))?D.fav.__att:{}};
const attKey=(d,st,mid)=>d+'|'+st+'|'+mid;
const attX=()=>{D.fav=D.fav||{};return D.fav.__attX=(D.fav.__attX&&typeof D.fav.__attX==='object'&&!Array.isArray(D.fav.__attX))?D.fav.__attX:{}};
const cMem=cid=>D.members.find(m=>m.cid===cid)||null;
function attFind(d,start,m){if(!m||!m.cid||!CC.ls)return null;const L=csLs().filter(l=>l.date===d&&l.cids.includes(m.cid));return L.find(l=>l.start===start)||(L.length===1?L[0]:null)}
// 그날 수업 목록: 구글 캘린더(회원) + 앱 예약 + 센터 앱 수업
function dayLessons(d){const rows=[];try{calDay(d,wkMon(d)).out.forEach(o=>{if(o.m)rows.push({d,start:hm(o.s),len:Math.round((o.e-o.s)/6e4)||lessonLen(),m:o.m,src:o.k})})}catch(e){}
  csLs().filter(l=>l.date===d).forEach(l=>{const m=l.cids.map(cMem).find(Boolean);if(!m||rows.some(r=>r.m.id===m.id&&(r.start===l.start||!attFind(d,r.start,m)||attFind(d,r.start,m)===l)))return;rows.push({d,start:l.start,len:l.len,m,src:'c'})});
  rows.forEach(r=>{r.cl=attFind(d,r.start,r.m);const k=attKey(d,r.start,r.m.id);r.rec=sameDay(r.m.id,d).length>0;r.st=attL()[k]||(attX()[k]?'booked':(r.cl&&r.cl.state==='done'?'done':ctrOff(r.cl,r.start,r.rec)||'booked'))});
  return rows.sort((a,b)=>a.start.localeCompare(b.start))}
let attBusy=false;
function attBtns(r,i,sc){const a=`data-sc="${sc}" data-i="${i}"`;return r.st==='booked'?`<button class="btn s" data-act="attSet" ${a} data-s="done">✔ 출석</button><button class="btn s o" data-act="attSet" ${a} data-s="noshow">노쇼</button><button class="btn s o" data-act="attSet" ${a} data-s="cancel">취소</button>`:`<button class="mini" data-act="attSet" ${a} data-s="booked">↩ 되돌리기</button>`}
let ATTR=[];
function attCard(){const t=today(),L=dayLessons(t);if(!L.length&&!calOn())return '';ATTR=L;const tm=dayLessons(dAdd(t,1)).filter(r=>r.st==='booked'),dn=L.filter(r=>r.st==='done').length,ns=L.filter(r=>r.st==='noshow').length,miss=L.filter(r=>r.st==='done'&&!r.rec).length;
  const warn='';
  return `<div class="card" style="border:2px solid var(--b)"><div class="row" style="align-items:center"><div class="nm grow">📋 오늘 수업 <span class="sub">${L.filter(r=>r.st!=='cancel').length}건${dn?' · 출석 '+dn:''}${ns?' · 노쇼 '+ns:''}${miss?` · <b style="color:var(--r)">기록 안 함 ${miss}</b>`:''}</span></div><button class="mini" data-act="attRf">🔄</button></div>${warn}
   ${L.length?L.map((r,i)=>{const st=ATT_ST[r.st]||ATT_ST.booked;return `<div style="border-top:1px solid var(--ln);padding:10px 0;${r.st==='cancel'?'opacity:.5':''}"><div class="row" style="align-items:center"><span class="tag" style="background:#53707f;color:#fff">${h(r.start)}</span><b style="font-size:16px">${h(r.m.name)}</b><span class="grow"></span>${r.st!=='booked'?`<span class="tag ${st[1]}">${st[0]}</span>`:''}${r.rec?'<span class="tag g">✏ 기록함</span>':''}</div>
     <div class="row" style="margin-top:6px;gap:5px;flex-wrap:wrap">${attBtns(r,i,'t')}${r.st==='cancel'?'':`${r.st==='noshow'?'':`<button class="btn s ${r.rec?'o':''}" style="${r.rec?'':'background:#2f8f5b;color:#fff'}" data-act="rec" data-id="${r.m.id}">✏ 수업하기</button>`}<button class="btn s o" data-act="attNx" data-id="${r.m.id}" data-sc="t" data-i="${i}">📅 다음 수업</button>`}</div></div>`}).join(''):'<div class="note">오늘 잡힌 수업이 없어요. 📅 일정 탭에서 빈 칸을 눌러 예약할 수 있어요.</div>'}
   </div>`+rmdCard()}
PRO_ACT.attRf=async function(){toast('새로 불러오는 중…');const w=[];if(cOn())w.push(cPull(true));if(calOn())w.push(calFetch(wkMon(today()),true));await Promise.all(w);render()};
const attRow=b=>b.dataset.sc==='c'?(CALSEL&&CALSEL.r):ATTR[+b.dataset.i];
PRO_ACT.attSet=async function(b){const r=attRow(b),st=b.dataset.s;if(!r||attBusy)return;const nm=r.m.name;
  const msg={done:`${nm} ${r.start} 출석 처리할까요?${r.m.cid?'\n(센터 앱이 가져가서 횟수 1회 차감해요)':''}`,noshow:`${nm} 노쇼로 기록할까요? (횟수는 차감 안 해요)`,cancel:`${nm} ${r.start} 수업을 취소로 기록할까요?${r.src==='g'?'\n(구글 캘린더 일정은 그대로예요)':''}`,booked:`${nm} 기록을 ‘예정’으로 되돌릴까요?`}[st];if(!confirm(msg))return;
  const k=attKey(r.d,r.start,r.m.id);if(st==='booked'){delete attL()[k];attX()[k]=1}else{attL()[k]=st;delete attX()[k]}dirty();save();if(MODAL&&b.dataset.sc==='c')closeM();render();
  if(st==='done'){toast(`✔ ${nm} 출석${r.rec?'':' · ✏ 수업하기로 기록하세요'}`)}else toast(st==='cancel'?'취소로 기록했어요.':st==='noshow'?'노쇼로 기록했어요.':'되돌렸어요.')};
function nextOf(m,after){const c=[];Object.values(cevG()).forEach(w=>calEvs(w).forEach(e=>{if(!e.ad&&calMatch(e.t)===m&&e.s>after)c.push({d:iso(new Date(e.s)),t:hm(e.s),s:e.s})}));
  csLs().forEach(l=>{if(l.state==='booked'&&m.cid&&l.cids.includes(m.cid)){const s=new Date(l.date+'T'+(l.start||'00:00')+':00').getTime();if(s>after)c.push({d:l.date,t:l.start,s})}});
  if(m.nx&&m.nx.time){const s=new Date(m.nx.date+'T'+m.nx.time+':00').getTime();if(s>after)c.push({d:m.nx.date,t:m.nx.time,s})}return c.sort((a,b)=>a.s-b.s)[0]||null}
PRO_ACT.attNx=function(b){const m=mem(b.dataset.id);if(!m)return;const r=attRow(b),after=r?new Date(r.d+'T'+r.start+':00').getTime()+60000:Date.now(),nx=nextOf(m,after),c=cm(m),rem=c?c.rem:remain(m);
  const W='일월화수목금토',dd=d=>`${+d.slice(5,7)}월 ${+d.slice(8)}일(${W[new Date(d+'T12:00:00').getDay()]})`;
  const txt=nx?`${nmS(m)} 회원님, 오늘도 수고 많으셨어요 😊\n다음 수업은 ${dd(nx.d)} ${nx.t}입니다.${rem!=null&&rem>=0?`\n(남은 수업 ${rem}회)`:''}\n\n일정이 바뀌면 미리 편하게 말씀해 주세요!\n- 뉴트럴바디핏 PT&헬스 서산점`:`${nmS(m)} 회원님, 오늘도 수고 많으셨어요 😊\n다음 수업 날짜를 같이 잡아 볼까요?\n편하신 요일·시간 알려 주시면 맞춰 드릴게요.${rem!=null&&rem>=0?`\n(남은 수업 ${rem}회)`:''}\n- 뉴트럴바디핏 PT&헬스 서산점`;
  MSG=[['다음 수업 안내',txt]];closeM();openM('📅 다음 수업 안내 · '+m.name,()=>`${nx?'':'<div class="bx y">다음 예약이 아직 없어요. 날짜를 물어보는 문구예요. 정해지면 📅 일정 탭 빈 칸을 눌러 예약하세요.</div>'}<div class="card"><pre class="msg">${h(txt)}</pre></div><button class="btn w" data-act="copyM" data-i="0">복사</button>${nx?'':'<button class="btn o w" style="margin-top:8px" data-act="tab" data-t="cal">📅 일정 탭으로</button>'}`)};
{const _sc=scheduleCard;scheduleCard=function(){if(calOn()||(cOn()&&cHas()&&CC.ls))return '';return _sc.apply(this,arguments)}}
{const _q=quickRec;quickRec=function(){return attCard()+_q.apply(this,arguments)}}
// 📅 일정 탭: 수업 칸 창에 출석 버튼 · 블록 색에 출석 상태
{const _ce=PRO_ACT.calEv;PRO_ACT.calEv=function(b){_ce.apply(this,arguments);try{const c=CALSEL;if(!c||!c.x.m||!MODAL)return;const r=dayLessons(c.d).find(z=>z.m.id===c.x.m.id&&z.start===hm(c.x.s))||{d:c.d,start:hm(c.x.s),len:Math.round((c.x.e-c.x.s)/6e4),m:c.x.m,src:c.x.k,st:'booked'};c.r=r;
  const f0=MODAL.f;MODAL.f=()=>`<div class="row" style="gap:5px;flex-wrap:wrap;margin-bottom:8px;align-items:center">${r.st!=='booked'?`<span class="tag ${ATT_ST[r.st][1]}">${ATT_ST[r.st][0]}</span>`:''}${attBtns(r,0,'c')}<button class="btn s o" data-act="attNx" data-id="${r.m.id}" data-sc="c" data-i="0">📅 다음 수업</button></div>`+f0();$('#mb').innerHTML=MODAL.f();hydrate()}catch(e){}}}
{const _cd=calDay;calDay=function(d,wk){const R=_cd.apply(this,arguments);try{R.out.forEach(o=>{if(!o.m)return;const st=(()=>{const k=attKey(d,hm(o.s),o.m.id);if(attL()[k])return attL()[k];if(attX()[k])return '';const cl=attFind(d,hm(o.s),o.m);return cl&&cl.state==='done'?'done':ctrOff(cl,hm(o.s),o.done)})();o.st=st;if(st==='noshow'||st==='cancel'){o.t2=st}})}catch(e){}return R}}

// AI: ③ 캘린더 일정 제목 ↔ 회원 기억
const CALMAP=()=>{D.fav=D.fav||{};return D.fav.__calmap=(D.fav.__calmap&&typeof D.fav.__calmap==='object'&&!Array.isArray(D.fav.__calmap))?D.fav.__calmap:{}};
const calKey=t=>String(t||'').replace(/\s+/g,'').toLowerCase();
{const _cm=calMatch;calMatch=function(t){const id=CALMAP()[calKey(t)];if(id){const m=mem(id);if(m)return m}return _cm.apply(this,arguments)}}
{const _ce=PRO_ACT.calEv;PRO_ACT.calEv=function(b){_ce.apply(this,arguments);try{const c=CALSEL;if(!c||!MODAL||c.x.k!=='g')return;const f0=MODAL.f,mapped=CALMAP()[calKey(c.x.t)];
  if(!c.x.m){const act=D.members.filter(m=>!isLost(m)),sc=m=>{const l=sessOf(m.id)[0];return l?(l.ct||Date.parse(l.date)||0):0},L=act.slice().sort((a,b)=>sc(b)-sc(a));
    MODAL.f=()=>f0()+`<div class="card" style="margin-top:10px"><div class="nm" style="font-size:14px">👤 누구 수업인가요?</div><div class="sub">한 번 고르면 ‘${h(c.x.t)}’ 일정은 앞으로 자동으로 이 회원과 연결돼요.</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${L.map(m=>`<button class="btn s o" data-act="calMap" data-id="${m.id}">${h(m.name)}</button>`).join('')}</div></div>`}
  else if(mapped&&mem(mapped))MODAL.f=()=>f0()+`<button class="mini" style="margin-top:10px" data-act="calUnmap">🔗 ‘${h(c.x.t)}’ ↔ ${h(c.x.m.name)} 연결 풀기</button>`;
  $('#mb').innerHTML=MODAL.f();hydrate()}catch(e){}}}
PRO_ACT.calMap=function(b){const c=CALSEL,m=mem(b.dataset.id);if(!c||!m)return;CALMAP()[calKey(c.x.t)]=m.id;dirty();save();closeM();render();toast(`앞으로 ‘${c.x.t}’ 일정은 ${m.name} 회원으로 연결돼요.`)};
PRO_ACT.calUnmap=function(){const c=CALSEL;if(!c||!confirm('이 일정 제목과 회원 연결을 풀까요?'))return;delete CALMAP()[calKey(c.x.t)];dirty();save();closeM();render();toast('연결을 풀었어요.')};

// AJ: ① 다음 수업 바로 잡기
async function bookAt(m,d,tm,len){len=len||lessonLen();const s=new Date(d+'T'+tm+':00').getTime();if(d>=today()&&(!m.nx||daysSince(m.nx.date)>0||m.nx.date>=d)){m.nx={date:d,time:tm};save()}
  if(calOn()){const id=await calPut({t:'PT '+m.name,s,e:s+len*6e4,d:m.id});return !!id}render();return true}
function calEvAll(){const o=[];Object.values(cevG()).forEach(w=>calEvs(w).forEach(e=>{if(!e.ad&&!o.some(x=>x.id===e.id))o.push(e)}));return o}
function nxCands(m,base){const W='일월화수목금토',now=Date.now(),seen=new Set(),pat=[];
  calEvAll().filter(e=>calMatch(e.t)===m).sort((a,b)=>b.s-a.s).forEach(e=>{const dt=new Date(e.s),k=dt.getDay()+'|'+hm(e.s);if(!seen.has(k)){seen.add(k);pat.push([dt.getDay(),hm(e.s)])}});
  if(base&&!seen.has(new Date(base.s).getDay()+'|'+base.t)){pat.unshift([new Date(base.s).getDay(),base.t])}
  const C=[];for(let i=1;i<=14&&C.length<4;i++){const d=dAdd(today(),i),wd=new Date(d+'T12:00:00').getDay();pat.forEach(([w,t])=>{if(w!==wd||C.length>=4)return;const s=new Date(d+'T'+t+':00').getTime();if(s<=now)return;const cl=calClash(d,s,s+lessonLen()*6e4)[0];C.push({d,t,lab:`${+d.slice(5,7)}/${+d.slice(8)}(${W[wd]}) ${t}`,cl:cl?(cl.m?cl.m.name:cl.t):''})})}
  return C.sort((a,b)=>(!!a.cl)-(!!b.cl))}
let NXB=null;
function nxBookOpen(m,base,after){NXB={mid:m.id,base,after};const C=nxCands(m,base),df=dAdd(today(),7);
  openM('📅 다음 수업 잡기 · '+m.name,()=>`${C.length?`<div class="sub">평소 시간으로 추천해요. 누르면 바로 예약돼요${calOn()?' (구글 캘린더에도 들어가요)':''}.</div>${C.map((c,i)=>`<button class="btn ${c.cl?'o':''} w" style="margin-top:6px;padding:12px;font-size:16px" data-act="nxPick" data-i="${i}">${c.lab}${c.cl?` <span class="sub">⚠ ${h(c.cl)} 일정과 겹침</span>`:''}</button>`).join('')}`:'<div class="sub">아직 평소 수업 시간이 없어서 직접 골라 주세요.</div>'}
   <div class="row" style="margin-top:10px;gap:6px;align-items:center"><input id="nxD" type="date" value="${df}" style="flex:1"><input id="nxT" type="time" value="${base?base.t:'19:00'}" style="width:110px"><button class="btn s" data-act="nxPick" data-i="-1">예약</button></div>
   <button class="btn o w" style="margin-top:10px" data-act="nxSkip">나중에 잡기</button>`);NXB.C=C}
PRO_ACT.nxPick=async function(b){if(!NXB)return;const m=mem(NXB.mid);if(!m)return;const i=+b.dataset.i,c=i>=0?NXB.C[i]:{d:($('#nxD')||{}).value,t:($('#nxT')||{}).value};if(!c||!c.d||!c.t){toast('날짜와 시간을 골라 주세요');return}
  if(c.d<today()){toast('지난 날짜예요');return}b.disabled=true;b.textContent='예약 중…';closeM();const ok=await bookAt(m,c.d,c.t);if(!ok)return;toast(`${m.name} ${md(c.d)} ${c.t} 예약했어요`);
  PRO_ACT.attNx({dataset:{id:m.id}})};
PRO_ACT.nxSkip=function(){closeM()};
PRO_ACT.nxBook=function(b){const m=mem(b.dataset.id);if(m)nxBookOpen(m,null)};
// 다음 수업 안내: 예약이 없으면 바로 잡기 화면으로
{const _nx=PRO_ACT.attNx;PRO_ACT.attNx=function(b){const m=mem(b.dataset.id);if(!m)return _nx.apply(this,arguments);const r=b.dataset.sc?attRow(b):null,after=r?new Date(r.d+'T'+r.start+':00').getTime()+60000:Date.now();
  if(!nextOf(m,after)){closeM();nxBookOpen(m,r?{s:new Date(r.d+'T'+r.start+':00').getTime(),t:r.start}:null);return}return _nx.apply(this,arguments)}}
// 수업 기록을 닫을 때: 다음 예약이 없으면 바로 잡기
{const _ls=leaveSess;leaveSess=function(){const cs=curS();const r=_ls.apply(this,arguments);try{if(cs&&cs.date===today()&&calOn()){const m=mem(cs.mid);if(m&&!nextOf(m,Date.now())){const t=calTodayMap()[m.id];nxBookOpen(m,t?{s:t.s,t:hm(t.s)}:null)}}}catch(e){}return r}}

// AK: ② 기록 누락 알림 (지난 14일 · 캘린더 수업인데 운동 기록 없음)
function missRec(){if(!calOn())return [];const now=Date.now(),from=dAdd(today(),-14),R=[];
  calEvAll().forEach(e=>{if(e.e>now)return;const d=iso(new Date(e.s));if(d<from)return;const m=calMatch(e.t);if(!m)return;const k=attKey(d,hm(e.s),m.id),st=attL()[k];if(st==='noshow'||st==='cancel')return;if(sameDay(m.id,d).length)return;if(R.some(x=>x.m===m&&x.d===d))return;R.push({d,t:hm(e.s),m,s:e.s})});
  const sk=D.fav.__missSkip||{};return R.filter(x=>!sk[x.d+'|'+x.m.id]).sort((a,b)=>b.s-a.s)}
let MISSR=[];
function missCard(){const L=missRec();MISSR=L;if(!L.length)return '';const W='일월화수목금토';
  return `<div class="card" style="border:2px solid var(--r)"><div class="nm">✏ 기록 안 한 수업 ${L.length}건 <span class="sub">지난 14일 · 캘린더 기준</span></div>${L.slice(0,8).map((x,i)=>`<div class="li" style="cursor:default"><div class="grow"><b>${h(x.m.name)}</b> <span class="sub">${+x.d.slice(5,7)}/${+x.d.slice(8)}(${W[new Date(x.d+'T12:00:00').getDay()]}) ${x.t}</span></div><button class="btn s" data-act="missGo" data-i="${i}">✏ 기록</button><button class="mini" data-act="missNo" data-i="${i}" title="수업 안 함">안 함</button></div>`).join('')}${L.length>8?`<div class="sub">외 ${L.length-8}건</div>`:''}<div class="note">‘안 함’ = 그날 수업이 없었어요 (노쇼·취소는 📋 오늘 수업에서 누르면 자동으로 빠져요)</div></div>`}
PRO_ACT.missGo=function(b){const x=MISSR[+b.dataset.i];if(!x)return;D.ui.from='';if(x.d===today()){recOpen(x.m.id);return}startSess(x.m.id,'',x.d)};
PRO_ACT.missNo=function(b){const x=MISSR[+b.dataset.i];if(!x)return;const k=attKey(x.d,x.t,x.m.id);if(!attL()[k])attL()[k]='cancel';D.fav.__missSkip=D.fav.__missSkip||{};D.fav.__missSkip[x.d+'|'+x.m.id]=1;dirty();save();render();toast('‘수업 안 함’으로 정리했어요')};
{const _ac=attCard;attCard=function(){return _ac.apply(this,arguments)+missCard()}}
// 지난주 캘린더도 불러오기 (누락 확인용)
{const _vc=vCls;let lastPrev=0;vCls=function(){const r=_vc.apply(this,arguments);try{if(calOn()&&!D.ui.sid&&Date.now()-lastPrev>120000){lastPrev=Date.now();const pw=dAdd(wkMon(today()),-7);setTimeout(()=>calFetch(pw),1500)}}catch(e){}return r}}

// AL: 운동을 바꿔도 그 운동 사진 유지 · 앱 안 카메라 (누르면 바로 저장, 확인 단계 없음)
function phRen(s,o,n){try{if(!s||!s.phn||o===n||s.items.some(x=>x.n===o))return;Object.keys(s.phn).forEach(id=>{if(s.phn[id]===o)s.phn[id]=n});save()}catch(e){}}
const camOK=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)&&D.cfg.sysCam!==true;
let CAM=null;
function camStop(){try{if(CAM&&CAM.st)CAM.st.getTracks().forEach(t=>t.stop())}catch(e){}CAM=null}
async function camOpen(){const P=PHIT,T=PHT;camStop();CAM={P,T,n:0};
  openM('📷 촬영'+(P?' · '+P.n:''),()=>`<div style="position:relative;background:#000;border-radius:10px;overflow:hidden"><video id="camV" autoplay playsinline muted style="width:100%;display:block;max-height:62vh;object-fit:cover"></video><div id="camF" style="position:absolute;inset:0;background:#fff;opacity:0;transition:opacity .15s;pointer-events:none"></div></div>
   <div class="row" style="margin-top:10px;align-items:center;gap:8px"><span class="sub grow" id="camN">${CAM&&CAM.n?`✓ ${CAM.n}장 저장 · 더 찍어도 돼요`:'누르면 바로 저장돼요'}</span><button class="btn" data-act="camShot" style="width:76px;height:76px;border-radius:50%;font-size:28px;padding:0">📷</button><span class="grow" style="text-align:right"><button class="btn s o" data-act="camDone">완료</button></span></div>
   <button class="mini" style="margin-top:8px" data-act="camSys">휴대폰 기본 카메라로 찍기</button>`);
  try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1440}},audio:false});if(!CAM){st.getTracks().forEach(t=>t.stop());return}CAM.st=st;const v=$('#camV');if(v){v.srcObject=st;await v.play().catch(()=>{})}}
  catch(e){camStop();closeM();toast('앱 카메라를 못 열어서 기본 카메라로 열어요');PHIT=P;PHT=T;const fi=$('#phc');fi.value='';fi.click()}}
PRO_ACT.camShot=async function(b){const c=CAM,v=$('#camV');if(!c||!v||!v.videoWidth)return;const cv=document.createElement('canvas');cv.width=v.videoWidth;cv.height=v.videoHeight;cv.getContext('2d').drawImage(v,0,0);
  const f=$('#camF');if(f){f.style.opacity=.8;setTimeout(()=>f.style.opacity=0,120)}
  const bl=await new Promise(r=>cv.toBlob(r,'image/jpeg',.9));if(!bl)return;const s=c.P?D.sessions.find(x=>x.id===c.P.sid):null;
  PHT=c.T;PHIT=c.P?Object.assign({},c.P,{before:((s&&s.ph)||[]).slice()}):null;
  const md0=MODAL;c.n++;await addPhotos([new File([bl],'cam.jpg',{type:'image/jpeg',lastModified:Date.now()})]);if(MODAL!==md0)return;const n=$('#camN');if(n)n.textContent=`✓ ${c.n}장 저장 · 더 찍어도 돼요`};
PRO_ACT.camDone=function(){camStop();closeM()};
PRO_ACT.camSys=function(){const c=CAM;camStop();closeM();if(c){PHIT=c.P;PHT=c.T}const fi=$('#phc');fi.value='';fi.click()};
{const _cm=closeM;closeM=function(){if(CAM)camStop();return _cm.apply(this,arguments)}}

{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(CAM&&CAM.st){const v=$('#camV');if(v&&v.srcObject!==CAM.st){v.srcObject=CAM.st;v.play().catch(()=>{})}}}catch(e){}return r}}

// 마무리 체크 항목을 누르면 그 칸으로 이동
function ckJump(s,x){let el=null;const q=(o,f)=>{const i=R.indexOf(o);return i<0?null:document.querySelector(`[data-o="${i}"][data-f="${f}"]`)};
  if(/^본운동 .*비어 있음: /.test(x)){const n=x.split(': ').slice(1).join(': '),it=s.items.find(i=>i.sec==='본운동'&&i.n===n&&(String(i.kg||'').trim()===''||i.reps===''||i.reps==null));if(it){if(WXC.has(it)){WXC.delete(it);render()}WXO.add(it);el=(String(it.kg||'').trim()===''?q(it,'kg'):null)||q(it,'reps')||q(it,'kg');if(!el){const i=R.indexOf(it);el=i<0?null:document.querySelector(`[data-o="${i}"]`)}}if(!el)el=document.getElementById('es_1')}
  else if(x.startsWith('🔎 숫자 확인')){const it=s.items.find(i=>isOdd(i)&&x.startsWith(`🔎 숫자 확인: ${i.n} `));if(it&&QN&&qFast()){QN.cur=it;QN.open=1;QN.none=0;WXC.delete(it);render()}el=document.getElementById('qcur')||document.getElementById('es_1')}
  else if(/수업 전 통증|오늘 불편감/.test(x))el=q(s,'pre')||document.getElementById('es_pain');
  else if(x.includes('수업 후 통증'))el=q(s,'post')||document.getElementById('es_pain');
  else if(x.includes('좋았던 점'))el=document.querySelector('textarea[data-f="good"]')||document.getElementById('es_memo');
  else if(x.includes('지난 홈 과제'))el=document.querySelector('#main [data-f="hwd"]')||document.getElementById('es_hw');
  else el=document.getElementById('es_hw');
  if(!el)return;const card=el.closest('.it,.card')||el,hd=document.querySelector('header'),jb=$('#jmpb'),off=(hd?hd.offsetHeight:0)+(jb?jb.offsetHeight:0)+12;
  scrollTo({top:card.getBoundingClientRect().top+scrollY-off,behavior:'smooth'});card.style.transition='box-shadow .3s';card.style.boxShadow='0 0 0 3px #f2b705';setTimeout(()=>{card.style.boxShadow=''},1800);
  if(/^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))setTimeout(()=>{try{el.focus({preventScroll:true})}catch(e){}},450)}

// AM: 설정 화면 순서 (자주 쓰는 것 위 · 동기화 등은 아래)
const SET_TOP=['📖 사용 안내','🧰 운영 도구','🔕 알림 종류 끄기','🔆 보기 편의','주간 수업 목표','취소 규정 문구','⚡ 입력 방식','🎓 구글 시트 졸업 점검'];
const SET_BOT=['백업 · 복원','PC·핸드폰 연동','🏢 센터 앱 연결','🔒 앱 잠금 PIN','운동DB · 루틴','구글시트와 다른 점','전체 삭제'];
{const _vs=vSet;vSet=function(){const r=_vs.apply(this,arguments);try{const M=$('#main'),C=[...M.children],ttl=c=>(((c.querySelector('.nm,summary,h3')||c).innerText)||'').split('\n')[0].trim(),ix=(L,t)=>L.findIndex(k=>t.startsWith(k));
  const top=[],mid=[],bot=[];C.forEach(c=>{const t=ttl(c);if(c.classList.contains('fld')){c.classList.add('card');c.style.marginTop=''}const a=ix(SET_TOP,t),b=ix(SET_BOT,t);if(a>=0)top.push([a,c]);else if(b>=0)bot.push([b,c]);else mid.push(c)});
  top.sort((x,y)=>x[0]-y[0]);bot.sort((x,y)=>x[0]-y[0]);const sep=document.createElement('h3');sep.textContent='⚙ 연결·백업·데이터';sep.style.margin='22px 4px 8px';
  [...top.map(x=>x[1]),...mid,...(bot.length?[sep]:[]),...bot.map(x=>x[1])].forEach(c=>M.appendChild(c))}catch(e){}return r}}

// AN: 수업 탭 순서 · 📌 오늘 챙길 것은 회원 탭으로
function careBox(){const u=D.ui,al=alerts(),alShow=u.alAll?al:al.slice(0,6);return todoBox([['😴',absentCard()],['🧭',riskCard()],['🔔',al.length?`<div class="card"><div class="nm">🔔 확인할 것 <span class="sub">${al.length}건</span></div>${alShow.map((a,i)=>`<div class="bx ${a[0]}" ${a[3]?`data-act="alGrp" data-k="${a[3]}" style="cursor:pointer"`:a[2]?`data-act="memOpen" data-id="${a[2]}" style="cursor:pointer"`:''}><div class="row"><div class="grow">${h(a[1])}</div><button class="mini" style="flex:none;opacity:.7" data-act="alSnz" data-k="${h(alKey(a))}" title="7일 미루기">⏰ 7일</button></div></div>`).join('')}${snzN()>0?`<div class="sub" style="margin-top:6px">⏰ 미룬 알림 ${snzN()}건 <button class="mini" data-act="alSnzClr">다시 보기</button></div>`:''}${al.length>6?`<button class="mini" style="margin-top:8px" data-act="alMore">${u.alAll?'접기':'나머지 '+(al.length-6)+'건 더 보기'}</button>`:''}</div>`:'']])}
const CLS_ORD=['🆕 새로 생긴 기능','📋 오늘 수업','✏ 기록 안 한 수업','📅 오늘 수업 일정','수업 시작','✏ 운동 기록','🧾 오늘 수업 마무리','📅 다음 수업 안 잡은 회원','최근 수업'];
{const _vc=vCls;vCls=function(){const r=_vc.apply(this,arguments);try{if(D.ui.sid)return r;const M=$('#main'),C=[...M.children],ttl=c=>(((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3')||c)).innerText)||'').split('\n')[0].trim();
  const top=[],rest=[];let att=null;C.forEach(c=>{const t=ttl(c);if(att){att.push(c);att=null;return}if(c.classList.contains('note')&&NEWS.some(n=>t.startsWith(n[0]))){const nw=top.find(x=>x[0]===0);if(nw){nw[1].push(c);return}}
    let k=-1,bl=0;CLS_ORD.forEach((x,i)=>{if(t.startsWith(x)&&x.length>bl){k=i;bl=x.length}});if(k>=0){const g=[c];top.push([k,g]);if(c.tagName==='H3')att=g}else rest.push(c)});
  top.sort((a,b)=>a[0]-b[0]);[...top.flatMap(x=>x[1]),...rest].forEach(c=>M.appendChild(c))}catch(e){}return r}}

// AO: 운동을 추가하면 그 운동 칸으로 바로 이동
function itFocus(it){const i=R.indexOf(it);if(i<0)return;const el=document.querySelector(`[data-o="${i}"]`);if(!el)return;const card=el.closest('.it')||el,hd=document.querySelector('header'),jb=$('#jmpb'),off=(hd?hd.offsetHeight:0)+(jb?jb.offsetHeight:0)+10;
  scrollTo({top:card.getBoundingClientRect().top+scrollY-off,behavior:'smooth'});card.style.transition='box-shadow .3s';card.style.boxShadow='0 0 0 3px #2f8f5b';setTimeout(()=>{card.style.boxShadow=''},1600)}
{const _pk=picker;picker=function(sec,cb){const s=curS(),before=new Set(s?s.items:[]);return _pk.call(this,sec,function(){const r=cb.apply(this,arguments);try{const s2=curS();if(s2&&s2===s){const nw=s2.items.find(x=>!before.has(x));if(nw)setTimeout(()=>itFocus(nw),60)}}catch(e){}return r})}}

// AP: 💬 내일 수업 리마인드 (센터 앱에서 이관)
const RMD=()=>{D.fav=D.fav||{};return D.fav.__rmd=(D.fav.__rmd&&typeof D.fav.__rmd==='object'&&!Array.isArray(D.fav.__rmd))?D.fav.__rmd:{}};
let RMDR=[];
function rmdTxt(r){const W='일월화수목금토',wd=W[new Date(r.d+'T12:00:00').getDay()];return `${r.m.name} 회원님, 안녕하세요 😊\n내일 ${+r.d.slice(5,7)}월 ${+r.d.slice(8)}일(${wd}) ${r.start} 수업 있어요.\n편한 복장으로 오시고, 일정이 바뀌면 편하게 말씀해 주세요!\n- 뉴트럴바디핏 PT&헬스 서산점`}
function rmdCard(){const d=dAdd(today(),1),L=dayLessons(d).filter(r=>r.st!=='cancel');RMDR=L;if(!L.length)return '';const sent=L.filter(r=>RMD()[attKey(r.d,r.start,r.m.id)]).length;
  return `<div class="card"><div class="nm">💬 내일 수업 ${L.length}건 <span class="sub">${rmdUsed()?`안내 ${sent}/${L.length}`:(n=>n?`🧩 ${n}명 담음`:'')(L.filter(r=>nxqOf(r.m).length).length)}</span></div>${L.map((r,i)=>{const ok=RMD()[attKey(r.d,r.start,r.m.id)];return `<div class="li" style="cursor:default"><div class="grow"><span class="tag" style="background:#53707f;color:#fff">${h(r.start)}</span> <b data-act="memOpen" data-id="${r.m.id}" style="cursor:pointer">${h(r.m.name)}</b><div class="sub cds">${rowInf(r.m,d,1)}</div></div>${ok?'<span class="tag g">✔ 보냄</span>':''}${rsPb(r.m,1)}<button class="${rmdUsed()?'btn s'+(ok?' o':''):'mini'}" data-act="rmdO" data-i="${i}" aria-label="내일 수업 안내 글">💬${rmdUsed()?' 안내':''}</button></div>`}).join('')}</div>`}
PRO_ACT.rmdO=function(b){const r=RMDR[+b.dataset.i];if(!r)return;const t=rmdTxt(r);MSG=[['내일 수업 안내',t]];RMDSEL=r;
  openM('💬 내일 수업 안내 · '+r.m.name,()=>`<div class="card"><pre class="msg">${h(t)}</pre></div><button class="btn w" data-act="rmdCopy">복사하고 ‘보냄’ 표시</button>`)};
let RMDSEL=null;
PRO_ACT.rmdCopy=function(){const r=RMDSEL;if(!r)return;copy(MSG[0][1],'복사했어요. 카톡에 붙여 넣으세요.');RMD()[attKey(r.d,r.start,r.m.id)]=today();const k=Object.keys(RMD());if(k.length>300)k.sort().slice(0,k.length-300).forEach(x=>delete RMD()[x]);dirty();save();closeM();render()};

// AQ: 📅 다음 예약 없는 회원 (전체 · 센터 앱에서 이관)
const NXH=()=>{D.fav=D.fav||{};return D.fav.__nxHide=(D.fav.__nxHide&&typeof D.fav.__nxHide==='object'&&!Array.isArray(D.fav.__nxHide))?D.fav.__nxHide:{}};
function nxNoneList(){const t=today(),now=Date.now(),H=NXH();
  return D.members.filter(m=>{if(m.fix||isHold(m))return false;const c=cm(m);if(c){if(c.st&&c.st!=='진행중')return false;if(!(c.rem>=1))return false}else{if(isLost(m)||isHold(m))return false;const r=remain(m);if(r!=null&&r<1)return false}
    const h0=H[m.id];if(h0&&daysSince(h0)<5)return false;const a=sessAsc(m.id),l=a.length?a[a.length-1].date:null;if(l&&daysSince(l)>45)return false;return !nextOf(m,now)})
   .map(m=>{const a=sessAsc(m.id),l=a.length?a[a.length-1].date:null;return {m,l,td:l===t}}).sort((x,y)=>(y.td-x.td)||String(y.l||'9').localeCompare(String(x.l||'9')))}
let NXNR=[];
function nxNoneCard(){const L=nxNoneList();NXNR=L;if(!L.length)return '';const show=D.ui.nxAll?L:L.slice(0,8);
  return `<div class="card"><div class="nm">📅 다음 수업 안 잡은 회원 <span class="sub">${L.length}명 · 예약 없음</span></div>${show.map((x,i)=>{const c=cm(x.m),rem=c?c.rem:remain(x.m);return `<div class="li" style="cursor:default;flex-wrap:nowrap;gap:5px"><div class="grow" style="min-width:0"><b data-act="memOpen" data-id="${x.m.id}" style="cursor:pointer">${h(x.m.name)}</b><span class="sub" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x.td?'오늘 수업':x.l?Math.floor(daysSince(x.l))+'일 전':'신규 · 수업 전'}${rem!=null?' · 남은 '+rem+'회':''}</span></div><button class="btn s" style="flex:none;padding:8px 10px" data-act="nxnBook" data-i="${i}">📅 예약</button><button class="mini" style="flex:none" data-act="nxnMsg" data-i="${i}" aria-label="예약 안내 문구">💬</button><button class="mini" style="flex:none" data-act="nxnHide" data-i="${i}">안내함</button></div>`}).join('')}${L.length>8?`<button class="mini" style="margin-top:6px" data-act="nxnAll">${D.ui.nxAll?'접기':'나머지 '+(L.length-8)+'명 더 보기'}</button>`:''}<div class="note">진행 중 · 남은 1회 이상 · 마지막 수업 45일 이내(신규 포함) · 고정 요일 회원 제외 · ‘안내함’은 5일 숨김</div></div>`}
function nxnTxt(m){const c=cm(m),rem=c?c.rem:remain(m);return `${nmS(m)} 회원님, 안녕하세요 😊\n다음 수업 날짜를 같이 잡아 볼까요?\n편하신 요일·시간 알려 주시면 맞춰 드릴게요.${rem!=null&&rem>=0?`\n(남은 수업 ${rem}회)`:''}\n- 뉴트럴바디핏 PT&헬스 서산점`}
let NXNSEL=null;
PRO_ACT.nxnMsg=function(b){const x=NXNR[+b.dataset.i];if(!x)return;NXNSEL=x.m;MSG=[['예약 안내',nxnTxt(x.m)]];openM('💬 예약 안내 · '+x.m.name,()=>`<div class="card"><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="nxnCopy">복사하고 ‘안내함’ 표시 (5일 숨김)</button><button class="btn o w" style="margin-top:8px" data-act="nxnBook2">📅 바로 예약 잡기</button>`)};
PRO_ACT.nxnCopy=function(){const m=NXNSEL;if(!m)return;copy(MSG[0][1],'복사했어요. 카톡에 붙여 넣으세요.');NXH()[m.id]=today();dirty();save();closeM();render()};
PRO_ACT.nxnBook=function(b){const x=NXNR[+b.dataset.i];if(x)nxBookOpen(x.m,null)};
PRO_ACT.nxnBook2=function(){const m=NXNSEL;closeM();if(m)nxBookOpen(m,null)};
PRO_ACT.nxnHide=function(b){const x=NXNR[+b.dataset.i];if(!x)return;NXH()[x.m.id]=today();dirty();save();render();toast(x.m.name+' 5일 동안 숨겨요')};
PRO_ACT.nxnAll=function(){D.ui.nxAll=!D.ui.nxAll;render()};
// 예약 확인용: 다음 2주 캘린더도 불러오기
{const _vc=vCls;let lastN=0;vCls=function(){const r=_vc.apply(this,arguments);try{if(calOn()&&!D.ui.sid&&Date.now()-lastN>120000){lastN=Date.now();const w0=wkMon(today());(async()=>{await new Promise(z=>setTimeout(z,3000));for(const k of [7,14]){let n=0;while(calBusy&&n++<20)await new Promise(z=>setTimeout(z,300));await calFetch(dAdd(w0,k))}})()}}catch(e){}return r}}

// AR: 홀딩 원본 = 센터 앱 (holds 읽어서 표시 · 수업노트에선 등록 안 함)
PRO_ACT.holdInfo=function(b){const m=mem(b.dataset.id);openM('⏸ 홀딩',()=>`<div class="note">홀딩 등록·연장·종료는 <b>센터 앱</b>에서 해 주세요. 만기일도 센터 앱이 자동으로 늘려요.</div><div class="card"><ol style="margin:0;padding-left:18px;line-height:1.8"><li>센터 앱 → 회원 → ${m?h(m.name):'회원'} → 홀딩</li><li>시작일·마지막 날·이유 입력 후 저장</li><li>수업노트에서 🔄(또는 앱 다시 열기) → 이 회원에 ⏸ 홀딩 중 표시</li></ol></div>${cHas()?'':'<div class="bx y">이 기기는 센터 앱 연결이 없어서 홀딩을 못 읽어요. ⚙️ 설정 → 🏢 센터 앱 연결을 해 주세요.</div>'}`)};
{const _he=PRO_ACT.holdEnd;PRO_ACT.holdEnd=function(b){const m=mem(b.dataset.id),x=holdOf(m);if(x&&x.cen){toast('홀딩 종료는 센터 앱에서 해 주세요');return}return _he.apply(this,arguments)}}
{const _hs=PRO_ACT.holdSent;PRO_ACT.holdSent=function(b){const m=mem(b.dataset.id),x=holdOf(m);if(x&&x.cen){D.fav.__holdSent=D.fav.__holdSent||{};D.fav.__holdSent[m.id+'|'+x.id]=today();addCall(m,'안부','복귀 연락');dirty();save();closeM();render();toast('기록했어요');return}return _hs.apply(this,arguments)}}
{const _hb=holdBox;holdBox=function(m){const x=holdOf(m);let r=_hb.apply(this,arguments);if(x&&x.cen){r=r.replace(/<button class="mini" data-act="holdEnd"[^>]*>[^<]*<\/button>/,'').replace('수업을 기록하면 홀딩은 자동으로 끝나요. ','센터 앱 홀딩 · 바꾸기·끝내기는 센터 앱에서 · ')}return r}}

// AS: 🗂 오래된 사진은 구글 드라이브에만 (기기 저장 공간 가볍게)
const PHARC='nbfc_pharc';
function phArc(){try{return JSON.parse(localStorage.getItem(PHARC))||{}}catch(e){return {}}}
const phKeep=()=>{const v=(D.cfg||{}).phKeep;return v==null||v===''?90:+v};
const phAge=id=>{const t=parseInt(String(id).slice(2,-4),36);return t>1.5e12&&t<=Date.now()+864e5?(Date.now()-t)/864e5:null};
async function phArchive(force){try{if(!photoOn()||!phKeep())return 0;const tk='nbfc_pharcT';if(!force&&localStorage.getItem(tk)===today())return 0;
  const done=lsGet(PHK,{}),A0=phArc(),keys=await IDB.keys();let n=0;
  for(const id of keys){const a=phAge(id);if(done[id]&&a!=null&&a>phKeep()){await IDB.del(id);A0[id]=1;n++}}
  localStorage.setItem(PHARC,JSON.stringify(A0));localStorage.setItem(tk,today());return n}catch(e){return 0}}
// 비워 둔 사진을 열면 드라이브에서 받아 오기
{const _g=IDB.get;IDB.get=async function(k){const v=await _g(k);if(v||!k||!phArc()[k]||!photoOn())return v;try{const r=await api({action:'phget',id:k});if(r&&r.ok&&r.data){await IDB.put(k,r.data);return r.data}}catch(e){}return v}}
setTimeout(()=>phArchive(),25000);
// 💾 저장 공간 점검에 보관 기간 고르기
{const _sh=storHtml;storHtml=function(){const k=phKeep(),n=Object.keys(phArc()).length;return _sh.apply(this,arguments)+`<div class="card" style="margin-top:8px"><div class="nm" style="font-size:14px">🗂 기기에 사진 남길 기간</div><div class="sub">구글 드라이브에 올라간 사진 중 이 기간이 지난 건 기기에서 비워요. 열면 그때 드라이브에서 받아 와요.${n?` · 지금까지 ${n}장 비움`:''}</div><div class="chips" style="margin-top:6px">${[[30,'30일'],[90,'90일'],[180,'180일'],[0,'전부 남기기']].map(([v,t])=>`<button class="chip ${k===v?'on':''}" data-act="phKeepSet" data-v="${v}">${t}</button>`).join('')}</div>${photoOn()?`<button class="btn s o" style="margin-top:8px" data-act="phArcNow">지금 정리하기</button>`:'<div class="bx y" style="margin-top:6px">PC·핸드폰 연동(구글 드라이브)이 켜져 있어야 비울 수 있어요.</div>'}</div>`}}
PRO_ACT.phKeepSet=function(b){D.cfg=D.cfg||{};D.cfg.phKeep=+b.dataset.v;save();PRO_ACT.toolO({dataset:{k:'stor'}})};
PRO_ACT.phArcNow=async function(b){b.disabled=true;b.textContent='정리 중…';const n=await phArchive(true);toast(n?`사진 ${n}장을 기기에서 비웠어요 (드라이브엔 그대로)`:'비울 사진이 없어요');PRO_ACT.toolO({dataset:{k:'stor'}})};

// AT: 🏠 수업 홈 (요약 · 자주 쓰는 버튼 8개 · 오늘 먼저 할 일)
const HMB={
  start:['▶️','수업 시작',()=>hmGo('수업 시작')],
  rec:['✏️','운동 기록',()=>{const L=missRec();hmGo(L.length?'✏ 기록 안 한 수업':'✏ 운동 기록')}],
  cal:['📅','일정',()=>PRO_ACT_T('cal')],
  mem:['👤','회원',()=>PRO_ACT_T('mem')],
  msg:['💬','메시지',()=>hmPick('msg')],
  four:['📸','운동 리포트',()=>hmPick('four')],
  mon:['📈','변화 리포트',()=>hmPick('mon')],
  ba:['↔️','전후 사진',()=>hmPick('ba')],
  rmd:['🔔','내일 안내',()=>hmGo('💬 내일 수업')],
  nxn:['🗓','예약 없는 회원',()=>hmGo('📅 다음 수업 안 잡은 회원')],
  blog:['📝','사례 글',()=>hmPick('blog')],
  newm:['🙋','회원 등록',()=>{PRO_ACT_T('mem');setTimeout(()=>{const b=document.querySelector('#main [data-act=memNew]');if(b)b.click()},50)}],
  rt:['📋','루틴',()=>PRO_ACT_T('rt')],
  ex:['🔎','운동 찾기',()=>PRO_ACT_T('ex')],
  set:['⚙️','설정',()=>PRO_ACT_T('set')]};
const HMB_DEF=['start','rec','cal','mem','msg','four','mon','ba'];
const hmList=()=>{const L=((D.cfg||{}).hmBtn||HMB_DEF).filter(k=>HMB[k]);return L.length?L:HMB_DEF};
function PRO_ACT_T(t){D.ui.tab=t;D.ui.sid='';if(t==='mem')D.ui.mview='';render();scrollTo(0,0)}
function hmBadge(k){try{if(k==='rec')return missRec().length;if(k==='rmd'||k==='msg'){const L=dayLessons(dAdd(today(),1)).filter(r=>r.st!=='cancel');return L.filter(r=>!RMD()[attKey(r.d,r.start,r.m.id)]).length}if(k==='nxn')return nxNoneList().length}catch(e){}return 0}
function hmGo(t){const M=$('#main');if(!M)return;const el=[...M.children].find(c=>((((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3')||c)).innerText)||'').trim()).startsWith(t));
  if(!el){toast(t.replace(/^[^가-힣]+/,'')+': 지금은 할 것이 없어요');return}const hd=document.querySelector('header');scrollTo({top:el.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0)-8,behavior:'smooth'});
  el.style.transition='box-shadow .3s';el.style.boxShadow='0 0 0 3px #2f8f5b';setTimeout(()=>{el.style.boxShadow=''},1500);if(t==='수업 시작'){const s=el.querySelector('select');if(s)setTimeout(()=>s.focus(),400)}}
function homeCard(){if(!D.members.length)return '';const t=today(),L=calOn()?dayLessons(t):[],dn=L.filter(r=>r.st==='done').length,ns=L.filter(r=>r.st==='noshow').length,cc=L.filter(r=>r.st==='cancel').length,left=L.length-dn-ns-cc;
  const nToday=D.sessions.filter(s=>s.date===t&&mem(s.mid)).length,g=num((D.cfg||{}).goalWeek),wk=D.sessions.filter(s=>s.date>=wkStart()&&s.date<=t&&mem(s.mid)).length;
  const big=L.length?`오늘 수업 ${L.length-cc}건`:`오늘 기록 ${nToday}건`,sub=[L.length?`완료 ${dn}`+(ns?` · 노쇼 ${ns}`:'')+(left>0?` · 남음 ${left}`:'')+(cc?` · 취소 ${cc}`:''):'',`이번 주 ${wk}${g?'/'+g:''}회${g&&wk>=g?' ✅':''}`].filter(Boolean).join(' · ');
  const btn=hmList().map(k=>{const [ic,nm]=HMB[k],n=hmBadge(k);return `<button class="hmb" data-act="hmB" data-k="${k}"><span class="hmi">${ic}</span><span>${nm}</span>${n?`<b class="hmn">${n>99?'99+':n}</b>`:''}</button>`}).join('');
  const td=[];try{const mr=missRec().length;if(mr)td.push(['✏ 기록 안 한 수업',`✏️ 기록 안 한 수업 ${mr}건`]);
    const pend=L.filter(r=>r.st==='booked'&&r.start&&rowEnd(r)<=Date.now()).length;if(pend)td.push(['📋 오늘 수업',`📋 출결 체크 안 한 수업 ${pend}건`]);
    const rm=dayLessons(dAdd(t,1)).filter(r=>r.st!=='cancel'),rs=rm.filter(r=>RMD()[attKey(r.d,r.start,r.m.id)]).length;if(rm.length&&rs<rm.length)td.push(['💬 내일 수업',`💬 내일 수업 안내 ${rs}/${rm.length}`]);
    const nn=nxNoneList().length;if(nn)td.push(['📅 다음 수업 안 잡은 회원',`🗓 다음 예약 없는 회원 ${nn}명`]);
    const al=careN().n;if(al)td.push(['@mem',`🔔 회원 탭 확인할 것 ${al}건`])}catch(e){}
  return `<div class="card hmc"><div class="nm" style="font-size:20px">🏠 ${big}</div><div class="sub">${sub}</div><div class="hmg">${btn}</div><div style="text-align:right;margin-top:6px"><button class="mini" data-act="hmEdit">✎ 버튼 바꾸기</button></div>
   ${td.length?`<div class="bx y" style="margin-top:8px"><b>👉 오늘 먼저 할 일</b>${td.map(([k,x])=>`<div class="hmt" data-act="hmT" data-k="${h(k)}">${x} <span class="sub">›</span></div>`).join('')}</div>`:`<div class="bx g" style="margin-top:8px">✅ 지금 밀린 일 없어요</div>`}</div>`}
{const _q=quickRec;quickRec=function(){return homeCard()+_q.apply(this,arguments)}}
CLS_ORD.splice(1,0,'🏠 오늘');CLS_ORD.splice(CLS_ORD.indexOf('📋 오늘 수업')+1,0,'💬 내일 수업');
// 회원 고르기 (메시지 · 리포트 · 전후 사진 · 사례 글)
let HMP='';const HMPT={msg:'💬 메시지',four:'📸 운동 리포트',mon:'📈 변화 리포트',ba:'↔️ 전후 사진',blog:'📝 사례 글'};
function hmMems(){const t=today(),seen=new Set(),out=[];try{(calOn()?dayLessons(t):[]).forEach(r=>{if(r.m&&!seen.has(r.m.id)){seen.add(r.m.id);out.push([r.m,'오늘'])}})}catch(e){}
  D.sessions.filter(s=>s.date===t).forEach(s=>{const m=mem(s.mid);if(m&&!seen.has(m.id)){seen.add(m.id);out.push([m,'오늘'])}});
  D.sessions.slice().sort((a,b)=>-chrono(a,b)).forEach(s=>{const m=mem(s.mid);if(m&&!seen.has(m.id)&&!isLost(m)){seen.add(m.id);out.push([m,md(s.date)])}});
  D.members.forEach(m=>{if(!seen.has(m.id)&&!isLost(m)){seen.add(m.id);out.push([m,''])}});return out}
function hmPick(k){HMP=k;openM(HMPT[k]+' · 회원 고르기',()=>{const L=hmMems();return `<div class="note">오늘 수업한 회원이 먼저 나와요.</div><div class="chips" style="margin-top:6px">${L.map(([m,w])=>`<button class="chip" data-act="hmP" data-id="${m.id}">${h(m.name)}${w?` <span class="sub">${w}</span>`:''}</button>`).join('')}</div>`})}
Object.assign(PRO_ACT,{
  hmB(b){const x=HMB[b.dataset.k];if(x)x[2]()},
  hmT(b){const k=b.dataset.k;if(k==='@mem'){PRO_ACT_T('mem');return}hmGo(k)},
  hmP(b){const m=mem(b.dataset.id);if(!m)return;const s=sessOf(m.id)[0];closeM();
    if(HMP==='msg'){msgModal(m,s);return}
    if(HMP==='four'){if(!s){toast('아직 수업 기록이 없어요');return}PRO_ACT.fourO({dataset:{id:m.id,sid:s.id}});return}
    const a={mon:'monImg',ba:'baQuick',blog:'blogOpen'}[HMP];if(a&&A[a])A[a]({dataset:{id:m.id}});else if(a&&PRO_ACT[a])PRO_ACT[a]({dataset:{id:m.id}})},
  hmEdit(){HMP=hmList().slice();openM('✎ 홈 버튼 바꾸기',()=>`<div class="note">자주 쓰는 것을 누르세요. 누른 순서대로 놓이고 최대 8개예요.</div><div class="hmg" style="margin-top:8px">${Object.keys(HMB).map(k=>{const i=HMP.indexOf(k);return `<button class="hmb ${i>=0?'on':''}" data-act="hmE" data-k="${k}"><span class="hmi">${HMB[k][0]}</span><span>${HMB[k][1]}</span>${i>=0?`<b class="hmn">${i+1}</b>`:''}</button>`}).join('')}</div>
    <div class="row" style="margin-top:12px"><button class="btn o" data-act="hmE0">처음대로</button><div class="grow"></div><button class="btn" data-act="hmES">저장</button></div>`)},
  hmE(b){const k=b.dataset.k,i=HMP.indexOf(k);if(i>=0)HMP.splice(i,1);else{if(HMP.length>=8){toast('최대 8개예요. 하나를 먼저 빼 주세요');return}HMP.push(k)}render()},
  hmE0(){HMP=HMB_DEF.slice();render()},
  hmES(){if(!HMP.length){toast('하나 이상 골라 주세요');return}D.cfg=D.cfg||{};D.cfg.hmBtn=HMP.slice();save();closeM();render();toast('홈 버튼을 바꿨어요')}});
{const st=document.createElement('style');st.textContent=`.hmg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:12px}.hmb{position:relative;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 2px 10px;border:1px solid var(--ln);border-radius:14px;background:var(--c);color:var(--t);font:inherit;font-size:13px;font-weight:700;cursor:pointer;min-height:76px}.hmb:active{transform:scale(.96)}.hmb.on{background:var(--g);color:#fff;border-color:var(--g)}.hmi{font-size:26px;line-height:1}.hmn{position:absolute;top:4px;right:6px;min-width:20px;height:20px;padding:0 5px;border-radius:999px;background:var(--r);color:#fff;font-size:12px;line-height:20px}.hmt{padding:8px 2px;border-top:1px dashed rgba(0,0,0,.12);cursor:pointer;font-weight:600}.hmt:first-of-type{border-top:0}@media(min-width:700px){.hmg{grid-template-columns:repeat(8,1fr)}}`;document.head.appendChild(st)}

// AU: 센터 앱 스타일 · 탭 제목 · 📊 이번 달 숫자 · 🎯 오늘 할 일만 보기
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{const t=$('#ttl'),T=(TABS.find(x=>x[0]===D.ui.tab)||[])[2]||'수업노트',hs=$('#hsub');if(t)t.textContent=D.ui.tab==='cls'&&D.ui.sid?'수업 기록':T==='수업'?'수업 홈':T;
  if(hs&&!hs.textContent){const d=new Date();hs.textContent=`${d.getMonth()+1}월 ${d.getDate()}일(${'일월화수목금토'[d.getDay()]})`}}catch(e){}return r}}
function kpiCard(){if(!D.members.length)return '';const t=today(),m0=t.slice(0,8)+'01',dd=+t.slice(8,10),pm=new Date(+t.slice(0,4),+t.slice(5,7)-2,1),pm0=`${pm.getFullYear()}-${String(pm.getMonth()+1).padStart(2,'0')}-01`,pmE=pm0.slice(0,8)+String(dd).padStart(2,'0');
  const S=D.sessions.filter(s=>mem(s.mid)),n=S.filter(s=>s.date>=m0&&s.date<=t).length,np=S.filter(s=>s.date>=pm0&&s.date<=pmE).length,df=n-np;
  const A=attL(),ks=Object.keys(A).filter(k=>k>=m0&&k<=t+'|99');const dn=ks.filter(k=>A[k]==='done').length,ns=ks.filter(k=>A[k]==='noshow').length,cc=ks.filter(k=>A[k]==='cancel').length,rate=dn+ns?Math.round(dn*100/(dn+ns)):null;
  const g=num((D.cfg||{}).goalWeek),wk=S.filter(s=>s.date>=wkStart()&&s.date<=t).length,wp=g?Math.min(100,Math.round(wk*100/g)):0;
  let mr=0,pend=0;try{mr=missRec().length;pend=(calOn()?dayLessons(t):[]).filter(r=>r.st==='booked'&&r.start&&r.start<hhmm()).length}catch(e){}const miss=mr+pend;
  const act=D.members.filter(m=>!isLost(m)&&S.some(s=>s.mid===m.id&&daysSince(s.date)<=14)).length;
  return `<div class="card"><div class="nm">📊 이번 달 숫자</div><div class="kpis">
   <div class="kpi"><div class="t">이번 달 수업</div><div class="v">${n}<small>회</small></div><div class="s">지난달 같은 기간 ${np}회 · <b class="${df>=0?'up':'dn'}">${df>=0?'+':''}${df}</b></div></div>
   <div class="kpi ${rate==null?'':rate>=90?'good':rate<80?'w':''}"><div class="t">출석률</div><div class="v">${rate==null?'—':rate+'<small>%</small>'}</div>${rate==null?'<div class="s">출석·노쇼를 누르면 계산돼요</div>':`<div class="pbar"><i style="width:${rate}%"></i></div><div class="s">출석 ${dn} · 노쇼 ${ns}${cc?' · 취소 '+cc:''}</div>`}</div>
   <div class="kpi ${g&&wk<g?'w':''}"><div class="t">이번 주 수업</div><div class="v">${wk}${g?`<small> / ${g}회</small>`:'<small>회</small>'}</div>${g?`<div class="pbar"><i style="width:${wp}%"></i></div><div class="s">${wk>=g?'목표 달성 ✅':'목표까지 '+(g-wk)+'회'}</div>`:'<div class="s">설정 → 주간 수업 목표</div>'}</div>
   <div class="kpi ${miss?'bad':'good'}"><div class="t">관리 누락</div><div class="v">${miss}<small>건</small></div><div class="s">목표 0건${miss?` · 기록 ${mr} · 출결 ${pend}`:' ✅'}</div></div>
  </div><div class="sub" style="margin-top:8px">최근 14일 수업한 회원 ${act}명</div></div>`}
CLS_ORD.splice(CLS_ORD.indexOf('최근 수업'),0,'📊 이번 달 숫자');
const FOCUS=['🏠 오늘','📋 오늘 수업','💬 내일 수업','✏ 기록 안 한 수업','📅 오늘 수업 일정','수업 시작','✏ 운동 기록','🧾 오늘 수업 마무리','📅 다음 수업 안 잡은 회원'];
{const _q=quickRec;quickRec=function(){return _q.apply(this,arguments)+kpiCard()}}
{const _vc=vCls;vCls=function(){const r=_vc.apply(this,arguments);try{if(D.ui.sid||!D.ui.hmFocus)return r;const M=$('#main');let keepNext=false;[...M.children].forEach(c=>{if(keepNext){keepNext=false;return}const t=(((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3')||c)).innerText)||'').split('\n')[0].trim();const k=FOCUS.some(x=>t.startsWith(x));if(!k)c.style.display='none';else if(c.tagName==='H3')keepNext=true})}catch(e){}return r}}
{const _hc=homeCard;homeCard=function(){return _hc.apply(this,arguments).replace('<button class="mini" data-act="hmEdit">',`<button class="mini" data-act="hmFoc" style="margin-right:6px">${D.ui.hmFocus?'📋 전체 보기':'🎯 오늘 할 일만 보기'}</button><button class="mini" data-act="hmEdit">`)}}
PRO_ACT.hmFoc=function(){D.ui.hmFocus=!D.ui.hmFocus;save();render();toast(D.ui.hmFocus?'오늘 할 일만 보여요':'전체를 보여요')};

// AV: ➕ 신규 운동 대기열 · 언제든 바로 새 운동 넣기
const EXQ=()=>{D.fav.__exQ=D.fav.__exQ||[];return D.fav.__exQ};
{const _qu=queue;queue=function(){const L=_qu.apply(this,arguments),have=new Set(L.map(x=>x.n));const M=[];EXQ().forEach(n=>{if(!EXN[n]&&!have.has(n)){M.push({n,c:0,mq:1});have.add(n)}});return M.concat(L)}}
function exQAddTo(n,p){const d=ownDb();let at=-1;d.ex.forEach((x,i)=>{if(x.p===p)at=i});const e={p,n,c:'',w:'',v:'',t:[],x:[],e:'',a:'',f:false};at<0?d.ex.push(e):d.ex.splice(at+1,0,e);D.fav.__exQ=EXQ().filter(x=>x!==n);reindex()}
{const _ve=vEx;vEx=function(){const r=_ve.apply(this,arguments);try{const M=$('#main'),L=DB().lists,parts=L.parts.filter(p=>p!=='기타(직접입력)');let c=[...M.querySelectorAll('.card')].find(x=>(x.querySelector('.nm')||{}).innerText?.startsWith('➕ 신규 운동 대기열'));
  const form=`<div class="exqf" style="margin-top:10px;padding:10px;border:1px dashed var(--b);border-radius:12px;background:var(--bl)"><div class="nm" style="font-size:14px">✏️ 새 운동 바로 넣기</div><input id="exqN" placeholder="운동 이름 (예: 케이블 페이스풀)" style="margin-top:6px"><div class="row" style="margin-top:6px"><select id="exqP" class="grow">${opt(parts,(D.ui.ex||{}).p||'','부위 (모르면 비워 두기)')}</select><button class="btn" data-act="exqGo">넣기</button></div><div class="sub" style="margin-top:4px">부위를 고르면 바로 들어가요 · 비워 두면 아래에 남겨 두고 나중에 정해요</div><button class="btn s o w" style="margin-top:8px" data-act="exNew">✍️ 설명·주의점까지 자세히 적기</button></div>`;
  if(!c){M.querySelector('#exl')&&M.children[0]&&M.insertBefore(document.createRange().createContextualFragment(`<div class="card"><div class="nm">➕ 신규 운동 대기열 <span class="sub">0개</span></div>${form}</div>`),[...M.children].find(x=>x.querySelector&&x.querySelector('[data-inp=exq]'))||M.firstChild)}
  else{const nt=c.querySelector('.note');(nt||c.querySelector('.nm')).insertAdjacentHTML('afterend',form);
    c.querySelectorAll('[data-act=qAdd]').forEach(b=>{const n=b.dataset.n;if(EXQ().includes(n)){const s=b.parentElement.querySelector('.sub');if(s)s.textContent='직접 추가 · 부위 미정';b.insertAdjacentHTML('afterend',`<button class="mini d" data-act="exqDel" data-n="${h(n)}">✕</button>`)}})}
  if(D.ui.exqFocus){D.ui.exqFocus=0;const i=$('#exqN');if(i)setTimeout(()=>i.focus(),50)}}catch(e){}return r}}
Object.assign(PRO_ACT,{
  exqGo(){const n=(($('#exqN')||{}).value||'').trim(),p=($('#exqP')||{}).value||'';if(!n){toast('운동 이름을 적어 주세요');return}
    if(EXN[n]){toast('이미 운동DB에 있는 운동이에요');return}
    if(p){exQAddTo(n,p);save();D.ui.exqFocus=1;render();toast(`'${n}' → ${p}에 넣었어요`)}else{if(!EXQ().includes(n))EXQ().push(n);save();D.ui.exqFocus=1;render();toast(`'${n}' 넣었어요 · 부위는 아래에서 나중에`)}},
  exqDel(b){const n=b.dataset.n;D.fav.__exQ=EXQ().filter(x=>x!==n);save();render();toast('뺐어요')}});
PRO_ACT.qAdd=function(b){const n=b.dataset.n,sel=$$('select[data-qn]').find(s=>s.dataset.qn===n),p=sel?sel.value:'';if(!p){toast('넣을 부위를 골라 주세요.');return}exQAddTo(n,p);save();render();toast('운동DB에 넣었어요. 운동 탭에서 큐잉·태그를 채워 주세요.')};

// AW: 👉 오늘 먼저 할 일 접기 · 신규 운동 대기열 5개만
{const _hc=homeCard;homeCard=function(){const r=_hc.apply(this,arguments),m=r.match(/<div class="bx y" style="margin-top:8px"><b>👉 오늘 먼저 할 일<\/b>([\s\S]*)<\/div><\/div>$/);if(!m)return r;const n=(m[1].match(/data-act="hmT"/g)||[]).length;
  return r.slice(0,m.index)+`<details class="bx y hmtd" style="margin-top:8px"${D.ui.hmTd?' open':''}><summary data-act="hmTd"><b>👉 오늘 먼저 할 일</b> <b class="hmn" style="position:static;display:inline-block">${n}</b> <span class="sub">${D.ui.hmTd?'접기':'펼치기'}</span></summary>${m[1]}</details></div>`}}
PRO_ACT.hmTd=function(b){D.ui.hmTd=!D.ui.hmTd;setTimeout(()=>{const s=b.querySelector('.sub');if(s)s.textContent=D.ui.hmTd?'접기':'펼치기'},0)};
{const _ve=vEx;vEx=function(){const r=_ve.apply(this,arguments);try{const c=[...$('#main').querySelectorAll('.card')].find(x=>(x.querySelector('.nm')||{}).innerText?.startsWith('➕ 신규 운동 대기열'));if(!c)return r;c.classList.add('exqc');const R=[...c.querySelectorAll(':scope>.row')];if(D.ui.exqAll||R.length<=5)return r;
  R.slice(5).forEach(x=>x.style.display='none');R[4].insertAdjacentHTML('afterend',`<button class="btn s o w" style="margin-top:8px" data-act="exqAll">나머지 ${R.length-5}개 펼치기 ▾</button>`)}catch(e){}return r}}
PRO_ACT.exqAll=function(){D.ui.exqAll=1;render()};
{const st=document.createElement('style');st.textContent='.exqc>.row{border-top:1px solid var(--ln);padding-top:8px}.exqc>.row>.grow{flex-basis:100%;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.exqc>.row>select{flex:1;width:auto;min-width:0}.hmtd summary{list-style:none;cursor:pointer}.hmtd summary::-webkit-details-marker{display:none}.hmtd .hmn{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--r);color:#fff;font-size:12px;line-height:20px;text-align:center}';document.head.appendChild(st)}

// AX: 수업 탭 = 지금 할 일만 · 관리 카드는 회원 탭 위 접기 · 운동+루틴 한 탭
const MOVE=[['nxn','📅 다음 수업 안 잡은 회원',()=>nxNoneCard(),()=>{const n=nxNoneList().length;return n?n+'명':''}],
  ['kpi','📊 이번 달 숫자',()=>kpiCard(),()=>''],
  ['lk','🔮 오늘',()=>likelyCard(),()=>''],
  ['tr','📈 최근 6개월 추이',()=>trendCard(),()=>'']];
const mvTtl=c=>(((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3')||c)).innerText)||'').split('\n')[0].trim();
{const _vc=vCls;vCls=function(){const r=_vc.apply(this,arguments);try{if(D.ui.sid)return r;const M=$('#main'),C=[...M.children];
  C.forEach(c=>{const t=mvTtl(c);if(MOVE.some(x=>t.startsWith(x[1])))c.remove()});
  const hh=[...M.children].find(c=>c.tagName==='H3'&&mvTtl(c)==='최근 수업'),lc=hh&&hh.nextElementSibling;
  if(lc&&!D.ui.recAll){const L=[...lc.querySelectorAll(':scope>.li')];if(L.length>5){L.slice(5).forEach(x=>x.remove());lc.insertAdjacentHTML('beforeend',`<button class="btn s o w" style="margin-top:8px" data-act="recAll">최근 수업 ${L.length}건 모두 보기 ▾</button>`)}}}catch(e){}return r}}
PRO_ACT.recAll=function(){D.ui.recAll=1;render()};
{const _vm=vMem;vMem=function(){const r=_vm.apply(this,arguments);try{if(mem(D.ui.mview))return r;const M=$('#main'),hd=M.firstElementChild,mf=D.ui.mfo||{};
  const html=MOVE.map(([k,t,f,cnt])=>{let body='';try{body=f()||''}catch(e){}if(!body)return '';const n=cnt();return `<details class="card mfold" data-mf="${k}"${mf[k]?' open':''}><summary data-act="mfT" data-k="${k}"><span class="nm">${t.startsWith('🔮')?'🔮 오늘 올 것 같은 회원':t}</span>${n?` <b class="mfn">${n}</b>`:''}<span class="sub mfo">${mf[k]?'접기':'펼치기'}</span></summary>${body}</details>`}).join('');
  if(hd&&html)hd.insertAdjacentHTML('afterend',html)}catch(e){}return r}}
PRO_ACT.mfT=function(b){D.ui.mfo=D.ui.mfo||{};const k=b.dataset.k;D.ui.mfo[k]=!D.ui.mfo[k];setTimeout(()=>{const s=b.querySelector('.mfo');if(s)s.textContent=D.ui.mfo[k]?'접기':'펼치기'},0)};
// 홈 버튼·할 일에서 옮긴 칸으로 바로 가기
{const _g=hmGo;hmGo=function(t){const x=MOVE.find(x=>t.startsWith(x[1])||x[1].startsWith(t));if(!x)return _g.apply(this,arguments);D.ui.mfo=D.ui.mfo||{};D.ui.mfo[x[0]]=true;D.ui.tab='mem';D.ui.mview='';D.ui.sid='';render();
  setTimeout(()=>{const el=document.querySelector(`[data-mf="${x[0]}"]`);if(!el)return;const hd=document.querySelector('header');scrollTo({top:el.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0)-8,behavior:'smooth'});el.style.transition='box-shadow .3s';el.style.boxShadow='0 0 0 3px #2f8f5b';setTimeout(()=>{el.style.boxShadow=''},1500)},60)}}
// 📚 운동·루틴 한 탭
{const _nv=nav;nav=function(){const r=_nv.apply(this,arguments);try{const N=$('#nav'),ex=N.querySelector('[data-t=ex]'),rt=N.querySelector('[data-t=rt]');if(ex&&rt){ex.remove();const lib=D.ui.tab==='ex'||D.ui.tab==='rt';rt.dataset.t=lib?D.ui.tab:(D.ui.libLast||'ex');rt.className=lib?'on':'';rt.innerHTML='<i>📚</i>운동·루틴'}}catch(e){}return r}}
const libSeg=()=>`<div class="seg"><button class="${D.ui.tab==='ex'?'on':''}" data-act="libSw" data-t="ex">🔎 운동</button><button class="${D.ui.tab==='rt'?'on':''}" data-act="libSw" data-t="rt">📋 루틴</button></div>`;
{const _ve=vEx;vEx=function(){D.ui.libLast='ex';const r=_ve.apply(this,arguments);try{$('#main').insertAdjacentHTML('afterbegin',libSeg())}catch(e){}return r}}
{const _vr=vRt;vRt=function(){D.ui.libLast='rt';const r=_vr.apply(this,arguments);try{$('#main').insertAdjacentHTML('afterbegin',libSeg())}catch(e){}return r}}
PRO_ACT.libSw=function(b){D.ui.tab=b.dataset.t;render();scrollTo(0,0)};
{const st=document.createElement('style');st.textContent='.mfold>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:6px}.mfold>summary::-webkit-details-marker{display:none}.mfold>summary .mfo{margin-left:auto}.mfold>summary::before{content:"▸";color:var(--m)}.mfold[open]>summary::before{content:"▾"}.mfold[open]>summary{margin-bottom:8px}.mfold .card{box-shadow:none;border:0;padding:0;margin:0}.mfold .card>.nm:first-child{display:none}.mfn{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--r);color:#fff;font-size:12px;line-height:20px;text-align:center}.seg{display:flex;gap:4px;background:#e2e7ea;border-radius:14px;padding:4px;margin-bottom:12px}.seg button{flex:1;border:0;background:transparent;border-radius:10px;padding:10px 0;font:inherit;font-weight:700;color:var(--m);cursor:pointer}.seg button.on{background:#fff;color:var(--b);box-shadow:var(--sh)}';document.head.appendChild(st)}

// AY: 화면 확대·축소 막기 (iOS는 viewport 설정을 무시해서 제스처도 막음)
['gesturestart','gesturechange'].forEach(ev=>document.addEventListener(ev,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});

// AZ: 입력 중인 웜업·추가한 운동은 자동으로 접지 않기 (직접 ▴ 접기 눌렀을 때만)
{const keep=e=>{try{const el=e.target.closest&&e.target.closest('.it [data-o]');if(!el)return;if(el.closest('[data-act=wxT]'))return;const it=R[+el.dataset.o];const s=curS();if(it&&s&&s.items.includes(it)){WXO.add(it)}else if(it&&s){const own=s.items.find(x=>x===it||Object.values(x).includes(it));if(own)WXO.add(own)}}catch(_){}};
  document.addEventListener('pointerdown',keep,true);document.addEventListener('focusin',keep,true)}
{const _pk=picker;picker=function(sec,cb){const s=curS(),before=new Set(s?s.items:[]);return _pk.call(this,sec,function(){const r=cb.apply(this,arguments);try{const s2=curS();if(s2)s2.items.forEach(x=>{if(!before.has(x))WXO.add(x)})}catch(e){}return r})}}

// BA: 운동 고르기에서 바로 새 운동 넣기 (목록에 없으면 이름 그대로 기록 + 운동DB 추가)
{const _pl=pkList;pkList=function(){const r=_pl.apply(this,arguments);try{if(!PK||PK.p==='기타(직접입력)')return r;const none=/조건에 맞는 운동이 없어요/.test(r),q=(PK.q||'').trim(),open=PK.nw||(none&&q),L=DB().lists,parts=L.parts.filter(p=>p!=='기타(직접입력)'),dp=parts.includes(PK.p)?PK.p:'';
  const box=open?`<div class="card" style="border:1px dashed var(--b);background:var(--bl)"><div class="nm" style="font-size:14px">➕ 새 운동 넣기${none&&q?' <span class="sub">목록에 없어요</span>':''}</div><input id="pknN" placeholder="운동 이름" value="${h(q)}" style="margin-top:6px"><select id="pknP" style="margin-top:6px">${opt(parts,dp,'부위 (모르면 비워 두기)')}</select><button class="btn w" style="margin-top:8px" data-act="pknGo">이 운동으로 기록하기</button><div class="sub" style="margin-top:4px">부위를 고르면 운동DB에도 저장돼서 다음부터 목록에 나와요 · 비워 두면 운동 탭 대기열에 모여요</div></div>`
    :`<button class="btn s o w" style="margin-bottom:8px" data-act="pknO">➕ 목록에 없는 새 운동 넣기</button>`;
  return box+r}catch(e){return r}}}
Object.assign(PRO_ACT,{
  pknO(){PK.nw=1;const l=$('#pkl');if(l)l.innerHTML=pkList();const i=$('#pknN');if(i)i.focus()},
  pknGo(){const n=(($('#pknN')||{}).value||'').trim(),p=($('#pknP')||{}).value||'';if(!n){toast('운동 이름을 적어 주세요');return}const cb=PK.cb;
    if(EXN[n]){const e=EXN[n];closeM();cb(e.p,e.n);render();toast('이미 있는 운동이라 그대로 넣었어요');return}
    if(p){exQAddTo(n,p);save();closeM();cb(p,n);render();toast(`'${n}' 기록 · 운동DB(${p})에도 저장했어요`)}
    else{if(!EXQ().includes(n))EXQ().push(n);save();closeM();cb('기타(직접입력)',n);render();toast(`'${n}' 기록 · 부위는 나중에 운동 탭에서`)}}});

// BB: 🎥 영상 촬영 (앱 카메라 [사진 | 영상] 전환 · 이 기기에 저장 · 회원에게 보내기)
const VMAX=60;
const vidMime=()=>{try{for(const t of ['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'])if(window.MediaRecorder&&MediaRecorder.isTypeSupported(t))return t}catch(e){}return ''};
const vidOK=()=>!!window.MediaRecorder&&camOK();
const VURL={};
function hydrateV(){$$('video[data-vid]').forEach(v=>{if(v.src)return;const id=v.dataset.vid;if(VURL[id]){v.src=VURL[id];return}IDB.get(id).then(b=>{if(b&&b instanceof Blob){VURL[id]=URL.createObjectURL(b);v.src=VURL[id]}}).catch(()=>{})})}
function vidBox(s){const L=s.vid||[];if(!L.length)return '';return `<div class="card"><div class="nm" style="font-size:14px">🎥 영상 <span class="sub">${L.length}개 · 이 기기에만 저장</span></div>${L.map((x,i)=>`<div style="margin-top:8px"><video data-vid="${h(x.id)}" controls playsinline preload="metadata" style="width:100%;max-height:50vh;border-radius:10px;background:#000"></video><div class="row" style="margin-top:4px"><span class="sub grow">${x.n?h(x.n)+' · ':''}${x.d||0}초</span><button class="mini" data-act="vidShare" data-sid="${s.id}" data-i="${i}">📤 보내기·저장</button><button class="mini d" data-act="vidDel" data-sid="${s.id}" data-i="${i}">✕</button></div></div>`).join('')}<div class="sub" style="margin-top:6px">영상은 용량이 커서 구글 드라이브로 올리지 않아요. 남길 영상은 [📤 보내기·저장]으로 회원 카톡이나 휴대폰 갤러리에 저장해 주세요.</div></div>`}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const sec=$('#es_ph');if(sec){const t=sec.querySelector('span');if(t&&t.firstChild&&t.firstChild.nodeType===3)t.firstChild.textContent='📷 사진·영상 ';const card=sec.nextElementSibling;if(card)card.insertAdjacentHTML('afterend',vidBox(s));hydrateV()}}catch(e){}return r}}
{const _co=camOpen;camOpen=async function(){const p=_co.apply(this,arguments);try{const f0=MODAL&&MODAL.f;if(MODAL&&f0&&vidOK()){MODAL.f=()=>{let o=f0();const vm=D.ui.camMode==='v';o=`<div class="seg" style="margin-bottom:8px"><button class="${vm?'':'on'}" data-act="camMode" data-v="p">📷 사진</button><button class="${vm?'on':''}" data-act="camMode" data-v="v">🎥 영상</button></div>`+o;
    if(vm){const rec=CAM&&CAM.rec;o=o.replace(/<button class="btn" data-act="camShot"[^>]*>📷<\/button>/,`<button class="btn" data-act="camRec" style="width:76px;height:76px;border-radius:50%;font-size:${rec?'26px':'30px'};padding:0;background:${rec?'#fff':'#d92d20'};color:${rec?'#d92d20':'#fff'};border:4px solid #d92d20">${rec?'■':'●'}</button>`).replace(/<span class="sub grow" id="camN">[^<]*<\/span>/,`<span class="sub grow" id="camN">${rec?'🔴 녹화 중 0초':CAM&&CAM.vn?`✓ 영상 ${CAM.vn}개 저장`:'● 누르면 녹화 · ■ 누르면 저장 (최대 '+VMAX+'초)'}</span>`)}return o};$('#mb').innerHTML=MODAL.f()}}catch(e){}return p}}
Object.assign(PRO_ACT,{
  camMode(b){if(CAM&&CAM.rec){toast('녹화를 먼저 멈춰 주세요');return}D.ui.camMode=b.dataset.v;render()},
  camRec(){const c=CAM;if(!c||!c.st)return;if(c.rec){c.rec.stop();return}
    const mt=vidMime();let mr;try{mr=new MediaRecorder(c.st,Object.assign({videoBitsPerSecond:2500000},mt?{mimeType:mt}:{}))}catch(e){toast('이 휴대폰에선 앱 안 녹화가 안 돼요. 기본 카메라로 찍어 주세요');return}
    const ch=[],t0=Date.now();c.rec=mr;mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
    const tick=setInterval(()=>{const n=$('#camN'),sec=Math.round((Date.now()-t0)/1000);if(n)n.textContent=`🔴 녹화 중 ${sec}초`;if(sec>=VMAX&&mr.state==='recording')mr.stop()},500);
    mr.onstop=async()=>{clearInterval(tick);c.rec=null;const type=(mr.mimeType||mt||'video/webm').split(';')[0],bl=new Blob(ch,{type}),d=Math.round((Date.now()-t0)/1000);
      const s=c.P?D.sessions.find(x=>x.id===c.P.sid):(String(c.T||'').startsWith('s:')?D.sessions.find(x=>x.id===String(c.T).slice(2)):curS());
      if(!s||!bl.size){toast('영상을 저장할 수업을 못 찾았어요');render();return}
      const id='v_'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);try{await IDB.put(id,bl)}catch(e){toast('저장 공간이 부족해요');render();return}
      s.vid=(s.vid||[]).concat({id,n:c.P?c.P.n:'',d,t:type});c.vn=(c.vn||0)+1;save();render();toast(`🎥 영상 저장 (${d}초 · ${Math.round(bl.size/1048576*10)/10}MB)`)};
    mr.start(1000);render()},
  async vidShare(b){const s=D.sessions.find(x=>x.id===b.dataset.sid),x=s&&(s.vid||[])[+b.dataset.i];if(!x)return;const bl=await IDB.get(x.id);if(!bl){toast('영상 파일이 이 기기에 없어요');return}
    const m=mem(s.mid),ext=/mp4/.test(bl.type)?'mp4':'webm',nm=`${m?nmA(m):'회원'}_${s.date}${x.n?'_'+x.n:''}.${ext}`.replace(/[\\/:*?"<>|\s]+/g,'_'),f=new File([bl],nm,{type:bl.type});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:nm});return}}catch(e){if(e&&e.name==='AbortError')return}
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=nm;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);document.body.removeChild(a)},4000);toast('영상을 내려받았어요 (다운로드 폴더)')},
  async vidDel(b){const s=D.sessions.find(x=>x.id===b.dataset.sid),i=+b.dataset.i,x=s&&(s.vid||[])[i];if(!x||!confirm('이 영상을 지울까요? 되돌릴 수 없어요.'))return;try{await IDB.del(x.id)}catch(e){}if(VURL[x.id]){URL.revokeObjectURL(VURL[x.id]);delete VURL[x.id]}s.vid.splice(i,1);save();render();toast('영상을 지웠어요')}});
{const _cs=camStop;camStop=function(){try{if(CAM&&CAM.rec&&CAM.rec.state==='recording'){CAM.rec.onstop=null;CAM.rec.stop()}}catch(e){}return _cs.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{hydrateV()}catch(e){}return r}}
{const _sc=storCalc;storCalc=async function(){const r=await _sc.apply(this,arguments);try{let n=0,mb=0;for(const s of D.sessions)for(const x of (s.vid||[])){n++;try{const b=await IDB.get(x.id);if(b&&b.size)mb+=b.size/1048576}catch(e){}}if(n){const c=document.querySelector('#mb .card');if(c)c.insertAdjacentHTML('beforeend',kv('수업 영상 (이 기기만)',`${n}개 · ${fmt(mb,1)}MB`))}}catch(e){}return r}}

// BC: 수업 기록 화면 간소화 (본운동 카드 · 홈 과제 한 줄 · 수업 메모 접기)
const HWO=new WeakSet();
const objOf=el=>{const x=el&&el.querySelector('[data-o]');return x?R[+x.dataset.o]:null};
function slimMain(c){if(c.dataset.slim)return;c.dataset.slim=1;const hd=c.firstElementChild;if(!hd||!hd.querySelector('[data-act=wxT]'))return;
  // 1) 머리 버튼 → ⋯ 메뉴
  const hb=[...hd.querySelectorAll(':scope>button')].filter(b=>b.dataset.act!=='addAt');if(hb.length){const mn=document.createElement('div');mn.className='itmn';hb.forEach(b=>mn.appendChild(b));hd.insertAdjacentHTML('beforeend','<button class="mini itdot" data-act="itDot" aria-label="메뉴">⋯</button>');hd.after(mn)}{const ad=hd.querySelector(':scope>[data-act=addAt]');if(ad){ad.textContent='＋운동';ad.style.cssText='background:#e6f4f1;color:var(--b);font-weight:700';hd.insertBefore(ad,hd.querySelector('.itdot'))}}
  const q=s=>c.querySelector(s),row=f=>{const b=q(`.qk [data-act=pick][data-f="${f}"]`);return b?b.closest('.qk'):null};
  const rSet=row('set'),rReps=row('reps'),rRir=row('rir'),inp=q(':scope>.inp'),kgI=inp&&inp.querySelector('[data-f=kg]'),rpI=inp&&inp.querySelector('[data-f=reps]');
  const stepRow=[...c.querySelectorAll(':scope>.row')].find(r=>r.querySelector('[data-act=step]'));
  // 2) KG 한 줄 (입력 + ±)
  if(kgI&&rReps){const kr=document.createElement('div');kr.className='row qk kgr';kr.innerHTML=`<span class="sub">${(q=>q?barNm((curS().items[+q.dataset.i]||{}).n):'KG')(c.querySelector('[data-act=qKan]'))}</span>`;kgI.style.width='92px';kgI.style.flex='none';kr.appendChild(kgI);
    if(stepRow)stepRow.querySelectorAll('[data-act=step][data-f=kg],[data-act=qKan]').forEach(b=>kr.appendChild(b));(rSet||hd).after(kr);
    if(stepRow){const rc=rReps.querySelector('.chips')||rReps;stepRow.querySelectorAll('[data-act=step][data-f=reps]').forEach(b=>{b.classList.add('chip');rc.appendChild(b)})}
    if(rpI){const w=rpI.closest('.inp>div');if(w)w.style.display='none'}if(inp&&![...inp.children].some(x=>x.style.display!=='none'&&x.querySelector('input,select')))inp.style.display='none';
    kr.after(rReps);if(rRir)rReps.after(rRir)}
  // 3) 세트 −1 · +1 은 SET 줄 옆으로 (횟수와 같은 모양)
  if(rReps)rReps.classList.add('setr');
  if(stepRow){const p=stepRow.querySelector('[data-act=step][data-f=set]');if(p&&rSet){rSet.classList.add('setr');const rc=rSet.querySelector('.chips')||rSet,m1=p.cloneNode(true);m1.dataset.d='-1';m1.textContent='−1';p.textContent='+1';[m1,p].forEach(b=>{b.classList.add('chip');rc.appendChild(b)})}else if(p)p.remove();
    if(!stepRow.querySelector('button'))stepRow.remove()}
  // 4) 도구 버튼: 자주 쓰는 3개만, 나머지는 더보기
  const tr=[...c.querySelectorAll(':scope>.row')].find(r=>r.querySelector('[data-act=phIt],[data-act=exH]'));const mi=c.querySelector(':scope>div>input[data-f=memo]'),vb=tr&&tr.querySelector('[data-act=voice]');if(vb){const ph=tr.querySelector('[data-act=phIt]');vb.textContent='🎤 말로';if(ph)ph.after(vb)}
  if(tr){const keep=['voice','phIt','exH'],more=[...tr.querySelectorAll(':scope>button')].filter(b=>!keep.includes(b.dataset.act)&&!b.classList.contains('on'));
    if(more.length){const mb=document.createElement('div');mb.className='itmore';more.forEach(b=>mb.appendChild(b));tr.insertAdjacentHTML('beforeend',`<button class="mini" data-act="itMore">⋯ 더보기</button>`);tr.after(mb)}}}
function slimHw(sec){const cont=sec&&sec.nextElementSibling;if(!cont)return;
  [...cont.children].forEach(b=>{const hd=b.firstElementChild,del=hd&&hd.querySelector&&hd.querySelector('[data-act=hwDel]');if(!del||b.dataset.slim)return;b.dataset.slim=1;b.classList.add('hwi');
    const it=objOf(b.children[1]||b),on=[...b.querySelectorAll('.chip.on[data-act=pick]')].map(x=>{const f=x.dataset.f,t=x.innerText.trim();return f==='set'?t+'세트':f==='reps'?t+'회':t}).join(' · ');
    const open=!on||(it&&HWO.has(it));const g=hd.querySelector('.grow');if(g){g.dataset.act='hwT';g.style.cursor='pointer';if(it)g.dataset.o=R.indexOf(it)}
    if(!open){[...b.children].slice(1).forEach(x=>x.style.display='none');if(g)g.insertAdjacentHTML('beforeend',`<div class="sub">${h(on)} · ▾ 펼치기</div>`)}
    else if(on&&g)g.insertAdjacentHTML('beforeend','<div class="sub">▴ 접기</div>')})}
function slimMemo(sec){const cont=sec&&sec.nextElementSibling;if(!cont)return;cont.querySelectorAll('.fld').forEach(f=>{if(f.dataset.slim)return;f.dataset.slim=1;const ch=f.querySelector(':scope>.chips');
  if(ch&&ch.querySelector('[data-act=txQ]')){const d=document.createElement('details');d.className='qd';d.innerHTML='<summary>💡 예시 문구</summary>';f.insertBefore(d,ch);d.appendChild(ch)}
  const ta=f.querySelector('textarea[data-f=note]');if(ta&&!ta.value.trim()){const d=document.createElement('details');d.className='qd';const lb=f.querySelector('label');d.innerHTML=`<summary>${lb?h(lb.innerText):'일상 기록'} <span class="sub">(선택)</span></summary>`;[...f.childNodes].forEach(n=>{if(n!==lb)d.appendChild(n)});if(lb)lb.remove();f.appendChild(d)}})}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{$$('#main .it').forEach(c=>{if(c.querySelector('.qk')||c.querySelector('[data-act=phIt]'))slimMain(c)});slimHw($('#es_hw'));slimMemo($('#es_memo'))}catch(e){errLog&&errLog(e,'slim')}return r}}
document.addEventListener('pointerdown',e=>{try{const b=e.target.closest&&e.target.closest('.hwi');if(!b||e.target.closest('[data-act=hwT]'))return;const it=objOf(b.children[1]||b);if(it)HWO.add(it)}catch(_){}},true);
Object.assign(PRO_ACT,{
  itDot(b){const c=b.closest('.it'),m=c&&c.querySelector('.itmn');if(m)m.classList.toggle('on')},
  itMore(b){const c=b.closest('.it'),m=c&&c.querySelector('.itmore');if(m){m.classList.toggle('on');b.textContent=m.classList.contains('on')?'접기':'⋯ 더보기'}},
  hwT(b){const it=R[+b.dataset.o];if(!it)return;if(HWO.has(it))HWO.delete(it);else HWO.add(it);render()}});
{const st=document.createElement('style');st.textContent='.itdot{font-size:18px;line-height:1;padding:4px 12px}.itmn{display:none;gap:6px;flex-wrap:wrap;margin-top:8px;padding:8px;background:#f2f5f6;border-radius:12px}.itmn.on{display:flex}.itmore{display:none;gap:6px;flex-wrap:wrap;margin-top:6px}.itmore.on{display:flex}.it .qk{flex-wrap:nowrap;align-items:flex-start}.it .qk>.sub{width:40px;flex:none;padding-top:9px}.it .qk>.chips{flex:1}.kgr{align-items:center!important}.kgr>.sub{padding-top:0!important}.kgr input{text-align:center;font-weight:700}.kgr .mini{padding:8px 10px}.it .qk .chips .mini.chip{background:#f2f5f6}.qd>summary{cursor:pointer;font-size:13px;color:var(--m);margin:6px 0;font-weight:600}.qd[open]>summary{margin-bottom:6px}.hwi{border-top:1px solid var(--ln);padding-top:8px;margin-top:8px}';document.head.appendChild(st)}

// BD: 📷 앱 카메라 줌 (두 손가락 벌리기 · 1x/2x/3x 버튼) — 카메라가 지원하면 진짜 광학·센서 줌, 아니면 화면 확대 + 사진 자르기
let CAMZ={z:1,min:1,max:4,hw:false};
function camZInit(tries){const c=CAM;if(!c)return;if(!c.st){if((tries||0)<40)setTimeout(()=>camZInit((tries||0)+1),150);return}
  try{const tr=c.st.getVideoTracks()[0],cp=tr&&tr.getCapabilities?tr.getCapabilities():{};if(cp&&cp.zoom&&cp.zoom.max>1){CAMZ={z:(tr.getSettings().zoom)||cp.zoom.min||1,min:cp.zoom.min||1,max:Math.min(cp.zoom.max,10),hw:true}}else CAMZ={z:1,min:1,max:4,hw:false}}catch(e){CAMZ={z:1,min:1,max:4,hw:false}}
  camZUi()}
function camZSet(z){if(!CAM||!CAM.st)return;z=Math.max(CAMZ.min,Math.min(CAMZ.max,Math.round(z*10)/10));CAMZ.z=z;
  if(CAMZ.hw){try{CAM.st.getVideoTracks()[0].applyConstraints({advanced:[{zoom:z}]}).catch(()=>{})}catch(e){}}camZApply();camZUi()}
function camZApply(){const v=$('#camV');if(v)v.style.transform=CAMZ.hw||CAMZ.z<=1?'':`scale(${CAMZ.z})`}
function camZUi(){const box=$('#camZ');if(!box)return;const st=[1,2,3,5].filter(x=>x>=CAMZ.min&&x<=CAMZ.max);
  box.innerHTML=st.map(x=>`<button class="${Math.abs(CAMZ.z-x)<.05?'on':''}" data-act="camZ" data-v="${x}">${x}x</button>`).join('')+(st.some(x=>Math.abs(CAMZ.z-x)<.05)?'':`<span>${CAMZ.z}x</span>`)}
{const _co=camOpen;camOpen=async function(){CAMZ={z:1,min:1,max:4,hw:false};const p=_co.apply(this,arguments);try{if(MODAL&&MODAL.f){const f0=MODAL.f;MODAL.f=()=>f0().replace('<div id="camF"','<div id="camZ"></div><div id="camF"');$('#mb').innerHTML=MODAL.f()}camZInit(0)}catch(e){}return p}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(CAM&&$('#camV')){camZApply();camZUi()}}catch(e){}return r}}
PRO_ACT.camZ=function(b){camZSet(+b.dataset.v)};
// 두 손가락 벌리기 = 줌
{let d0=0,z0=1;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  document.addEventListener('touchstart',e=>{if(!CAM||!e.target.closest||!e.target.closest('#mb'))return;if(e.touches.length===2&&e.target.closest('#camV,#camZ,#camF')){d0=dist(e.touches);z0=CAMZ.z}},{passive:true});
  document.addEventListener('touchmove',e=>{if(!CAM||!d0||e.touches.length!==2)return;e.preventDefault();camZSet(z0*dist(e.touches)/d0)},{passive:false});
  document.addEventListener('touchend',e=>{if(e.touches.length<2)d0=0},{passive:true})}
// 화면 확대 방식일 때 사진은 가운데를 잘라 저장
{const _sh=PRO_ACT.camShot;PRO_ACT.camShot=function(){if(CAMZ.hw||CAMZ.z<=1)return _sh.apply(this,arguments);const P=CanvasRenderingContext2D.prototype,od=P.drawImage,z=CAMZ.z;
  P.drawImage=function(img,x,y){if(img&&img.id==='camV'&&arguments.length===3){const w=img.videoWidth,h=img.videoHeight,cw=w/z,ch=h/z;return od.call(this,img,(w-cw)/2,(h-ch)/2,cw,ch,0,0,w,h)}return od.apply(this,arguments)};
  try{return _sh.apply(this,arguments)}finally{P.drawImage=od}}}
{const st=document.createElement('style');st.textContent='#camV{transition:transform .08s;transform-origin:center}#camZ{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:6px;z-index:2;background:rgba(0,0,0,.35);padding:4px;border-radius:999px}#camZ button{border:0;border-radius:999px;min-width:40px;height:34px;background:rgba(255,255,255,.2);color:#fff;font:inherit;font-weight:800;font-size:13px}#camZ button.on{background:#ffd84d;color:#000}#camZ span{color:#ffd84d;font-weight:800;align-self:center;padding:0 8px}';document.head.appendChild(st)}

// BE: 수업 기록이 있으면 그날 수업을 자동 '출석' (오늘부터만 · 되돌린 건 건드리지 않음 · 센터 앱이 이미 완료로 본 건 그대로)
const ATT_AUTO_FROM='2026-12-23';
{const _dl=dayLessons;dayLessons=function(d){const rows=_dl.apply(this,arguments);try{if(d<ATT_AUTO_FROM||d>today())return rows;let ch=false;
  rows.forEach(r=>{const k=attKey(r.d,r.start,r.m.id);if(r.st!=='booked'||!r.rec||attL()[k]||attX()[k]||(r.cl&&r.cl.state==='done'))return;
    const n=rows.filter(x=>x.m.id===r.m.id).length,ns=sameDay(r.m.id,d).length;if(n>ns)return; // 같은 날 수업이 기록 수보다 많으면 어느 쪽인지 몰라서 건너뜀
    attL()[k]='done';r.st='done';r.auto=1;ch=true});if(ch){dirty();save()}}catch(e){}return rows}}

// BF: 대기열 정리 도우미 — 비슷한 운동DB 이름 찾아 한 번에 합치기 (기록·루틴의 이름을 DB 운동으로 바꾸고 별칭으로 남김)
const exNorm=s=>String(s||'').toLowerCase().replace(/[\s·\-_()\[\]/.,+]/g,'');
function exSim(a,b){a=exNorm(a);b=exNorm(b);if(!a||!b)return 0;if(a===b)return 1;if(a.length>=2&&b.length>=2&&(a.includes(b)||b.includes(a)))return .85*Math.min(a.length,b.length)/Math.max(a.length,b.length)+.15;
  const bg=s=>{const o=[];for(let i=0;i<s.length-1;i++)o.push(s.slice(i,i+2));return o},A=bg(a),B=bg(b);if(!A.length||!B.length)return 0;let hit=0;const pool=B.slice();A.forEach(x=>{const i=pool.indexOf(x);if(i>=0){hit++;pool.splice(i,1)}});return 2*hit/(A.length+B.length)}
function exLike(n){const L=[];DB().ex.forEach(e=>{const s=Math.max(exSim(n,e.n),...String(e.a||'').split(/[,·/]/).filter(Boolean).map(a=>exSim(n,a)));if(s>=.55)L.push([s,e])});return L.sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1])}
function exMerge(qn,e){let n=0;D.sessions.forEach(s=>{(s.items||[]).forEach(it=>{if(it.n===qn&&(it.p==='기타(직접입력)'||!EXN[qn])){it.p=e.p;it.n=e.n;n++}});(s.hw||[]).forEach(it=>{if(it.n===qn){it.p=e.p;it.n=e.n}});try{phRen(s,qn,e.n)}catch(_){}});
  try{ownDb().routines.forEach(r=>(r.items||[]).forEach(it=>{if(it.n===qn){it.p=e.p;it.n=e.n}}))}catch(_){}
  const d=ownDb(),de=d.ex.find(x=>x.p===e.p&&x.n===e.n);if(de){const al=String(de.a||'').split(/[,·]/).map(x=>x.trim()).filter(Boolean);if(!al.includes(qn))de.a=al.concat(qn).join(', ')}
  D.fav.__exQ=EXQ().filter(x=>x!==qn);reindex();dirty();save();return n}
{const _ve=vEx;vEx=function(){const r=_ve.apply(this,arguments);try{const c=$('#main .exqc');if(!c)return r;c.querySelectorAll(':scope>.row').forEach(row=>{if(row.style.display==='none')return;const b=row.querySelector('[data-act=qAdd]');if(!b)return;const qn=b.dataset.n;if(/[+&]/.test(qn))return;const L=exLike(qn);if(!L.length)return;
  row.insertAdjacentHTML('beforeend',`<div class="sub" style="flex-basis:100%">비슷한 운동: ${L.map(e=>`<button class="chip" style="margin:2px" data-act="exMg" data-q="${h(qn)}" data-k="${h(e.p+'|'+e.n)}">≈ ${h(e.n)} <span class="sub">${h(e.p)}</span> → 합치기</button>`).join('')}</div>`)});
  const all=c.querySelectorAll('[data-act=exMg]').length;if(all){const nm=c.querySelector('.nm');if(nm)nm.insertAdjacentHTML('beforeend',` <span class="bdg y">합칠 후보 있음</span>`)}}catch(e){}return r}}
PRO_ACT.exMg=function(b){const qn=b.dataset.q,e=EX[b.dataset.k];if(!e)return;if(!confirm(`'${qn}' 기록을 모두 '${e.n}'(${e.p})로 합칠까요?\n'${qn}'는 별칭으로 남아서 검색하면 나와요.`))return;const n=exMerge(qn,e);render();toast(`${n}건을 '${e.n}'로 합쳤어요`)};

// BG: 대기열의 슈퍼세트 조합(A+B)은 세트 부위를 추천해서 한 번에 넣기
const SETKW={low:/스쿼트|런지|레그|힙|데드|덩키|스텝업|사이드워크|어덕|어브덕|브릿지|카프|스퀏|굿모닝/,pc:/벤치|인클라인|플라이|푸시업|로우|풀업|친업|랫|풀다운|체스트|딥스/,sa:/숄더|레터럴|트라이셉|삼두|이두|컬|암|레그레이즈|플랭크|크런치|코어|페이스풀|슈러그/};
const exParts=n=>{const e=EXN[n]||exLike(n)[0];if(e)return e.p;const s=exNorm(n);if(SETKW.sa.test(s)&&!SETKW.pc.test(s)&&!/레그컬|레그익/.test(s))return '어깨';if(SETKW.pc.test(s))return '가슴';if(SETKW.low.test(s))return '하체전면';return ''};
function setGuess(n){const parts=cmSplit(n);if(parts.length<2)return '';const L=DB().lists.parts,f=t=>L.find(p=>p.startsWith(t))||'';
  if(parts.length>=4)return f('자이언트');if(parts.length===3)return f('트라이세트');
  const g=parts.map(cmGrp),c=x=>g.filter(y=>y===x).length;if(c('하')===2)return f('하체 세트');if(c('하')&&c('코'))return f('하체·복부');if(c('하'))return f('상체+하체')||f('하체 세트');
  return c('밀')===2||(c('밀')&&c('어'))?f('상체 세트(가슴'):f('상체 세트(어깨')}
{const _ve=vEx;vEx=function(){const r=_ve.apply(this,arguments);try{const c=$('#main .exqc');if(!c)return r;let n=0;
  c.querySelectorAll(':scope>.row').forEach(row=>{const b=row.querySelector('[data-act=qAdd]');if(!b)return;const g=setGuess(b.dataset.n);if(!g)return;n++;const sel=row.querySelector('select[data-qn]');if(sel&&!sel.value)sel.value=g;
    if(row.style.display!=='none'&&!row.querySelector('[data-act=exMg]'))row.insertAdjacentHTML('beforeend',`<div class="sub" style="flex-basis:100%">📦 슈퍼세트로 보여요 → <b>${h(g)}</b> 추천 (부위 칸에 미리 골라 뒀어요)</div>`)});
  if(n)c.querySelector('.exqf').insertAdjacentHTML('afterend',`<button class="btn s w" style="margin-top:8px" data-act="exSetAll">📦 슈퍼세트 ${n}개 추천 부위로 한 번에 넣기</button>`)}catch(e){}return r}}
PRO_ACT.exSetAll=function(){const L=setQ().map(q=>[q.n,setGuess(q.n)]).filter(x=>x[1]);if(!L.length)return;if(!confirm(`슈퍼세트 ${L.length}개를 추천 부위로 운동DB에 넣을까요?\n(넣은 뒤 운동 탭에서 부위를 바꿀 수 있어요)`))return;L.forEach(([n,p])=>exQAddTo(n,p));dirty();save();render();toast(`${L.length}개를 운동DB에 넣었어요`)};

// BH: ☁ 고른 영상만 구글 드라이브에 올리기 · 다른 기기에서 받기 (스크립트 v4 필요, 4MB씩 나눠 올림)
const VCH=4*1024*1024;let VBUSY='';
const b64Of=bl=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(bl)});
const vidFind=(sid,i)=>{const s=D.sessions.find(x=>x.id===sid);return [s,s&&(s.vid||[])[+i]]};
function vidCloud(s,x,i){if(!syncOn())return '';if(VBUSY===x.id)return `<span class="sub">☁ 올리는 중…</span>`;if(x.up)return `<span class="sub">☁ 드라이브에 있음</span>`;return `<button class="mini" data-act="vidUp" data-sid="${s.id}" data-i="${i}">☁ 드라이브</button>`}
{const _vb=vidBox;vidBox=function(s){let r=_vb.apply(this,arguments);try{(s.vid||[]).forEach((x,i)=>{r=r.replace(new RegExp(`(<button class="mini d" data-act="vidDel" data-sid="${s.id}" data-i="${i}">)`),vidCloud(s,x,i)+'$1')});
  r=r.replace('영상은 용량이 커서 구글 드라이브로 올리지 않아요. 남길 영상은 [📤 보내기·저장]으로 회원 카톡이나 휴대폰 갤러리에 저장해 주세요.',syncOn()?'영상은 자동으로 올라가지 않아요. 남길 영상만 [☁ 드라이브]를 누르면 다른 기기에서도 볼 수 있어요 (와이파이 권장).':'영상은 이 기기에만 있어요. 남길 영상은 [📤 보내기·저장]으로 카톡·갤러리에 저장해 주세요.')}catch(e){}return r}}
// 이 기기에 없는 영상: 받기 버튼
{const _hv=hydrateV;hydrateV=function(){_hv.apply(this,arguments);try{$$('video[data-vid]').forEach(v=>{if(v.dataset.chk)return;v.dataset.chk=1;const id=v.dataset.vid;IDB.get(id).then(b=>{if(b)return;let x=null,sid='';D.sessions.some(s=>(s.vid||[]).some(y=>{if(y.id===id){x=y;sid=s.id;return true}}));
  v.style.display='none';v.insertAdjacentHTML('afterend',x&&x.up?`<button class="btn o w" data-act="vidDown" data-sid="${sid}" data-id="${id}">☁ 드라이브에서 영상 받기 (${x.mb||'?'}MB)</button>`:`<div class="bx">이 영상은 찍은 기기에만 있어요.</div>`)}).catch(()=>{})})}catch(e){}}}
Object.assign(PRO_ACT,{
  async vidUp(b){const [s,x]=vidFind(b.dataset.sid,b.dataset.i);if(!x||VBUSY)return;
    if(!(SY.v>=4)){openM('☁ 영상 드라이브 보관',()=>`<div class="note">영상을 드라이브에 올리려면 연동 스크립트를 <b>한 번만</b> 새 버전으로 바꿔야 해요. (PC에서 5분 · 주소와 연결 코드는 그대로)</div><div class="card"><ol style="margin:0;padding-left:18px;line-height:1.9"><li>수업노트 ⚙️ 설정 → <b>PC·핸드폰 연동</b> → <b>[스크립트 다시 복사]</b></li><li>PC에서 script.google.com → 수업노트 프로젝트 열기 → 코드 전체 지우고 붙여넣기 → 저장</li><li><b>배포 → 배포 관리</b> → 연필(수정) → 버전 <b>새 버전</b> → 배포</li><li>수업노트에서 <b>[지금 동기화]</b> → 다시 ☁ 누르기</li></ol></div><div class="sub">센터 앱이 읽는 부분은 그대로라 센터 앱은 영향 없어요.</div>`);return}
    const bl=await IDB.get(x.id);if(!bl){toast('이 기기에 영상 파일이 없어요');return}const n=Math.ceil(bl.size/VCH);VBUSY=x.id;render();
    try{for(let i=0;i<n;i++){setSync(`☁ 영상 올리는 중 ${i+1}/${n}`);const d=await b64Of(bl.slice(i*VCH,(i+1)*VCH));const r=await api({action:'phvput',id:x.id,i,data:d});if(!r||!r.ok)throw new Error((r&&r.error)||'fail')}
      x.up=n;x.mb=Math.round(bl.size/1048576*10)/10;x.t=bl.type||x.t;dirty();save();setSync('☁ 동기화됨 '+hhmm());toast(`☁ 영상을 드라이브에 올렸어요 (${x.mb}MB)`)}
    catch(e){setSync('⚠ 영상 올리기 실패');toast('영상 올리기에 실패했어요. 와이파이에서 다시 눌러 주세요')}VBUSY='';render()},
  async vidDown(b){const id=b.dataset.id;let x=null;D.sessions.some(s=>(s.vid||[]).some(y=>{if(y.id===id){x=y;return true}}));if(!x||!x.up||VBUSY)return;VBUSY=id;b.disabled=true;
    try{const parts=[];for(let i=0;i<x.up;i++){b.textContent=`☁ 받는 중 ${i+1}/${x.up}`;const r=await api({action:'phvget',id,i});if(!r||!r.ok||!r.data)throw new Error('fail');const bin=atob(r.data),u=new Uint8Array(bin.length);for(let k=0;k<bin.length;k++)u[k]=bin.charCodeAt(k);parts.push(u)}
      await IDB.put(id,new Blob(parts,{type:x.t||'video/mp4'}));toast('영상을 받았어요')}catch(e){toast('영상 받기에 실패했어요')}VBUSY='';render()}});
{const _vd=PRO_ACT.vidDel;PRO_ACT.vidDel=async function(b){const [s,x]=vidFind(b.dataset.sid,b.dataset.i);const up=x&&x.up,id=x&&x.id;const before=s?(s.vid||[]).length:0;await _vd.apply(this,arguments);try{if(up&&s&&(s.vid||[]).length<before)api({action:'phvdel',id}).catch(()=>{})}catch(e){}}}

// BI: 🔁 재등록 근거 카드 — 잔여 3회 이하 회원에게 운동 성과 근거를 한 장으로 (결제·만기 안내는 센터 앱)
const remOf=m=>{const c=cm(m);if(c&&c.rem!=null)return +c.rem;const r=remain(m);return r==null?null:+r};
function attRate(m,from){const A=attL();let dn=0,ns=0;Object.keys(A).forEach(k=>{const p=k.split('|');if(p[2]!==m.id||(from&&p[0]<from))return;if(A[k]==='done')dn++;else if(A[k]==='noshow')ns++});return dn+ns?{r:Math.round(dn*100/(dn+ns)),dn,ns}:null}
function rrList(){return D.members.filter(m=>{if(isLost(m)||isHold(m))return false;const r=remOf(m);return r!=null&&r<=3&&r>=0&&sessAsc(m.id).length>=4}).sort((a,b)=>remOf(a)-remOf(b))}
function rrFacts(m){const R=report(m);if(!R.n)return null;const from=dAdd(today(),-90),at=attRate(m,R.from>from?R.from:from),f=[];
  f.push(`${R.weeks}주간 ${R.n}회 운동${R.d30?` (최근 30일 ${R.d30}회)`:''}`);
  if(R.p0!=null&&R.p1!=null&&R.pd>0)f.push(`불편감 점수 ${fmt(R.p0,1)} → ${fmt(R.p1,1)}`);
  (R.top||[]).filter(t=>t.k0!=null&&t.k1!=null&&t.k1>t.k0).slice(0,3).forEach(t=>f.push(`${t.n} ${fmt(t.k0,1)}kg → ${fmt(t.k1,1)}kg`));
  if(R.imp&&R.imp.length)f.push(`재평가 ${R.imp.length}개 항목 개선`);if(at)f.push(`출석률 ${at.r}% (출석 ${at.dn}${at.ns?' · 노쇼 '+at.ns:''})`);if(R.hw!=null)f.push(`홈 과제 수행률 ${pct(R.hw)}`);
  return {R,f,at}}
function rrConsult(m){const x=rrFacts(m);if(!x)return '';const nm=nmA(m);return `[${nm} 회원님 운동 기록 정리]\n${x.f.map(t=>'· '+t).join('\n')}\n\n다음 목표: ${m.goal?m.goal+' 이어가기':'지금 흐름 유지하며 한 단계 올리기'}\n※ 기록 기준 수치이며 개인차가 있어요.`}
function rrCard(m){const x=rrFacts(m);if(!x)return '';const r=remOf(m);return `<div class="rrc"><div class="row"><div class="grow"><b>${h(m.name)}</b> <span class="bdg ${r<=1?'r':'y'}" style="margin:0">남은 ${r}회</span></div></div><ul style="margin:6px 0 0;padding-left:18px;font-size:13px;line-height:1.7">${x.f.slice(0,5).map(t=>`<li>${h(t)}</li>`).join('')}</ul>
  <div class="row" style="margin-top:6px;gap:6px"><button class="mini" data-act="rrCopy" data-id="${m.id}">📋 상담 요약 복사</button><button class="mini" data-act="rrRep" data-id="${m.id}">📈 성과 리포트</button><button class="mini" data-act="repImg" data-id="${m.id}">📷 카톡 이미지</button><button class="mini" data-act="planOpen" data-id="${m.id}">🗺 다음 12주</button></div></div>`}
function rrBox(){const L=rrList();if(!L.length)return '';return `<div class="card"><div class="nm">🔁 재등록 근거</div><div class="sub">남은 횟수 3회 이하 · 상담 때 보여 줄 운동 성과예요 (결제·만기 안내는 센터 앱)</div>${L.map(rrCard).join('')}</div>`}
MOVE.splice(1,0,['rr','🔁 재등록 근거',()=>rrBox(),()=>{const n=rrList().length;return n?n+'명':''}]);
// 회원 요약 맨 위에도 (해당 회원만)
{const _md=vMemD;vMemD=function(m){const r=_md.apply(this,arguments);try{if((D.ui.msub||'sum')!=='sum'||!rrList().includes(m))return r;const M=$('#main'),first=M.querySelector('.card');const html=`<div class="card" style="border:2px solid #f2d79b;background:#fffaf0"><div class="nm">🔁 재등록 근거</div>${rrCard(m)}</div>`;if(first)first.insertAdjacentHTML('beforebegin',html);else M.insertAdjacentHTML('afterbegin',html)}catch(e){}return r}}
PRO_ACT.rrCopy=function(b){const m=mem(b.dataset.id);if(!m)return;const t=rrConsult(m);try{navigator.clipboard.writeText(t).then(()=>toast('상담 요약을 복사했어요'),()=>{prompt('복사해 주세요',t)})}catch(e){prompt('복사해 주세요',t)}};
{const st=document.createElement('style');st.textContent='.rrc{border-top:1px solid var(--ln);padding:10px 0 4px;margin-top:8px}.rrc:first-of-type{border-top:0}';document.head.appendChild(st)}

// BJ: 📱→📟 태블릿 2단 화면 (가로 900px 이상) — 회원 상세: 왼쪽 회원 목록 · 수업 기록: 왼쪽 지난 수업 + 오늘 수업 목록
const isWide=()=>innerWidth>=900&&D.ui.wide!==0;
function sideMem(){const cur=D.ui.mview,q=(D.ui.sideQ||'').trim();const L=D.members.filter(m=>!isLost(m)&&(!q||m.name.includes(q)));
  return `<div class="nm">👥 회원</div><input id="sideQ" placeholder="이름 찾기" value="${h(q)}" style="margin:6px 0">${L.map(m=>{const r=remOf(m);return `<div class="sli${m.id===cur?' on':''}" data-act="memOpen" data-id="${m.id}"><span class="grow">${h(m.name)}</span>${r!=null?`<span class="sub">${r}회</span>`:''}</div>`}).join('')}`}
function sideSess(s){const m=mem(s.mid),a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id),pv=i>0?a[i-1]:(i<0?a[a.length-1]:null);
  const tl=dayLessons(s.date||today()),pc=m&&s.date===today()?pvCard(m):'';let o=pc+`<div class="nm"${pc?' style="margin-top:14px"':''}>📅 ${md(s.date||today())} 수업</div>${tl.length?tl.map(r=>{const ss=sameDay(r.m.id,s.date||today())[0];return `<div class="sli${r.m.id===s.mid?' on':''}" ${ss?`data-act="open" data-id="${ss.id}"`:`data-act="memOpen" data-id="${r.m.id}"`}><span class="grow">${h(r.start)} ${h(r.m.name)}</span><span class="sub">${r.st==='done'?'✔':r.st==='noshow'?'노쇼':r.st==='cancel'?'취소':ss?'기록':''}</span></div>`}).join(''):'<div class="sub">캘린더 수업 없음</div>'}`;
  if(pc)return o;if(pv){o+=`<div class="nm" style="margin-top:14px">⏪ 지난 수업 ${md(pv.date)}</div><div class="sub">${h(pv.routine||'')}${pv.pre?` · 불편감 ${h(pv.pre)}${nE(pv.post)?'점':'→'+h(pv.post)}`:''}</div>`+
    (pv.items||[]).filter(it=>it.n).map(it=>`<div class="spv"><b>${h(it.n)}</b> <span class="sub">${[kgW(it.kg,it.n),it.reps?it.reps+'회':'',it.t||'',it.set?it.set+'세트':''].filter(Boolean).join(' · ')}</span>${it.memo?`<div class="sub">${h(it.memo)}</div>`:''}</div>`).join('')+(pv.note?`<div class="note">📝 ${h(pv.note)}</div>`:'')}
  else o+=`<div class="note" style="margin-top:14px">${h(m?m.name:'')} 회원의 첫 수업이에요.</div>`;return o}
function sideApply(){const M=$('#main');document.body.classList.remove('two');const old=$('#side');if(old)old.remove();if(!isWide())return;let html='';
  if(D.ui.tab==='mem'&&mem(D.ui.mview))html=sideMem();else if(D.ui.tab==='cls'&&D.ui.sid&&curS())html=sideSess(curS());if(!html)return;
  document.body.classList.add('two');const a=document.createElement('aside');a.id='side';a.className='card';a.innerHTML=html;M.prepend(a);
  const sq=$('#sideQ');if(sq)sq.oninput=()=>{D.ui.sideQ=sq.value;const p=sq.selectionStart;sideApply();const n=$('#sideQ');if(n){n.focus();n.setSelectionRange(p,p)}};
  const on=a.querySelector('.sli.on');if(on&&on.scrollIntoView)try{on.scrollIntoView({block:'nearest'})}catch(e){}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{sideApply()}catch(e){}return r}}
{let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{try{sideApply()}catch(e){}},200)})}
{const st=document.createElement('style');st.textContent=`@media(min-width:900px){body.two main{max-width:1180px;display:grid;grid-template-columns:290px minmax(0,1fr);column-gap:14px;align-items:start}
body.two main>*{grid-column:2}body.two main>#side{grid-column:1;grid-row:1/span 400;position:sticky;top:8px;max-height:calc(100vh - 110px);overflow:auto;margin:0}
#side .sli{display:flex;gap:6px;padding:9px 8px;border-radius:10px;cursor:pointer;font-size:14px}#side .sli:hover{background:#f1f5f4}#side .sli.on{background:#e6f4f1;font-weight:700;color:var(--b)}
#side .spv{padding:6px 2px;border-bottom:1px solid var(--ln);font-size:13px}}`;document.head.appendChild(st)}

// BK: 접힌 웜업·쿨다운 카드에도 📷 (펼치지 않고 바로 촬영)
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{const s=D.ui.tab==='cls'&&curS();if(s)$$('#main .it [data-act=wxT]').forEach(t=>{const c=t.closest('.it'),ix=+t.dataset.i,it=s.items[ix];if(!c||!it||!it.n||it.sec==='본운동'||it.sec==='홈과제'||c.querySelector('[data-act=phIt]'))return;
  const ch=t.parentElement.querySelector('.chips');if(!ch)return;const n=phnCnt(s,it.n);ch.insertAdjacentHTML('afterbegin',`<button class="chip" data-act="phIt" data-i="${ix}" style="background:#e6f1ff">📷${n?' '+n:''}</button>`)})}catch(e){}return r}}

// BL: 수업 기록 화면 정리 2차 — 과제 추천·메모·사진 안내·맨 아래 버튼을 접어서 길이 줄이기 (기능은 그대로)
function foldBox(el,key,label){if(!el||el.closest('details.fb'))return;const d=document.createElement('details');d.className='qd fb';d.dataset.fb=key;if((D.ui.fbo||{})[key])d.open=true;d.innerHTML=`<summary>${label}</summary>`;el.before(d);d.appendChild(el);
  d.addEventListener('toggle',()=>{D.ui.fbo=D.ui.fbo||{};D.ui.fbo[key]=d.open?1:0})}
function slim2(s){const M=$('#main');if(!M)return;
  // 3) 자주 낸 과제 접기
  M.querySelectorAll('label').forEach(l=>{if(l.textContent.startsWith('자주 낸 과제')){const box=l.parentElement,n=box.querySelectorAll('[data-act=hwFavAdd]').length;l.style.display='none';foldBox(box,'hwfav',`⭐ 자주 낸 과제 ${n}개 <span class="sub">누르면 바로 추가</span>`)}});
  // 4) 메모: 비어 있는 '오늘 좋았던 점'·'회원이 한 말'은 접기
  const g=M.querySelector('textarea[data-f=good]');if(g&&!String(s.good||'').trim()){const f=g.closest('.fld');if(f){const lb=f.querySelector(':scope>label');if(lb)lb.style.display='none';foldBox(f,'good','😊 오늘 좋았던 점 <span class="sub">(선택 · 수업 정리 메시지에 들어가요)</span>')}}
  const sy=M.querySelector('input[data-f=say]');if(sy&&!String(s.say||'').trim()){const f=sy.closest('.fld');if(f){const lb=f.querySelector(':scope>label');if(lb)lb.style.display='none';foldBox(f,'say','💬 회원이 한 말 <span class="sub">(선택 · 좋은 변화·소감)</span>');const d=f.closest('details');if(d){d.classList.add('card');d.style.padding='10px 14px'}}}
  // 5) 사진 안내 줄이기
  const ph=$('#es_ph'),pc=ph&&ph.nextElementSibling;if(pc){const n=pc.querySelector(':scope>.note');if(n&&n.textContent.startsWith('자세·동작 사진을'))n.style.display='none';pc.querySelectorAll(':scope>.sub').forEach(x=>{if(x.textContent.includes('BEFORE'))x.style.display='none'})}
  // 6) 맨 아래 버튼 묶기
  const mv=M.querySelector('[data-act=sessMv]'),bx=mv&&mv.parentElement;if(bx&&!bx.dataset.s2){bx.dataset.s2=1;bx.querySelectorAll('br').forEach(x=>x.remove());bx.style.cssText='display:flex;flex-direction:column;gap:6px;margin-top:8px';bx.querySelectorAll('button').forEach(b=>{b.className='btn s o w'});foldBox(bx,'smore','⋯ 이 수업으로 더 하기 <span class="sub">(루틴 저장 · 복사 · 옮기기)</span>');const d=bx.closest('details');if(d){d.style.cssText='text-align:center;margin:10px 0 4px'}}}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{slim2(s)}catch(e){errLog&&errLog(e,'slim2')}return r}}

// BM: 회원 탭 그림형 — 위: 아이콘 타일(누르면 아래에 그 칸만 펼침) · 아래: 회원 카드(남은 횟수 링) · 정렬은 접기
const MTL={nxn:['📅','예약 없음'],rr:['🔁','재등록 근거'],kpi:['📊','이번 달 숫자'],lk:['🔮','오늘 올 회원'],tr:['📈','6개월 추이'],care:['📌','챙길 것'],fill:['🧩','빈 정보 채우기']};
function mRing(m){const r=remOf(m),n=sessAsc(m.id).length,tot=Math.max(num(m.total)||0,(r>0?r:0)+n,1),hd=isHold(m),lost=isLost(m);
  const c=lost||hd||r==null?'#9aa5ab':r<=0?'#d64545':r<=3?'#e08a00':'#0f766e',p=r==null?0:Math.max(0,Math.min(100,Math.round(r*100/tot)));
  return `<div class="mring" style="background:conic-gradient(${c} ${p}%,#e6ebee 0)"><div><b style="color:${c}">${hd?'⏸':r==null?'–':r<0?'!':r}</b><i>${hd?'홀딩':r==null?'횟수':r<0?'횟수 확인':'남은'}</i></div></div>`}
function mTile(m){const n=sessAsc(m.id).length,d=lastD(m),t=tg(m),nm=h(m.name),late=d!=null&&d>=14&&!isHold(m)&&!isLost(m),x7=mDue(m),tt=todT(m);
  return `<div class="mt${isLost(m)?' off':''}" data-act="memOpen" data-id="${m.id}">${mRing(m)}<div class="mtx"><div class="mtn">${nm}</div><div class="sub">${x7||n+'회'}${t.c.length?` · <span style="color:#c0392b">🚫${t.c.length}</span>`:''}${!x7&&!t.c.length&&m.goal?' · '+h(m.goal):''}</div><div class="sub"${late?' style="color:#c2410c;font-weight:700"':''}>${tt?`<b class="mtd">오늘 ${h(tt)}</b>`:d==null?'수업 전':d===0?'오늘 수업함':d+'일 전'}</div></div><button class="mtb" data-act="rec" data-id="${m.id}" aria-label="${nm} 기록">✏</button></div>`}
function memViz(){if(D.ui.tab!=='mem'||mem(D.ui.mview)||(D.cfg&&D.cfg.memList))return;const M=$('#main');if(!M||M.querySelector('.mtiles'))return;
  // 1) 위쪽 칸들을 타일로
  const P={};M.querySelectorAll(':scope>details.mfold').forEach(d=>{P[d.dataset.mf]=d});
  const care=[...M.children].find(e=>e.classList.contains('card')&&!e.matches('details')&&/오늘 챙길 것/.test((e.querySelector('.nm')||e).textContent.slice(0,30)));if(care)P.care=care;
  const fill=M.querySelector(':scope>.chips');if(fill)P.fill=fill;
  const keys=['kpi','care','rr','tr','fill','nxn','lk'].filter(k=>P[k]);const mf=D.ui.mfo||{};let on=D.ui.mtk||'';keys.forEach(k=>{if(mf[k]&&P[k].matches('details'))on=k});if(!P[on])on='';D.ui.mtk=on;
  const bd=k=>{if(k==='care'){const x=(P.care.textContent.match(/(\d+)건/)||[])[1];return x||''}if(k==='fill')return '';const b=P[k].querySelector('.mfn');return b?b.textContent.replace(/명$/,''):''};
  const grid=document.createElement('div');grid.className='mtiles';grid.innerHTML=keys.map(k=>{const b=bd(k);return `<button class="mtile${on===k?' on':''}" data-act="mtile" data-k="${k}"><span class="mti">${MTL[k][0]}</span>${b?`<b class="mtbd">${h(String(b))}</b>`:''}<span class="mtl">${MTL[k][1]}</span></button>`}).join('');
  const hd=M.firstElementChild;hd.after(grid);let anchor=grid;keys.forEach(k=>{const el=P[k];el.classList.add('mpan');el.style.display=on===k?'':'none';if(el.matches('details'))el.open=true;anchor.after(el);anchor=el});
  // 2) 정렬·필터 접기 (검색칸은 그대로)
  const sb=M.querySelector('[data-inp=memq]'),sc=sb&&sb.parentElement.querySelector(':scope>.chips');if(sc){const cur=sc.querySelector('.chip.on');foldBox(sc,'msortf',`↕ 정렬·필터 <span class="sub">${cur?h(cur.textContent):'등록순'}${!D.ui.msort&&calOn()?' · 오늘 수업 먼저':''}</span>`)}
  // 3) 회원 목록 → 카드
  const first=M.querySelector('.li[data-act=memOpen]'),lc=first&&first.parentElement;if(lc){const lis=[...lc.querySelectorAll(':scope>.li[data-act=memOpen]')],ids=lis.map(e=>e.dataset.id);lc.classList.add('mgridc');first.insertAdjacentHTML('beforebegin',`<div class="mgrid">${ids.map(id=>mem(id)).filter(Boolean).map(mTile).join('')}</div>`);lis.forEach(e=>e.parentElement.removeChild(e))}
  hd.insertAdjacentHTML('beforeend','<button class="mini" data-act="mViz" style="margin-left:6px" aria-label="목록형으로 보기">☰</button>')}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{memViz();if(D.ui.tab==='mem'&&!mem(D.ui.mview)&&D.cfg&&D.cfg.memList){const hd=$('#main').firstElementChild;if(hd&&!hd.querySelector('[data-act=mViz]'))hd.insertAdjacentHTML('beforeend','<button class="mini" data-act="mViz" style="margin-left:6px" aria-label="카드형으로 보기">▦</button>')}}catch(e){errLog&&errLog(e,'memViz')}return r}}
PRO_ACT.mtile=function(b){const k=b.dataset.k;D.ui.mfo=D.ui.mfo||{};Object.keys(MTL).forEach(x=>{D.ui.mfo[x]=false});D.ui.mtk=D.ui.mtk===k?'':k;if(D.ui.mtk)D.ui.mfo[k]=true;render()};
PRO_ACT.mViz=function(){D.cfg=D.cfg||{};D.cfg.memList=!D.cfg.memList;save();render();toast(D.cfg.memList?'목록형으로 바꿨어요':'카드형으로 바꿨어요')};
{const st=document.createElement('style');st.textContent=`.mtiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}
.mtile{position:relative;border:0;background:#fff;border-radius:16px;padding:12px 2px 9px;box-shadow:var(--sh,0 1px 3px rgba(0,0,0,.08));font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;color:var(--t,#1f2937)}
.mtile.on{background:var(--b);color:#fff}.mti{font-size:24px;line-height:1}.mtl{font-size:11.5px;font-weight:700;letter-spacing:-.3px;white-space:nowrap}
.mtbd{position:absolute;top:6px;right:8px;min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:var(--r,#d64545);color:#fff;font-size:11px;line-height:18px}
.mpan.mfold>summary{display:none}.mpan{margin-top:0}
.mgridc{background:transparent!important;box-shadow:none!important;padding:0!important;border:0!important}
.mgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(min-width:700px){.mgrid{grid-template-columns:repeat(3,minmax(0,1fr))}}
.mt{position:relative;background:#fff;border-radius:18px;box-shadow:var(--sh,0 1px 3px rgba(0,0,0,.08));padding:14px 10px 12px;display:flex;flex-direction:column;align-items:center;text-align:center;cursor:pointer;min-width:0}
.mt.off{opacity:.55}.mt .mtx{width:100%;min-width:0;margin-top:8px}.mt .mtn{font-weight:800;font-size:15.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.mt .sub{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;line-height:1.5}
.mring{width:64px;height:64px;border-radius:50%;display:grid;place-items:center}.mring>div{width:50px;height:50px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.mring b{font-size:19px}.mring i{font-style:normal;font-size:9.5px;color:var(--m,#6b7280);margin-top:2px}
.mtb{position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;border:0;background:#e6f4f1;color:var(--b);font-size:16px;cursor:pointer}`;document.head.appendChild(st)}

// BN: 운동·루틴 탭 그림형 — 운동: 부위 아이콘 타일로 고르기 · 대기열/TOP은 타일 속으로 · 루틴: 루틴 카드로 고르기
const PICO=[[/수기|도수|손/,'✋'],[/테이핑/,'🩹'],[/하체·복부/,'🧩'],[/상체\+하체/,'🤝'],[/상체 세트|어깨·팔/,'🔗'],[/하체 세트/,'🦿'],[/볼 릴리즈/,'🎾'],[/스트레칭/,'🧘'],[/하체전면/,'🦵'],[/하체후면/,'🍑'],[/하체 세트/,'🦿'],[/가슴/,'🏋️'],[/^등$|^등[·\s]/,'🚣'],[/어깨·팔|상체 세트/,'🔗'],[/어깨/,'🤸'],[/팔/,'💪'],[/코어/,'🔥'],[/기능/,'⚙️'],[/트라이/,'3️⃣'],[/자이언트/,'4️⃣'],[/체형평가|평가/,'📐']];
const pLab=p=>{if(CMLAB[p])return CMLAB[p];const m=p.match(/^(.*?)\s*세트\((.*)\)$/);if(m&&/상체|하체/.test(m[1])){const x=m[2].replace(/\s*\d종$/,'');if(x!==m[2])return m[1]+' 세트';return x.length>5?x:x+' 세트'}return p.replace(/\(.*\)/,'')};
const pIco=p=>{const x=PICO.find(a=>a[0].test(p));return x?x[1]:'🏷'};
const RICO=[[/재활/,'🩹'],[/교정/,'📐'],[/안정/,'🧱'],[/통증/,'🌿'],[/하체/,'🦵'],[/상체/,'💪'],[/전신|서킷/,'🔥'],[/초보|입문|기초/,'🌱'],[/스트레칭|릴리즈/,'🧘']];
const rIco=n=>{const x=RICO.find(a=>a[0].test(n));return x?x[1]:'📋'};
function exViz(){const M=$('#main'),u=D.ui.ex=D.ui.ex||{};if(!M||M.querySelector('.ptiles'))return;const seg=M.querySelector(':scope>.seg'),fc=M.querySelector('[data-inp=exq]');if(!fc)return;const fcard=fc.closest('.card');
  // 1) 대기열·TOP → 타일 패널
  const qc=M.querySelector(':scope>.exqc')||[...M.children].find(e=>/신규 운동 대기열/.test((e.querySelector('.nm')||{}).textContent||''));const uc=[...M.children].find(e=>e!==qc&&e!==fcard&&/많이 한 본운동/.test(e.textContent.slice(0,60)));
  const on=D.ui.exk||'',qn=queue().length;const row=document.createElement('div');row.className='mtiles';
  row.innerHTML=`<button class="mtile${on==='q'?' on':''}" data-act="extile" data-k="q"><span class="mti">➕</span>${qn?`<b class="mtbd">${qn}</b>`:''}<span class="mtl">새 운동 넣기</span></button><button class="mtile${on==='use'?' on':''}" data-act="extile" data-k="use"><span class="mti">📊</span><span class="mtl">많이 한 운동</span></button><button class="mtile${u.fav?' on':''}" data-act="exT" data-k="fav"><span class="mti">⭐</span><span class="mtl">즐겨찾기만</span></button>`;
  (seg||M.firstElementChild).after(row);let an=row;[[qc,'q'],[uc,'use']].forEach(([el,k])=>{if(!el)return;el.style.display=on===k?'':'none';if(el.matches('details'))el.open=true;an.after(el);an=el});
  // 2) 부위 타일
  const parts=DB().lists.parts.filter(p=>p!=='기타(직접입력)'),cnt={};DB().ex.forEach(e=>{cnt[e.p]=(cnt[e.p]||0)+1});
  const pg=document.createElement('div');pg.className='ptiles';pg.innerHTML=parts.map(p=>`<button class="ptile${u.p===p?' on':''}" data-act="exPart" data-p="${h(p)}"><span class="mti">${pIco(p)}</span><span class="ptl">${h(pLab(p))}</span><span class="ptc">${cnt[p]||0}</span></button>`).join('');
  fcard.after(pg);
  // 3) 필터는 접기 (검색칸만 남김)
  const gr=fcard.querySelector(':scope>.grid'),ch=fcard.querySelector(':scope>.chips');if(gr){const ps=gr.querySelector('select[data-k=p]');if(ps)ps.style.display='none';const w=document.createElement('div');gr.before(w);w.appendChild(gr);if(ch){ch.querySelectorAll('[data-act=exNew],[data-k=fav]').forEach(b=>b.style.display='none');w.appendChild(ch)}
    const act=[u.e,u.t,D.ui.mid&&mem(D.ui.mid)?mem(D.ui.mid).name:'',u.safe?'주의 빼기':''].filter(Boolean);foldBox(w,'exflt',`🎚 필터 더보기 <span class="sub">${act.length?h(act.join(' · ')):'기구 · 체형 태그 · 회원'}</span>`)}
  // 4) 아무것도 안 골랐으면 목록 대신 안내
  const el=$('#exl');if(el&&!u.q&&!u.p&&!u.e&&!u.t&&!u.fav&&!u.safe&&!u.all&&DB().ex.length>30)el.innerHTML=`<div class="empty" style="padding:18px 0">👆 부위를 누르거나 이름으로 검색하세요<br><button class="btn s o" style="margin-top:10px" data-act="exAll">전체 ${DB().ex.length}개 모두 보기</button></div>`}
function rtViz(){const M=$('#main');if(!M||M.querySelector('.rgrid'))return;const sel=M.querySelector('select[data-chg=selRt]');if(!sel)return;const rts=DB().routines;const top=sel.closest('.card'),seg=M.querySelector(':scope>.seg');
  const names=[...sel.options].map(o=>({n:o.value,t:o.textContent.startsWith('🎯')})).sort((a,b)=>rtArc(a.n)-rtArc(b.n));const cur=D.ui.rt,on=D.ui.rtk||'';
  // 1) 위 타일: 새 루틴 · 사용 순위 · 편집 · 복제
  const uc=[...M.children].find(e=>/루틴 사용 순위/.test(e.textContent.slice(0,40)));const row=document.createElement('div');row.className='mtiles';
  row.innerHTML=`<button class="mtile" data-act="rtNew"><span class="mti">➕</span><span class="mtl">새 루틴</span></button><button class="mtile${on==='use'?' on':''}" data-act="rttile" data-k="use"><span class="mti">📊</span><span class="mtl">사용 순위</span></button>${cur?`<button class="mtile" data-act="rtEdit"><span class="mti">✏️</span><span class="mtl">편집</span></button><button class="mtile" data-act="rtDup"><span class="mti">📑</span><span class="mtl">복제</span></button>`:''}`;
  (seg||M.firstElementChild).after(row);if(uc){uc.style.display=on==='use'?'':'none';if(uc.matches('details'))uc.open=true;row.after(uc)}
  // 2) 회원 맞춤은 접기 · 버튼 줄은 삭제만 남김
  top.querySelectorAll('[data-act=rtNew],[data-act=rtEdit],[data-act=rtDup]').forEach(b=>b.style.display='none');sel.parentElement.style.display='none';const g=sel.closest('.grid');if(g)g.style.gridTemplateColumns='1fr';
  const m=mem(D.ui.mid);top.style.padding='10px 14px';if(g){const lb=g.querySelector('label');if(lb)lb.style.display='none';foldBox(g,'rtmem',`👤 회원 맞춤으로 보기 <span class="sub">${m?h(m.name)+' · 🎯 = 추천':'회원을 고르면 맞는 루틴이 앞에 와요'}</span>`)}
  const del=top.querySelector('[data-act=rtDel]');if(del){del.textContent='🗑 이 루틴 삭제';del.parentElement.style.justifyContent='flex-end';if(cur&&(D.fav||{}).__rtm)del.insertAdjacentHTML('beforebegin',`<button class="btn s o" data-act="rtArcT" data-n="${h(cur)}">${rtArc(cur)?'📤 보관함에서 꺼내기':'📦 보관함에 넣기'}</button>`)}
  // 3) 루틴 타일 (운동 탭처럼)
  if(!rts.length)return;const nOld=names.filter(x=>rtArc(x.n)).length,mn=nOld?names.length-nOld:12,all=D.ui.rtAll||(!nOld&&names.length<=12);let L=all?names:names.slice(0,mn);if(!all&&cur&&!L.some(x=>x.n===cur)){const c=names.find(x=>x.n===cur);if(c)L=nOld?L.concat(c):L.slice(0,11).concat(c)}
  const d=document.createElement('div');d.innerHTML=`<div class="ptiles rgrid">${L.map(x=>{const r=rts.find(y=>y.name===x.n);if(!r)return '';const n=(r.items||[]).filter(i=>i.s!=='홈과제').length;const tag=(x.n.match(/^\[([^\]]+)\]/)||[])[1]||'',nm=x.n.replace(/^\[[^\]]+\]\s*/,'')||x.n;
    return `<button class="ptile rtl${x.n===cur?' on':''}" data-act="rtPick" data-n="${h(x.n)}"><span class="mti">${rIco(x.n)}</span>${x.t?'<b class="mtbd" style="background:#e08a00">🎯</b>':''}<span class="rtn">${h(nm)}</span><span class="ptc">${tag?h(tag)+' · ':''}${n}종목</span></button>`}).join('')}</div>${nOld||names.length>12?`<button class="btn s o w" style="margin:0 0 12px" data-act="rtAllT">${all?(nOld?'📦 보관함 접기':'접기'):nOld?`📦 보관함 · 예전 루틴 ${nOld}개`:`루틴 ${names.length}개 모두 보기`}</button>`:''}`;
  row.after(d);if(uc&&on==='use')row.after(uc);
  // 4) 웜업·본운동·쿨다운·홈과제 → 구간 타일 (누른 구간만 아래에)
  const secs=[...M.querySelectorAll(':scope>.sec')].filter(x=>x.nextElementSibling&&x.nextElementSibling.classList.contains('card'));if(secs.length>1){const anchor=secs[0].previousElementSibling;
    const defs=secs.map(x=>{const t=(x.querySelector('span')||x).childNodes[0].textContent.trim(),mm=t.match(/^(\S+)\s+(.+)$/)||[0,'📋',t],n=((x.textContent.match(/(\d+)종목/)||[])[1])||'';x.style.display='none';const c=x.nextElementSibling;return {k:mm[2],i:mm[1],l:mm[2],b:n,bc:'#0f766e',els:[c],def:mm[2]==='본운동'}});
    if(!defs.some(d=>d.def))defs[0].def=1;if(anchor)tilePanels(M,defs,'rsk',anchor,'rst')}
  M.appendChild(top)}
PRO_ACT.rttile=function(b){const k=b.dataset.k;D.ui.rtk=D.ui.rtk===k?'':k;render()};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(!(D.cfg&&D.cfg.libList)){if(D.ui.tab==='ex')exViz();else if(D.ui.tab==='rt')rtViz()}}catch(e){errLog&&errLog(e,'libViz')}return r}}
Object.assign(PRO_ACT,{extile(b){const k=b.dataset.k;D.ui.exk=D.ui.exk===k?'':k;render()},
  exPart(b){const u=D.ui.ex=D.ui.ex||{},p=b.dataset.p;u.p=u.p===p?'':p;render();setTimeout(()=>{const el=$('#exl'),hd=document.querySelector('header');if(el&&u.p)scrollTo({top:el.getBoundingClientRect().top+scrollY-(hd?hd.offsetHeight:0)-70,behavior:'smooth'})},50)},
  exAll(){(D.ui.ex=D.ui.ex||{}).all=1;render()},rtPick(b){D.ui.rt=b.dataset.n;render()},rtAllT(){D.ui.rtAll=!D.ui.rtAll;render()}});
{const st=document.createElement('style');st.textContent=`.ptiles{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 12px}
.ptile{position:relative;border:0;background:#fff;border-radius:16px;padding:11px 2px 8px;box-shadow:var(--sh,0 1px 3px rgba(0,0,0,.08));font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;color:var(--t,#1f2937);min-width:0}
.ptile.on{background:var(--b);color:#fff}.ptl{font-size:11.5px;font-weight:700;letter-spacing:-.4px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:0 3px}.ptc{font-size:10.5px;opacity:.6}
.ptiles.rgrid{grid-template-columns:repeat(3,minmax(0,1fr))}@media(min-width:700px){.ptiles{grid-template-columns:repeat(6,1fr)}.ptiles.rgrid{grid-template-columns:repeat(5,minmax(0,1fr))}}.rtl .rtn{font-size:12.5px;font-weight:800;line-height:1.25;letter-spacing:-.4px;padding:0 4px;text-align:center;min-height:2.5em}
.rtile{border:0;background:#fff;border-radius:16px;padding:12px 10px;box-shadow:var(--sh,0 1px 3px rgba(0,0,0,.08));font:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;color:var(--t,#1f2937);min-width:0}
.rtile.on{background:var(--b);color:#fff}.rtn{font-weight:800;font-size:14px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.rts{font-size:11.5px;opacity:.7}`;document.head.appendChild(st)}

// BO: 수업 탭 정리 — 홈 그림칸 + 오늘 수업(한 줄: 이름 | 출석·수업하기)만 남기고 나머지는 타일(먼저 할 일·내일 수업·오늘 마무리·최근 수업)로 · 새 기능 안내는 설정으로
const CLT={miss:['✏️','기록 안 함'],etc:['📢','알림'],todo:['👉','먼저 할 일'],tom:['💬','내일 수업'],wrap:['🧾','오늘 마무리'],recent:['🕘','최근 수업']};
const CLK={'✏ 기록 안 한 수업':'miss','수업 시작':'start','✏ 운동 기록':'rec','💬 내일 수업':'tom','최근 수업':'recent','🧾 오늘 수업 마무리':'wrap'};
function clsViz(){if(D.ui.tab!=='cls'||D.ui.sid||(D.cfg&&D.cfg.clsFull))return;const M=$('#main');if(!M||M.querySelector('.cltiles'))return;
  const ttl=c=>((((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3')||c)).innerText)||'').trim());const kids=[...M.children],by=t=>kids.find(c=>ttl(c).startsWith(t));
  const hm=M.querySelector(':scope>.hmc');if(!hm)return;
  // 새 기능·오늘의 팁 → 설정에서 보기
  const nw=by('🆕 새로 생긴 기능');if(nw)nw.style.display='none';kids.forEach(c=>{if(c.classList.contains('note')&&c.textContent.trim().startsWith('💡'))c.style.display='none'});
  // 오늘 수업: 한 줄로 (이름 | 출석 · 수업하기 · ⋯)
  const td=by('📋 오늘 수업');if(td)[...td.children].forEach(blk=>{const rows=blk.querySelectorAll(':scope>.row');if(rows.length<2||!rows[1].querySelector('[data-act=attSet],[data-act=rec]'))return;const top=rows[0],sub=rows[1];
    const dn=sub.querySelector('[data-act=attSet][data-s=done]'),rc=sub.querySelector('[data-act=rec]');top.style.flexWrap='nowrap';top.style.gap='6px';const nm=top.querySelector('b');if(nm){nm.style.cssText+=';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0'}
    if(dn){dn.textContent='✔ 출석';dn.style.cssText+=';flex:none;padding:8px 10px';top.appendChild(dn)}if(rc){rc.textContent=/이어|수정|보기/.test(rc.textContent)?'✏ 기록':'✏ 수업';rc.style.cssText+=';flex:none;padding:8px 10px';top.appendChild(rc)}
    if(sub.querySelector('button')){const mb=document.createElement('button');mb.className='mini';mb.type='button';mb.textContent='⋯';mb.style.flex='none';mb.setAttribute('aria-label','노쇼·취소·다음 수업');sub.style.display='none';mb.onclick=e=>{e.stopPropagation();sub.style.display=sub.style.display==='none'?'flex':'none'};top.appendChild(mb)}else sub.style.display='none'});
  // 타일 + 패널
  const P={};const tdD=hm.querySelector('.hmtd');if(tdD)P.todo=tdD;const tm=by('💬 내일 수업');if(tm)P.tom=tm;const wr=by('🧾 오늘 수업 마무리');if(wr)P.wrap=wr;const rh=by('최근 수업');if(rh){const w=document.createElement('div');rh.before(w);const nx=rh.nextElementSibling;w.appendChild(rh);if(nx&&nx.classList.contains('card'))w.appendChild(nx);P.recent=w}
  const ms=by('✏ 기록 안 한 수업');if(ms)P.miss=ms;const et=kids.filter(c=>c.isConnected&&c.style.display!=='none'&&c!==hm&&c!==td&&c.classList.contains('bx')&&!c.classList.contains('r'));if(et.length){const w=document.createElement('div');et[0].before(w);et.forEach(e=>w.appendChild(e));P.etc=w}
  const st=by('수업 시작');if(st)P.start=st;const rc=by('✏ 운동 기록');if(rc)P.rec=rc;
  if(P.wrap&&D.ui.clkE!==today()&&dayOver()){D.ui.clkE=today();D.ui.clk='wrap'}if(!P.wrap&&D.ui.clk==='wrap')D.ui.clk='todo';let on=D.ui.clk==null?'todo':D.ui.clk;if(!P[on])on='';const bd=k=>{if(k==='miss')return (ttl(P.miss).match(/(\d+)건/)||[])[1]||'';if(k==='etc')return P.etc.children.length;if(k==='todo'){const x=((P.todo.querySelector('summary')||{}).textContent||'').match(/(\d+)/);return x&&x[1]!=='0'?x[1]:''}if(k==='tom'){const x=(ttl(P.tom).match(/(\d+)건/)||[])[1];return x&&x!=='0'?x:''}if(k==='wrap')return (ttl(P.wrap).match(/남은 일 (\d+)개/)||[])[1]||'';return ''};
  const keys=['todo','miss','tom','wrap','recent','etc'].filter(k=>P[k]);const grid=document.createElement('div');grid.className='mtiles cltiles'+(keys.length>4?' n5':'');grid.innerHTML=keys.map(k=>{const b=bd(k);return `<button class="mtile${on===k?' on':''}" data-act="cltile" data-k="${k}"><span class="mti">${CLT[k][0]}</span>${b?`<b class="mtbd${k==='tom'&&!rmdUsed()?' gy':''}">${h(b)}</b>`:''}<span class="mtl">${CLT[k][1]}</span></button>`}).join('');
  // 오늘 수업 → 바로가기 → 할 일 순서
  if(td){hm.before(td);const a=hm.querySelector('.nm'),b=hm.querySelector('.sub'),n=td.querySelector('.nm');if(a&&b&&n){n.style.fontSize='18px';const x=(b.textContent.match(/이번 주.*$/)||[''])[0];const sb=n.querySelector('.sub');if(sb&&x)sb.insertAdjacentText('beforeend',' · '+x.trim());a.style.display='none';b.style.display='none'}}
  hm.after(grid);let an=grid;['todo','miss','tom','wrap','recent','etc','start','rec'].forEach(k=>{const el=P[k];if(!el)return;el.style.display=on===k?'':'none';if(k==='todo'){el.open=true;el.classList.add('card');const s=el.querySelector('summary');if(s)s.style.display='none'}an.after(el);an=el})}
function setNews(){if(D.ui.tab!=='set')return;const M=$('#main');if(!M||M.querySelector('.setnews'))return;let html='';try{html=(newsCard()||'')+(typeof tipCard==='function'?tipCard()||'':'')}catch(e){}if(!html)return;const w=document.createElement('div');w.className='setnews';w.innerHTML=html;M.prepend(w)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{clsViz();setNews()}catch(e){errLog&&errLog(e,'clsViz')}return r}}
PRO_ACT.cltile=function(b){const k=b.dataset.k;D.ui.clk=b.classList.contains('on')?'':k;render()};
{const _g=hmGo;hmGo=function(t){const k=CLK[t];if(k&&D.ui.tab==='cls'&&!D.ui.sid&&!(D.cfg&&D.cfg.clsFull)&&D.ui.clk!==k){D.ui.clk=k;render()}return _g.apply(this,arguments)}}
// 수업 탭: 간단히 보기 ↔ 전체 펼쳐 보기
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='cls'&&!D.ui.sid){const M=$('#main');if(M&&!M.querySelector('[data-act=clsFullT]'))M.insertAdjacentHTML('beforeend',`<div style="text-align:center;margin:14px 0 4px"><button class="mini" data-act="clsFullT">${D.cfg&&D.cfg.clsFull?'▦ 간단히 보기 (그림 타일)':'▤ 전체 펼쳐 보기 (예전 화면)'}</button></div>`)}}catch(e){}return r}}
PRO_ACT.clsFullT=function(){D.cfg=D.cfg||{};D.cfg.clsFull=!D.cfg.clsFull;save();render();scrollTo(0,0)};

// BP: 회원 상세·설정도 그림 타일 — 위: 요약(링)·자주 쓰는 버튼 그대로 · 아래: 타일을 누르면 그 칸만 펼침
const vTtl=c=>((((c.tagName==='H3'?c:(c.querySelector('.nm,summary,h3,label')||c)).innerText)||c.innerText||'').trim());
function tilePanels(M,defs,stKey,after,cls){const on0=D.ui[stKey];const L=defs.filter(d=>d.els.length);if(!L.length)return null;let on=on0==null?(L.find(d=>d.def)||{}).k||'':on0;if(on&&!L.some(d=>d.k===on))on='';
  const grid=document.createElement('div');grid.className='mtiles '+(cls||'');grid.innerHTML=L.map(d=>`<button class="mtile${on===d.k?' on':''}" data-act="tpT" data-s="${stKey}" data-k="${d.k}"><span class="mti">${d.i}</span>${d.b?`<b class="mtbd"${d.bc?` style="background:${d.bc}"`:''}>${h(String(d.b))}</b>`:''}<span class="mtl">${d.l}</span></button>`).join('');
  after.after(grid);let an=grid;L.forEach(d=>d.els.forEach(el=>{el.style.display=on===d.k?'':'none';if(el.matches('details')){el.open=true;el.classList.add('mpanx')}an.after(el);an=el}));return grid}
PRO_ACT.tpT=function(b){const s=b.dataset.s,k=b.dataset.k;const cur=D.ui[s]==null?b.classList.contains('on')?k:'':D.ui[s];D.ui[s]=cur===k?'':k;const y=scrollY;render();scrollTo(0,y)};
const fullBtn=(M,key,lab)=>{if(M.querySelector(`[data-act=fullT][data-k=${key}]`))return;M.insertAdjacentHTML('beforeend',`<div style="text-align:center;margin:14px 0 4px"><button class="mini" data-act="fullT" data-k="${key}">${D.cfg&&D.cfg[key]?'▦ 간단히 보기 (그림 타일)':'▤ 전체 펼쳐 보기 (예전 화면)'}</button></div>`)};
PRO_ACT.fullT=function(b){D.cfg=D.cfg||{};const k=b.dataset.k;D.cfg[k]=!D.cfg[k];save();render();scrollTo(0,0)};
function memDViz(){const m=D.ui.tab==='mem'&&mem(D.ui.mview);if(!m||(D.ui.msub||'sum')!=='sum')return;const M=$('#main');if(!M||M.querySelector('.mdt'))return;fullBtn(M,'memDFull');if(D.cfg&&D.cfg.memDFull)return;
  const kids=[...M.children].filter(e=>e.id!=='side'&&!e.querySelector(':scope>[data-act=fullT]')),st=t=>kids.find(c=>vTtl(c).startsWith(t)),subt=M.querySelector(':scope>.subt');if(!subt)return;
  // 1) 요약 카드: 남은 횟수 링 + 숫자
  const stats=subt.nextElementSibling;if(stats&&!stats.className&&/진행/.test(stats.textContent)){const hero=document.createElement('div');hero.className='card mdhero';hero.innerHTML=`${mRing(m)}<div class="grow" style="min-width:0"><div style="font-weight:800;font-size:18px">${h(m.name)} <span class="sub">${h(m.goal||'')}</span></div></div>`;stats.before(hero);hero.lastElementChild.appendChild(stats);[...stats.children].forEach(c=>{if(/남은/.test(c.textContent))c.style.display='none'});stats.style.marginTop='6px'}
  // 2) 타일
  const pair=t=>{const hd=st(t);if(!hd)return [];const nx=hd.nextElementSibling;return nx&&nx.classList.contains('card')?[hd,nx]:[hd]};
  const info=kids.find(c=>c.classList.contains('card')&&c.textContent.trim().startsWith('성함')),hold=kids.find(c=>!c.className&&c.textContent.trim().startsWith('⏸')),del=kids.find(c=>c.tagName==='BUTTON'&&/회원 삭제/.test(c.textContent));
  const tag=kids.find(c=>c.classList.contains('card')&&c.textContent.trim().startsWith('체형 태그'));const one=t=>{const e=st(t);return e?[e]:[]};const n=sessAsc(m.id).length,bn=(t,re)=>{const e=st(t);const x=e&&vTtl(e).match(re);return x?x[1]:''};
  const defs=[{k:'hist',i:'🕘',l:'수업 기록',b:n||'',bc:'#0f766e',els:pair('수업 기록'),def:1},{k:'info',i:'👤',l:'기본 정보',els:[hold,info,del].filter(Boolean)},{k:'tag',i:'🏷',l:'체형·주의',els:tag?[tag]:[]},{k:'rt',i:'🎯',l:'루틴 추천',els:pair('🎯 루틴 추천')},
    {k:'cal',i:'🗓',l:'출석 달력',els:one('🗓 출석 달력')},{k:'memo',i:'📝',l:'수업 메모',b:bn('📝 이번 달 수업 메모',/(\d+)회/),bc:'#6b7280',els:one('📝 이번 달 수업 메모')},{k:'rom',i:'📐',l:'가동범위',els:one('📐 가동범위')},{k:'pain',i:'📈',l:'일상 통증',els:one('📈 일상 통증')},
    {k:'bdg',i:'🏅',l:'배지',b:bn('🏅 배지',/(\d+)개/),bc:'#e08a00',els:one('🏅 배지')},{k:'more',i:'💬',l:'소통·취향',els:[M.querySelector(':scope>details.kbx')].filter(Boolean)}];
  const used=new Set();defs.forEach(d=>d.els.forEach(e=>used.add(e)));let anchor=null;kids.forEach(c=>{if(!used.has(c)&&c.tagName!=='BUTTON')anchor=c});const fb=M.querySelector('[data-act=fullT]');
  const g=tilePanels(M,defs,'mdk',anchor||subt,'mdt');if(g&&fb)M.appendChild(fb.parentElement)}
const SETT=[['news','🆕','업데이트 내역',/^🆕|^💡/],['tool','🧰','운영 도구',/^🧰/],['sync','☁️','기기 연동',/^PC·핸드폰 연동/],['bak','💾','백업·복원',/^백업|^🛟|^🗑 최근/],['ctr','🏢','센터 앱',/^🏢/],['view','🔆','보기 편의',/^🔆/],['alm','🔕','알림',/^🔕/],
  ['goal','🎯','목표·문구',/^주간 수업 목표|^취소 규정|^⚡/],['db','📚','운동DB',/^운동DB/],['pin','🔒','앱 잠금',/^🔒/],['grad','🎓','시트 졸업',/^🎓/],['help','📖','사용법',/^📖|^구글시트와 다른 점/],['wipe','🗑','전체 삭제',/^전체 삭제/]];
function setViz(){if(D.ui.tab!=='set')return;const M=$('#main');if(!M||M.querySelector('.stt'))return;fullBtn(M,'setFull');if(D.cfg&&D.cfg.setFull)return;
  const kids=[...M.children].filter(e=>!e.querySelector(':scope>[data-act=fullT]'));const taken=new Set();const sn=M.querySelector(':scope>.setnews');
  const defs=SETT.map(([k,i,l,re])=>{let els=kids.filter(c=>!taken.has(c)&&c.tagName!=='H3'&&re.test(vTtl(c)));if(k==='news'&&sn)els=[sn];els.forEach(e=>taken.add(e));let b='';if(k==='grad'){const x=(els[0]&&els[0].textContent.match(/(\d+)가지가 남았/))||[];b=x[1]||''}if(k==='news'&&D.ui.news!==NEWS_V)b='N';if(k==='sync')b=syncOn()?(ocOn()&&!ctrLinked()?'!':'✓'):'';
    return {k,i,l,els,b,bc:k==='sync'?(b==='!'?'#e08a00':'#0f766e'):k==='grad'?'#e08a00':''}});
  kids.forEach(c=>{if(c.tagName==='H3')c.style.display='none'});const top=document.createElement('div');M.prepend(top);const g=tilePanels(M,defs,'stk',top,'stt');
  if(g&&!(D.ui.stk))g.insertAdjacentHTML('afterend','<div class="empty sthint" style="padding:14px 0">👆 필요한 항목을 누르면 아래에 열려요</div>');const fb=M.querySelector('[data-act=fullT]');if(fb)M.appendChild(fb.parentElement)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{memDViz();setViz()}catch(e){errLog&&errLog(e,'dsViz')}return r}}
{const st=document.createElement('style');st.textContent=`details.mpanx>summary{display:none}.mdhero{display:flex;align-items:center;gap:14px;padding:14px}.mdhero .mring{flex:none;width:72px;height:72px}.mdhero .mring>div{width:57px;height:57px}.mdhero .mring b{font-size:22px}`;document.head.appendChild(st)}

// BQ: 일정 탭 — 요일 머리칸을 누르면 그날 수업만 큰 목록으로 (이름 옆 ✔ 출석 · ✏ 수업 · ⋯) · 주간 표는 그대로
function rowCompact(blk){const rows=blk.querySelectorAll(':scope>.row');if(rows.length<2)return;const top=rows[0],sub=rows[1];top.style.flexWrap='nowrap';top.style.gap='6px';const nm=top.querySelector('b');if(nm)nm.style.cssText+=';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0';
  sub.querySelectorAll('[data-act=attSet][data-s=done],[data-act=rec],[data-act=open]').forEach(b=>{if(b.dataset.s==='done')b.textContent='✔ 출석';b.style.cssText+=';flex:none;padding:8px 10px';top.appendChild(b)});
  if(sub.querySelector('button')){const mb=document.createElement('button');mb.className='mini';mb.type='button';mb.textContent='⋯';mb.style.flex='none';mb.setAttribute('aria-label','노쇼·취소·다음 수업');sub.style.display='none';mb.onclick=e=>{e.stopPropagation();sub.style.display=sub.style.display==='none'?'flex':'none'};top.appendChild(mb)}else sub.style.display='none'}
function calDayViz(){if(D.ui.tab!=='cal'||(D.cfg&&D.cfg.calDayOff))return;const M=$('#main');if(!M||M.querySelector('.cdp,[data-act=calDayT]'))return;const wk=D.ui.calW;if(!wk)return;
  const grid=[...M.children].find(e=>!e.className&&e.querySelector('div')&&/^월/.test((e.textContent||'').trim()));if(!grid)return;
  const cells=[...grid.children].slice(0,9).filter(c=>/^[월화수목금토일]\s*\d/.test(c.textContent.trim()));if(cells.length!==7)return;const sel=D.ui.calD&&D.ui.calD>=wk&&D.ui.calD<=dAdd(wk,6)?D.ui.calD:'';
  cells.forEach((c,i)=>{const d=dAdd(wk,i);c.dataset.act='calDayT';c.dataset.d=d;c.style.cursor='pointer';if(d===sel)c.style.boxShadow='inset 0 -4px 0 #e08a00'});
  const note=[...M.children].find(e=>e.classList.contains('sub')&&/빈 칸을 누르면/.test(e.textContent));if(note&&!sel)note.insertAdjacentHTML('beforeend',' · <b>요일을 누르면 그날 목록</b>');if(!sel)return;
  const L=dayLessons(sel);ATTR=L;const isT=sel===today(),dn=L.filter(r=>r.st==='done').length,wd='일월화수목금토'[new Date(sel+'T00:00:00').getDay()];
  const p=document.createElement('div');p.className='card cdp';p.style.border='2px solid #e08a00';p.innerHTML=`<div class="row" style="align-items:center"><div class="nm grow">📋 ${md(sel)}(${wd}) 수업 <span class="sub">${(c=>`${L.length-c}건${dn?' · 출석 '+dn:''}${c?' · 취소 '+c:''}`)(L.filter(r=>r.st==='cancel').length)}</span></div><button class="mini" data-act="calDayT" data-d="${sel}">✕ 닫기</button></div>`+
    (L.length?L.map((r,i)=>{const st=ATT_ST[r.st]||ATT_ST.booked,ss=sameDay(r.m.id,sel)[0];const rb=r.st==='cancel'||r.st==='noshow'?'':isT?`<button class="btn s ${r.rec?'o':''}" style="${r.rec?'':'background:#2f8f5b;color:#fff'}" data-act="rec" data-id="${r.m.id}">${r.rec?'✏ 기록':'✏ 수업'}</button>`:ss?`<button class="btn s o" data-act="open" data-id="${ss.id}">✏ 기록</button>`:'';
      return `<div style="border-top:1px solid var(--ln);padding:9px 0;margin-top:8px;${r.st==='cancel'?'opacity:.5':''}"><div class="row" style="align-items:center"><span class="tag" style="background:#53707f;color:#fff">${h(r.start)}</span><b style="font-size:16px">${h(r.m.name)}</b><span class="grow"></span>${r.st!=='booked'?`<span class="tag ${st[1]}">${st[0]}</span>`:''}</div><div class="row" style="margin-top:6px;gap:5px;flex-wrap:wrap">${attBtns(r,i,'t')}${rb}${r.st==='cancel'?'':`<button class="btn s o" data-act="attNx" data-id="${r.m.id}" data-sc="t" data-i="${i}">📅 다음 수업</button>`}</div></div>`}).join(''):'<div class="note">이 날은 잡힌 수업이 없어요. 아래 표의 빈 칸을 누르면 예약을 추가할 수 있어요.</div>');
  grid.before(p);[...p.children].slice(1).forEach(rowCompact)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{calDayViz()}catch(e){errLog&&errLog(e,'calDay')}return r}}
{const _vc=vCal;vCal=function(){const r=_vc.apply(this,arguments);try{calDayViz()}catch(e){errLog&&errLog(e,'calDay')}return r}}
PRO_ACT.calDayT=function(b){const d=b.dataset.d;D.ui.calD=D.ui.calD===d?'':d;render();if(D.ui.calD)scrollTo({top:0,behavior:'smooth'})};

// BR(정기 점검 12/24): 좁은 버튼·화면 밖으로 밀린 탭 손보기
const MSUBT={sum:['🏠','요약'],card:['📋','상담카드'],rep:['📈','성과'],rev:['🔁','재평가'],nut:['🍚','영양'],log:['📊','운동별']};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{const s=$('#main>.subt');if(s&&!s.dataset.t){s.dataset.t=1;const bs=[...s.querySelectorAll(':scope>button[data-act=msub]')];if(bs.length&&bs.every(b=>MSUBT[b.dataset.v])){s.classList.add('subtt');bs.forEach(b=>{const x=MSUBT[b.dataset.v];b.innerHTML=`<span style="font-size:19px;line-height:1">${x[0]}</span><span>${x[1]}</span>`})}}}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.subt.subtt{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;overflow:visible}.subt.subtt>button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 0 6px;font-size:11px;font-weight:700;letter-spacing:-.4px;border-radius:14px;white-space:nowrap;min-width:0}
[data-act=calW]{min-width:44px}
@media(max-width:699px){.nrs{display:grid!important;grid-template-columns:repeat(6,1fr)!important;gap:6px!important}.nrs>button{min-height:40px;font-size:15px}}`;document.head.appendChild(st)}

// BS: 웜업·쿨다운 카드도 📷 촬영 옆에 🎤 말로 (위아래로 나뉘지 않게)
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{document.querySelectorAll('#main .card.it').forEach(c=>{const ph=[...c.querySelectorAll('button[data-act=phIt]')].find(b=>/촬영/.test(b.textContent)),v=c.querySelector('button[data-act=voice]');if(!ph||!v||v.parentElement===ph.parentElement)return;const old=v.parentElement;ph.after(v);ph.parentElement.style.alignItems='center';if(old&&old!==c&&!old.children.length&&!old.textContent.trim())old.style.display='none'})}catch(e){}return r}}

// BT: 접혀 있던 🗣 코칭 큐를 📷 촬영 · 🎤 말로 줄의 버튼으로 (한 줄 절약 · 누르면 아래에 펼침)
const CUEO={};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{document.querySelectorAll('#main .card.it').forEach((c,n)=>{const ph=[...c.querySelectorAll('button[data-act=phIt]')].find(b=>/촬영/.test(b.textContent)),d=c.querySelector(':scope>details.cueb');if(!ph||!d||c.querySelector('.cuebt'))return;const row=ph.parentElement,last=row.querySelector('button[data-act=voice]')||ph,k=(D.ui.sid||'')+'|'+(ph.dataset.i||n),sm=d.querySelector('summary'),bt=document.createElement('button');bt.type='button';bt.className='mini cuebt';bt.textContent=row.querySelectorAll('button').length>2?'🗣':'🗣 큐';bt.setAttribute('aria-label','코칭 큐');if(row.querySelectorAll('button').length>2){row.style.gap='4px';bt.style.padding='0 9px'}
  const set=o=>{d.open=o;d.style.display=o?'':'none';if(bt.classList.contains('tlb'))bt.classList.toggle('on',o);else{bt.style.background=o?'var(--b)':'';bt.style.color=o?'#fff':''}};if(sm)sm.style.display='none';set(!!CUEO[k]);bt.onclick=e=>{e.stopPropagation();CUEO[k]=!CUEO[k];set(CUEO[k])};last.after(bt)})}catch(e){}return r}}

// BU: 세트·횟수 ±1 을 누르면 칩을 다시 그려서 지금 값이 항상 보이게 (5세트·15회를 넘겨도)
{const _st=PRO_ACT.step;PRO_ACT.step=function(b){const f=b.dataset.f,y=scrollY;const r=_st.apply(this,arguments);if(f==='set'||f==='reps'){try{render();scrollTo(0,y)}catch(e){}}return r}}
{const st=document.createElement('style');st.textContent='.qk.setr .chips{flex-wrap:nowrap;gap:4px;flex:1;min-width:0}.qk.setr .chips>button{flex:1 1 0;min-width:0;padding-left:0;padding-right:0;text-align:center}';document.head.appendChild(st)}

// BV: 웜업·쿨다운·과제 SET 줄도 1~5 + −1·+1
PRO_ACT.subStep=function(b){const o=R[b.dataset.o];if(!o)return;const v=String(o.set==null?'':o.set).trim();if(v!==''&&!/^\d+$/.test(v)){toast('숫자가 아닌 값이 들어 있어 직접 고쳐 주세요.');return}const y=scrollY;o.set=String(Math.min(20,Math.max(1,(v===''?0:+v)+(+b.dataset.d))));try{dirty()}catch(e){}render();scrollTo(0,y);try{save()}catch(e){}};

// BW: ＋운동으로 넣으면 화면이 새로 넣은 운동으로 이동 (위 운동에 머물지 않게) · 잠깐 테두리 표시
function goItem(ix){const go=()=>{const t=document.querySelector(`#main .card.it [data-act=wxT][data-i="${ix}"]`),c=t&&t.closest('.card.it');if(!c)return;const y=c.getBoundingClientRect().top+scrollY-110;scrollTo({top:Math.max(0,y),behavior:'auto'});c.style.transition='box-shadow .3s';c.style.boxShadow='0 0 0 3px #e08a00';setTimeout(()=>{c.style.boxShadow=''},1600)};setTimeout(go,60);setTimeout(go,350)}
PRO_ACT.addAt=function(b){const s=curS(),i=+b.dataset.i,it=s&&s.items[i];if(!it)return;picker(it.sec,(p,n)=>{s.items.splice(i+1,0,newItem(it.sec,p,n));toast('＋ '+n+' — '+it.n+' 아래에 넣었어요.');goItem(i+1)})};

// BY: 지난 수업 값 자동 채우기 (오늘 수업 · 본운동 · 비어 있을 때 한 번만) + 지난 기록·지난 메모를 크게 한 칸으로
function autoLast(){const s=D.ui.tab==='cls'&&D.ui.sid?curS():null;if(!s||s.date!==today()||qFast()||(D.cfg&&D.cfg.noAutoLast))return;let ch=0;
  s.items.forEach(it=>{if(it.sec!=='본운동'||!it.n||it.af)return;const e=v=>v==null||String(v).trim()==='';if(!e(it.kg)||!e(it.reps))return;const hn=hint(s,it).last;if(!hn)return;const L=hn.i;
    it.kg=String(L.kg);if(!e(L.reps))it.reps=String(L.reps);if(e(it.set)&&!e(L.set))it.set=String(L.set);it.af=1;ch++});if(ch){try{dirty()}catch(e){}try{save()}catch(e){}}}
function lastBox(c){if(c.querySelector(':scope>.lastbx'))return;const kr=c.querySelector(':scope>.kgr');if(!kr)return;const s=curS();if(!s)return;const o=kr.querySelector('[data-o]'),it=o&&R[o.dataset.o];if(!it)return;
  const kids=[...c.children],calc=kids.find(e=>e.classList.contains('calc')),hist=kids.find(e=>e.classList.contains('sub')&&/^\s*📜/.test(e.textContent)),fill=kids.find(e=>e.querySelector(':scope>[data-act=fillLast]')),memo=kids.find(e=>e.classList.contains('sub')&&/^\s*📝 지난 메모/.test(e.textContent)),hn=hint(s,it).last;
  if(calc)calc.classList.add('calcb');if(!hn&&!memo)return;const bx=document.createElement('div');bx.className='lastbx';let o1='';
  if(hn){const L=hn.i,e=v=>v==null||String(v).trim()==='';o1=`<div class="row" style="align-items:center;gap:8px;flex-wrap:nowrap"><div class="grow" style="min-width:0"><div class="lbl">↩ 지난 수업 ${md(hn.s.date)}</div><div class="lv">${h(kgW(L.kg))}${e(L.reps)?'':' × '+h(L.reps)+'회'}${e(L.set)?'':' × '+h(L.set)+'세트'}</div></div></div>`}
  bx.innerHTML=o1;if(fill){const b=fill.querySelector('[data-act=fillLast]');if(b&&hn){b.textContent='↺ 채우기';b.className='btn s o';b.style.flex='none';bx.querySelector('.row').appendChild(b)}fill.style.display='none'}
  if(memo){const t=memo.textContent.replace(/^\s*📝 지난 메모\s*/,'').replace(/^\(([^)]*)\):\s*/,(m,d)=>{bx.dataset.md=d;return ''});const mm=document.createElement('div');mm.className='lm';mm.innerHTML=`<span class="lbl">📝 지난 메모${bx.dataset.md?' '+h(bx.dataset.md):''}</span>${h(t)}`;bx.appendChild(mm);memo.style.display='none'}
  if(hist){if((hist.textContent.match(/\d+\/\d+/g)||[]).length>1){hist.style.marginTop='6px';bx.appendChild(hist)}else hist.style.display='none'}
  (calc||kids.find(e=>e.classList.contains('qk')&&e.querySelector('[data-f=reps]'))||kr).after(bx)}
{const _rd=render;render=function(){try{autoLast()}catch(e){}const r=_rd.apply(this,arguments);try{if(D.ui.tab==='cls'&&D.ui.sid)document.querySelectorAll('#main .card.it').forEach(lastBox)}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.it .calc.calcb{font-size:14px;font-weight:700;color:var(--t);margin-top:8px}.it .calc.calcb .sub{font-weight:400}
.lastbx{margin-top:8px;padding:9px 11px;border-radius:12px;background:#f3f7f6;border:1px solid var(--ln)}.lastbx .lbl{font-size:11px;color:var(--m);font-weight:700;display:block}.lastbx .lv{font-size:17px;font-weight:800;letter-spacing:-.3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lastbx .lm{margin-top:8px;padding:8px 10px;border-radius:10px;background:#fff6dc;border:1px solid #f0dc9a;font-size:14.5px;line-height:1.45;color:#4a3b00;white-space:pre-wrap}`;document.head.appendChild(st)}

// BZ: 2인 수업은 KG 두 칸(사람별) · 웜업·쿨다운도 지난 값 자동 채우기
const duoNames=m=>{const ps=String((m&&m.name)||'').split(/[,·&\/+]/).map(x=>x.trim()).filter(Boolean);return ps.length>=2?ps.slice(0,2).map(n=>n.length>=3?n.slice(1):n):null};
const kgSplit=v=>{const k=String(v==null?'':v).trim();if(k==='')return ['',''];const i=k.indexOf('/');return i<0?[k,'']:[k.slice(0,i).trim(),k.slice(i+1).trim()]};
const DUOA={};
const cmbNm=(it,cur)=>{const P=String(it.n||'').split('+').map(x=>x.trim()).filter(Boolean);return P.length===2?P:null};
function duoKg(c){const kr=c.querySelector(':scope>.kgr');if(!kr||kr.classList.contains('duo'))return;const s=curS(),m=s&&mem(s.mid),kgI=kr.querySelector('input[data-f=kg]');if(!kgI)return;const it=R[kgI.dataset.o];if(!it)return;const dn=duoNames(m),cb=dn?null:cmbNm(it),nm=dn||(cb&&['①','②']);if(!nm)return;
  const cur=kgSplit(it.kg);if(/[^0-9.\s]/.test(cur[0])||/[^0-9.\s]/.test(cur[1])||(cb&&cur[0]!==''&&cur[1]===''))return;const hn=hint(s,it).last,lp=hn?kgSplit(hn.i.kg):['',''],ix=kgI.dataset.i,key=s.id+'|'+ix;kr.classList.add('duo');kgI.style.display='none';
  const mk=j=>{const e=document.createElement('input');e.type='text';e.inputMode='decimal';e.className='dkg';e.value=cur[j];e.placeholder=nm[j]+(lp[j]?' '+lp[j]:'');e.setAttribute('aria-label',(cb||nm)[j]+' 무게');e.dataset.j=j;if((DUOA[key]||0)===j)e.classList.add('act');
    e.onfocus=()=>{DUOA[key]=j;kr.querySelectorAll('.dkg').forEach(x=>x.classList.toggle('act',x===e))};
    e.oninput=()=>{const a=kr.querySelector('.dkg[data-j="0"]').value.trim(),b=kr.querySelector('.dkg[data-j="1"]').value.trim();it.kg=b===''?a:a+'/'+b;kgI.value=it.kg;const cc=document.getElementById('calc'+ix);if(cc)cc.innerHTML=calcText(s,it);totUp(s)};
    e.onchange=()=>{try{dirty()}catch(x){}try{save()}catch(x){}};return e};
  const a=mk(0),b=mk(1);kgI.after(a,b);const lb=kr.querySelector(':scope>.sub');if(cb)kr.insertAdjacentHTML('beforebegin',`<div class="sub" style="margin-top:8px">① ${h(cb[0])} · ② ${h(cb[1])}</div>`);else if(lb){lb.innerHTML='KG<br><span style="font-size:9.5px;letter-spacing:-.5px;white-space:nowrap">'+h(nm[0])+'·'+h(nm[1])+'</span>';lb.style.lineHeight='1.15'}}
{const _st=PRO_ACT.step;PRO_ACT.step=function(b){const kr=b.dataset.f==='kg'&&b.closest('.kgr.duo');if(!kr)return _st.apply(this,arguments);const s=curS(),key=s.id+'|'+b.dataset.i,j=DUOA[key]||0,e=kr.querySelector(`.dkg[data-j="${j}"]`);if(!e)return;const v=e.value.trim();if(v!==''&&!/^\d+(\.\d+)?$/.test(v)){toast('숫자가 아닌 값이 들어 있어 직접 고쳐 주세요.');return}
  let base=v!==''?+v:0;if(v===''){const m=e.placeholder.match(/([\d.]+)\s*$/);if(m)base=+m[1]}e.value=String(Math.max(0,Math.round((base+(+b.dataset.d))*2)/2));e.oninput();e.onchange()}}
function autoLastSub(){const s=D.ui.tab==='cls'&&D.ui.sid?curS():null;if(!s||s.date!==today()||(D.cfg&&D.cfg.noAutoLast))return;const e=v=>v==null||String(v).trim()==='';const todo=s.items.filter(it=>(it.sec==='웜업'||it.sec==='쿨다운')&&it.n&&!it.af&&e(it.set)&&e(it.t)&&e(it.reps));if(!todo.length)return;
  const A=sessAsc(s.mid),si=A.findIndex(x=>x.id===s.id),prev=(si<0?A:A.slice(0,si)).filter(x=>x.date<=s.date);let ch=0;
  todo.forEach(it=>{for(let j=prev.length-1;j>=0;j--){const L=prev[j].items.find(x=>x.n===it.n&&x.sec!=='본운동'&&x.sec!=='홈과제'&&(!e(x.set)||!e(x.t)||!e(x.reps)));if(!L)continue;['set','t','reps','int'].forEach(f=>{if(e(it[f])&&!e(L[f]))it[f]=String(L[f])});it.af=1;ch++;break}});if(ch){try{dirty()}catch(x){}try{save()}catch(x){}}}
{const _rd=render;render=function(){try{autoLastSub()}catch(e){}const r=_rd.apply(this,arguments);try{if(D.ui.tab==='cls'&&D.ui.sid)document.querySelectorAll('#main .card.it').forEach(duoKg)}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.kgr.duo{flex-wrap:nowrap;gap:5px}.kgr.duo .dkg{width:66px;flex:1 1 66px;min-width:0;text-align:center;padding-left:4px;padding-right:4px;font-weight:700}.kgr.duo .dkg.act{border-color:var(--b);box-shadow:0 0 0 2px rgba(15,118,110,.18)}.kgr.duo .dkg::placeholder{font-size:11px;font-weight:400}.kgr.duo>button{flex:none;padding-left:8px;padding-right:8px}`;document.head.appendChild(st)}

// CA: 본운동 도구 줄 — 접기 없이 한 줄 타일 (촬영·말로·큐·기록·비슷한 운동·원판·영상) · 좌우는 뺌
const TLB=[[/촬영/,'📷','촬영'],[/말로/,'🎤','말로'],[/^🗣/,'🗣','큐'],[/기록/,'📈','기록'],[/비슷한/,'🔄','비슷한'],[/원판/,'🏋','원판·웜업'],[/영상/,'🎬','영상']];
function toolLine(c){const mo=c.querySelector(':scope>.itmore');if(!mo||c.dataset.tl)return;const tr=[...c.querySelectorAll(':scope>.row')].find(r=>[...r.querySelectorAll('button[data-act=phIt]')].some(b=>/촬영/.test(b.textContent)));if(!tr)return;c.dataset.tl=1;
  const all=[...tr.querySelectorAll(':scope>button'),...mo.querySelectorAll('button')],used=new Set(),g=document.createElement('div');g.className='tline';
  TLB.forEach(([re,ic,lb])=>{const b=all.find(x=>!used.has(x)&&re.test(x.textContent.trim()));if(!b)return;used.add(b);const on=b.classList.contains('on');b.className='tlb'+(on?' on':'')+(b.classList.contains('cuebt')?' cuebt':'');b.style.cssText='';b.innerHTML=`<span class="ti">${ic}</span><span class="tt">${lb}</span>`;g.appendChild(b)});
  const tag=[...tr.children].find(e=>e.tagName!=='BUTTON'&&/최고/.test(e.textContent));tr.after(g);if(tag){const cc=c.querySelector(':scope>.calc');if(cc){tag.style.marginLeft='6px';cc.after(tag);tag.style.display='inline-block';tag.style.marginTop='4px'}}
  tr.style.display='none';mo.style.display='none'}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='cls'&&D.ui.sid)document.querySelectorAll('#main .card.it').forEach(toolLine)}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.tline{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px;margin-top:8px}.tline .tlb{display:flex;flex-direction:column;align-items:center;gap:2px;padding:7px 0 5px;border:1px solid var(--ln);background:#fff;border-radius:12px;font:inherit;color:var(--t);cursor:pointer;min-width:0}.tline .ti{font-size:18px;line-height:1}.tline .tt{font-size:10.5px;font-weight:700;letter-spacing:-.6px;white-space:nowrap}.tline .tlb.on{background:var(--b);color:#fff;border-color:var(--b)}`;document.head.appendChild(st)}

// CB: 볼륨 + 세트 체크를 운동 이름 바로 아래 한 줄로 (대체 후보 줄 자리) — 아래쪽 두 줄이 사라져 스크롤이 줄어요
{const _ct=calcText;calcText=function(){let r=_ct.apply(this,arguments);try{r=String(r).replace('Volume ','볼륨 ').replace('1RM(추정)','1RM').replace(/\s*<span class="sub">\([^)]*\)<\/span>/,'')}catch(e){}return r}}
function topLine(c){if(c.querySelector(':scope>.vsrow'))return;const rs=c.querySelector(':scope>.qk.setr');if(!rs||!c.querySelector(':scope>.kgr'))return;const calc=c.querySelector(':scope>.calc'),sc=[...c.querySelectorAll(':scope>.row')].find(r=>r.querySelector('[data-act=sdTap]'));if(!calc&&!sc)return;
  const v=document.createElement('div');v.className='vsrow';if(sc)sc.style.display=(D.cfg&&D.cfg.setChk)?'':'none';if(!calc)return;if(calc){calc.style.margin='0';v.appendChild(calc)}rs.before(v)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='cls'&&D.ui.sid)document.querySelectorAll('#main .card.it').forEach(topLine)}catch(e){}return r}}
{const st=document.createElement('style');st.textContent=`.vsrow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:8px 0 2px;padding:7px 10px;border-radius:12px;background:#f3f7f6}.vsrow .calc{margin-left:auto!important;text-align:right}.vsrow .scr button{min-width:30px}`;document.head.appendChild(st)}

// CC: 이름 아래 한 줄 = [지난 수업 → 그 전 → 그 전전] ······ [볼륨] · 아래쪽 지난 수업 칸은 없애고 지난 메모만 메모 느낌으로
{const _ct=calcText;calcText=function(){let r=_ct.apply(this,arguments);try{r=String(r).replace(/(?:\s*·\s*)?<span class="(up|dn|)">지난 [^<]*<\/span>/,(m,c)=>c==='up'?' <span class="up">▲</span>':c==='dn'?' <span class="dn">▼</span>':'').replace(/^\s*·\s*/,'')}catch(e){}return r}}
function pastOf(s,it,n){const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(x=>x.id===s.id),r=[],e=v=>v==null||String(v).trim()==='';for(let j=L.length-1;j>=0&&r.length<n;j--){const x=L[j];if((si<0||x.si<si)&&x.i.n===it.n&&(!e(x.i.kg)||!e(x.i.reps)))r.push(x)}return r}
function lastBox(c){if(c.dataset.lb)return;const kr=c.querySelector(':scope>.kgr');if(!kr)return;c.dataset.lb=1;const kids=[...c.children],hist=kids.find(e=>e.classList.contains('sub')&&/^\s*📜/.test(e.textContent)),fill=kids.find(e=>e.querySelector(':scope>[data-act=fillLast]')),memo=kids.find(e=>e.classList.contains('sub')&&/^\s*📝 지난 메모/.test(e.textContent));
  if(hist)hist.style.display='none';if(fill)fill.style.display='none';
  if(memo){const mi=c.querySelector(':scope>div>input[data-f=memo],:scope>div>textarea[data-f=memo]'),w=mi&&mi.closest('.card.it>div');memo.className='pmemo';memo.style.cssText='';memo.innerHTML=memo.innerHTML.replace(/지난 메모\s*\((\d+)\/(\d+)\):/,(m,a,b)=>'<b>지난 메모 '+(+a)+'월 '+(+b)+'일:</b>');if(w)w.before(memo)}}
function topLine(c){if(c.querySelector(':scope>.vsrow'))return;const rs=c.querySelector(':scope>.qk.setr'),kr=c.querySelector(':scope>.kgr');if(!rs||!kr)return;const calc=c.querySelector(':scope>.calc'),sc=[...c.querySelectorAll(':scope>.row')].find(r=>r.querySelector('[data-act=sdTap]'));if(sc)sc.style.display=(D.cfg&&D.cfg.setChk)?'':'none';
  const s=curS(),o=kr.querySelector('[data-o]'),it=o&&R[o.dataset.o],P=s&&it?pastOf(s,it,3):[];if(!calc&&!P.length)return;const e=v=>v==null||String(v).trim()==='',v=document.createElement('div');v.className='vsrow';
  if(P.length){const hx=document.createElement('div');hx.className='phx';hx.innerHTML=P.map((x,i)=>`<span class="pv${i?' old':''}"><span class="pd">${md(x.s.date)}</span> <b>${e(x.i.kg)?'-':h(x.i.kg)}</b>×${e(x.i.reps)?'-':h(x.i.reps)}×${e(x.i.set)?'-':h(x.i.set)}</span>`).join('<span class="pa">→</span>');v.appendChild(hx)}
  if(calc){calc.style.margin='0';calc.classList.add('calcb');v.appendChild(calc)}rs.before(v)}
{const st=document.createElement('style');st.textContent=`.vsrow{align-items:baseline}.vsrow .phx{display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 6px;font-size:13.5px;min-width:0}.vsrow .pv b{font-size:15px}.vsrow .pv.old{color:var(--m);font-size:12.5px}.vsrow .pv.old b{font-size:13px;font-weight:700}.vsrow .pd{font-size:11px;color:var(--m)}.vsrow .pa{color:var(--m);font-size:12px}.vsrow .calc{white-space:nowrap}
.pmemo{margin-top:8px;font-size:14px;line-height:1.45;color:var(--t);padding:0 2px}`;document.head.appendChild(st)}
{const st=document.createElement('style');st.textContent=`.vsrow{flex-wrap:nowrap}.vsrow .phx{flex:1 1 auto;flex-wrap:nowrap;overflow-x:auto;white-space:nowrap;scrollbar-width:none}.vsrow .phx::-webkit-scrollbar{display:none}.vsrow .calc{flex:none}`;document.head.appendChild(st)}

// CD: 지난 기록 줄 — 날짜를 "12월 21일"로, 글씨 크게 · 웜업·쿨다운 카드에도 지난 기록 줄
const mdK=d=>{const p=String(d||'').split('-');return p.length===3?(+p[1])+'월 '+(+p[2])+'일':String(d||'')};
function pastSub(s,it,n){const A=sessAsc(s.mid),si=A.findIndex(x=>x.id===s.id),P=si<0?A:A.slice(0,si),r=[],e=v=>v==null||String(v).trim()==='';for(let j=P.length-1;j>=0&&r.length<n;j--){const x=P[j].items.find(i=>i.n===it.n&&i.sec!=='본운동'&&i.sec!=='홈과제'&&(!e(i.set)||!e(i.t)||!e(i.reps)));if(x)r.push({s:P[j],i:x})}return r}
function topLine(c){if(c.querySelector(':scope>.vsrow'))return;const rs=c.querySelector(':scope>.qk.setr')||c.querySelector(':scope>div>.qk.setr'),kr=c.querySelector(':scope>.kgr');if(!rs)return;const s=curS();if(!s)return;const e=v=>v==null||String(v).trim()==='',v=document.createElement('div');v.className='vsrow';let P=[],fm;
  if(kr){const calc=c.querySelector(':scope>.calc'),sc=[...c.querySelectorAll(':scope>.row')].find(r=>r.querySelector('[data-act=sdTap]'));if(sc)sc.style.display=(D.cfg&&D.cfg.setChk)?'':'none';const o=kr.querySelector('[data-o]'),it=o&&R[o.dataset.o];P=it?pastOf(s,it,3):[];if(!calc&&!P.length)return;fm=x=>`<b>${e(x.i.kg)?'-':h(x.i.kg)}</b>×${e(x.i.reps)?'-':h(x.i.reps)}×${e(x.i.set)?'-':h(x.i.set)}`;v._calc=calc}
  else{const o=rs.querySelector('[data-o]'),it=o&&R[o.dataset.o];if(!it||it.sec==='본운동'||it.sec==='홈과제')return;P=pastSub(s,it,3);if(!P.length)return;fm=x=>{const a=[];if(!e(x.i.set))a.push(h(x.i.set)+'세트');if(!e(x.i.t))a.push(h(String(x.i.t).replace(/^(\d+)s$/,'$1초')));if(!e(x.i.reps))a.push(h(x.i.reps)+'회');if(!e(x.i.int))a.push(h(x.i.int));return '<b>'+a.join('·')+'</b>'}}
  if(P.length){const hx=document.createElement('div');hx.className='phx';hx.innerHTML=P.map((x,i)=>`<span class="pv${i?' old':''}"><span class="pd">${mdK(x.s.date)}</span> ${fm(x)}</span>`).join('<span class="pa">→</span>');v.appendChild(hx)}
  if(v._calc){v._calc.style.margin='0';v._calc.classList.add('calcb');v.appendChild(v._calc)}(rs.parentElement===c?rs:rs.parentElement).before(v)}
{const st=document.createElement('style');st.textContent=`.vsrow .phx{font-size:15px;gap:2px 8px}.vsrow .pv b{font-size:17px}.vsrow .pv.old{font-size:14px}.vsrow .pv.old b{font-size:15px}.vsrow .pd{font-size:12.5px;font-weight:600}.vsrow .pa{font-size:13px}.it .vsrow .calc.calcb{font-size:15.5px}.pmemo{font-size:15px}`;document.head.appendChild(st)}

// CE: 🎤 말로 — 버튼이 메모 칸보다 앞에 있어도 글자가 메모 칸에 바로 보이게 · 끝나면 버튼 모양 그대로
PRO_ACT.voice=function(b){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast('이 브라우저는 음성 입력이 안 돼요. 키보드의 🎤 마이크 버튼을 써 주세요.');return}
  if(VR){try{VR.stop()}catch(e){}return}const o=R[b.dataset.o],f=b.dataset.f;if(!o||!f)return;const r=new SR(),keep=b.innerHTML,tt=b.querySelector('.tt');r.lang='ko-KR';r.continuous=true;r.interimResults=false;
  r.onresult=e=>{let t='';for(let i=e.resultIndex;i<e.results.length;i++)if(e.results[i].isFinal)t+=e.results[i][0].transcript;t=t.trim();if(!t)return;o[f]=(o[f]?o[f]+' ':'')+t;try{dirty()}catch(x){}save();const el=[...document.querySelectorAll(`#main [data-o="${b.dataset.o}"][data-f="${f}"]`)].find(x=>x.tagName==='INPUT'||x.tagName==='TEXTAREA');if(el)el.value=o[f];else render()};
  r.onend=()=>{VR=null;b.innerHTML=keep;b.classList.remove('rec')};r.onerror=e=>{toast(e&&e.error==='not-allowed'?'마이크 권한을 허용해 주세요.':'음성 입력이 잘 안 됐어요.')};
  VR=r;b.classList.add('rec');if(tt)tt.textContent='⏹ 끝';else b.textContent='⏹ 듣는 중…';try{r.start()}catch(e){VR=null;b.innerHTML=keep;b.classList.remove('rec')}};
{const st=document.createElement('style');st.textContent='button.rec{background:#fde8e8!important;border-color:#e5484d!important;color:#b42318!important}';document.head.appendChild(st)}

// CF: 새 회원 상담카드에 [저장하고 요약 화면으로] — 등록은 상담카드에서 바로, 저장하면 요약(링 카드·타일)으로
PRO_ACT.newDone=function(b){const m=mem(b.dataset.id);if(!m)return;if(!String(m.name||'').trim()){toast('성함을 먼저 적어 주세요.');const i=document.querySelector('#main input[data-f=name]');if(i)i.focus();return}m.name=m.name.trim();delete m._new;D.ui.msub='sum';try{dirty()}catch(e){}save();render();scrollTo(0,0);toast(m.name+' 회원을 등록했어요.')};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='mem'&&D.ui.mview&&D.ui.msub==='card'){const m=mem(D.ui.mview),M=$('#main');if(m&&m._new&&M&&!M.querySelector('[data-act=newDone]')){const mk=()=>{const d=document.createElement('div');d.style.margin='10px 0';d.innerHTML=`<button class="btn w" data-act="newDone" data-id="${m.id}">✔ 저장하고 요약 화면으로</button>`;return d};const st=M.querySelector(':scope>.subt');if(st)st.after(mk());M.appendChild(mk())}}}catch(e){}return r}}

// CG: 수업노트가 회원 원본 — 연락처·상태·라카·홀딩을 여기서 입력 (센터앱은 읽기만)
//   members[] 필드: id · name · phone · status('진행중'|'휴면'|'종료') · locker · holds[{id,s,e,why}] · cid(센터앱 회원 id)
const MSTAT=['진행중','휴면','종료'];
const mStat=m=>MSTAT.includes(m&&m.status)?m.status:(m&&isLost(m)?'종료':'진행중');
const holdsOf=m=>Array.isArray(m&&m.holds)?m.holds:null;
holdOf=function(m){if(!m)return null;const t=today(),H=holdsOf(m),sent=id=>(D.fav.__holdSent||{})[m.id+'|'+id];
  if(H){const x=H.find(x=>x.s&&x.s<=t&&(!x.e||x.e>=t));return x?{id:x.id,from:x.s,to:x.e,why:x.why?[x.why]:[],memo:'',own:1,sent:sent(x.id)}:null}
  const c=cm(m);if(c&&c.hd){const x=c.hd.find(x=>x.s<=t&&(!x.e||x.e>=t));return x?{id:x.id,from:x.s,to:x.e,why:x.why?[x.why]:[],memo:'',cen:1,sent:sent(x.id)}:null}
  const L=m.hold;if(!L||!L.length)return null;const h0=L[L.length-1];if(h0.end)return null;if(sessAsc(m.id).some(s=>s.date>h0.from))return null;return h0};
// 센터앱에 있던 값을 한 번만 옮겨 오기 (비어 있는 칸만 채움 · 이후로는 수업노트가 원본)
function cImport(M0){let n=0;(M0||[]).forEach(c=>{const m=D.members.find(x=>x.cid&&x.cid===c.id);if(!m)return;let ch=0;const e=v=>v==null||String(v).trim()==='';
  if(e(m.phone)&&!e(c.phone)){m.phone=String(c.phone).replace(/[^\d-]/g,'');ch=1}if(e(m.locker)&&!e(c.locker)){m.locker=String(c.locker);ch=1}
  if(!MSTAT.includes(m.status)&&MSTAT.includes(c.status)){m.status=c.status;ch=1}
  if(!Array.isArray(m.holds)){m.holds=(Array.isArray(c.holds)?c.holds:[]).filter(x=>x&&x.s).map(x=>({id:String(x.id||uid()),s:String(x.s),e:String(x.e||''),why:String(x.why||'')}));ch=1}
  if(ch)n++});if(n){try{dirty()}catch(e){}save()}return n}
{const _f=window.fetch;window.fetch=function(u,o){const p=_f.apply(this,arguments);try{if(typeof CC!=='undefined'&&CC.u&&u===CC.u&&o&&/"action":"get"/.test(String(o.body||'')))return p.then(r=>{try{r.clone().json().then(j=>{if(j&&j.ok&&j.data&&Array.isArray(j.data.members)){const n=cImport(j.data.members);if(n){render();toast('센터 앱에 있던 연락처·상태·라카·홀딩을 '+n+'명 옮겨 왔어요.')}}}).catch(()=>{})}catch(e){}return r})}catch(e){}return p}}
// 입력 칸 (👤 기본 정보)
function ownBox(m){const H=(holdsOf(m)||[]).slice().sort((a,b)=>String(b.s).localeCompare(String(a.s))),t=today(),st=mStat(m);
  const hl=H.map(x=>{const on=x.s<=t&&(!x.e||x.e>=t),fu=x.s>t;return `<div class="row" style="align-items:center;gap:6px;padding:7px 0;border-top:1px solid var(--ln)"><span class="tag ${on?'y':fu?'':'g'}">${on?'홀딩 중':fu?'예정':'끝남'}</span><span class="grow" style="min-width:0">${mdK(x.s)} ~ ${x.e?mdK(x.e):'미정'}${x.why?' · '+h(x.why):''}</span>${on?`<button class="mini" data-act="hdEnd" data-id="${m.id}" data-h="${h(x.id)}">오늘 끝</button>`:''}<button class="mini d" data-act="hdDel" data-id="${m.id}" data-h="${h(x.id)}">✕</button></div>`}).join('');
  return `<div class="card ownbx"><div class="nm" style="font-size:14px;margin-bottom:6px">📇 연락처·상태·라카·홀딩 <span class="sub">수업노트가 원본 · 센터 앱은 읽기만</span></div>
   <div class="grid g2">${fld('연락처',`<input type="tel" inputmode="tel" data-own="phone" data-id="${m.id}" value="${h(m.phone||'')}" placeholder="010-1234-5678">`)}${fld('라카',`<input type="text" data-own="locker" data-id="${m.id}" value="${h(m.locker||'')}" placeholder="예: 12">`)}</div>
   <div class="fld" style="margin-top:8px"><label>상태</label><div class="chips">${MSTAT.map(s=>`<button class="chip ${st===s?'on':''}" data-act="mStatSet" data-id="${m.id}" data-v="${s}">${s}</button>`).join('')}</div></div>
   <div class="row" style="align-items:center;margin-top:10px"><div class="nm grow" style="font-size:14px">⏸ 홀딩</div><button class="btn s o" data-act="hdNew" data-id="${m.id}">＋ 홀딩 등록</button></div>${hl||'<div class="note">등록된 홀딩이 없어요.</div>'}</div>`}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.own)return;const m=mem(t.dataset.id);if(!m)return;const f=t.dataset.own;m[f]=f==='phone'?t.value.replace(/[^\d-]/g,''):t.value.trim();t.value=m[f];try{dirty()}catch(x){}save()});
let HDN=null;
const HDWHY=['여행','부상·통증','병원·수술','바쁨','개인 사정'];
Object.assign(PRO_ACT,{
  mStatSet(b){const m=mem(b.dataset.id);if(!m)return;m.status=b.dataset.v;try{dirty()}catch(e){}save();render()},
  hdNew(b){const m=mem(b.dataset.id);if(!m)return;HDN={id:m.id,s:today(),e:addDays(today(),14),why:''};PRO_ACT.hdForm()},
  hdForm(){const m=mem(HDN&&HDN.id);if(!m)return;openM('⏸ 홀딩 등록 · '+m.name,()=>`<div class="note">쉬는 기간을 적어 두면 결석·빈도 알림이 꺼지고, 끝나는 날 복귀 연락 알림이 떠요. 만기 연장 계산은 센터 앱이 이 기간을 읽어서 해요.</div>
    <div class="grid g2" style="margin-top:8px">${fld('시작일',`<input type="date" id="hdS" value="${HDN.s}">`)}${fld('끝나는 날',`<input type="date" id="hdE" value="${HDN.e}">`)}</div>
    <div class="chips" style="margin-top:6px">${[[7,'1주'],[14,'2주'],[30,'1개월'],[60,'2개월']].map(([v,t])=>`<button class="chip" data-act="hdLen" data-v="${v}">${t}</button>`).join('')}</div>
    <div class="fld" style="margin-top:8px"><label>사유</label><div class="chips">${HDWHY.map(w=>`<button class="chip ${HDN.why===w?'on':''}" data-act="hdWhy" data-v="${w}">${w}</button>`).join('')}</div><input id="hdW" type="text" value="${h(HDN.why)}" placeholder="직접 적기" style="margin-top:6px"></div>
    <button class="btn w" style="margin-top:10px" data-act="hdSave">저장</button>`)},
  hdKeep(){const g=id=>($('#'+id)||{}).value;if(g('hdS'))HDN.s=g('hdS');if(g('hdE')!=null)HDN.e=g('hdE')||HDN.e;if(g('hdW')!=null)HDN.why=g('hdW')},
  hdLen(b){PRO_ACT.hdKeep();HDN.e=addDays(HDN.s,+b.dataset.v);render()},
  hdWhy(b){PRO_ACT.hdKeep();HDN.why=b.dataset.v;render()},
  hdSave(){PRO_ACT.hdKeep();const m=mem(HDN&&HDN.id);if(!m)return;if(!HDN.s||!HDN.e){toast('시작일과 끝나는 날을 적어 주세요.');return}if(HDN.e<HDN.s){toast('끝나는 날이 시작일보다 빨라요.');return}
    if(!Array.isArray(m.holds))m.holds=[];m.holds.push({id:uid(),s:HDN.s,e:HDN.e,why:String(HDN.why||'').trim()});try{addCall(m,'안부','홀딩 '+(HDN.why||''))}catch(e){}try{dirty()}catch(e){}save();closeM();render();toast(m.name+' 회원 홀딩을 등록했어요.')},
  hdEnd(b){const m=mem(b.dataset.id),x=(holdsOf(m)||[]).find(x=>x.id===b.dataset.h);if(!x)return;x.e=today();try{dirty()}catch(e){}save();render();toast('오늘로 홀딩을 끝냈어요.')},
  hdDel(b){const m=mem(b.dataset.id),H=holdsOf(m);if(!H)return;const i=H.findIndex(x=>x.id===b.dataset.h);if(i<0||!confirm('이 홀딩 기록을 지울까요?'))return;H.splice(i,1);try{dirty()}catch(e){}save();render()},
  holdEnd(b){const m=mem(b.dataset.id),x=holdOf(m);if(!x)return;const H=holdsOf(m),o=H&&H.find(y=>y.id===x.id);if(o)o.e=today();else if(x.cen){toast('이 홀딩은 센터 앱에서 온 기록이에요. 설정 → 센터 앱에서 한 번 [지금 가져오기]를 누르면 여기로 옮겨져요.');return}else x.end=today();try{dirty()}catch(e){}save();render();toast('홀딩을 끝냈어요')},
  holdSent(b){const m=mem(b.dataset.id),x=holdOf(m);if(!x)return;if(x.own||x.cen){D.fav.__holdSent=D.fav.__holdSent||{};D.fav.__holdSent[m.id+'|'+x.id]=today()}else x.sent=today();try{addCall(m,'안부','복귀 연락')}catch(e){}save();closeM();render();toast('기록했어요')}});
holdBox=function(m){const x=holdOf(m);if(!x)return '';const due=x.to&&x.to<=today(),why=(x.why||[]).join(', ');
  return `<div class="bx ${due?'y':''}" style="margin-bottom:8px">⏸ 홀딩 중 (${mdK(x.from)} ~ ${x.to?mdK(x.to):'미정'})${why?' · '+h(why):''}${/병원|수술|부상/.test(why)?'<br>복귀 전 의료진 소견(운동 가능 여부·주의 동작)을 확인해 주세요.':''}<div class="sub" style="margin-top:4px">홀딩 중에는 결석·빈도 알림이 뜨지 않아요.</div><div style="margin-top:6px"><button class="mini" data-act="holdMsg" data-id="${m.id}">💬 복귀 연락 문구</button> <button class="mini" data-act="holdEnd" data-id="${m.id}">오늘 끝</button></div></div>`};
// 기본 정보 칸(성함 폼) 바로 위에 넣기
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='mem'&&D.ui.mview&&(D.ui.msub||'sum')==='sum'){const m=mem(D.ui.mview),M=$('#main');if(m&&M&&!M.querySelector('.ownbx')){const fc=[...M.children].find(e=>e.classList.contains('card')&&/^\s*성함/.test(e.textContent));if(fc){const d=document.createElement('div');d.innerHTML=ownBox(m);const bx=d.firstElementChild;bx.style.display=fc.style.display;fc.before(bx)}}}}catch(e){}return r}}

// CH: 오래 안 온 회원 복귀 연락 (진행중 · 홀딩 아님 · 14~90일 안 옴 · 잡힌 수업 없음) — 회원 연락은 수업노트 담당
function backMsg(m,d){const nm=nmA(m);return `${nm} 회원님, 안녕하세요! 뉴트럴바디핏입니다 🙂\n마지막 수업 이후 ${d>=28?'한 달 가까이':'2주 넘게'} 못 뵈어서 안부 여쭤요. 그동안 몸 상태는 어떠셨어요?\n다시 오실 때는 지금 컨디션에 맞춰 가볍게 시작할게요.\n편하신 요일·시간 알려 주시면 일정 잡아 드릴게요!`}
function backDue(m){if(mStat(m)!=='진행중'||isHold(m)||isLost(m))return 0;const d=lastD(m);if(d==null||d<14||d>90)return 0;if(m.backSent&&daysSince(m.backSent)<14)return 0;try{if(nextOf(m,Date.now()))return 0}catch(e){}return d}
{const _ma=moreAlerts;moreAlerts=function(m,o){const r=_ma.apply(this,arguments);try{const d=backDue(m);if(d)o.push(['y',`😴 ${m.name} · ${d}일째 안 오셨어요 → 복귀 연락 (눌러서 문구)`,m.id,'back:'+m.id])}catch(e){}return r}}
{const _g=PRO_ACT.alGrp;PRO_ACT.alGrp=function(e){const k=e&&e.dataset&&e.dataset.k||'';if(!k.startsWith('back:'))return _g.apply(this,arguments);const m=mem(k.slice(5));if(!m)return;MSG=[['복귀 연락',backMsg(m,lastD(m)||14)]];openM('😴 복귀 연락 · '+m.name,()=>`<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">복귀 연락</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><button class="btn w" data-act="backSent" data-id="${m.id}">보냈어요 (2주 동안 알림 끔)</button>`)}}
PRO_ACT.backSent=function(b){const m=mem(b.dataset.id);if(!m)return;m.backSent=today();try{addCall(m,'안부','복귀 연락')}catch(e){}try{dirty()}catch(e){}save();closeM();render();toast('기록했어요')};
// 연락처는 010-1234-5678 모양으로 정리
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||t.dataset.own!=='phone')return;const m=mem(t.dataset.id);if(!m)return;const d=String(m.phone||'').replace(/\D/g,'');if(d.length===11){m.phone=d.slice(0,3)+'-'+d.slice(3,7)+'-'+d.slice(7);t.value=m.phone;save()}else if(d.length===10){m.phone=d.slice(0,3)+'-'+d.slice(3,6)+'-'+d.slice(6);t.value=m.phone;save()}});

// CI: 월 마감(지출·정리)은 센터 앱 몫 — 수업 탭의 '월 마감' 줄을 없앤다 (눌러도 빈 창이 뜨던 문제)
mcloseCard=function(){return ''};

// CJ: 🧪 체험 (횟수 제외) — 수업 기록에 s.trial=1. 출결 표시(__att)는 기존 형식 그대로 'cancel'로 적어 센터 앱이 차감하지 않게 한다
ATT_ST.trial=['🧪 체험','y'];
const trialDay=(mid,d)=>{const L=sameDay(mid,d);return L.length>0&&L.every(s=>s.trial)};
function trialAtt(s){const A=attL(),K=Object.keys(A).filter(k=>k.startsWith(s.date+'|')&&k.endsWith('|'+s.mid));
  if(trialDay(s.mid,s.date)){K.forEach(k=>{if(A[k]==='done'){A[k]='cancel';s.trialK=(s.trialK||[]).filter(x=>x!==k).concat(k)}});try{dayLessons(s.date)}catch(e){}}
  else{sameDay(s.mid,s.date).forEach(x=>{(x.trialK||[]).forEach(k=>{if(A[k]==='cancel')A[k]='done'});delete x.trialK})}}
{const _dl=dayLessons;dayLessons=function(d){const rows=_dl.apply(this,arguments);try{let ch=false;rows.forEach(r=>{if(r.st==='noshow'||!r.rec||!trialDay(r.m.id,d))return;const k=attKey(r.d,r.start,r.m.id),A=attL();
  if(A[k]!=='cancel'){A[k]='cancel';delete attX()[k];const s=sameDay(r.m.id,d)[0];s.trialK=(s.trialK||[]).filter(x=>x!==k).concat(k);ch=true}r.st='trial'});if(ch){dirty();save()}}catch(e){}return rows}}
{const _cd=calDay;calDay=function(){const R=_cd.apply(this,arguments);try{const d=arguments[0];R.out.forEach(o=>{if(o.m&&o.st==='cancel'&&trialDay(o.m.id,d)){o.st='done';delete o.t2}})}catch(e){}return R}}
{const _ab=attBtns;attBtns=function(r){return r.st==='trial'?'<span class="sub">횟수 제외 · 바꾸려면 수업 기록에서 🧪 체험을 눌러요</span>':_ab.apply(this,arguments)}}
PRO_ACT.trialSet=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;if(s.trial)delete s.trial;else s.trial=1;trialAtt(s);dirty();save();render();toast(s.trial?'체험 수업으로 바꿨어요. 등록 횟수에서 빠져요.':'일반 수업으로 되돌렸어요. 횟수 1회로 세요.')};
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{const c=document.querySelector('#main .card .bdg');if(c&&!document.querySelector('#main [data-act=trialSet]'))c.insertAdjacentHTML('afterend',`<button class="chip ${s.trial?'on':''}" style="margin-right:6px" data-act="trialSet" data-id="${s.id}">🧪 체험 (횟수 제외)</button>`)}catch(e){}return r}}
// CK: 센터 앱에서 「결제 넣기」로 이은 새 회원(nbid)은 짝 맞추기 없이 자동 연결
function cAutoLink(M0){let n=0;(M0||[]).forEach(c=>{if(!c||!c.nbid)return;const m=mem(c.nbid);if(!m||m.cid||D.members.some(x=>x.cid===c.id))return;m.cid=c.id;n++});return n}
{const _ci=cImport;cImport=function(M0){const l=cAutoLink(M0),n=_ci.apply(this,arguments);if(l&&!n){try{dirty()}catch(e){}save()}return Math.max(l,n)}}

// CL: 회원 화면 새 순서 — 탭 → 회원 카드(이름·남은 횟수·연락처·메모) → 그림 타일 → 고른 칸. 모든 하위 탭 공통
memDViz=function(){};
const MSEC={card:[['q','📝','문진',/^문진/],['h','🏥','과거력',/^과거력/],['b','🧍','체형분석',/^체형분석/],['m','🤸','동작 검사',/^동작 검사/],['e','✏️','기타',/^기타/],['p','📷','상담 사진',/상담 사진/],['a','🎯','분석·추천',/자동 분석|^루틴 추천/]],
  rep:[['s','📈','한눈에',/^$/],['g','📉','그래프',/^통증 변화|^회당 운동량/],['w','🏋','늘어난 무게',/^주요 운동/],['n','🎯','목표',/좋아진 항목|다음 목표/],['x','🗂','그 밖에',/^$/]],
  rev:[['s','📐','한눈에',/^재평가 비교/],['p','😣','통증·운동',/^통증 · 운동/],['b','🧍','체형·동작',/^체형 · 동작/],['m','📐','측정 수치',/^측정 수치/],['g','🎯','과제·목표',/다음 사이클|^목표 지표/],['o','📷','메모·사진',/^종합 메모|사진 비교/]],
  nut:[['s','🍚','하루 목표',/하루 목표|하루 식단|먹은 단백질/],['k','🤝','매주 관리',/이번 주 약속|체중 흐름|2주 점검|인아웃/],['c','🏪','편의점',/편의점/],['d','🍽','외식·상황',/외식/],['w','🏋','운동 전후',/^운동하는 날|^보충제/],['f','📸','식단 피드백',/식단 사진/]],
  log:[['x','🏋','운동별 기록',/^운동별 기록/],['b','💪','부위별 세트',/^부위별/],['s','📊','주간 요약',/^주간요약/]]};
function heroLine(m){const a=[];const tl=String(m.phone||'').trim();a.push(tl?`<a href="tel:${h(tl.replace(/[^\d+]/g,''))}" style="color:inherit;font-weight:700">📱 ${h(tl)}</a>`:'');a.push(isHold(m)?'⏸ 홀딩 중':mStat(m)==='진행중'?'':h(mStat(m)));if(String(m.locker||'').trim())a.push('🔑 '+h(m.locker));
  const at=a.filter(Boolean).join(' · ');return `<div class="sub hrl" style="margin-top:6px${at?'':';display:none'}">${at}</div>${String(m.memo||'').trim()?`<div class="hrm">📌 ${h(m.memo)}</div>`:''}`}
function heroMini(m){const n=sessAsc(m.id).length,l=lastD(m);return `<div class="card mdhero noprint">${mRing(m)}<div class="grow" style="min-width:0"><div style="font-weight:800;font-size:18px">${h(m.name)} <span class="sub">${h(m.goal||'')}</span></div><div class="sub" style="margin-top:4px">진행 ${n}회${l!=null?' · 마지막 수업 '+(l===0?'오늘':l+'일 전'):''}</div>${heroLine(m)}</div></div>`}
let MDM='';
function mdLay(){const m=D.ui.tab==='mem'&&mem(D.ui.mview);if(!m)return;const M=$('#main'),sub=D.ui.msub||'sum';if(!M||M.querySelector('.mdt'))return;const subt=M.querySelector(':scope>.subt');if(!subt)return;fullBtn(M,'memDFull');const fb=M.querySelector('[data-act=fullT]').parentElement;if(D.cfg&&D.cfg.memDFull)return;
  if(MDM!==m.id){if(MDM)['mdk','mdk_card','mdk_rep','mdk_rev','mdk_nut','mdk_log'].forEach(k=>delete D.ui[k]);else if(!D.ui.mdk)delete D.ui.mdk;MDM=m.id}
  if(sub==='sum')mdSum(m,M,subt);else mdSec(m,M,subt,sub);M.appendChild(fb)}
function mdSum(m,M,subt){const kids=[...M.children].filter(e=>e.id!=='side'&&!e.querySelector(':scope>[data-act=fullT]')),st=t=>kids.find(c=>vTtl(c).startsWith(t)),one=t=>{const e=st(t);return e?[e]:[]},pair=t=>{const hd=st(t);if(!hd)return [];const nx=hd.nextElementSibling;return nx&&nx.classList.contains('card')?[hd,nx]:[hd]};
  // 회원 카드
  const stats=subt.nextElementSibling;let hero=null;if(stats&&!stats.className&&/진행/.test(stats.textContent)){hero=document.createElement('div');hero.className='card mdhero';hero.innerHTML=`${mRing(m)}<div class="grow" style="min-width:0"><div style="font-weight:800;font-size:18px">${h(m.name)} <span class="sub">${h(m.goal||'')}</span></div></div>`;stats.before(hero);const w=hero.lastElementChild;w.appendChild(stats);[...stats.children].forEach(c=>{if(/남은/.test(c.textContent))c.style.display='none'});stats.style.marginTop='6px'}
  else{const d=document.createElement('div');d.innerHTML=heroMini(m);hero=d.firstElementChild;subt.after(hero)}
  if(!hero.querySelector('.hrl'))hero.lastElementChild.insertAdjacentHTML('beforeend',heroLine(m));
  // 기본 정보: 한 카드에 이름·연락처·목적·횟수·라카·상태·메모 → 홀딩 → 관리
  const info=kids.find(c=>c.classList.contains('card')&&c.textContent.trim().startsWith('성함')),own=M.querySelector(':scope>.ownbx'),pin=kids.find(c=>c.classList.contains('fld')&&/고정 메모/.test(vTtl(c))),del=kids.find(c=>c.tagName==='BUTTON'&&/회원 삭제/.test(c.textContent)),holdOld=kids.find(c=>!c.className&&c.textContent.trim().startsWith('⏸')),holdOn=kids.find(c=>c.classList.contains('bx')&&/^⏸ 홀딩 중/.test(c.textContent.trim()));
  const infoEls=[];if(info){const g=info.querySelector('.grid'),F=t=>[...g.children].find(c=>c.textContent.trim().startsWith(t)),A=document.createElement('div');A.className='card mdinfo';A.innerHTML='<div class="nm" style="font-size:15px;margin-bottom:8px">👤 기본 정보</div>';
    if(own&&g){const og=own.querySelector('.grid'),ph=og&&og.children[0],lk=og&&og.children[1],stf=[...own.children].find(c=>c.classList.contains('fld'));const nm=F('성함'),go=F('운동목적'),to=F('등록 횟수'),pr=F('진행');if(nm&&ph)nm.after(ph);if(to&&lk)to.after(lk);if(pr)pr.remove();A.appendChild(g);if(stf)A.appendChild(stf);if(og)og.remove();const t=own.querySelector('.nm');if(t&&/연락처/.test(t.textContent))t.remove();const hr=own.querySelector('.row');if(hr)hr.style.marginTop='0'}
    else if(g)A.appendChild(g);
    const me=[...info.children].reverse().find(c=>c.classList.contains('fld')&&/^메모/.test(c.textContent.trim()));if(me){const l=me.querySelector('label');if(l)l.innerHTML='📌 고정 메모 <span class="sub">(수업 화면·브리핑 맨 위에 늘 보여요)</span>';me.style.marginTop='8px';A.appendChild(me);if(pin)pin.remove()}
    info.before(A);info.insertAdjacentHTML('afterbegin','<div class="nm" style="font-size:15px;margin-bottom:4px">🗂 관리 <span class="sub">단계 · 재평가 · 연락 · 유입 경로</span></div>');infoEls.push(A);if(own)infoEls.push(own);if(holdOld)infoEls.push(holdOld);infoEls.push(info);if(del)infoEls.push(del)}
  const key=[...M.children].find(e=>e!==hero&&!e.className&&e.querySelector('[data-act=phoneSet],[data-act=nxO]')||e!==hero&&/^☆|^★/.test((e.textContent||'').trim())&&e.tagName==='DIV');if(key)key.classList.add('mdkey');
  const tag=kids.find(c=>c.classList.contains('card')&&c.textContent.trim().startsWith('체형 태그')),n=sessAsc(m.id).length,bn=(t,re)=>{const e=st(t);const x=e&&vTtl(e).match(re);return x?x[1]:''};
  let tn;const todoC=kids.find(c=>c.classList.contains('card')&&/^📌.*챙길 것/.test(vTtl(c)));tn=todoC?+((vTtl(todoC).match(/(\d+)건/)||[])[1]||0):0;const bxs=kids.filter(c=>c.classList.contains('bx')&&c.isConnected&&c!==holdOn);
  const l3=l3El(m);if(tn)tn=alerts().filter(a=>a[2]===m.id&&a[1].includes(m.name+' ·')&&!alSoft(a)).length;
  const defs=[{k:'info',i:'👤',l:'기본 정보',els:infoEls,def:!l3},{k:'last',i:'📒',l:'지난 무게',els:l3?[l3]:[],def:!!l3},{k:'hist',i:'🕘',l:'수업 기록',b:n||'',bc:'#0f766e',els:pair('수업 기록')},{k:'todo',i:'📌',l:'챙길 것',b:tn||'',bc:'#c0392b',els:[todoC].concat(bxs).filter(Boolean)},{k:'tag',i:'🏷',l:'체형·주의',els:tag?[tag]:[]},{k:'rt',i:'🎯',l:'운동 추천',els:pair('🎯 루틴 추천').concat(pair('추천 운동'))},
    {k:'cal',i:'🗓',l:'출석 달력',els:one('🗓 출석 달력')},{k:'memo',i:'📝',l:'수업 메모',b:bn('📝 이번 달 수업 메모',/(\d+)회/),bc:'#6b7280',els:one('📝 이번 달 수업 메모')},{k:'rom',i:'📐',l:'가동범위',els:one('📐 가동범위')},{k:'pain',i:'📈',l:'일상 통증',els:one('📈 일상 통증')},
    {k:'bdg',i:'🏅',l:'배지',b:bn('🏅 배지',/(\d+)개/),bc:'#e08a00',els:one('🏅 배지')},{k:'more',i:'💬',l:'소통·취향',els:[M.querySelector(':scope>details.kbx')].filter(Boolean)}];
  let an=hero;if(key){hero.after(key);an=key}if(holdOn){an.after(holdOn);an=holdOn}mdFold(tilePanels(M,defs,'mdk',an,'mdt sum6'))}
function mdSec(m,M,subt,sub){const T=MSEC[sub];if(!T)return;let an=subt;const nd=subt.nextElementSibling;if(nd&&nd.querySelector&&nd.querySelector(':scope>[data-act=newDone]'))an=nd;
  const kids=[...M.children].slice([...M.children].indexOf(an)+1).filter(e=>e.id!=='side'&&!e.querySelector(':scope>[data-act=fullT],:scope>[data-act=newDone]'));
  if(!m._new){const d=document.createElement('div');d.innerHTML=heroMini(m);const x=d.firstElementChild;an.after(x);an=x}
  const G={};T.forEach(t=>G[t[0]]=[]);let cur=T[0][0];const isH=e=>e.tagName==='H3'||e.classList.contains('sec');
  kids.forEach(e=>{if(sub==='card'&&(e.id==='cwarn'||(e.classList.contains('card')&&vTtl(e).startsWith('성함')))){an.after(e);an=e;return}
    if(e.dataset&&e.dataset.act==='scrImg'||e.classList.contains('note')&&e.classList.contains('noprint'))return;if(sub==='rep'&&e.tagName==='BUTTON'){G.x.push(e);return}
    if(isH(e)||(sub==='nut'||sub==='rev')&&e.classList.contains('card')&&e.querySelector('.nm')){const x=vTtl(e),t=T.find(t=>t[3].source!=='^$'&&t[3].test(x));if(t)cur=t[0];else if(sub==='nut')cur=T[0][0]}G[cur].push(e)});
  const defs=T.map((t,i)=>({k:t[0],i:t[1],l:t[2],els:G[t[0]],def:i===0})).filter(d=>d.els.length);
  if(sub==='card')defs.forEach((d,i)=>{const nx=defs[i+1];if(!nx)return;const b=document.createElement('button');b.className='btn o w';b.style.margin='10px 0';b.dataset.act='mdNext';b.dataset.k=nx.k;b.textContent=`다음: ${nx.i} ${nx.l} ›`;M.appendChild(b);d.els.push(b)});
  tilePanels(M,defs,'mdk_'+sub,an,'mdt')}
PRO_ACT.mdNext=function(b){D.ui.mdk_card=b.dataset.k;render();const g=document.querySelector('.mdt');if(g)scrollTo(0,Math.max(0,g.getBoundingClientRect().top+scrollY-110))};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{mdLay()}catch(e){errLog&&errLog(e,'mdLay')}return r}}
// 이미지 저장·인쇄는 접힌 칸까지 모두 담기
function mdShowAll(f){const H=[...document.querySelectorAll('#main>.mdt~*')].filter(e=>e.style.display==='none');H.forEach(e=>e.style.display='');const back=()=>H.forEach(e=>e.style.display='none');if(!f)return back;try{return f()}finally{back()}}
{const _s=PRO_ACT.scrImg;PRO_ACT.scrImg=function(){const a=arguments,t=this;return mdShowAll(()=>_s.apply(t,a))}}
{let bk=null;addEventListener('beforeprint',()=>{bk=mdShowAll()});addEventListener('afterprint',()=>{if(bk)bk();bk=null})}
{const st=document.createElement('style');st.textContent='.mdhero .hrm{margin-top:6px;font-size:13px;font-weight:700;color:#7a5200;background:#fff4dd;border-radius:8px;padding:5px 9px;white-space:pre-wrap;overflow-wrap:anywhere;max-height:64px;overflow:auto}.mdkey{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;gap:6px;scrollbar-width:none}.mdkey>*{flex:none}.mdkey::-webkit-scrollbar{display:none}.mdinfo textarea{min-height:64px}';document.head.appendChild(st)}
// 요약 탭 타일은 6칸 2줄로 작게 — 기본 정보가 첫 화면에 바로 보이게
{const st=document.createElement('style');st.textContent='@media(max-width:700px){.mdt.sum6{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:6px}.mdt.sum6 .mtile{padding:7px 1px;min-height:54px;border-radius:13px}.mdt.sum6 .mti{font-size:20px}.mdt.sum6 .mtl{font-size:10.5px;letter-spacing:-.5px;white-space:nowrap}.mdt.sum6 .mtbd{top:1px;right:1px;font-size:10px}}';document.head.appendChild(st)}

// CM: 일정 탭 — 이번 주를 열면 오늘 수업 목록이 표 위에 바로 (앱을 켤 때·날짜가 바뀔 때 한 번 · ✕ 닫기를 누르면 그날은 닫힌 채로) · 색 설명은 접기
let CALAUTO='';
{const _cv=calDayViz;calDayViz=function(){try{const t=today();if(D.ui.tab==='cal'&&D.ui.calW===wkMon(t)&&CALAUTO!==t){CALAUTO=t;if(!(D.ui.calD>t))D.ui.calD=t}}catch(e){}const r=_cv.apply(this,arguments);try{const M=$('#main'),l=M&&[...M.children].find(e=>e.classList.contains('sub')&&/진한색 = 회원 수업/.test(e.textContent));if(l&&!l.closest('details')){const d=document.createElement('details');d.style.marginTop='8px';d.innerHTML='<summary class="sub">🎨 색 설명</summary>';l.before(d);d.appendChild(l)}}catch(e){}return r}}

// CN: 한 앱 껍데기(one.html) 안에서 센터앱과 오가기 — id만 주고받는다 {nbf:1,go,act,cid,nbid}
const inOne=()=>{try{return window.parent!==window&&window.parent.location.origin===location.origin&&/\/one\.html$/.test(window.parent.location.pathname)}catch(e){return false}};
PRO_ACT.goPay=function(b){const m=mem(b.dataset.id);if(!m||!inOne())return;parent.postMessage({nbf:1,go:'ctr',act:'pay',cid:m.cid||'',nbid:m.id},location.origin)};
addEventListener('message',e=>{try{const d=e.data;if(!inOne()||e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls'||d.act!=='member')return;
  const m=(d.nbid&&mem(String(d.nbid)))||(d.cid&&D.members.find(x=>x.cid===String(d.cid)));if(!m){toast('수업노트에서 이 회원을 찾지 못했어요. 설정 → 센터 앱 → 회원 짝 맞추기를 확인해 주세요.');return}
  if(MODAL)closeM();D.ui.tab='mem';D.ui.mview=m.id;D.ui.msub='sum';D.ui.mdk='info';MDM=m.id;render();scrollTo(0,0)}catch(x){errLog&&errLog(x,'oneMsg')}});
{const _hl=heroLine;heroLine=function(m){return _hl.apply(this,arguments)+(inOne()?`<button class="btn s" style="margin-top:8px" data-act="goPay" data-id="${m.id}">💰 결제</button>`:'')}}
// 옮겨 오기는 회원마다 딱 한 번: 수업노트에서 지운 연락처·라카가 센터 앱 옛 값으로 되살아나지 않게
{const _ci=cImport;cImport=function(M0){const L=(M0||[]).filter(c=>{const m=c&&D.members.find(x=>x.cid&&x.cid===c.id);return !(m&&m.cImp)});const n=_ci.call(this,L);let k=0;L.forEach(c=>{const m=c&&D.members.find(x=>x.cid&&x.cid===c.id);if(m&&!m.cImp){m.cImp=1;k++}});if(k&&!n){try{dirty()}catch(e){}save()}return n}}

// CO: 회원 관리 모음 — 센터 앱에 있던 라카 현황·홀딩 찾기·복귀 연락·정보 확인·횟수 축하를 회원 탭 그림 버튼으로
const LKN=50,lkNo=v=>{const t=String(v||'').trim().match(/^(\d{1,3})\s*번?$/);return t?+t[1]:0};
const hubAct=()=>D.members.filter(m=>mStat(m)==='진행중');
const lkMap=()=>{const o={};D.members.forEach(m=>{const n=lkNo(m.locker);if(n)(o[n]=o[n]||[]).push(m)});return o};
const chkLeft=()=>{const td=new Set();try{(calOn()?dayLessons(today()):[]).forEach(r=>td.add(r.m.id))}catch(e){}return hubAct().filter(m=>!m.chkAt||daysSince(m.chkAt)>90).map(m=>({m,t:td.has(m.id)})).sort((a,b)=>b.t-a.t||String(a.m.name).localeCompare(String(b.m.name),'ko'))};
const holdNear=()=>{const t=today(),o=[];D.members.forEach(m=>(holdsOf(m)||[]).forEach(x=>{if(!x.s)return;const on=x.s<=t&&(!x.e||x.e>=t),fu=x.s>t,pa=!on&&!fu&&daysSince(x.e)<=14;if(on||fu||pa)o.push({m,x,k:on?0:fu?1:2})}));return o.sort((a,b)=>a.k-b.k||String(a.x.e).localeCompare(String(b.x.e)))};
const backL=()=>D.members.map(m=>({m,d:backDue(m)})).filter(x=>x.d).sort((a,b)=>b.d-a.d);
const backSentL=()=>D.members.filter(m=>m.backSent&&daysSince(m.backSent)<14&&(lastD(m)??0)>=14);
const celL=()=>alerts().filter(a=>/^cel:/.test(a[3]||''));
const hubRow=(m,sub,btn)=>`<div class="row" style="align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--ln)"><div class="grow" style="min-width:0;cursor:pointer" data-act="hubMem" data-id="${m.id}"><b>${h(m.name)}</b><div class="sub">${sub}</div></div>${btn||''}</div>`;
let LKS=0;
const HUB={
  lock:['🔑','라카',()=>{const M=lkMap();return Object.values(M).filter(L=>L.length>1||L.some(m=>mStat(m)==='종료')).length||''},()=>{const M=lkMap(),mx=Math.max(LKN,...Object.keys(M).map(Number)),used=Object.keys(M).length,over=D.members.filter(m=>String(m.locker||'').trim()&&!lkNo(m.locker));
    const sel=LKS?(()=>{const L=M[LKS]||[];return `<div class="card" style="border:2px solid var(--b)"><div class="nm">🔑 ${LKS}번 ${L.length?'':'<span class="sub">비어 있음</span>'}</div>${L.map(m=>hubRow(m,mStat(m)==='종료'?'⚠ 종료 회원 · 짐을 뺐는지 확인해 주세요':h(mStat(m)),`<button class="btn s o" data-act="lkOut" data-id="${m.id}">비우기</button>`)).join('')}${L.length?'':`<select id="lkSel" style="margin-top:8px"><option value="">누구에게 줄까요?</option>${hubAct().filter(m=>!lkNo(m.locker)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko')).map(m=>`<option value="${m.id}">${h(m.name)}</option>`).join('')}</select><button class="btn w" style="margin-top:8px" data-act="lkIn">배정</button>`}</div>`})():'';
    return `<div class="sub" style="margin-bottom:8px">쓰는 중 ${used} · 빈 칸 ${mx-used} · <span style="color:#c0392b">빨강 = 종료 회원이거나 두 명이 겹침</span></div>${sel}<div class="lkg">${[...Array(mx)].map((_,i)=>{const n=i+1,L=M[n]||[],bad=L.length>1||L.some(m=>mStat(m)==='종료');return `<button class="lkc${L.length?' u':''}${bad?' bad':''}${LKS===n?' on':''}" data-act="lkPick" data-n="${n}"><b>${n}</b><span>${L.length?h(L[0].name)+(L.length>1?' 외':''):''}</span></button>`}).join('')}</div>${over.length?`<div class="note">번호가 아닌 라카: ${over.map(m=>h(m.name)+'('+h(m.locker)+')').join(', ')}</div>`:''}`}],
  hold:['⏸','홀딩',()=>holdNear().filter(x=>x.k===0).length||'',()=>{const L=holdNear();return L.length?`<div class="card">${L.map(({m,x,k})=>hubRow(m,`${['홀딩 중','예정','끝남'][k]} · ${mdK(x.s)} ~ ${x.e?mdK(x.e):'미정'}${x.why?' · '+h(x.why):''}`,k===0?`<button class="btn s o" data-act="holdMsg" data-id="${m.id}">💬 복귀 문구</button>`:'')).join('')}</div><div class="note">홀딩 등록·수정은 회원을 눌러 👤 기본 정보에서 해요.</div>`:'<div class="empty">지금 홀딩 중이거나 최근 끝난 회원이 없어요.</div>'}],
  back:['😴','복귀 연락',()=>backL().length||'',()=>{const L=backL(),S=backSentL();return `${L.length?`<div class="card"><div class="nm" style="font-size:14px">연락할 회원 ${L.length}명</div>${L.map(({m,d})=>hubRow(m,`${d}일째 안 오심`,`<button class="btn s" data-act="alGrp" data-k="back:${m.id}">💬 문구</button>`)).join('')}</div>`:'<div class="empty">연락할 회원이 없어요 👍</div>'}${S.length?`<div class="card"><div class="nm" style="font-size:14px">최근 2주 안에 연락함 ${S.length}명</div>${S.map(m=>hubRow(m,`${md(m.backSent)} 연락 · 아직 안 오심`)).join('')}</div>`:''}<div class="note">진행중 회원 중 14~90일 안 왔고, 홀딩도 예약도 없는 분이에요.</div>`}],
  chk:['✅','정보 확인',()=>chkLeft().length||'',()=>{const L=chkLeft(),n=hubAct().length;return `<div class="note">회원이 오셨을 때 연락처·라카·남은 횟수를 한 번 여쭤보고 확인해요. 90일이 지나면 다시 나와요.</div><div class="nm" style="margin:8px 0">${n-L.length}/${n}명 확인함</div>${L.length?`<div class="card">${L.map(({m,t})=>{const r=remain(m);return hubRow(m,`${t?'<b style="color:var(--b)">오늘 수업</b> · ':''}남은 ${r==null?'?':r+'회'} · ${lkNo(m.locker)?lkNo(m.locker)+'번':'라카 없음'}${telOf(m)?'':' · <span style="color:#c0392b">연락처 없음</span>'}`,`<button class="btn s" data-act="chkO" data-id="${m.id}">확인</button>`)}).join('')}</div>`:'<div class="empty">모두 확인했어요 🎉</div>'}`}],
  cel:['🎉','횟수 축하',()=>celL().length||'',()=>{const L=celL();return L.length?`<div class="card">${L.map(a=>{const m=mem(a[2]);return m?hubRow(m,`${sessAsc(m.id).length}회 달성`,`<button class="btn s" data-act="alGrp" data-k="${h(a[3])}">💬 문구</button>`):''}).join('')}</div>`:'<div class="empty">지금 축하할 회원이 없어요. 10회마다 여기에 나와요.</div>'}]};
Object.assign(PRO_ACT,{
  hubO(b){const x=HUB[b.dataset.k];if(!x)return;LKS=0;openM(x[0]+' '+x[1],x[3])},
  hubMem(b){const m=mem(b.dataset.id);if(!m)return;closeM();D.ui.tab='mem';D.ui.mview=m.id;D.ui.msub='sum';delete D.ui.mdk;render();scrollTo(0,0)},
  lkPick(b){LKS=LKS===+b.dataset.n?0:+b.dataset.n;render();const mb=$('#mb');if(LKS&&mb)mb.scrollTop=0},
  lkIn(){const m=mem(($('#lkSel')||{}).value);if(!m){toast('회원을 골라 주세요.');return}if((lkMap()[LKS]||[]).length)return;m.locker=String(LKS);try{dirty()}catch(e){}save();render();toast(`${LKS}번을 ${m.name} 회원에게 배정했어요.`)},
  lkOut(b){const m=mem(b.dataset.id);if(!m||!confirm(`${m.name} 회원의 라카 ${m.locker}번을 비울까요?`))return;m.locker='';try{dirty()}catch(e){}save();render();toast('라카를 비웠어요.')},
  chkO(b){const m=mem(b.dataset.id);if(!m)return;const r=remain(m);openM('✅ 정보 확인 · '+m.name,()=>`<div class="card"><div class="fld"><label>📱 연락처</label><input type="tel" inputmode="tel" data-own="phone" data-id="${m.id}" value="${h(m.phone||'')}" placeholder="010-1234-5678"></div><div class="fld" style="margin-top:8px"><label>🔑 라카 <span class="sub">(없으면 비워 두기)</span></label><input type="text" inputmode="numeric" data-own="locker" data-id="${m.id}" value="${h(m.locker||'')}" placeholder="예: 12"></div><div class="fld" style="margin-top:10px"><label>🔢 남은 횟수</label><div class="big">${r==null?'모름':r+'회'}</div></div><div class="note">남은 횟수가 회원 말씀과 다르면 ${cm(m)?'센터 앱에서 고쳐 주세요.':'기본 정보의 등록 횟수를 확인해 주세요.'}</div></div><button class="btn w" data-act="chkOk" data-id="${m.id}">✔ 확인했어요</button><button class="btn o w" style="margin-top:8px" data-act="hubO" data-k="chk">‹ 목록으로</button>`)},
  chkOk(b){const m=mem(b.dataset.id);if(!m)return;const a=document.activeElement;if(a&&a.dataset&&a.dataset.own)a.blur();m.chkAt=today();try{dirty()}catch(e){}save();render();PRO_ACT.hubO({dataset:{k:'chk'}});toast(m.name+' 회원 정보를 확인했어요.')}});
// 센터 앱에서 이미 '확인함'으로 해 둔 회원은 이어받기
{const _ci=cImport;cImport=function(M0){const n=_ci.apply(this,arguments);let k=0;(M0||[]).forEach(c=>{const d=c&&c.ck&&String(c.ck.d||'');if(!/^\d{4}-\d{2}-\d{2}$/.test(d))return;const m=D.members.find(x=>x.cid&&x.cid===c.id);if(m&&!m.chkAt){m.chkAt=d;k++}});if(k&&!n){try{dirty()}catch(e){}save()}return Math.max(n,k)}}
{const _mv=memViz;memViz=function(){const r=_mv.apply(this,arguments);const g=D.ui.tab==='mem'&&!mem(D.ui.mview)&&document.querySelector('#main>.mtiles');if(g&&!g.querySelector('[data-act=hubO]')){g.classList.add('sum6','mdt6');g.insertAdjacentHTML('beforeend',Object.keys(HUB).map(k=>{let b='';try{b=HUB[k][2]()}catch(e){}return `<button class="mtile" data-act="hubO" data-k="${k}"><span class="mti">${HUB[k][0]}</span>${b?`<b class="mtbd">${b}</b>`:''}<span class="mtl">${HUB[k][1]}</span></button>`}).join(''))}return r}}
{const st=document.createElement('style');st.textContent='@media(max-width:700px){.mdt6{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:7px}.mdt6 .mtile{min-height:56px;padding:7px 2px}.mdt6 .mti{font-size:20px}}.lkg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}@media(min-width:700px){.lkg{grid-template-columns:repeat(10,minmax(0,1fr))}}.lkc{border:1px solid var(--ln);background:#fff;border-radius:10px;min-height:52px;padding:4px 2px;font:inherit;color:inherit;overflow:hidden}.lkc b{display:block;font-size:14px;color:#8a959b}.lkc span{display:block;font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lkc.u{background:#e3f3f0}.lkc.u b{color:#0f766e}.lkc.bad{background:#fdecea;border-color:#e24840}.lkc.on{outline:3px solid #0f766e}';document.head.appendChild(st)}

// CP: 한 앱(one.html) 안에서 — 센터 앱 연결은 버튼 하나로 · 이름 같은 회원은 회원 카드에서 바로 잇기 · 아래 메뉴가 가려지면 떠 있는 버튼을 내려요
const ctrKey=()=>{if(!inOne())return null;try{const o=JSON.parse(localStorage.getItem('nbf_sync')||'null');return o&&/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(o.url||'')&&o.token?o:null}catch(e){return null}};
{const _ch=centerHTML;centerHTML=function(){const r=_ch.apply(this,arguments);if(cOn()||!ctrKey())return r;
  return `<div class="card"><div class="nm">🏢 센터 앱 연결 <span class="sub">읽기만 해요</span></div><div class="note">이 기기의 매출·결제가 이미 연결돼 있어요. 코드를 복사하지 않아도 버튼 하나로 이어져요.</div><button class="btn w" data-act="cQuick">🔗 바로 연결하기</button><details style="margin-top:10px"><summary class="sub">코드를 직접 붙여넣기</summary>${r}</details></div>`}}
const linkCand=m=>{if(!m||m.cid||!cHas())return null;const L=CC.mem.filter(x=>cNorm(x.name)===cNorm(m.name)&&!D.members.some(y=>y.cid===x.cid));return L.length===1&&D.members.filter(y=>cNorm(y.name)===cNorm(m.name)).length===1?L[0]:null};
Object.assign(PRO_ACT,{
  async cQuick(b){const o=ctrKey();if(!o)return;if(b)b.disabled=true;toast('센터 앱에 연결하는 중…');CC={u:o.url,t:o.token};const ok=await cPull(true);if(!ok){CC={};cSave();render();toast('바로 연결하지 못했어요. 아래 「코드를 직접 붙여넣기」로 해 주세요.');return}cSave();render();
    const n=D.members.filter(m=>!m.cid).length;toast(n?`연결됐어요. 아직 안 이어진 회원 ${n}명을 확인해 주세요.`:'센터 앱과 연결됐어요.');if(n)A.cPair()},
  linkOne(b){const m=mem(b.dataset.id),x=linkCand(m);if(!m||!x)return;if(!confirm(`센터 앱의 ${x.name} 회원(${x.st||'상태 없음'} · 남은 ${x.rem}회)과 같은 분인가요?\n이으면 남은 횟수를 센터 앱 기준으로 보여 줘요.`))return;m.cid=x.cid;try{dirty()}catch(e){}save();render();cPull(true);toast(m.name+' 회원을 센터 앱과 이었어요.')}});
{const _hl=heroLine;heroLine=function(m){const x=linkCand(m);return _hl.apply(this,arguments)+(x?`<button class="btn s o" style="margin-top:8px;margin-left:6px" data-act="linkOne" data-id="${m.id}">🔗 센터 앱과 잇기</button>`:'')}}
const noNav=()=>{try{const n=$('#nav');document.body.classList.toggle('nonav',!!n&&getComputedStyle(n).display==='none')}catch(e){}};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);noNav();return r}}
if(inOne()){[300,1000,2500].forEach(t=>setTimeout(noNav,t));document.addEventListener('visibilitychange',noNav)}
{const st=document.createElement('style');st.textContent='body.nonav #toast{bottom:20px}body.nonav #undo,body.nonav>button[aria-label="맨 위로"]{bottom:14px!important}';document.head.appendChild(st)}

// CQ: 일정 탭 하루 목록 — 제목 줄을 누르면 접히고 다시 누르면 펴져요 (접은 상태는 이 기기에 기억 · 요일을 직접 누르면 펴서 보여 줘요)
function cdpFold(){if(D.ui.tab!=='cal')return;const p=document.querySelector('#main .cdp');if(!p||p.dataset.f)return;p.dataset.f=1;const top=p.firstElementChild,x=top&&top.querySelector('[data-act=calDayT]');if(!x)return;const sel=x.dataset.d,fold=!!(D.cfg&&D.cfg.cdpFold)&&D.ui.cdpX!==sel;
  const ar=document.createElement('span');ar.className='mini';ar.textContent=fold?'▼ 펴기':'▲ 접기';x.replaceWith(ar);
  top.dataset.act='cdpT';top.dataset.d=sel;top.setAttribute('role','button');top.setAttribute('aria-expanded',String(!fold));top.style.cursor='pointer';
  if(fold){[...p.children].slice(1).forEach(e=>{e.style.display='none'});p.style.padding='10px 14px';if(sel===today()){const n=new Date(),hm=String(n.getHours()).padStart(2,'0')+':'+String(n.getMinutes()).padStart(2,'0'),q=dayLessons(sel).find(r=>r.st==='booked'&&r.start>=hm),s=top.querySelector('.sub');if(q&&s)s.insertAdjacentHTML('beforeend',` · 다음 ${h(q.start)} ${h(q.m.name)}`)}}}
PRO_ACT.cdpT=function(b){D.cfg=D.cfg||{};const sel=b.dataset.d,fold=!!D.cfg.cdpFold&&D.ui.cdpX!==sel;D.cfg.cdpFold=!fold;D.ui.cdpX='';save();render()};
{const _c=PRO_ACT.calDayT;PRO_ACT.calDayT=function(b){D.ui.cdpX=b.dataset.d;return _c.apply(this,arguments)}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{cdpFold()}catch(e){errLog&&errLog(e,'cdpFold')}return r}}

// CR: 수업 탭 — 다음 수업 준비 한 칸 (지난 운동·무게 · 주의 · 남은 횟수 · 바로 시작). 제목 줄을 누르면 접혀요. 돈 관련 일은 한 앱 안에서 센터 앱 결제로 넘겨요
const nxtRow=()=>{if(!calOn())return null;const n=new Date(),now=n.getHours()*60+n.getMinutes();return dayLessons(today()).filter(r=>{if(r.st==='cancel'||r.st==='noshow'||r.rec)return false;const p=String(r.start||'').split(':');return p.length===2&&(+p[0])*60+(+p[1])+50>now}).sort((a,b)=>String(a.start).localeCompare(String(b.start)))[0]||null};
const exLn1=(i,m)=>{const du=!!duoNames(m),t=qTxM({n:i.n,kg:i.kg,reps:i.reps,set:i.set,t:i.t,lr:lrOf(i)},m);return `<div style="display:flex;justify-content:space-between;gap:2px 10px;padding:3px 0;${du?'flex-wrap:wrap':''}"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(String(i.n).replace(/스탠딩\s*\/\s*시티드\s*/g,''))}</span><b style="flex:none;margin-left:auto">${t||'-'}</b></div>`};
function nxtPrep(){const r=nxtRow();if(!r)return '';const m=r.m,L=sessAsc(m.id).filter(s=>s.date<today()),has=x=>(x.items||[]).some(i=>i.sec==='본운동'&&i.n),s=L.slice().reverse().find(has)||L[L.length-1],rm=remOf(m),fold=!!(D.cfg&&D.cfg.nxFold),ca=tg(m).c.slice(0,3);
  const main=s?(s.items||[]).filter(i=>i.sec==='본운동'&&i.n):[],it=D.ui.nxA===m.id?main:main.slice(0,4),low=rm!=null&&rm<=2,nw=new Date(today()+'T'+r.start+':00').getTime()<=Date.now(),tn=L.length?String(L[L.length-1].tnx||'').trim():'',np=s&&String(s.note||'').replace(/\(날짜 추정\)/g,'').trim();
  return `<div class="card nxc"><div class="row" style="align-items:center;cursor:pointer;flex-wrap:nowrap" data-act="nxtFold" role="button" aria-expanded="${!fold}"><div class="nm grow" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${nw?'▶ 지금':'⏭ 다음'} ${h(r.start)} ${h(m.name)}</div>${rm==null?'':`<span class="tag" style="flex:none;${low?'background:#fdecea;color:#c0392b':''}">남은 ${rm}회</span>`}<span class="mini" style="flex:none">${fold?'▼ 펴기':'▲ 접기'}</span></div>${fold?'':`
   ${ca.length?`<div style="margin-top:8px;color:#c0392b;font-weight:700;font-size:14px">🚫 주의 · ${ca.map(h).join(' · ')}</div>`:''}${tn?`<div style="margin-top:8px;background:#fff7e0;border-radius:10px;padding:8px 10px;font-size:14px;font-weight:700">📌 ${h(tn.slice(0,120))}</div>`:''}
   ${s?`<div class="sub" style="margin-top:8px">지난 수업 ${md(s.date)}${s.routine?' · '+h(s.routine):''}</div>${it.length?`<div style="font-size:14px;margin-top:2px">${it.map(x=>exLn1(x,m)).join('')}</div>${main.length>4?`<button class="mini" style="margin-top:4px" data-act="nxAll" data-id="${m.id}">${D.ui.nxA===m.id?'접기 ▴':`외 ${main.length-4}가지 ▾`}</button>`:''}`:''}${np?`<div class="sub" style="margin-top:4px">📝 ${h(np.slice(0,80))}</div>`:''}`:'<div class="sub" style="margin-top:8px">첫 수업이에요. 통증·수술 이력을 먼저 여쭤보세요.</div>'}
   <div class="row" style="margin-top:10px;gap:6px"><button class="btn s grow" data-act="rec" data-id="${m.id}">✏ 수업 시작</button><button class="btn s o" data-act="brief" data-id="${m.id}">⚡ 브리핑</button>${low&&inOne()?`<button class="btn s o" data-act="goPay" data-id="${m.id}">💰 결제</button>`:''}</div>`}</div>`}
PRO_ACT.nxtFold=function(){D.cfg=D.cfg||{};D.cfg.nxFold=!D.cfg.nxFold;save();render()};
{const _cv=clsViz;clsViz=function(){const r=_cv.apply(this,arguments);try{if(D.ui.tab==='cls'&&!D.ui.sid&&!(D.cfg&&D.cfg.clsFull)){const M=$('#main'),hm=M&&M.querySelector(':scope>.hmc');if(hm&&!M.querySelector('.nxc')){const x=nxtPrep();if(x)hm.insertAdjacentHTML('beforebegin',x)}}}catch(e){errLog&&errLog(e,'nxtPrep')}return r}}

// CS: 한 앱 설정 — 함께 쓰는 설정 · 수업 · 매출을 한 화면에. 매출 칸은 센터 앱의 그 설정으로 바로 가요 (껍데기 one.html 이 parent.NBF_SET=1 로 준비됐다고 알려 줄 때만)
const SET_ALL=['news','help','sync','bak','pin','ctr'],SET_CTR=[['goal','🎯','목표·운영'],['price','📦','상품·가격'],['txt','💬','문자 문구'],['cal','📅','매출 캘린더'],['sin','📥','시트 가져오기'],['sout','📤','시트 내보내기'],['stat','📊','데이터 현황'],['ver','🔄','앱 버전']],SET_MORE={sync:['sync','☁️ 매출 쪽 기기 연동 열기'],bak:['bak','💾 매출 쪽 백업 열기'],pin:['goal','🔒 매출 쪽 잠금(PIN) 열기'],ctr:['nb','📓 매출 → 수업노트 연결 열기']};
const oneSet=()=>{try{return inOne()&&window.parent.NBF_SET===1}catch(e){return false}};
function setMerge(){if(D.ui.tab!=='set'||!oneSet()||(D.cfg&&D.cfg.setFull))return;const M=$('#main'),g=M&&M.querySelector('.stt');if(!g||g.dataset.one)return;g.dataset.one=1;
  const T=[...g.children],hd=t=>{const e=document.createElement('div');e.className='sethd';e.textContent=t;return e},k=b=>b.dataset.k;
  const a=T.filter(b=>SET_ALL.includes(k(b))).sort((x,y)=>SET_ALL.indexOf(k(x))-SET_ALL.indexOf(k(y))),c=T.filter(b=>!SET_ALL.includes(k(b)));
  const cb=a.find(b=>k(b)==='ctr');if(cb){const l=cb.querySelector('.mtl');if(l)l.textContent='두 앱 연결'}
  g.append(hd('🔗 함께 쓰는 설정'),...a,hd('📓 수업 설정'),...c,hd('💰 매출 설정'));g.insertAdjacentHTML('beforeend',SET_CTR.map(x=>`<button class="mtile" data-act="setCtr" data-k="${x[0]}"><span class="mti">${x[1]}</span><span class="mtl">${x[2]}</span></button>`).join(''));
  const on=D.ui.stk,mo=SET_MORE[on];if(mo&&a.some(b=>k(b)===on)){const w=document.createElement('div');w.style.margin='0 0 10px';w.innerHTML=`<button class="btn o w" data-act="setCtr" data-k="${mo[0]}">${mo[1]} ›</button>`;let p=g.nextElementSibling;while(p&&p.style.display==='none')p=p.nextElementSibling;(p||g).after(w)}}
PRO_ACT.setCtr=function(b){if(inOne())parent.postMessage({nbf:1,go:'ctr',act:'set:'+b.dataset.k},location.origin)};
addEventListener('message',e=>{try{const d=e.data;if(!inOne()||e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls')return;const t=(/^tab:(cls|cal|mem|ex|rt|set)$/.exec(String(d.act||''))||[])[1];if(!t)return;closeM();D.ui.tab=t;if(t==='cls')D.ui.sid='';if(t==='mem')D.ui.mview='';render();scrollTo(0,0)}catch(x){errLog&&errLog(x,'oneTab')}});
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{setMerge()}catch(e){errLog&&errLog(e,'setMerge')}return r}}
{const st=document.createElement('style');st.textContent='.sethd{grid-column:1/-1;font-size:13px;font-weight:800;color:#53707f;padding:8px 2px 0}.sethd:first-child{padding-top:0}';document.head.appendChild(st)}

// CT: 수업 기록 화면 — 휴식 버튼은 운동 구간(웜업~쿨다운)에서만 작은 동그라미로, 시간이 가는 동안은 늘 보여요. ⬆는 위쪽 이동 줄이 있어 기록 화면에서는 숨겨요
function restZone(){const e=$('#rest');if(!e||!(D.ui.tab==='cls'&&D.ui.sid)||MODAL)return;const a=document.getElementById('es_0'),z=document.getElementById('es_memo');let on=true;if(a&&z){const H=innerHeight;const b1=document.getElementById('es_1');on=Math.min(a.getBoundingClientRect().top,b1?b1.getBoundingClientRect().top:1e9)<H*.75&&z.getBoundingClientRect().top>H*.35}
  const run=!!REST.end||e.classList.contains('open');e.style.display=on||run?'flex':'none';const b=e.querySelector('.rp');if(b&&!REST.end&&b.textContent!=='⏱'){b.textContent='⏱';b.setAttribute('aria-label','휴식 시간 재기')}}
{let q=0;addEventListener('scroll',()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;try{restZone()}catch(e){}})},{passive:true})}
{const _rs=restShow;restShow=function(){const r=_rs.apply(this,arguments);try{restZone()}catch(e){}return r}}
{const _rt=restTick;restTick=function(){const r=_rt.apply(this,arguments);try{restZone()}catch(e){}return r}}
// 센터 앱과 이어진 회원: 등록 횟수는 여기서 고쳐도 쓰이지 않으니 센터 앱 값을 보기만 (저장된 값은 그대로 둬요)
function totRo(){if(D.ui.tab!=='mem')return;const m=mem(D.ui.mview),c=m&&cm(m),i=c&&document.querySelector('#main [data-f=total]'),f=i&&i.closest('.fld');if(!f||f.dataset.ro)return;f.dataset.ro=1;const p=(c.passes||[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date)))[0];
  f.innerHTML=`<label>남은 횟수 <span class="sub">🔒 매출에서 관리</span></label><div style="border:1px dashed var(--ln);border-radius:12px;padding:8px 12px;min-height:44px;background:#f6f8f8;line-height:1.35"><b>${h(String(c.rem))}회</b>${p?`<div class="sub">최근 결제 ${p.date?md(p.date)+' · ':''}${h(String(p.count))}회</div>`:''}</div>`}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{document.body.classList.toggle('insess',D.ui.tab==='cls'&&!!D.ui.sid);totRo();restZone()}catch(e){errLog&&errLog(e,'totRo')}return r}}
{const st=document.createElement('style');st.textContent='.mini.chip{justify-content:center}#rest:not(.run) .rp{width:44px;height:44px;padding:0;font-size:20px;opacity:.92}body.insess>button[aria-label="맨 위로"]{display:none!important}';document.head.appendChild(st)}

// CU: 백업 하나로 — 수업노트와 센터 앱 기록을 파일 하나에. 내용은 parent.NBF_BAK 로만 주고받고(같은 주소), 연결 코드·토큰은 담지 않아요. 껍데기가 parent.NBF_BK=1 일 때만 보여요
const OBK={file:null,undo:null,busy:false};
const oneBk=()=>{try{return inOne()&&window.parent.NBF_BK===1}catch(e){return false}};
async function bakCls(){const ph={};let miss=0;for(const id of new Set(allPh())){let v=null;try{v=await IDB.get(id)}catch(e){}if(v)ph[id]=v;else miss++}
  return{miss,o:JSON.parse(JSON.stringify({app:'nbf-class',v:2,at:new Date().toISOString(),members:D.members,sessions:D.sessions,fav:D.fav,db:D.db,ph}))}}
function bakAsk(act,want,ms){return new Promise((ok,no)=>{const tm=setTimeout(()=>{removeEventListener('message',f);no(new Error('late'))},ms||10000);
  const f=e=>{const d=e.data;if(e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls')return;if(d.act!==want&&d.act!=='bak:fail'&&d.act!=='bak:no')return;clearTimeout(tm);removeEventListener('message',f);d.act===want?ok():no(new Error(d.act==='bak:no'?'no':'fail'))};
  addEventListener('message',f);window.parent.postMessage({nbf:1,go:'ctr',act},location.origin)})}
const bakOkCls=c=>!!c&&c.app==='nbf-class'&&Array.isArray(c.members)&&Array.isArray(c.sessions),bakOkCtr=c=>!!c&&Array.isArray(c.members)&&Array.isArray(c.passes);
const bakSum=j=>`수업: 회원 ${j.cls.members.length}명 · 수업 ${j.cls.sessions.length}회 · 사진 ${Object.keys(j.cls.ph||{}).length}장`,bakSumC=c=>`매출: 회원 ${c.members.length}명 · 결제 ${c.passes.length}건`;
async function bakCtr(){window.parent.NBF_BAK=null;try{await bakAsk('bak:get','bak:ready');const b=window.parent.NBF_BAK,c=b&&b.ctr;if(!bakOkCtr(c))throw new Error('fail');return JSON.parse(JSON.stringify(c))}finally{window.parent.NBF_BAK=null}}
async function bakPutCtr(c){window.parent.NBF_BAK={ctr:c};try{await bakAsk('bak:put','bak:done',15000)}finally{window.parent.NBF_BAK=null}}
async function bakPutCls(j){for(const k of Object.keys(j.ph||{}))await IDB.put(k,j.ph[k]);D.members=j.members;D.sessions=j.sessions;D.fav=j.fav||{};D.db=j.db||null;D.ui.sid='';D.ui.mview='';migrate();reindex();save();render()}
async function bakBoth(){const c=await bakCtr(),k=await bakCls();return{miss:k.miss,j:{app:'nbf-one-backup',v:1,at:new Date().toISOString(),cls:k.o,ctr:c}}}
PRO_ACT.obMake=async function(){if(OBK.busy)return;OBK.busy=true;toast('두 앱 기록을 모으고 있어요…');
  try{const r=await bakBoth(),f=new File([JSON.stringify(r.j)],'뉴트럴바디핏_전체백업_'+today()+'.json',{type:'application/json'});OBK.file=f;let sh=false;try{sh=!!(navigator.canShare&&navigator.canShare({files:[f]}))}catch(e){}
    openM('💾 백업 파일이 준비됐어요',()=>`<div class="bx g">${h(bakSum(r.j))}<br>${h(bakSumC(r.j.ctr))}<br>크기 ${f.size>1048576?(f.size/1048576).toFixed(1)+'MB':Math.ceil(f.size/1024)+'KB'}</div>${r.miss?`<div class="bx y" style="margin-top:8px">이 기기에 없는 사진 ${r.miss}장은 담기지 않았어요. 사진을 찍은 기기에서도 한 번 받아 주세요.</div>`:''}
     ${sh?'<button class="btn w" style="margin-top:10px" data-act="obShare">📤 드라이브·카톡으로 보내기</button>':''}<button class="btn ${sh?'o ':''}w" style="margin-top:8px" data-act="obSave">💾 이 기기에 저장</button><div class="note">회원 정보가 들어 있으니 내 드라이브처럼 나만 보는 곳에 보관해 주세요.</div>`)}
  catch(e){alert('매출 쪽 기록을 읽지 못해서 백업을 만들지 않았어요. 아래 메뉴의 [매출]을 한 번 열었다가 다시 눌러 주세요.')}finally{OBK.busy=false}};
function bakDone(){try{localStorage.setItem(BK,String(Date.now()))}catch(e){}window.parent.postMessage({nbf:1,go:'ctr',act:'bak:ok'},location.origin);closeM();render();toast('두 앱 백업을 마쳤어요.')}
PRO_ACT.obShare=async function(){try{await navigator.share({files:[OBK.file],title:OBK.file.name});bakDone()}catch(e){if(e&&e.name==='AbortError')return;toast('보내기가 안 돼요. [이 기기에 저장]을 눌러 주세요.')}};
PRO_ACT.obSave=function(){const a=document.createElement('a');a.href=URL.createObjectURL(OBK.file);a.download=OBK.file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);bakDone()};
async function bakRestore(j){if(OBK.busy)return;if(!bakOkCls(j.cls)||!bakOkCtr(j.ctr)){alert('백업 파일이 망가졌거나 내용이 빠져 있어요. 아무것도 바꾸지 않았어요.');return}
  const day=String(j.at||'').slice(0,10),both=oneBk(),sy=syncOn()?'\n\n연결된 다른 기기의 기록도 이 내용으로 바뀌어요.':'';
  if(!both){if(!confirm(`두 앱 백업 파일(${day})이에요. 여기서는 수업 쪽만 되살려요.\n\n${bakSum(j)}\n\n지금 수업 기록을 이 내용으로 바꿀까요?${sy}`))return;await bakPutCls(j.cls);toast('수업 쪽을 되살렸어요.');return}
  if(!confirm(`백업(${day})으로 두 앱 기록을 바꿀까요?\n\n${bakSum(j)}\n${bakSumC(j.ctr)}\n\n지금: 회원 ${D.members.length}명 · 수업 ${D.sessions.length}회${sy}`))return;
  OBK.busy=true;let put=false,prev=null;try{prev=(await bakBoth()).j;await bakPutCtr(j.ctr);put=true;await bakPutCls(j.cls);OBK.undo=prev;render();toast('두 앱을 되살렸어요.')}
  catch(e){if(put){let back=true;try{await bakPutCtr(prev.ctr);await bakPutCls(prev.cls)}catch(x){back=false}alert(back?'수업 쪽을 되살리지 못해 두 앱 모두 원래대로 돌려놨어요.':'복원이 중간에 멈췄어요. 앱을 닫지 말고 같은 백업 파일로 다시 되살려 주세요.')}
    else alert(e&&e.message==='no'?'취소했어요. 아무것도 바꾸지 않았어요.':e&&e.message==='late'?'매출 쪽에서 답이 없어 복원을 멈췄어요. 수업 기록은 바꾸지 않았어요. [매출]을 열어 기록이 그대로인지 확인해 주세요.':'매출 쪽을 되살리지 못해 아무것도 바꾸지 않았어요.')}finally{OBK.busy=false}}
PRO_ACT.obUndo=async function(){const p=OBK.undo;if(!p||OBK.busy)return;if(!confirm(`복원하기 전 기록으로 되돌릴까요?\n\n${bakSum(p)}\n${bakSumC(p.ctr)}\n\n복원한 뒤에 새로 적은 내용은 사라져요.`))return;OBK.busy=true;try{await bakPutCtr(p.ctr);await bakPutCls(p.cls);OBK.undo=null;render();toast('복원 전으로 되돌렸어요.')}catch(e){alert('되돌리지 못했어요. 앱을 닫지 말고 다시 눌러 주세요.')}finally{OBK.busy=false}};
{const _rs=restore;restore=function(file){if(!file)return;file.text().then(t=>{let j=null;try{j=JSON.parse(t.replace(/^\uFEFF/,''))}catch(e){}if(j&&j.app==='nbf-one-backup')return bakRestore(j);_rs(file)},()=>_rs(file))}}
function bakCard(){if(D.ui.tab!=='set'||!oneBk())return;const b=document.querySelector('#main [data-act=exp]'),c=b&&b.closest('.card');if(!c||c.dataset.ob)return;c.dataset.ob=1;let t=0;try{t=+localStorage.getItem(BK)||0}catch(e){}const n=t?Math.floor((Date.now()-t)/864e5):-1;
  b.textContent='수업만 따로 받기';b.classList.add('o');const nm=c.querySelector('.nm');
  nm.insertAdjacentHTML('afterend',`<div class="sub" style="margin:4px 0 8px">수업 기록·사진과 매출 기록이 파일 하나에 담겨요. ${n<0?'아직 받은 적이 없어요.':n?`마지막 백업 ${n}일 전`:'오늘 받았어요 ✔'}</div><button class="btn w" data-act="obMake">💾 두 앱 함께 백업</button>${OBK.undo?'<button class="btn o w" style="margin-top:8px" data-act="obUndo">↩ 방금 복원 되돌리기</button>':''}`)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{bakCard()}catch(e){errLog&&errLog(e,'bakCard')}return r}}

// CV: 회원 하나로 — 센터 앱이 이 기기에 적어 둔 만기·미수(nbf_ctr_sum)를 회원 맨 위 카드에 보기만. 계산은 센터 앱 한 곳에서만 해요
let SUMR='',SUMC=null,sumAt=0;
function ctrSum(m){let r='';try{r=localStorage.getItem('nbf_ctr_sum')||''}catch(e){}if(r!==SUMR){SUMR=r;try{SUMC=JSON.parse(r)}catch(e){SUMC=null}}const M=SUMC&&SUMC.v===1&&SUMC.m;if(!M||!m)return null;if(m.cid)return M[m.cid]||null;const k=Object.keys(M).filter(k=>M[k].nb===m.id);return k.length===1?M[k[0]]:null}
function payIn(m){const x=ctrSum(m);if(!x)return '';const o=[],e=/^\d{4}-\d\d-\d\d$/.test(x.e||'')?x.e:'';
  if(e){const d=Math.round((new Date(e+'T00:00')-new Date(today()+'T00:00'))/864e5),y=Math.abs(d)>180&&e.slice(0,4)!==today().slice(0,4)?e.slice(2,4)+'년 ':'';o.push(`<span class="pyc ${d<0?'r':d<=14?'y':''}">📅 만기 ${y}${+e.slice(5,7)}/${+e.slice(8)} · ${d<0?-d+'일 지남':d?d+'일 남음':'오늘'}</span>`)}
  if(+x.u>0)o.push(`<span class="pyc r">미수 ${Math.round(+x.u).toLocaleString('ko-KR')}원</span>`);
  const c=cm(m);if(o.length&&c&&x.r!=null&&+c.rem!==+x.r)o.push('<span class="sub">매출 쪽 최신 값을 확인하고 있어요</span>');
  return o.join('')}
{const _hl=heroLine;heroLine=function(m){const t=_hl.apply(this,arguments),x=`<div class="pyl" data-id="${m.id}">${payIn(m)}</div>`,i=t.indexOf('<button');return i<0?t+x:t.slice(0,i)+x+t.slice(i)}}
// 센터 앱이 새 값을 적으면 화면 전체를 다시 그리지 않고 그 줄만 바꿔요 (입력 중인 내용이 안 지워지게)
addEventListener('storage',e=>{if(e.key!=='nbf_ctr_sum')return;try{const f=document.activeElement;if(!MODAL&&!(f&&/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName))&&D.ui.tab==='mem'){render();return}document.querySelectorAll('.pyl[data-id]').forEach(l=>{const m=mem(l.dataset.id);if(m)l.innerHTML=payIn(m)})}catch(x){}});
// 회원 화면을 열면 센터 앱에 최신 값을 부탁해요 (껍데기가 NBF_SUM=1 로 받을 준비가 됐을 때만, 1분에 한 번)
function sumAsk(){try{if(D.ui.tab!=='mem'||!inOne()||window.parent.NBF_SUM!==1||Date.now()-sumAt<6e4)return;sumAt=Date.now();window.parent.postMessage({nbf:1,go:'ctr',act:'sum:get'},location.origin)}catch(e){}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);sumAsk();return r}}
{const st=document.createElement('style');st.textContent='.pyl{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.pyl:not(:empty){margin-top:7px}.pyc{font-size:12.5px;font-weight:700;border-radius:8px;padding:4px 8px;background:#eef2f3;color:#3c4a52;white-space:nowrap}.pyc.y{background:#fff4dd;color:#7a5200}.pyc.r{background:#fdecea;color:#b42318}';document.head.appendChild(st)}

// CW: 아직 센터 앱과 이어지지 않은 회원의 결제 — 센터 앱은 연동 저장소에서 새 회원을 찾으니, 먼저 올린 다음 넘어가요
{const _gp=PRO_ACT.goPay;let going=false;PRO_ACT.goPay=async function(b){const m=mem(b.dataset.id);if(!m||m.cid||!syncOn()||!dataDirty()&&!syncBusy)return _gp.apply(this,arguments);if(going)return;going=true;const v={dataset:{id:m.id}};
  try{toast('새 회원 정보를 올리고 있어요…');clearTimeout(syncTimer);const end=Date.now()+12000,nap=t=>new Promise(r=>setTimeout(r,t));while(Date.now()<end&&(syncBusy||dataDirty())){if(!syncBusy)await Promise.race([push(),nap(8000)]);if(PEND)return;if(!syncBusy&&dataDirty())break;await nap(150)}
    if(PEND)return;if(dataDirty()){toast('인터넷이 안 돼서 새 회원을 아직 못 올렸어요. 연결되면 다시 눌러 주세요.');return}_gp.call(this,v)}finally{going=false}}}

// CX: 같은 기기의 센터 앱이 적어 둔 남은 횟수가 저장소에서 읽은 것보다 새로우면 그 값을 써요 (결제 직후 바로 반영). alone=1 은 아직 이어지지 않은 회원
function sumRem(m,alone){try{const x=ctrSum(m);if(!x||x.r==null||isNaN(+x.r))return null;return alone||new Date(SUMC.at).getTime()>(CC.at||0)?+x.r:null}catch(e){return null}}
// 매출 쪽 「새 회원은 회원 탭에서」 버튼 → 회원 등록 화면
addEventListener('message',e=>{try{const d=e.data;if(!inOne()||e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls'||d.act!=='newmem')return;closeM();D.ui.tab='mem';D.ui.mview='';render();scrollTo(0,0);newFrom()}catch(x){errLog&&errLog(x,'newmem')}});

// CY: 상담 카드에서 넘어온 새 회원 — parent.NBF_NEW={name,phone} 를 한 번만 받아 등록 칸을 채워요. 이미 있는 분이면 새로 만들지 않고 그 회원을 열어요
function newFrom(){let q=null;try{q=window.parent.NBF_NEW||null;window.parent.NBF_NEW=null}catch(e){}const nq=x=>String(x||'').replace(/\s/g,''),dg=x=>String(x||'').replace(/\D/g,''),n=String((q&&q.name)||'').trim().slice(0,20),p=String((q&&q.phone)||'').trim().slice(0,20);
  if(!n){A.memNew();return}
  const same=D.members.filter(m=>nq(m.name)===nq(n)),hit=same.find(m=>dg(p).length>=9&&dg(m.phone)===dg(p));
  if(hit){D.ui.tab='mem';D.ui.mview=hit.id;D.ui.msub='sum';render();scrollTo(0,0);toast('이미 등록된 회원이에요. 이 화면에서 💰 결제를 눌러 주세요.');return}
  A.memNew();const m=mem(D.ui.mview);if(!m)return;m.name=n;if(p)m.phone=p;save();render();toast(same.length?`같은 이름의 회원이 ${same.length}명 있어요. 다른 분이 맞는지 확인해 주세요.`:'상담 내용의 이름·연락처를 채웠어요. 확인하고 저장해 주세요.')}

// CZ: 설정의 업데이트 내역(날짜별 · 늘 볼 수 있음)과 사용법. 센터 앱 것은 같은 주소의 news.json 을 읽어 함께 보여요 (없거나 못 읽으면 수업 쪽만)
const HOW=[['매일 쓰는 것',[
  ['🧩 하던 운동에서 골라 시작 · 미리 담기',['[✏ 수업]을 누르면 그 회원이 하던 운동이 부위별로 나와요. 오래 쉰 부위가 위예요.','할 운동을 순서대로 누르고 [▶ 수업 시작]을 누르세요.','미리 골라 두려면: 홈 [💬 내일 수업]에서 이름 옆 🧩, 또는 일정에서 예약을 누르고 [🧩 할 운동 미리 담기].','담아 두면 수업 시작할 때 이미 골라져 있어요. 그 자리에서 바꿔도 돼요.']],
  ['수업 시작하고 기록하기',['수업 탭 → 오늘 수업에서 회원 옆 [✏ 수업]을 누르세요.','맨 위에서 오늘 불편한 정도(0~10)를 한 번만 누르세요. 없으면 [😊 불편한 곳 없음]이에요. 처음 적은 점수가 시작점이 되고, 다음부터 "처음 → 오늘"로 비교돼요.','운동마다 지난번 숫자가 보여요. 같으면 [✔ 지난번과 같음], 올렸으면 [＋2.5]를 누르세요. 다르면 [✏ 고치기]를 누르세요. 지난 숫자가 채워져 있으니 바뀐 것만 고치면 돼요. 운동 이름을 누르면 접혀요.','푸시업은 무게 대신 스미스머신 바 높이예요. 숫자만 적으면(7) 「바 높이 7칸」이 되고 [−1칸]을 누르면 한 칸 낮아져요.','2인 수업의 세트 운동은 「57/50」이 두 분 무게예요. 운동마다 다르면 [운동마다 다르게 적기]를 누르세요.','세트 운동(하이로우+미드로우)은 운동마다 무게 칸이 따로 나와요. [−] [＋]를 누르거나 숫자를 눌러 적으세요.','운동을 더 넣을 때는 [＋ 추가] → 최근 운동 말풍선을 한 개나 여러 개 누르고 맨 아래 [넣기]를 누르세요.','누르지 않은 운동은 기록되지 않아요. 안 한 운동은 닫을 때 [안 했어요]를 누르면 빠져요.','잘못 넣은 운동은 그 운동을 누르고 [🗑]를 누르세요. 여러 개면 본운동 맨 아래 [🗑 빼기]를 누르고 줄마다 [빼기]를 누르세요. 바로 [↩ 되돌리기]도 떠요.','다 했으면 위쪽 [닫기]를 누르고 수업 후 점수를 누르세요.','날짜·컨디션·강도·체중은 [⚙ 더 적기], 메모·과제·사진은 맨 아래 칸에 있어요. 예전 화면이 편하면 그 안의 [예전 화면으로]를 누르세요.']],
  ['출석 · 노쇼 · 취소 표시하기',['수업 탭이나 일정 탭의 오늘 수업에서 [✔ 출석]을 누르세요.','노쇼나 취소는 옆의 [⋯]를 누르면 나와요.']],
  ['예약 추가하기',['일정 탭의 주간 표에서 빈 칸을 누르세요.','회원과 시간을 고르고 저장하세요.']],
  ['다음 수업에 할 것 적어 두기',['수업 기록 화면 위의 [메모]를 누르세요.','「📌 다음 수업에 할 것」에 적으세요. 회원에게는 안 보여요.','다음 수업 전에 수업 탭의 「⏭ 다음 수업」 칸에 나와요.']],
  ['쉬는 시간 재기',['운동을 기록하는 동안 오른쪽 아래 ⏱를 누르고 시간을 고르세요.']]]],
 ['회원',[
  ['지난 수업 무게 빨리 보기',['회원을 누르면 [📒 지난 무게] 표가 먼저 나와요. 운동마다 최근 3번이고, ▲는 바로 앞 기록보다 무게가 오른 거예요.','숫자를 누르면 그날 수업 기록이 열려요.']],
  ['새 회원 등록하고 결제 넣기',['회원 탭 → [+ 회원 등록]에서 이름과 연락처를 적고, 나머지는 해당하는 단추를 누르세요. 이름만 적어도 돼요.','[✔ 등록하기]를 누르세요.','「🧭 다음 할 일」에서 [📅 예약]으로 첫 수업을 잡고 [💰 결제]를 누르세요. 결제 창이 바로 열려요.','횟수와 금액을 넣고 저장하면 남은 횟수와 만기일이 회원 카드에 나와요.'],1],
  ['남은 횟수 · 만기일 · 미수금 보기',['회원 탭에서 이름을 누르면 맨 위 카드에 있어요.','챙길 회원만 모아 보려면 회원 탭 → [💰 만기·미수]를 누르세요. 수업 탭의 「먼저 할 일」에서도 열려요.','고칠 때는 [💰 결제]를 누르세요.'],1],
  ['홀딩 넣기',['회원 탭에서 이름 → 요약 → 기본 정보를 누르세요.','「⏸ 홀딩」의 [＋ 홀딩 등록]에서 기간을 넣으세요.']],
  ['라카 배정하기',['회원 탭 → [🔑 라카]를 누르세요.','빈 번호를 누르고 회원을 고르세요.']],
  ['변화 사진 이미지 보내기',['회원 탭에서 이름 → [성과] → [📤 보내기·저장]을 누르세요.','[📷 카톡용 성과 이미지 만들기]를 누르고 보내세요. 사진은 회원 동의를 받은 것만 써 주세요.']]]],
 ['센터 키우기',[
  ['하루 마무리하기',['수업 탭 → [🧾 오늘 마무리]를 누르세요. 마지막 수업이 끝나면 홈 「먼저 할 일」에서도 바로 가요.','색이 있는 버튼이 아직 안 된 일이에요. 하나씩 누르면 ✔로 바뀌고, 다 된 분은 한 줄로 접혀요.','안 오신 분은 [안 왔어요]를 누르세요.'],1],
  ['다음 수업에 할 것 적어 두기',['수업을 닫을 때 나오는 [✅ 마무리 체크] 창에서 「📌 다음 수업에 할 것」을 누르세요. 여러 개 눌러도 돼요.','다음 수업 기록을 열면 위쪽에 체크 목록으로 나와요. 적은 무게로 하면 저절로 체크되고, 나머지는 눌러서 체크하세요.']],
  ['재평가하고 다음 단계 이야기하기',['회원 탭 → [📐 재평가]를 누르세요. 오늘 수업이 있는 분이 맨 위예요.','[시작]을 누르고 화면의 5분 순서대로 하세요.','[⚡ 3분 재평가]를 누르고 나오는 것만 톡톡 누르세요. 적는 대로 저장돼요.','첫 재평가는 비교 기준이 되고, 다음번엔 같은 항목만 다시 물어봐요.','모든 항목을 적으려면 [✏ 표로 자세히 적기]를 누르세요.']],
  ['처음 사진과 같은 자세로 찍기',['첫 사진은 상담카드의 [📷 촬영]으로 정면 → 측면 → 후면 순서로 찍어 두세요. 노란 가운데선을 몸 가운데에 맞춰요.','예전에 찍어 둔 사진이 있으면 회원 탭 → [📐 재평가] → [시작] → [🖼 처음 사진 고르기]로 사진첩에서 넣으세요.','다음번엔 회원 탭 → [📐 재평가] → [시작] → [📷 처음과 같은 자세로 찍기]를 누르세요.','흐리게 보이는 처음 사진에 발끝과 어깨를 맞추고 찍으세요. 막대로 진하기를 바꿔요. 흐린 사진은 찍힌 사진에 안 들어가요.','잘못 찍었으면 [✕ 방금 사진 빼기]를 누르고 다시 찍으세요. 겹치기 싫은 사진은 고른 뒤 [✕ 빼기]를 누르세요.']],
  ['운동 부위 추가하기 (수기 릴리즈 등)',['운동 탭 → 부위 그림 맨 끝 [＋ 부위 추가]를 누르세요.','이름을 적고, 웜업·쿨다운과 본운동 중 어디에서 고를지 누르세요.','넣을 운동을 고르거나 적고 맨 아래 버튼을 누르세요.','나중에 더 넣으려면 그 부위를 누르고 [＋ 운동 넣기]를 누르세요.','수기 릴리즈는 수업 기록의 웜업에 [✋ 풀어 준 곳] 칸으로 나와요. 오늘 풀어 준 곳만 누르면 돼요.']],
  ['줄여 쓴 운동 이름 잇기',['운동 탭 → [🔗 이름 잇기]를 누르세요.','맞는 이름을 누르면 지난 기록까지 이어져요. 없으면 [직접 찾기]를 누르거나 [없애기]로 목록에서 치우세요. 수업 기록은 그대로 남아요.','잘못 이었으면 맨 아래 [이은 이름 되돌리기]에서 돌리세요.']],
  ['회원 사례를 홍보 글감으로 쓰기',['회원 탭 → [✍️ 글감] 맨 위에서 회원을 고르고 [문구 복사]로 먼저 여쭤보세요.','답을 들으면 [글만 괜찮아요]나 [사진도 괜찮아요]를 누르세요.','[글감 복사]를 눌러 쓰고, 올린 뒤에는 어디에 올렸는지 눌러 두세요.']],
  ['재평가 결과 한 장 만들기',['회원 탭 → [📐 재평가] → [시작] → [📄 결과 한 장 만들기]를 누르세요.','처음·지금 사진과 넣을 숫자를 고르고, 회원께 드릴 한마디를 적으세요.','[카톡 등으로 보내기]나 [이미지 저장]을 누르세요.']],
  ['이달의 리포트 보내기',['회원 탭 → [📅 리포트] → [▶ 안 보낸 분부터 보내기]를 누르세요.','이미지를 확인하세요. 한마디는 [추천 문장]을 누르면 바로 들어가고, 직접 적으려면 적은 뒤 [한마디 넣기]를 누르세요.','[보내고 다음 분]을 누르세요. 다른 방법으로 보냈으면 [보냈어요], 이번엔 안 보내면 [건너뛰기]를 누르세요.']],
  ['떨어진 숫자 나만 보기',['회원 탭 → [🔒 나만 보기]에 최근 4주가 그 전보다 떨어진 분이 모여요.','원인과 수업 때 할 일을 읽고, 챙겼으면 [확인했어요]를 누르세요. 2주 동안 숨겨져요.','회원에게 나가는 이미지와 리포트에는 이 내용이 들어가지 않아요.']],
  ['신규 회원 첫 4주 챙기기',['회원 탭 → [🌱 첫 4주]를 누르세요.','빨간 글씨가 있는 분부터 [📅 예약]으로 다음 수업을 잡으세요.']],
  ['소개해 준 분 적기',['회원 탭 → [🗂 더 보기] → [🎁 소개]에서 누가 소개했는지 고르세요.','그만두신 분이나 회원이 아닌 분은 「✏ 이름 적기」를 고르고 이름을 적으세요. 누군지 모르면 「모름」을 고르세요.']],
  ['블로그·인스타 글감 뽑기',['회원 탭 → [🗂 더 보기] → [✍️ 글감]에서 주제를 고르고 [복사]를 누르세요.','올린 뒤 [블로그에 올림]이나 [인스타에 올림]을 누르면 기록돼요.']]]],
 ['설정',[
  ['두 앱 함께 백업하기',['설정 → [백업·복원] → [💾 두 앱 함께 백업]을 누르세요.','휴대폰은 드라이브로 보내고, 컴퓨터는 저장하세요. 일주일에 한 번이면 충분해요.'],1],
  ['백업으로 되살리기',['설정 → [백업·복원] → [백업에서 복원]에서 파일을 고르세요.','개수를 확인하고 [확인]을 누르세요. 잘못했으면 앱을 닫기 전에 [↩ 방금 복원 되돌리기]를 누르세요.'],1],
  ['새 휴대폰 · 컴퓨터 연결하기',['쓰던 기기에서 설정 → [기기 연동] → [📱 새 기기 연결 코드 복사]를 누르세요.','새 기기에서 같은 주소를 열고 설정 → [기기 연동]의 「연결 코드」에 붙여넣은 뒤 [연결하기]를 누르세요. 수업과 매출이 같이 연결돼요.','코드는 비밀번호와 같아요. 본인 기기끼리만 옮기고, 붙여넣은 뒤에는 바로 지우세요.','두 기기에서 따로 적은 것은 자동으로 합쳐져요. 같은 칸을 다르게 적었을 때만 어느 쪽을 쓸지 물어봐요.'],1],
  ['실수로 지운 기록 되살리기',['설정 → [백업·복원] → 「🗑 최근 삭제한 기록」에서 고르세요. 지운 그 기기에서 30일 동안만 보여요.']],
  ['안 지웠는데 기록이 없어졌을 때',['설정 → [백업·복원] → [🛟 없어진 기록 찾기]를 누르세요.','없어진 수업·회원·부위·운동 옆 [되살리기]를 누르세요. 다른 기기에서 일부러 지운 것도 같이 나오니 이름과 날짜를 보고 고르세요.','없으면 그 기록을 적었던 다른 기기에서도 찾아보세요. 이 기능이 생긴 2026년 12월 27일 이후에 없어진 것만 나와요.'],1],
  ['화면이 예전 그대로일 때',['앱을 완전히 닫았다가 다시 여세요.','그래도 같으면 인터넷 연결을 확인하고 한 번 더 여세요.']]]]];
let CNEWS=null,cnAsk=false;
function cnGet(){if(cnAsk||location.protocol==='file:'||!inOne())return;cnAsk=true;fetch(new URL('../nbf-center-app/news.json',location.href),{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||j.v!==1)return;const S=(x,n)=>typeof x==='string'?x.slice(0,n):'';
  CNEWS={news:(Array.isArray(j.news)?j.news:[]).slice(0,40).map(x=>[S(x&&x.t,60),S(x&&x.s,300),/^\d{4}-\d\d-\d\d$/.test(x&&x.d)?x.d:'']).filter(x=>x[0]),how:(Array.isArray(j.how)?j.how:[]).slice(0,20).map(x=>[S(x&&x.t,60),(Array.isArray(x&&x.s)?x.s:[]).slice(0,8).map(y=>S(y,200)).filter(Boolean)]).filter(x=>x[0]&&x[1].length)};
  if(D.ui.tab==='set'&&!MODAL&&['news','help'].includes(D.ui.stk))render()}).catch(()=>{cnAsk=false})}
function updHtml(){const two=!!(CNEWS&&CNEWS.news.length),A=NEWS.map(x=>[...x.slice(0,2),x[2]||'','📓 수업']).concat(two?CNEWS.news.map(x=>[...x,'💰 매출']):[]),ds=[...new Set(A.map(x=>x[2]))].sort((a,b)=>b.localeCompare(a)),li=x=>`<div style="padding:9px 0;border-top:1px solid var(--ln)"><b style="font-size:14px">${h(x[0])}</b>${two?` <span class="sub">${x[3]}</span>`:''}<div class="sub" style="margin-top:2px;line-height:1.5">${h(updTrim(x))}</div></div>`;
  return `<div class="card"><div class="nm">🆕 업데이트 내역</div>${ds.map((d,i)=>{const L=A.filter(x=>x[2]===d);return `<details${i?'':' open'} style="margin-top:8px"><summary><b>${d?`${+d.slice(5,7)}월 ${+d.slice(8)}일`:'그 이전'}</b> <span class="sub">${L.length}가지</span></summary>${L.map(li).join('')}</details>`}).join('')}</div>`}
function howHtml(){const it=x=>`<details style="border-top:1px solid var(--ln);padding:3px 0"><summary style="padding:8px 0;font-size:14.5px;font-weight:700">${h(x[0])}</summary><ol style="margin:0 0 8px;padding-left:22px;font-size:14px;line-height:1.65">${x[1].map(s=>`<li>${h(s)}</li>`).join('')}</ol></details>`,G=HOW.map(g=>[g[0],g[1].filter(x=>!x[2]||inOne())]).concat(CNEWS&&CNEWS.how.length?[['매출',CNEWS.how]]:[]);
  return `<div class="card"><div class="nm">📖 사용법</div><div class="note">하고 싶은 일을 누르면 순서가 나와요.</div>${G.map(g=>`<div style="margin-top:12px;font-size:13px;font-weight:800;color:#53707f">${h(g[0])}</div>${g[1].map(it).join('')}`).join('')}<div class="row" style="margin-top:10px"><button class="btn s o" data-act="gMap">기능 지도 보기</button><button class="btn s o" data-act="gShow">시작 가이드 다시 켜기</button></div></div>`}
guideSet=function(){return howHtml()};
setNews=function(){if(D.ui.tab!=='set')return;cnGet();const M=$('#main');if(!M||M.querySelector('.setnews'))return;let t='';try{t=typeof tipCard==='function'?tipCard()||'':''}catch(e){}const w=document.createElement('div');w.className='setnews';w.innerHTML=updHtml()+t;M.prepend(w)};
// 업데이트 내역을 열어 봤으면 'N' 표시와 수업 탭의 새 기능 알림을 다음부터 숨겨요
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='set'&&D.ui.stk==='news'&&D.ui.news!==NEWS_V){D.ui.news=NEWS_V;D.ui.newsN=NEWS.length;save()}}catch(e){}return r}}

// DA: 만기·미수·남은 횟수를 한 번에 — 센터 앱이 적어 둔 값을 보기만. 진행중 회원만, 급한 순서로
const updTrim=x=>{const t=String(x[0]||''),b=String(x[1]||'');return b.startsWith(t)?b.slice(t.length).replace(/^[\s.:·]+/,''):b};
function payDue(){const T=new Date(today()+'T00:00');return hubAct().filter(m=>!isHold(m)).map(m=>{const x=ctrSum(m);if(!x)return null;const e=/^\d{4}-\d\d-\d\d$/.test(x.e||'')?Math.round((new Date(x.e+'T00:00')-T)/864e5):null,u=+x.u||0,r=remain(m),w=[];
    if(u>0)w.push([`미수 ${Math.round(u).toLocaleString('ko-KR')}원`,'r']);if(e!=null&&e<=14)w.push([e<0?`만기 ${-e}일 지남`:e?`만기 ${e}일 남음`:'오늘 만기',e<0?'r':'y']);if(r!=null&&r<=3)w.push([r<=0?'횟수 다 씀':`${r}회 남음`,r<=0?'r':'y']);
    return w.length?{m,w,k:Math.min(u>0?-1000:999,e==null?999:e,r==null?999:r*3)}:null}).filter(Boolean).sort((a,b)=>a.k-b.k||String(a.m.name).localeCompare(String(b.m.name),'ko'))}
{const old=Object.entries(HUB);for(const k in HUB)delete HUB[k];
  HUB.due=['💰','만기·미수',()=>payDue().length||'',()=>{const L=payDue(),any=hubAct().some(m=>ctrSum(m));if(!any)return '<div class="bx y">아직 매출 쪽 값을 못 읽었어요. 아래 메뉴의 [매출]을 한 번 연 뒤 다시 눌러 주세요.</div>';
    return `<div class="sub" style="margin-bottom:8px">미수 · 만기 14일 이내 · 3회 이하. 홀딩 중인 회원은 빼고 보여요.</div>${L.length?`<div class="card">${L.map(x=>hubRow(x.m,`<span class="pyl" style="margin-top:4px">${x.w.map(w=>`<span class="pyc ${w[1]}">${w[0]}</span>`).join('')}</span>`,inOne()?`<button class="btn s o" data-act="goPay" data-id="${x.m.id}">💰 결제</button>`:'')).join('')}</div>`:'<div class="bx g">지금 챙길 회원이 없어요 👍</div>'}`}];
  old.forEach(([k,v])=>HUB[k]=v)}
{const _gp=PRO_ACT.goPay;PRO_ACT.goPay=function(b){if(MODAL&&b&&b.closest&&b.closest('#modal'))setTimeout(closeM,0);return _gp.apply(this,arguments)}}

// DB: 넓은 화면(1100px 이상) — 수업 홈·일정·회원 목록·설정을 두 칸·여러 칸으로. 휴대폰·태블릿과 수업 기록 화면은 그대로
function wideFit(){const B=document.body,M=$('#main'),u=D.ui,t=u.tab,home=t==='cls'&&!u.sid,k=home?'cls':t==='cal'?'cal':t==='mem'&&!mem(u.mview)?'mem':t==='set'?'set':'';['cls','cal','mem','set'].forEach(x=>B.classList.toggle('w-'+x,x===k));if(!M)return;
  const R=k==='cls'?M.querySelector(':scope>.nxc'):null,C=k==='cal'?M.querySelector(':scope>.cdp'):null,l=R?R.previousElementSibling:C,r=R||(C&&C.nextElementSibling),ok=!!(l&&r&&l.classList.contains('card')&&l.style.display!=='none'&&r.style.display!=='none');
  B.classList.toggle('w-duo',ok);if(ok){l.classList.add('wl');r.classList.add('wr2')}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{wideFit()}catch(e){errLog&&errLog(e,'wideFit')}return r}}
{const st=document.createElement('style');st.textContent=`@media(min-width:900px){header{padding-left:max(16px,calc((100vw - var(--mw,720px))/2 + 12px));padding-right:max(16px,calc((100vw - var(--mw,720px))/2 + 12px))}body.two{--mw:1180px}}
@media(min-width:1100px){body.w-cls,body.w-cal,body.w-mem,body.w-set{--mw:1160px}body.w-cls main,body.w-cal main,body.w-mem main,body.w-set main{max-width:1160px}
body.w-duo main{display:grid;column-gap:14px;align-items:start;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}body.w-duo.w-cal main{grid-template-columns:400px minmax(0,1fr)}body.w-duo main>*{grid-column:1/-1;min-width:0}body.w-duo main>.wl{grid-column:1}body.w-duo main>.wr2{grid-column:2}
body.w-mem .mdt6{grid-template-columns:repeat(6,minmax(0,1fr))}body.w-mem .mgrid{grid-template-columns:repeat(5,minmax(0,1fr))}body.w-set .stt{grid-template-columns:repeat(8,minmax(0,1fr))}}`;document.head.appendChild(st)}

// DC: 수업 홈 '먼저 할 일'에 만기·미수 한 줄 (한 앱 안에서만)
{const _hc=homeCard;homeCard=function(){const r=_hc.apply(this,arguments);try{if(!inOne())return r;const L=payDue();if(!L.length)return r;const red=L.filter(x=>x.w.some(w=>w[1]==='r')).length,row=`<div class="hmt" data-act="hubO" data-k="due">💰 만기·미수 ${L.length}명${red?` · 급한 분 ${red}명`:''} <span class="sub">›</span></div>`;
  return hmAdd(r,row)}catch(e){}return r}}

// DD: 매출 쪽에서 설정의 한 칸을 바로 열기 (act 'set:<칸>') — 화면만 옮기고 아무것도 실행하지 않음
addEventListener('message',e=>{try{const d=e.data;if(!inOne()||e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls')return;const k=(/^set:([a-z]{2,8})$/.exec(String(d.act||''))||[])[1];if(!k||!SETT.some(x=>x[0]===k))return;
  closeM();D.ui.tab='set';D.ui.stk=k;render();const g=document.querySelector('#main .stt'),H=(document.querySelector('header')||{}).offsetHeight||0;let p=g&&g.nextElementSibling;while(p&&(p.style.display==='none'||!p.offsetHeight))p=p.nextElementSibling;scrollTo(0,p?Math.max(0,p.getBoundingClientRect().top+scrollY-H-10):0)}catch(x){errLog&&errLog(x,'setGo')}});

// DE: 기기 연결 한 번으로 — 코드 하나(NBA1.)에 수업·매출 연결 값을 함께. 값은 parent.NBF_CONN 으로만 오가고 바로 비움. 저장·백업·메시지에는 남기지 않음. 다른 곳에 연결된 기기는 바꾸지 않음
const ocOn=()=>{try{return inOne()&&window.parent.NBF_CONN1===1}catch(e){return false}},ocUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec(\?\S*)?$/.test(String(u||''));
const ocEnc=o=>'NBA1.'+b64e(o).slice(5);
function ocDec(t){const x=String(t||'').replace(/[\s\u200B-\u200D\uFEFF\u00A0]/g,''),k=x.match(/NBA1[.·]?([A-Za-z0-9+\/_=-]+)/i),o=k?b64d('NBC1.'+k[1]):/NBC1/i.test(x)?b64d(x):null;if(!o||!ocUrl(o.u)||!o.t)return null;const c=k&&o.c&&ocUrl(o.c.u)&&o.c.t?{u:String(o.c.u),t:String(o.c.t)}:null;return k&&!c?null:{u:String(o.u),t:String(o.t),c}}
function ocAsk(act,want){return new Promise(ok=>{const end=v=>{clearTimeout(tm);removeEventListener('message',f);ok(v)},tm=setTimeout(()=>end('late'),25000),f=e=>{const d=e.data;if(e.origin!==location.origin||e.source!==window.parent||!d||d.nbf!==1||d.go!=='cls')return;const a=String(d.act||'');if(want.includes(a))end(a.slice(5))};addEventListener('message',f);window.parent.postMessage({nbf:1,go:'ctr',act},location.origin)})}
let OCC='',ocBusy=false;
{const _sh=syncHTML;syncHTML=function(){let r=_sh.apply(this,arguments);if(!ocOn())return r;const box=t=>`<div class="fld"><label>${t}</label><input id="oc_code" placeholder="NBA1.…" autocomplete="off" autocapitalize="off" spellcheck="false"></div><button class="btn w" data-act="ocGo">연결하기</button>`;
  if(syncOn()){r=r.replace('data-act="syncCode">다른 기기용 연결 코드 복사','data-act="ocMake">📱 새 기기 연결 코드 복사');r=r.replace(/<div class="row">(<button class="btn grow" data-act="syncNow">[^<]*<\/button>)(<button class="btn o )grow(" data-act="ocMake">)/,(m,x,y,z)=>x.replace('btn grow','btn w')+y+'w" style="margin-top:8px'+z).replace(/(data-act="ocMake">[^<]*<\/button>)<\/div>/,'$1');const i=r.lastIndexOf('</div>');return r.slice(0,i)+`<details style="margin-top:10px"><summary>다른 기기에서 받은 코드 넣기</summary>${box('연결 코드')}</details><details style="margin-top:8px"><summary>수업만 연결하는 코드</summary><button class="btn o w" style="margin-top:8px" data-act="syncCode">수업만 연결하는 코드 복사</button></details></div>`}
  return r.replace('<div class="nm">PC·핸드폰 연동</div>',`<div class="nm">PC·핸드폰 연동</div><div class="bx g" style="margin-bottom:12px"><b>📱 이미 쓰는 기기가 있으면 이것만 하세요</b>${box('쓰던 기기에서 복사한 연결 코드')}<div class="sub" style="margin-top:6px">수업과 매출이 같이 연결돼요.</div></div>`)}}
Object.assign(PRO_ACT,{
  async ocMake(){if(ocBusy||!syncOn())return;ocBusy=true;OCC='';let c=null,a='';try{window.parent.NBF_CONN=null;a=await ocAsk('conn:get',['conn:ready','conn:fail']);const x=(window.parent.NBF_CONN||{}).ctr;if(a==='ready'&&x&&ocUrl(x.u)&&x.t)c={u:x.u,t:x.t}}catch(e){}finally{try{window.parent.NBF_CONN=null}catch(e){}ocBusy=false}
    if(c&&!ocUrl(SY.url))c=null,a='';if(!c){openM('📱 새 기기 연결',()=>`<div class="bx y"><b>${a==='ready'?'매출 쪽 기기 연동이 꺼져 있어요.':'매출 쪽 연결 정보를 못 읽었어요.'}</b><br>${a==='ready'?'매출 쪽 기기 연동을 먼저 켜면 코드 하나로 둘 다 연결할 수 있어요.':'아래 메뉴의 [매출]을 한 번 연 뒤 다시 눌러 주세요.'}</div>${a==='ready'?'<button class="btn w" data-act="setCtr" data-k="sync">☁️ 매출 쪽 기기 연동 열기</button>':''}`);return}
    OCC=ocEnc({u:SY.url,t:syncTok(),c});openM('📱 새 기기 연결',()=>`<div class="bx r"><b>⚠ 이 코드는 아무에게도 보내지 마세요</b><br>코드를 가진 사람은 수업 기록, 회원 연락처, 매출을 모두 볼 수 있고 바꿀 수도 있어요. 직원이나 단체 대화방에도 보내면 안 돼요.</div><div class="card"><ol style="margin:0;padding-left:20px;line-height:1.8"><li>아래 버튼으로 코드를 복사하세요.</li><li>본인만 보는 곳(메모, 나와의 채팅)으로 새 기기에 옮기세요.</li><li>새 기기에서 설정 → <b>기기 연동</b>에 붙여넣고 <b>[연결하기]</b>를 누르세요.</li><li>연결되면 메모와 대화에서 코드를 <b>바로 지우세요</b>.</li></ol></div><button class="btn w" data-act="ocCopy">🔐 확인했어요 · 코드 복사</button>`)},
  ocCopy(){const c=OCC;OCC='';closeM();if(!c){toast('다시 한 번 눌러 주세요.');return}copy(c,'복사했어요. 본인 기기에만 붙여넣고 바로 지워 주세요.')},
  async ocGo(){const i=$('#oc_code');if(!i||ocBusy)return;await ocRun(i.value);const j=$('#oc_code');if(j)j.value=''}});
async function ocRun(txt){const o=ocDec(txt);if(!o){openM('📱 기기 연결',()=>'<div class="bx y"><b>연결 코드를 읽지 못했어요.</b><br>중간에 잘렸을 수 있어요. 쓰던 기기에서 코드를 다시 복사해 전체를 붙여넣어 주세요.</div>');return}
  ocBusy=true;const L=[],show=()=>openM('📱 기기 연결',()=>L.map(x=>`<div class="bx ${x[0]}">${x[1]}</div>`).join('')+(ocBusy?'<div class="note">연결하는 중이에요. 잠시만 기다려 주세요…</div>':'<button class="btn w" style="margin-top:12px" data-act="mclose">확인</button>'));let fresh=false,good=false;show();
  try{if(syncOn()){good=SY.url===o.u&&syncTok()===o.t;L.push(good?['g','📓 수업: 이미 연결돼 있어요.']:['r','📓 이 기기는 다른 수업 기록에 연결돼 있어서 아무것도 바꾸지 않았어요. 바꾸려면 [연동 해제]를 먼저 눌러 주세요.'])}
    else{const old={url:SY.url,token:SY.token,rev:SY.rev,hash:SY.hash,dbrev:SY.dbrev,dbhash:SY.dbhash,v:SY.v},ck=(D.cfg||{}).syncToken||'';Object.assign(SY,{url:o.u,token:o.t,rev:0,hash:'',dbrev:0,dbhash:''});D.cfg.syncToken='';let r=null;try{r=await api({action:'ping'})}catch(e){}
      if(r&&r.ok){SY.v=r.v||1;lsSet(PHK,{});lsSet(PDK,[]);syncSave();save();fresh=good=true;L.push(['g','📓 수업: 연결됐어요.'])}else{Object.assign(SY,old);D.cfg.syncToken=ck;L.push(['r',r&&r.error==='auth'?'📓 코드가 옛날 것이에요. 쓰던 기기에서 다시 복사해 주세요.':'📓 연결하지 못했어요. 인터넷을 확인하고 다시 해 주세요. 바뀐 것은 없어요.'])}}
    if(good&&o.c){if(!ocOn())L.push(['y','💰 매출은 하나로 합친 앱(one.html)에서 붙여넣어야 연결돼요.']);
      else{show();let a='fail';try{window.parent.NBF_CONN={ctr:o.c,cls:{u:o.u,t:o.t}};a=await ocAsk('conn:put',['conn:done','conn:same','conn:diff','conn:fail','conn:none'])}finally{try{window.parent.NBF_CONN=null}catch(e){}}
        L.push(a==='done'?['g','💰 매출: 연결됐어요.']:a==='same'?['g','💰 매출: 이미 연결돼 있어요.']:a==='diff'?['r','💰 매출은 다른 기록에 연결돼 있어서 바꾸지 않았어요.']:['r','💰 매출은 연결하지 못했어요. 같은 코드로 한 번 더 해 주세요.']);
        if((a==='done'||a==='same')&&!cOn()){CC={u:o.c.u,t:o.c.t};cSave();if(!await cPull(true)&&!cHas())L.push(['y','회원의 남은 횟수는 잠시 뒤 자동으로 나와요.'])}}}
    else if(good)L.push(['y','이 코드는 수업만 연결하는 코드예요. 매출까지 연결하려면 쓰던 기기에서 [📱 새 기기 연결 코드 복사]를 눌러 주세요.'])}
  finally{ocBusy=false}
  if(D.ui.tab==='set')render();show();if(fresh)await pull()}
PRO_ACT.syncConnect=function(){const v=($('#sy_code')||{}).value||'';return /NBA1/i.test(v)?ocRun(v):SYNC_ACT.syncConnect.apply(this,arguments)};

// DF: 기기 연동 맨 위에 이 기기의 수업·매출 연결 상태 (켜짐 여부만 읽고 값은 쓰지 않음)
function ctrLinked(){try{const x=JSON.parse(localStorage.getItem('nbf_sync'))||{};return !!(x.url&&x.token)}catch(e){return false}}
{const _sh=syncHTML;syncHTML=function(){const r=_sh.apply(this,arguments);if(!ocOn())return r;const a=syncOn(),b=ctrLinked(),t=+localStorage.getItem('nbfc_lastsync')||0,x=new Date(t),line=(on,n,s)=>`<div style="padding:2px 0">${on?'✅':'⬜'} <b>${n}</b> ${on?'연결됨':'아직 연결 안 됨'}${s||''}</div>`;
  const box=`<div class="bx ${a&&b?'g':'y'}" id="ocst" style="margin-bottom:12px">${line(a,'📓 수업',a&&t?` <span class="sub">· 마지막 ${x.getMonth()+1}/${x.getDate()} ${x.toTimeString().slice(0,5)}</span>`:'')}${line(b,'💰 매출')}<div class="sub" style="margin-top:4px">${a&&b?'이 기기는 둘 다 연결돼 있어요. 따로 하실 일이 없어요.':a||b?'한쪽만 연결돼 있어요. 다른 기기가 둘 다 연결돼 있으면 거기서 복사한 코드를 아래에 넣어 주세요.':'다른 기기와 함께 쓰려면 아래에서 연결해 주세요.'}</div></div>`;
  return r.replace('<div class="nm">PC·핸드폰 연동</div>','<div class="nm">PC·핸드폰 연동</div>'+box)}}

// DG: 센터 키우기 네 칸 — 재평가 때 · 신규 첫 4주 · 소개 · 글감. 새로 저장하는 것은 회원의 revSkip(이번엔 넘김 날짜)뿐이고 refBy·calls·__posts 는 원래 있던 칸
function josa(w){const c=String(w||'').trim().slice(-1).charCodeAt(0);return c>=0xac00&&c<=0xd7a3&&(c-0xac00)%28?'이':'가'}
function hmAdd(r,row){if(r.includes('hmtd')&&r.endsWith('</details></div>')){const i=r.lastIndexOf('hmtd');return r.slice(0,i)+r.slice(i,-16).replace(/(<b class="hmn"[^>]*>)(\d+)/,(m,a,n)=>a+(+n+1))+row+'</details></div>'}
  if(!r.includes('hmtd')&&r.endsWith('</div>'))return r.slice(0,-6)+`<details class="bx y hmtd" style="margin-top:8px"${D.ui.hmTd?' open':''}><summary data-act="hmTd"><b>👉 오늘 먼저 할 일</b> <b class="hmn" style="position:static;display:inline-block">1</b> <span class="sub">${D.ui.hmTd?'접기':'펼치기'}</span></summary>${row}</details></div>`;return r}
function td2(){const o={};try{(calOn()?dayLessons(today()):[]).forEach(r=>{if(r.st!=='cancel'&&r.st!=='noshow'&&!o[r.m.id])o[r.m.id]=r.start||'오늘'})}catch(e){}return o}
const pyl=a=>`<span class="pyl" style="margin-top:4px">${a.map(w=>`<span class="pyc ${w[1]||''}">${h(w[0])}</span>`).join('')}</span>`;
function revAll(){const T=td2(),near=[],wait=[];hubAct().forEach(m=>{if(isHold(m)||isLost(m))return;const a=sessAsc(m.id),n=a.length;if(n<3)return;const ld=lastRev(m),r=remain(m);if(ld&&daysSince(ld)<=30)return;if(m.revSkip&&daysSince(m.revSkip)<14)return;
    const x={m,n,r,ld,t:T[m.id]||'',p:revPlanned(m)?m.revPlan:''};if(r!=null&&r<=5||x.p===today())near.push(x);else if(a.filter(s=>!ld||s.date>ld).length>=10)wait.push(x)});
  const so=(a,b)=>(!!b.t)-(!!a.t)||String(a.t).localeCompare(String(b.t))||(a.r??99)-(b.r??99);return{near:near.sort(so),wait:wait.sort(so)}}
const revRow=x=>hubRow(x.m,pyl([x.t?[`오늘 ${x.t} 수업`,'g']:0,x.r==null?0:[x.r<=0?'횟수 다 씀':`${x.r}회 남음`,x.r<=2?'r':'y'],x.p&&x.p!==today()?[`${md(x.p)} 예정`]:0,[x.ld?`지난 재평가 ${md(x.ld)}`:'재평가 기록 없음']].filter(Boolean)),`<button class="btn s${x.t?'':' o'}" data-act="revGo" data-id="${x.m.id}">시작</button>`);
function revHub(){const {near,wait}=revAll();return `<div class="sub" style="margin-bottom:8px">남은 횟수가 5회 이하인 회원이에요. 10회 넘게 재평가가 없는 분은 아래에 따로 모았어요.</div>${near.length?`<div class="card">${near.map(revRow).join('')}</div>`:'<div class="bx g">지금 재평가할 때가 된 회원이 없어요 👍</div>'}${wait.length?`<details class="card"><summary class="nm">10회 넘게 운동했는데 재평가가 없는 회원 ${wait.length}명</summary>${wait.map(revRow).join('')}</details>`:''}`}
function revFacts(m){const P=report(m),F=[];if(P.n)F.push(['함께한 시간',`${P.weeks||1}주 · ${P.n}회`]);if(P.p0!=null&&P.p1!=null)F.push(['불편감 (처음 → 최근)',`${fmt(P.p0)} → ${fmt(P.p1)}`]);if(P.vp>0)F.push(['회당 운동량',`+${Math.round(P.vp*100)}%`]);(P.imp||[]).slice(0,3).forEach(x=>F.push([x.l,`${x.i} → ${x.v}`]));return{P,F}}
function revGoHtml(m){const {P,F}=revFacts(m),C=revCmp(m),g=(P.imp||[])[0]?`「${P.imp[0].l}」 항목이 처음보다 좋아졌어요.`:P.p0!=null&&P.p1!=null&&P.p1<P.p0?`수업 때 적은 불편감 점수가 처음 ${fmt(P.p0)}에서 최근 ${fmt(P.p1)}로 낮아졌어요.`:P.vp>0?`한 번에 하는 운동량이 처음보다 ${Math.round(P.vp*100)}% 늘었어요.`:`${P.weeks||1}주 동안 ${P.n}번 꾸준히 나오셨어요.`;
  const st=stgOf(m),i=st?STG2.indexOf(st.s):-1,nx=i>=0&&STG2[i+1]?`「${STG2[i+1]}」 단계로 넘어가 볼게요.`:C.pri[0]?`「${C.pri[0].l}」에 집중해 볼게요.`:m.goal?`「${m.goal}」 목표에 맞춰 한 단계 올려 볼게요.`:'오늘 확인한 부분에 집중해 볼게요.';
  return `<button class="btn w" style="margin-bottom:10px;font-size:17px;padding:14px" data-act="rqO" data-id="${m.id}">⚡ 3분 재평가 ${rqCol(m)?'이어서 적기':'시작'}</button><div class="card"><div class="nm">⏱ 5분 순서</div><ol style="margin:6px 0 0;padding-left:20px;line-height:1.75"><li>지금 불편한 곳과 점수(0~10)를 여쭤보기</li><li>처음과 <b>같은 자리·같은 자세</b>로 사진 찍기 (동의하신 분만)</li><li>처음에 불편했던 움직임 1~2가지만 다시 보기</li><li>처음과 지금을 나란히 보여 드리고 다음 계획 말하기</li></ol><div class="sub" style="margin-top:6px">수술 후이거나 진료 중인 분은 의료진이 허락한 범위에서만 해 주세요.</div></div>
  <div class="card"><div class="nm">↔ 처음과 지금</div>${F.length>1?F.map(x=>kv(x[0],h(x[1]))).join(''):`${F.map(x=>kv(x[0],h(x[1]))).join('')}<div class="bx y" style="margin-top:6px">아직 비교할 처음 기록이 적어요. <b>오늘 적는 값이 다음번 비교 기준</b>이 돼요.</div>`}</div>
  <div class="card"><div class="nm">💬 이렇게 말해 보세요</div><div class="bx g" style="margin-top:6px;line-height:1.7">“처음 오셨을 때와 오늘을 같이 볼게요.<br>${h(g)}<br>다음 8주는 ${h(nx)}”</div><div class="sub" style="margin-top:6px">숫자가 나빠진 항목이 있으면 숨기지 말고, 다음 계획의 이유로 말씀해 주세요.</div></div>
  ${revPh(m)}<button class="btn w" data-act="revCam" data-id="${m.id}">📷 ${mph(m).card.length||mph(m).rv.length?'처음과 같은 자세로 찍기':'기준이 될 첫 사진 찍기'}</button>${mph(m).card.length+mph(m).rv.length>1?`<button class="btn o w" style="margin-top:8px" data-act="baOpen" data-id="${m.id}">↔ 전후 사진 나란히 보기</button>`:''}<button class="btn w" style="margin-top:8px" data-act="rviOpen" data-id="${m.id}">📄 결과 한 장 만들기</button><button class="btn o w" style="margin-top:8px" data-act="revStart" data-id="${m.id}">✏ 표로 자세히 적기</button><button class="btn o w" style="margin-top:8px" data-act="planOpen" data-id="${m.id}">🗺 다음 12주 계획 보여 드리기</button><button class="btn o w" style="margin-top:8px" data-act="revSkip" data-id="${m.id}">이번엔 넘기기 (2주 뒤 다시)</button>`}
function new4L(){const cal=calOn(),now=Date.now();return hubAct().filter(m=>!isHold(m)&&!isLost(m)).map(m=>{const a=sessAsc(m.id);if(!a.length)return null;const d=daysSince(a[0].date);if(d<0||d>28)return null;const l=daysSince(a[a.length-1].date),c=a.filter(s=>daysSince(s.date)<14).length,nx=cal?nextOf(m,now):null,W=[];
    let ns=0;try{ns=Object.entries(attL()).filter(([k,v])=>v==='noshow'&&k.includes(m.id)).length}catch(e){}
    if(cal&&!nx)W.push(['다음 예약 없음','r']);if(l>=8)W.push([`마지막 수업 ${l}일 전`,nx&&daysSince(nx.d)>=-2?'y':'r']);if(d>=14&&c<3)W.push([`최근 2주 ${c}회`,'y']);if(ns)W.push([`노쇼 ${ns}번`,'y']);return{m,d,n:a.length,nx,W}}).filter(Boolean).sort((a,b)=>b.W.filter(w=>w[1]==='r').length-a.W.filter(w=>w[1]==='r').length||b.W.length-a.W.length||a.d-b.d)}
function new4Html(){const L=new4L();return `<div class="sub" style="margin-bottom:8px">첫 수업부터 28일 안인 회원이에요. 처음 한 달에 주 2회 습관이 잡히는지 봐 주세요.</div>${L.length?`<div class="card">${L.map(x=>hubRow(x.m,`${Math.floor(x.d/7)+1}주째 · 지금까지 ${x.n}회${x.nx?` · 다음 ${md(x.nx.d)} ${x.nx.t}`:''}${x.W.length?'<br>'+pyl(x.W):'<br>'+pyl([['잘 나오고 있어요','g']])}`,x.nx?'':`<button class="btn s" data-act="nxBook" data-id="${x.m.id}">📅 예약</button>`)).join('')}</div>`:'<div class="bx g">지금 첫 4주인 신규 회원이 없어요.</div>'}${calOn()?'':'<div class="note">구글 캘린더를 연결하면 다음 예약이 없는 분도 알려 드려요.</div>'}`}
const refMiss=()=>D.members.filter(m=>m.src==='지인 소개'&&!m.refBy);
function refHtml(){const G={},X={},miss=refMiss();D.members.forEach(m=>{const r=m.refBy&&mem(m.refBy);if(r)(G[r.id]=G[r.id]||[]).push(m)});D.members.forEach(m=>{if(m.refBy==='-'&&m.refNm)(X[m.refNm]=X[m.refNm]||[]).push(m)});const fix=D.members.filter(m=>m.src==='지인 소개'&&m.refBy);const L=Object.entries(G).map(([id,a])=>({m:mem(id),a})).concat(Object.entries(X).map(([n,a])=>({n,a}))).sort((a,b)=>b.a.length-a.a.length),nm=D.members.slice().sort((a,b)=>String(a.name).localeCompare(String(b.name),'ko'));
  const thx=x=>x.a.some(n=>{const s=n.created||((sessAsc(n.id)[0]||{}).date)||'';return s&&daysSince(s)<=30&&!(x.m.calls||[]).some(c=>c.t==='소개 감사'&&c.date>=s)});
  const ask=hubAct().filter(m=>!isHold(m)&&!isLost(m)&&!(m.calls||[]).some(c=>c.t==='소개 부탁'&&daysSince(c.date)<=90)).map(m=>({m,s:satHi(m),k:streakWk(m)})).filter(x=>x.s||x.k>=4).sort((a,b)=>(!!b.s)-(!!a.s)||b.k-a.k).slice(0,5);
  return `<div class="card"><div class="nm">🏅 소개해 주신 분</div>${L.length?L.map(x=>x.n?`<div style="padding:9px 0;border-top:1px solid var(--ln)"><b>${h(x.n)}</b> <span class="sub">지금 회원 아님</span><div class="sub"><b>${x.a.length}명</b> · ${x.a.map(n=>h(n.name)).join(', ')}</div></div>`:hubRow(x.m,`<b>${x.a.length}명</b> · ${x.a.map(n=>h(n.name)).join(', ')}`,thx(x)?`<button class="btn s o" data-act="refCall" data-id="${x.m.id}" data-v="소개 감사">🙏 인사했어요</button>`:'')).join(''):'<div class="sub" style="margin-top:6px">아직 적은 기록이 없어요. 아래에서 골라 주시면 여기에 쌓여요.</div>'}</div>
  ${miss.length?`<div class="card"><div class="nm">❓ 누가 소개해 주셨나요? <span class="sub">${miss.length}명</span></div>${miss.map(m=>`<div class="row" style="align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--ln);flex-wrap:nowrap"><b style="flex:none;min-width:64px">${h(m.name)}</b><select data-rf="${m.id}" style="flex:1;min-width:0"><option value="">고르기</option><option value="+">✏ 그만두신 분·회원 아닌 분 이름 적기</option><option value="-">모름</option>${nm.filter(x=>x.id!==m.id).map(x=>`<option value="${x.id}">${h(x.name)}</option>`).join('')}</select></div>`).join('')}</div>`:''}
  ${ask.length?`<div class="card"><div class="nm">💬 소개를 여쭤보기 좋은 분</div><div class="sub">만족도가 높거나 4주 넘게 꾸준히 나오신 분이에요. 수업 끝에 말로 가볍게 여쭤보세요.</div>${ask.map(x=>hubRow(x.m,[x.s?`만족도 ${satOf(x.m).v}점`:'',x.k>=4?`${x.k}주 연속 출석`:''].filter(Boolean).join(' · '),`<button class="btn s o" data-act="refCall" data-id="${x.m.id}" data-v="소개 부탁">여쭤봤어요</button>`)).join('')}</div>`:''}${fix.length?`<details class="card"><summary class="nm">✏ 적은 내용 고치기 <span class="sub">${fix.length}명</span></summary>${fix.map(m=>hubRow(m,m.refBy==='-'?(m.refNm?h(m.refNm)+' (지금 회원 아님)':'모름'):h((mem(m.refBy)||{}).name||'지운 회원'),`<button class="btn s o" data-act="refRe" data-id="${m.id}">다시 고르기</button>`)).join('')}</details>`:''}<div class="note">새 회원은 기본 정보의 유입 경로를 「지인 소개」로 고르면 여기에 나와요.</div>`}
document.addEventListener('change',e=>{const el=e.target.closest&&e.target.closest('[data-rf]');if(!el||!el.value)return;const m=mem(el.dataset.rf);if(!m)return;let nm='';if(el.value==='+'){nm=(prompt(`${m.name} 님을 소개해 주신 분의 이름을 적어 주세요`)||'').trim().slice(0,30);if(!nm){el.value='';return}}m.refBy=el.value==='+'?'-':el.value;if(nm)m.refNm=nm;else delete m.refNm;try{dirty()}catch(x){}save();render();toast(m.refBy==='-'&&!nm?'모름으로 두었어요':'소개해 주신 분을 적었어요')});
function ideaT(){const S=D.sessions.filter(s=>{const d=daysSince(s.date);return d>=0&&d<30}),cnt=f=>{const o={};S.forEach(s=>new Set(f(s)).forEach(k=>{if(k)(o[k]=o[k]||new Set()).add(s.mid)}));return Object.entries(o).map(([k,v])=>[k,v.size]).filter(x=>x[1]>=3).sort((a,b)=>b[1]-a[1])},O=[];
  const main=s=>(s.items||[]).filter(i=>i.n&&!/웜업|쿨다운/.test(i.sec||'')&&i.p&&!/기타|직접/.test(i.p));
  cnt(s=>txParts(s.pa)).slice(0,2).forEach(([a,n])=>O.push({t:`서산 PT | ${a}${josa(a)} 불편할 때, 운동은 이렇게 시작해요`,w:`최근 30일 회원 ${n}명의 수업에 나온 부위`,o:['이런 분이 읽으면 좋아요 (오래 앉는 분, 반복 작업이 많은 분)','집에서 해 보는 간단한 확인 1가지','무리하지 않는 운동 2가지 (횟수·호흡)','바로 진료부터 받아야 하는 경우 (저림, 힘 빠짐, 밤에 심해질 때)','우리 센터는 이렇게 확인하고 시작해요'],k:['서산PT','서산재활운동','예천동PT']}));
  cnt(s=>main(s).map(i=>i.p)).slice(0,2).forEach(([p,n])=>O.push({t:`서산 헬스 | ${p.replace(/^하체(?=\S)/,'하체 ')} 운동, 초보가 가장 많이 놓치는 3가지`,w:`최근 30일 회원 ${n}명이 한 운동 부위`,o:['처음 하면 왜 어색한지','자주 놓치는 점 3가지 (자세·호흡·무게)','하나씩 고치는 방법 (사진이나 짧은 영상)','일주일에 몇 번, 몇 세트가 적당한지'],k:['서산헬스','서산PT','예천동헬스']}));
  cnt(s=>main(s).map(i=>i.n)).slice(0,2).forEach(([e,n])=>O.push({t:`${e}, 이 느낌이 오면 잘하고 있어요`,w:`최근 30일 회원 ${n}명이 한 운동 · 릴스로도 좋아요`,o:['첫 3초: 흔한 자세와 좋은 자세를 나란히','어디에 힘이 들어와야 하는지 한 문장','따라 하기: 10회 × 3세트','불편하면 멈추고 범위를 줄이기'],k:['서산PT','운동자세',String(e).replace(/[^가-힣A-Za-z0-9]/g,'')]}));
  try{ideaList().filter(x=>!/^회원 사례/.test(x.t)).slice(0,3).forEach(x=>{if(!O.some(y=>y.t===x.t))O.push({t:x.t,w:x.w,o:[],k:x.k||['서산PT']})})}catch(e){}return O}
const ideaTxt=x=>[x.t,'',...(x.o.length?x.o.map((l,i)=>`${i+1}. ${l}`):[x.w]),'','※ 개인차가 있어요. 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.','',(x.k||[]).map(k=>'#'+k).join(' ')].join('\n');
function ideaHtml(){const L=ideaT();MSG=L.map(x=>['글감',ideaTxt(x)]);const ps=(D.fav.__posts||[]).filter(p=>daysSince(p.date)<=90);return `<div class="sub" style="margin-bottom:8px">회원 3명 이상에게 나온 주제만 써요. 이름과 사진은 안 들어가요. 일주일에 하나면 충분해요.</div>${L.map((x,i)=>{const k=h(x.t.slice(0,40)),p=ps.find(y=>y.t===x.t.slice(0,40));return `<div class="card"><div class="nm" style="font-size:15px">${h(x.t)}</div><div class="sub">${h(x.w)}${p?` · ✅ ${md(p.date)} ${h(p.ch)}에 올림`:''}</div>${x.o.length?`<ol style="margin:6px 0 0;padding-left:20px;line-height:1.6;font-size:14px">${x.o.map(l=>`<li>${h(l)}</li>`).join('')}</ol>`:''}<div class="row" style="margin-top:8px;gap:6px"><button class="btn s" data-act="copyM" data-i="${i}">복사</button><button class="btn s o" data-act="postLog" data-ch="블로그" data-t="${k}">블로그에 올림</button><button class="btn s o" data-act="postLog" data-ch="인스타" data-t="${k}">인스타에 올림</button></div></div>`}).join('')||'<div class="bx y">최근 30일 수업 기록이 더 쌓이면 나와요.</div>'}`}
{const old=Object.entries(HUB),ex=[['rev',['📐','재평가',()=>revAll().near.length||'',revHub]],['new4',['🌱','첫 4주',()=>new4L().filter(x=>x.W.length).length||'',new4Html]],['stl',['🎯','올릴 때',()=>stGo().length||'',stallHtml]],['ref',['🎁','소개',()=>refMiss().length||'',refHtml]],['idea',['✍️','글감',()=>'',ideaHtml]]];for(const k in HUB)delete HUB[k];old.forEach(([k,v])=>{HUB[k]=v;if(k==='due')ex.forEach(([a,b])=>HUB[a]=b)})}
Object.assign(PRO_ACT,{revGo(b){const m=mem(b.dataset.id);if(m)openM('📐 재평가 · '+m.name,()=>revGoHtml(m))},
  revStart(b){const m=mem(b.dataset.id);if(!m)return;const c=rv(m).cols,n=sessAsc(m.id).length;if(!c.some(x=>x.date===today())){let i=Math.max(0,Math.min(3,Math.floor(n/10)-1));while(i<4&&c[i].date)i++;if(i>3){i=c.findIndex(x=>!x.date)}if(i<0)toast('재평가 칸 4개가 모두 차 있어요. 가장 오래된 칸을 고쳐 써 주세요.');else{c[i].date=today();try{dirty()}catch(e){}save();toast(`${(i+1)*10}회 칸에 오늘 날짜를 넣었어요. 값을 적어 주세요.`)}}PRO_ACT.goSub({dataset:{id:m.id,v:'rev'}})},
  stSkip(b){const m=mem(b.dataset.id);if(!m)return;(m.stSkip=m.stSkip||{})[b.dataset.n]=today();try{dirty()}catch(e){}save();render();PRO_ACT.hubO({dataset:{k:'stl'}});toast('4주 동안 안 알려 드릴게요')},
  revSkip(b){const m=mem(b.dataset.id);if(!m)return;m.revSkip=today();try{dirty()}catch(e){}save();render();PRO_ACT.hubO({dataset:{k:'rev'}});toast('2주 뒤에 다시 알려 드릴게요')},
  refRe(b){const m=mem(b.dataset.id);if(!m)return;m.refBy='';delete m.refNm;try{dirty()}catch(e){}save();render();toast('위 목록에서 다시 골라 주세요')},
  refCall(b){const m=mem(b.dataset.id);if(!m)return;addCall(m,b.dataset.v);render();toast('기록했어요')}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const N=revAll().near,t=N.filter(x=>x.t).length,w=new4L().filter(x=>x.W.some(y=>y[1]==='r')).length;if(N.length)r=hmAdd(r,`<div class="hmt" data-act="hubO" data-k="rev">📐 재평가할 때 ${N.length}명${t?` · 오늘 수업 ${t}명`:''} <span class="sub">›</span></div>`);if(w)r=hmAdd(r,`<div class="hmt" data-act="hubO" data-k="new4">🌱 첫 4주 챙길 분 ${w}명 <span class="sub">›</span></div>`)}catch(e){errLog&&errLog(e,'grow')}return r}}
{const st=document.createElement('style');st.textContent='.pyc:not(.r):not(.y):not(.g){background:#eef2f3;color:#475569}.pyc.g{background:#e3f3ea;color:#166534}';document.head.appendChild(st)}

// DH: 회원 탭 그림칸을 「챙길 분」과 「자료·정리」로 나눔 (뒤쪽은 접힘 · 편 상태를 기억)
const MFK=['care','nxn','due','rev'];
{const _mv=memViz;memViz=function(){const r=_mv.apply(this,arguments);const g=D.ui.tab==='mem'&&!mem(D.ui.mview)&&document.querySelector('#main>.mtiles');if(!g||document.querySelector('#main>.mfbar'))return r;
  const T=[...g.querySelectorAll('.mtile')].filter(t=>!MFK.includes(t.dataset.k));MFK.forEach(k=>{const t=g.querySelector(`.mtile[data-k="${k}"]`);if(t)g.appendChild(t)});if(T.length<3)return r;const op=!!D.ui.mFold||T.some(t=>t.classList.contains('on'));
  g.insertAdjacentHTML('afterend',`<button class="mfbar" data-act="mFold" aria-expanded="${op}"><b>🗂 더 보기</b><span class="sub">${op?'':T.map(t=>t.querySelector('.mtl').textContent.replace('이번 달 숫자','숫자').replace('6개월 ','').replace('빈 정보 채우기','빈 정보')).join(' · ')}</span><i>${op?'▴':'▾'}</i></button><div class="mtiles sum6 mdt6 mf2"${op?'':' style="display:none"'}></div>`);
  const g2=document.querySelector('#main>.mf2');T.forEach(t=>g2.appendChild(t));return r}}
PRO_ACT.mFold=function(){const g=document.querySelector('#main>.mf2');D.ui.mFold=!(g&&g.style.display!=='none');if(!D.ui.mFold&&!MFK.includes(D.ui.mtk)){D.ui.mfo=D.ui.mfo||{};D.ui.mfo[D.ui.mtk]=false;D.ui.mtk=''}save();render()};
// 재평가·첫 4주는 그림칸이 맡으므로 「챙길 것」에서 같은 회원을 두 번 말하지 않음 (목록형으로 볼 때는 칸이 없어 그대로 둠)
{const _al=alerts;alerts=function(){const o=_al.apply(this,arguments);try{if(D.cfg&&D.cfg.memList)return o;const n4=new Set(new4L().map(x=>x.m.id));
  return o.filter(x=>{const t=x[1];if(/재평가 할 (차례|시점|때가 된)/.test(t))return false;if(/초반 이탈 위험/.test(t)&&n4.has(x[2]))return false;return true})}catch(e){return o}}}
{const st=document.createElement('style');st.textContent='.mfbar{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin:0 0 12px;padding:8px 14px;border:0;border-radius:14px;background:#fff;box-shadow:var(--sh,0 1px 3px rgba(0,0,0,.08));font:inherit;color:var(--t,#1f2937);text-align:left;cursor:pointer}.mfbar b{flex:none;font-size:14px}.mfbar .sub{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mfbar i{flex:none;font-style:normal}';document.head.appendChild(st)}

// DI: 마무리 창에서 불편감 점수·부위를 바로 누르기 + 점수 기준 설명
const NRSG='0 없음 · 1~3 신경 쓰이는 정도 · 4~6 움직일 때 불편 · 7~9 많이 힘듦 · 10 참기 어려움';
const lastPa=s=>{const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id);for(let j=i-1;j>=0;j--)if(a[j].pa)return a[j].pa;return ''};
const painNone=s=>String(s.pre)==='0'&&(nE(s.post)||String(s.post)==='0');
const painFst=s=>!painPv(s),painLb=s=>painFst(s)?'처음 불편감 점수 <span class="sub">(시작점)</span>':'오늘 불편감 점수';
function painWas(s){const p=painPv(s);if(!p)return '<div class="sub" style="margin:2px 0 6px">처음 한 번 적어 두면, 다음부터 이 점수와 비교돼요.</div>';const a=painSt(s.mid);return `<div class="sub" style="margin:2px 0 6px">처음 <b>${h(a.pre)}점</b> (${md(a.date)})${p.id!==a.id?` · 지난번 <b>${h(p.pre)}점</b>`:''}</div>`}
const painTop=s=>`<button class="chip ${painNone(s)?'on':''}" data-act="finNone">😊 불편한 곳 없음 (0점)</button>${nrsG(s,8)}`;
function finPain(s){if(duoNames(mem(s.mid)))return `<div class="card finp"><div class="nm">두 분 불편감 점수</div>${dpHtml(s)}</div>`;const lp=lastPa(s);return `<div class="card finp"><div class="nm">${painLb(s)}</div>${painWas(s)}${painTop(s)}${nrs(s,'pre')}${nE(s.pre)||painNone(s)?'':`<label style="margin-top:10px">어디가 불편했나요 <span class="sub">(여러 개 가능)</span></label>${lp&&!s.pa?`<button class="chip" style="margin-top:6px" data-act="finPa">↩ 지난번과 같음 · ${h(lp.replace(/ \/ /g,'·'))}</button>`:''}${txChips(s,'pa',PAREA)}`}</div>`}
Object.assign(PRO_ACT,{back(){const s=curS();if(!s||CKD===s.id){CKD='';leaveSess();return}if(!missingOf(s).length){leaveSess();return}CKD=s.id;FPRE=!nE(s.pre);const M0=missingOf(s),has=w=>M0.some(x=>x.includes(w)),pn=has('NRS'),ph=has('지난 홈 과제'),pg=has('좋았던 점'),pw=has('이번 홈 과제');
    openM('✅ 마무리 체크',()=>{const all=missingOf(s),L=all.map((x,i)=>[x,i]).filter(([x])=>!(qUn(s).some(i=>x.endsWith(': '+i.n))||/NRS/.test(x)||/지난 홈 과제|좋았던 점|이번 홈 과제/.test(x)));
      const a=sessAsc(s.mid),pv=a[a.findIndex(x=>x.id===s.id)-1];
      return `${qFin(s)}${pn?fw(s,'pn',finPain(s)):''}${ph?fw(s,'ph',`<div class="card"><div class="nm">🏠 지난 과제, 해 오셨나요?</div><div class="sub">${h((L=>L.slice(0,2).join(' · ')+(L.length>2?` 외 ${L.length-2}개`:''))(((pv&&pv.hw)||[]).map(x=>x.n).filter(Boolean)))}</div>${pick(s,'hwd',HWD)}</div>`):''}${pg?fw(s,'pg',`<div class="card"><div class="nm">😊 오늘 좋았던 점 <span class="sub">(선택)</span></div>${goodChips(s)}</div>`):''}${finTn(s)}${pw?fw(s,'pw',finHw(s)):''}${L.length?`<div class="note">빈 칸이 있어요. 누르면 그 칸으로 가요. 괜찮으면 그냥 닫으세요.</div><div class="card">${L.slice(0,10).map(([x,i])=>`<div class="bx y" data-act="ckGo" data-i="${i}" style="cursor:pointer"><div class="row"><span class="grow">${h(x)}</span><b>›</b></div></div>`).join('')}${L.length>10?`<div class="note">외 ${L.length-10}건</div>`:''}</div>`:''}${finSend(s)}<div class="finb"><button class="btn o" data-act="ckKeep" aria-label="수업 기록으로 돌아가기">‹ 돌아가기</button><button class="btn grow" data-act="backForce">${all.length?'이대로 닫기':'✔ 다 적었어요 · 닫기'}</button></div>`})},
  finNone(){const s=curS();if(!s)return;const on=painNone(s);s.pre=on?'':'0';if(on&&String(s.post)==='0')s.post='';if(!on)s.pa='';save();render()},
  finPa(){const s=curS();if(!s)return;s.pa=lastPa(s);save();render()}});
{const st=document.createElement('style');st.textContent='.finp label{display:block;font-size:13px;font-weight:700}.finp .nrs button{min-height:42px}';document.head.appendChild(st)}

// DJ: 📷 처음 사진 겹쳐서 찍기 — 겹친 사진·가운데선은 화면에만 보이고 찍힌 사진에는 안 들어감
const ghDate=id=>{const t=parseInt(String(id).slice(2,10),36);return t>1e12&&t<4e12?md(new Date(t+324e5).toISOString().slice(0,10)):''};
function ghList(c){const [k,id]=String(c.T||'').split(':');let m=null,s=null;if(k==='s'){s=D.sessions.find(x=>x.id===id);m=s&&mem(s.mid)}else m=mem(id);if(!m)return[];
  if(c.P&&c.P.n){const o=[];sessAsc(m.id).forEach(x=>{if(x.id!==c.P.sid)(x.ph||[]).forEach(p=>{if((x.phn||{})[p]===c.P.n&&!(m.ghX||[]).includes(p))o.push(p)})});return o.slice(-8).reverse()}
  const P=mph(m),X=m.ghX||[],o=P.card.concat(P.rv).filter(p=>!X.includes(p));return o.length>12?o.slice(0,6).concat(o.slice(-6)):o}
function ghUi(){const c=CAM;if(!c)return;const g=$('#camG'),l=$('#camL'),b=$('#camGb');if(g){const id=c.gh||'';if(g.dataset.ph!==id){g.removeAttribute('src');g.dataset.ph=id}g.style.display=id?'':'none';g.style.opacity=c.go;const ft=()=>{const v=$('#camV');if(v&&v.videoWidth&&g.naturalWidth)g.style.objectFit=(v.videoWidth>v.videoHeight)!==(g.naturalWidth>g.naturalHeight)?'contain':'cover'};g.onload=ft;ft()}if(l)l.style.display=c.ln?'':'none';
  if(b)b.innerHTML=(c.gl.length||/^[cr]:/.test(c.T||'')?`<div class="ghs"><button class="ght ${c.gh?'':'on'}" data-act="ghPick" data-v=""><b>없음</b></button>${/^[cr]:/.test(c.T||'')?'<button class="ght" data-act="ghAlb"><span style="font-size:22px">🖼</span><b>사진첩</b></button>':''}${c.gl.map((p,i)=>`<button class="ght ${c.gh===p?'on':''}" data-act="ghPick" data-v="${h(p)}" aria-label="${i+1}번 사진 겹치기"><img data-ph="${h(p)}" alt=""><b>${ghDate(p)||i+1}</b></button>`).join('')}</div>`:'')+`<div class="row" style="align-items:center;gap:8px;margin-top:6px"><button class="mini${c.ln?' on':''}" data-act="ghLine" style="flex:none">${c.ln?'✓ ':''}가운데선</button>${c.gh?`<span class="sub" style="flex:none">흐리게</span><input type="range" id="ghR" min="15" max="75" value="${Math.round(c.go*100)}" style="flex:1;min-width:0" aria-label="겹친 사진 진하기"><span class="sub" style="flex:none">진하게</span><button class="mini" data-act="ghRm" style="flex:none">✕ 빼기</button>`:`<span class="sub">${c.gl.length?'위 사진을 누르면 겹쳐 보여요':'몸 가운데를 선에 맞춰 주세요 · 예전 사진은 [🖼 사진첩]'}</span>`}</div>`+(c.gh?c.rm===c.gh?`<div class="card" style="margin-top:8px;padding:10px 12px"><div class="sub">골라 놓은 ${ghDate(c.gh)||''} 사진을 어떻게 할까요?</div><div class="row" style="gap:6px;margin-top:6px"><button class="btn s grow" data-act="ghHide">여기서만 빼기</button><button class="btn s d grow" data-act="ghDel">사진 지우기</button><button class="btn s o" data-act="ghRm">취소</button></div></div>`:'':'');hydrate();camUn()}
{const _co=camOpen;camOpen=async function(){const p=_co.apply(this,arguments);try{const c=CAM;if(c&&MODAL&&MODAL.f){c.gl=ghList(c);c.go=.4;const pose=/^[cr]:/.test(c.T||'');c.gh=pose?c.gl[0]||'':'';c.ln=pose&&!c.gh;const f0=MODAL.f;
    MODAL.f=()=>f0().replace('<div id="camF"','<img id="camG" alt=""><div id="camL"></div><div id="camF"').replace('<div class="row" style="margin-top:10px;align-items:center;gap:8px"><span class="sub grow" id="camN">','<div id="camGb"></div><div class="row" style="margin-top:10px;align-items:center;gap:8px"><span class="sub grow" id="camN">');$('#mb').innerHTML=MODAL.f();ghUi();try{camZUi()}catch(e){}}}catch(e){errLog&&errLog(e,'ghost')}return p}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(CAM&&CAM.gl&&$('#camV'))ghUi()}catch(e){}return r}}
document.addEventListener('input',e=>{if(e.target.id==='ghR'&&CAM){CAM.go=e.target.value/100;const g=$('#camG');if(g)g.style.opacity=CAM.go}});
{const _sh=PRO_ACT.camShot;PRO_ACT.camShot=async function(){const c=CAM,n0=c?c.n:0,A0=c?(phArr(c.T)||[]).slice():[],r=await _sh.apply(this,arguments);if(c&&CAM===c){const nw=(phArr(c.T)||[]).filter(x=>!A0.includes(x));if(nw.length){c.last=(c.last||[]).concat(nw);camUn()}}if(c&&CAM===c&&c.n>n0&&c.gh&&/^[cr]:/.test(c.T||'')){const i=c.gl.indexOf(c.gh),nx=c.gl[i+1];if(nx&&ghDate(nx)===ghDate(c.gh)){c.gh=nx;ghUi();toast(`저장했어요 · 이제 ${i+2}번째 사진에 맞춰 찍어요`)}}return r}}
{const _cd=PRO_ACT.camDone;PRO_ACT.camDone=function(){const bk=CAM&&CAM.bk;const r=_cd.apply(this,arguments);if(bk)PRO_ACT.revGo({dataset:{id:bk}});return r}}
// ✕ 사진 빼기: 겹치는 사진(여기서만 빼기 / 지우기) · 방금 찍은 사진
function camUn(){const n=$('#camN'),c=CAM;if(!n||!c||!(c.last||[]).length)return;n.innerHTML=`✓ ${c.n}장 저장<br><button class="mini" style="margin-top:4px" data-act="camUndo">✕ 방금 사진 빼기</button>`}
const ghMem=c=>{const [k,id]=String(c.T||'').split(':');if(k!=='s')return mem(id);const s=D.sessions.find(x=>x.id===id);return s&&mem(s.mid)};
function ghOut(id){const m=ghMem(CAM);if(!m)return;const P=mph(m);[P.card,P.rv].concat(sessOf(m.id).map(s=>s.ph||[])).forEach(a=>{const i=a.indexOf(id);if(i>=0)a.splice(i,1)});sessOf(m.id).forEach(s=>{if(s.phn)delete s.phn[id]});dropPh([id])}
const ghNext=id=>{const c=CAM,i=c.gl.indexOf(id);c.gl=c.gl.filter(x=>x!==id);if(c.gh===id)c.gh=c.gl[Math.min(i,c.gl.length-1)]||'';c.rm='';try{dirty()}catch(e){}save();ghUi()};
Object.assign(PRO_ACT,{ghRm(){if(!CAM)return;CAM.rm=CAM.rm===CAM.gh?'':CAM.gh;ghUi()},
  ghHide(){const c=CAM,m=c&&ghMem(c),id=c&&c.gh;if(!m||!id)return;m.ghX=(m.ghX||[]).concat(id);ghNext(id);toast('촬영 화면에서만 뺐어요. 사진은 그대로 있어요.')},
  ghDel(){const id=CAM&&CAM.gh;if(!id||!confirm('이 사진을 완전히 지울까요? 되돌릴 수 없어요.\n전후 비교에서도 빠져요.'))return;ghOut(id);ghNext(id);toast('사진을 지웠어요.')},
  camUndo(){const c=CAM,id=c&&(c.last||[]).pop();if(!id)return;ghOut(id);c.n=Math.max(0,c.n-1);ghNext(id);const n=$('#camN');if(n&&!c.last.length)n.textContent=c.n?`✓ ${c.n}장 저장`:'누르면 바로 저장돼요';toast('방금 사진을 뺐어요. 다시 찍어 주세요.')}});
Object.assign(PRO_ACT,{ghPick(b){if(!CAM)return;CAM.rm='';CAM.gh=b.dataset.v||'';ghUi()},ghLine(){if(!CAM)return;CAM.ln=!CAM.ln;ghUi()},
  revCam(b){const m=mem(b.dataset.id);if(!m)return;if(consentNo(m)){toast('상담카드의 사진 촬영 동의가 “아니오”예요. 동의를 받은 뒤에 찍어 주세요.');return}closeM();const P=mph(m),first=!P.card.length&&!P.rv.length;A.phAdd({dataset:{t:(first?'c:':'r:')+m.id,cam:'1'}});if(CAM)CAM.bk=m.id}});
{const st=document.createElement('style');st.textContent='#camG{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}#camG:not([src]){visibility:hidden}#camL{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#ffd84d,#ffd84d) 50% 0/2px 100% no-repeat,linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.55)) 0 25%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.55)) 0 50%/100% 1px no-repeat,linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,.55)) 0 75%/100% 1px no-repeat}.ghs{display:flex;gap:6px;overflow-x:auto;margin-top:8px;padding-bottom:2px}.ght{flex:none;width:52px;height:64px;padding:0;border:2px solid transparent;border-radius:10px;overflow:hidden;position:relative;background:#e6ebed;font:inherit;color:var(--t,#1f2937)}.ght.on{border-color:var(--b)}.ght img{width:100%;height:100%;object-fit:cover;display:block}.ght b{position:absolute;left:0;right:0;bottom:0;font-size:10.5px;padding:2px 0;background:rgba(255,255,255,.85)}';document.head.appendChild(st)}

// DK: 🖼 사진첩에서 처음·지금 사진 고르기 — 사진 속 촬영 날짜(EXIF)를 읽어 날짜순으로 놓음
async function exifAt(f){try{const v=new DataView(await f.slice(0,262144).arrayBuffer());if(v.getUint16(0)!==0xFFD8)return 0;let p=2;while(p+4<v.byteLength){const k=v.getUint16(p),n=v.getUint16(p+2);if((k&0xFF00)!==0xFF00||k===0xFFDA)return 0;
    if(k===0xFFE1&&v.getUint32(p+4)===0x45786966){const b=p+10,le=v.getUint16(b)===0x4949,U=o=>v.getUint16(o,le),L=o=>v.getUint32(o,le),find=(d,t)=>{const c=U(d);for(let i=0;i<c;i++){const e=d+2+i*12;if(U(e)===t)return e}return 0},str=e=>{let s='';const o=b+L(e+8);for(let i=0;i<19;i++)s+=String.fromCharCode(v.getUint8(o+i));return s};
      const d0=b+L(b+4),sub=find(d0,0x8769);let e=sub?find(b+L(sub+8),0x9003):0;if(!e)e=find(d0,0x0132);if(!e)return 0;const m=str(e).match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);if(!m)return 0;const t=new Date(+m[1],m[2]-1,+m[3],+m[4],+m[5],+m[6]).getTime();return t>1e12&&t<=Date.now()?t:0}
    p+=2+n}}catch(e){}return 0}
const phAt=id=>parseInt(String(id).slice(2,10),36)||0;
{const _ap=addPhotos;addPhotos=async function(files){const t=PHT;if(!/^[cr]:/.test(t||'')||(files&&files[0]&&files[0].name==='cam.jpg'))return _ap.apply(this,arguments);
  const L=[];for(const f of [...files]){const a=await exifAt(f);L.push([a||f.lastModified||Date.now(),a?new File([f],f.name,{type:f.type,lastModified:a}):f])}L.sort((a,b)=>a[0]-b[0]);
  const a0=phArr(t)||[],had=new Set(a0),r=await _ap.call(this,L.map(x=>x[1])),a=phArr(t);if(a){const nw=a.filter(x=>!had.has(x));if(nw.length){a.sort((x,y)=>phAt(x)-phAt(y));save();const c=CAM;if(c&&c.gl){const live=c.st&&c.st.getVideoTracks().some(x=>x.readyState==='live');if(live){c.gl=ghList(c);c.gh=nw[0];c.ln=false}else{const bk=c.bk;PHT=c.T;PHIT=null;camOpen();if(CAM)CAM.bk=bk;const c2=CAM;setTimeout(()=>{if(CAM===c2){c2.gh=nw[0];c2.ln=false;ghUi()}},600)}}render()}}return r}}
function revPh(m){const P=mph(m),box=(t,k,L)=>`<div style="flex:1;min-width:0"><div class="nm" style="font-size:14px">${t} <span class="sub">${L.length}장</span></div>${L.length?`<div class="ghs">${L.slice(0,8).map(p=>`<div class="ght" style="width:58px;height:74px"><img data-ph="${h(p)}" data-act="phOne" data-id="${h(p)}" alt=""><b>${ghDate(p)}</b></div>`).join('')}</div>`:'<div class="sub" style="margin:6px 0">아직 없어요</div>'}<button class="btn s o w" style="margin-top:8px;white-space:nowrap;padding-left:4px;padding-right:4px" data-act="revAlb" data-id="${m.id}" data-k="${k}">🖼 ${t} 고르기</button></div>`;
  return `<div class="card"><div style="display:flex;gap:12px">${box('처음 사진','c',P.card)}${box('지금 사진','r',P.rv)}</div><div class="sub" style="margin-top:8px">사진첩에서 여러 장을 한 번에 골라도 돼요. 찍은 날짜순으로 놓아요. 지우기는 상담카드(처음)와 재평가 탭(지금)에서 해요.</div></div>`}
Object.assign(PRO_ACT,{revAlb(b){const m=mem(b.dataset.id);if(!m)return;if(consentNo(m)){toast('상담카드의 사진 촬영 동의가 “아니오”예요. 동의를 받은 뒤에 넣어 주세요.');return}A.phAdd({dataset:{t:b.dataset.k+':'+m.id}})},
  ghAlb(){const c=CAM;if(!c)return;if(c.rec){toast('녹화를 먼저 멈춰 주세요');return}A.phAdd({dataset:{t:'c:'+String(c.T).split(':')[1]}})},
  phOne(b){const id=b.dataset.id,M=MODAL;if(!M)return;const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.9);display:flex;align-items:center;justify-content:center';el.innerHTML=`<img src="${b.src}" alt="" style="max-width:100%;max-height:100%"><span style="position:absolute;bottom:24px;color:#fff">${ghDate(id)} · 누르면 닫혀요</span>`;el.onclick=e=>{e.stopPropagation();el.remove()};document.body.appendChild(el)}});

// DL: 📄 재평가 결과 한 장 — 처음·지금 사진 + 달라진 숫자 + 다음 8주. 기록된 값만 쓰고, 나빠진 값은 빼기 전에 트레이너에게 알림
let RVI=null;
function rviFacts(m){const P=report(m),o=[];if(P.n)o.push({k:'n',l:'함께한 시간',v:`${P.weeks||1}주 · ${P.n}회`,g:1});
  dpGain(m).forEach(x=>o.push({k:'p',l:`${x.w}님 불편감 (처음 → 최근)`,v:`${fmt(x.a)} → ${fmt(x.b)}`,s:'0 없음 · 10 참기 어려움',g:1}));const pr=dpSplit(m)?[]:sessAsc(m.id).map(s=>num(s.pre)).filter(x=>x!=null);if(pr.length>=2){const a=pr[0],b=avg(pr.slice(1).slice(-3));if(a>0||b>0)o.push({k:'p',l:'불편감 (처음 → 최근)',v:`${fmt(a)} → ${fmt(b)}`,s:'0 없음 · 10 참기 어려움',g:b<a?1:b>a?-1:0})}
  if(P.vp!=null&&Math.abs(P.vp)>=.03)o.push({k:'v',l:'한 번에 하는 운동량',v:`${P.vp>0?'+':''}${Math.round(P.vp*100)}%`,g:P.vp>0?1:-1});
  const T=(P.top||[]).filter(t=>t.c>=3&&t.k0>0&&t.k1>t.k0)[0];if(T)o.push({k:'k',l:T.n,v:`${fmt(T.k0)} → ${fmt(T.k1)}kg`,g:1});
  (P.imp||[]).slice(0,2).forEach((x,i)=>o.push({k:'i'+i,l:x.l,v:`${x.i} → ${x.v}`,g:1}));measTrend(m).filter(t=>t.good).slice(0,1).forEach(t=>o.push({k:'m',l:t.l,v:`${fmt(t.a)} → ${fmt(t.b)}${t.u}`,g:1}));return o}
function rviPairs(m){const P=mph(m),A=P.card.concat(P.rv).slice().sort((x,y)=>phAt(x)-phAt(y));if(A.length<2)return[];const f=A.filter(x=>ghDate(x)===ghDate(A[0])),l=A.filter(x=>ghDate(x)===ghDate(A[A.length-1])&&!f.includes(x));if(!l.length)return[[A[0],A[A.length-1]]];return f.slice(0,2).map((x,i)=>l[i]?[x,l[i]]:null).filter(Boolean)}
async function rviDraw(){const m=mem(RVI.id),W=1080,cv0=document.createElement('canvas');cv0.width=W;cv0.height=3600;const c=cv0.getContext('2d'),RR=(x,y,w,hh,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,hh,r);c.fill()},F=(sz,b)=>`${b?'bold ':''}${sz}px sans-serif`;
  const fit=(t,sz,w,b)=>{let z=sz;c.font=F(z,b);while(z>20&&c.measureText(t).width>w){z-=2;c.font=F(z,b)}};
  c.fillStyle='#eef2f3';c.fillRect(0,0,W,3600);c.fillStyle='#0f766e';c.fillRect(0,0,W,250);c.fillStyle='rgba(255,255,255,.85)';c.font=F(30);c.fillText(CENTER+' PT&헬스 서산점',60,72);c.fillStyle='#fff';fit(`${rvNm(m)} 회원님의 변화 기록`,58,960,1);c.fillText(`${rvNm(m)} 회원님의 변화 기록`,60,150);c.font=F(30);c.fillStyle='rgba(255,255,255,.9)';c.fillText('재평가 '+today().replace(/-/g,'. '),60,206);
  let y=284;const prs=RVI.ph?RVI.prs.slice(0,RVI.two?2:1):[],IM={};let hh=0;for(const id of prs.flat()){try{const v=await IDB.get(id);if(v)IM[id]=await loadImg(v)}catch(e){}}
  for(const [b,a] of prs){hh=Math.max(360,Math.min(prs.length>1?700:840,470*Math.max(...[b,a].map(i=>IM[i]?IM[i].height/IM[i].width:1.2))));for(const [id,x,t] of [[b,60,'처음'],[a,550,'지금']]){RR(x,y,470,hh,24,'#dde5e7');const im=IM[id];if(im){c.save();c.beginPath();c.roundRect(x,y,470,hh,24);c.clip();const k=Math.min(470/im.width,hh/im.height),w=im.width*k,q=im.height*k;if(w<468||q<hh-2){c.filter='blur(24px)';drawCover(c,im,x-30,y-30,530,hh+60);c.filter='none'}c.drawImage(im,x+(470-w)/2,y+(hh-q)/2,w,q);c.restore()}const lb=`${t}  ${ghDate(id)}`;c.font=F(28,1);const w=c.measureText(lb).width+36;RR(x+16,y+16,w,52,26,t==='처음'?'rgba(31,41,55,.78)':'#0f766e');c.fillStyle='#fff';c.fillText(lb,x+34,y+52)}y+=hh+20}
  const L=rviFacts(m).filter(x=>RVI.on[x.k]);if(L.length){y+=30;c.fillStyle='#1f2937';c.font=F(38,1);c.fillText('달라진 점',60,y+10);y+=36;L.forEach((x,i)=>{const last=i===L.length-1&&i%2===0,X=i%2?550:60,w=last?960:470;RR(X,y,w,150,22,'#fff');c.fillStyle='#64748b';fit(x.l,28,w-56);c.fillText(x.l,X+28,y+48);c.fillStyle=x.g>0?'#0f766e':'#1f2937';fit(x.v,46,w-56,1);c.fillText(x.v,X+28,y+104);if(x.s){c.fillStyle='#94a3b8';c.font=F(21);c.fillText(x.s,X+28,y+134)}if(i%2||last)y+=170})}
  if(RVI.pl){y+=30;c.fillStyle='#1f2937';c.font=F(38,1);c.fillText('다음 8주 계획',60,y+10);y+=36;planOf(m,RVI.st).slice(0,2).forEach((p,i)=>{const [t,d]=STG[p.s];c.font=F(27);const n=wrapLines(c,d,700).length,H=104+n*38;RR(60,y,960,H,22,'#fff');RR(84,y+26,150,52,26,'#e3f1ef');c.fillStyle='#0f766e';c.font=F(27,1);c.textAlign='center';c.fillText(p.w,159,y+61);c.textAlign='left';c.fillStyle='#1f2937';fit(i&&planOf(m,RVI.st)[0].s===p.s?t+' · 이어서':t,34,740,1);c.fillText(i&&planOf(m,RVI.st)[0].s===p.s?t+' · 이어서':t,258,y+64);c.fillStyle='#475569';c.font=F(27);wrapTxt(c,d,258,y+108,720,38);y+=H+18})}
  const tx=(RVI.tx||'').trim();if(tx){c.font=F(31);const n=wrapLines(c,tx,890).length,H=94+n*46;y+=12;RR(60,y,960,H,22,'#fff7d6');c.fillStyle='#7a5b00';c.font=F(27,1);c.fillText('트레이너 한마디',92,y+50);c.fillStyle='#3f3000';c.font=F(31);wrapTxt(c,tx,92,y+98,890,46);y+=H+18}
  c.fillStyle='#7b8794';c.font=F(23);y=wrapTxt(c,'※ 불편감 점수는 회원님이 직접 느낀 정도예요. 변화의 속도는 사람마다 달라요. 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.',60,y+44,960,34);
  const cv=document.createElement('canvas');cv.width=W;cv.height=Math.min(3600,y+20);cv.getContext('2d').drawImage(cv0,0,0);return cv}
async function rviShow(){const m=mem(RVI.id);if(!m)return;const cv=await rviDraw(),url=cv.toDataURL('image/jpeg',.9);REPIMG={name:nmA(m),fn:'재평가결과',cvs:[cv],sid:''};const P=mph(m),A=P.card.concat(P.rv),no=consentNo(m),FL=rviFacts(m),bad=FL.filter(x=>x.g<0&&!RVI.on[x.k]);
  const tg=(k,t,on)=>`<button class="chip ${on?'on':''}" data-act="rviTog" data-k="${k}">${t}</button>`,row=(j,t)=>`<div class="sub" style="margin-top:8px">${t}</div><div class="ghs">${A.map(p=>`<button class="ght ${RVI.prs[RVI.pi][j]===p?'on':''}" data-act="rviPic" data-j="${j}" data-v="${h(p)}"><img data-ph="${h(p)}" alt=""><b>${ghDate(p)}</b></button>`).join('')}</div>`;
  const sc=RVI.op?($('#mb')||{}).scrollTop||0:0;RVI.op=1;openM('📄 재평가 결과 · '+m.name,()=>`<img src="${url}" alt="재평가 결과 이미지" style="width:100%;border-radius:12px;display:block"><div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div>
   ${sgDet(m,bad)}
   <div class="card" style="margin-top:10px"><div class="nm">넣을 내용</div><div class="chips" style="margin-top:8px">${RVI.prs.length?tg('ph','사진',RVI.ph):''}${RVI.prs.length>1&&RVI.ph?tg('two','사진 두 줄',RVI.two):''}${FL.map(x=>tg('f:'+x.k,h(x.l),RVI.on[x.k])).join('')}${tg('pl','다음 8주 계획',RVI.pl)}</div>
   ${RVI.pl?`<label style="margin-top:12px">지금 단계 (8주 계획이 여기서 시작돼요)</label><select id="rviSt">${STG.map((x,i)=>`<option value="${i}" ${i===RVI.st?'selected':''}>${h(x[0])}</option>`).join('')}</select>`:''}
   <label style="margin-top:12px">트레이너 한마디 (선택)</label><textarea id="rviTx" rows="2" placeholder="예: 꾸준히 나와 주신 덕분이에요. 다음엔 계단 오르기를 더 편하게 만들어 봐요!">${h(RVI.tx)}</textarea><button class="btn s o" style="margin-top:6px" data-act="rviTx">한마디 넣기</button></div>
   ${RVI.prs.length&&RVI.ph?`<div class="card"><div class="nm">사진 바꾸기</div>${RVI.two?`<div class="chips" style="margin-top:6px"><button class="chip ${RVI.pi?'':'on'}" data-act="rviPi" data-v="0">윗줄</button><button class="chip ${RVI.pi?'on':''}" data-act="rviPi" data-v="1">아랫줄</button></div>`:''}${row(0,'처음')}${row(1,'지금')}</div>`:no?'<div class="note">상담카드의 사진 촬영 동의가 “아니오”라 사진은 넣지 않았어요.</div>':RVI.prs.length?'':'<div class="note">처음과 지금 사진이 한 장씩 있으면 사진도 들어가요. 재평가 [시작] 화면에서 넣을 수 있어요.</div>'}
   <button class="btn o w" data-act="revGo" data-id="${m.id}">← 재평가로 돌아가기</button><div class="note">기록된 내용만 담았어요. 보내기 전에 한 번 확인해 주세요. 홍보에 쓰려면 회원 동의를 따로 받아 주세요.</div>`);hydrate();const mb=$('#mb');if(mb)mb.scrollTop=sc}
Object.assign(PRO_ACT,{async rviOpen(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 없어요.');return}const pr=consentNo(m)?[]:rviPairs(m),on={};rviFacts(m).forEach(x=>on[x.k]=x.g>0);RVI={id:m.id,prs:pr,ph:pr.length>0,two:pr.length>1,pi:0,on,pl:true,st:stgOf(m)?Math.max(0,STG2.indexOf(stgOf(m).s)):stageGuess(m),tx:''};await rviShow()},
  rviTog(b){const k=b.dataset.k;RVI.tx=($('#rviTx')||{}).value||'';if(k.startsWith('f:'))RVI.on[k.slice(2)]=!RVI.on[k.slice(2)];else RVI[k]=!RVI[k];if(!RVI.two)RVI.pi=0;return rviShow()},
  rviPi(b){RVI.pi=+b.dataset.v;return rviShow()},rviPic(b){RVI.tx=($('#rviTx')||{}).value||'';RVI.prs[RVI.pi]=RVI.prs[RVI.pi].slice();RVI.prs[RVI.pi][+b.dataset.j]=b.dataset.v;return rviShow()},
  rviTx(){RVI.tx=($('#rviTx')||{}).value||'';return rviShow()}});
document.addEventListener('change',e=>{if(e.target.id==='rviSt'&&RVI){RVI.tx=($('#rviTx')||{}).value||'';RVI.st=+e.target.value;rviShow()}});

// DM: 📅 이달의 리포트 챙기기 — 원래 있던 monSent(보냄 표시)·monGoal(다음 달 한마디)을 그대로 쓰고, 한 명씩 넘기는 화면과 새 이미지로 바꿈
let MR=null;
const mrKey=()=>monSendKey()||today().slice(0,7),mrSent=(m,k)=>(m.monSent||[]).includes(k),mrLeft=k=>monSendList(k).filter(x=>!mrSent(x.m,k));
monSendCard=function(){return ''};
function mrGains(S,lim){const by={},du=S.length&&duoNames(mem(S[0].mid));if(du){const K=duoTrk(mem(S[0].mid));S.forEach(s=>s.items.forEach(i=>{const v=K.get(i);if(v)(by[i.n]=by[i.n]||[]).push(v)}));
  return Object.entries(by).map(([n,a])=>{if(a.length<2)return null;const z=a[a.length-1],f=a[0];if(z.some((x,j)=>x<f[j])||!z.some((x,j)=>x>f[j]))return null;return {n,a:f[0]+f[1],b:z[0]+z[1],c:a.length,t:z[0]===z[1]&&f[0]===f[1]?`${fmt(f[0])} → ${fmt(z[0])}kg`:du.map((w,j)=>`${w} ${z[j]===f[j]?fmt(z[j]):fmt(f[j])+' → '+fmt(z[j])}`).join(' · ')+'kg'}}).filter(Boolean).sort((x,y)=>y.b/y.a-x.b/x.a).slice(0,lim||3)}
  S.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||isAst(i.n)||isOdd(i))return;const g=kgNum(i);if(g>0)(by[i.n]=by[i.n]||[]).push(g);else if(!duoNames(mem(s.mid)))(cmbP(i)||[]).forEach(q=>{if(q.t==='kg'&&q.x>0){const k=q.n+' (세트)';(by[k]=by[k]||[]).push(q.x)}})}));return Object.entries(by).filter(([,a])=>a.length>=2&&a[a.length-1]>a[0]).map(([n,a])=>({n,a:a[0],b:a[a.length-1],c:a.length,t:`${fmt(a[0])} → ${fmt(a[a.length-1])}kg`})).sort((x,y)=>y.b/y.a-x.b/x.a).slice(0,lim||3)}
function mrFacts(m,k){const S=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k),V=sessAsc(m.id).filter(s=>s.date.slice(0,7)===shiftMon(k,-1)),o=[{k:'n',l:'이번 달 수업',v:S.length+'회',s:V.length&&S.length>=V.length?`지난달 ${V.length}회`:'',g:1}],B=dpSplit(m)?[]:S.filter(s=>num(s.pre)!=null&&num(s.post)!=null);
  if(k===today().slice(0,7))dpGain(m).forEach(x=>o.push({k:'p',l:`${x.w}님 불편감 (처음 → 최근)`,v:`${fmt(x.a)} → ${fmt(x.b)}`,s:'10점이 가장 심함',g:1}));const sp=dpSplit(m)?null:painSpan(m.id,k);if(sp&&(sp.a>0||sp.b>0))o.push({k:'p',l:'불편감 (처음 → 이번 달)',v:`${fmt(sp.a)} → ${fmt(sp.b)}`,s:`처음 ${md(sp.d)} · 10점이 가장 심함`,g:sp.b<sp.a?1:sp.b>sp.a?-1:0});
  else if(B.length){const a=avg(B.map(s=>num(s.pre))),b=avg(B.map(s=>num(s.post)));if(a>0||b>0)o.push({k:'p',l:'불편감 · 수업 전 → 후',v:`${fmt(a)} → ${fmt(b)}`,s:`${B.length}번 평균 · 10점이 가장 심함`,g:b<a?1:b>a?-1:0})}
  const w=L=>L.map(sessVol).filter(v=>v>0),v1=w(S),v0=w(V);if(v1.length>=2&&v0.length>=2){const p=Math.round((avg(v1)/avg(v0)-1)*100);if(p)o.push({k:'v',l:'한 번에 하는 운동량',v:`${p>0?'+':''}${p}%`,s:'지난달과 비교',g:p>0?1:-1})}
  const hw=S.map(s=>s.hwd).filter(Boolean);if(hw.length>=3){const q=hw.reduce((t,x)=>t+(x[0]==='✔'?1:x[0]==='△'?.5:0),0)/hw.length;o.push({k:'h',l:'홈 과제',v:Math.round(q*100)+'%',s:`${hw.length}번 확인`,g:q>=.6?1:0})}return o}
const mrPool=(m,k)=>consentNo(m)?[]:[].concat(...sessAsc(m.id).filter(s=>s.date.slice(0,7)===k).map(s=>s.ph||[]));
function mrBars(m,k){const o=[];for(let i=5;i>=0;i--){const q=shiftMon(k,-i);o.push({k:q,n:sessAsc(m.id).filter(s=>s.date.slice(0,7)===q).length})}let i=o.length-1;while(i>0&&o[i-1].n>0&&o[i-1].n<=o[i].n)i--;const q=o.slice(i);return q.length>=2&&q[q.length-1].n?q:[]}
function mrIdeas(m,k){const S=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k),F={},g=mrGains(S)[0],o=[];mrFacts(m,k).forEach(x=>F[x.k]=x);if(g)o.push(duoNames(m)?`${g.n} 무게가 늘었어요! (${g.t}) 다음 달에는 자세를 더 단단하게 만들어 봐요.`:`${g.n} 무게가 ${fmt(g.a)}kg에서 ${fmt(g.b)}kg까지 늘었어요! 다음 달에는 자세를 더 단단하게 만들어 봐요.`);if(F.p&&F.p.g>0)o.push(/처음/.test(F.p.l)?'처음 오셨을 때보다 불편감 점수가 내려갔어요. 다음 달에는 이 느낌이 오래 가도록 힘을 길러 봐요!':'이번 달에는 수업 뒤에 불편감 점수가 내려갔어요. 다음 달에는 그 느낌이 더 오래 가도록 힘을 길러 봐요!');if(F.h&&F.h.g<=0)o.push('다음 달에는 홈 과제를 하루 5분만 같이 해 봐요!');o.push(S.length>=8?`이번 달 ${S.length}번이나 나와 주셨어요. 다음 달도 지금처럼만 가요!`:S.length>=4?`이번 달 ${S.length}번, 잘 나와 주셨어요. 다음 달에는 한 번만 더 채워 봐요!`:'바쁘신데도 나와 주셔서 고마워요. 다음 달에는 주 1회부터 꾸준히 만들어 봐요!');return o.slice(0,3)}
async function mrDraw(){const m=mem(MR.id),k=MR.k,W=1080,S=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k),cv0=document.createElement('canvas');cv0.width=W;cv0.height=4200;const c=cv0.getContext('2d'),RR=(x,y,w,hh,r,f)=>{c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,hh,r);c.fill()},F=(z,b)=>`${b?'bold ':''}${z}px sans-serif`,fit=(t,z,w,b)=>{c.font=F(z,b);while(z>20&&c.measureText(t).width>w){z-=2;c.font=F(z,b)}},T=t=>{y+=34;c.fillStyle='#1f2937';c.font=F(38,1);c.fillText(t,60,y+10);y+=36};
  const nm=`${rvNm(m)} 회원님의 ${+k.slice(5)}월`;c.fillStyle='#eef2f3';c.fillRect(0,0,W,4200);c.fillStyle='#0f766e';c.fillRect(0,0,W,250);c.fillStyle='rgba(255,255,255,.85)';c.font=F(30);c.fillText(CENTER+' PT&헬스 서산점 · 월간 리포트',60,72);c.fillStyle='#fff';fit(nm,60,960,1);c.fillText(nm,60,152);c.fillStyle='rgba(255,255,255,.9)';c.font=F(30);c.fillText(S.length?`${md(S[0].date)} ~ ${md(S[S.length-1].date)} 기록`:monLab(k),60,208);let y=264;
  const L=mrFacts(m,k).filter(x=>MR.on[x.k]);if(L.length){T('이번 달 기록');L.forEach((x,i)=>{const last=i===L.length-1&&i%2===0,X=i%2?550:60,w=last?960:470;RR(X,y,w,156,22,'#fff');c.fillStyle='#64748b';fit(x.l,28,w-56);c.fillText(x.l,X+28,y+46);c.fillStyle=x.g>0?'#0f766e':'#1f2937';fit(x.v,46,w-56,1);c.fillText(x.v,X+28,y+102);if(x.s){c.fillStyle='#94a3b8';c.font=F(22);c.fillText(x.s,X+28,y+137)}if(i%2||last)y+=176})}
  const ims=[];if(MR.ph)for(const id of MR.sel){try{const v=await IDB.get(id);if(v)ims.push(await loadImg(v))}catch(e){}}if(ims.length){T('수업 사진');const one=ims.length===1,w=one?960:470,hh=one?680:600;ims.forEach((im,i)=>{const x=i?550:60;c.save();c.beginPath();c.roundRect(x,y,w,hh,24);c.clip();const q=Math.min(w/im.width,hh/im.height),iw=im.width*q,ih=im.height*q;c.filter='blur(24px)';drawCover(c,im,x-30,y-30,w+60,hh+60);c.filter='none';c.drawImage(im,x+(w-iw)/2,y+(hh-ih)/2,iw,ih);c.restore()});y+=hh+20}
  const gn=mrGains(S);if(MR.gn&&gn.length){T('늘어난 무게');gn.forEach(g=>{RR(60,y,960,84,20,'#fff');c.fillStyle='#1f2937';fit(g.n,30,520);c.fillText(g.n,88,y+53);c.textAlign='right';c.fillStyle='#0f766e';fit(g.t,34,Math.max(300,880-Math.min(520,c.measureText(g.n).width)),1);c.fillText(g.t,992,y+54);c.textAlign='left';y+=98})}
  const br=MR.br?mrBars(m,k):[];if(br.length){T('월별 수업 횟수');RR(60,y,960,270,22,'#fff');const mx=Math.max(...br.map(x=>x.n),1),cw=900/br.length;c.textAlign='center';br.forEach((x,i)=>{const X=90+cw*(i+.5),H=Math.max(6,Math.round(x.n/mx*140)),now=x.k===k;RR(X-36,y+206-H,72,H,10,now?'#0f766e':'#bcd5d1');c.fillStyle=now?'#0f766e':'#64748b';c.font=F(27,1);c.fillText(x.n+'회',X,y+194-H);c.font=F(25,now);c.fillText(+x.k.slice(5)+'월',X,y+246)});c.textAlign='left';y+=290}
  if(MR.st){T('출석 도장');const [Y,M]=k.split('-').map(Number),dim=new Date(Y,M,0).getDate(),fd=new Date(Y,M-1,1).getDay(),at=new Set(S.map(s=>+s.date.slice(8,10))),rows=Math.ceil((fd+dim)/7),H=70;RR(60,y,960,66+rows*H+14,22,'#fff');c.textAlign='center';[...'일월화수목금토'].forEach((d,i)=>{c.fillStyle='#94a3b8';c.font=F(23,1);c.fillText(d,60+960/7*(i+.5),y+44)});for(let d=1;d<=dim;d++){const q=fd+d-1,X=60+960/7*(q%7+.5),Z=y+66+H*Math.floor(q/7)+H/2;if(at.has(d)){c.fillStyle='#0f766e';c.beginPath();c.arc(X,Z,28,0,7);c.fill()}c.fillStyle=at.has(d)?'#fff':'#9aa5ae';c.font=F(25,at.has(d));c.fillText(d,X,Z+9)}c.textAlign='left';y+=66+rows*H+34}
  const gd=S.filter(s=>String(s.good||'').trim()).slice(-2);if(MR.gd&&gd.length){T('좋았던 점');gd.forEach(s=>{const t=s.good.replace(/ \/ /g,', ');c.font=F(29);const n=wrapLines(c,t,900).length,H=66+n*42;RR(60,y,960,H,20,'#fff');c.fillStyle='#94a3b8';c.font=F(23);c.fillText(md(s.date),88,y+38);c.fillStyle='#1f2937';c.font=F(29);wrapTxt(c,t,88,y+80,900,42);y+=H+16})}
  const tx=((m.monGoal||{})[k]||'').trim();if(tx){c.font=F(31);const n=wrapLines(c,tx,890).length,H=94+n*46;y+=14;RR(60,y,960,H,22,'#fff7d6');c.fillStyle='#7a5b00';c.font=F(27,1);c.fillText('트레이너 한마디',92,y+50);c.fillStyle='#3f3000';c.font=F(31);wrapTxt(c,tx,92,y+98,890,46);y+=H+18}
  c.fillStyle='#7b8794';c.font=F(23);y=wrapTxt(c,'※ 수업 기록을 모은 요약이에요. 불편감 점수는 회원님이 직접 느낀 정도이고, 불편함이 계속되면 의료진 상담을 먼저 권해 드려요.',60,y+44,960,34);const cv=document.createElement('canvas');cv.width=W;cv.height=Math.min(4200,y+20);cv.getContext('2d').drawImage(cv0,0,0);return cv}
function mrSet(id,k){const m=mem(id),on={},pl=mrPool(m,k);mrFacts(m,k).forEach(x=>on[x.k]=x.g>0);MR=Object.assign(MR&&MR.k===k?{sk:MR.sk}:{sk:[]},{id,k,on,ph:pl.length>0,sel:pl.slice(-2),gn:true,st:true,gd:true,op:0,br:(q=>q.length>0&&q[q.length-1].n>=q[q.length-2].n)(mrBars(m,k))})}
async function mrShow(){const my=MR,m=mem(MR.id),k=MR.k;if(!m)return;const cv=await mrDraw();if(MR!==my)return;const url=cv.toDataURL('image/jpeg',.9),LL=mrLeft(k),FL=mrFacts(m,k),S=sessAsc(m.id).filter(s=>s.date.slice(0,7)===k),bad=FL.filter(x=>x.g<0&&!MR.on[x.k]),pl=mrPool(m,k),sent=mrSent(m,k);REPIMG={name:nmA(m),fn:+k.slice(5)+'월리포트',cvs:[cv],sid:''};
  const tg=(q,t,on)=>`<button class="chip ${on?'on':''}" data-act="mrTog" data-k="${q}">${t}</button>`,sc=MR.op?($('#mb')||{}).scrollTop||0:0;MR.op=1;
  openM(`📅 ${+k.slice(5)}월 리포트 · ${m.name}`,()=>`<div class="sub" style="margin-bottom:8px">${sent?`✔ ${+k.slice(5)}월 것은 이미 보냈어요`:MR.one?`${+k.slice(5)}월 것은 아직 안 보냈어요`:`아직 안 보낸 분 ${LL.length}명`}</div><div class="row" style="margin-bottom:8px;align-items:center"><button class="mini" data-act="mrMon" data-d="-1" ${mrTo(m,k,-1)?'':'disabled style="opacity:.35"'}>◀ 이전 달</button><b class="grow" style="text-align:center">${monLab(k)}</b><button class="mini" data-act="mrMon" data-d="1" ${mrTo(m,k,1)?'':'disabled style="opacity:.35"'}>다음 달 ▶</button></div><img src="${url}" alt="월간 리포트 이미지" style="width:100%;border-radius:12px;display:block"><button class="btn w" style="margin-top:10px" data-act="mrSend">${MR.one?'📤 카톡으로 보내기':'📤 보내고 다음 분'}</button><div class="row" style="margin-top:8px;gap:6px"><button class="btn s o grow" data-act="mrOk">✔ 보냈어요</button><button class="btn s o grow" data-act="repSave">저장</button>${MR.one?'':'<button class="btn s o grow" data-act="mrSkip">건너뛰기</button>'}</div>
   ${sgDet(m,bad)}
   <div class="mrc"><div class="card" style="margin-top:10px"><div class="nm">추천 문장 <span class="sub">누르면 바로 들어가요</span></div>${mrIdeas(m,k).map((t,i)=>`<button class="btn s o w" style="margin-top:6px;text-align:left;font-weight:500;white-space:normal;line-height:1.45" data-act="mrIdea" data-i="${i}">${h(t)}</button>`).join('')}<label style="margin-top:12px">다음 달 목표나 한마디 (선택)</label><textarea id="mrTx" rows="2" placeholder="예: 다음 달에는 주 2회 꼭 채워 봐요!">${h((m.monGoal||{})[k]||'')}</textarea><button class="btn s o" style="margin-top:6px" data-act="mrTx">한마디 넣기</button></div><div class="card mrc1"><div class="nm">넣을 내용 <span class="sub">누르면 빼고 넣어요</span></div><div class="chips" style="margin-top:8px">${FL.map(x=>tg('f:'+x.k,h(x.l),MR.on[x.k])).join('')}${pl.length?tg('ph','수업 사진',MR.ph):''}${mrGains(S).length?tg('gn','늘어난 무게',MR.gn):''}${mrBars(m,k).length?tg('br','월별 횟수',MR.br):''}${tg('st','출석 도장',MR.st)}${S.some(s=>String(s.good||'').trim())?tg('gd','좋았던 점',MR.gd):''}</div>${pl.length&&MR.ph?`<div class="sub" style="margin-top:10px">사진 고르기 (2장까지)</div><div class="ghs">${pl.map(p=>`<button class="ght ${MR.sel.includes(p)?'on':''}" data-act="mrPic" data-v="${h(p)}"><img data-ph="${h(p)}" alt=""><b>${ghDate(p)}</b></button>`).join('')}</div>`:''}</div></div>
   ${MR.one?'':'<button class="btn o w" data-act="hubO" data-k="rep">← 목록으로</button>'}`);hydrate();const mb=$('#mb');if(mb)mb.scrollTop=sc}
const mrTo=(m,k,d)=>{const L=uniq(sessAsc(m.id).map(s=>s.date.slice(0,7))).sort();return d<0?L.filter(x=>x<k).pop():L.find(x=>x>k)};
function mrKeep(){const m=MR&&mem(MR.id),t=$('#mrTx');if(!m||!t)return;const v=t.value.trim();if(v===((m.monGoal||{})[MR.k]||''))return;m.monGoal=m.monGoal||{};if(v)m.monGoal[MR.k]=v;else delete m.monGoal[MR.k];save()}
function mrNext(){if(MR.one){closeM();render();return}const k=MR.k,n=mrLeft(k).find(x=>!MR.sk.includes(x.m.id));if(n){mrSet(n.m.id,k);return mrShow()}render();PRO_ACT.hubO({dataset:{k:'rep'}});toast(mrLeft(k).length?'건너뛴 분만 남았어요':'이번 달 리포트를 모두 챙겼어요 👏')}
function repHub(){const k=mrKey(),L=monSendList(k),N=L.filter(x=>!mrSent(x.m,k)),Y=L.filter(x=>mrSent(x.m,k)),win=!!monSendKey();return `<div class="sub" style="margin-bottom:8px">${+k.slice(5)}월에 2회 이상 수업한 회원이에요. ${win?'':'월말(25일)부터 보내면 한 달이 다 담겨요.'}</div><div class="card"><div class="row"><div class="nm grow">${Y.length}명 보냄 · ${N.length}명 남음</div></div><div style="height:8px;border-radius:9px;background:#e6ebed;margin:8px 0 12px;overflow:hidden"><i style="display:block;height:100%;background:var(--b);width:${L.length?Math.round(Y.length/L.length*100):0}%"></i></div>${N.length?'<button class="btn w" data-act="mrGo">▶ 안 보낸 분부터 보내기</button>':'<div class="bx g">모두 챙겼어요 👏</div>'}</div>${N.length?`<div class="card">${N.map(x=>hubRow(x.m,`${+k.slice(5)}월 ${x.n}회`,`<button class="btn s o" data-act="mrGo" data-id="${x.m.id}">보기</button>`)).join('')}</div>`:''}${Y.length?`<details class="card"><summary class="nm">✔ 보낸 분 ${Y.length}명</summary>${Y.map(x=>hubRow(x.m,`${+k.slice(5)}월 ${x.n}회`,`<button class="btn s o" data-act="mrUndo" data-id="${x.m.id}">되돌리기</button>`)).join('')}</details>`:''}`}
HUB.rep=['📅','리포트',()=>monSendKey()?mrLeft(monSendKey()).length||'':'',repHub];
Object.assign(PRO_ACT,{mrGo(b){const k=mrKey(),id=b.dataset.id||(mrLeft(k)[0]||{m:{}}).m.id;if(!id)return;MR=null;mrSet(id,k);return mrShow()},
  mrTog(b){const q=b.dataset.k;mrKeep();if(q.startsWith('f:'))MR.on[q.slice(2)]=!MR.on[q.slice(2)];else MR[q]=!MR[q];return mrShow()},mrTx(){mrKeep();return mrShow()},
  mrIdea(b){const m=mem(MR.id),t=mrIdeas(m,MR.k)[+b.dataset.i];if(!t)return;m.monGoal=m.monGoal||{};m.monGoal[MR.k]=t;save();toast('한마디를 넣었어요');return mrShow()},mrMon(b){const id=MR.id,k=mrTo(mem(id),MR.k,+b.dataset.d);if(!k)return;mrKeep();const one=MR.one;MR=null;mrSet(id,k);MR.one=one;return mrShow()},
  mrPic(b){mrKeep();const v=b.dataset.v;MR.sel=MR.sel.includes(v)?MR.sel.filter(x=>x!==v):MR.sel.concat(v).slice(-2);return mrShow()},
  mrOk(){mrKeep();const m=mem(MR.id),k=MR.k;if(!mrSent(m,k)){m.monSent=uniq((m.monSent||[]).concat(k));addCall(m,'기타',+k.slice(5)+'월 리포트');save();toast(m.name+' 회원 리포트 보냄 ✔')}return mrNext()},
  mrSkip(){mrKeep();MR.sk.push(MR.id);return mrNext()},
  async mrSend(){const o=(($('#mrTx')||{}).value||'').trim()!==(((mem(MR.id)||{}).monGoal||{})[MR.k]||'');if(o){mrKeep();await mrShow();toast('한마디를 넣었어요. 확인하고 한 번 더 눌러 주세요');return}
    const my=MR,bl=await new Promise(q=>REPIMG.cvs[0].toBlob(q,'image/png')),fs=[new File([bl],`${REPIMG.fn}_${REPIMG.name}.png`,{type:'image/png'})];try{if(navigator.canShare&&navigator.canShare({files:fs})){await navigator.share({files:fs});if(MR===my)await PRO_ACT.mrOk();return}}catch(e){if(e&&e.name==='AbortError')return}A.repSave();toast('이미지로 저장했어요. 보낸 뒤 [✔ 보냈어요]를 눌러 주세요')},
  mrUndo(b){const m=mem(b.dataset.id),k=mrKey();if(!m)return;m.monSent=(m.monSent||[]).filter(x=>x!==k);const w=+k.slice(5)+'월 리포트',i=(m.calls||[]).map(c=>c.memo).lastIndexOf(w);if(i>=0)m.calls=m.calls.filter((_,j)=>j!==i);save();render();toast('안 보낸 분으로 되돌렸어요')},
  monImg(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 있어야 만들 수 있어요.');return}MR=null;const k=[mrKey(),today().slice(0,7),sessAsc(m.id).slice(-1)[0].date.slice(0,7)].find(q=>sessAsc(m.id).some(s=>s.date.slice(0,7)===q));mrSet(m.id,k);MR.one=1;return mrShow()}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const k=monSendKey(),n=k?mrLeft(k).length:0;if(n)r=hmAdd(r,`<div class="hmt" data-act="hubO" data-k="rep">📅 ${+k.slice(5)}월 리포트 보낼 분 ${n}명 <span class="sub">›</span></div>`)}catch(e){errLog&&errLog(e,'rep')}return r}}

// DN: 🔒 나만 보기 — 최근 4주가 그 전 4주보다 떨어진 것. 회원에게 나가는 이미지·문구에는 넣지 않고 여기에만 (접어 둬서 회원과 같이 볼 때 안 보이게)
const sgSets=s=>s.items.filter(i=>i.sec==='본운동'&&i.n);
function sgOf(m){const A=sessAsc(m.id),R=A.filter(s=>daysSince(s.date)<28),B=A.filter(s=>{const d=daysSince(s.date);return d>=28&&d<56}),o=[],nz=a=>a.filter(x=>x>0),pc=(a,b)=>Math.round((b/a-1)*100);
  const pre=A.map(s=>num(s.pre)).filter(x=>x!=null),pU=pre.length>=6&&avg(pre.slice(-3))-avg(pre.slice(-6,-3))>=1.5;
  if(pU)o.push({k:'pain',t:'수업 전 불편감이 올라갔어요',v:`${fmt(avg(pre.slice(-6,-3)))} → ${fmt(avg(pre.slice(-3)))}점`,why:'최근 3번과 그 전 3번을 비교했어요. 잠·일·평소 자세가 달라졌을 수도 있어요.',go:'언제, 어떤 동작에서 불편한지 먼저 묻고 강도를 한 단계 낮추세요. 계속되거나 저림·힘 빠짐이 있으면 의료진 상담을 권하세요.'});
  const L5=A.slice(-5).filter(s=>num(s.pre)!=null&&num(s.post)!=null&&num(s.post)>num(s.pre));if(L5.length>=2)o.push({k:'post',t:'수업 뒤에 더 불편해진 날이 있어요',v:`최근 5번 중 ${L5.length}번`,why:L5.map(s=>`${md(s.date)} ${s.pre} → ${s.post}점`).join(', '),go:'그날 한 운동 중 불편했던 동작을 찾아 범위나 무게를 줄이고, 다음 날 상태를 물어보세요.'});
  const v1=nz(R.map(sessVol)),v0=nz(B.map(sessVol));if(v1.length>=3&&v0.length>=3){const p=pc(avg(v0),avg(v1));if(p<=-10){const R1=R.filter(s=>sessVol(s)>0),B1=B.filter(s=>sessVol(s)>0),n1=avg(R1.map(s=>uniq(sgSets(s).map(i=>i.n)).length)),n0=avg(B1.map(s=>uniq(sgSets(s).map(i=>i.n)).length)),kg=S=>{const x={};S.forEach(s=>sgSets(s).forEach(i=>{const g=kgNum(i);if(g>0)x[i.n]=Math.max(x[i.n]||0,g)}));return x},k1=kg(R1),k0=kg(B1),both=Object.keys(k1).filter(n=>k0[n]),low=both.filter(n=>k1[n]<k0[n]).length,why=[];if(n0-n1>=.7)why.push(`운동 수가 ${fmt(n0)}개에서 ${fmt(n1)}개로 줄었어요`);if(both.length&&low/both.length>=.5)why.push(`같은 운동 ${both.length}개 중 ${low}개의 무게가 내려갔어요`);const nw=Object.keys(k1).filter(n=>!k0[n]).length;if(nw>=3)why.push(`새로 시작한 운동이 ${nw}개라 가볍게 했을 수 있어요`);
    o.push({k:'vol',t:'한 번에 하는 운동량이 줄었어요',v:`${p}%`,why:why.join('. ')||'무게나 운동 수는 비슷해요. 반복 수나 세트 수가 줄었을 수 있어요.',go:pU?'불편감도 같이 올라갔으니 지금은 늘리지 말고 편한 범위부터 맞추세요.':'일부러 줄인 거면 그대로 두세요. 아니라면 다음 수업에 주요 운동 한 가지만 한 세트 늘려 보세요.'})}}
  if(!holdOf(m)&&B.length>=3&&R.length<=B.length*.6)o.push({k:'att',t:'나오는 횟수가 줄었어요',v:`${B.length}번 → ${R.length}번`,why:'최근 4주와 그 전 4주를 비교했어요.',go:'“요즘 많이 바쁘세요?”라고 가볍게 묻고, 나오기 편한 요일로 다음 예약을 바로 잡으세요.'});
  const H=A.slice(-8).map(s=>s.hwd).filter(Boolean);if(H.length>=3){const q=H.reduce((t,x)=>t+(x[0]==='✔'?1:x[0]==='△'?.5:0),0)/H.length;if(q<.5)o.push({k:'hw',t:'홈 과제를 잘 못 하고 있어요',v:Math.round(q*100)+'%',why:`최근 확인한 ${H.length}번 기준이에요.`,go:'과제를 하나로 줄이고, 양치 후처럼 하는 때를 같이 정하세요.'})}
  return o}
function sgHid(m){const P=report(m),o=[];if(!P.n)return o;if(P.pd<0)o.push(['불편감 점수',`${fmt(P.p0)} → ${fmt(P.p1)}`]);if(P.vp<0)o.push(['회당 운동량',`${Math.round(P.vp*100)}%`]);if(P.sp<0)o.push(['주요 운동 추정 근력',`${Math.round(P.sp*100)}%`]);if(P.hw!=null&&P.hw<.6)o.push(['홈 과제 수행률',pct(P.hw)]);measTrend(m).filter(t=>t.bad).forEach(t=>o.push([t.l,`${fmt(t.a)} → ${fmt(t.b)}${t.u}`]));return o}
const sgCard=x=>`<div style="padding:9px 0;border-top:1px solid var(--ln)"><div class="row"><b class="grow">${x.t}</b><b style="color:#b4531a;white-space:nowrap">${h(x.v)}</b></div><div class="sub" style="margin-top:3px">${h(x.why)}</div><div style="font-size:13px;margin-top:4px">👉 ${x.go}</div></div>`;
function sgDet(m,ex){let S=[],H=[];try{S=sgOf(m);H=sgHid(m)}catch(e){errLog&&errLog(e,'sg')}ex=ex||[];const n=S.length+H.length+ex.length;if(!n)return '';return `<details class="card noprint" style="margin-top:8px"><summary class="sub" style="font-weight:700">🔒 나만 보기 ${n}</summary><div class="note">회원에게 보내는 이미지와 리포트에는 안 들어가요.</div>${S.map(sgCard).join('')}${ex.length?`<div class="sub" style="margin-top:8px;font-weight:700">이 이미지에서 뺀 숫자</div>${ex.map(x=>kv(h(x.l),h(x.v))).join('')}`:''}${H.length?`<div class="sub" style="margin-top:8px;font-weight:700">처음 3회와 최근 3회 비교에서 뺀 숫자</div>${H.map(x=>kv(h(x[0]),h(x[1]))).join('')}`:''}</details>`}
const SGW={pain:0,post:1,att:2,vol:3,hw:4};
function sgList(all){return hubAct().filter(m=>all||!m.sgOk||daysSince(m.sgOk)>=14).map(m=>({m,S:sgOf(m)})).filter(x=>x.S.length).sort((a,b)=>SGW[a.S[0].k]-SGW[b.S[0].k]||b.S.length-a.S.length)}
HUB.sig=['🔒','나만 보기',()=>sgList().length||'',()=>{const L=sgList(),ok=sgList(1).filter(x=>!L.some(y=>y.m.id===x.m.id));return `<div class="note">최근 4주가 그 전보다 떨어진 분이에요. 회원에게는 안 보내요. 불편감이 올라간 분부터 나와요.</div>${L.map(({m,S})=>`<div class="card"><div class="row" style="align-items:center"><div class="nm grow" data-act="hubMem" data-id="${m.id}" style="cursor:pointer">${h(m.name)} <span class="sub">›</span></div><button class="btn s o" data-act="sgOk" data-id="${m.id}">확인했어요</button></div><div style="margin-top:8px">${S.map(sgCard).join('')}</div></div>`).join('')||'<div class="empty">떨어진 분이 없어요 👍</div>'}${ok.length?`<details class="card"><summary class="nm">✔ 확인한 분 ${ok.length}명</summary>${ok.map(x=>hubRow(x.m,x.S.map(s=>s.t).join(' · '),`<button class="btn s o" data-act="sgUn" data-id="${x.m.id}">다시 보기</button>`)).join('')}</details>`:''}`}];
Object.assign(PRO_ACT,{sgOk(b){const m=mem(b.dataset.id);if(!m)return;m.sgOk=today();save();render();PRO_ACT.hubO({dataset:{k:'sig'}});toast('확인했어요. 2주 뒤에도 그대로면 다시 알려 드려요')},sgUn(b){const m=mem(b.dataset.id);if(!m)return;m.sgOk='';save();render();PRO_ACT.hubO({dataset:{k:'sig'}})}});

// DO: ✏ 빠른 기록 화면 — 점수 한 번 · 운동은 「지난번과 같음 / ±」 · 지금 하는 운동만 크게 · 덜 쓰는 칸은 [더 적기]
// it.ok=1: 트레이너가 실제로 했다고 누른 운동. 지난 수업에서 복사된 세트·횟수만으로는 한 것으로 치지 않음
let QN=null,FPRE=false;
const nE=v=>v==null||String(v).trim()==='',qFast=()=>!(D.cfg&&D.cfg.sessOld);
const qPfOn=i=>!!i.pf&&['kg','reps','set'].some((f,j)=>String(i[f]==null?'':i[f])!==i.pf.f[j]);
const qDone=(s,i)=>!!i.ok||(i.pf?qPfOn(i)||+i.sd>0:!nE(i.kg)||+i.sd>0||(s.date!==today()&&(!nE(i.reps)||!nE(i.set))));
const qMain=s=>s.items.filter(i=>i.sec==='본운동'&&i.n),qUn=s=>qFast()&&s.date===today()?qMain(s).filter(i=>!qDone(s,i)):[];
function qLast(s,it){const x=hint(s,it).last;if(x)return x;const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(q=>q.id===s.id);for(let j=L.length-1;j>=0;j--)if(L[j].si<si&&L[j].i.n===it.n&&(!nE(L[j].i.reps)||!nE(L[j].i.set)))return L[j];return null}
function qPlan(s,it){const x=qLast(s,it),l=x?x.i:{},g=f=>nE(it[f])?(nE(l[f])?'':String(f==='kg'?kgD(l[f]):l[f])):String(it[f]);const o={kg:g('kg')||duoMe(s,it,l),reps:g('reps'),set:g('set'),x,n:it.n};o.lr=lrOf(it)||(!it.ok&&!it.lrx&&lrOf(l)&&o.kg===String(kgD(l.kg))&&o.reps===String(l.reps)?lrOf(l):0);return o}
const qTxt=p=>[nE(p.kg)?'':(p.n&&(isBar(p.n)||duoM(p.n,p.kg)||(cmbP(p)||[]).some(q=>q.t==='bar'))?h(kgW(p.kg,p.n)):h(kgC(p.kg))+(kanN(p.n,p.kg)?'칸':/\d$/.test(kgC(p.kg))?'kg':'')),nE(p.reps)?'':h(p.reps)+(/\d$/.test(p.reps)?'회':''),nE(p.set)?'':h(p.set)+'세트'].filter(Boolean).join(' × ')+(p.lr?`<small style="display:inline;font-size:.72em;white-space:nowrap"> · 마지막 ${p.lr}회</small>`:'')||'숫자 없음';
const qNm=it=>h(it.n.replace(/\+/g,' + '));
function qSync(s){const M=qMain(s);if(!QN||QN.sid!==s.id)QN={sid:s.id,cur:null,open:0,known:new Set(M),more:0,end:0,wu:{},sc:0,pa:0,skip:0};
  const nw=M.filter(i=>!QN.known.has(i));if(nw.length){const u=nw.filter(i=>!qDone(s,i));if(u.length&&nw.length<M.length){QN.cur=u[0];QN.open=0}nw.forEach(i=>QN.known.add(i))}
  if(!M.includes(QN.cur)){QN.cur=null;QN.open=0}qSettle(s);if(nw.length)QN.none=0;if(!QN.cur&&!QN.none&&s.date===today())QN.cur=M.find(i=>!qDone(s,i))||null;
  if(QN.cur&&!qDone(s,QN.cur)&&!QN.open&&!qPlan(s,QN.cur).x)QN.open=1}
// [고치기]를 열면 지난 숫자를 칸에 미리 채움(it.pf). [다 적었어요]를 누르거나 숫자를 바꾸면 기록, 그대로 두고 나가면 원래대로 되돌림
function qPre0(s,it){if(s.date!==today()||it.pf||qDone(s,it))return;const F=['kg','reps','set'],v=f=>it[f]==null?'':String(it[f]),o=F.map(v);qFill(s,it);delete it.ok;const f=F.map(v);if(o.join('|')!==f.join('|'))it.pf={o,f}}
function qSettle(s,all){let n=0;s.items.forEach(i=>{if(!i.pf||(!all&&QN&&QN.cur===i&&QN.open))return;if(i.ok||qPfOn(i)||+i.sd>0)i.ok=1;else['kg','reps','set'].forEach((f,j)=>{i[f]=i.pf.o[j]}),delete i.lr;delete i.pf;n++});if(n){try{dirty()}catch(e){}save()}}
function qGo(s,it){QN.none=0;const M=qMain(s),k=M.indexOf(it),n=M.slice(k+1).concat(M.slice(0,k)).find(i=>!qDone(s,i))||null;QN.cur=n;QN.open=0}
function qFill(s,it){const p=qPlan(s,it);['kg','reps','set'].forEach(f=>{if(nE(it[f])&&!nE(p[f]))it[f]=p[f]});if(p.lr)it.lr={r:p.lr,k:String(it.kg),b:String(it.reps)};it.ok=1;delete it.pf}
function qSave(){try{dirty()}catch(e){}save();render()}
function qSee(){const e=$('#qcur');if(!e)return;const r=e.getBoundingClientRect(),hd=document.querySelector('header'),jb=$('#jmpb'),t=(hd?hd.offsetHeight:0)+(jb?jb.offsetHeight:0)+8;if(r.top<t||r.top>innerHeight-260)scrollTo({top:r.top+scrollY-t,behavior:'smooth'})}
function qScore(s){const e=nE(s.pre),num11=(s.date===today()||QN.sc)&&(QN.sc||(e&&!QN.skip));
  if(num11)return `<div class="card" id="es_pain"><div class="row"><div class="nm grow">${painFst(s)?'처음 불편한 정도는?':'오늘 불편한 정도는?'}</div><button class="chip ${String(s.pre)==='0'?'on':''}" data-act="qPre" data-v="0">😊 불편한 곳 없음</button></div>${painWas(s)}<div class="qn">${[...Array(11)].map((_,i)=>`<button class="${String(s.pre)===String(i)?'on':''}" data-act="qPre" data-v="${i}">${i}</button>`).join('')}<button class="sub" data-act="qPre" data-v="">${e?'나중에':'지우기'}</button></div></div>`;
  const lp=lastPa(s);return `<div class="card" id="es_pain" style="padding:10px 14px"><div class="row" style="align-items:center"><div class="grow">😊 ${painFst(s)?'처음':'오늘'} <b>${e?'안 적음':h(s.pre)+'점'}</b>${nE(s.post)?'':` → 수업 후 <b>${h(s.post)}점</b>`}${!e&&!painFst(s)?` <span class="sub">(처음 ${h(painSt(s.mid).pre)}점)</span>`:''}${s.pa?` <span class="sub">· ${h(s.pa.replace(/ \/ /g,'·'))}</span>`:''}</div><button class="mini" data-act="qSc">${e?'적기':'고치기'}</button></div>${QN.pa?`<div class="sub" style="margin-top:8px">어디가 불편한가요? (여러 개 가능)</div>${lp&&!s.pa?`<button class="chip" style="margin-top:6px" data-act="finPa">↩ 지난번과 같음 · ${h(lp.replace(/ \/ /g,'·'))}</button>`:''}${txChips(s,'pa',PAREA)}<button class="btn s o w" style="margin-top:8px" data-act="qPaOk">${s.pa?'✔ 됐어요':'건너뛰기'}</button>`:''}</div>`}
const lrChip=(p,ix)=>p.lr?`<button class="mini" style="margin-top:4px" data-act="qLr0" data-i="${ix}">✕ 마지막 세트도 ${h(p.reps)}회였어요</button>`:'';
function qCurCard(s,m,it,ix){const p=qPlan(s,it),dn=qDone(s,it),e=exOf(it.p,it.n),ht=hits(e,m),rc=hint(s,it).rec,lm=lastMemo(s,it.n),one=/^\d+(\.\d+)?$/.test(p.kg)&&!kanN(it.n,p.kg);
  return `<div class="card qcur" id="qcur"><div class="row" style="align-items:center"><button class="qfd grow" data-act="qFold" aria-label="${h(it.n)} 접기"><span class="nm">${qNm(it)}</span> <span class="sub">${h(it.p)} ▴</span></button><button class="mini" data-act="addAt" data-i="${ix}" style="background:#e6f4f1;color:var(--b);font-weight:700">＋운동</button></div>
   ${cxLine(m,it.n,e,ht)}${rc==='통증'?'<div style="margin-top:6px"><span class="tag r">🟥 지난 수업 뒤 불편감이 올랐어요</span></div>':rc==='증량'?'<div style="margin-top:6px"><span class="tag g">🟩 무게를 올려 볼 만해요</span></div>':''}
   <div class="qv"><span class="sub">${dn?'오늘 기록':p.x?md(p.x.s.date)+' 기록':''}</span><b>${qTxC(p)}</b></div>${lrChip(p,ix)}${lm?`<div class="sub" style="margin-top:4px">📝 ${md(lm.s.date)} 메모: ${h(lm.i.memo)}</div>`:''}${it.memo?`<div class="sub" style="margin-top:4px">✏ ${h(it.memo)}</div>`:''}${(()=>{if(dn||s.date!==today())return '';if(duoNames(m))return isBar(it.n)?duoBarH(m,s,it):duoUpLn(m,s,it);if(isBar(it.n))return barUpH(s,it,ix);if(cmbP(p.x?p.x.i:it))return cmbUpH(m,s,it,ix);const o=stallTop(m,s.id).find(o=>o.x.n===it.n);return o?`<div class="qst"><div class="sub">🎯 ${o.x.c}번째 같은 무게예요. ${o.p.act.lr&&o.p.act.lr===p.lr?o.p.why:'이렇게 해 보세요'}</div>${o.p.act.lr&&o.p.act.lr===p.lr?'':`<button data-act="qUp" data-i="${ix}">${o.p.act.lr?`마지막 세트 ${o.p.act.lr}회 했어요`:`${fmt(o.p.act.kg)}kg × ${o.p.act.r}회 했어요`}</button>`}</div>`:''})()}
   <button class="btn w qok" data-act="qSame" data-i="${ix}">${dn?'✔ 저장됨 · 다음 운동':'✔ 지난번과 같음'}</button>
   ${qPtRows(s,m,it,ix)}<div class="qb">${one&&!qPt(s,m,it)?`<button data-act="qStep" data-i="${ix}" data-d="-2.5">−2.5</button><button data-act="qStep" data-i="${ix}" data-d="2.5">＋2.5</button>`:!qPt(s,m,it)&&kanS(it.n,p.kg)?`<button data-act="qKan" data-i="${ix}" data-d="-1">−1칸</button><button data-act="qKan" data-i="${ix}" data-d="1">＋1칸</button>`:''}<button data-act="qOpen" data-i="${ix}">✏ 고치기</button><button data-act="phIt" data-i="${ix}" aria-label="운동 사진 찍기">📷</button><button data-act="voice" data-o="${ref(it)}" data-f="memo" aria-label="말로 메모">🎤</button></div></div>`}
function qRow(s,it,ix){const dn=qDone(s,it),p=qPlan(s,it);return `<div class="qr${dn?' qdn':''}"><button class="qrm" data-act="qCur" data-i="${ix}"><i>${dn?'✅':'○'}</i><span><b>${qNm(it)}</b><small>${dn||p.x?(dn?'':md(p.x.s.date)+' ')+qTxM(dn&&s.date!==today()?{kg:it.kg,reps:it.reps,set:it.set,lr:lrOf(it),n:it.n}:p,mem(s.mid)):'처음 하는 운동'}</small></span></button>${dn||!p.x?'':`<button class="qrk" data-act="qSame" data-i="${ix}" aria-label="지난번과 같음">✔ 같음</button>`}</div>`}
function qView(s){const M=$('#main');if(!M||M.querySelector('#qmore'))return;qSync(s);const m=mem(s.mid)||{id:'',name:''},K=[...M.children],jb=$('#jmpb'),bd=M.querySelector('.card .bdg'),c1=bd&&bd.closest('.card'),pc=$('#es_pain'),hw=K.find(e=>e.classList.contains('card')&&e.querySelector('[data-f=hwd]')),wt=M.querySelector('input[data-f=wt]'),bar=wt&&wt.closest('#main>.row');if(!c1||!pc)return;
  pc.id='es_painx';const tags=[...c1.querySelectorAll('.bdg')].slice(1).map(x=>x.outerHTML).join('')+(s.trial?'<span class="bdg">🧪 체험 수업 · 횟수 제외</span>':'');
  const d=document.createElement('details');d.className='card qmore';d.id='qmore';d.open=!!QN.more;d.innerHTML=`<summary>⚙ 더 적기 <span class="sub">날짜 · 체험 · 컨디션 · 강도 · 체중</span></summary>`;c1.insertAdjacentHTML('beforebegin',(tags?`<div style="margin-bottom:8px">${tags}</div>`:'')+qScore(s));c1.before(d);[c1,pc,hw].forEach(e=>e&&d.appendChild(e));
  if(bar){const ft=bar.querySelector('[data-act=foldTog]');if(ft)ft.style.display='none';if(!tg(m).c.includes('심혈관'))d.appendChild(bar)}
  d.insertAdjacentHTML('beforeend','<button class="btn s o w" style="margin-top:8px" data-act="qOld" data-v="1">↩ 예전 화면으로</button>');d.addEventListener('toggle',()=>{if(QN)QN.more=d.open?1:0});
  const e1=$('#es_1'),pg=$('#prgb');if(e1&&pg)e1.after(pg);const fa=M.querySelector('[data-act=fillAll]');if(fa){fa.dataset.act='qAll';fa.textContent='모두 지난번과 같음';if(!qUn(s).length)fa.style.display='none'}
  if(e1){let el=e1.nextElementSibling;const cards=[];while(el&&el.id!=='es_2'){if(el.classList.contains('it'))cards.push(el);el=el.nextElementSibling}
    s.items.map((it,ix)=>[it,ix]).filter(x=>x[0].sec==='본운동').forEach(([it,ix],k)=>{const c=cards[k];if(!c||!it.n)return;const cur=QN.cur===it;if(cur&&QN.open){c.id='qcur';c.classList.add('qcur');const hd=c.querySelector('[data-act=wxT]');if(hd)hd.dataset.act='qFold';c.insertAdjacentHTML('beforeend',`<button class="btn w qok" data-act="qNext" data-i="${ix}">✔ 다 적었어요</button>`);return}
      const tail=c.querySelector(':scope>button[data-act=add]');if(tail)c.after(tail);c.style.display='none';c.insertAdjacentHTML('beforebegin',cur?qCurCard(s,m,it,ix):qRow(s,it,ix))})}
  ['es_0','es_2'].forEach((k,z)=>{const e=$('#'+k),sec=SECS[k.slice(3)],I=s.items.filter(i=>i.sec===sec&&i.n);if(!e||!I.length||!I.every(i=>i.done))return;const op=!!QN.wu[k],bt=e.querySelector('[data-act=doneAll]');if(bt){bt.dataset.act='qWu';bt.dataset.k=k;bt.textContent=op?'접기':'펴기'}const sb=e.querySelector('.sub');if(sb)sb.textContent=I.length+'종목 · ✅ 표시함';if(op)return;let el=e.nextElementSibling;while(el&&!/^es_/.test(el.id)){el.style.display='none';el=el.nextElementSibling}});
  const em=$('#es_memo'),sv=[...M.children].find(e=>e.classList.contains('row')&&e.querySelector('[data-act=delSess]'));if(em&&sv){const q=document.createElement('details');q.className='card qmore';q.id='qend';q.open=!!QN.end;const nh=(s.hw||[]).filter(x=>x.n).length,np=(s.ph||[]).length,L=[!nE(s.tnx)||!nE(s.note)||!nE(s.good)||!nE(s.say)?'메모 있음':'',nh?'과제 '+nh:'',np?'사진 '+np:''].filter(Boolean).join(' · ');q.innerHTML=`<summary>📝 메모 · 🏠 과제 · 📷 사진 ${L?`<span class="sub">${L}</span>`:''}</summary>`;em.before(q);let el=q.nextElementSibling;while(el&&el!==sv){const n=el.nextElementSibling;q.appendChild(el);el=n}q.addEventListener('toggle',()=>{if(QN)QN.end=q.open?1:0})}
  const e2=$('#es_2'),nt=e2&&e2.nextElementSibling;if(nt&&nt.classList.contains('note'))nt.style.display='none'}
{const _ve=vEdit;vEdit=function(s){const r=_ve.apply(this,arguments);try{if(qFast())qView(s);else{const j=$('#jmpb');if(j)j.insertAdjacentHTML('afterend','<button class="btn s o w" style="margin-bottom:8px" data-act="qOld" data-v="">✨ 짧은 새 화면으로</button>')}}catch(e){errLog&&errLog(e,'quick')}return r}}
function qFin(s){const U=qUn(s);if(!U.length)return '';return `<div class="card"><div class="row" style="align-items:center"><div class="nm grow">아직 안 누른 운동 ${U.length}개</div>${U.filter(i=>qPlan(s,i).x).length>1?'<button class="btn s" data-act="qAll">모두 했어요</button>':''}</div><div class="sub">했으면 지난번 숫자로 저장하고, 안 했으면 오늘 기록에서 빼요.</div>${U.map(i=>{const ix=s.items.indexOf(i),p=qPlan(s,i);return `<div style="padding:9px 0;border-top:1px solid var(--ln);margin-top:6px"><b>${qNm(i)}</b> <span class="sub">${p.x?qTxM(p,mem(s.mid)):'처음 하는 운동'}</span><div class="row" style="gap:6px;margin-top:6px"><button class="btn s grow" data-act="${p.x?'qSame':'qPen'}" data-i="${ix}">${p.x?'✔ 했어요':'✏ 적기'}</button>${p.x?`<button class="btn s o" data-act="qPen" data-i="${ix}">✏ 고치기</button>`:''}<button class="btn s o grow" data-act="qDel" data-i="${ix}">안 했어요</button></div></div>`}).join('')}</div>`}
{const _j=PRO_ACT.jmp;PRO_ACT.jmp=function(b){const e=document.getElementById(b.dataset.k),d=e&&e.closest('details');if(d&&!d.open)d.open=true;return _j.apply(this,arguments)}}
{const _cj=ckJump;ckJump=function(s,x){if(qFast()&&QN){const mt=/^본운동 .*비어 있음: (.*)$/.exec(x);if(mt){const it=qMain(s).find(i=>i.n===mt[1]&&(nE(i.kg)||nE(i.reps)));if(it){QN.none=0;QN.cur=it;QN.open=1;WXC.delete(it);render()}}else if(/수업 [전후] 통증|지난 홈 과제/.test(x)){QN.more=1;render()}else{QN.end=1;render()}}return _cj.apply(this,arguments)}}
const qIt=b=>{const s=curS(),it=s&&s.items[+b.dataset.i];if(s&&(!QN||QN.sid!==s.id))qSync(s);return [s,it]};
Object.assign(PRO_ACT,{
  qPre(b){const s=curS();if(!s)return;const v=b.dataset.v;QN.sc=0;if(v===''){s.pre='';QN.skip=1;QN.pa=0}else{s.pre=v;QN.pa=+v>0?1:0;if(v==='0'&&nE(s.post))s.pa=''}qSave()},
  qWu(b){QN.wu[b.dataset.k]=!QN.wu[b.dataset.k];render()},
  qSc(){QN.sc=1;QN.skip=0;render()},qPaOk(){QN.pa=0;render()},
  qFold(){if(!QN)return;QN.cur=null;QN.open=0;QN.none=1;render()},
  qCur(b){const [s,it]=qIt(b);if(!it)return;QN.none=0;QN.cur=it;QN.open=0;render();qSee()},qOpen(b){const [s,it]=qIt(b);if(!it)return;WXC.delete(it);QN.none=0;qPre0(s,it);QN.cur=it;QN.open=1;try{dirty()}catch(e){}save();render();qSee()},
  qPen(b){CKD='';closeM();PRO_ACT.qOpen(b)},qDel(b){PRO_ACT.del(b);try{dirty()}catch(e){}save()},
  qSame(b){const [s,it]=qIt(b);if(!it)return;const nw=!qDone(s,it);if(nw){if(!qPlan(s,it).x){PRO_ACT.qOpen(b);return}qFill(s,it)}else it.ok=1;const c0=QN.cur;if(c0===it||!c0)qGo(s,it);qSave();if(!MODAL){qSee();if(nw&&!qUn(s).length)toast('본운동을 다 적었어요 👏')}},
  qStep(b){const [s,it]=qIt(b);if(!it)return;const p=qPlan(s,it);if(!/^\d+(\.\d+)?$/.test(p.kg))return;qFill(s,it);it.kg=String(Math.max(0,Math.round((+p.kg+ +b.dataset.d)*4)/4));QN.cur=it;qSave()},
  qUp(b){const [s,it]=qIt(b);if(!it)return;const m=mem(s.mid),o=m&&!duoNames(m)&&stallTop(m,s.id).find(o=>o.x.n===it.n);if(!o)return;const a=o.p.act;it.kg=String(a.kg);it.reps=String(a.r);it.set=String(a.st);if(a.lr)it.lr={r:a.lr,k:it.kg,b:it.reps};else delete it.lr;it.ok=1;delete it.pf;qGo(s,it);qSave();qSee();toast(`${it.n} · ${a.lr?`마지막 세트 ${a.lr}회`:`${fmt(a.kg)}kg × ${a.r}회`}로 적었어요`)},
  qLr0(b){const [s,it]=qIt(b);if(!it)return;const dn=qDone(s,it);if(dn)delete it.lr;else{it.lrx=1;delete it.lr}QN.cur=it;qSave()},
  qNext(b){const [s,it]=qIt(b);if(!it)return;if(nE(it.kg)&&nE(it.reps)&&nE(it.set)&&nE(it.memo)){toast('횟수나 무게를 하나라도 적어 주세요.');return}qFill(s,it);qGo(s,it);qSave();qSee()},
  qAll(){const s=curS();if(!s)return;if(!QN||QN.sid!==s.id)qSync(s);let n=0;qUn(s).forEach(i=>{if(qPlan(s,i).x){qFill(s,i);n++}});QN.cur=null;QN.open=0;qSave();toast(n?`${n}개를 지난번과 같게 적었어요. 다른 건 눌러서 고치세요.`:'지난 기록이 있는 운동이 없어요.')},
  qOld(b){D.cfg=D.cfg||{};D.cfg.sessOld=!!b.dataset.v;save();render();scrollTo(0,0);toast(b.dataset.v?'예전 화면이에요. 맨 위 [✨ 짧은 새 화면으로]로 돌아올 수 있어요.':'짧은 새 화면이에요.')}});
{const st=document.createElement('style');st.textContent='.qn{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-top:10px}.qn button{min-height:48px;border:1px solid var(--ln);border-radius:12px;background:#fff;font:inherit;font-size:18px;font-weight:700;color:var(--t,#1f2937);padding:0}.qn button.sub{font-size:13px;font-weight:600;background:#f2f5f6}.qn button.on{background:var(--b);color:#fff;border-color:var(--b)}.qmore{padding:10px 14px}.qmore>summary{cursor:pointer;font-weight:700;font-size:14px;min-height:24px}.qmore>.card{box-shadow:none;padding:10px 0;border:0;border-top:1px solid var(--ln);border-radius:0;margin:8px 0 0}.qcur{box-shadow:0 0 0 2px var(--b),0 2px 8px rgba(0,0,0,.08)!important}.qv{margin-top:8px}.qv b{display:block;font-size:22px;line-height:1.35}.qok{margin-top:10px;min-height:52px;font-size:17px}.qb{display:flex;gap:6px;margin-top:8px}.qb button{flex:1 1 0;min-width:0;min-height:46px;border:1px solid var(--ln);border-radius:12px;background:#f2f5f6;font:inherit;font-size:15px;font-weight:700;color:var(--t,#1f2937);padding:0 2px;white-space:nowrap}.qb button[data-act=qOpen]{flex-grow:1.5}.qr{display:flex;align-items:center;gap:6px;background:#fff;border-radius:14px;margin-bottom:8px;box-shadow:0 1px 2px rgba(0,0,0,.05);padding-right:8px}.qr.qdn{background:#f1f8f6}.qrm{flex:1;min-width:0;display:flex;align-items:center;gap:10px;border:0;background:none;font:inherit;color:inherit;text-align:left;padding:10px 0 10px 14px;min-height:56px}.qrm i{font-style:normal;flex:none;width:20px;text-align:center}.qrm span{min-width:0}.qrm b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:15px}.qrm small{color:var(--m);font-size:13px}.qrk{flex:none;min-height:40px;border:0;border-radius:10px;background:#e6f4f1;color:var(--b);font:inherit;font-size:14px;font-weight:700;padding:0 12px}';document.head.appendChild(st)}

// DP: 🏋 운동 고르기 — 최근 운동 더 많이 · 여러 개 한 번에 · 묶음(세트) 부위 정리
// 묶음 운동은 저장된 운동DB를 바꾸지 않고 화면에서만 더함(기기 연동 충돌 방지). 구성 운동이 모두 운동DB에 있을 때만 나오고, 주의 표시는 구성 운동 것을 합침
const CMLAB={'상체 세트(가슴·등)':'가슴·등·어깨 세트','상체 세트(어깨·팔·코어)':'어깨·팔·코어 세트','하체 세트(하체 2종)':'하체 2종 세트','하체·복부 세트':'하체·복부 세트','상체+하체 세트':'상체+하체 세트','트라이세트(3종 연속)':'트라이(3종)','자이언트세트(4종 연속)':'자이언트(4종)'};
const cmLab=p=>CMLAB[p]||p,CMNEW=['하체·복부 세트','상체+하체 세트'];
const CMB={'상체 세트(가슴·등)':['스미스 벤치프레스+벤트오버 레터럴레이즈','스미스 벤치프레스+사이드 레터럴레이즈','인클라인프레스+사이드 레터럴레이즈','바 푸시업+덤벨 숄더프레스','바 푸시업+사이드 레터럴레이즈','랫풀다운+스미스숄더프레스','랫풀다운+벤트오버 레터럴레이즈','케이블로우+벤트오버 레터럴레이즈','케이블로우+덤벨 숄더프레스','케이블로우+페이스풀','랫풀다운+스미스 벤치프레스','케이블로우+바 푸시업'],
 '하체·복부 세트':['레그프레스+다운레그레이즈','힙쓰러스트+다운레그레이즈','레그컬+다운레그레이즈','힙어덕션+다운레그레이즈','힙어브덕션+데드버그','힙쓰러스트+데드버그','레그컬+짐볼 플랭크','케틀벨 스모 스쿼트+마운틴 클라이머','어시스트 바 스쿼트+어시스트 바 레그레이즈','어시스트 바 런지+마운틴 클라이머','스텝업+마운틴 클라이머','백익스텐션+데드버그'],
 '상체+하체 세트':['레그프레스+랫풀다운','레그프레스+케이블로우','레그컬+스미스 벤치프레스','레그컬+랫풀다운','힙어덕션+케이블로우','힙어브덕션+랫풀다운','힙쓰러스트+바 푸시업','케틀벨 스모 스쿼트+덤벨 숄더프레스','어시스트 바 스쿼트+바 푸시업','어시스트 바 런지+사이드 레터럴레이즈','원레그 스텝업+케이블로우','힙쓰러스트+랫풀다운']};
const cmSplit=n=>String(n||'').split(/\s*[+&]\s*/).filter(x=>x.trim()),cmPG=p=>/^하체/.test(p)?'하':/^(가슴|등)/.test(p)?'밀':/^어깨/.test(p)?'어':/^코어/.test(p)?'코':/^팔/.test(p)?'팔':'';
const cmFind=(ix,n)=>ix[n]||ix['스탠딩/시티드 '+n]||null;
function cmGrp(n){const e=cmFind(EXN,n),g=e&&cmPG(e.p);if(g)return g;if(/크런치|플랭크|레그레이즈|데드버그|클라이머|싯업|복부|코어/.test(n))return '코';if(/레터럴|숄더|페이스풀/.test(n))return '어';if(/레그컬|레그익|런지|스쿼트|데드/.test(n))return '하';return cmPG(exParts(n))}
const CMG=new Map();
function cmIn(e,p){if(e.p===p)return true;if(!/세트/.test(p)||!/세트/.test(e.p)||!e.n.includes('+'))return false;let g=CMG.get(e.n);if(!g)CMG.set(e.n,g=cmSplit(e.n).map(cmGrp));if(g.length!==2)return false;const c=x=>g.includes(x);
  return p==='상체 세트(가슴·등)'?c('밀')&&g.every(x=>x==='밀'||x==='어'):p==='하체·복부 세트'?c('하')&&c('코'):p==='상체+하체 세트'?c('하')&&g.some(x=>'밀어팔'.includes(x)&&x):false}
function cmHide(k){if(!Object.keys(CMB).some(p=>k&&k.startsWith(p+'|')))return;const n=k.slice(k.indexOf('|')+1);if(!CMB[k.slice(0,k.indexOf('|'))].includes(n))return;D.fav.__cbx=[...new Set((D.fav.__cbx||[]).concat(k))]}
{let C=null,S=null,Z='';DBX=d=>{if(!d){C=null;CMG.clear();return}const z=[d.ex.length,(d.lists.parts||[]).length,d.asof,((D.fav||{}).__cbx||[]).length,JSON.stringify((D.fav||{}).__pt||'')].join();if(C&&S===d&&Z===z&&C.routines===d.routines)return C;
  const ix={};d.ex.forEach(e=>{if(!ix[e.n])ix[e.n]=e});const hid=(D.fav||{}).__cbx||[],have=new Set(d.ex.filter(e=>e.n.includes('+')).map(e=>cmSplit(e.n).map(x=>x.replace('스탠딩/시티드 ','')).sort().join('+'))),add=[];
  Object.keys(CMB).forEach(p=>CMB[p].forEach(n=>{const P=n.split('+'),E=P.map(x=>cmFind(ix,x));if(E.some(e=>!e)||have.has(P.slice().sort().join('+'))||hid.includes(p+'|'+n))return;add.push({p,n,c:'',w:'',v:'',t:[],x:[...new Set([].concat(...E.map(e=>e.x||[])))],e:'',a:'',f:false})}));
  const ins=L=>{if(!L)return L;const N=CMNEW.filter(p=>!L.includes(p));let at=L.findIndex(p=>p.startsWith('하체 세트'));if(at<0)at=L.findIndex(p=>p.startsWith('트라이'))-1;if(at<0)return L;const o=L.slice();o.splice(at+1,0,...N);return o};
  S=d;Z=z;return C=Object.assign({},d,{ex:d.ex.concat(add),lists:ptIn(Object.assign({},d.lists,{parts:ins(d.lists.parts),main:ins(d.lists.main)}),d.ex)})}}
reindex();
// 말풍선: 최근 순서는 지키되, 줄에 남는 자리는 뒤에서 들어맞는 운동을 당겨 채움
const cmShort=k=>k.slice(k.indexOf('|')+1).replace(/스탠딩\/시티드 /g,'');
function cmPack(L){const c=cmPack.c=cmPack.c||document.createElement('canvas').getContext('2d');c.font='600 14px '+getComputedStyle(document.body).fontFamily;const W=Math.min(innerWidth,($('#mb')||{}).clientWidth||innerWidth)-24,q=L.map(k=>[k,c.measureText(cmShort(k)).width+36]),o=[];while(q.length){let left=W;for(let i=0;i<q.length;)if(q[i][1]<=left||left===W){left-=q[i][1]+8;o.push(q.splice(i,1)[0][0])}else i++}return o}
// ☑ 여러 개 고르기
const pkSes=()=>PK&&PK.many&&!(D.cfg&&D.cfg.pkOne);
function pkBar(){const n=(PK.sel||[]).length;return n?`<button class="btn w" data-act="pkPut">✔ ${n===1?h(cmShort(PK.sel[0]))+' 넣기':`고른 운동 ${n}개 넣기`}</button>`:''}
{const _pk=pkHtml;pkHtml=function(){const r=_pk.apply(this,arguments);if(!PK||!PK.many)return r;const on=pkSes();return `<div class="row" style="align-items:center;margin-bottom:8px"><span class="sub grow">${on?'한 개든 여러 개든 누르고, 맨 아래 [넣기]':'누르면 바로 들어가요'}</span><button class="mini" data-act="pkMany">${on?'한 개씩 바로 넣기':'여러 개 고르기'}</button></div>`+r+`<div id="pkb">${pkBar()}</div>`}}
const pkMark=(act,rev)=>function(b){const s=curS();act.call(this,b);if(PK){PK.many=1;PK.rev=rev;PK.sel=[];$('#mb').innerHTML=pkHtml()}};
PRO_ACT.addAt=pkMark(PRO_ACT.addAt,1);
Object.assign(PRO_ACT,{
  add(b){const sec=b.dataset.sec;pkMark(()=>picker(sec,(p,n)=>{const s=curS();if(sec==='홈과제')(s.hw=s.hw||[]).push(hwItem(p,n));else{let at=s.items.length;for(let i=s.items.length-1;i>=0;i--)if(SECS.indexOf(s.items[i].sec)<=SECS.indexOf(sec)){at=i+1;break}else at=i;s.items.splice(at,0,newItem(sec,p,n))}}),0)(b)},
  pkMany(){D.cfg=D.cfg||{};D.cfg.pkOne=!D.cfg.pkOne;PK.sel=[];save();$('#mb').innerHTML=pkHtml()},
  pkAll(){PK.all=1;$('#mb').innerHTML=pkHtml()},
  pkP(b){PK.p=PK.p===b.dataset.v?'':b.dataset.v;$('#mb').innerHTML=pkHtml();$('#mb').scrollTop=0},
  pk(b){const k=b.dataset.k,c=k.indexOf('|');if(pkSes()){const L=PK.sel=PK.sel||[],i=L.indexOf(k);i<0?L.push(k):L.splice(i,1);document.querySelectorAll('#mb [data-act=pk]').forEach(x=>{if(x.dataset.k===k)x.classList.toggle('on',i<0)});$('#pkb').innerHTML=pkBar();return}
    const cb=PK.cb;closeM();cb(k.slice(0,c),k.slice(c+1));render()},
  pkPut(){const L=(PK.sel||[]).slice(),cb=PK.cb;if(!L.length)return;if(PK.rev)L.reverse();closeM();L.forEach(k=>{const c=k.indexOf('|');cb(k.slice(0,c),k.slice(c+1))});try{dirty()}catch(e){}save();render();toast(`운동 ${L.length}개를 넣었어요.`)}});
{const st=document.createElement('style');st.textContent='.pkc>.chip{flex:1 1 auto;text-align:center;min-height:40px}#mb .li.on{background:#e6f4f1;box-shadow:inset 4px 0 0 var(--b)}#mb .li.on .nm::before{content:"✔ ";color:var(--b)}#pkb{position:sticky;bottom:0;padding:8px 0;z-index:3}#pkb:empty{display:none}';document.head.appendChild(st)}

// DQ: ⚖ 세트 운동·2인 수업 무게를 하나씩 — 저장은 지금처럼 "57/50"(또는 "4+12") 그대로, 화면에서만 나눔
function qPt(s,m,it){const P=String(it.n||'').split('+').map(x=>x.trim()).filter(Boolean),dn=duoNames(m);if(dn&&P.length>1)return duoQ(s,it,P,dn);const L=dn||(P.length>1?P:null);if(!L)return null;const k=String(qPlan(s,it).kg||'').trim();if(!k)return dn?{L:dn,v:['',''],sep:'/',em:1}:null;
  for(const sep of ['/','+']){const v=k.split(sep).map(x=>x.trim());if(v.length===L.length&&v.every(x=>x&&!(dn&&sep==='/'?/[\/,]/:/[\/+,]/).test(x)))return {L,v:v.map(x=>x==='-'?'':x),sep}}return dn&&QN1.test(k)?{L:dn,v:['',''],sep:'/',n1:kgC(k)}:null}
const QN1=/^\d+(\.\d+)?\s*(kg|칸)?\s*[+\/]?$/;
const qPu=v=>/^\d+(\.\d+)?$/.test(v)?(+v<10?1:2.5):/^\d+(\.\d+)?\D+$/.test(v)?1:0;
function qPtRows(s,m,it,ix,open){const q=qPt(s,m,it);if(!q||q.em&&!open)return '';return `<div class="qps">${q.v.map((v,j)=>{const u=qPu(v),b=(d,t)=>u?`<button data-act="qPs" data-i="${ix}" data-j="${j}" data-d="${d}" aria-label="${h(q.L[j])} ${t}${u}">${t}${u}${isBar(q.N?q.N[j]:duoNames(m)?it.n:q.L[j])?'칸':''}</button>`:'<i></i>';return `${q.mx&&j%2===0?`<div class="qph">${h(q.N[j])}</div>`:''}<div class="qp"><span>${h(q.L[j].replace('스탠딩/시티드 ',''))}</span>${b(-1,'−')}<input class="qpi" data-i="${ix}" data-j="${j}" inputmode="${u||!v?'decimal':'text'}" value="${h(v)}" aria-label="${h(q.L[j])} 무게">${b(1,'＋')}</div>`}).join('')}${duoNames(m)&&!q.mx&&q.v.every(Boolean)&&q.v[0]!==q.v[1]?`<button class="mini" style="margin-top:6px${duoFlip(s,it)?';background:#fff3cd':''}" data-act="qSw" data-i="${ix}">⇄ ${duoFlip(s,it)?'지난 두 번이 서로 반대예요 · 바꾸기':`두 분 ${isBar(it.n)?'높이':'무게'} 서로 바꾸기`}</button>`:''}${q.sh||q.mx&&q.eq?`<button class="mini" style="margin-top:6px" data-act="qMx" data-i="${ix}">${q.sh?'운동마다 다르게 적기':'두 운동 같은 무게로'}</button>`:''}${q.me?'<div class="sub" style="margin-top:6px">📝 지난 메모에 적어 두신 숫자예요</div>':''}${q.n1?`<div class="sub" style="margin-top:6px">지금은 ${h(q.n1)} 하나만 적혀 있어요. 위 칸에 나눠 적어 주세요.</div>${q.mx?'':`<button class="mini" style="margin-top:6px" data-act="qEv" data-i="${ix}">두 분 모두 ${h(q.n1)}</button>`}`:''}</div>`}
PRO_ACT.qEv=function(b){const [s,it]=qIt(b),q=it&&qPt(s,mem(s.mid),it);if(!q||!q.n1)return;qFill(s,it);it.kg=q.n1+'/'+q.n1;QN.cur=it;qSave()};
function qPut(s,it,j,val){const q=qPt(s,mem(s.mid),it);if(!q)return false;val=String(val).replace(duoNames(mem(s.mid))&&!q.mx&&q.sep==='/'?/[\/,]/g:/[\/+,]/g,'').trim();if(!val)return false;q.v[j]=val;qFill(s,it);it.kg=q.mx?duoJ(q.v):q.v.map(x=>x||'-').join(q.sep);QN.cur=it;return true}
PRO_ACT.qPs=function(b){const [s,it]=qIt(b),j=+b.dataset.j,q=it&&qPt(s,mem(s.mid),it);if(!q)return;const x=/^(\d+(?:\.\d+)?)(.*)$/.exec(q.v[j]),u=qPu(q.v[j]);if(!x||!u)return;qPut(s,it,j,Math.max(0,Math.round((+x[1]+u*b.dataset.d)*4)/4)+x[2]);qSave()};
document.addEventListener('input',e=>{const t=e.target;if(!t.classList||!t.classList.contains('qpi'))return;const [s,it]=qIt(t);if(!it||!qPut(s,it,+t.dataset.j,t.value))return;const c=t.closest('.qcur');if(c){const v=c.querySelector('.qv b'),o=c.querySelector('.qok');if(v)v.innerHTML=qTxC(qPlan(s,it));if(o)o.textContent='✔ 저장됨 · 다음 운동'}});
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('qpi')){try{dirty()}catch(x){}save()}});
document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('qpi'))e.target.select()});
{const st=document.createElement('style');st.textContent='.qps{margin-top:8px}.qp{display:grid;grid-template-columns:minmax(0,1fr) 56px 74px 56px;gap:6px;align-items:center;margin-top:6px}.qp span{font-size:14px;font-weight:700;line-height:1.25;word-break:keep-all}.qp button{height:46px;border:1px solid var(--ln);border-radius:12px;background:#f2f5f6;font:inherit;font-size:15px;font-weight:700;color:var(--t,#1f2937);padding:0}.qp input{height:46px;width:100%;margin:0;text-align:center;font-size:17px;font-weight:800;padding:0 4px;box-sizing:border-box}';document.head.appendChild(st)}

// DR: 고른 운동을 말없이 버리지 않기 — [닫기]·뒤로 가기는 한 번 묻고, [새 운동 넣기]는 고른 것과 같이 넣음
const pkLeft=()=>PK&&MODAL&&$('#pkb')&&pkSes()?(PK.sel||[]).length:0;
function pkAsk(){const n=pkLeft();if(!n)return false;if(confirm(`고른 운동 ${n}개를 넣을까요?\n[확인] 넣기 · [취소] 넣지 않고 닫기`)){PRO_ACT.pkPut();return true}PK.sel=[];return false}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#modal .mh [data-act=mclose]');if(b&&pkLeft()&&pkAsk()){e.stopPropagation();e.preventDefault()}},true);
{const _ab=appBack;appBack=function(){if(pkLeft()&&pkAsk())return true;return _ab.apply(this,arguments)}}
{const _g=PRO_ACT.pknGo;PRO_ACT.pknGo=function(){const L=pkLeft()?PK.sel.slice():[],n=(($('#pknN')||{}).value||'').trim();if(L.length&&n&&PK.cb){const cb=PK.cb,rev=PK.rev,put=k=>{const c=k.indexOf('|');cb(k.slice(0,c),k.slice(c+1))};PK.sel=[];
  if(!rev)L.forEach(put);const r=_g.apply(this,arguments);if(rev)L.reverse().forEach(put);try{dirty()}catch(e){}save();render();return r}return _g.apply(this,arguments)}}

// DS: 수업을 닫을 때 미리 채운 숫자 정리
{const _bk=PRO_ACT.back;PRO_ACT.back=function(){const s=curS();if(s)qSettle(s,1);return _bk.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.qfd{border:0;background:none;font:inherit;color:inherit;text-align:left;padding:8px 0;min-width:0;min-height:44px}';document.head.appendChild(st)}

// DT: 📟 태블릿 가로 — 수업 기록을 두 칸으로 (왼쪽 점수·웜업·쿨다운·지난 수업 / 오른쪽 본운동·메모·저장)
function q2Fit(){const M=$('#main'),B=document.body,on=isWide()&&D.ui.tab==='cls'&&D.ui.sid&&$('#qmore')&&$('#es_pain')&&$('#es_1');let l=$('#ql');
  if(!on){B.classList.remove('q2');if(l)render();return}B.classList.add('q2');const sd=$('#side');if(l){if(sd&&sd.parentElement!==l)l.appendChild(sd);return}
  l=document.createElement('div');l.id='ql';const r=document.createElement('div');r.id='qr2';let to=null;[...M.children].forEach(e=>{if(e===sd)return;const k=e.id;if(k==='es_pain'||k==='es_0'||k==='es_2')to=l;else if(k==='es_1'||k==='qend')to=r;else if(k==='qmore')to=l;if(to)to.appendChild(e)});M.append(l,r);if(sd)l.appendChild(sd)}
{const _sa=sideApply;sideApply=function(){const r=_sa.apply(this,arguments);try{q2Fit()}catch(e){errLog&&errLog(e,'q2')}return r}}
// ⏱ 휴식 타이머: 맨 위 ☁ 옆으로 (아래에서 [삭제]·[＋]를 가리던 것)
function restPos(){const e=$('#rest'),c=$('#syn');if(!e)return;const b=c&&c.getBoundingClientRect(),ok=b&&b.width>0;e.style.bottom='auto';e.style.top=(ok?Math.max(6,b.top+b.height/2-21):10)+'px';e.style.right=(ok?innerWidth-b.left+8:12)+'px'}
{const _rs=restShow;restShow=function(){const r=_rs.apply(this,arguments);try{restPos();requestAnimationFrame(restPos)}catch(e){}return r}}
addEventListener('resize',()=>{try{restPos()}catch(e){}});
{const st=document.createElement('style');st.textContent='#rest{flex-direction:column-reverse!important}@media(min-width:900px){body.two.q2 main{grid-template-columns:minmax(300px,400px) minmax(0,1fr)}body.two.q2 main>*{grid-column:1/-1}body.two.q2 main>#ql{grid-column:1;min-width:0}body.two.q2 main>#qr2{grid-column:2;min-width:0}body.q2 #ql>#side{position:static;max-height:none;margin-top:12px}}';document.head.appendChild(st)}

// DU: 웜업·쿨다운이 많으면 3개만 (나머지는 더 보기) — 본운동이 바로 보이게. 화면만 줄이고 기록은 그대로
const WUN=3;
function wuCut(s){hdCut(s);['es_0','es_2'].forEach(k=>{const e=$('#'+k),sec=SECS[k.slice(3)];if(!e)return;const I=s.items.filter(i=>i.sec===sec&&i.n&&(QN.hd||!hdIs(i)));QN.wn=QN.wn||{};if(QN.wn[k]!=null&&I.length>QN.wn[k])QN.wu[k]=true;QN.wn[k]=I.length;if(I.length<=WUN+1||I.every(i=>i.done))return;const C=[];let el=e.nextElementSibling;while(el&&!/^es_/.test(el.id)&&el.id!=='qend'){if(el.classList.contains('it'))C.push(el);el=el.nextElementSibling}if(C.length<=WUN+1)return;
  const op=!!QN.wu[k],H=C.slice(WUN),left=H.length,dn=s.items.filter(i=>i.sec===sec&&(QN.hd||!hdIs(i))).slice(WUN).filter(i=>i.done).length;if(!op)H.forEach(c=>c.style.display='none');
  C[op?C.length-1:WUN-1].insertAdjacentHTML('afterend',`<button class="btn s o w wum" data-act="qWu" data-k="${k}">${op?'▴ 접기':`▾ ${h(sec)} ${left}개 더 보기${dn?` · ✅ ${dn}`:''}`}</button>`)})}
{const _qv=qView;qView=function(s){const r=_qv.apply(this,arguments);try{if(QN&&$('#qmore'))wuCut(s)}catch(e){errLog&&errLog(e,'wuCut')}return r}}
{const _cg=PRO_ACT.ckGo;PRO_ACT.ckGo=function(){if(QN&&qFast()){QN.wu.es_0=QN.wu.es_2=true;const s=curS();['es_0','es_2'].forEach(k=>{const I=s?s.items.filter(i=>i.sec===SECS[k.slice(3)]&&i.n):[];if(I.length&&I.every(i=>i.done))QN.wu[k]=false})}render();return _cg.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.wum{margin:0 0 10px}.finb{position:sticky;bottom:0;display:flex;gap:8px;padding:10px 0 calc(10px + env(safe-area-inset-bottom));background:linear-gradient(transparent,var(--bg,#eceff1) 22%);z-index:3}.finb .btn{margin:0}';document.head.appendChild(st)}

// DV: 🎯 추천을 한 번 눌러 기록
{const st=document.createElement('style');st.textContent='.qst{margin-top:8px;padding:8px 10px;border-radius:12px;background:#e6f4f1}.qst button{width:100%;margin-top:6px;padding:11px;border:1px solid var(--b);border-radius:10px;background:#fff;color:var(--b);font:inherit;font-weight:700;font-size:15px;cursor:pointer}';document.head.appendChild(st)}

// DW: 🔎 이상한 숫자 확인 (홈 먼저 할 일 · 운영 도구) — 누를 때만 고침
const oddL=()=>[...oddMap().values()].sort((a,b)=>a.s.date<b.s.date?1:-1);
function oddHtml(){const A=oddL(),U={kg:'kg',set:'세트',reps:'회'};return `<div class="sub" style="margin-bottom:8px">잘못 적힌 것 같은 숫자예요. 고치거나 [맞아요]를 누르기 전까지는 「오늘 해 줄 말」과 추천, 리포트의 무게 변화에서 빼 둘게요.</div>${A.length?A.map((x,q)=>`<div class="card odd"><div class="nm">${h(x.mb.name)} <span class="sub">${x.s.date.slice(0,4)===today().slice(0,4)?'':x.s.date.slice(0,4)+'년 '}${md(x.s.date)} 수업</span></div><div style="margin-top:6px"><b>${h(x.i.n)}</b> <span style="color:var(--r);font-weight:700">${h(x.i[x.f])}${U[x.f]}</span></div><div class="sub">${h(x.why)}</div>${x.sug?`<button class="btn s w" style="margin-top:8px" data-act="oddSug" data-q="${q}">${h(x.sug.t)}</button>`:''}<div class="row" style="gap:6px;margin-top:8px;flex-wrap:nowrap"><input id="odd${q}" value="${h(x.i[x.f])}" inputmode="${x.f==='kg'?'text':'numeric'}" aria-label="바른 숫자" style="flex:1;min-width:0"><button class="btn s o" style="flex:none" data-act="oddFix" data-q="${q}">고치기</button><button class="btn s o" style="flex:none" data-act="oddOk" data-q="${q}">맞아요</button></div></div>`).join(''):'<div class="bx g">이상한 숫자가 없어요 👍</div>'}`}
let ODL=[];
function oddDone(t){ODC=null;KGL=null;try{for(const k in LC)delete LC[k];dirty()}catch(e){}save();render();PRO_ACT.oddO();toast(t)}
Object.assign(PRO_ACT,{oddO(){ODL=oddL();openM('🔎 숫자 확인',()=>{ODL=oddL();return oddHtml()})},
  oddSug(b){const x=ODL[+b.dataset.q];if(!x||!x.sug)return;Object.assign(x.i,x.sug.p);oddDone('고쳤어요')},
  oddFix(b){const x=ODL[+b.dataset.q],e=$('#odd'+b.dataset.q);if(!x||!e)return;const v=e.value.trim();if(v===String(x.i[x.f])){toast('숫자를 바꾼 뒤 눌러 주세요. 맞는 숫자면 [맞아요]를 누르세요.');return}x.i[x.f]=v;oddDone('고쳤어요')},
  oddOk(b){const x=ODL[+b.dataset.q];if(!x)return;x.i.okn=1;oddDone('맞는 숫자로 둘게요')}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const n=oddMap().size;if(n)r=hmAdd(r,`<div class="hmt" data-act="oddO">🔎 숫자 확인할 기록 ${n}개 <span class="sub">›</span></div>`)}catch(e){errLog&&errLog(e,'odd')}return r}}
{const _dc=dataCheck;dataCheck=function(){const o=_dc.apply(this,arguments);try{oddL().forEach(x=>o.unshift(['🔎 이상한 숫자',`${x.mb.name} ${md(x.s.date)} ${x.i.n} ${x.i[x.f]} · ${x.why}`,x.mb.id]))}catch(e){}return o}}

// DX: 빈 수업 막기 (잘못 열고 나간 수업이 1회로 세지 않게) + 오늘 기록에서 좋았던 점 뽑기
const BLK0=Date.parse('2026-12-26T00:00:00+09:00');
function blankS(s){if(!s||s.src||s.trial)return false;if(['note','good','tnx','say','cond','rpe','pre','post','pa','hwd','vid','bpo','bp','sent'].some(k=>Array.isArray(s[k])?s[k].length:!nE(s[k]))||(s.ph||[]).length)return false;
  const I=(s.items||[]).filter(i=>i.n);if(!I.length)return !(s.hw||[]).some(x=>x.n);return (s.ct||0)>=BLK0&&!I.some(i=>i.ok||!nE(i.kg)||+i.sd>0||(i.sd&&i.sd.some&&i.sd.some(Boolean))||!nE(i.done)||!nE(i.memo)||!nE(i.rir)||!nE(i.L)||!nE(i.R)||(i.ph||[]).length)}
const blankL=()=>D.sessions.filter(s=>s.date<today()&&mem(s.mid)&&blankS(s)).sort((a,b)=>a.date<b.date?1:-1);
function blkDel(s){const a=TRASH();a.push({at:Date.now(),k:'s',s:JSON.parse(JSON.stringify(s)),nm:(mem(s.mid)||{}).name||''});trashSave(a);D.sessions=D.sessions.filter(x=>x!==s);for(const k in LC)delete LC[k];try{dirty()}catch(e){}save()}
{const _bk=PRO_ACT.back;PRO_ACT.back=function(){const s=curS();if(!s||CKD===s.id)return _bk.apply(this,arguments);qSettle(s,1);if(!blankS(s))return _bk.apply(this,arguments);CKD=s.id;const nm=(mem(s.mid)||{}).name||'';
  openM('아직 적은 게 없어요',()=>`<div class="bx y"><b>${h(nm)}</b> · ${md(s.date)} 수업에 적은 내용이 없어요.<div class="sub" style="margin-top:4px">수업을 안 했는데 남겨 두면 회차가 하나 밀려요.</div></div><button class="btn w" style="margin-top:10px" data-act="blkRm">잘못 열었어요 · 빈 수업 지우기</button><button class="btn o w" style="margin-top:8px" data-act="ckKeep">이어서 적기</button><button class="btn o w" style="margin-top:8px" data-act="backForce">수업은 했어요 · 나중에 적기</button>`)}}
function blkHtml(){const L=blankL();return L.length?`<div class="sub" style="margin-bottom:8px">열기만 하고 적은 내용이 없는 수업이에요. 실제로 한 수업이면 [열어서 적기], 아니면 [지우기]를 누르세요. 지운 것은 이 기기의 「최근 삭제한 기록」에 30일 있어요.</div>${L.map(s=>`<div class="card"><div class="nm">${h(mem(s.mid).name)} <span class="sub">${md(s.date)} 수업 · ${noOf(s)}회차로 세는 중</span></div>${sameDay(s.mid,s.date).length>1?'<div class="sub" style="margin-top:4px">같은 날 다른 기록이 또 있어요</div>':''}<div class="row" style="gap:6px;margin-top:8px"><button class="btn s o grow" data-act="blkGo" data-id="${s.id}">열어서 적기</button><button class="btn s d grow" data-act="blkRm1" data-id="${s.id}">지우기</button></div></div>`).join('')}`:'<div class="bx g">빈 수업이 없어요 👍</div>'}
Object.assign(PRO_ACT,{blkRm(){const s=curS();closeM();CKD='';if(!s||!blankS(s))return;const f=D.ui.from||'';blkDel(s);D.ui.sid='';D.ui.from='';if(f==='mem:'+s.mid){D.ui.tab='mem';D.ui.mview=s.mid}render();scrollTo(0,0);toast('빈 수업을 지웠어요')},
  blkO(){openM('🗑 빈 수업',blkHtml)},blkGo(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;closeM();D.ui.mid=s.mid;D.ui.sid=s.id;D.ui.tab='cls';render();scrollTo(0,0)},
  blkRm1(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s||!blankS(s))return;blkDel(s);render();toast('빈 수업을 지웠어요')}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const n=blankL().length;if(n)r=hmAdd(r,`<div class="hmt" data-act="blkO">🗑 빈 수업 ${n}개 <span class="sub">›</span></div>`)}catch(e){errLog&&errLog(e,'blk')}return r}}
/* 좋아진 것만 (떨어진 숫자는 회원용 문구에 넣지 않음) */
function goodAuto(s){const o=[],a=sessAsc(s.mid),si=a.findIndex(x=>x.id===s.id),L=logOf(s.mid),sn=new Set();
  const dn=duoNames(mem(s.mid));qMain(s).forEach(i=>{if(sn.has(i.n)||!qDone(s,i)||isOdd(i))return;sn.add(i.n);if(isBar(i.n)&&barV(i)){const t=barGood(i,L,si,dn);if(t)o.push({n:i.n,w:3,t});return}if(dn){const t=/\+/.test(i.n)?duoCG(i,L,si,dn):duoGood(i,L,si,dn);if(t)o.push({n:i.n,w:3,t});return}if(cmbP(i)){const t=cmbGood(i,L,si);if(t)o.push({n:i.n,w:3,t});return}const k=kgNum(i),r=lrOf(i)||num(i.reps)||0,P=L.filter(x=>x.si<si&&x.i.n===i.n&&!isOdd(x.i)&&kgNum(x.i)!=null);if(!P.length||k==null)return;const p=P[P.length-1].i,pk=kgNum(p),up=isAst(i.n)?k<pk:k>pk;
    if(up)o.push({n:i.n,w:3,t:isAst(i.n)?`${i.n} 도움 무게 ${fmt(pk)} → ${fmt(k)}kg`:`${i.n} ${fmt(pk)} → ${fmt(k)}kg`});
    else if(k===pk&&r>0){const b=Math.max(...P.filter(x=>kgNum(x.i)===k).map(x=>lrOf(x.i)||num(x.i.reps)||0));if(b>0&&r>b)o.push({n:i.n,w:2,t:`${i.n} ${k>0?fmt(k)+'kg ':''}${fmt(b)} → ${fmt(r)}회`})}});
  o.sort((x,y)=>y.w-x.w).splice(3);dpGain(mem(s.mid),s).forEach(x=>o.push({t:`${x.w}님 불편감 ${fmt(x.a)} → ${fmt(x.b)}점`}));const c=dpSplit(mem(s.mid))?null:num(s.pre),f=painSt(s.mid),l=painPv(s);if(c!=null&&f&&f.id!==s.id&&num(f.pre)>c&&(!l||num(l.pre)>=c))o.push({t:`불편감 ${fmt(num(f.pre))} → ${fmt(c)}점`});
  if(si>=0&&(si+1)%10===0)o.push({t:`${si+1}번째 수업까지 꾸준히 오셨어요`});return o}
function goodChips(s,pr){let A=[];try{A=goodAuto(s)}catch(e){errLog&&errLog(e,'good')}const N=new Set(A.map(x=>x.n)),B=pr?prOf(s).filter(p=>![...N].some(n=>n&&p.startsWith(n+' '))).map(p=>p+' 최고 기록!'):[],T=A.map(x=>x.t);
  return (T.length?`<div class="sub" style="margin-top:6px">📈 오늘 기록에서 찾았어요</div>${txChips(s,'good',T)}`:'')+txChips(s,'good',B.concat(GOODQ))}

// DY: 🏠 마무리 창에서 이번 홈 과제를 바로 고르기 (지난 과제 그대로 · 오늘 한 동작 · 자주 주는 과제)
const HWP=/릴리즈|스트레칭|기능|호흡|코어/,HWX=/케이블|머신|바벨|덤벨|케틀벨|스미스|랫풀|바 백|밴디드|짐볼|보수|박스/;
const hwAmt=x=>[nE(x.set)?'':x.set+'세트',nE(x.reps)?'':x.reps+'회',nE(x.t)?'':String(x.t).replace(/^(\d+)s$/,'$1초')].filter(Boolean).join('·');
function hwPrev(s){const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id);for(let j=i-1;j>=0;j--){const L=(a[j].hw||[]).filter(x=>x.n);if(L.length)return {s:a[j],L}}return null}
function hwCand(s){const m=mem(s.mid),o=[],sn=new Set(),bad=(p,n)=>{try{return hits(exOf(p,n),m).length>0}catch(e){return false}},put=(x,g)=>{if(!x||!x.n||sn.has(x.n)||bad(x.p,x.n))return;sn.add(x.n);o.push({p:x.p||'',n:x.n,set:x.set||'',reps:x.reps||'',t:x.t||'',g})};
  s.items.forEach(i=>{if(i.sec!=='본운동'&&i.p&&!/수기/.test(i.p+i.n)&&HWP.test(i.p)&&!HWX.test(i.n))put(i,'오늘 한 동작')});const t=o.length;if(t>6)o.length=6;o.forEach(x=>sn.add(x.n));
  const c={};D.sessions.forEach(z=>{const d=daysSince(z.date);if(d<0||d>90||z.id===s.id)return;(z.hw||[]).forEach(x=>{if(!x.n||/직접입력/.test(x.p||''))return;const k=c[x.n]=c[x.n]||{x,k:0,d};k.k+=z.mid===s.mid?5:1;if(d<k.d){k.x=x;k.d=d}})});
  Object.values(c).sort((a,b)=>b.k-a.k).filter(q=>!sn.has(q.x.n)).slice(0,4).forEach(q=>put(q.x,'자주 주는 과제'));return o}
let HWK=null;
function finHw(s){if(!HWK||HWK.id!==s.id)HWK={id:s.id,L:hwCand(s),pv:hwPrev(s)};const on=new Set((s.hw||[]).map(x=>x.n)),G={};HWK.L.forEach((x,i)=>(G[x.g]=G[x.g]||[]).push([x,i]));const pv=HWK.pv,ex=(s.hw||[]).filter(x=>x.n&&!HWK.L.some(y=>y.n===x.n)),same=pv&&pv.L.every(x=>on.has(x.n)),n=(s.hw||[]).filter(x=>x.n).length;
  return `<div class="card finh"><div class="nm">🏠 이번 홈 과제 <span class="sub">${n?n+'개 골랐어요':'(선택)'}</span></div>${pv?`<button class="chip ${same?'on':''}" style="margin-top:8px;text-align:left;white-space:normal" data-act="finHwP">↩ 지난 과제 그대로 · ${h(pv.L[0].n)}${pv.L.length>1?` 외 ${pv.L.length-1}개`:''}</button>`:''}${Object.keys(G).map(g=>`<div class="sub" style="margin-top:8px">${g}</div><div class="chips" style="margin-top:4px">${G[g].map(([x,i])=>`<button class="chip ${on.has(x.n)?'on':''}" data-act="finHwT" data-q="${i}">${h(x.n)}</button>`).join('')}</div>`).join('')}${ex.length&&!same?`<div class="sub" style="margin-top:8px">그 밖에: ${ex.map(x=>h(x.n)).join(' · ')}</div>`:''}${n?`<div class="sub" style="margin-top:10px">얼마나 자주 할까요?</div>${pick(s,'hwf',HWF)}`:''}<button class="mini" style="margin-top:8px" data-act="finHwG">✏ 직접 고르기 · 세트 바꾸기</button></div>`}
Object.assign(PRO_ACT,{finHwT(b){const s=curS(),x=HWK&&HWK.L[+b.dataset.q];if(!s||!x)return;s.hw=s.hw||[];const i=s.hw.findIndex(y=>y.n===x.n);if(i>=0)s.hw.splice(i,1);else{const o=hwItem(x.p,x.n);['set','reps','t'].forEach(f=>{if(!nE(x[f]))o[f]=String(x[f])});if(!nE(x.t)&&nE(x.reps))o.reps='';if(!nE(x.reps)&&nE(x.t))o.t='';s.hw.push(o)}if(!s.hw.length)s.hwf='';try{dirty()}catch(e){}save();render()},
  finHwP(){const s=curS(),pv=HWK&&HWK.pv;if(!s||!pv)return;s.hw=s.hw||[];const has=new Set(s.hw.map(x=>x.n));if(pv.L.every(x=>has.has(x.n))){const N=new Set(pv.L.map(x=>x.n));s.hw=s.hw.filter(x=>!N.has(x.n));if(!s.hw.length)s.hwf=''}else{pv.L.forEach(x=>{if(!has.has(x.n))s.hw.push(JSON.parse(JSON.stringify(x)))});if(nE(s.hwf))s.hwf=pv.s.hwf||''}try{dirty()}catch(e){}save();render()},
  finHwG(){const s=curS();closeM();CKD='';if(s)ckJump(s,'이번 홈 과제')}});
{const _bk=PRO_ACT.back;PRO_ACT.back=function(){HWK=null;return _bk.apply(this,arguments)}}

// DZ: 📤 마무리 창에서 바로 보내기 · 글로 복사해 보낸 것도 「보냄」으로 남김
let FSD='';
const canSd=s=>!s.trial&&s.items.some(i=>i.sec==='본운동'&&i.n);
const finSend=s=>canSd(s)?`<div class="card"><div class="nm">📤 회원님께 보내기 <span class="sub">${s.sent?`✔ ${md(s.sent)}에 보냈어요`:'(선택)'}</span></div>${sdSwH(s)}<div class="row" style="gap:8px;margin-top:8px"><button class="btn o grow" data-act="finSd" data-k="img">📷 이미지로</button><button class="btn o grow" data-act="finSd" data-k="txt">💬 글로</button></div></div>`:'';
function sentOk(id){const s=D.sessions.find(x=>x.id===id);if(!s)return;s.sent=today();try{dirty()}catch(e){}save()}
{const _cm=closeM;closeM=function(){FSD='';return _cm.apply(this,arguments)}}
{const _ab=appBack;appBack=function(){if(FSD&&MODAL){PRO_ACT.mclose();return true}return _ab.apply(this,arguments)}}
Object.assign(PRO_ACT,{mclose(){const s=curS(),f=FSD&&s&&s.id===FSD;closeM();if(f){CKD='';leaveSess()}else render()},
  finSd(b){const s=curS(),m=s&&mem(s.mid);if(!m)return;D.ui.sdk=b.dataset.k;closeM();CKD='';if(b.dataset.k==='img')A.lessImg({dataset:{id:m.id,sid:s.id}});else txtOpen(m,s);FSD=s.id},
  async txSh(){const x=MSG&&MSG[0];if(!x)return;if(navigator.share){try{await navigator.share({text:x[1]});if(x[2])sentOk(x[2]);toast('보낸 것으로 적어 뒀어요');return}catch(e){if(e&&e.name==='AbortError')return}}PRO_ACT.copyM({dataset:{i:'0'}})},
  copyM(b){const x=MSG[+b.dataset.i];if(!x)return;if(x[2]){sentOk(x[2]);copy(x[1],'복사했어요. 카톡에 붙여 넣으세요 · 보낸 것으로 적어 뒀어요')}else copy(x[1],'메시지를 복사했어요.')}});

// EA: 마무리 창 — 다 적고 다음 칸으로 가면 앞 칸은 한 줄로 접힘 (누르면 다시 펴짐)
let FT='',FTT=-1e9,FTB=-1e9;const finbY=()=>{const e=document.querySelector('#mb .finb');return e?e.getBoundingClientRect().top:0};
function fwSum(s,k){if(k==='tn')return nE(s.tnx)?'':'📌 다음에 '+s.tnx.replace(/ \/ /g,' · ');if(k==='pn')return nE(s.pre)?'':dpOf(s)&&!painNone(s)?dpTx(s):painNone(s)?'😊 불편한 곳 없음':`불편감 ${s.pre}점${s.pa?' · '+s.pa.replace(/ \/ /g,'·'):''}`;if(k==='ph')return s.hwd?'🏠 지난 과제 '+s.hwd.replace(/^[✔△✕]\s*/,''):'';
  if(k==='pg'){const L=txParts(s.good);return L.length?'😊 '+L[0]+(L.length>1?` 외 ${L.length-1}개`:''):''}const H=(s.hw||[]).filter(x=>x.n);return H.length?`🏠 이번 과제 ${H[0].n}${H.length>1?` 외 ${H.length-1}개`:''}${s.hwf?' · '+s.hwf:''}`:''}
function fw(s,k,html){const t=FT&&FT!==k?fwSum(s,k):'';return t?`<button class="finf" data-fk="${k}" data-act="finOp" data-k="${k}" aria-expanded="false"><b>✔</b><span>${h(t)}</span><i>고치기</i></button>`:`<div data-fk="${k}">${html}</div>`}
PRO_ACT.finOp=function(b){FT=b.dataset.k;render()};
{const _bk=PRO_ACT.back;PRO_ACT.back=function(){FT='';return _bk.apply(this,arguments)}}
// 누른 칸이 손가락 아래에서 움직이지 않게 자리를 맞춤
document.addEventListener('click',e=>{if(e.isTrusted&&e.target.closest&&e.target.closest('#mb')&&e.timeStamp-(e.target.closest('.finb')?FTB:FTT)<350){e.stopPropagation();e.preventDefault();return}const c=e.target.closest&&e.target.closest('#mb [data-fk]');if(!c||!e.target.closest('[data-act]'))return;const ts=e.timeStamp,by=finbY();if(e.isTrusted&&c.classList.contains('fcr')){FTT=ts;FTB=ts}const k=c.dataset.fk,y=c.getBoundingClientRect().top;FT=k;setTimeout(()=>{const n=document.querySelector(`#mb [data-fk="${k}"]`),m=$('#mb');if(n&&m){m.scrollTop+=n.getBoundingClientRect().top-y;if(Math.abs(n.getBoundingClientRect().top-y)>12)FTT=ts;if(Math.abs(finbY()-by)>12)FTB=ts}},0)},true);
{const st=document.createElement('style');st.textContent='.finf{display:flex;align-items:center;gap:8px;width:100%;min-height:46px;margin:0 0 10px;padding:8px 14px;border:0;border-radius:14px;background:#e6f4f1;color:var(--t,#1f2937);font:inherit;text-align:left;cursor:pointer}.finf b{flex:none;color:var(--b)}.finf span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:700;font-size:14px}.finf i{flex:none;font-style:normal;font-size:12px;color:#5b6b76}';document.head.appendChild(st)}

// EB: 📤 기록 화면·오늘 수업 줄에서 보내기 (다 적으면 마무리 창이 안 떠서 보낼 곳이 없던 것)
function txtOpen(m,s){const x=msgs(m,s)[0];MSG=[x];openM('💬 수업 후 메시지 · '+m.name,()=>`<div class="card"><pre class="msg" style="margin-top:0">${h(x[1])}</pre><div class="row" style="gap:8px;margin-top:10px"><button class="btn grow" data-act="txSh">보내기</button><button class="btn o grow" data-act="copyM" data-i="0">복사</button></div></div><div class="note">보내기 전에 한 번 읽어 보세요.</div>`)}
const sdBtns=s=>`${sdSwH(s)}<div class="row" style="gap:6px;margin-top:8px;flex-wrap:nowrap">${[['img','📷 이미지'],['txt','💬 글'],['four','📸 4컷']].map(([k,t])=>`<button class="btn o grow" style="padding-left:6px;padding-right:6px;white-space:nowrap" data-act="sdGo" data-k="${k}" data-id="${s.id}">${t}</button>`).join('')}</div><div class="sub" style="margin-top:6px">이미지: 오늘 운동표${(s.ph||[]).length?'와 사진':''} · 글: 카톡 문구 · 4컷: 사진 모음</div>`;
const sdTag=s=>s.sent?`<span class="tag g">✔ ${md(s.sent)} 보냄</span>`:'';
Object.assign(PRO_ACT,{sdGo(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!m)return;const k=b.dataset.k;if(MODAL)closeM();if(k==='img')A.lessImg({dataset:{id:m.id,sid:s.id}});else if(k==='four')PRO_ACT.fourO({dataset:{id:m.id,sid:s.id}});else txtOpen(m,s)},
  sdAsk(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=s&&mem(s.mid);if(!m)return;openM('📤 보내기 · '+m.name,()=>`<div class="card"><div class="row" style="align-items:center"><div class="nm grow">${md(s.date)} 수업</div>${sdTag(s)}</div>${sdBtns(s)}</div>`)}});
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(D.ui.tab==='cls'){const s=curS();if(s){const d=document.querySelector('#main [data-act=delSess]'),row=d&&d.closest('.row');if(row&&canSd(s)&&!document.getElementById('sdc')){const c=document.createElement('div');c.className='card';c.id='sdc';c.innerHTML=`<div class="row" style="align-items:center"><div class="nm grow">📤 회원님께 보내기</div>${sdTag(s)}</div>${sdBtns(s)}`;row.before(c)}}
    else document.querySelectorAll('#main [data-act=attNx]').forEach(b=>{if(b.parentNode.querySelector('[data-act=sdAsk]'))return;const x=sameDay(b.dataset.id,today()).filter(canSd).pop();if(x)b.insertAdjacentHTML('beforebegin',`<button class="btn s o" data-act="sdAsk" data-id="${x.id}">📤 보내기</button>`)})}}catch(e){errLog&&errLog(e,'send')}return r}}

// EC: 👥 두 분 수업 (57/117) — 순서가 바뀌어 적힌 날이 많아 짝을 맞춰 비교하고, 헷갈리거나 한 분이라도 내려가면 말하지 않음
function duoV(i){if(i&&kanN(i.n,i.kg))return null;const k=String(i&&i.kg!=null?i.kg:'').replace(/\s|kg/gi,'');if(!k||/[^\d.+\/,]/.test(k)||/,/.test(k)&&/\+/.test(k)&&sdNm(i.n).includes('/'))return null;const sm=x=>{const a=x.split('+');return a.every(y=>/^\d+(\.\d+)?$/.test(y))?a.reduce((t,y)=>t+ +y,0):NaN};
  const sep=k.includes('/')?'/':k.includes(',')?',':'+',v=k.split(sep).map(sm);return v.length===2&&v.every(x=>x>=0&&x<=400)?v:null}
/* 지난 값을 이번 순서에 맞춤. 어느 쪽인지 분명하지 않으면 null */
function duoAl(pv,cv){if(pv[0]===pv[1])return pv;const c=(a,b)=>Math.abs(Math.log((a+1)/(b+1))),st=c(cv[0],pv[0])+c(cv[1],pv[1]),sw=c(cv[0],pv[1])+c(cv[1],pv[0]);if(Math.abs(st-sw)<.15)return null;const r=st<sw?pv:[pv[1],pv[0]];return r.some((x,j)=>c(cv[j],x)>Math.log(2)&&Math.abs(cv[j]-x)>=5)?null:r}
const duoUp=(n,a,b)=>{const u=b.map((x,j)=>isAst(n)?x<a[j]:x>a[j]),d=b.some((x,j)=>x!==a[j]&&!u[j]);return !d&&u.some(Boolean)?u:null};
const duoTx=(dn,a,b,u,un)=>u.map((x,j)=>x?`${dn[j]}님 ${fmt(a[j])} → ${fmt(b[j])}${un}`:'').filter(Boolean).join(' · ');
function duoGood(i,L,si,dn){const v=duoV(i),nm=i.n+(isAst(i.n)?' 도움 무게':'');if(!v||String(i.n).includes('+'))return '';let q=null;for(let j=L.length-1;j>=0&&!q;j--)if(L[j].si<si&&L[j].i.n===i.n){const w=duoV(L[j].i);if(w)q={w,r:num(L[j].i.reps)}}if(!q)return '';const a=duoAl(q.w,v);if(!a)return '';const u=duoUp(i.n,a,v);if(u)return `${nm} ${duoTx(dn,a,v,u,'kg')}`;
  const r=num(i.reps);return a[0]===v[0]&&a[1]===v[1]&&r&&q.r&&r>q.r?`${nm} 두 분 모두 ${fmt(q.r)} → ${fmt(r)}회`:''}
/* 가장 최근부터 거꾸로 짝을 이어 가다 헷갈리는 날이 나오면 거기서 멈춤 */
function duoGain(m){const g={},dn=duoNames(m);logOf(m.id).forEach(x=>{const c=duoCN(x.i);if(c)c.forEach(q=>{if(q.t==='kg')(g[q.n+' (세트)']=g[q.n+' (세트)']||[]).push(q.x)});const v=duoV(x.i);if(v&&!String(x.i.n).includes('+'))(g[x.i.n]=g[x.i.n]||[]).push(v)});const o=[];
  Object.keys(g).forEach(n=>{const a=g[n],b=a[a.length-1];let t=b,c=1;for(let j=a.length-2;j>=0;j--){const y=duoAl(a[j],t);if(!y)break;t=y;c++}if(c<3)return;const u=duoUp(n,t,b);if(!u)return;u.forEach((x,j)=>{if(x)o.push({k:'k',c,l:`💪 ${n}${isAst(n)?' (도움 무게)':''} · ${dn[j]}님`,a:fmt(t[j]),b:fmt(b[j])+'kg'})})});return o.sort((x,y)=>y.c-x.c).slice(0,2)}
PRO_ACT.qSw=function(b){const [s,it]=qIt(b);if(!it)return;const q=qPt(s,mem(s.mid),it);if(!q)return;qFill(s,it);it.kg=q.v[1]+q.sep+q.v[0];QN.cur=it;qSave();toast(`${q.L[0]} ${q.v[1]} · ${q.L[1]} ${q.v[0]}(으)로 바꿨어요`)};

// ED: 📋 PC에서는 이미지를 복사해 카톡에 붙여넣기 · 숫자를 안 적은 운동 알려 주기
const isPc=()=>{try{return matchMedia('(hover:hover) and (pointer:fine)').matches}catch(e){return false}},canCp=()=>!!(navigator.clipboard&&navigator.clipboard.write&&window.ClipboardItem);
const vKey=()=>/Mac/i.test(navigator.platform||navigator.userAgent||'')?'⌘ + V':'Ctrl + V';
function cpUi(){const b=$('#mb [data-act=repShare]');if(!b||$('#cpB')||!REPIMG)return;const row=b.closest('.row')||b;
  if(isPc()&&canCp()&&REPIMG.cvs.length===1){row.insertAdjacentHTML('beforebegin',`<button class="btn w" id="cpB" style="margin-top:10px" data-act="repCopy">📋 이미지 복사 → 카톡에 붙여넣기</button><div class="sub" style="margin-top:4px">누른 뒤 카톡 대화창을 열고 <b>${vKey()}</b>를 누르세요</div>`);b.classList.add('o');b.textContent='다른 앱으로 보내기'}
  const s=REPIMG.sid&&D.sessions.find(x=>x.id===REPIMG.sid),L=s?uniq(qMain(s).filter(i=>nE(i.kg)&&nE(i.reps)).map(i=>i.n)):[];if(L.length)(document.getElementById('cpB')||row).insertAdjacentHTML('beforebegin',`<div class="bx y" style="margin-top:10px">✏ 무게·횟수를 안 적은 운동이 있어요: <b>${h(L.slice(0,3).join(' · '))}${L.length>3?` 외 ${L.length-3}개`:''}</b><div class="sub">적고 나서 보내면 숫자까지 들어가요.</div></div>`)}
{const _om=openM;openM=function(){const r=_om.apply(this,arguments);try{cpUi()}catch(e){errLog&&errLog(e,'cp')}return r}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(MODAL)cpUi()}catch(e){}return r}}
PRO_ACT.repCopy=async function(){const R0=REPIMG;if(!R0||!R0.cvs[0])return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':new Promise((ok,no)=>R0.cvs[0].toBlob(b=>b?ok(b):no(new Error('blob')),'image/png'))})]);if(R0.sid)sentOk(R0.sid);toast(`복사했어요. 카톡 대화창에서 ${vKey()}를 누르세요`)}catch(e){A.repSave();toast('복사가 막혀 있어서 이미지 파일로 저장했어요. 카톡 창에 끌어다 놓으세요')}};

// EE: 🙋 수업 때 하나만 여쭤보기 (주의 부위 → 목표). 하루 한 가지만, [다음에]는 2주 뒤
let ASKS=null;
const askCL=()=>{const L=(DB().lists||{}).caut;return L&&L.length?L:['허리','목','어깨','무릎','고관절','손목','발목','심혈관','골다공증']};
function askK(m,s){if(!m||!s||s.date!==today()||isLost(m))return '';const a=m.ask||{};if(a.d===today())return '';const ok=k=>!(a[k]&&daysSince(a[k])<14);
  if(!tg(m).c.length&&!(m.cautNo&&daysSince(m.cautNo)<180)&&!(m.card&&m.card.date)&&ok('caut'))return 'caut';if(nE(m.goal)&&ok('goal'))return 'goal';return ''}
function askHtml(m,s,k){const du=duoNames(m),hd=t=>`<div class="row" style="align-items:center"><div class="nm grow">${t}</div><button class="mini" data-act="askSk" data-k="${k}">다음에</button></div>`;
  if(k==='goal'){const c={};sessAsc(m.id).forEach(x=>{if(!nE(x.purpose))c[x.purpose]=(c[x.purpose]||0)+1});const t=Object.keys(c).sort((a,b)=>c[b]-c[a])[0];
    return hd('🙋 가장 바라는 목표가 뭐예요?')+`<div class="sub" style="margin:2px 0 6px">${t?`지금까지 수업 목적은 「${h(t)}」이 많았어요`:'한 번만 적어 두면 다시 안 물어봐요'}</div><div class="chips">${GOALS.map(g=>`<button class="chip" data-act="askGoal" data-v="${h(g)}">${h(g)}</button>`).join('')}</div>`}
  const on=ASKS&&ASKS.id===m.id?ASKS.v:[],pa=uniq(sessAsc(m.id).flatMap(x=>txParts(x.pa)));
  return hd('🙋 조심해야 할 곳이 있나요?')+`<div class="sub" style="margin:2px 0 6px">${du?'두 분 중 한 분이라도 있으면 골라 주세요 · ':''}${pa.length?`불편하다고 하신 곳: <b>${h(pa.slice(0,5).join(' · '))}</b>`:'아프거나 다쳤거나 수술한 곳이에요'}</div><div class="chips"><button class="chip" data-act="askNo">없어요</button>${askCL().map(c=>`<button class="chip ${on.includes(c)?'on':''}" data-act="askC" data-v="${h(c)}">${h(c)}</button>`).join('')}</div>${on.length?`<div class="sub" style="margin-top:8px">수술했거나 진단받은 곳이면 의료진 소견을 먼저 확인해 주세요</div><button class="btn w" style="margin-top:8px" data-act="askCok">${h(on.join(' · '))} 적어 두기</button>`:''}`}
const askM=()=>{const s=curS();return s&&mem(s.mid)};
function askEnd(m,k,v){m.ask=Object.assign({},m.ask,{d:today()});if(v)m.ask[k]=v;ASKS=null;try{dirty()}catch(e){}save();render()}
Object.assign(PRO_ACT,{askSk(b){const m=askM();if(m)askEnd(m,b.dataset.k,today())},
  askGoal(b){const m=askM();if(!m)return;m.goal=b.dataset.v;askEnd(m,'goal','');toast(`목표를 「${m.goal}」(으)로 적었어요`)},
  askNo(){const m=askM();if(!m)return;m.cautNo=today();askEnd(m,'caut','');toast('조심할 곳 없음으로 적었어요')},
  askC(b){const m=askM();if(!m)return;if(!ASKS||ASKS.id!==m.id)ASKS={id:m.id,v:[]};const v=b.dataset.v,i=ASKS.v.indexOf(v);i<0?ASKS.v.push(v):ASKS.v.splice(i,1);render()},
  askCok(){const m=askM();if(!m||!ASKS||ASKS.id!==m.id||!ASKS.v.length)return;const v=ASKS.v.slice();m.caut=uniq((m.caut||[]).concat(v));delete m.cautNo;askEnd(m,'caut','');toast(`주의 부위: ${v.join(' · ')}`)}});
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(D.ui.tab==='cls'){const s=curS(),m=s&&mem(s.mid),k=askK(m,s),pc=k&&document.getElementById('es_pain');if(pc&&!document.getElementById('askc')){const c=document.createElement('div');c.className='card';c.id='askc';c.style.border='1.5px solid var(--b)';c.innerHTML=askHtml(m,s,k);pc.after(c)}}}catch(e){errLog&&errLog(e,'ask')}return r}}

// EF: 🎯 목표에 맞춰 좋아진 점 먼저 + 빠진 측정은 하나씩 (다이어트 → 체중 4주마다, 체형교정 → 첫 전신 사진)
const GKEY={통증케어:['p'],재활:['p'],다이어트:['w'],체형교정:['p'],근력운동:['k','r'],안정성운동:['p','r']};
const wtOk=v=>{const n=num(v);return n!=null&&n>=25&&n<=250?n:null};
const wtSpan=m=>{const L=duoNames(m)?[]:wtAll(m).map(s=>({d:s.date,v:wtOk(s.wt)})).filter(x=>x.v!=null);return L.length?{a:L[0].v,b:L[L.length-1].v,n:L.length,d0:L[0].d,d:L[L.length-1].d}:null};
const bodyPh=m=>{const P=mph(m);return P.card.length+P.rv.length};
function goalGain(m){const G=gainF(m).slice(),K=GKEY[m.goal]||[],w=wtSpan(m);if(m.goal==='다이어트'&&w&&w.n>1&&w.b<w.a)G.unshift({k:'w',l:'⚖ 체중',a:fmt(w.a),b:fmt(w.b)+'kg'});
  return G.map((g,i)=>[g,K.includes(g.k)?0:1,i]).sort((x,y)=>x[1]-y[1]||x[2]-y[2]).map(x=>x[0]).slice(0,3)}
function goalMiss(m){if(nE(m.goal)||duoNames(m))return '';const g=m.goal;
  if(g==='다이어트'){const w=wtSpan(m);return !w?'체중을 한 번 적어 두면 여기서부터 변화가 보여요':w.n<2?`시작 체중 ${fmt(w.a)}kg (${md(w.d0)}) · 한 번 더 재면 변화가 보여요`:''}
  if(g==='체형교정')return bodyPh(m)||consentNo(m)?'':'처음 전신 사진을 찍어 두면 나중에 나란히 볼 수 있어요';
  if(g==='통증케어'||g==='재활'){const L=painL(m.id);return L.length>1?'':L.length?'시작 점수만 있어요 · 다음 수업에도 한 번 적으면 비교돼요':'수업 때 오늘 불편한 정도를 적으면 변화가 보여요'}
  return gainF(m).some(x=>x.k!=='p')?'':'무게·횟수를 적은 같은 운동이 3번 쌓이면 변화가 보여요'}
{const _kb=keyBar;keyBar=function(m){let o=_kb.apply(this,arguments);try{if(nE(m.goal))return o;const G=goalGain(m),ms=goalMiss(m),w=m.goal==='다이어트'&&wtSpan(m),bad=w&&w.n>1&&w.b>w.a?`🔒 나만 보기 · 체중 ${fmt(w.a)} → ${fmt(w.b)}kg`:'';if(!G.length&&!ms&&!bad)return o;
  o=o.replace(/<button class="kgn"[\s\S]*?<\/button>/,'');const x=`<button class="kgn" data-act="msub" data-v="rep" aria-label="성과 리포트 보기"><em>🎯 ${h(m.goal)}${G.length?' · 처음보다 좋아진 점':''}</em>${G.map(g=>`<span><small>${h(g.l)}</small><b>${g.a} → ${g.b}</b></span>`).join('')}${ms?`<i>${h(ms)}</i>`:''}${bad?`<i class="sub">${bad}</i>`:''}</button>`;
  const i=o.indexOf('</div></div></div>');o=i<0?o+x:o.slice(0,i+12)+x+o.slice(i+12)}catch(e){errLog&&errLog(e,'goal')}return o}}
{const st=document.createElement('style');st.textContent='.kgn em{font-style:normal;font-weight:700;font-size:13px;color:var(--b)}.kgn i{font-style:normal;font-size:12.5px;line-height:1.5;word-break:keep-all}';document.head.appendChild(st)}
// 질문 카드에 이어서: 목표까지 적혔으면 필요한 측정 하나
{const _ak=askK;askK=function(m,s){const k=_ak.apply(this,arguments);if(k||!m||!s||s.date!==today()||isLost(m)||nE(m.goal)||duoNames(m))return k;const a=m.ask||{};if(a.d===today())return '';const ok=q=>!(a[q]&&daysSince(a[q])<14);
  if(m.goal==='다이어트'&&ok('wt')&&nE(s.wt)){const w=wtSpan(m);if(!w||daysSince(w.d)>=28)return 'wt'}
  if(m.goal==='체형교정'&&ok('ph')&&!consentNo(m)&&!bodyPh(m))return 'ph';return ''}}
{const _ah=askHtml;askHtml=function(m,s,k){if(k!=='wt'&&k!=='ph')return _ah.apply(this,arguments);const w=wtSpan(m),hd=t=>`<div class="row" style="align-items:center"><div class="nm grow">${t}</div><button class="mini" data-act="askSk" data-k="${k}">다음에</button></div>`;
  if(k==='wt')return hd('⚖ 오늘 체중을 재 볼까요?')+`<div class="sub" style="margin:2px 0 8px">${w?`지난번 ${fmt(w.b)}kg (${md(w.d)})`:'처음 체중이 기준이 돼요'} · 4주에 한 번만 여쭤봐요</div><div class="row"><input id="askWt" type="text" inputmode="decimal" placeholder="예: 62.5" class="grow" aria-label="오늘 체중 kg"><button class="btn" data-act="askWt">적기</button></div>`;
  return hd('📷 처음 전신 사진을 찍어 둘까요?')+`<div class="sub" style="margin:2px 0 8px">지금 찍어 두면 나중에 같은 자세로 나란히 볼 수 있어요 · 찍기 전에 동의를 받아 주세요</div><button class="btn w" data-act="askPh">사진 찍기</button>`}}
Object.assign(PRO_ACT,{askWt(){const m=askM(),s=curS(),v=wtOk(String(($('#askWt')||{}).value||'').replace(',','.').replace(/kg/i,'').trim());if(!m||!s)return;if(v==null){toast('체중을 숫자로 적어 주세요 (예: 62.5)');return}s.wt=String(v);askEnd(m,'wt','');toast(`오늘 체중 ${fmt(v)}kg을 적었어요`)},
  askPh(){const m=askM();if(m)PRO_ACT.revCam({dataset:{id:m.id}})}});

// EG: 📣 회원 사례 — 홍보 동의 기록 → 이름 가린 글감 → 얼굴 가린 전후 사진 → 올린 곳 기록 (동의 없으면 글감도 사진도 안 나와요)
// m.pr={s:'t' 글만|'p' 사진도|'n' 원치 않음, d:날짜, q:회원님 말씀, p:[{d,ch}] 올린 곳}
let CS=null;const CSCH=['블로그','인스타','플레이스','당근'];
const csOk=m=>!!(m&&m.pr&&/^[tp]$/.test(m.pr.s||'')),csPhOk=m=>csOk(m)&&m.pr.s==='p'&&!consentNo(m);
const csMask=(m,t)=>{t=String(t||'');String(m.name||'').split(/[,·\s]+/).filter(x=>x.length>1).forEach(n=>{t=t.split(n).join('○○');if(n.length>2)t=t.split(n.slice(1)).join('○○')});return t};
const csG=m=>duoNames(m)?[]:goalGain(m).map(g=>({k:g.k,t:g.k==='p'?`불편감 점수(회원이 느끼는 정도, 0~10): 처음 ${g.a} → 최근 ${g.b}`:g.k==='w'?`체중 ${g.a} → ${g.b}`:`${g.l.replace(/^\S+\s/,'')} ${g.a} → ${g.b}`}));
function csFacts(m){const a=sessAsc(m.id),n=a.length,wk=n>1?Math.max(1,Math.round((new Date(a[n-1].date)-new Date(a[0].date))/6048e5)):0,o=[],c={};
  if(!nE(m.goal))o.push(['goal','목표',`목표: ${m.goal}`,1]);if(wk)o.push(['wk','기간',`함께한 기간: 약 ${wk}주 · ${n<10?n+'회':Math.floor(n/10)*10+'회 남짓'}`,1]);
  a.forEach(s=>s.items.forEach(i=>{if(i.sec==='본운동'&&i.n)c[i.n]=(c[i.n]||0)+1}));const T=Object.keys(c).sort((x,y)=>c[y]-c[x]).slice(0,3);if(T.length)o.push(['ex','자주 한 운동',`자주 한 운동: ${T.join(', ')}`,1]);
  csG(m).forEach((g,i)=>o.push(['g'+i,g.k==='w'?'체중':g.k==='p'?'불편감 변화':g.t.split(' ')[0].slice(0,12)+' 변화',`변화: ${g.t}`,g.k==='w'?0:1]));
  const w=anonOf(m).replace(/\s*회원님$/,'').trim();if(w)o.push(['who','나이대·성별',`회원: ${w}`,0]);
  const pa=uniq(a.flatMap(s=>txParts(s.pa))).slice(0,3);if(pa.length)o.push(['pa','불편했던 곳',`불편하다고 하신 곳: ${pa.join(', ')}`,0]);return o}
const csOn=x=>CS&&CS.on[x[0]]!=null?CS.on[x[0]]:!!x[3];
function csText(m){const F=csFacts(m).filter(csOn),q=String((m.pr||{}).q||'').trim();
  return csMask(m,['[회원 사례 글감 · 이름 가림]',`센터: ${CENTER} (서산 예천동)`,'','■ 기록에 있는 사실',...F.map(x=>'- '+x[2]),...(q?['','■ 회원님이 하신 말씀',`"${q}"`]:[]),'','■ 글 쓸 때 지킬 것','- 위에 없는 숫자나 사연은 지어내지 않기','- 이름·날짜·직업·사는 곳처럼 누구인지 짐작할 내용 넣지 않기','- 치료·완치·통증이 사라졌다는 표현 쓰지 않기','- "개인마다 차이가 있어요"를 꼭 넣기','- 올리기 전에 대표가 한 번 확인하기'].join('\n'))}
const csAskT=m=>`${nmA(m)} 회원님, 꾸준히 운동하신 변화가 좋아서 센터 블로그나 인스타에 소개해도 괜찮을지 여쭤봐요 😊\n\n• 이름은 넣지 않고 운동 기간과 변화만 적어요\n• 사진은 괜찮다고 하신 경우에만, 얼굴을 가리고 써요\n• 언제든 말씀해 주시면 바로 내려 드려요\n\n「글만 괜찮아요 / 사진도 괜찮아요 / 안 할래요」 중에 편하게 답해 주세요. 안 하셔도 정말 괜찮아요!`;
function csView(id){const m=mem(id);if(!m)return '';const p=m.pr||{},P=p.p||[];
  if(duoNames(m))return '<div class="bx y">두 분 수업은 기록이 섞일 수 있어서 사례로 만들지 않아요.</div>';
  const pick=`<div class="card"><div class="nm">회원님이 뭐라고 하셨나요?</div><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px"><button class="btn s ${p.s==='t'?'':'o'}" data-act="csSet" data-v="t">글만 괜찮아요</button><button class="btn s ${p.s==='p'?'':'o'}" data-act="csSet" data-v="p">사진도 괜찮아요</button><button class="btn s ${p.s==='n'?'':'o'}" data-act="csSet" data-v="n">안 하실래요</button></div>${p.d?`<div class="sub" style="margin-top:8px">${md(p.d)}에 적었어요 · 언제든 바꿀 수 있어요</div>`:''}</div>`;
  if(!csOk(m))return `${P.length&&p.s==='n'?`<div class="bx r"><b>올린 글을 내려 주세요</b><div>${P.map(x=>`${md(x.d)} ${h(x.ch)}`).join(' · ')}</div><button class="btn s" style="margin-top:8px" data-act="csDown">모두 내렸어요</button></div>`:''}${p.s==='n'?'':`<div class="card"><div class="nm">1. 먼저 여쭤보세요</div><pre class="msg" style="white-space:pre-wrap">${h(csAskT(m))}</pre><button class="btn w" data-act="csAsk">문구 복사</button><div class="sub" style="margin-top:6px">카톡 답장은 지우지 말고 남겨 두세요. 나중에 확인할 수 있어요.</div></div>`}${pick}`;
  const F=csFacts(m),L=csPhOk(m)?mPhotos(m).filter(isBody):[];
  return `<div class="card"><div class="nm">넣을 내용 <span class="sub">누르면 빠져요</span></div><div class="chips" style="margin-top:6px">${F.map(x=>`<button class="chip ${csOn(x)?'on':''}" data-act="csTg" data-k="${x[0]}">${h(x[1])}</button>`).join('')}</div><div class="fld" style="margin-top:10px"><label>회원님이 하신 말씀 <span class="sub">(그대로 적으면 글이 살아나요)</span></label><textarea rows="2" id="csQ" placeholder="예: 계단 오를 때 한결 편해졌어요">${h(p.q||'')}</textarea></div><div id="csBad">${badWarn(p.q)}</div></div>
  <div class="card"><div class="nm">글감</div><pre class="msg" id="csPre" style="white-space:pre-wrap">${h(csText(m))}</pre><button class="btn w" data-act="csCopy">글감 복사</button></div>
  ${L.length>1?`<button class="btn o w" data-act="csPh">📷 얼굴 가린 전후 사진 만들기</button>`:csPhOk(m)?'<div class="note">전신 사진이 두 장 이상 있으면 얼굴 가린 전후 사진도 만들 수 있어요.</div>':''}
  <div class="card" style="margin-top:10px"><div class="nm">어디에 올렸나요?</div><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">${CSCH.map(c=>`<button class="btn s o" data-act="csPost" data-ch="${c}">${c}</button>`).join('')}</div>${P.length?`<div class="sub" style="margin-top:8px">${P.map(x=>`✅ ${md(x.d)} ${h(x.ch)}`).join(' · ')}</div>`:''}</div>${pick}`}
function csOpen(id){const m=mem(id);if(!m)return;CS={id,on:{}};openM('📣 회원 사례 · '+m.name,()=>csView(id))}
const csM=()=>CS&&mem(CS.id),csSave=()=>{try{dirty()}catch(e){}save()};
function csCard(){const A=D.members.filter(m=>!duoNames(m)&&!(m.pr&&m.pr.s==='n')),Y=A.filter(csOk),N=A.filter(m=>!csOk(m)&&!isLost(m)&&sessAsc(m.id).length>=5).map(m=>({m,g:csG(m)})).filter(x=>x.g.length).sort((a,b)=>b.g.length-a.g.length||sessAsc(b.m.id).length-sessAsc(a.m.id).length),X=D.members.filter(m=>m.pr&&m.pr.s==='n'),dn=X.filter(m=>(m.pr.p||[]).length);
  const r=(m,s,b)=>hubRow(m,s,`<button class="btn s ${b[1]}" data-act="csO" data-id="${m.id}">${b[0]}</button>`),nr=x=>r(x.m,h(x.g[0].t.replace(/\(.*?\)/,'')),['여쭤보기','o']);
  return `<div class="card"><div class="nm" style="font-size:16px">📣 회원 사례</div><div class="sub">괜찮다고 하신 분만 써요. 이름은 자동으로 가려요.</div>${dn.length?`<div class="bx r" style="margin-top:8px"><b>내려야 할 글이 있어요</b>${dn.map(m=>r(m,(m.pr.p||[]).map(x=>h(x.ch)).join(' · '),['보기',''])).join('')}</div>`:''}${Y.map(m=>r(m,`${m.pr.s==='p'?'사진도 괜찮아요':'글만 괜찮아요'}${(m.pr.p||[]).length?` · ✅ ${m.pr.p.length}번 올림`:''}`,['글감 보기',''])).join('')}${N.length?`<div class="sub" style="margin-top:12px;font-weight:700">여쭤보기 좋은 분</div>${N.slice(0,3).map(nr).join('')}${N.length>3?`<details><summary class="sub" style="padding:10px 0">${N.length-3}명 더 보기</summary>${N.slice(3).map(nr).join('')}</details>`:''}`:Y.length?'':'<div class="sub" style="margin-top:8px">좋아진 기록이 쌓이면 여기에 나와요.</div>'}${X.length?`<details><summary class="sub" style="padding:10px 0">안 하시겠다고 한 분 ${X.length}명</summary>${X.map(m=>r(m,m.pr.d?md(m.pr.d):'',['바꾸기','o'])).join('')}</details>`:''}</div>`}
{const o=HUB.idea[3];HUB.idea[3]=function(){const x=o.apply(this,arguments);return csCard()+x}}
// 얼굴 가린 전후 사진: 사진 위쪽을 모자이크. 이름·날짜 없음
const csMz=(c,x,y,w,hh)=>{if(hh<2)return;const n=14,t=document.createElement('canvas'),r=Math.max(2,Math.round(n*hh/w));t.width=n;t.height=r;const k=t.getContext('2d');k.imageSmoothingEnabled=true;k.drawImage(c.canvas,x,y,w,hh,0,0,n,r);c.save();c.imageSmoothingEnabled=false;c.drawImage(t,0,0,n,r,x,y,w,hh);c.restore()};
async function csDraw(){const m=csM(),R=CS.ph,L=R.L,ld=async p=>{const d=await IDB.get(p.id);return d?loadImg(d):null},A=await Promise.all([ld(L[R.i[0]]),ld(L[R.i[1]])]);if(!A[0]||!A[1])return null;
  const cv=document.createElement('canvas');cv.width=1080;cv.height=1080;const c=cv.getContext('2d',{willReadFrequently:true}),Y=230,H=700;c.fillStyle='#f4f3f0';c.fillRect(0,0,1080,1080);c.fillStyle='#53707f';c.fillRect(0,0,1080,150);c.fillStyle='#ffd84d';c.fillRect(0,150,1080,8);c.fillStyle='#fff';c.font='bold 46px sans-serif';c.fillText('회원님의 운동 기록',50,92);
  A.forEach((im,i)=>{const x=i?550:40;c.fillStyle='#53707f';c.fillRect(x,180,490,50);c.fillStyle='#fff';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText(i?'최근':'처음',x+245,215);c.textAlign='left';delete im._cap;drawCover(c,im,x,Y,490,H);csMz(c,x,Y,490,Math.round(H*R.h[i]/100))});
  c.fillStyle='#555';c.font='26px sans-serif';c.fillText('개인마다 차이가 있어요 · 회원님 동의를 받아 올려요',50,985);c.font='bold 28px sans-serif';c.fillStyle='#53707f';c.fillText(CENTER,50,1030);return cv}
async function csPhShow(){const m=csM();if(!m||!csPhOk(m))return;const R=CS.ph,cv=await csDraw();if(!cv){toast('이 기기에 사진이 아직 없어요. 사진을 찍은 기기에서 열어 주세요.');return}
  REPIMG={name:'회원',fn:'사례사진',cvs:[cv],sid:''};const u=cv.toDataURL('image/jpeg',.9),st=($('#mb')||{}).scrollTop||0;
  const ctl=i=>`<div class="card" style="flex:1;min-width:0;padding:10px"><div class="nm">${i?'최근':'처음'}</div><div class="sub">가리는 높이</div><div class="row" style="gap:6px;margin-top:4px"><button class="btn s o grow" data-act="csH" data-i="${i}" data-d="-5" aria-label="덜 가리기">－</button><button class="btn s o grow" data-act="csH" data-i="${i}" data-d="5" aria-label="더 가리기">＋</button></div><button class="btn s o w" style="margin-top:6px" data-act="csPk" data-i="${i}">다른 사진 (${R.i[i]+1}/${R.L.length})</button></div>`;
  openM('📷 얼굴 가린 전후 사진',()=>`<img src="${u}" alt="얼굴을 가린 전후 사진" style="width:100%;max-width:560px;display:block;margin:0 auto;border-radius:12px"><div class="bx y" style="margin-top:10px"><b>얼굴이 다 가려졌는지 꼭 봐 주세요.</b><div class="sub">문신이나 이름이 적힌 옷, 뒤에 다른 분이 보이면 다른 사진을 골라 주세요.</div></div><div class="row" style="gap:8px;align-items:stretch;margin-top:10px">${ctl(0)}${ctl(1)}</div><div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div><button class="btn o w" style="margin-top:8px" data-act="csBack">‹ 글감으로</button>`);const mb=$('#mb');if(mb&&R.op)mb.scrollTop=st;R.op=1}
Object.assign(PRO_ACT,{csO(b){csOpen(b.dataset.id)},csBack(){if(CS)openM('📣 회원 사례 · '+(csM()||{}).name,()=>csView(CS.id))},
  csAsk(){const m=csM();if(m)copy(csAskT(m),'복사했어요. 회원님 카톡에 붙여 넣으세요')},
  csSet(b){const m=csM();if(!m)return;const v=b.dataset.v;m.pr=Object.assign({},m.pr,{s:v,d:today()});csSave();render();const mb=$('#mb');if(mb)mb.scrollTop=0;toast(v==='n'?'앞으로 글감에 안 나와요':v==='p'?(consentNo(m)?'상담카드에 사진 촬영 동의가 「아니오」라 글만 쓸 수 있어요':'글과 사진을 쓸 수 있어요'):'글만 쓸 수 있어요')},
  csTg(b){const m=csM(),x=m&&csFacts(m).find(y=>y[0]===b.dataset.k);if(!x)return;CS.on[x[0]]=!csOn(x);render()},
  csCopy(){const m=csM();if(m&&csOk(m))copy(csText(m),'글감을 복사했어요. 컨텐츠장에게 붙여 넣으세요')},
  csPost(b){const m=csM();if(!m||!csOk(m))return;const ch=b.dataset.ch;m.pr.p=(m.pr.p||[]).concat({d:today(),ch});POSTS().push({date:today(),ch,t:`회원 사례 · ${m.goal||'운동 기록'}`});csSave();render();toast(`${ch}에 올린 것으로 적었어요`)},
  csDown(){const m=csM();if(!m||!m.pr)return;m.pr.p=[];csSave();render();toast('내린 것으로 적었어요')},
  csPh(){const m=csM();if(!m||!csPhOk(m))return;const L=mPhotos(m).filter(isBody);if(L.length<2)return;CS.ph={L,i:[0,L.length-1],h:[22,22]};return csPhShow()},
  csH(b){if(!CS||!CS.ph)return;const i=+b.dataset.i;CS.ph.h[i]=Math.max(0,Math.min(60,CS.ph.h[i]+(+b.dataset.d)));return csPhShow()},
  csPk(b){if(!CS||!CS.ph)return;const R=CS.ph,i=+b.dataset.i,n=R.L.length;R.i[i]=(R.i[i]+1)%n;if(n>2&&R.i[0]===R.i[1])R.i[i]=(R.i[i]+1)%n;return csPhShow()},
  blogOpen(b){csOpen(b.dataset.id)}});
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='csQ')return;const m=csM();if(!m||!csOk(m))return;m.pr.q=e.target.value.slice(0,300);save();const p=$('#csPre'),w=$('#csBad');if(p)p.textContent=csText(m);if(w)w.innerHTML=badWarn(m.pr.q)});

// EH: ⚠ 주의 운동 — 딱지 대신 주의점 한 줄 + 한 번만 답하기. m.cxK={운동명:[부위]} = 조심해서 하기로 한 것
const cxE=n=>exOf('',n),// 이미 해 본 운동은 알고 시키는 것 → 묻지 않음. 처음 하는 운동이거나, 조심할 곳이 새로 생긴 뒤(m.cautAt={부위:날짜}) 아직 안 해 봤을 때만 물어봄
cxNew=(m,n,ht)=>{if(!ht.length)return ht;const k=(m.cxK||{})[n]||[],A=sessAsc(m.id).filter(s=>s.date<today()&&(s.items||[]).some(i=>i.n===n));return ht.filter(x=>!k.includes(x)&&!A.some(s=>s.date>((m.cautAt||{})[x]||'')))};
function cxLine(m,n,e,ht){if(!ht.length)return '';const nw=cxNew(m,n,ht),w=e&&e.w?h(e.w):'가동 범위와 무게를 줄여서 시작해 주세요';
  if(!nw.length)return `<div class="cxs">⚠ <b>${h(ht.join('·'))}</b> · ${w}</div>`;
  return `<div class="cxb"><div><b>⚠ ${h(nw.join('·'))} 조심할 분이에요</b><div>${w}</div></div><div class="row" style="gap:6px;margin-top:8px"><button class="btn s grow" data-act="cxKeep" data-id="${m.id}" data-n="${h(n)}">조심해서 할게요</button><button class="btn s o grow" data-act="cxOk" data-id="${m.id}" data-n="${h(n)}">이분은 괜찮아요</button></div></div>`}
function cxL(m){const c={};if(!m||!tg(m).c.length)return [];sessAsc(m.id).slice(-12).forEach(s=>new Set((s.items||[]).filter(i=>i.n).map(i=>i.n)).forEach(n=>{const o=c[n]=c[n]||{n,k:0,up:0,d:''};o.k++;o.d=s.date;if(painUp(s))o.up++}));
  return Object.values(c).map(o=>{const e=cxE(o.n),ht=hits(e,m);return Object.assign(o,{e,ht,nw:cxNew(m,o.n,ht)})}).filter(o=>o.nw.length).sort((a,b)=>b.up-a.up||b.k-a.k)}
let CXI='';
function cxView(id){const m=mem(id);if(!m)return '';const L=cxL(m);if(!L.length)return `<div class="empty">다 확인했어요 👍</div><div class="note">이미 하고 계신 운동은 다시 묻지 않고, 처음 하는 주의 운동만 한 번 알려 드려요.</div>`;
  return `<div class="sub" style="margin-bottom:8px">조심할 곳: <b>${h(tg(m).c.join(' · '))}</b> · 최근 12번 수업에서 하신 운동이에요. 안 눌러도 다음 수업부터는 조용해져요.${duoNames(m)?' 두 분 중 한 분이라도 조심해야 하면 「조심해서」로 골라 주세요.':''}</div>${L.map(o=>`<div class="card"><div class="nm">${h(o.n)} <span class="sub">${h(o.nw.join('·'))} · ${o.k}번 함</span></div>${o.up?`<div class="cxs" style="color:#b3402e">이 운동이 있던 수업 뒤 불편감이 오른 날 ${o.up}번</div>`:''}<div style="margin-top:4px;line-height:1.5">${o.e&&o.e.w?h(o.e.w):'가동 범위와 무게를 줄여서 시작해 주세요'}</div><div class="row" style="gap:6px;margin-top:8px"><button class="btn s grow" data-act="cxKeep" data-id="${m.id}" data-n="${h(o.n)}">조심해서 할게요</button><button class="btn s o grow" data-act="cxOk" data-id="${m.id}" data-n="${h(o.n)}">이분은 괜찮아요</button></div></div>`).join('')}<div class="note">수술했거나 진단받은 곳이면 「괜찮아요」를 누르기 전에 의료진 소견을 확인해 주세요.</div>`}
function cxOpen(id){const m=mem(id);if(!m)return;CXI=id;openM('⚠ 주의 운동 정리 · '+m.name,()=>cxView(id))}
const cxMark=(m,k,n,ht)=>{const o=m[k]=Object.assign({},m[k]);o[n]=uniq((o[n]||[]).concat(ht))};
const cxSt=()=>{const mb=$('#mb'),t=mb?mb.scrollTop:0;try{dirty()}catch(e){}save();render();if(MODAL&&mb)mb.scrollTop=t};
Object.assign(PRO_ACT,{cxO(b){cxOpen(b.dataset.id)},
  cxKeep(b){const m=mem(b.dataset.id),n=b.dataset.n;if(!m)return;cxMark(m,'cxK',n,hits(cxE(n),m));cxSt();toast('주의점만 한 줄로 보여 드릴게요')},
  cxOk(b){const m=mem(b.dataset.id),n=b.dataset.n;if(!m)return;const ht=hits(cxE(n),m);cxMark(m,'okA',n,ht);m.okEx=uniq((m.okEx||[]).concat(n));cxSt();toast(`${ht.join('·')} 표시를 껐어요 · 다른 부위가 생기면 다시 알려 드려요`)},
  okEx(b){PRO_ACT.cxOk({dataset:{id:b.dataset.m,n:b.dataset.n}})}});
{const _d=PRO_ACT.okExDel;PRO_ACT.okExDel=function(b){const m=mem(b.dataset.m),n=b.dataset.n;if(m){if(m.okA){m.okA=Object.assign({},m.okA);delete m.okA[n]}if(m.cxK){m.cxK=Object.assign({},m.cxK);delete m.cxK[n]}}return _d.apply(this,arguments)}}
// 예전에 "괜찮아요"만 눌러 둔 것: 지금 조심할 곳까지만 확인한 것으로 적어 둠 (조심할 곳을 바꾸기 직전)
function cxFix(m){(m&&m.okEx||[]).forEach(n=>{if(m.okA&&m.okA[n])return;const e=cxE(n);if(!e)return;const a=(e.x||[]).filter(x=>tg(m).c.includes(x));if(a.length)cxMark(m,'okA',n,a)})}
let CXD=null;{const _r=render;render=function(){if(CXD!==DB().ex){CXD=DB().ex;try{if(CXD.length>1)D.members.forEach(cxFix)}catch(e){errLog&&errLog(e,'cxFix')}}return _r.apply(this,arguments)}}
{const _a=PRO_ACT.askCok;PRO_ACT.askCok=function(){const m=askM();const c0=m?tg(m).c.slice():[];if(m)try{cxFix(m)}catch(e){}const r=_a.apply(this,arguments);if(m){const nw=(m.caut||[]).filter(x=>!c0.includes(x));if(nw.length){m.cautAt=Object.assign({},m.cautAt);nw.forEach(x=>m.cautAt[x]=today());save();render()}if(cxL(m).length)cxOpen(m.id)}return r}}
{const _c=ctagsHtml;ctagsHtml=function(m){const o=_c.apply(this,arguments);let n=0;try{n=cxL(m).length}catch(e){}return o+(n?`<button class="btn s o w" style="margin-top:10px" data-act="cxO" data-id="${m.id}">⚠ 봐 둘 주의 운동 ${n}개</button>`:'')}}
{const _k=okExBox;okExBox=function(m){let n=0;try{n=cxL(m).length}catch(e){}return (n?`<button class="cxt" data-act="cxO" data-id="${m.id}">⚠ 조심할 곳이 새로 생겨서 봐 둘 운동 ${n}개 ›</button>`:'')+_k.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.cxb{margin-top:8px;padding:10px 12px;border-radius:12px;background:#fdf0ee;color:#7a2a1e;font-size:14px;line-height:1.5;word-break:keep-all}.cxs{margin-top:6px;font-size:13.5px;line-height:1.5;color:#8a4b12;word-break:keep-all}.cxt{display:block;width:100%;margin:0 0 8px;padding:10px 12px;border:0;border-radius:10px;background:#fdf0ee;color:#7a2a1e;font:inherit;font-size:13.5px;text-align:left;cursor:pointer}body.mshow .cxb,body.mshow .cxs{display:none}';document.head.appendChild(st)}

// EI: 이미 해 본 주의 운동은 펼친 카드에서도 조용히 (빨간 테두리·딱지·대체 후보 빼고 ⚠만)
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);try{const e=exOf(it.p,it.n),ht=e&&m?hits(e,m):[];if(!ht.length||cxNew(m,e.n,ht).length)return r;
  r=r.replace('card it hit"','card it"').replace(/🚫 (?=[^<]*<)/,'⚠ ').replace(/<span class="tag r">[^<]*회원 주의 운동 · [^<]*<\/span>(<button[^>]*data-act="okEx"[^>]*>[^<]*<\/button>)?/,'').replace(/<div class="note">대체 후보: [\s\S]*?<\/div>/,'')}catch(x){errLog&&errLog(x,'quiet')}return r}}

// EJ: 🔗 줄여 쓴 운동 이름 잇기
// ① 묶음(A+B): 운동DB에 묶은 이름이 없어도 각각을 찾아 주의점을 합쳐 씀 (기록은 안 바꿈)
// ② 줄임말: 비슷한 이름을 보여 주고 누르면 기록 이름을 바꿈. 원래 이름은 it.n0 에 남겨 되돌릴 수 있음. D.fav.__al={줄임말:이름}, D.fav.__alNo=[그대로 둘 이름]
const AB=[[/다리(?= ?로테)/g,'레그'],[/맽|데드리프$/g,m=>m==='맽'?'리프트':'데드리프트'],[/리리즈|릴리스|릴리즈|릴(?![가-힣])|릴(?=\s|$|[+/,])/g,'릴리즈'],[/스트(?=\s|$|[+/,]|\d)/g,'스트레칭'],[/이알/g,'ER'],[/로테션/g,'로테이션'],[/틸딩/g,'틸팅'],[/스퀏/g,'스쿼트'],[/불스스/g,'불가리안 스플릿스쿼트'],[/스벤/g,'스미스 벤치프레스'],[/익스(?!텐)/g,'익스텐션'],[/트라이셉(?!스)/g,'트라이셉스'],[/대흉(?!근)/g,'대흉근'],[/폼(?!롤)/g,'폼롤러 ']];
const alX=n=>{let t=String(n||'');AB.forEach(([r,v])=>{t=t.replace(r,v)});return t.replace(/\s+/g,' ').trim()};
let ALC=null,ALE=null;function alIdx(){if(ALE===DB().ex&&ALC&&ALC.k===DB().ex.length)return ALC;ALE=DB().ex;const M={},V={};ALE.forEach(e=>{[e.n].concat(String(e.a||'').split(/[,·]/)).forEach(x=>{const k=exNorm(x);if(k.length>1&&!M[k])M[k]=e})});return ALC={k:ALE.length,M,V}}
const alHit=n=>{const M=alIdx().M;return M[exNorm(n)]||M[exNorm(alX(n))]||null};
// 묶음의 한쪽: 정확한 이름 → 그 말이 들어간 운동들("스티프데드리프트"→"스미스 스티프데드리프트") → 가장 비슷한 것. 주의는 빠뜨리는 것보다 넉넉하게
function alPart(q){const e=alHit(q);if(e)return [e];const k=exNorm(alX(q));if(k.length<3)return [];const L=DB().ex.filter(x=>!x.n.includes('+')&&exNorm(x.n).includes(k));return L.length?L.slice(0,4):alLike(q).slice(0,1)}
function exVir(n){if(!/[+&/]/.test(n))return null;const C=alIdx();if(n in C.V)return C.V[n];const P=String(n).split(/\s*[+&/]\s*/).filter(Boolean);let o=null;if(P.length>1){const E=P.flatMap(alPart);if(E.length){const w=uniq(E.filter(e=>(e.x||[]).length&&e.w).map(e=>e.w));o={p:E[0].p,n,c:'',w:w.join(' / '),v:'',t:uniq(E.flatMap(e=>e.t||[])),x:uniq(E.flatMap(e=>e.x||[])),e:'',a:'',_v:1}}}return C.V[n]=o}
const alMap=()=>D.fav.__al||{},alNo=()=>D.fav.__alNo||[];
const alCore=t=>exNorm(String(t).replace(/스트레칭|릴리즈|로테이션|운동|폼롤러|스쿼트|세트|볼/g,''));
function alLike(n){const x=alX(n),L=[],cx=alCore(x);if(!cx||/\d종|[,\-+&/](?=.)/.test(String(n).trim()))return [];DB().ex.forEach(e=>{if(e.n.includes('+')||e.n.includes('/')&&!/스탠딩\/시티드/.test(e.n))return;let v=Math.max(exSim(x,e.n),...String(e.a||'').split(/[,·]/).filter(Boolean).map(a=>exSim(x,a)));if(/^볼 릴리즈/.test(e.p)&&/릴리즈/.test(x))v=Math.max(v,exSim(x.replace(/폼롤러|볼|릴리즈/g,''),e.n));if(v>=.5&&(exSim(cx,alCore(e.n))>=.4||String(e.a||'').split(/[,·]/).some(a=>a&&exSim(cx,alCore(a))>=.5)))L.push([v,e])});const S=new Set();return L.sort((a,b)=>b[0]-a[0]).map(q=>q[1]).filter(e=>!S.has(e.n)&&S.add(e.n)).slice(0,3)}
const alBall=n=>/^볼릴리즈(전체)?$/.test(exNorm(alX(n)));
function alList(){const c={};D.sessions.forEach(s=>(s.items||[]).forEach(i=>{const n=i.n;if(!n||EXN[n]||exVir(n))return;const o=c[n]=c[n]||{n,k:0,d:'',m:new Set()};o.k++;o.m.add(s.mid);if(s.date>o.d)o.d=s.date}));
  const A=Object.values(c).filter(o=>!alNo().includes(o.n)&&!EXQ().includes(o.n)),B=A.filter(o=>alBall(o.n)),R=A.filter(o=>!alBall(o.n)).map(o=>Object.assign(o,{L:alLike(o.n)}));R.sort((a,b)=>(b.L.length>0)-(a.L.length>0)||b.k-a.k||b.d.localeCompare(a.d));return {B:B.length>1?B:[],R}}
function alMerge(q,to,p){let n=0;D.sessions.forEach(s=>{let hit=0;(s.items||[]).concat(s.hw||[]).forEach(i=>{if(i.n===q){if(!i.n0){i.n0=i.n;i.p0=i.p||''}i.n=to;if(p)i.p=p;n++;hit=1}});if(hit&&s.phn)Object.keys(s.phn).forEach(id=>{if(s.phn[id]===q)s.phn[id]=to})});D.fav.__al=Object.assign({},alMap(),{[q]:to});if(p){D.fav.__alP=Object.assign({},D.fav.__alP,{[q]:p})}D.fav.__exQ=EXQ().filter(x=>x!==q);return n}
function alUndo(q){const to=alMap()[q];let n=0;D.sessions.forEach(s=>{let hit=0;(s.items||[]).concat(s.hw||[]).forEach(i=>{if(i.n0===q&&i.n===to){i.n=i.n0;i.p=i.p0||'';delete i.n0;delete i.p0;n++;hit=1}});if(hit&&s.phn&&!(s.items||[]).some(i=>i.n===to))Object.keys(s.phn).forEach(id=>{if(s.phn[id]===to)s.phn[id]=q})});const a=Object.assign({},alMap());delete a[q];D.fav.__al=a;return n}
let ALF='';
// 운동 찾기 공통: 띄어쓰기·낱말 순서·줄임말(릴→릴리즈)이 달라도 찾음
function exHas(e,q){const H=exNorm(e.n+' '+(e.a||''));if(H.includes(exNorm(q))||(e.n+' '+(e.a||'')).toLowerCase().includes(q))return true;const T=String(q).split(/\s+/).filter(t=>exNorm(t));return T.length>0&&T.every(t=>H.includes(exNorm(t))||H.includes(exNorm(alX(t))))}
// 내가 만든 부위의 운동을 앞에. 글자를 안 적으면 그 운동들만 먼저 보여 줌
function alRes(q){const own=e=>e.p in ptOwn(),A=DB().ex,L=q.length<2?A.filter(own).reverse():A.filter(x=>exHas(x,q)).sort((a,b)=>own(b)-own(a)),N=40;if(q.length<2&&!L.length)return '';
  return (q.length<2?'<span class="sub" style="width:100%">내가 만든 부위의 운동</span>':'')+(L.slice(0,N).map(x=>`<button class="chip" data-act="alGo" data-q="${h(ALF)}" data-k="${h(x.p+'|'+x.n)}">${h(x.n)} <span class="sub">${h(pLab(x.p))}</span></button>`).join('')||'<span class="sub">찾는 운동이 없어요. 아래에서 새 운동으로 넣을 수 있어요.</span>')+(L.length>N?`<span class="sub" style="width:100%">외 ${L.length-N}개 · 글자를 더 적으면 좁혀져요</span>`:'')}
function alHtml(){const {B,R}=alList(),M=Object.entries(alMap()),Y=R.filter(o=>o.L.length),N=R.filter(o=>!o.L.length);
  const row=o=>`<div class="card"><div class="nm">${h(o.n)} <span class="sub">${o.k}번 · 마지막 ${md(o.d)}</span></div><div class="chips" style="margin-top:8px">${o.L.map(e=>`<button class="chip" data-act="alGo" data-q="${h(o.n)}" data-k="${h(e.p+'|'+e.n)}">${h(e.n)}</button>`).join('')}<button class="chip" data-act="alFind" data-q="${h(o.n)}">🔎 직접 찾기</button><button class="chip" data-act="alSkip" data-q="${h(o.n)}">✕ 없애기</button></div>${ALF===o.n?`<div style="margin-top:8px"><input id="alQ" placeholder="운동 이름 두 글자 이상" aria-label="운동 찾기"><div class="chips" id="alR" style="margin-top:8px">${alRes('')}</div><div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--ln)"><div class="sub">목록에 없으면 이 이름 그대로 새 운동으로 넣기</div><div class="row" style="gap:6px;margin-top:6px;flex-wrap:nowrap"><select id="alP" class="grow" aria-label="부위" style="min-width:0">${opt(DB().lists.parts.filter(p=>p!=='기타(직접입력)'),'','부위 고르기')}</select><button class="btn s" data-act="alNew" data-q="${h(o.n)}">넣기</button></div></div></div>`:''}</div>`;
  return `<div class="sub" style="margin-bottom:8px">맞는 이름을 누르면 지난 기록까지 한 번에 이어져요. 잘못 눌러도 맨 아래에서 되돌릴 수 있어요.</div>${B.length?`<div class="card"><div class="nm">「볼 릴리즈」를 하나로 모을까요?</div><div class="sub" style="margin-top:4px">${B.map(o=>`${h(o.n)} ${o.k}번`).join(' · ')}</div><button class="btn w" style="margin-top:8px" data-act="alBall">「볼 릴리즈」로 모으기</button></div>`:''}${Y.map(row).join('')}${N.length?`<details class="card"${N.some(o=>o.n===ALF)?' open':''}><summary class="nm">비슷한 이름을 못 찾은 것 <span class="sub">${N.length}개</span></summary><div class="sub" style="margin:6px 0">한 번씩만 쓴 이름이 많아요. 없애도 지난 수업 기록은 그대로 남아요.</div><button class="btn s o w" style="margin-bottom:10px" data-act="alSkipAll">✕ ${N.length}개 모두 없애기</button>${N.map(row).join('')}</details>`:''}${!B.length&&!R.length?'<div class="empty">모두 이어져 있어요 👍</div>':''}${M.length?`<details class="card"><summary class="nm">↩ 이은 이름 되돌리기 <span class="sub">${M.length}개</span></summary>${M.map(([q,t])=>`<div class="row" style="align-items:center;gap:8px;padding:9px 0;border-top:1px solid var(--ln)"><div class="grow" style="min-width:0"><b>${h(q)}</b><div class="sub">→ ${h(t)}</div></div><button class="btn s o" data-act="alBack" data-q="${h(q)}">되돌리기</button></div>`).join('')}</details>`:''}${alNo().length?`<button class="btn s o w" style="margin-top:4px" data-act="alShow">없앤 이름 ${alNo().length}개 다시 보기</button>`:''}`}
// 다시 그려도 펼친 목록·보던 위치 그대로
const alKeep=f=>{const mb=$('#mb'),t=mb?mb.scrollTop:0,k=d=>((d.querySelector('summary')||{}).textContent||'').replace(/\d+개/,'').trim(),op=mb?[...mb.querySelectorAll('details[open]')].map(k):[];f();if(!MODAL||!mb)return;mb.querySelectorAll('details').forEach(d=>{if(op.includes(k(d)))d.open=true});mb.scrollTop=t};
const alSt=()=>alKeep(()=>{try{dirty()}catch(e){}save();render()});
Object.assign(PRO_ACT,{alO(){ALF='';openM('🔗 줄여 쓴 이름 잇기',alHtml)},
  alGo(b){const e=EX[b.dataset.k],q=b.dataset.q;if(!e)return;ALF='';const n=alMerge(q,e.n,e.p);alSt();toast(`기록 ${n}개를 「${e.n}」(으)로 이었어요`)},
  alBall(){const L=alList().B;let n=0;L.forEach(o=>{if(o.n!=='볼 릴리즈')n+=alMerge(o.n,'볼 릴리즈','')});alSt();toast(`기록 ${n}개를 「볼 릴리즈」로 모았어요`)},
  alNew(b){const n=b.dataset.q,p=($('#alP')||{}).value;if(!p){toast('부위를 골라 주세요');return}exQAddTo(n,p);ALF='';alSt();toast(`「${n}」을(를) ${pLab(p)}에 넣었어요`)},
  alSkip(b){D.fav.__alNo=uniq(alNo().concat(b.dataset.q));ALF='';alSt();toast('목록에서 없앴어요. 수업 기록은 그대로예요')},
  alSkipAll(){const L=alList().R.filter(o=>!o.L.length).map(o=>o.n);if(!L.length||!confirm(`${L.length}개를 이 목록에서 없앨까요?\n지난 수업 기록은 지워지지 않아요.`))return;D.fav.__alNo=uniq(alNo().concat(L));ALF='';alSt();toast(`${L.length}개를 목록에서 없앴어요`)},
  alShow(){D.fav.__alNo=[];alSt()},
  alFind(b){ALF=ALF===b.dataset.q?'':b.dataset.q;alKeep(render);const i=$('#alQ');if(i)i.focus({preventScroll:true})},
  alBack(b){const n=alUndo(b.dataset.q);alSt();toast(`기록 ${n}개를 원래 이름으로 되돌렸어요`)}});
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='alQ')return;const q=e.target.value.trim().toLowerCase(),r=$('#alR');if(r)r.innerHTML=alRes(q)});
// 한 번 이은 줄임말은 다음 수업에서도 저절로: 수업을 닫을 때 오늘 기록의 같은 줄임말을 바꿈
function alToday(s){const M=alMap();if(!s||s.date!==today())return 0;let n=0;(s.items||[]).forEach(i=>{const t=i.n&&!EXN[i.n]&&M[i.n];if(!t)return;const q=i.n,p=(D.fav.__alP||{})[q];i.n0=q;i.p0=i.p||'';i.n=t;if(p)i.p=p;n++;if(s.phn)Object.keys(s.phn).forEach(id=>{if(s.phn[id]===q)s.phn[id]=t})});return n}
{const _bk=PRO_ACT.back;PRO_ACT.back=function(){try{const s=curS();if(alToday(s)){dirty();save()}}catch(e){errLog&&errLog(e,'al')}return _bk.apply(this,arguments)}}
{const _ev=exViz;exViz=function(){const had=!!($('#main')||document).querySelector('.ptiles'),r=_ev.apply(this,arguments);try{const row=!had&&$('#main .mtiles');if(row&&!row.querySelector('[data-act=alO]')){const L=alList(),n=(L.B.length?1:0)+L.R.filter(o=>o.L.length).length;if(n||Object.keys(alMap()).length)row.insertAdjacentHTML('beforeend',`<button class="mtile" data-act="alO"><span class="mti">🔗</span>${n?`<b class="mtbd">${n}</b>`:''}<span class="mtl">이름 잇기</span></button>`)}}catch(e){errLog&&errLog(e,'alT')}return r}}

// EK: ✋ 운동 부위 직접 추가 — D.fav.__pt={부위이름:'w'(웜업·쿨다운)|'m'(본운동)|'wm'}. 운동DB 목록 자체는 안 건드려서 DB를 다시 붙여넣어도 남음
// '수기 릴리즈'는 늘 있는 부위. 부위 목록이 빠져도 그 부위의 운동이 남아 있으면 저절로 되살림
function ptIn(L,ex){const P={'수기 릴리즈':'w'};(ex||[]).forEach(e=>{if(e.p&&e.p!=='기타(직접입력)'&&!P[e.p]&&!(L.parts||[]).includes(e.p))P[e.p]='wm'});Object.assign(P,((D||{}).fav||{}).__pt);ptIn.p=P;const o=Object.assign({},L),K=Object.keys(P),put=(k,N)=>{const a=(o[k]||[]).slice(),n=N.filter(x=>!a.includes(x));if(!n.length)return;let i=a.lastIndexOf('볼 릴리즈 하체');if(k==='main'||i<0){i=a.indexOf('기타(직접입력)');i=i<0?a.length-1:i-1}a.splice(i+1,0,...n);o[k]=a};
  put('parts',K);put('wu',K.filter(k=>/w/.test(P[k])));put('main',K.filter(k=>/m/.test(P[k])));return o}
const ptOwn=()=>{DB();return ptIn.p||D.fav.__pt||{}};
let PTF=null;
const ptRel=()=>/릴리즈|수기|도수|마사지/.test(PTF.n);
// 볼 릴리즈에 있는 근육 이름을 그대로 빌려 씀
const ptMus=()=>uniq(DB().ex.filter(e=>/^볼 릴리즈/.test(e.p)&&!/[+(]|세트|경사/.test(e.n)).map(e=>e.n).concat(PTF&&PTF.n==='수기 릴리즈'?MRX:[]));
const ptNm=(n,p)=>(EXN[n]&&EXN[n].p!==p)||(/릴리즈/.test(p)&&!/릴리즈/.test(n))?n+' '+p.replace(/\(.*\)/,'').replace(/\s*(상체|하체)$/,'').trim():n;
const ptBtn=()=>{const n=PTF.pick.length+ptTyped().length;return (PTF.fix?'':'부위 만들기')+(n?(PTF.fix?'':' · ')+`운동 ${n}개 넣기`:PTF.fix?'넣을 운동을 골라 주세요':'')};
const ptTyped=()=>uniq(String(PTF.t||'').split(/[,\n]/).map(x=>x.trim()).filter(Boolean));
function ptHtml(){if(!PTF)return '';const has=!!Object.keys(ptOwn()).find(k=>k==='수기 릴리즈')||DB().lists.parts.includes('수기 릴리즈'),M=ptRel()?ptMus().filter(n=>!EX[PTF.n+'|'+ptNm(n,PTF.n)]):[],w=(k,t)=>`<button class="chip ${PTF.w.includes(k)?'on':''}" data-act="ptW" data-k="${k}">${t}</button>`;
  return `${PTF.fix?'':`<div class="card"><label for="ptN">부위 이름</label><input id="ptN" value="${h(PTF.n)}" placeholder="예: 수기 릴리즈" maxlength="20">${has||PTF.n?'':`<div class="chips" style="margin-top:8px"><button class="chip" data-act="ptEx" data-v="수기 릴리즈">✋ 수기 릴리즈</button></div>`}<label style="margin-top:12px;display:block">어디에서 고를까요?</label><div class="chips">${w('w','웜업·쿨다운')}${w('m','본운동')}</div></div>`}
  <div class="card"><label for="ptT">넣을 운동 <span class="sub">쉼표로 여러 개 · 나중에 넣어도 돼요</span></label><textarea id="ptT" rows="2" placeholder="예: 둔근, 발가락">${h(PTF.t)}</textarea>${M.length?`<div class="row" style="align-items:center;margin-top:12px"><span class="sub grow">볼 릴리즈에 있는 부위에서 고르기</span><button class="mini" data-act="ptAll">${PTF.pick.length>=M.length?'모두 빼기':'모두 고르기'}</button></div><div class="chips" style="margin-top:8px">${mrGrp(M,L=>L.map(n=>`<button class="chip ${PTF.pick.includes(n)?'on':''}" data-act="ptP" data-v="${h(n)}">${h(n)}</button>`).join(''))}</div>`:''}</div>
  <div style="position:sticky;bottom:0;padding:8px 0;background:var(--bg,#eef2f4)"><button class="btn w" id="ptB" data-act="ptGo">${h(ptBtn())}</button></div>`}
const ptRe=()=>{const m=$('#mb'),t=m.scrollTop;m.innerHTML=ptHtml();m.scrollTop=t};
document.addEventListener('input',e=>{if(!PTF||!e.target)return;if(e.target.id==='ptN')PTF.n=e.target.value;else if(e.target.id==='ptT')PTF.t=e.target.value;else return;const b=$('#ptB');if(b)b.textContent=ptBtn()});
document.addEventListener('change',e=>{if(PTF&&e.target&&e.target.id==='ptN')setTimeout(()=>{if(PTF&&$('#ptN')&&document.activeElement!==$('#ptB'))ptRe()},250)});
Object.assign(PRO_ACT,{
  ptO(b){const pk=PK&&MODAL?{pk:PK,t:MODAL.t}:null,fix=b.dataset.p||'';PTF={n:fix,fix,w:pk&&pk.pk.sec==='본운동'?'m':'w',t:'',pick:[],bk:pk};if(fix==='수기 릴리즈'&&!DB().ex.some(e=>e.p===fix)){const A=ptMus();PTF.pick=MRD.filter(n=>A.includes(n))}openM(fix?`${fix}에 운동 넣기`:'부위 추가',ptHtml)},
  ptEx(b){PTF.n=b.dataset.v;ptRe()},
  ptW(b){const k=b.dataset.k;PTF.w=PTF.w.includes(k)?PTF.w.replace(k,''):PTF.w+k;ptRe()},
  ptP(b){const v=b.dataset.v;PTF.pick=PTF.pick.includes(v)?PTF.pick.filter(x=>x!==v):PTF.pick.concat(v);b.classList.toggle('on');$('#ptB').textContent=ptBtn()},
  ptAll(){const M=ptMus().filter(n=>!EX[PTF.n+'|'+ptNm(n,PTF.n)]);PTF.pick=PTF.pick.length>=M.length?[]:M;ptRe()},
  ptGo(){const F=PTF,p=F.n.trim().replace(/\|/g,' ');if(!p){toast('부위 이름을 적어 주세요');return}if(!F.fix&&DB().lists.parts.includes(p)){toast('이미 있는 부위예요');return}if(!F.fix&&!F.w){toast('어디에서 고를지 하나는 눌러 주세요');return}
    const L=F.pick.map(n=>[n,1]).concat(ptTyped().map(n=>[n,0]));if(F.fix&&!L.length){toast('넣을 운동을 고르거나 적어 주세요');return}
    if(!F.fix){D.fav.__pt=Object.assign({},ptOwn(),{[p]:F.w});reindex()}let c=0;
    L.forEach(([n0,b])=>{const n=ptNm(n0.replace(/\|/g,' '),p);if(EXN[n])return;const src=b?EXN[n0]:null;exQAddTo(n,p);c++;if(src){const e=ownDb().ex.find(x=>x.p===p&&x.n===n);if(e){e.x=(src.x||[]).slice();e.t=(src.t||[]).slice();e.w=/볼/.test(src.w||'')?'':src.w||''}}if(p==='수기 릴리즈'){const e=ownDb().ex.find(x=>x.p===p&&x.n===n),w=MRW.find(x=>x[0].test(n0));if(e&&w)e.w=w[1]}});
    reindex();dirty();save();PTF=null;const k=F.bk;if(k){PK=k.pk;PK.p=p;PK.q='';openM(k.t,pkHtml)}else{(D.ui.ex=D.ui.ex||{}).p=p;closeM();render()}
    toast(F.fix?`${p}에 운동 ${c}개를 넣었어요`:`「${p}」 부위를 만들었어요${c?` · 운동 ${c}개`:''}`)},
  ptDel(b){const p=b.dataset.p,n=ownDb().ex.filter(e=>e.p===p).length;if(!(p in ptOwn()))return;if(n){alert(`「${p}」에 운동 ${n}개가 들어 있어요.\n먼저 그 운동들을 다른 부위로 옮기거나 지워 주세요.`);return}if(!confirm(`「${p}」 부위를 지울까요?`))return;GOX.add('p'+p);const o=Object.assign({},ptOwn());delete o[p];D.fav.__pt=o;if(D.ui.ex)D.ui.ex.p='';reindex();dirty();save();render();toast('부위를 지웠어요')}});
{const _cm=closeM;closeM=function(){PTF=null;return _cm.apply(this,arguments)}}
{const _pk=pkHtml;pkHtml=function(){let r=_pk.apply(this,arguments);try{const i=r.indexOf('</div><div id="pkl">');if(i>0)r=r.slice(0,i)+`<button class="chip" style="border-style:dashed" data-act="ptO">＋ 부위</button>`+r.slice(i)}catch(e){}return r}}
{const _ev=exViz;exViz=function(){const had=!!($('#main')||document).querySelector('.ptiles'),r=_ev.apply(this,arguments);try{const g=!had&&$('#main .ptiles');if(g){g.insertAdjacentHTML('beforeend',`<button class="ptile" style="box-shadow:none;background:transparent;border:1.5px dashed var(--ln,#cbd5e1)" data-act="ptO"><span class="mti">＋</span><span class="ptl">부위 추가</span></button>`);const p=(D.ui.ex||{}).p;if(p&&p in ptOwn())g.insertAdjacentHTML('afterend',`<div class="row" style="gap:8px;margin:0 0 12px"><button class="btn s grow" data-act="ptO" data-p="${h(p)}">＋ ${h(p)}에 운동 넣기</button>${p==='수기 릴리즈'?'':`<button class="btn s o" data-act="ptDel" data-p="${h(p)}">부위 지우기</button>`}</div>`)}}catch(e){errLog&&errLog(e,'pt')}return r}}
reindex();

// EL: ✋ 수기 릴리즈 — 카드 여러 장 대신 한 칸에서 톡톡 · 회원에게는 한 줄로 묶어서
const hdIs=i=>!!i&&!!i.n&&/수기/.test(i.p||''),hdNm=n=>String(n).replace(/\s*수기 ?(릴리즈)?$/,'')||n;
const hdOf=(s,sec)=>uniq((s.items||[]).filter(i=>hdIs(i)&&i.done!=='✕'&&(!sec||i.sec===sec)).map(i=>hdNm(i.n)));
function hdPack(L){const o=[],G={};L.forEach(i=>{if(!hdIs(i)||(i.s||i.sec)==='홈과제'){o.push(i);return}if(i.done==='✕')return;const k=i.s||i.sec;let g=G[k];if(!g){g=G[k]={p:'',n:'수기 릴리즈',_l:[],cue:'직접 풀어 드린 곳이에요'};if(i.s)g.s=i.s;else g.sec=i.sec;o.push(g)}const x=hdNm(i.n);if(!g._l.includes(x))g._l.push(x);g._rx=g._l.join(' · ')});return o}
const HDMAX=8;
function hdPool(s){const c={};let last=[];sessAsc(s.mid).filter(x=>x.id!==s.id&&x.date<=s.date).forEach((x,k)=>{const L=uniq(x.items.filter(hdIs).map(i=>i.n));if(L.length)last=L;L.forEach(n=>{c[n]=(c[n]||0)+1000+k})});
  D.sessions.slice(-200).forEach(x=>x.items.forEach(i=>{if(hdIs(i)&&x.mid!==s.mid)c[i.n]=(c[i.n]||0)+1}));const E=DB().ex.filter(hdIs).map(e=>e.n);
  return {last:last.filter(n=>E.includes(n)),all:uniq(E).map((n,i)=>[n,c[n]||0,i]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]).map(x=>x[0])}}
function hdCut(s){if(!DB().ex.some(hdIs)&&!s.items.some(hdIs))return;['es_0','es_2'].forEach(k=>{const e=$('#'+k),sec=SECS[k.slice(3)];if(!e)return;const T=s.items.filter(i=>i.sec===sec),H=T.filter(hdIs);if(sec!=='웜업'&&!H.length)return;
  const C=[];let el=e.nextElementSibling;while(el&&!/^es_/.test(el.id)&&el.id!=='qend'){if(el.classList.contains('it'))C.push(el);el=el.nextElementSibling}
  if(!QN.hd)T.forEach((it,j)=>{if(hdIs(it)&&C[j]){C[j].style.display='none';C[j].classList.remove('it');C[j].classList.add('hdc')}});
  if(H.length&&H.length===T.filter(i=>i.n).length&&!QN.hd){const b=e.querySelector('[data-act=qWu],[data-act=doneAll]');if(b)b.style.display='none'}
  const P=hdPool(s),on=H.map(i=>i.n),m=mem(s.mid),op=(QN.hdA||{})[k],L=uniq((op?P.all:P.all.slice(0,HDMAX)).concat(on)),more=P.all.length-HDMAX,ls=P.last.filter(n=>!on.includes(n));
  e.insertAdjacentHTML('afterend',`<div class="card hdb"><div class="row" style="align-items:center;flex-wrap:nowrap"><div class="nm grow" style="font-size:15px">✋ 풀어 준 곳${on.length?` <span class="sub">${on.length}곳</span>`:''}</div>${!on.length&&ls.length?`<button class="btn s" data-act="hdLast" data-sec="${sec}">지난번처럼</button>`:''}${on.length?`<button class="mini" data-act="hdMemo">${QN.hd?'▴ 접기':'✏ 메모'}</button>`:''}</div>${!on.length&&ls.length?`<div class="sub" style="margin-top:2px">지난번 ${h(ls.slice(0,5).map(hdNm).join(' · '))}${ls.length>5?` 외 ${ls.length-5}곳`:''}</div>`:''}<div class="chips" style="margin-top:8px">${L.map(n=>{const c=EXN[n]&&hits(EXN[n],m).length;return `<button class="chip${on.includes(n)?' on':''}" data-act="hdT" data-sec="${sec}" data-n="${h(n)}" aria-pressed="${on.includes(n)}">${c?'⚠ ':''}${h(hdNm(n))}</button>`}).join('')}${more>0?`<button class="chip" style="border-style:dashed" data-act="hdAll" data-k="${k}">${op?'▴ 접기':`▾ ${more}곳 더`}</button>`:''}</div></div>`)})}
function hdPut(s,sec,n){const e=EXN[n];if(!e)return;let at=0;s.items.forEach((i,j)=>{if(SECS.indexOf(i.sec)<=SECS.indexOf(sec))at=j+1});const it=newItem(sec,e.p,e.n);it.done='✔';s.items.splice(at,0,it)}
const hdEnd=()=>{const y=scrollY;try{dirty()}catch(e){}save();render();scrollTo(0,y)};
Object.assign(PRO_ACT,{
  hdT(b){const s=curS(),n=b.dataset.n,sec=b.dataset.sec;if(!s)return;const O=s.items.filter(i=>i.sec===sec&&hdIs(i)&&i.n===n);if(O.length){if(O.some(i=>!nE(i.memo))&&!confirm(`${hdNm(n)}에 적은 메모도 같이 지워져요. 뺄까요?`))return;s.items=s.items.filter(i=>!O.includes(i))}else hdPut(s,sec,n);hdEnd()},
  hdLast(b){const s=curS();if(!s)return;const L=hdPool(s).last;L.forEach(n=>{if(!s.items.some(i=>i.sec===b.dataset.sec&&i.n===n))hdPut(s,b.dataset.sec,n)});hdEnd();toast(`지난번처럼 ${L.length}곳을 적었어요`)},
  hdAll(b){QN.hdA=Object.assign({},QN.hdA,{[b.dataset.k]:!(QN.hdA||{})[b.dataset.k]});const y=scrollY;render();scrollTo(0,y)},
  hdMemo(){QN.hd=!QN.hd;const s=curS();if(QN.hd&&s){s.items.filter(hdIs).forEach(i=>{WXC.delete(i);WXO.add(i)});QN.wu.es_0=true}render()}});

// EM: 새 운동 대기열 정리 — 할 일이 있는 것만 셈. 손으로 적은 이름은 [이름 잇기] 한 곳에서, 묶음(A+B)은 저절로 이어지니 접어 둠
let setQ=()=>[];
{const _qu=queue;setQ=()=>_qu().filter(x=>!x.mq&&!EXQ().includes(x.n)&&!alNo().includes(x.n)&&exVir(x.n)).sort((a,b)=>b.c-a.c);queue=function(){return _qu.apply(this,arguments).filter(x=>x.mq||EXQ().includes(x.n))}}
let SQO=false;
{const _ev=exViz;exViz=function(){const had=!!($('#main')||document).querySelector('.ptiles'),r=_ev.apply(this,arguments);try{const c=!had&&[...document.querySelectorAll('#main>.card,#main>.exqc')].find(e=>/신규 운동 대기열/.test((e.querySelector('.nm')||{}).textContent||''));if(!c)return r;
  const n=queue().length,nm=c.querySelector('.nm');nm.innerHTML=`➕ 새 운동 넣기${n?` <span class="sub">부위를 안 정한 운동 ${n}개</span>`:''}`;const nt=c.querySelector(':scope>.note');if(nt)nt.style.display='none';
  const S=setQ();if(S.length){const G=S.filter(x=>setGuess(x.n)),O=S.filter(x=>!setGuess(x.n));c.insertAdjacentHTML('beforeend',`<details class="setq" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--ln)"${SQO?' open':''}><summary style="font-weight:700">📦 묶어서 적은 운동 <span class="sub">${S.length}개 · 안 넣어도 돼요</span></summary><div class="sub" style="margin:6px 0 8px">주의점은 저절로 보여요. <b>자주 하는 묶음만</b> 누르면 운동 고르기 목록에 들어가요.</div><div class="chips">${G.map(x=>`<button class="chip" data-act="sqAdd" data-n="${h(x.n)}">＋ ${h(x.n.replace(/\+/g,' + '))}${x.c>1?` <span class="sub">${x.c}번</span>`:''}</button>`).join('')}</div>${O.length?`<div class="sub" style="margin-top:8px">그 밖에: ${h(O.map(x=>x.n).join(' · '))}</div>`:''}<div class="row" style="gap:6px;margin-top:10px">${G.length>1?`<button class="btn s o grow" data-act="exSetAll">${G.length}개 모두 넣기</button>`:''}<button class="btn s o grow" data-act="sqHide">✕ 모두 없애기</button></div></details>`);
    c.querySelector('.setq').addEventListener('toggle',e=>{SQO=e.target.open})}}catch(e){errLog&&errLog(e,'sq')}return r}}
const sqKeep=()=>{const y=scrollY;dirty();save();render();scrollTo(0,y)};
Object.assign(PRO_ACT,{
  sqAdd(b){const n=b.dataset.n,p=setGuess(n);if(!p)return;exQAddTo(n,p);sqKeep();toast(`「${n}」을(를) ${pLab(p)}에 넣었어요`)},
  sqHide(){const L=setQ().map(x=>x.n);if(!L.length||!confirm(`${L.length}개를 이 목록에서 없앨까요?\n지난 수업 기록은 지워지지 않아요.`))return;D.fav.__alNo=uniq(alNo().concat(L));sqKeep();toast('목록에서 없앴어요. 수업 기록은 그대로예요')}});

// EN: ⚡ 3분 재평가 — 41개 칸 대신 이 회원에게 맞는 것만. 기존 재평가 칸(cols)에 그대로 저장
const RQEV={};EV.forEach(e=>{RQEV[e.k]=e});
const RQA=[[/목|어깨|팔|손목/,['b1_1','b0_1','b2_2'],[0,1]],[/허리|골반|엉덩|고관절/,['b6_1','b5_1','m3'],[6,7]],[/무릎|발|종아리/,['b8_0','b9_2','m1'],[6,7]]];
const rqG=k=>/^m\d_[lr]$/.test(k)&&k[1]!=='2'?k.slice(0,2):k,rqK=g=>/^m\d$/.test(g)?[g+'_l',g+'_r']:[g];
const rqCol=m=>(m.reval&&m.reval.cols||[]).find(c=>c&&c.date===today()&&(!nE(c.nrs)||Object.values(c.f||{}).some(Boolean)||Object.values(c.meas||{}).some(x=>!nE(x))));
let RQ=null;
function rqPlan(m){const r=rv(m),f=cf(m),K=[],put=k=>{const g=rqG(k);if(RQEV[rqK(g)[0]]&&!K.includes(g))K.push(g)},N=[],pn=i=>{i=+i;if(!N.includes(i))N.push(i)};
  const P=rvOrd(r.cols);P.slice().reverse().forEach(c=>{Object.keys(c.f||{}).forEach(k=>{if(c.f[k])put(k)});Object.keys(c.meas||{}).forEach(i=>{if(!nE(c.meas[i]))pn(i)})});const re=K.length;
  EV.forEach(e=>{if(f[e.k]&&f[e.k]!==e.n)put(e.k)});Object.keys(r.m0||{}).forEach(i=>{if(!nE(r.m0[i]))pn(i)});
  const pa=[...(m.body||[]),...(m.caut||[]),...sessAsc(m.id).slice(-12).map(s=>s.pa||''),String(f.q0||'')].join(' '),A=RQA.map((x,i)=>[(pa.match(new RegExp(x[0].source,'g'))||[]).length,i]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).map(x=>RQA[x[1]]);
  if(!K.length){const D0=A.length?A[0][1]:m.goal==='다이어트'?['b6_1','m1']:['b1_1','b6_1','m1'];D0.forEach(put);if(A[1])put(A[1][1][0])}
  if(!N.length)(m.goal==='다이어트'?[9,12]:A.length?A[0][2]:[6,7]).forEach(pn);
  return {K:K.slice(0,Math.max(4,re)),N:N.slice(0,4)}}
function rqSlot(m){const C=rv(m).cols,t=C.findIndex(c=>c.date===today());if(t>=0)return t;const n=sessAsc(m.id).length,e=c=>!c.date&&nE(c.nrs)&&!Object.values(c.f||{}).some(Boolean)&&!Object.values(c.meas||{}).some(x=>!nE(x));let i=Math.max(0,Math.min(3,Math.floor(n/10)-1));while(i<4&&!e(C[i]))i++;return i<4?i:C.findIndex(e)}
const rqC=()=>rv(mem(RQ.id)).cols[RQ.i];
function rqPrev(m,k){const L=rvOrd(rv(m).cols).filter(c=>c.date!==today()).map(c=>(c.f||{})[k]).filter(Boolean);return cf(m)[k]||L[0]||''}
function rqSet(f){const c=rqC();c.f=c.f||{};c.meas=c.meas||{};f(c);const has=!nE(c.nrs)||Object.values(c.f).some(Boolean)||Object.values(c.meas).some(x=>!nE(x));c.date=has?today():'';try{dirty()}catch(e){}save()}
const rqLb=e=>e.l.replace(/^동작 · /,'').replace(/ — (좌|우)$/,'');
function rqHtml(){if(!RQ)return '';const m=mem(RQ.id),c=rqC(),cons=consentNo(m);if(RQ.end)return rqEnd(m,c);
  const q=g=>{const E=rqK(g).map(k=>RQEV[k]),two=E.length>1;return `<div class="card"><div class="nm" style="font-size:15px">${h(rqLb(E[0]))}</div>${E.map((e,j)=>{const p=rqPrev(m,e.k),v=(c.f||{})[e.k];return `${two||p?`<div class="sub" style="margin-top:6px">${two?`<b>${j?'우':'좌'}</b>`:''}${p?`${two?' · ':''}처음 ${h(p)}`:''}</div>`:''}<div class="chips" style="margin-top:6px">${e.o.map(o=>`<button class="chip${v===o?' on':''}" data-act="rqV" data-k="${e.k}" data-v="${h(o)}">${h(o)}</button>`).join('')}</div>${p&&!v&&e.o.includes(p)?`<button class="mini" style="margin-top:6px" data-act="rqV" data-k="${e.k}" data-v="${h(p)}">＝ 처음과 같아요</button>`:''}`}).join('')}</div>`};
  return `<div class="sub" style="margin-bottom:8px">누르는 대로 저장돼요. 모르는 건 비워 두세요.</div>
  <div class="card"><div class="nm" style="font-size:15px">지금 불편한 정도는요? <span class="sub">0 없음 · 10 참기 어려움</span></div><div class="nrs" style="margin-top:8px">${[...Array(11)].map((_,i)=>`<button data-act="rqN" data-v="${i}" class="${String(c.nrs)===String(i)?'on':''}">${i}</button>`).join('')}</div>${RQ.pre!=null&&nE(c.nrs)?`<button class="chip" style="margin-top:8px" data-act="rqN" data-v="${RQ.pre}">오늘 수업에 적은 ${RQ.pre}점 그대로</button>`:''}</div>
  ${RQ.K.map(q).join('')}
  <div class="card"><select id="rqAdd" aria-label="다른 항목 더 보기"><option value="">＋ 다른 항목 더 보기</option>${uniq(EV.map(e=>rqG(e.k))).filter(g=>!RQ.K.includes(g)).map(g=>`<option value="${g}">${h(rqLb(RQEV[rqK(g)[0]]))}</option>`).join('')}</select></div>
  <div class="card"><div class="nm" style="font-size:15px">숫자로 재기 <span class="sub">안 재도 돼요</span></div><div class="grid g2" style="margin-top:8px">${RQ.N.map(i=>{const a=measRow(m,i),p=[a.vals[0]].concat(rvOrd(rv(m).cols).filter(x=>x.date!==today()).map(x=>num((x.meas||{})[i]))).filter(v=>v!=null)[0];return `<div class="fld"><label for="rqM${i}">${h(MEAS[i])}${p!=null?` <span class="sub">처음 ${fmt(p)}</span>`:''}</label><input id="rqM${i}" data-rqm="${i}" inputmode="decimal" value="${h((c.meas||{})[i]??'')}"></div>`}).join('')}</div></div>
  ${cons?'':`<button class="btn o w" style="margin-top:2px" data-act="revCam" data-id="${m.id}">📷 ${mph(m).card.length||mph(m).rv.length?'처음과 같은 자세로 찍기':'기준이 될 첫 사진 찍기'}</button>`}<button class="btn w" style="margin-top:8px" data-act="rqEnd">다 적었어요</button>`}
function rqEnd(m,c){const now=k=>(c.f||{})[k],R=revCmp(m).rows.filter(x=>now(x.k)&&x.v),up=R.filter(x=>x.j==='up'),dn=R.filter(x=>x.j==='down'),st=R.filter(x=>x.j==='same'||x.j==='chg'),nn=EV.filter(e=>now(e.k)&&!R.some(x=>x.k===e.k)),n0=[num(cf(m).q3)].concat(rvOrd(rv(m).cols).filter(x=>x.date!==today()).map(x=>num(x.nrs))).filter(v=>v!=null)[0],n1=num(c.nrs),M=MEAS.map((l,i)=>({l,i,r:measRow(m,i)})).filter(x=>!nE((c.meas||{})[x.i])&&x.r.i!=null&&x.r.l!=null&&x.r.i!==x.r.l),dir=x=>x.i===9?(m.goal==='다이어트'?-1:0):MDIR[x.i],good=x=>(x.r.l-x.r.i)*dir(x)>0,bad=x=>(x.r.l-x.r.i)*dir(x)<0,ln=(a,b)=>`<div class="kv"><span>${h(a)}</span><b>${b}</b></div>`,mt=x=>ln(x.l,`${fmt(x.r.i)} → ${fmt(x.r.l)}`),pt=x=>ln(x.l,`${h(x.i)} → ${h(x.v)}`);
  const U=(n0!=null&&n1!=null&&n1<n0?ln('불편감 점수',`${n0} → ${n1}`):'')+up.map(pt).join('')+M.filter(good).map(mt).join(''),W=(n0!=null&&n1!=null&&n1>n0?ln('불편감 점수',`${n0} → ${n1}`):'')+dn.map(pt).join('')+M.filter(bad).map(mt).join(''),S=st.map(x=>x.j==='same'?ln(x.l,h(x.v)+' 그대로'):pt(x)).join('')+M.filter(x=>!good(x)&&!bad(x)).map(mt).join('');
  return `<div class="bx g" style="margin-bottom:10px">✅ 재평가를 저장했어요</div>${U?`<div class="card"><div class="nm">▲ 좋아진 것</div>${U}</div>`:''}${W?`<div class="card"><div class="nm">🔒 나만 보기 <span class="sub">처음보다 아쉬운 것</span></div>${W}<div class="sub" style="margin-top:6px">다음 수업에서 더 볼 부분이에요. 보내는 이미지에는 안 들어가요.</div></div>`:''}${S?`<div class="card"><div class="nm">그대로이거나 모양이 달라진 것</div>${S}</div>`:''}${rqAuto(m)}${nn.length||n0==null&&n1!=null?`<div class="card"><div class="nm">📌 오늘이 기준이 된 것 <span class="sub">${nn.length+(n0==null&&n1!=null?1:0)}가지</span></div>${n0==null&&n1!=null?ln('불편감 점수',n1+'점'):''}${nn.map(e=>ln(e.l,h(now(e.k)))).join('')}<div class="sub" style="margin-top:6px">다음 재평가 때 이것만 다시 물어보고 비교해 드려요.</div></div>`:''}
  <button class="btn w" data-act="rviOpen" data-id="${m.id}">📄 결과 한 장 만들기</button><button class="btn o w" style="margin-top:8px" data-act="rqBack">✏ 고치기</button><button class="btn o w" style="margin-top:8px" data-act="mclose">닫기</button>`}
const rqRe=()=>alKeep(()=>{$('#mb').innerHTML=rqHtml()});
Object.assign(PRO_ACT,{
  rqO(b){const m=mem(b.dataset.id);if(!m)return;const i=rqSlot(m);if(i<0){toast('재평가 칸 4개가 모두 차 있어요. [표로 자세히 적기]에서 오래된 칸을 고쳐 써 주세요.');return}const s=D.sessions.find(x=>x.mid===m.id&&x.date===today());RQ=Object.assign({id:m.id,i,end:0,pre:s?nPre(s):null},rqPlan(m));openM('⚡ 3분 재평가 · '+m.name,rqHtml)},
  rqN(b){rqSet(c=>{c.nrs=String(c.nrs)===b.dataset.v?'':b.dataset.v});rqRe()},
  rqV(b){rqSet(c=>{const k=b.dataset.k,v=b.dataset.v;if(c.f[k]===v)delete c.f[k];else c.f[k]=v});rqRe()},
  rqEnd(){if(!rqCol(mem(RQ.id))){toast('하나만이라도 눌러 주세요');return}RQ.end=1;$('#mb').innerHTML=rqHtml();$('#mb').scrollTop=0;render()},
  rqBack(){RQ.end=0;$('#mb').innerHTML=rqHtml();$('#mb').scrollTop=0},
  rqLater(b){const m=mem(b.dataset.id);if(!m)return;m.revSkip=today();try{dirty()}catch(e){}save();render();toast('2주 동안 안 보여 드릴게요')}});
document.addEventListener('input',e=>{const i=RQ&&e.target&&e.target.dataset&&e.target.dataset.rqm;if(i==null||i===false)return;const v=e.target.value.trim().replace(',','.');rqSet(c=>{if(v===''||num(v)==null)delete c.meas[i];else c.meas[i]=v})});
document.addEventListener('change',e=>{if(!RQ||!e.target||e.target.id!=='rqAdd'||!e.target.value)return;RQ.K.push(e.target.value);rqRe()});
{const _cm=closeM;closeM=function(){RQ=null;return _cm.apply(this,arguments)}}
// 수업 기록 화면: 재평가할 때가 된 회원만 한 줄로 조용히
{const _qv=qView;qView=function(s){const r=_qv.apply(this,arguments);try{const q=$('#qmore'),m=mem(s.mid);if(q&&m&&s.date===today()&&!$('#rqln')){const c=rqCol(m),A=c?null:revAll();if(!c&&A.near.concat(A.wait).some(x=>x.m.id===m.id))q.insertAdjacentHTML('beforebegin',`<div class="row" id="rqln" style="align-items:center;gap:6px;margin:0 0 10px;flex-wrap:nowrap"><button class="btn s o grow" data-act="rqO" data-id="${m.id}">📐 재평가할 때예요 · 3분</button><button class="mini" data-act="rqLater" data-id="${m.id}">다음에</button></div>`)}}catch(e){errLog&&errLog(e,'rq')}return r}}

// EO: 🛟 없어진 기록 — 마지막으로 본 내용과 견줘 지우기 버튼 없이 없어진 것을 이 기기 IndexedDB(nbf_gone)에 30일 보관. 밖으로 보내지 않음
const goDb=(()=>{let p;const op=()=>p||(p=new Promise((ok,no)=>{const q=indexedDB.open('nbf_gone',1);q.onupgradeneeded=()=>q.result.createObjectStore('g');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)}));const tx=(m,f)=>op().then(d=>new Promise((ok,no)=>{const t=d.transaction('g',m),q=f(t.objectStore('g'));t.oncomplete=()=>ok(q&&q.result);t.onerror=()=>no(t.error)}));
  return {get:k=>tx('readonly',o=>o.get(k)),put:(k,v)=>tx('readwrite',o=>o.put(v,k)),
    // 읽고 고쳐 쓰기를 한 번에 (창이 두 개여도 서로 덮지 않게)
    up:(k,f)=>op().then(d=>new Promise((ok,no)=>{const t=d.transaction('g','readwrite'),o=t.objectStore('g'),q=o.get(k);let v;q.onsuccess=()=>{v=f(q.result);o.put(v,k)};t.oncomplete=()=>ok(v);t.onerror=()=>no(t.error)}))}})();
let GOL=[],goT=0,goQ=Promise.resolve();
function goCur(){const o={};D.members.forEach(m=>{o['m'+m.id]=m});D.sessions.forEach(s=>{o['s'+s.id]=s});Object.keys((D.fav||{}).__pt||{}).forEach(k=>{o['p'+k]=D.fav.__pt[k]});((D.db||{}).ex||[]).forEach(e=>{o['x'+e.p+'|'+e.n]=e});return o}
const goFull=s=>!!((s.items||[]).length||(s.hw||[]).length||(s.ph||[]).length||s.note||s.pre||s.tnx||s.good||s.say);
function goScan(){goQ=goQ.then(async()=>{const c=goCur(),L=await goDb.get('last'),T=TRASH(),ts=new Set();T.forEach(x=>{if(x.k==='s')ts.add('s'+x.s.id);else{ts.add('m'+x.m.id);x.ss.forEach(y=>ts.add('s'+y.id))}});
  let N=[];if(L)Object.keys(L).forEach(k=>{if(k in c||GOX.has(k)||ts.has(k))return;const v=L[k];if(k[0]==='s'&&!goFull(v))return;const e={k,v,at:Date.now()};if(k[0]==='s')e.nm=(mem(v.mid)||L['m'+v.mid]||{}).name||'';N.push(e)});
  GOL=await goDb.up('gone',g=>{const nk=new Set(N.map(x=>x.k));return (g||[]).filter(x=>Date.now()-x.at<30*864e5&&!nk.has(x.k)).concat(N).slice(-800)});
  await goDb.put('last',JSON.parse(JSON.stringify(c)));if(N.length&&!MODAL&&!mgTyping()&&D.ui.tab==='cls'&&!D.ui.sid)render()}).catch(e=>{errLog&&errLog(e,'gone')});return goQ}
const goSoon=t=>{clearTimeout(goT);goT=setTimeout(goScan,t)};
// 없어진 것 = 보관된 것 중 지금도 없는 것
function goList(){const c=goCur();return GOL.filter(x=>!(x.k in c)).sort((a,b)=>b.at-a.at)}
const goBig=()=>goList().filter(x=>/^[smp]/.test(x.k)&&!x.ok&&Date.now()-x.at<7*864e5);
const goNm=x=>{const v=x.v,k=x.k[0];return k==='s'?[`${h(x.nm||'회원')} · ${md(v.date)} 수업`,(v.items||[]).slice(0,3).map(i=>h(i.n)).join(', ')+((v.items||[]).length>3?` 외 ${v.items.length-3}개`:'')]:k==='m'?[`👤 ${h(v.name)} 회원`,'수업 기록도 없어졌으면 같이 되살려요']:k==='p'?[`부위 「${h(x.k.slice(1))}」`,'']:[`운동 「${h(v.n)}」`,h(v.p||'')]};
function goHtml(){const L=goList();if(!L.length)return '<div class="empty" style="padding:28px 0">없어진 기록이 없어요 👍</div><div class="note">2026년 12월 27일 업데이트 뒤에 이 기기에서 없어진 것만 찾을 수 있어요. [삭제]로 직접 지운 것은 「🗑 최근 삭제한 기록」에 있어요.</div>';
  const G=[];L.forEach(x=>{const g=G[G.length-1];if(g&&g[0].at-x.at<60000)g.push(x);else G.push([x])});
  return `<div class="sub" style="margin-bottom:8px">다른 기기에서 일부러 지운 것도 같이 나와요. 이름과 날짜를 보고 고르세요.</div>${G.map(g=>{const d=new Date(g[0].at);return `<div class="card"><div class="row" style="align-items:center;gap:8px;flex-wrap:nowrap"><div class="nm grow" style="font-size:15px">${d.getMonth()+1}/${d.getDate()} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')} <span class="sub">${g.length}개</span></div>${g.length>1?`<button class="mini" data-act="goAll" data-a="${g[g.length-1].at}" data-b="${g[0].at}">모두 되살리기</button>`:''}</div>${g.slice(0,60).map(x=>{const [a,b]=goNm(x);return `<div class="li" style="cursor:default"><div class="grow"><div class="nm" style="font-size:14px">${a}</div>${b?`<div class="sub">${b}</div>`:''}</div><button class="mini" data-act="goRe" data-k="${h(x.k)}">되살리기</button></div>`}).join('')}${g.length>60?`<div class="sub">그 밖에 ${g.length-60}개</div>`:''}</div>`}).join('')}`}
async function goBack(X){const have=new Set(await IDB.keys().catch(()=>[])),L=goList(),ks=new Set();X.forEach(x=>{ks.add(x.k);if(x.k[0]==='m')L.forEach(y=>{if(y.k[0]==='s'&&y.v.mid===x.v.id)ks.add(y.k)});if(x.k[0]==='s'&&!mem(x.v.mid)){const y=L.find(z=>z.k==='m'+x.v.mid);if(y)ks.add(y.k)}});
  const c=goCur(),cp=v=>JSON.parse(JSON.stringify(v));let n=0,no=0;
  L.filter(x=>ks.has(x.k)&&!(x.k in c)).sort((a,b)=>a.k[0]==='m'?-1:b.k[0]==='m'?1:0).forEach(x=>{const v=cp(x.v),k=x.k[0];
    if(k==='m'){if(v.ph)Object.keys(v.ph).forEach(t=>{if(Array.isArray(v.ph[t]))v.ph[t]=v.ph[t].filter(i=>have.has(i))});D.members.push(v)}
    else if(k==='s'){if(!mem(v.mid)){no++;return}v.ph=(v.ph||[]).filter(i=>have.has(i));D.sessions.push(v)}
    else if(k==='p')D.fav.__pt=Object.assign({},D.fav.__pt,{[x.k.slice(1)]:v});else ownDb().ex.push(v);GOX.delete(x.k);n++});
  for(const k in LC)delete LC[k];reindex();try{dirty()}catch(e){}save();render();alKeep(()=>{$('#mb').innerHTML=goHtml()});toast(no?`${n}개 되살렸어요 · 회원이 없는 수업 ${no}개는 못 했어요`:`${n}개 되살렸어요`)}
Object.assign(PRO_ACT,{
  async goO(){openM('🛟 없어진 기록',()=>'<div class="empty">찾는 중…</div>');await goScan();$('#mb').innerHTML=goHtml();const ks=new Set(goBig().map(x=>x.k));if(ks.size){GOL=await goDb.up('gone',g=>(g||[]).map(x=>ks.has(x.k)?Object.assign(x,{ok:1}):x)).catch(()=>GOL)}},
  goRe(b){const x=goList().find(y=>y.k===b.dataset.k);if(x)goBack([x])},
  goAll(b){const L=goList().filter(x=>x.at>=+b.dataset.a&&x.at<=+b.dataset.b);if(L.length&&confirm(`${L.length}개를 모두 되살릴까요?`))goBack(L)}});
{const _tc=trashCard;trashCard=function(){const t=_tc.apply(this,arguments).replace(/^<details class="card"><summary class="nm">([\s\S]*?)<\/summary>([\s\S]*)<\/details>$/,'<div class="card"><div class="nm">$1</div><details><summary class="sub" style="padding:6px 0">펼쳐 보기</summary>$2</details></div>');return `<div class="card"><div class="nm">🛟 없어진 기록</div><div class="sub" style="margin:4px 0 8px">안 지웠는데 안 보이는 수업·회원·부위·운동을 찾아 되살려요.</div><button class="btn o w" data-act="goO">🛟 없어진 기록 찾기</button></div>`+t}}
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const L=goBig();if(L.length)r=hmAdd(r,`<div class="hmt" data-act="goO">🛟 없어진 기록 ${L.length}개 <span class="sub">확인 ›</span></div>`)}catch(e){errLog&&errLog(e,'gone')}return r}}
{const _sv=lsPut;lsPut=function(){const r=_sv.apply(this,arguments);goSoon(8000);return r}}
goSoon(4000);

// EP: 📌 다음 수업에 할 것 — 오늘 기록에서 후보를 골라 한 번에 적고(s.tnx), 다음 수업 때 체크 목록으로. 체크는 s.tnk={글:1}
const tnCl=t=>String(t).replace(/\s*\/\s*/g,'·').replace(/,\s*/g,' ').trim();
const tnPv=s=>{const a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id);return i>0?a[i-1]:null};
// 했음: 직접 누른 것 > 기록에서 확인된 것 (그 운동을 했고, 무게가 적혀 있으면 그 무게로 했을 때)
function tnOn(s,t){const k=s.tnk||{};if(t in k)return !!k[t];const pt=t.match(/^(.+?) 넣기 \(/);if(pt)return qMain(s).some(i=>i.p===pt[1]&&qDone(s,i));return qMain(s).some(i=>{if(!qDone(s,i)||!t.startsWith(i.n+' '))return false;const r=t.slice(i.n.length),du=tnDuo(s,i,r);if(du!=null)return du;const g=r.match(/(\d+(?:\.\d+)?)kg/),c=r.match(/(\d+)회/),v=kgNum(i);if(g&&(v==null||(isAst(i.n)?v>+g[1]:v<+g[1])))return false;if(/마지막 세트/.test(r)&&c&&!((lrOf(i)||num(i.reps)||0)>=+c[1]))return false;if(/올리기|이어서|넣기/.test(r)||g)return true;return false})}
function tnAuto(s){const m=mem(s.mid);if(!m)return [];const o=[],put=t=>{t=tnCl(t);if(t&&!o.includes(t))o.push(t)},M=qMain(s),pv=tnPv(s),p=nPre(s),q=painPv(s),sore=p!=null&&(p>=4||(q&&p-nPre(q)>=2));
  if(pv)txParts(pv.tnx).filter(t=>!tnOn(s,t)&&!TNXQ.includes(t)).slice(0,2).forEach(put);
  const dS=dpOf(s),dW=dS&&duoNames(m);if(dS)dS.forEach((v,j)=>{const H=dpHist(m,j,s.id),a=H[H.length-1],b=(s.pa2||{})[j?'b':'a'];if(v!=null&&(v>=4||(a&&a.one&&v-nPre(a)>=2)))put(`${dW[j]}님 ${b?txParts(b).slice(0,2).join('·')+' ':'불편한 곳 '}상태 먼저 확인`)});
  if(sore&&!dS)put(`${s.pa?txParts(s.pa).slice(0,2).join('·')+' ':'불편한 곳 '}상태 먼저 확인`);
  else{const N=new Set(M.filter(i=>qDone(s,i)).map(i=>i.n));stallTop(m).filter(x=>N.has(x.x.n)).slice(0,2).forEach(x=>put(`${x.x.n} ${x.p.t}`))}
  const has=n=>o.some(t=>t.startsWith(n+' '));if(M.some(i=>qDone(s,i)))M.filter(i=>!qDone(s,i)&&!has(i.n)).slice(0,1).forEach(i=>put(`${i.n} 이어서 하기`));
  const B={};sessAsc(m.id).forEach(z=>{const d=daysSince(z.date);if(d<0||d>75)return;new Set(qMain(z).map(i=>i.p).filter(x=>x&&!/수기|릴리즈|스트레칭|테이핑|직접|세트/.test(x))).forEach(x=>{const b=B[x]=B[x]||{n:0,d:99};b.n++;if(d<=b.d){b.d=d;b.t=z.date}})});
  Object.entries(B).filter(([x,b])=>b.n>=3&&b.d>=14).sort((a,b)=>b[1].n-a[1].n).slice(0,1).forEach(([x,b])=>put(`${x} 넣기 (${+b.t.slice(5,7)}월 ${+b.t.slice(8,10)}일 이후 안 함)`));
  return o.slice(0,5)}
let TNC=null; // 누르는 동안 후보가 바뀌지 않게 이 수업에서 한 번만 고름 (기록이 바뀌면 다시)
function tnGet(s){const k=s.id+'|'+s.pre+'|'+s.pa+'|'+JSON.stringify([s.p2,s.pa2])+'|'+s.items.map(i=>[i.n,i.kg,i.reps,i.sd,i.ok]).join();if(!TNC||TNC.k!==k){let L=[];try{L=tnAuto(s)}catch(e){errLog&&errLog(e,'tnx')}TNC={k,L}}return TNC.L}
function tnChips(s,all){const A=tnGet(s);return (A.length?`<div class="sub" style="margin-top:6px">📈 오늘 기록에서 골랐어요</div>${txChips(s,'tnx',A)}`:'')+txChips(s,'tnx',all?TNXQ:TNXQ.slice(A.length?1:0,A.length?4:5))}
const finTn=s=>canSd(s)?fw(s,'tn',`<div class="card"><div class="nm">📌 다음 수업에 할 것 <span class="sub">(선택 · 회원에게 안 보여요)</span></div>${tnChips(s)}</div>`):'';
function tnBox(s,pv){const L=txParts(pv.tnx);return `<div class="bx g" style="margin-bottom:10px" id="tnb"><b>📌 지난번에 적은 할 일</b> <span class="sub">${md(pv.date)}</span>${L.map(t=>{const d=tnOn(s,t);return `<div data-act="tnT" data-v="${h(t)}" role="checkbox" aria-checked="${d}" style="display:flex;gap:8px;align-items:center;min-height:36px;cursor:pointer${d?';opacity:.55':''}"><span style="flex:none">${d?'✅':'⬜'}</span><span style="${d?'text-decoration:line-through':''}">${h(t)}</span></div>`}).join('')}</div>`}
PRO_ACT.tnT=function(b){const s=curS();if(!s)return;const t=b.dataset.v;s.tnk=Object.assign({},s.tnk,{[t]:tnOn(s,t)?0:1});try{dirty()}catch(e){}save();render()};
{const st=document.createElement('style');st.textContent='.mshow #tnb{display:none!important}';document.head.appendChild(st)}

// EQ: 👥 두 분 수업의 🎯 올릴 때 — 한 칸에 적힌 두 무게(5/15)를 최근 기록부터 거슬러 맞춰 한 분씩 계산. 누구 무게인지 헷갈리는 기록이 나오면 거기서 멈춤
function duoStall(m,sid){const dn=duoNames(m),by={},sk=m.stSkip||{},o=[];
  sessAsc(m.id).forEach(s=>{if(s.id===sid)return;qMain(s).forEach(i=>{if(String(i.n).includes('+')||s.date===today()&&!qDone(s,i))return;const v=duoV(i);if(!v||v.some(x=>!(x>=0)||x>=500))return;const a=by[i.n]=by[i.n]||[],x={v,r:num(i.reps),st:num(i.set),rir:num(i.rir),d:s.date,p:i.p};if(a.length&&a[a.length-1].d===x.d)a[a.length-1]=x;else a.push(x)})});
  Object.entries(by).forEach(([n,a])=>{const l=a[a.length-1];if(a.length<4||daysSince(l.d)>45||(sk[n]&&daysSince(sk[n])<28))return;const al=[l.v];for(let i=a.length-2;i>=0;i--){const w=duoAl(a[i].v,al[0]);if(!w)break;al.unshift(w)}const b=a.slice(a.length-al.length);
    [0,1].forEach(j=>{const g=l.v[j];if(!(g>0))return;let i=al.length-1;while(i>0&&al[i-1][j]===g)i--;const run=b.slice(i);if(run.length<4)return;const rp=run.map(x=>x.r).filter(x=>x!=null);if(rp.length>1&&rp[rp.length-1]>rp[0])return;
      o.push({n,p:l.p,g,ln:0,lr:null,c:run.length,from:run[0].d,r:rp.length?rp[rp.length-1]:null,st:l.st||3,rir:null,w:dn[j],j})})});
  return o.sort((x,y)=>y.c-x.c)}
{const _se=stallEx;stallEx=function(m,sid){return duoNames(m)?duoStall(m,sid):_se.apply(this,arguments)};
 const _sp=stallPlan;stallPlan=function(m,x){const p=_sp.apply(this,arguments);return x.w&&!p.hold?Object.assign({},p,{t:`${h(x.w)}님 ${p.t}`}):p}}
const duoUpLn=(m,s,it)=>stallTop(m,s.id).filter(o=>o.x.n===it.n).map(o=>`<div class="bx g duup" style="margin-top:6px;font-weight:400">🎯 <b>${o.p.t}</b><div class="sub" style="margin-top:2px">지금 ${fmt(o.x.g)}kg로 ${o.x.c}번째 · ${o.p.why}</div></div>`).join('');
// 📌 체크 목록: 「○○님 17.5kg」은 그분 무게만 보고 확인
function tnDuo(s,i,r){const dn=duoNames(mem(s.mid)),w=dn&&r.trim().match(/^(\S+)님 /),j=w?dn.indexOf(w[1]):-1;if(j<0)return null;const g=r.match(/(\d+(?:\.\d+)?)kg/),v=duoV(i),c=/마지막 세트/.test(r)&&r.match(/(\d+)회/);if(!g||!v)return false;if(c&&!((lrOf(i)||num(i.reps)||0)>=+c[1]))return false;return isAst(i.n)?v[j]<=+g[1]:v[j]>=+g[1]}

// ER: 👥 두 분 수업의 불편감을 한 분씩 — s.p2={a,b} 점수 · s.pa2={a,b} 부위. s.pre 는 둘 중 높은 쪽, s.pa 는 합친 것이라 예전 계산은 그대로 (조심하는 쪽)
function dpOf(s){const q=s&&s.p2;if(!q||typeof q!=='object')return null;const v=['a','b'].map(k=>nE(q[k])?null:num(q[k])),n=v.filter(x=>x!=null);return n.length&&Math.max(...n)===num(s.pre)?v:null} // 다른 기기에서 하나로 고쳐 적었으면 그쪽을 따름
const dpSplit=m=>!!duoNames(m)&&sessAsc(m.id).some(dpOf);
// 한 분의 점수 줄기. 하나로 적은 옛 기록은 누구 것인지 몰라 두 분 다로 봄(one:0)
const dpHist=(m,j,sid)=>sessAsc(m.id).filter(s=>s.id!==sid).map(s=>{const v=dpOf(s);return v?v[j]==null?null:{id:s.id,date:s.date,pre:String(v[j]),one:1}:nPre(s)!=null?{id:s.id,date:s.date,pre:s.pre,one:0}:null}).filter(Boolean);
// 좋아진 분만 (따로 적은 기록끼리만 견줌). s 를 주면 그날 점수까지
function dpGain(m,s){const dn=duoNames(m),o=[];if(!dn)return o;[0,1].forEach(j=>{let H=dpHist(m,j).filter(x=>x.one);if(s){const i=H.findIndex(x=>x.id===s.id);if(i<1)return;H=H.slice(0,i+1)}if(H.length<2)return;const a=nPre(H[0]),b=nPre(H[H.length-1]),p=nPre(H[H.length-2]);if(b<a&&b<=p)o.push({w:dn[j],a,b})});return o}
const dpTx=s=>{const v=dpOf(s),dn=duoNames(mem(s.mid));return v&&dn?dn.map((n,j)=>`${n}님 ${v[j]==null?'안 적음':v[j]+'점'}${(s.pa2||{})[j?'b':'a']?`(${txParts(s.pa2[j?'b':'a']).join('·')})`:''}`).join(' · '):''};
function dpHtml(s){const m=mem(s.mid),dn=duoNames(m),v=dpOf(s)||[null,null],q=s.pa2||{},bf=sessAsc(m.id),ix=bf.findIndex(x=>x.id===s.id),old=!dpOf(s)&&!nE(s.pre);
  const lastA=j=>{for(let i=ix-1;i>=0;i--){const x=bf[i].pa2&&bf[i].pa2[j?'b':'a'];if(x)return x}return ''};
  return `<button class="chip ${v[0]===0&&v[1]===0?'on':''}" data-act="dpN">😊 두 분 다 불편한 곳 없음</button>${nrsG(s,2)}${old?`<div class="bx y" style="margin-top:6px">두 분을 합쳐 ${h(s.pre)}점으로 적혀 있어요. 아래에서 한 분씩 누르면 바뀌어요.</div>`:''}${dn.map((n,j)=>{const k=j?'b':'a',H=dpHist(m,j,s.id).filter(x=>x.one&&bf.findIndex(y=>y.id===x.id)<ix),f=H[0],l=H[H.length-1],la=lastA(j);return `<div class="dpr" style="margin-top:10px"><b>${h(n)}님</b>${f?` <span class="sub">처음 ${h(f.pre)}점${l!==f?` · 지난번 ${h(l.pre)}점`:''}</span>`:''}<div class="nrs" style="margin-top:4px">${[...Array(11)].map((_,i)=>`<button data-act="dpV" data-j="${k}" data-v="${i}" class="${v[j]===i?'on':''}" aria-label="${h(n)}님 ${i}점">${i}</button>`).join('')}</div>${v[j]>0?`<div class="sub" style="margin-top:6px">어디가 불편한가요? (여러 개 가능)</div><div class="chips" style="margin-top:4px">${la&&!q[k]?`<button class="chip" data-act="dpL" data-j="${k}" data-v="${h(la)}">↩ 지난번과 같음 · ${h(la.replace(/ \/ /g,'·'))}</button>`:''}${PAREA.map(a=>`<button class="chip ${txParts(q[k]).includes(a)?'on':''}" data-act="dpA" data-j="${k}" data-v="${h(a)}">${h(a)}</button>`).join('')}</div>`:''}</div>`}).join('')}`}
function dpPut(s,f){const old=!dpOf(s)&&!nE(s.pre),p=dpOf(s)?Object.assign({},s.p2):{a:'',b:''},q=old?{a:'',b:''}:Object.assign({a:'',b:''},s.pa2);f(p,q);['a','b'].forEach(k=>{if(!(num(p[k])>0))q[k]=''});const n=['a','b'].filter(k=>!nE(p[k])).map(k=>num(p[k]));
  s.p2=p;s.pa2=q;s.pre=n.length?String(Math.max(...n)):'';s.pa=uniq([...txParts(q.a),...txParts(q.b)]).join(' / ');if(!n.length){delete s.p2;delete s.pa2}if(QN)QN.sc=1;try{dirty()}catch(e){}save();render()}
Object.assign(PRO_ACT,{dpV(b){const s=curS();if(s)dpPut(s,p=>{const k=b.dataset.j;p[k]=String(p[k])===b.dataset.v?'':b.dataset.v})},
  dpN(){const s=curS();if(!s)return;const v=dpOf(s),on=v&&v[0]===0&&v[1]===0;dpPut(s,p=>{p.a=p.b=on?'':'0'});if(!on&&QN){QN.sc=0;render()}},
  dpA(b){const s=curS();if(s)dpPut(s,(p,q)=>{const k=b.dataset.j,L=txParts(q[k]),i=L.indexOf(b.dataset.v);i>=0?L.splice(i,1):L.push(b.dataset.v);q[k]=L.join(' / ')})},
  dpL(b){const s=curS();if(s)dpPut(s,(p,q)=>{q[b.dataset.j]=b.dataset.v})},
  dpOk(){const s=curS();QN.sc=0;QN.pa=0;if(s&&nE(s.pre))QN.skip=1;render()}});
{const _qs=qScore;qScore=function(s){if(!duoNames(mem(s.mid)))return _qs.apply(this,arguments);const e=nE(s.pre),op=(s.date===today()||QN.sc)&&(QN.sc||(e&&!QN.skip));
  if(op)return `<div class="card" id="es_pain"><div class="row" style="align-items:center"><div class="nm grow">두 분, 오늘 불편한 정도는요?</div>${e?'<button class="mini" data-act="dpOk">나중에</button>':''}</div><div style="margin-top:8px">${dpHtml(s)}</div>${e?'':'<button class="btn s w" style="margin-top:12px" data-act="dpOk">✔ 됐어요</button>'}</div>`;
  return `<div class="card" id="es_pain" style="padding:10px 14px"><div class="row" style="align-items:center"><div class="grow">😊 오늘 <b>${e?'안 적음':h(dpTx(s)||`두 분 합쳐 ${s.pre}점`)}</b>${nE(s.post)?'':` → 수업 후 <b>${h(s.post)}점</b>`}${!e&&!dpOf(s)&&s.pa?` <span class="sub">· ${h(s.pa.replace(/ \/ /g,'·'))}</span>`:''}</div><button class="mini" data-act="qSc">${e?'적기':'고치기'}</button></div></div>`}}
{const _bh=briefHtml;briefHtml=function(m){const l=duoNames(m)&&sessOf(m.id).find(s=>dpOf(s));return (l?`<div class="bx" style="margin-bottom:8px">😊 ${md(l.date)} 불편감 · <b>${h(dpTx(l))}</b></div>`:'')+_bh.apply(this,arguments)}}

// ES: 🧾 오늘 마무리 — 오늘 오신 분마다 기록·점수·다음 예약을 한 줄에서. 📤 보내기는 원할 때만이라 남은 것으로 안 셈
let DCN='';
function dcRows(){const t=today(),A=calOn()?dayLessons(t):[];if(A.length)ATTR=A;const o=[],sn=new Set(),nn=new Set(nxNoneList().map(x=>x.m.id)),now=hhmm(),add=(m,r,i)=>{if(sn.has(m.id))return;const S=sameDay(m.id,t),s=S.slice().reverse().find(x=>x.items.some(y=>y.n))||S[S.length-1]||null,rec=!!s&&s.items.some(y=>y.n);if(r&&!rec&&(r.st==='cancel'||r.st==='noshow'||!r.start||r.start>now))return;sn.add(m.id);
    const ms=rec?missingOf(s).filter(x=>!/NRS|좋았던 점|홈 과제/.test(x)):[],L=[];if(!rec)L.push('rec');else if(ms.length)L.push('fix');if(rec&&!s.trial&&nPre(s)==null)L.push('pre');if(nn.has(m.id))L.push('nx');o.push({m,r,i,s,rec,ms,L,nt:nextOf(m,Date.now())})};
  A.forEach((r,i)=>add(r.m,r,i));D.sessions.filter(s=>s.date===t).sort((a,b)=>(a.ct||0)-(b.ct||0)).forEach(s=>{const m=mem(s.mid);if(m)add(m,null,-1)});return o}
const dcLeft=L=>L.reduce((n,x)=>n+x.L.length,0);
function dcMs(L){const o=L.map(x=>{const t=/^본운동 (.*) 비어 있음: (.*)$/.exec(x);return t?`${sdNm(t[2])} ${/·/.test(t[1])?'무게·횟수':/KG/.test(t[1])?'무게':'횟수'}`:x.replace(/^🔎 숫자 확인: /,'숫자 확인 ').split(' · ')[0]});return h(o[0])+(o.length>1?` 외 ${o.length-1}`:'')}
function dcRow(x){const {m,s,L}=x,id=`data-id="${m.id}"`,nx=x.nt?`📅 ${md(x.nt.d)}${x.nt.t?' '+x.nt.t:''}`:'',snt=s&&s.sent;
  if(!L.length)return `<div class="dcr ok"><span>✅</span><b data-act="open" data-id="${s.id}" style="cursor:pointer">${h(m.name)}</b><span class="sub grow">${[nPre(s)!=null?s.pre+'점':'',nx].filter(Boolean).join(' · ')}</span>${canSd(s)?`<button class="mini" data-act="sdGo" data-k="img" data-id="${s.id}">${snt?'✔ 보냄':'📤 보내기'}</button>`:''}</div>`;
  const B=[];if(L.includes('rec'))B.push(`<button class="btn s" data-act="rec" ${id}>✏ 기록하기</button>`,x.r?`<button class="btn s o" data-act="attSet" data-sc="t" data-i="${x.i}" data-s="noshow">안 왔어요</button>`:'');
  if(L.includes('fix'))B.push(`<button class="btn s" data-act="open" data-id="${s.id}">✏ 빈 칸 ${x.ms.length}개</button>`);if(L.includes('pre'))B.push(`<button class="btn s" data-act="dcP" data-id="${s.id}" aria-expanded="${DCN===s.id}">😊 점수</button>`);
  if(L.includes('nx'))B.push(`<button class="btn s" data-act="nxBook" ${id}>📅 다음 예약</button>`,`<button class="btn s o" data-act="dcLt" ${id}>예약은 나중에</button>`);if(s&&canSd(s))B.push(`<button class="btn s o" data-act="sdGo" data-k="img" data-id="${s.id}">${snt?'✔ 보냄':'📤 보내기'}</button>`);
  const dn=[x.rec&&!L.includes('fix')?'✔ 기록':'',s&&nPre(s)!=null?`✔ ${s.pre}점`:'',nx].filter(Boolean).join(' · ');
  return `<div class="dcr"><div style="width:100%"><b>${h(m.name)}</b>${x.r?` <span class="sub">${h(x.r.start)}</span>`:''}${dn?` <span class="sub">${dn}</span>`:''}</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">${B.join('')}</div>${L.includes('fix')?`<div class="sub" style="margin-top:4px">빈 칸: ${dcMs(x.ms)}</div>`:''}${s&&DCN===s.id&&duoNames(m)&&(L.includes('pre')||dpOf(s))?dcDuo(m,s):L.includes('pre')&&s&&DCN===s.id?`<div style="width:100%;margin-top:8px"><button class="chip" data-act="dcV" data-id="${s.id}" data-v="0">😊 불편한 곳 없음</button><div class="sub">${NRSG}</div><div class="nrs" style="margin-top:4px">${[...Array(11)].map((_,i)=>`<button data-act="dcV" data-id="${s.id}" data-v="${i}">${i}</button>`).join('')}</div></div>`:''}</div>`}
todayDone=function(){let L=[];try{L=dcRows()}catch(e){errLog&&errLog(e,'dc')}if(!L.length)return '';const n=dcLeft(L),T=L.filter(x=>x.L.length),K=L.filter(x=>!x.L.length);
  return `<div class="card dcc"><div class="nm">🧾 오늘 수업 마무리 <span class="sub">${L.length}명 · ${n?`남은 일 ${n}개`:'✅ 모두 끝'}</span></div>${T.concat(K).map(dcRow).join('')}${n?'':'<div class="bx g" style="margin-top:8px">오늘 할 일을 다 하셨어요. 고생 많으셨어요 👏</div>'}</div>`};
Object.assign(PRO_ACT,{dcP(b){DCN=DCN===b.dataset.id?'':b.dataset.id;render()},
  dcV(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;s.pre=b.dataset.v;DCN='';try{dirty()}catch(e){}save();render();toast(`${(mem(s.mid)||{}).name||''} ${s.pre}점으로 적었어요`)}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{if(!nxtRow()){const n=dcLeft(dcRows());if(n)r=hmAdd(r,`<div class="hmt" data-act="hmT" data-k="🧾 오늘 수업 마무리">🧾 오늘 마무리 · 남은 일 ${n}개 <span class="sub">›</span></div>`)}}catch(e){errLog&&errLog(e,'dch')}return r}}
{const st=document.createElement('style');st.textContent='.dcr{padding:10px 0;border-top:1px solid var(--ln)}.dcr:first-of-type{margin-top:8px}.dcr.ok{display:flex;align-items:center;gap:8px;padding:7px 0}.dcr.ok .grow{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.dcr .btn.s{min-height:40px}';document.head.appendChild(st)}

// ET: 👉 먼저 할 일은 많아야 3개 — 급한 순서로 고르고 나머지는 「🕐 시간 날 때」로 접음. 줄 자체는 안 없앰 (오늘 마무리가 이미 말하는 출결·오늘 기록만 겹치지 않게)
function tdSort(R){const T=today(),has=x=>R.some(r=>r.includes(x)),wrap=has('🧾 오늘 마무리'),late=hhmm()>='15:00',used=rmdUsed(),o=[];
  R.forEach((r,i)=>{let p=99;
    if(r.includes('🛟'))p=1;else if(r.includes('🧾 오늘 마무리'))p=2;
    else if(r.includes('기록 안 한 수업')){const M=missRec(),n=wrap?M.filter(x=>x.d!==T).length:M.length;if(!n)return;if(wrap)r=r.replace(/기록 안 한 수업 \d+건/,`지난 수업 중 기록 안 한 것 ${n}건`);p=3}
    else if(r.includes('출결 체크')){if(wrap)return;p=4}
    else if(r.includes('만기·미수'))p=/급한 분/.test(r)?5:60;
    else if(r.includes('내일 수업 안내'))p=late&&used?6:61;
    else if(r.includes('재평가할 때'))p=/오늘 수업/.test(r)?7:62;
    else if(r.includes('다음 예약 없는'))p=8;
    else if(r.includes('첫 4주'))p=9;
    o.push({r,p,i})});
  o.sort((a,b)=>a.p-b.p||a.i-b.i);const A=o.filter(x=>x.p<50).slice(0,3);return {A:A.map(x=>x.r),B:o.filter(x=>!A.includes(x)).map(x=>x.r)}}
{const _hc=homeCard;homeCard=function(){const r=_hc.apply(this,arguments);try{const i=r.lastIndexOf('<details class="bx y hmtd"');if(i<0)return r;const t=r.slice(i),e=t.indexOf('</summary>'),R=t.match(/<div class="hmt"[\s\S]*?<\/div>/g)||[];if(e<0||!R.length)return r;const {A,B}=tdSort(R);
  const hd=t.slice(0,e+10).replace(/(<b class="hmn"[^>]*>)\d+/,(m,a)=>a+A.length).replace(/<b class="hmn"[^>]*>0<\/b>/,'');
  return r.slice(0,i)+hd+(A.length?A.join(''):'<div class="sub" style="padding:8px 0">✅ 지금 급한 일은 없어요</div>')+(B.length?`<details class="hmlt"${D.ui.hmLt?' open':''}><summary data-act="hmLt">🕐 시간 날 때 <span class="sub">${B.length}가지</span></summary>${B.join('')}</details>`:'')+'</details></div>'}catch(x){errLog&&errLog(x,'td3');return r}}}
PRO_ACT.hmLt=function(b){const d=b.closest('details');setTimeout(()=>{D.ui.hmLt=d&&d.open?1:0},0)};
{const st=document.createElement('style');st.textContent='.hmlt{margin-top:6px;border-top:1px solid rgba(0,0,0,.08)}.hmlt>summary{list-style:none;cursor:pointer;padding:10px 0;font-weight:700;font-size:14px}.hmlt>summary::-webkit-details-marker{display:none}.hmlt>summary:after{content:" ▾";color:#64748b}.hmlt[open]>summary:after{content:" ▴"}';document.head.appendChild(st)}

// EU: 📌 챙길 것 — 꼭 볼 일과 「💬 원할 때」(축하·안부·보내기·만족도·상담카드·홍보)를 나눔. 숫자는 꼭 볼 일만
const alSoft=a=>a[0]!=='r'&&/^(🎉|👋|🗓|📨|🙂|📋|📣)/u.test(String(a[1]));
// 아래 회원 카드에 이미 나온 분의 😴 알림은 빼고, 카드에만 있는 분은 숫자에 더함
function careN(){const rl=riskList(),rid=rl.map(x=>x.m.id),W=new Set(rid.slice(0,5).concat(absentList().map(x=>x.m.id).filter(i=>!rid.includes(i)).slice(0,5))),A=alerts().map((a,i)=>[a,i]).filter(([a])=>!alSoft(a)&&!(/^😴/u.test(a[1])&&W.has(a[2]))),has=new Set(A.map(x=>x[0][2]));return {A,n:A.length+[...W].filter(i=>!has.has(i)).length}}
{const _cb=careBox;careBox=function(){if(D.cfg&&D.cfg.memList)return _cb.apply(this,arguments);try{const al=alerts().map((a,i)=>[a,i]),{A,n}=careN(),B=al.filter(x=>alSoft(x[0])),sn=B.filter(x=>/^📨/u.test(x[0][1])),oth=B.filter(x=>!sn.includes(x)),rk=riskCard()+absentCard(),
    row=([a,i])=>`<div class="bx ${a[0]}" ${a[3]?`data-act="alGrp" data-k="${a[3]}" style="cursor:pointer"`:a[2]?`data-act="memOpen" data-id="${a[2]}" style="cursor:pointer"`:''}><div class="row" style="flex-wrap:nowrap"><div class="grow" style="min-width:0">${h(a[1])}</div><button class="mini" style="flex:none;opacity:.7" data-act="alSnz" data-k="${h(alKey(a))}" title="7일 미루기">⏰ 7일</button></div></div>`;
    if(!al.length&&!rk&&!snzN())return '';
    const send=sn.length?`<div class="bx"><div style="font-weight:700">📨 수업 정리 안 보낸 분 ${sn.length}명</div><div class="chips" style="margin-top:6px">${sn.map(([a])=>{const m=mem(a[2]);return m?`<button class="chip" data-act="memOpen" data-id="${m.id}">${h(m.name)}</button>`:''}).join('')}</div></div>`:'';
    return `<div class="card carx"><div class="nm">📌 오늘 챙길 것 <span class="sub">${n?n+'건':'✅ 없어요'}</span></div>${A.map(row).join('')}${rk}${B.length?`<details class="hmlt"${D.ui.alSf?' open':''}><summary data-act="alSf">💬 원할 때 <span class="sub">축하 · 안부 · 보내기 ${oth.length+(sn.length?1:0)}가지</span></summary>${oth.map(row).join('')}${send}</details>`:''}${snzN()>0?`<div class="sub" style="margin-top:6px">⏰ 미룬 알림 ${snzN()}건 <button class="mini" data-act="alSnzClr">다시 보기</button></div>`:''}</div>`}catch(e){errLog&&errLog(e,'care');return _cb.apply(this,arguments)}}}
PRO_ACT.alSf=function(b){const d=b.closest('details');setTimeout(()=>{D.ui.alSf=d&&d.open?1:0},0)};
{const st=document.createElement('style');st.textContent='.mf2 .mtbd{background:#8a98a1}.carx>.nm{margin-bottom:6px}.carx .bx{margin-top:6px}';document.head.appendChild(st)}

// EV: 📝 수업 기록 화면 줄이기 — 질문·재평가·더 적기는 작은 버튼 한 줄(#qbar)로, 누르면 그 자리에서 폄. 겹치는 버튼·설명은 숨김
let QB={sid:'',ask:0,rq:0};
function qTidy(){if(D.ui.tab!=='cls')return;const s=curS(),q=$('#qmore'),pc=$('#es_pain');if(!s)return;
  const ho=document.querySelector('#main>.row [data-act=hoS]'),mv=document.querySelector('#main [data-act=sessMv]');if(ho&&mv){ho.className='btn s o w';mv.parentElement.prepend(ho)}
  if(!q||!pc||$('#qbar'))return;if(QB.sid!==s.id)QB={sid:s.id,ask:0,rq:0};const ak=$('#askc'),rq=$('#rqln'),L=[];
  if(ak){const t=ak.textContent,op=QB.ask||(ASKS&&ASKS.id===s.mid);L.push(['ask',/조심해야/.test(t)?'🙋 조심할 곳':/목표가/.test(t)?'🎯 목표':'🙋 여쭤볼 것',op,1]);ak.style.display=op?'':'none'}
  if(rq){L.push(['rq','📐 재평가',QB.rq,1]);rq.style.display=QB.rq?'':'none'}
  L.push(['more','⚙ 더 적기',q.open,0]);
  const d=document.createElement('div');d.id='qbar';d.innerHTML=L.map(([k,t,o,y])=>`<button class="${o?'on':y?'y':''}" data-act="qbT" data-k="${k}" aria-expanded="${!!o}">${t} ${o?'▴':'▾'}</button>`).join('');pc.after(d);
  q.addEventListener('toggle',()=>{const b=document.querySelector('#qbar [data-k=more]');if(b){b.className=q.open?'on':'';b.textContent='⚙ 더 적기 '+(q.open?'▴':'▾');b.setAttribute('aria-expanded',q.open)}});
  const e1=$('#es_1'),M=qMain(s),sb=e1&&e1.querySelector('.sub');if(sb&&M.length){const n=M.filter(i=>qDone(s,i)).length;sb.textContent=n===M.length?`${n}종목 ✅`:`${n}/${M.length}`;const a=e1.querySelector('[data-act=add]'),bt=[...document.querySelectorAll('#main button.w[data-act=add]')].some(x=>x.offsetParent&&/본운동/.test(x.textContent));if(a&&bt)a.style.display='none'}
  document.querySelectorAll('#main button.w[data-act=add]').forEach(b=>{if(/^\+ (웜업|쿨다운) 추가/.test(b.textContent.trim()))b.style.display='none'});
  const e2=$('#es_2');if(e2&&!s.items.some(i=>i.sec==='쿨다운'&&i.n)){const b=e2.querySelector('[data-act=doneAll]');if(b)b.style.display='none'}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{qTidy()}catch(e){errLog&&errLog(e,'tidy')}return r}}
PRO_ACT.qbT=function(b){const k=b.dataset.k;if(k==='more'){const q=$('#qmore');if(q)q.open=!q.open;return}if(k==='ask'&&QB.ask===0&&ASKS){ASKS=null;render();return}QB[k]=QB[k]?0:1;render()};
{const st=document.createElement('style');st.textContent='#qbar{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}#qbar button{flex:1 1 auto;min-height:40px;padding:6px 10px;border:1px solid var(--ln);border-radius:12px;background:#fff;font:inherit;font-size:14px;font-weight:700;color:var(--t,#1f2937);white-space:nowrap}#qbar button.y{border-color:#f0c36a;background:#fff8e8}#qbar button.on{background:var(--b);border-color:var(--b);color:#fff}#qbar~#qmore:not([open]){display:none}#qbar~#qmore>summary{display:none}#qbar~#prgb,#ql~#qr2 #prgb{display:none}body #main:has(#qbar) #prgb{display:none}body #main:has(#qbar) #tot{background:none;box-shadow:none;border:0;padding:2px 6px!important;margin:4px 0 8px}#main:has(#qbar) #tot .big{font-size:14px!important}#main:has(#qbar) #sdc>.sub{display:none}';document.head.appendChild(st)}
// ↩ 되돌리기: 하나는 그 운동 카드에서, 한꺼번에 누른 것은 아래 띠에서 (기록에 저장하지 않고 이 화면에서만 기억)
const QSN=new WeakMap();let QUB=null;
const qBack=(it,j)=>{const o=JSON.parse(j);Object.keys(it).forEach(k=>delete it[k]);Object.assign(it,o)};
['qSame','qStep','qUp','qNext'].forEach(a=>{const f=PRO_ACT[a];PRO_ACT[a]=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(it&&!qDone(s,it)&&!it.pf)QSN.set(it,JSON.stringify(it));return f.apply(this,arguments)}});
{const _q=qCurCard;qCurCard=function(s,m,it,ix){const r=_q.apply(this,arguments);if(!qDone(s,it)||!QSN.has(it))return r;return r.replace('<div class="qv"><span class="sub">오늘 기록</span>',`<div class="qv"><span class="sub">오늘 기록 <button class="mini" data-act="qUn1" data-i="${ix}">↩ 체크 취소</button></span>`)}}
PRO_ACT.qUn1=function(b){const [s,it]=qIt(b);if(!it||!QSN.has(it))return;qBack(it,QSN.get(it));QSN.delete(it);QN.cur=it;QN.open=0;QN.none=0;qSave();toast('누르기 전으로 되돌렸어요')};
{const wrap=(f,lb)=>function(){const s=curS(),B=s?s.items.map(i=>[i,JSON.stringify(i)]):[],r=f.apply(this,arguments);try{const C=B.filter(([i,j])=>s.items.includes(i)&&JSON.stringify(i)!==j);if(!C.length||MODAL)return r;{QUB={sid:s.id,C:C.map(([i,j])=>[i,j,JSON.stringify(i)])};let u=$('#undo');if(!u){u=document.createElement('div');u.id='undo';u.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:40;background:#333;color:#fff;border-radius:12px;padding:10px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 2px 10px #0005;font-size:14px';document.body.appendChild(u)}
    const t=$('#toast');if(t)t.classList.remove('on','show');u.innerHTML=`<span style="flex:1">${C.length}개를 ${lb}</span><button class="mini" data-act="qUnA" style="background:#ffd84d;color:#222;min-height:36px">↩ 되돌리기</button>`;u.style.display='flex';clearTimeout(undoT);undoT=setTimeout(()=>{u.style.display='none';QUB=null},8000)}}catch(e){errLog&&errLog(e,'undoA')}return r};
 PRO_ACT.qAll=wrap(PRO_ACT.qAll,'지난번과 같게 적었어요');PRO_ACT.doneAll=wrap(function(b){const s=curS(),k=b.dataset.sec;if(!s)return;let n=0;s.items.forEach(i=>{if(i.sec===k&&!i.done){i.done='✔';n++}});save();render();if(!n)toast('이미 모두 표시돼 있어요.')},'했어요로 표시했어요')}
PRO_ACT.qUnA=function(){const u=$('#undo');if(u)u.style.display='none';const Q=QUB;QUB=null;if(!Q)return;const s=D.sessions.find(x=>x.id===Q.sid);if(!s)return;let n=0;Q.C.forEach(([i,j,a])=>{if(s.items.includes(i)&&JSON.stringify(i)===a){qBack(i,j);n++}});if(QN){QN.cur=null;QN.none=0}qSave();toast(n?`${n}개를 되돌렸어요`:'그 사이 고친 기록이라 그대로 뒀어요')};
// 창이 열리거나 다른 화면으로 가면 되돌리기 띠를 치움 (마무리 창 버튼을 가리지 않게)
const unHide=()=>{const u=$('#undo');if(u&&QUB){u.style.display='none';QUB=null}};
{const _om=openM;openM=function(){unHide();return _om.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);if(QUB&&(D.ui.tab!=='cls'||D.ui.sid!==QUB.sid))unHide();return r}}

// EW: 📒 지난 무게(운동마다 최근 3번) + 회원 화면 그림칸 한 줄 (나머지는 🗂 더 보기)
function l3El(m){const A0=sessAsc(m.id).filter(s=>s.items.some(i=>i.sec==='본운동'&&i.n&&(s.date!==today()||qDone(s,i)))),S=A0.slice(-3).reverse();if(!S.length)return null;const R=new Map();
  S.forEach(s=>s.items.forEach(i=>{if(i.sec==='본운동'&&i.n&&(s.date!==today()||qDone(s,i))&&!R.has(i.n))R.set(i.n,[])}));
  for(let k=A0.length-1;k>=0;k--){const s=A0[k],sn=new Set();s.items.forEach(i=>{const r=i.sec==='본운동'&&R.get(i.n);if(!r||r.length>=3||sn.has(i.n)||(s.date===today()&&!qDone(s,i)))return;sn.add(i.n);r.unshift({s,i})})}
  const one=v=>/^\d+(\.\d+)?$/.test(String(v??'').trim())?+v:null,L=[...R],mx=8,all=!!D.ui.l3All;
  const cell=(x,p)=>{if(!x)return '<td></td>';const i=x.i,dv=l3Duo(i,m),pv=p&&dv?l3Pv(l3Duo(p.i,m),dv):null,kn=/칸/.test(kgW(i.kg,i.n)),g=one(i.kg),v=p?one(p.i.kg):null,up=!dv&&!kn&&g!=null&&v!=null&&(isAst(i.n)?g<v:g>v),rs=nE(i.reps)?'':h(i.reps)+'회',st=nE(i.set)?'':h(i.set)+'세트';return `<td data-act="open" data-id="${x.s.id}"${up?' class="up"':''}><b>${nE(i.kg)?rs||'✔':dv?dv.map((q,k)=>{const o=pv&&pv[k],w=o&&q.n===o.n&&!q.b&&(isAst(i.n)?q.v<o.v:q.v>o.v);return `<span class="l3d${w?' u':''}"><i>${h(q.n)}</i> ${fmt(q.v,2)}${q.b?'<i>칸</i>':''}${w&&!isAst(i.n)?'▲':''}</span>`}).join(''):h(i.kg)+(/\d\s*$/.test(i.kg)?`<i>${kn?'칸':'kg'}</i>`:'')}${up?isAst(i.n)?' ▼':' ▲':''}</b><small>${(nE(i.kg)||!rs?[st]:[rs,nE(i.set)?'':h(i.set)]).filter(Boolean).join('×')}</small><small>${md(x.s.date)}</small></td>`};
  const mm=S[0].note||'',d=document.createElement('div');d.className='card l3c';
  d.innerHTML=`<div class="row" style="align-items:center;flex-wrap:nowrap"><div class="nm grow">📒 지난 무게 <span class="sub">오른쪽이 최근 · 이름을 누르면 전체</span></div>${pvS(m).length?`<button class="btn s o" style="flex:none" data-act="pvO" data-id="${m.id}">📋 지난 수업</button>`:''}</div><div class="l3s">${S.map(s=>`<button data-act="open" data-id="${s.id}">${md(s.date)}${nPre(s)!=null?` <span class="sub">불편감 ${h(String(s.pre))}점</span>`:''} ›</button>`).join('')}</div>${mm?`<div class="sub" style="margin:0 0 8px;white-space:pre-wrap">📝 ${h(mm)}</div>`:''}<table><tbody>${L.slice(0,all?99:mx).map(([n,r])=>{const P=[...Array(3-r.length)].concat(r);return `<tr><th data-act="l3Ex" data-m="${m.id}" data-n="${h(n)}">${h(n.replace(/스탠딩\s*\/\s*시티드\s*/g,''))}</th>${P.map((x,k)=>cell(x,P[k-1])).join('')}</tr>`}).join('')}</tbody></table>${L.length>mx?`<button class="mini" style="margin-top:8px" data-act="l3All">${all?'접기':`나머지 ${L.length-mx}개 더 보기`}</button>`:''}`;
  document.querySelector('#main').appendChild(d);return d}
PRO_ACT.l3All=function(){D.ui.l3All=D.ui.l3All?0:1;const y=scrollY;render();scrollTo(0,y)};
const MDF=['rt','cal','memo','rom','pain','bdg','more'];
function mdFold(g){if(!g)return;const T=MDF.map(k=>g.querySelector(`[data-k="${k}"]`)).filter(Boolean);if(T.length<2)return;const op=!!D.ui.mdMo||T.some(t=>t.classList.contains('on'));T.forEach(t=>{if(!op)t.style.display='none';const b=t.querySelector('.mtbd');if(b)b.style.background='#8a98a1'});
  T[0].insertAdjacentHTML('beforebegin',`<button class="mtile" data-act="mdMo" aria-expanded="${op}"><span class="mti">🗂</span><span class="mtl">${op?'접기 ▴':'더 보기 ▾'}</span></button>`)}
PRO_ACT.mdMo=function(b){const op=b.getAttribute('aria-expanded')==='true';D.ui.mdMo=op?0:1;if(op&&MDF.includes(D.ui.mdk))delete D.ui.mdk;const y=scrollY;render();scrollTo(0,y)};
{const st=document.createElement('style');st.textContent='.l3s{display:flex;gap:6px;overflow-x:auto;margin:8px 0;scrollbar-width:none}.l3s button{flex:none;min-height:36px;padding:4px 10px;border:1px solid var(--ln);border-radius:10px;background:#fff;font:inherit;font-size:13px;font-weight:700;color:var(--b)}.l3c table{width:100%;border-collapse:collapse;table-layout:fixed}.l3c th,.l3c td{padding:7px 3px;border-top:1px solid var(--ln);text-align:center;vertical-align:middle;background:none;position:static;white-space:normal}.l3c th{width:34%;text-align:left;font-weight:600;font-size:13px;line-height:1.3;color:var(--t,#1f2937);word-break:keep-all;overflow-wrap:anywhere}.l3c td[data-act]{cursor:pointer}.l3c td b{display:block;font-size:15px;overflow-wrap:anywhere}.l3c td b i{font-style:normal;font-size:11px;font-weight:600}.l3c td small{display:block;color:var(--m);font-size:11.5px;font-weight:400;line-height:1.35}.l3c td.up b{color:#15803d}';document.head.appendChild(st)}

// EX: ✅ 마무리 창 한 화면 — 선택 칸은 한 줄(추천 하나 + ▾)로. 추천을 누르면 바로 적히고 ✔ 한 줄로 접힘. 추천은 오늘 기록에서 나온 것만 (없으면 고르기만)
const FCL={pg:'😊 좋았던 점',tn:'📌 다음 수업',pw:'🏠 이번 과제'};
function fcTop(s,k){try{if(k==='pg'){const a=goodAuto(s)[0];return a?a.t:goodAny(s)}if(k==='tn')return tnGet(s)[0]||'';const p=hwPrev(s),L=p&&p.L||[];return L.length?`지난 과제 그대로 · ${L[0].n}${L.length>1?` 외 ${L.length-1}개`:''}`:''}catch(e){errLog&&errLog(e,'fc');return ''}}
{const _f=fw;fw=function(s,k,html){if(!FCL[k]||FT===k||fwSum(s,k))return _f.apply(this,arguments);const t=fcTop(s,k);
  return `<div class="card fcr" data-fk="${k}"><b>${FCL[k]}</b>${t?`<button class="chip" data-act="fcP" data-k="${k}" data-v="${h(t)}">${h(t)}</button>`:`<button class="chip no" data-act="finOp" data-k="${k}">눌러서 고르기</button>`}<button class="fcm" data-act="finOp" data-k="${k}" aria-label="${FCL[k]} 다른 것 고르기">▾</button></div>`}}
PRO_ACT.fcP=function(b){const s=curS(),k=b.dataset.k;if(!s)return;if(k==='pw'){PRO_ACT.finHwP(b)}else{s[k==='pg'?'good':'tnx']=b.dataset.v;try{dirty()}catch(e){}save()}FT='_';render()};
{const st=document.createElement('style');st.textContent='.fcr{display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;margin-bottom:8px;min-height:52px}.fcr>b{flex:none;font-size:14px;width:92px}.fcr>.chip{flex:1;min-width:0;margin:0;white-space:normal;overflow-wrap:anywhere;line-height:1.35;text-align:left;min-height:38px;border-color:var(--b);color:var(--b);font-weight:700}.fcr>.chip.no{border-color:var(--ln);color:var(--m);font-weight:500}.fcm{flex:none;width:40px;min-height:38px;border:0;border-radius:10px;background:#f2f5f6;font:inherit;font-size:15px}';document.head.appendChild(st)}

// EY: 🧩 하던 운동에서 골라 시작 — 최근 12회 운동을 부위별로 (오래 쉰 부위부터). 누른 순서대로 들어가고 무게는 지난번 숫자가 회색으로 보임
let RSL=null;
const RSG=[['하체',/^하체|^상체\+하체/],['가슴·등',/^(가슴|등)|^상체 세트\(가슴/],['어깨·팔',/^(어깨|팔)|^상체 세트\(어깨/],['코어',/^(코어|복부)/],['그 밖에',/./]];
const rsPt=i=>{const p=i.p||'';if(p&&!/^(기타|트라이|자이언트)/.test(p))return p;try{for(const x of [i.n].concat(String(i.n).split(/[+\/]/))){const g=exParts(x.trim());if(g&&!/^(기타|트라이|자이언트)/.test(g))return g}}catch(e){}return p};
function rsL(m){const pl=RSL&&RSL.pl&&RSL.id===m.id,S=sessAsc(m.id).filter(s=>(pl?s.date<=today():s.date<today())&&s.items.some(i=>i.sec==='본운동'&&i.n)).slice(-12);if(S.length<3)return [];const M=new Map();S.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n)return;const o=M.get(i.n)||{n:i.n,c:0};if(o.s!==s)o.c++;o.i=i;o.s=s;M.set(i.n,o)}));
  const G=RSG.map(([g,re])=>({g,re,L:[]}));M.forEach(o=>{G.find(x=>x.re.test(rsPt(o.i))).L.push(o)});G.forEach(x=>{x.L.sort((a,b)=>b.c-a.c||(a.s.date<b.s.date?1:-1));x.d=Math.min(...x.L.map(o=>daysSince(o.s.date)))});return G.filter(x=>x.L.length).sort((a,b)=>(a.g==='그 밖에')-(b.g==='그 밖에')||b.d-a.d)}
const rsWu=m=>{const S=sessAsc(m.id);for(let k=S.length-1;k>=0&&k>=S.length-5;k--)if(S[k].date<today()&&S[k].items.some(i=>i.sec==='웜업'&&i.n))return S[k];return null};
// 손에 익은 「지난 수업 그대로」는 맨 위 한 줄로
function rsTop(m){if(!rsL(m).length)return '';const x=sessOf(m.id).find(x=>(x.items||[]).length);if(!x)return '';const nm=uniq(x.items.filter(i=>i.sec!=='웜업'&&i.n).map(i=>sdNm(i.n))).join(', ')||'웜업만';return `<button class="btn w rslast" data-act="recGo" data-id="${m.id}" data-k="copy" data-s="${x.id}"><b>🔁 지난 수업 그대로 (${md(x.date)})</b><span>${h(nm)}</span></button>`}
function rsHtml(m){let G=[];try{G=rsL(m)}catch(e){errLog&&errLog(e,'rs')}if(!G.length)return '';if(!RSL||RSL.id!==m.id)RSL={id:m.id,L:nxqOf(m).slice(),wu:1,all:{},had:nxqOf(m).length};const pl=RSL.pl,X=RSL.L.filter(n=>!G.some(x=>x.L.some(o=>o.n===n)));if(X.length)RSL.L=RSL.L.filter(n=>!X.includes(n));const w=rsWu(m),UP=rsUp(m),n=RSL.L.length,W=w?w.items.filter(i=>i.sec==='웜업'&&i.n):[];
  return `<div class="card rsc"><div class="nm">🧩 ${pl?'다음 수업에 할 운동':'하던 운동에서 고르기'} <span class="sub">${!pl&&RSL.had?'📌 미리 담아 둔 '+RSL.had+'개가 골라져 있어요':'오래 쉰 부위부터'}${G.some(x=>x.L.some(o=>UP[o.n]))?' · ⬆ 올려 볼 것':''}</span></div>${G.map(x=>{const L=RSL.all[x.g]?x.L:x.L.slice(0,5).concat(x.L.slice(5).filter(o=>RSL.L.includes(o.n)));return `<div class="rsh"><b>${x.g}</b> <span class="sub">${x.d}일 전</span></div><div class="chips">${L.map(o=>{const k=RSL.L.indexOf(o.n),e=exOf(o.i.p,o.n),bad=e&&hits(e,m).length;return `<button class="chip rsb${k>=0?' on':''}" data-act="rsT" data-n="${h(o.n)}" aria-pressed="${k>=0}"><span>${k>=0?`<b>${k+1}</b> `:''}${UP[o.n]?'<b class="rsu" aria-label="올려 볼 것">⬆</b> ':''}${h(sdNm(o.n))}${bad?' 🚫':''}</span><small>${[nE(o.i.kg)||/^0+(\.0+)?$/.test(o.i.kg)?'':duoNames(m)&&sdW(o.i,m).length===1?h(sdW(o.i,m).join(' / ').replace(/님 /g,' ').replace(/ · /g,'·').replace(/도움 무게 |(바 )?높이 |두 분 모두 /g,'')):(isBar(o.n)||duoM(o.n,o.i.kg)||(cmbP(o.i)||[]).some(q=>q.t==='bar')?h(kgW(o.i.kg,o.n)):h(kgC(o.i.kg))+(kanN(o.n,o.i.kg)?'칸':/\d$/.test(kgC(o.i.kg))?'kg':'')),daysSince(o.s.date)+'일 전'].filter(Boolean).join(' · ')}</small></button>`}).join('')}${x.L.length>L.length?`<button class="chip rsm" data-act="rsAll" data-k="${x.g}">＋${x.L.length-L.length}개</button>`:''}</div>`}).join('')}
   ${W.length&&!pl?`<button class="chip ${RSL.wu?'on':''}" style="margin-top:12px" data-act="rsWuT" aria-pressed="${!!RSL.wu}">${RSL.wu?'✔ ':''}🔥 지난 웜업 ${W.length}개도 같이</button>`:''}${pl?(n||RSL.had?`<div class="rsgo"><button class="btn w" data-act="rsKeep">${n?`📌 ${n}개 ${rsNx(m)?'담고 다음 분 ›':'담아 두기'}`:'담은 것 비우기'}</button></div>`:rsNx(m)?`<button class="btn o w" style="margin-top:12px" data-act="rsSkip">건너뛰고 다음 분 ›</button>`:''):n?`<div class="rsgo"><button class="btn w" data-act="rsGo">▶ ${n}개로 수업 시작</button></div>`:''}</div>`}
Object.assign(PRO_ACT,{rsT(b){if(!RSL)return;const n=b.dataset.n,k=RSL.L.indexOf(n);if(k<0)RSL.L.push(n);else RSL.L.splice(k,1);rsDraw()},rsAll(b){if(RSL)RSL.all[b.dataset.k]=1;rsDraw()},rsWuT(){if(RSL)RSL.wu=RSL.wu?0:1;rsDraw()},
  rsGo(){const m=RSL&&mem(RSL.id);if(!m||!RSL.L.length)return;const M=new Map(rsL(m).flatMap(x=>x.L).map(o=>[o.n,o.i])),w=RSL.wu&&rsWu(m),cp=i=>({sec:i.sec,p:i.p,n:i.n,set:i.set,reps:i.reps,rir:'',kg:'',t:i.t||'',int:i.int||'',done:'',memo:''}),I=(w?w.items.filter(i=>i.sec==='웜업'&&i.n):[]).concat(RSL.L.map(n=>M.get(n)).filter(Boolean)).map(cp),l=sessOf(m.id)[0];
    D.ui.mid=m.id;D.ui.tab='cls';closeM();if(dupGuard(m.id,today()))return;const s={id:uid(),mid:m.id,date:today(),ct:Date.now(),routine:'',purpose:(l&&l.purpose)||'',cond:'',rpe:'',pre:'',post:'',note:'',hwf:'',hwd:'',ph:[],items:I,hw:[]};const n=RSL.L.length;D.sessions.push(s);D.ui.sid=s.id;RSL=null;dirty();save();render();scrollTo(0,0);toast(`운동 ${n}개로 시작했어요`)}});
function rsDraw(){const b=$('#mb'),y=b?b.scrollTop:0;if(MODAL&&b){b.innerHTML=MODAL.f();b.scrollTop=y}}
{const st=document.createElement('style');st.textContent='.rslast{display:block;text-align:left;margin-top:10px;padding:10px 14px}.rslast b,.rslast span{display:block}.rslast span{font-size:12.5px;font-weight:500;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rsc{margin-top:10px}.rsh{margin:12px 0 4px;font-size:14px}.rsb{display:inline-flex;flex-direction:column;align-items:flex-start;gap:1px;padding:7px 12px;border-radius:12px;text-align:left;line-height:1.3;max-width:100%}.rsb>span{font-weight:700;overflow-wrap:anywhere}.rsb small{font-size:11.5px;opacity:.75;font-weight:500}.rsm{color:var(--m)}.rsgo{position:sticky;bottom:0;padding:10px 0 2px;margin-top:6px;background:linear-gradient(#fff0,#fff 30%)}.rsgo .btn{padding:14px;font-size:17px}';document.head.appendChild(st)}

// EZ: 🧩 다음 수업 운동 미리 담기 — m.nxq={L:[이름],at}. 담은 뒤 새 수업을 시작하면 저절로 끝난 것으로 봄 (지우지 않음)
function nxqOf(m){const q=m&&m.nxq;if(!q||!Array.isArray(q.L)||!q.L.length)return [];return sessOf(m.id).some(s=>(s.ct||0)>q.at)?[]:q.L}
const rsPb=(m,nx)=>{try{if(!rsL(m).length)return ''}catch(e){return ''}const n=nxqOf(m).length;return `<button class="btn s o" data-act="rsPl" data-id="${m.id}"${nx?' data-nx="1"':''} aria-label="${h(m.name)} 할 운동 미리 담기">🧩${n?' '+n+'개':''}</button>`};
{const _r=recOpen;recOpen=function(){RSL=null;return _r.apply(this,arguments)}}
{const _c=closeM;closeM=function(){if(RSL&&RSL.pl)RSL=null;return _c.apply(this,arguments)}}
Object.assign(PRO_ACT,{rsPl(b){const m=mem(b.dataset.id);if(!m)return;RSL=null;const L=nxqOf(m).slice();RSL={id:m.id,L,wu:1,all:{},had:L.length,pl:1,nx:b.dataset.nx?1:0};if(!rsL(m).length){RSL=null;toast('수업 기록이 3번 이상이면 담을 수 있어요');return}const K=RSL,rw=K.nx&&RMDR.find(r=>r.m.id===m.id);openM('🧩 '+m.name+(rw?' · 내일 '+rw.start:''),()=>rsCtx(m)+rsHtml(m));RSL=K;rsDraw()},
  rsSkip(){const m=RSL&&mem(RSL.id),x=m&&rsNx(m);if(x)PRO_ACT.rsPl({dataset:{id:x.id,nx:'1'}});const b=$('#mb');if(b)b.scrollTop=0},
  rsKeep(){const m=RSL&&mem(RSL.id);if(!m)return;const n=RSL.L.length,x=n?rsNx(m):null;m.nxq={L:RSL.L.slice(),at:Date.now()};dirty();save();closeM();render();if(x){PRO_ACT.rsPl({dataset:{id:x.id,nx:'1'}});const b=$('#mb');if(b)b.scrollTop=0;toast(`📌 ${m.name} 님 ${n}개 담았어요`);return}toast(n?`📌 ${n}개 담아 뒀어요. 수업 시작할 때 골라져 있어요`:'담은 것을 비웠어요')}});
{const _ce=PRO_ACT.calEv;PRO_ACT.calEv=function(b){_ce.apply(this,arguments);try{const c=CALSEL,m=c&&c.x&&c.x.m;if(!m||!MODAL||c.d<today()||c.x.done||(c.d===today()&&todayS(m.id))||!rsL(m).length)return;const n=nxqOf(m).length,f0=MODAL.f;MODAL.f=()=>f0()+`<button class="btn o w" style="margin-top:8px" data-act="rsPl" data-id="${m.id}">🧩 할 운동 미리 담기${n?` (${n}개 담음)`:''}</button>`;$('#mb').innerHTML=MODAL.f();hydrate()}catch(e){errLog&&errLog(e,'rsCal')}}}

// FA: 홈 빨간 숫자 줄이기 — 안내 문자를 안 쓰면(최근 14일 0건) 내일 수업은 회색 건수만, 아래 타일에 있는 숫자는 위 버튼에 또 안 띄움. 내일 수업 이어서 담기
function rmdUsed(){try{return Object.keys(RMD()).some(k=>{const d=k.slice(0,10);return /^\d{4}-\d\d-\d\d$/.test(d)&&daysSince(d)<=14})}catch(e){return false}}
{const _b=hmBadge;hmBadge=function(k){if((k==='msg'||k==='rmd')&&!rmdUsed())return 0;if((k==='rec'||k==='msg')&&!(D.cfg&&D.cfg.clsFull))return 0;return _b.apply(this,arguments)}}
// 내일 수업 순서에서 이 회원 다음 (아직 안 담은 분, 고를 운동이 있는 분)
function rsNx(m){if(!RSL||!RSL.nx)return null;const i=RMDR.findIndex(r=>r.m.id===m.id);if(i<0)return null;const K=RSL;try{for(const r of RMDR.slice(i+1)){if(r.m.id===m.id||nxqOf(r.m).length)continue;if(rsL(r.m).length)return r.m}}catch(e){}finally{RSL=K}return null}
function rsCtx(m){const l=sessAsc(m.id).filter(s=>s.date<=today()).pop();if(!l)return '';const p=nPre(l),L=[tg(m).c.length?'🚫 '+h(tg(m).c.join(' · ')):'',txParts(l.tnx).filter(t=>!tnOn(l,t)).length?'📌 지난번에 적은 할 일: '+h(txParts(l.tnx).filter(t=>!tnOn(l,t)).join(' · ')):'',p?`🙂 지난 수업 불편감 ${p}점${l.pa?' · '+h(txParts(l.pa).join('·')):''}`:''].concat(Object.entries(rsUp(m)).slice(0,2).map(([n,o])=>`⬆ ${h(n)}: ${h(o.p.t)} <span class="sub">(${o.x.c}번째)</span>`)).filter(Boolean);return L.length?`<div class="bx rsx">${L.map(x=>`<div>${x}</div>`).join('')}</div>`:''}
{const st=document.createElement('style');st.textContent='.mtbd.gy{background:#8a98a1}.rsx{font-size:14px;line-height:1.6;margin-top:10px}';document.head.appendChild(st)}

// FB: ✋ 수기 릴리즈 채우기 — 비어 있으면 타일을 누를 때 바로 넣기 창 · 자주 푸는 곳은 미리 골라 둠 (넣는 건 버튼을 눌러야)
var MRX=['극하근','광배근','대둔근','중둔근'],MRD=['후두밑근','흉쇄유돌근','상승모근','견갑거근','소흉근','극하근','광배근','척추기립근','요방형근 가측','중둔근','이상근','장요근','대퇴근막장근','밖햄스트링','비복근','족저근'];
var MRG=[['목·어깨',/후두|사각|흉쇄|목|승모|견갑거|극하|대원|소원/],['가슴·팔',/흉근|오훼|상완|손|전완/],['등·허리',/마름|광배|요방|기립|전거|복직/],['엉덩이·다리',/./]];
var MRW=[[/사각|흉쇄|목장/,'목 앞은 세게 누르지 않기 · 맥박 뛰는 곳 피하기 · 어지러움·저림이 있으면 중단'],[/소흉|오훼/,'겨드랑이 쪽 세게 누르지 않기 · 팔이 저리면 중단'],[/장요|복직|고관절굽힘/,'식사 직후 피하기 · 맥박이 느껴지는 곳 피하기 · 복부 수술 뒤에는 의료진 소견 먼저'],[/이상근/,'다리가 저리면 중단'],[/요방형/,'갈비뼈 끝과 콩팥 자리는 세게 누르지 않기'],[/비복|가자미/,'종아리가 붓고 뜨겁거나 갑자기 아프면 누르지 않고 진료 먼저']];
function mrGrp(M,f){if(!PTF||PTF.n!=='수기 릴리즈')return f(M);const G=MRG.map(x=>[x[0],[]]);M.forEach(n=>G[MRG.findIndex(x=>x[1].test(n))][1].push(n));return G.filter(x=>x[1].length).map(([t,L])=>`<div class="nm mrh">${t}</div>${f(L)}`).join('')}
{const _p=PRO_ACT.exPart;PRO_ACT.exPart=function(b){const r=_p.apply(this,arguments);if(b.dataset.p==='수기 릴리즈'&&(D.ui.ex||{}).p==='수기 릴리즈'&&!DB().ex.some(e=>e.p==='수기 릴리즈'))PRO_ACT.ptO({dataset:{p:'수기 릴리즈'}});return r}}
{const st=document.createElement('style');st.textContent='.mrh{flex:1 0 100%;font-size:14px;margin-top:8px}';document.head.appendChild(st)}

// FC: ⬆ 올려 볼 운동을 고르는 칸에 표시 (불편감·주의로 쉬어 갈 때는 stallTop이 뺌)
function rsUp(m){const o={};try{(stallTop(m)||[]).forEach(x=>{o[x.x.n]=x})}catch(e){errLog&&errLog(e,'rsUp')}return o}
{const st=document.createElement('style');st.textContent='.rsu{color:#c26a00}.rsb.on .rsu{color:#fff}';document.head.appendChild(st)}

// FD: 📋 내 수업 루틴 — 9~12월 수업 기록(레그컬·스쿼트로 시작 → 하체 → 당기기 → 밀기, 3세트 15회)으로 짠 8개. 대표님 요청으로 한 번만 넣음. 예전 것은 D.fav.__rtm.old 에 이름만 적어 접어 둠 (내용은 그대로)
var RTM=[['상·하체 A',['골반 틸팅','레그 로테이션 스트레칭'],['레그컬','레그프레스','힙어덕션','랫풀다운','케이블로우'],[]],
 ['상·하체 B',['프론 레그업','밴디드 요추 로테이션'],['어시스트 바 스쿼트','힙어브덕션','어시스트 풀업','케이블로우','바 푸시업'],[]],
 ['하체 기본',['골반 틸팅','클램쉘'],['레그컬','레그프레스','힙어덕션','힙어브덕션'],[]],
 ['하체 강화',['프론 레그업','런지폼 고관절굽힘근 스트레칭'],['케틀벨 스모 스쿼트','스미스 스티프데드리프트','원레그 스텝업','힙쓰러스트','힙어브덕션'],[]],
 ['상체',['폼롤러 T 레이즈','폼롤러 덤벨 플라이'],['하이로우+미드로우','랫풀다운','스미스 벤치프레스','스탠딩/시티드 스미스숄더프레스','벤트오버 레터럴레이즈'],[]],
 ['허리 조심하는 날',['요방형근+이상근+햄스트링가측+비골근','골반 틸팅','클램쉘'],['레그컬','힙어브덕션','힙어덕션','케이블로우','미드로우'],['골반 틸팅']],
 ['목·어깨 조심하는 날',['목·어깨 릴리즈 세트','폼롤러 T 레이즈'],['레그컬','힙어브덕션','미드로우','케이블로우'],['목·어깨 릴리즈 세트']],
 ['신규 첫 수업',['벽서기','골반 틸팅'],['레그컬','힙어브덕션','케틀벨 스모 스쿼트','미드로우'],['벽서기']]];
function rtArc(n){const o=((D.fav||{}).__rtm||{}).old;return o&&o[n]?1:0}
function rtMine(){if(!D.db||!Array.isArray(D.db.ex)||D.db.ex.length<50||!Array.isArray(D.db.routines)||(D.fav&&D.fav.__rtm))return 0;const d=ownDb(),E=new Map(d.ex.map(e=>[e.n,e])),old={};d.routines.forEach(r=>{old[r.name]=1});const N=[];
  RTM.forEach(([n,w,m,k])=>{const nm='[내 수업] '+n,it=(s,x)=>{const e=E.get(x);return e?{s,o:0,p:e.p,n:x,set:s==='본운동'?(n==='신규 첫 수업'?'2':'3'):'1',reps:s==='본운동'?'15':/클램쉘|레그업|T 레이즈|플라이|틸팅|로테이션$/.test(x)?'15':'',sec:s==='본운동'||/클램쉘|레그업|T 레이즈|플라이|틸팅|로테이션$/.test(x)?'':'30'}:null};if(old[nm]){delete old[nm];return}
    const r={name:nm,items:w.map(x=>it('웜업',x)).concat(m.map(x=>it('본운동',x)),k.map(x=>it('홈과제',x))).filter(Boolean)};if(r.items.filter(i=>i.s==='본운동').length<3)return;try{sortRt(r)}catch(e){}N.push(r)});
  if(!N.length)return 0;d.routines=N.concat(d.routines);D.fav=D.fav||{};D.fav.__rtm={at:today(),old};D.ui.rt=N[0].name;reindex();dirty();save();return N.length}
const rtMineGo=()=>{try{rtMine()}catch(e){errLog&&errLog(e,'rtMine')}};
setTimeout(rtMineGo,7000);
{const _r=render;render=function(){if(D.ui.tab==='rt'){try{rtMine()}catch(e){errLog&&errLog(e,'rtMine')}}return _r.apply(this,arguments)}}
PRO_ACT.rtArcT=function(b){const n=b.dataset.n,g=D.fav.__rtm;if(!g)return;g.old=Object.assign({},g.old,{[n]:g.old&&g.old[n]?0:1});dirty();save();render();toast(g.old[n]?'보관함에 넣었어요':'보관함에서 꺼냈어요')};

// FE: 덜어내기 — 문구 접기·월 묶음 모양
{const st=document.createElement('style');st.textContent='.mfd{padding:8px 14px}.mfd>summary{display:flex;align-items:center;gap:8px;cursor:pointer;list-style:none;min-height:44px}.mfd>summary::-webkit-details-marker{display:none}.smo{font-weight:800;font-size:14px;padding:12px 2px 4px}';document.head.appendChild(st)}

// FF: 🔗 네이버 후기 링크 (설정·메시지 창) · 🩺 PAR-Q 한 번에 적기
function rvUrlHtml(){const u=((D.cfg||{}).reviewUrl||'').trim();return `<div class="fld" style="margin-top:12px"><div class="nm">후기 링크</div><div class="note">네이버 플레이스 주소예요. 후기 요청 글 끝에 붙어요.</div>${u?`<div class="sub" style="overflow-wrap:anywhere;margin-bottom:6px">✅ <a href="${h(u)}" target="_blank" rel="noopener">${h(u)}</a></div>`:''}<button class="btn s o" data-act="rvUrl">${u?'🔗 바꾸기':'🔗 후기 링크 넣기'}</button></div>`}
PRO_ACT.rvUrl=function(){const v=prompt('네이버 플레이스 주소를 붙여 넣어 주세요 (공유한 글을 통째로 넣어도 돼요 · 비우면 지워져요)',((D.cfg||{}).reviewUrl||''));if(v==null)return;const t=v.trim(),u=(t.match(/https?:\/\/[^\s"'<>]+/)||[])[0]||'';if(t&&!u){toast('주소를 찾지 못했어요. https:// 로 시작하는 주소를 넣어 주세요');return}D.cfg=D.cfg||{};D.cfg.reviewUrl=u;dirty();save();if(MODAL){$('#mb').innerHTML=MODAL.f();hydrate()}else render();toast(u?'후기 링크를 넣었어요':'후기 링크를 지웠어요')};
PRO_ACT.parqAll=function(b){const m=mem(b.dataset.id);if(!m)return;const f=card(m).f;parqL(m).forEach(k=>{f[k]='아니오'});dirty();save();const y=scrollY;render();scrollTo(0,y);toast('건강 문진을 적었어요')};

// FG: 🧩 통째로 두 번 들어간 운동 (같은 날 합치기에서 생김) — 찾기·정리 · 복사할 때 제외 · ✨ 마무리 추천 한 번에
const itSame=(a,b)=>{const x=kgW(a.kg),y=kgW(b.kg);return x===y||!x||!y};
function itFill(a,b){['kg','reps','set','t','int','rir','done','L','R','lr'].forEach(k=>{if(nE(a[k])&&!nE(b[k]))a[k]=b[k]});if(b.sd&&(!a.sd||!a.sd.some(Boolean)))a.sd=b.sd;if(b.ok&&!a.ok)a.ok=b.ok;const m=String(b.memo||'').trim();if(m&&!String(a.memo||'').includes(m))a.memo=a.memo?a.memo+' / '+m:m;return a}
// 이름이 3가지 이상 겹칠 때만 '통째로 두 번'으로 봄 (한두 가지는 일부러 나눠 적은 것일 수 있음)
function dupIdx(s){const I=s.items||[],o=[];I.forEach((b,j)=>{if(!b.n)return;const i=I.findIndex((a,q)=>q<j&&a.sec===b.sec&&a.n===b.n&&itSame(a,b)&&!o.some(x=>x[1]===q));if(i>=0)o.push([i,j])});return new Set(o.map(x=>I[x[1]].n)).size>=3?o:[]}
const cpItems=s=>{const X=new Set(dupIdx(s).map(x=>x[1]));return (s.items||[]).filter((_,i)=>!X.has(i))};
const dbiL=()=>D.sessions.filter(s=>mem(s.mid)&&(s.items||[]).length>5&&dupIdx(s).length).sort((a,b)=>a.date<b.date?1:-1);
function dbiHtml(){const L=dbiL();return L.length?`<div class="note">같은 날 기록을 합칠 때 같은 운동이 한 번 더 들어갔어요. 정리하면 하나씩만 남고, 무게·메모·사진은 그대로예요.</div>${L.map(s=>{const X=dupIdx(s);return `<div class="card"><div class="row"><div class="nm grow">${h(mem(s.mid).name)} <span class="sub">${md(s.date)} · ${s.items.length}개 → ${s.items.length-X.length}개</span></div><button class="btn s" data-act="dbiFix" data-id="${s.id}">정리</button></div><div class="sub" style="margin-top:4px">겹친 것: ${X.map(x=>{const k=s.items[x[0]],i=s.items[x[1]],t=sendLn(k),df=nE(k.set)||nE(i.set)||String(k.set)===String(i.set)?'':` <b>(${h(k.set)}세트만 남고 ${h(i.set)}세트는 지워요)</b>`;return h(i.n+(t?' '+t:''))+df}).join(' · ')}</div></div>`}).join('')}`:'<div class="bx g">모두 정리했어요 👏</div>'}
let DBU=null;
Object.assign(PRO_ACT,{dbiO(){DBU=null;openM('🧩 운동이 두 번 들어간 수업',()=>dbiHtml()+(DBU?`<button class="btn o w" style="margin-top:8px" data-act="dbiUn">↩ 방금 정리한 것 되돌리기</button>`:''))},
  dbiFix(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;const X=dupIdx(s);DBU={id:s.id,items:JSON.stringify(s.items)};X.forEach(([i,j])=>itFill(s.items[i],s.items[j]));const D2=new Set(X.map(x=>x[1]));s.items=s.items.filter((_,i)=>!D2.has(i));dirty();save();render();toast(X.length+'개를 정리했어요')},
  dbiUn(){const s=DBU&&D.sessions.find(x=>x.id===DBU.id);if(!s)return;s.items=JSON.parse(DBU.items);DBU=null;dirty();save();render();toast('되돌렸어요')},
  finAll(){const B=[...document.querySelectorAll('#mb .fcr [data-act=fcP]')].map(e=>({dataset:Object.assign({},e.dataset)}));B.forEach(b=>PRO_ACT.fcP(b));if(B.length)toast(B.length+'가지를 적었어요. 바꾸려면 그 줄을 누르세요')}});
{const _hc=homeCard;homeCard=function(){let r=_hc.apply(this,arguments);try{const n=dbiL().length;if(n){const row=`<div class="hmt" data-act="dbiO">🧩 운동이 두 번 들어간 수업 ${n}건 <span class="sub">›</span></div>`,q=r.replace(/(<details class="hmlt"[\s\S]*?<span class="sub">)(\d+)(가지<\/span><\/summary>)/,(m,a,c,z)=>a+(+c+1)+z+row);r=q===r?hmAdd(r,row):q}}catch(e){errLog&&errLog(e,'dbi')}return r}}
{const _b=PRO_ACT.back;PRO_ACT.back=function(){const r=_b.apply(this,arguments);try{if(MODAL&&/마무리 체크/.test(MODAL.t)&&!MODAL.fa){const f0=MODAL.f;MODAL.fa=1;MODAL.f=()=>{const o=f0(),n=(o.match(/data-act="fcP"/g)||[]).length;return finQ(f1(o,n),n)};const f1=(o,n)=>{if(n<2)return o;const k=o.indexOf('</button></div>',o.lastIndexOf('class="card fcr"'))+15;return o.slice(0,k)+'<button class="btn o w finall" data-act="finAll">✨ 추천대로 다 적기 '+n+'가지</button>'+o.slice(k)};$('#mb').innerHTML=MODAL.f();hydrate()}}catch(e){errLog&&errLog(e,'finall')}return r}}
{const st=document.createElement('style');st.textContent='.rslast{white-space:normal}.rslast>span{white-space:normal!important;overflow:visible!important;line-height:1.4}.rsold{margin-top:12px}.rsold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:6px;font-weight:700;font-size:14px;list-style:none;padding:0 4px}.rsold>summary::-webkit-details-marker{display:none}.rsold>summary::after{content:"▾";margin-left:auto;color:var(--m)}.rsold[open]>summary::after{content:"▴"}.finall{margin-bottom:8px;border-color:var(--b);color:var(--b)}';document.head.appendChild(st)}

// FH: 🗑 운동 빼기 — 카드의 [🗑] · 여러 개는 [🗑 빼기] 모드 · 되돌리기는 마지막 것부터 하나씩 (지난 수업 기록은 안 건드림)
let RMS=[];
function rmBar(){let u=$('#undo');if(!RMS.length){if(u)u.style.display='none';return}
  if(!u){u=document.createElement('div');u.id='undo';u.style.cssText='position:fixed;left:12px;right:12px;bottom:84px;z-index:40;background:#333;color:#fff;border-radius:12px;padding:10px 14px;display:flex;align-items:center;gap:8px;box-shadow:0 2px 10px #0005;font-size:14px';document.body.appendChild(u)}
  const x=RMS[RMS.length-1];u.innerHTML=`<span style="flex:1">‘${h(x.it.n||'운동')}’ 뺐어요${RMS.length>1?` <span style="opacity:.75">(모두 ${RMS.length}개)</span>`:''}</span><button class="mini" data-act="undoDel" style="background:#ffd84d;color:#222;min-height:36px;flex:none">↩ 되돌리기</button>`;u.style.display='flex';clearTimeout(undoT);undoT=setTimeout(()=>{u.style.display='none';RMS=[]},10000)}
PRO_ACT.del=function(b){const s=curS(),i=+b.dataset.i,it=s&&s.items[i];if(!it)return;if(RMS.length&&(RMS[0].sid!==s.id||$('#undo').style.display==='none'))RMS=[];RMS.push({sid:s.id,i,it});s.items.splice(i,1);if(QN&&QN.rm&&!qMain(s).length)QN.rm=0;try{dirty()}catch(e){}save();render();rmBar()};
PRO_ACT.qDel=function(b){PRO_ACT.del(b)};
PRO_ACT.undoDel=function(){const x=RMS.pop(),s=x&&D.sessions.find(y=>y.id===x.sid);if(s){s.items.splice(Math.min(x.i,s.items.length),0,x.it);if(QN)QN.known.add(x.it);try{dirty()}catch(e){}save();render()}rmBar()};
PRO_ACT.qRm=function(){const s=curS();if(!s)return;if(!QN||QN.sid!==s.id)qSync(s);QN.rm=QN.rm?0:1;QN.cur=null;QN.open=0;QN.none=QN.rm?1:0;render()};
['qCur','qOpen','add','addAt'].forEach(a=>{const f=PRO_ACT[a];if(f)PRO_ACT[a]=function(){if(QN)QN.rm=0;return f.apply(this,arguments)}});
{const _q=qCurCard;qCurCard=function(s,m,it,ix){const r=_q.apply(this,arguments),k=r.lastIndexOf('</div></div>');return k<0?r:r.slice(0,k)+`<button class="qbx" data-act="qDel" data-i="${ix}" aria-label="${h(it.n)} 오늘 기록에서 빼기">🗑</button>`+r.slice(k)}}
{const _q=qRow;qRow=function(s,it,ix){const r=_q.apply(this,arguments);if(!QN||!QN.rm)return r;return r.replace(/<button class="qrk"[\s\S]*?<\/button>/,'').replace(/<\/div>$/,`<button class="qrk qrx" data-act="qDel" data-i="${ix}" aria-label="${h(it.n)} 빼기">🗑 빼기</button></div>`)}}
{const _v=qView;qView=function(s){const r=_v.apply(this,arguments);try{const e2=$('#es_2');if(!e2||!qMain(s).length)return r;let el=e2.previousElementSibling;while(el&&!(el.tagName==='BUTTON'&&el.dataset.act==='add'))el=el.id==='es_1'?null:el.previousElementSibling;if(!el)return r;const w=document.createElement('div');w.className='qrw';el.before(w);w.appendChild(el);w.insertAdjacentHTML('beforeend',`<button class="btn s o" data-act="qRm">${QN.rm?'✔ 다 뺐어요':'🗑 빼기'}</button>`);if(!QN.rm&&s.date===today()&&!qUn(s).length&&qMain(s).some(i=>qDone(s,i)))w.insertAdjacentHTML('afterend','<button class="btn w qfinb" style="margin-top:10px" data-act="back">🏁 수업 마치기</button>')}catch(e){errLog&&errLog(e,'qrm')}return r}}
{const st=document.createElement('style');st.textContent='.qb .qbx{color:#c0392b}.qrk.qrx{background:#fdecea;color:#c0392b}.qrw{display:flex;gap:8px;align-items:stretch}.qrw>button{margin:6px 0 0!important}.qrw>[data-act=add]{flex:1;width:auto;min-width:0}.qrw>[data-act=qRm]{flex:none;min-height:40px;padding:0 14px}';document.head.appendChild(st)}

// FI: 📏 바 높이(칸) — 푸시업은 낮을수록 어려움. 다른 운동도 "2칸"처럼 적은 것은 한 칸씩 ±
const kanS=(n,v)=>kanN(n,v)||/^\d+칸$/.test(kgC(v));
function barGood(i,L,si,dn){const v=barV(i);let w=null;for(let j=L.length-1;j>=0&&!w;j--)if(L[j].si<si&&L[j].i.n===i.n){const x=barV(L[j].i);if(x&&x.length===v.length)w={x,r:num(L[j].i.reps)}}if(!w)return '';const up=v.map((k,j)=>k<w.x[j]),dw=v.some((k,j)=>k>w.x[j]);
  if(!dw&&up.some(Boolean))return `${i.n} ${barNm(i.n)} ${v.length===2&&dn?v.map((k,j)=>up[j]?`${dn[j]}님 ${w.x[j]} → ${k}칸`:'').filter(Boolean).join(', '):v.length===1?`${w.x[0]} → ${v[0]}칸`:v.map((k,j)=>up[j]?`${w.x[j]} → ${k}칸`:'').filter(Boolean).join(', ')} (더 낮게)`;
  const r=num(i.reps);return v.length===1&&v[0]===w.x[0]&&r&&w.r&&r>w.r?`${i.n} ${barNm(i.n)} ${v[0]}칸 ${w.r} → ${r}회`:''}
// 같은 높이로 3번 이상, 12회 이상 했으면 한 칸 낮추기를 권함
function barNx(s,it){const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(x=>x.id===s.id),A=L.filter(x=>x.si<si&&x.i.n===it.n).map(x=>({v:barV(x.i),i:x.i})).filter(x=>x.v&&x.v.length===1).reverse();if(!A.length)return null;const v=A[0].v[0];let c=0;for(const x of A){if(x.v[0]!==v)break;c++}const r=num(A[0].i.reps);return c>=3&&v>(isExt(it.n)?0:1)&&r>=12&&!upHold(s,it.n,it.p)?{c,k:v-1,r:Math.max(8,r-5),st:A[0].i.set}:null}
const barUpH=(s,it,ix)=>{const o=barNx(s,it);return o?`<div class="qst"><div class="sub">🎯 ${o.c}번째 같은 높이예요. 한 칸 낮춰 보세요 (횟수는 줄여도 괜찮아요)</div><button data-act="qBarUp" data-i="${ix}">${o.k}칸 × ${o.r}회 했어요</button></div>`:''};
Object.assign(PRO_ACT,{qKan(b){const [s,it]=qIt(b);if(!it)return;const x=/^(\d+)(칸)?$/.exec(kgC(qPlan(s,it).kg));if(!x)return;qFill(s,it);it.kg=Math.max(isBar(it.n)&&!isExt(it.n)?1:0,+x[1]+ +b.dataset.d)+'칸';QN.cur=it;qSave()},
  qBarUp(b){const [s,it]=qIt(b),o=it&&barNx(s,it);if(!o)return;it.kg=o.k+'칸';it.reps=String(o.r);it.set=String(o.st||it.set||'3');delete it.lr;delete it.pf;it.ok=1;qGo(s,it);qSave();qSee();toast(`${it.n} · ${barNm(it.n)} ${o.k}칸 × ${o.r}회로 적었어요`)}});
['qKan','qBarUp'].forEach(a=>{const f=PRO_ACT[a];PRO_ACT[a]=function(b){const s=curS(),it=s&&s.items[+b.dataset.i];if(it&&!qDone(s,it)&&!it.pf)QSN.set(it,JSON.stringify(it));return f.apply(this,arguments)}});
// 회원 화면 '처음보다 좋아진 것'에 바 높이도 (3번 이상 한 것 중 낮아진 것만)
{const _g=gainF;gainF=function(m){const o=_g.apply(this,arguments);try{if(o.length>=3)return o;const g={},dn=duoNames(m);logOf(m.id).forEach(r=>{const v=barV(r.i);if(v&&(v.length===2)===!!dn)(g[r.i.n]=g[r.i.n]||[]).push(v)});
  Object.entries(g).filter(([,a])=>a.length>=3).forEach(([n,a])=>a[0].forEach((x,j)=>{const y=a[a.length-1][j];if(y<x)o.push({k:'b',l:`💪 ${n} ${barNm(n)}${dn?' · '+dn[j]+'님':''}`,a:fmt(x),b:fmt(y)+'칸'})}));return o.slice(0,3)}catch(e){errLog&&errLog(e,'bar');return o}}}
// 고치기 칸: KG → 바 높이(칸), 원판 계산 숨김, ±1
{const _ic=itCard;itCard=function(s,m,it,ix){let r=_ic.apply(this,arguments);if(it.sec!=='본운동'||!isBar(it.n))return r;return r.replace('<label>KG</label>',`<label>${barNm(it.n)}(칸)</label>`).replace(/<button class="mini" data-act="plO"[\s\S]*?<\/button>/,'').replace(/(<span class="sub">)KG(<\/span>)/,`$1${barNm(it.n)}$2`).replace(/<button class="mini" data-act="step"[^>]*data-f="kg"[^>]*>[^<]*<\/button>/g,'').replace(/(<span class="sub">(?:바 )?높이<\/span>)/,`$1<button class="mini" data-act="qKan" data-i="${ix}" data-d="-1">−1칸</button><button class="mini" data-act="qKan" data-i="${ix}" data-d="1">＋1칸</button>`)}}

// FJ: 🔗 세트 운동(1:1)을 운동마다 비교 — 높이·도움 무게는 작을수록, 무게는 클수록 어려움
const cmbHard=(a,b)=>a.t!==b.t||a.x==null||b.x==null||a.x===b.x?0:(a.t==='kg'?b.x>a.x:b.x<a.x)?1:-1; // a 전 → b 지금
const cmbTx=(a,b)=>`${b.n}${b.t==='bar'?' '+barNm(b.n):b.t==='ast'?' 도움 무게':''} ${a.x===0&&b.t==='kg'?'맨몸':fmt(a.x)} → ${fmt(b.x)}${b.t==='bar'?'칸 (더 낮게)':'kg'}`;
function cmbGood(i,L,si){const b=cmbP(i);if(!b)return '';let a=null,r0=null;for(let j=L.length-1;j>=0&&!a;j--)if(L[j].si<si&&L[j].i.n===i.n){a=cmbP(L[j].i);r0=num(L[j].i.reps)}if(!a)return '';const c=b.map((x,j)=>cmbHard(a[j],x));if(c.includes(-1)||b.some((x,j)=>x.t!==a[j].t))return '';
  if(c.includes(1))return b.map((x,j)=>c[j]>0?cmbTx(a[j],x):'').filter(Boolean).join(', ');const r=num(i.reps);return b.every((x,j)=>x.v===a[j].v||x.x!=null&&x.x===a[j].x)&&r&&r0&&r>r0?`${i.n} ${r0} → ${r}회`:''}
// 최근 불편감이 높거나 주의 운동이면 올리기·낮추기를 권하지 않음
const upHold=(s,n,p)=>{const m=mem(s.mid);if(!m||duoNames(m))return false;try{return !!stallPlan(m,{n,p,g:10,r:15,st:3}).hold}catch(e){return true}};
function cmbNx(m,s,it){const si=sessAsc(s.mid).findIndex(x=>x.id===s.id),A=logOf(s.mid).filter(x=>x.si<si&&x.i.n===it.n).map(x=>({q:cmbP(x.i),i:x.i})).reverse();if(!A.length||!A[0].q)return null;const q=A[0].q,key=z=>z&&z.map(x=>x.t+(x.x==null?x.v:x.x)).join('|');let c=0;for(const x of A){if(key(x.q)!==key(q))break;c++}const r=num(A[0].i.reps);if(c<4||!(r>=12)||upHold(s,it.n,it.p))return null;
  const B=q.map((x,j)=>{const e=Object.values(EX).find(e=>e.n===x.n);if(upHold(s,x.n,e?e.p:it.p))return null;const k=x.t==='bar'?(x.x>(isExt(x.n)?0:1)?x.x-1:null):x.t&&x.x>0?(z=>x.t==='kg'&&x.x<10&&z>x.x+2?x.x+1:z)(kgNext(x.n,x.x)):null;return k==null||k===x.x||x.t==='kg'&&k>x.x*1.5?null:{j,n:x.n,k,t:x.t,u:x.t==='bar'?'칸':'kg'}}).filter(Boolean);return B.length?{c,B,q,r:Math.max(8,r-5),st:A[0].i.set}:null}
const cmbUpH=(m,s,it,ix)=>{const o=cmbNx(m,s,it);return o?`<div class="qst"><div class="sub">🎯 ${o.c}번째 같은 숫자예요. 하나만 올려 보세요 (${o.r}회쯤이면 돼요)</div>${o.B.map(b=>`<button data-act="qCmUp" data-i="${ix}" data-j="${b.j}">${h(b.n.replace('스탠딩/시티드 ',''))} ${b.t==='bar'?barNm(b.n)+' ':b.t==='ast'?'도움 ':''}${fmt(b.k)}${b.u} 했어요</button>`).join('')}</div>`:''};
PRO_ACT.qCmUp=function(b){const [s,it]=qIt(b),m=it&&mem(s.mid),o=it&&cmbNx(m,s,it),x=o&&o.B.find(y=>y.j===+b.dataset.j);if(!x)return;QSN.set(it,JSON.stringify(it));it.kg=o.q.map((q,j)=>j===x.j?fmt(x.k)+(q.t==='bar'?'칸':''):q.t==='bar'?q.x+'칸':q.v).join('/');it.reps=String(o.r);it.set=String(o.st||it.set||'3');delete it.lr;delete it.pf;it.ok=1;qGo(s,it);qSave();qSee();toast(`${x.n} ${fmt(x.k)}${x.u} × ${o.r}회로 적었어요`)};
// 회원 화면 '처음보다 좋아진 것': 세트 운동에서 올라간 것도 (3번 이상)
{const _g=gainF;gainF=function(m){const o=_g.apply(this,arguments);try{if(o.length>=3||duoNames(m))return o;const g={};logOf(m.id).forEach(r=>{if(isOdd(r.i))return;const q=cmbP(r.i);if(q)(g[r.i.n]=g[r.i.n]||[]).push(q)});
  Object.values(g).filter(a=>a.length>=3).sort((a,b)=>b.length-a.length).forEach(a=>a[0].forEach((x,j)=>{const y=a[a.length-1][j];if(cmbHard(x,y)>0&&x.x>0)o.push({k:y.t==='bar'?'b':'k',l:`💪 ${y.n}${y.t==='bar'?' '+barNm(y.n):y.t==='ast'?' (도움 무게)':' (세트)'}`,a:fmt(x.x),b:fmt(y.x)+(y.t==='bar'?'칸':'kg')})}));return o.slice(0,3)}catch(e){errLog&&errLog(e,'cmb');return o}}}
{const st=document.createElement('style');st.textContent='.qst button+button{margin-top:6px}';document.head.appendChild(st)}
// 고치기 안에서도 높이+무게 세트는 운동마다 따로 (한 칸에 −2.5는 뜻이 없음)
{const _v=qView;qView=function(s){const r=_v.apply(this,arguments);try{const it=QN&&QN.open&&QN.cur,m=mem(s.mid);if(!it||!m)return r;if(!duoNames(m)){const q=cmbP({n:it.n,kg:qPlan(s,it).kg});if(!q||!q.some(x=>x.t==='bar'))return r}const k=document.querySelector('#qcur .kgr'),t=k&&qPtRows(s,m,it,s.items.indexOf(it),1);if(!t)return r;const p=k.previousElementSibling;if(p&&/^①/.test(p.textContent))p.style.display='none';k.insertAdjacentHTML('afterend',t);k.style.display='none'}catch(e){errLog&&errLog(e,'cmbv')}return r}}

// FK: 👥 두 분 세트 운동 — 57/50 은 두 분 무게(두 운동 같게), "107/65, 110/57" 은 운동마다
const duoJ=v=>{const o=[];for(let j=0;j<v.length;j+=2)o.push(v[j]+'/'+v[j+1]);return o.join(', ')};
const duoMx=(P,dn,a,x)=>({L:P.flatMap(()=>dn),N:P.flatMap(n=>[n,n]),v:a.flat(),mx:1,eq:a.every(r=>r.join()===a[0].join()),...x});
// 무게 칸은 비고 메모에만 적은 날: "107/65, 110/57"
function duoMe(s,it,l){if(!l||!nE(l.kg)||!/\+/.test(it.n||'')||!duoNames(mem(s.mid)))return '';const t=String(l.memo||'').trim();return /^\d+(\.\d+)?\/\d+(\.\d+)?(\s*,\s*\d+(\.\d+)?\/\d+(\.\d+)?)+$/.test(t)&&duoM(it.n,t)?duoM(it.n,t).a.map(x=>x.join('/')).join(', '):''}
function duoQ(s,it,P,dn){const p=qPlan(s,it),k=String(p.kg||'').trim();if(!k)return P.length===2?duoMx(P,dn,P.map(()=>['','']),{eq:0}):null;const d=duoM(it.n,k);if(d)return duoMx(P,dn,d.a,{me:nE(it.kg)&&p.x&&nE(p.x.i.kg)?1:0});if(P.length===2&&QN1.test(k))return duoMx(P,dn,P.map(()=>['','']),{eq:0,n1:kgC(k)});
  const v=k.split('/').map(x=>x.trim());if(v.length!==2||!v.every(Boolean)||v.some(x=>/[+,]/.test(x)))return null;
  const b=P.map(n=>isBar(n)),c=v.map(x=>/칸/.test(x));if(P.length===2&&b[0]!==b[1]&&c[0]!==c[1])return duoMx(P,dn,(b[0]===c[0]?v:[v[1],v[0]]).map(x=>[x,x]),{eq:0}); // 5칸/5 = 푸시업 5칸, 숄더프레스 5kg (두 분 같게)
  return {L:dn,N:[it.n,it.n],v,sep:'/',sh:b.some(Boolean)?0:1}}
PRO_ACT.qMx=function(b){const [s,it]=qIt(b),m=it&&mem(s.mid),q=it&&qPt(s,m,it);if(!q)return;const P=it.n.split('+').map(x=>x.trim()).filter(Boolean),v=q.v.slice();if(!qDone(s,it)&&!it.pf)QSN.set(it,JSON.stringify(it));qFill(s,it);it.kg=q.mx?v[0]+'/'+v[1]:P.map(()=>v.join('/')).join(', ');QN.cur=it;qSave()};
// 숫자로: 운동마다 {n,t,x:[두 분]} (같은 무게로 적은 날은 두 운동에 똑같이)
function duoCN(i){const P=String(i&&i.n||'').split('+').map(x=>x.trim()).filter(Boolean);if(P.length<2)return null;const d=duoM(i.n,i.kg),v=String(i.kg||'').split('/').map(x=>x.trim());const a=d?d.a:v.length===2&&!P.some(isBar)?P.map(()=>v):null;if(!a)return null;const o=P.map((n,j)=>{const b=isBar(n),x=a[j].map(y=>num(b?y.replace('칸',''):y));return {n,t:b?'bar':isAst(n)?'ast':'kg',x}});return o.every(q=>q.x.every(x=>x!=null))?o:null}
function duoCG(i,L,si,dn){const b=duoCN(i);if(!b)return '';let a=null;for(let j=L.length-1;j>=0&&!a;j--)if(L[j].si<si&&L[j].i.n===i.n)a=duoCN(L[j].i)||(m=>m&&duoCN({n:i.n,kg:m.a.map(x=>x.join('/')).join(', ')}))(nE(L[j].i.kg)?duoM(i.n,L[j].i.memo):null);if(!a)return '';const o=[];
  for(let j=0;j<b.length;j++){const p=duoAl(a[j].x,b[j].x);if(!p)return '';const low=b[j].t!=='kg',u=b[j].x.map((x,q)=>low?x<p[q]:x>p[q]);if(b[j].x.some((x,q)=>x!==p[q]&&!u[q]))return '';if(u.some(Boolean))o.push(`${b[j].n}${b[j].t==='bar'?' '+barNm(b[j].n):b[j].t==='ast'?' 도움 무게':''} ${duoTx(dn,p,b[j].x,u,b[j].t==='bar'?'칸':'kg')}`)}
  return o.join(', ')}
// 지난 두 번의 두 분 순서가 서로 반대로 적혔는지 (아직 안 적은 운동에서만 알림)
function duoFlip(s,it){try{if(qDone(s,it)||/\+/.test(it.n))return false;const si=sessAsc(s.mid).findIndex(x=>x.id===s.id),A=logOf(s.mid).filter(x=>x.si<si&&x.i.n===it.n).map(x=>duoV(x.i)||barV(x.i)).filter(x=>x&&x.length===2);if(A.length<2)return false;const b=A[A.length-1],a=A[A.length-2],p=duoAl(a,b);return !!p&&a[0]!==a[1]&&p[0]===a[1]&&p[1]===a[0]}catch(e){return false}}
function duoBarH(m,s,it){const si=sessAsc(s.mid).findIndex(x=>x.id===s.id),A=logOf(s.mid).filter(x=>x.si<si&&x.i.n===it.n).map(x=>({v:barV(x.i),r:num(x.i.reps)})).filter(x=>x.v&&x.v.length===2).reverse();if(!A.length)return '';let c=0;for(const x of A){if(x.v.join()!==A[0].v.join())break;c++}if(c<3||!(A[0].r>=12))return '';const dn=duoNames(m),lo=isExt(it.n)?0:1,W=dn.filter((w,j)=>A[0].v[j]>lo&&!stallPlan(m,{n:it.n,p:it.p,g:10,r:15,st:3,w,j}).hold);return W.length?`<div class="qst"><div class="sub">🎯 ${c}번째 같은 높이예요. ${h(W.join('·'))}님, 아래에서 한 칸 낮춰 보세요</div></div>`:''}
{const st=document.createElement('style');st.textContent='.qph{font-size:13px;font-weight:700;color:var(--b);margin-top:10px}.qph+.qp{margin-top:4px}.qps .mini+.mini{margin-left:6px}';document.head.appendChild(st)}
// 네 칸으로 나눈 카드는 아래에 무게가 다 보이므로 위에는 횟수·세트만
const qTxC=p=>qTxt(duoM(p.n,p.kg)&&(!nE(p.reps)||!nE(p.set))?Object.assign({},p,{kg:''}):p);

// FL: ⇄ 보내기 전에 두 분 순서 확인 (이 운동의 바로 전 기록과 반대일 때만)
function sdSwL(s){const m=s&&mem(s.mid);if(!m||!duoNames(m))return [];const si=sessAsc(m.id).findIndex(x=>x.id===s.id),A=logOf(m.id),o=[],V=i=>duoV(i)||(x=>x&&x.length===2?x:null)(barV(i));(s.items||[]).forEach((i,k)=>{if(/\+/.test(i.n||'')||i.sec!=='본운동')return;const v=V(i);if(!v||v[0]===v[1])return;const L=A.filter(x=>x.si<si&&x.i.n===i.n&&V(x.i)).pop();if(!L)return;const a=V(L.i);if(a[0]===a[1])return;const p=duoAl(a,v);if(p&&p[0]===a[1]&&p[1]===a[0]&&(v[0]>v[1])!==(a[0]>a[1]))o.push({k,i,a})});return o}
function sdSwH(s){try{const L=sdSwL(s),dn=L.length&&duoNames(mem(s.mid));return L.map(x=>`<div class="bx y sdsw" style="margin-top:8px"><b>${h(sdNm(x.i.n))}</b> ${h(sdW(x.i,mem(s.mid)).join(' '))}<br>지난번엔 ${h(dn[0])}님 ${fmt(x.a[0])} · ${h(dn[1])}님 ${fmt(x.a[1])}였어요 <button class="mini" data-act="sdSw" data-id="${s.id}" data-k="${x.k}">⇄ 바꾸기</button></div>`).join('')}catch(e){return ''}}
PRO_ACT.sdSw=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),it=s&&s.items[+b.dataset.k];if(!it||!sdSwL(s).some(x=>x.i===it))return;const k=String(it.kg),p=k.includes('/')?'/':k.includes(',')?',':'+',v=k.split(p);it.kg=v[1].trim()+p+v[0].trim();delete LC[s.mid];save();const e=b.closest('.sdsw');if(e){e.className='bx g sdsw';e.innerHTML=`✔ ${h(sdNm(it.n))} ${h(sdW(it,mem(s.mid)).join(' '))}`}};

// FM: ⚡ 브리핑 줄이기 — 지난 본운동 한 줄씩(없으면 가장 최근 본운동 날) · 시작 단추 아래 고정 · 참고는 더 보기로
function brMain(m,L,ls,last,rec){if(!L.length)return '';const F=L.map(x=>sdRp(x.i)),c=F.length>1&&F[0]&&F.every(x=>x===F[0])?F[0]:'';return `<div class="card brm"><div class="nm">${last?'지난 본운동':'최근 본운동'} <span class="sub">${ls?md(ls.date):''}${c?' · 모두 '+c:''}</span></div>${L.map(x=>{const w=sdW(x.i,m),r=c?'':sdRp(x.i),mm=String(x.i.memo||'').trim();return `<div class="brl"><b>${h(sdNm(x.i.n))}</b> <span>${h([w.length>1?'':w[0],r].filter(Boolean).join(' × '))}${rec(x)}</span>${w.length>1?`<div class="sub">${w.map(h).join('<br>')}</div>`:''}${mm?`<div class="sub">📝 ${h(mm)}</div>`:''}</div>`}).join('')}</div>`}
function brGo(m){const t=todayS(m.id),q=t?0:nxqOf(m).length,l=sessOf(m.id)[0],id=m.id,b=(a,x,o)=>`<button class="btn ${o?'o ':''}grow" data-act="${a}" data-id="${id}">${x}</button>`;return `<div class="rsgo brgo"><div class="row" style="gap:8px;flex-wrap:nowrap">${t?b('rec','▶ 오늘 수업 열기'):(q?b('rec',`🧩 담아 둔 ${q}개로`):l?b('briefGo','🔁 지난 그대로'):b('briefNew','▶ 빈 수업으로'))+(q?b('briefGo','🔁 지난 그대로',1):l?b('rec','🧩 골라서 시작',1):'')}</div></div>`}
let BRO=0;PRO_ACT.brTg=function(b){BRO=b.parentNode.open?0:1};
{const _bh=briefHtml;briefHtml=function(m){const o=_bh.apply(this,arguments);try{const d=document.createElement('template');d.innerHTML=o;const F=[],R=d.content,re=/^(체형 태그|📆 남은|🔄|불편감 변화|추천 루틴|🎯 목표 주|🪜|📈|수준 |🗣|🧭[^→]*$)/;
  const go=P=>{[...P.children].forEach(e=>{if(!e.isConnected&&!P.contains(e))return;if(re.test(e.textContent.trim())){const nx=e.nextElementSibling;F.push(e);if(/^(불편감 변화|📈)/.test(e.textContent.trim())&&nx&&/^svg$/i.test(nx.tagName))F.push(nx)}})};go(R);const c0=[...R.children].find(e=>e.textContent.trim().startsWith('🧭')&&e.textContent.includes('→'));const c=[...R.children].find(e=>e.classList.contains('card')&&e.querySelector('.nm')&&/회차/.test(e.querySelector('.nm').textContent));if(c){go(c);if(c0)c.before(c0)}
  const x=document.createElement('details');x.className='card brf';if(BRO)x.open=true;x.innerHTML='<summary class="nm" data-act="brTg">더 보기 <span class="sub">체형 · 불편감 변화 · 남은 기간 · 목표</span></summary>';F.forEach(e=>x.appendChild(e));x.insertAdjacentHTML('beforeend',`<div class="row" style="gap:8px;margin-top:10px"><button class="btn s o" data-act="goalSet" data-id="${m.id}">🎯 목표 적기·수정</button>${sessOf(m.id).length?`<button class="btn s o" data-act="briefNew" data-id="${m.id}">빈 수업으로 시작</button>`:''}</div>`);R.appendChild(x);const w=document.createElement('div');w.appendChild(R);return w.innerHTML}catch(e){errLog&&errLog(e,'brief');return o}}}
{const st=document.createElement('style');st.textContent='.brl{padding:7px 0;border-top:1px solid var(--ln);line-height:1.4;overflow-wrap:anywhere}.brm .nm+.brl{border-top:0}.brl>span{color:var(--m);font-size:14px}.brf>summary{cursor:pointer;min-height:36px;display:flex;align-items:center;gap:6px}.brgo:after{content:"";position:absolute;left:0;right:0;top:100%;height:40px;background:#eceff1}.brgo{z-index:3;background:linear-gradient(#eceff100,#eceff1 30%)}.brgo .btn{white-space:nowrap;padding-left:6px;padding-right:6px}';document.head.appendChild(st)}

// FN: 🏁 마치기 빠르게 — 다 적으면 단추 · 추천대로 적고 바로 보내기 · 두 분 이름
function qTxM(p,m){if(!duoNames(m))return qTxt(p);const w=sdW({n:p.n,kg:p.kg},m);if(w.length!==1||!/님 |두 분/.test(w[0]))return qTxt(p);const r=nE(p.reps)&&nE(p.set)?'':qTxt(Object.assign({},p,{kg:''}));return h(w[0].replace(/님 /g,' '))+(r?' × '+r:'')}
// 점수 기준 설명은 처음 두 번만 펼쳐 두고, 그다음부터는 접음
function nrsG(s,b){const n=sessAsc(s.mid).filter(x=>x.id!==s.id&&!nE(x.pre)).length;return n<2?`<div class="sub" style="margin:6px 0 ${b}px">${NRSG}</div>`:`<details class="nrg"><summary class="sub">점수 기준</summary><div class="sub">${NRSG}</div></details>`}
// 숫자로 늘어난 것이 없는 날: 오늘 사실만 (지난번과 같은 말은 피함)
function goodAny(s){const M=qMain(s),n=uniq(M.filter(i=>qDone(s,i)).map(i=>i.n)).length,a=sessAsc(s.mid),i=a.findIndex(x=>x.id===s.id),pg=String((a[i-1]||{}).good||''),k=a.slice(0,i+1).filter(x=>x.date.slice(0,7)===s.date.slice(0,7)).length;if(n>=3&&M.every(i=>qDone(s,i))&&!/가지를 모두/.test(pg))return `본운동 ${n}가지를 모두 마치셨어요`;return k>=3&&!/번째 수업/.test(pg)?`이번 달 ${k}번째 수업까지 오셨어요`:''}
function finQ(o,n){const s=curS();if(!n||!s||s.sent||!canSd(s))return o;const k=o.indexOf('<div class="row" style="gap:8px;margin-top:8px"><button class="btn o grow" data-act="finSd"');if(k<0)return o;const t=D.ui.sdk==='txt';return o.slice(0,k)+`<button class="btn w" style="margin-top:8px" data-act="finQk" data-k="${t?'txt':'img'}">✨ 추천대로 적고 ${t?'💬 글':'📷 이미지'} 보내기</button>`+o.slice(k)}
PRO_ACT.finQk=function(b){const k=b.dataset.k;PRO_ACT.finAll();PRO_ACT.finSd({dataset:{k}});toast('추천을 적었어요. 한 번 읽어 보고 보내 주세요')};
{const _q=PRO_ACT.qSame;PRO_ACT.qSame=function(){const s=curS(),u=s?qUn(s).length:0,r=_q.apply(this,arguments);qEndGo(s,u);return r}}
{const _q=PRO_ACT.qNext;PRO_ACT.qNext=function(){const s=curS(),u=s?qUn(s).length:0,r=_q.apply(this,arguments);qEndGo(s,u);return r}}
function qEndGo(s,u){if(!s||!u||qUn(s).length||MODAL)return;setTimeout(()=>{const e=document.querySelector('.qfinb');if(!e)return;const r=e.getBoundingClientRect();if(r.bottom>innerHeight-90||r.top<120)e.scrollIntoView({block:'center',behavior:'smooth'})},60)}
{const st=document.createElement('style');st.textContent='.nrg{margin:4px 0}.nrg>summary{cursor:pointer;display:inline-block;padding:4px 0}';document.head.appendChild(st)}
['del','undoDel'].forEach(k=>{const f=PRO_ACT[k];PRO_ACT[k]=function(){const y=scrollY,r=f.apply(this,arguments);if(!MODAL&&Math.abs(scrollY-y)>1)scrollTo(0,y);return r}}); // 빼도 보던 자리 그대로

// FO: 👤 회원 화면 짧게 — 카드 한 줄 정리 · 지난 무게에 두 분 이름 · 운동 이름 → 전체 기록
function l3Duo(i,m){const d=duoNames(m);if(!d||nE(i.kg)||/\+/.test(i.n||''))return null;const b=isBar(i.n),v=b?barV(i):duoV(i);return v&&v.length===2&&v.every(x=>x!=null)?v.map((x,k)=>({n:d[k],v:+x,b})):null}
// 지난 칸과 두 분 순서가 뒤집혀 보이면 오른 것으로 세지 않음
function l3Sw(a,b){const x=a.map(q=>q.v),y=b.map(q=>q.v);if(x[0]===x[1]||y[0]===y[1])return false;const p=duoAl(x,y);return !!p&&p[0]===x[1]&&p[1]===x[0]}
const l3Pv=(a,b)=>a&&!l3Sw(a,b)?a:null;
let L3F=new Set();
PRO_ACT.l3Ex=function(b){const m=mem(b.dataset.m),n=b.dataset.n;if(!m)return;L3F=new Set();
  openM('📒 '+n,()=>{const L=exHist(m.id,n).slice().reverse();let t=null,fl=0;const R=L.slice(0,40).map(({s,i})=>{const d=l3Duo(i,m);let sw=false;if(d&&t){sw=l3Sw(d,t);if(!sw&&duoAl(d.map(q=>q.v),t.map(q=>q.v)))t=d;else if(sw)t=[{...d[0],v:d[1].v},{...d[1],v:d[0].v}]}else if(d&&!t)t=d;const k=L3F.has(i);if(sw)fl++;return `<div class="li l3r" data-act="l3Go" data-id="${s.id}"><small>${s.date.slice(0,4)===today().slice(0,4)?'':s.date.slice(2,4)+'년 '}${md(s.date)}</small><span class="grow">${qTxM({n:i.n,kg:i.kg,reps:i.reps,set:i.set,lr:lrOf(i)},m)}</span>${sw||k?`<button class="mini${sw?' l3y':''}" data-act="l3Fl" data-id="${s.id}" data-k="${s.items.indexOf(i)}">${k?'↩ 되돌리기':'⇄ 바꾸기'}</button>`:'<i>›</i>'}</div>`}).join('');
    return `<div class="sub" style="margin-bottom:8px">${h(nmS(m))} · 모두 ${L.length}번${L.length>40?' · 최근 40번':''} · 누르면 그날 기록</div>${fl?`<div class="bx y">최근 기록과 두 분 순서가 반대로 보이는 날이 ${fl}번 있어요. 잘못 적힌 날만 [⇄ 바꾸기]를 눌러 주세요.</div>`:''}<div class="card">${R||'<div class="sub">아직 기록이 없어요.</div>'}</div>`})};
PRO_ACT.l3Fl=function(b){const s=D.sessions.find(x=>x.id===b.dataset.id),it=s&&s.items[+b.dataset.k];if(!it)return;const k=String(it.kg),p=k.includes('/')?'/':k.includes(',')?',':'+',v=k.split(p);if(v.length!==2)return;it.kg=v[1].trim()+p+v[0].trim();L3F.has(it)?L3F.delete(it):L3F.add(it);delete LC[s.mid];try{dirty()}catch(e){}save();const y=$('#mb').scrollTop;$('#mb').innerHTML=MODAL.f();hydrate();$('#mb').scrollTop=y};
PRO_ACT.l3Go=function(b){closeM();(PRO_ACT.open||A.open)(b)};
{const _c=closeM;closeM=function(){const r=_c.apply(this,arguments);if(L3F.size){L3F=new Set();if(D.ui.tab==='mem'){const y=scrollY;render();scrollTo(0,y)}}return r}}
PRO_ACT.mgT=function(){D.ui.mgO=D.ui.mgO?0:1;const y=scrollY;render();scrollTo(0,y)};
function memTidy(){const H=document.querySelector('#main .mdhero');if(!H)return;const w=H.querySelector(':scope>.grow'),m=mem(D.ui.mview);if(!w||!m)return;
  const k=w.querySelector('.kgn');if(k){const st=k.parentElement;if(st!==w){st.classList.add('hst');const l=lastD(m);if(l!=null)st.insertAdjacentHTML('beforeend',`<div class="hls">마지막 수업 ${l===0?'오늘':l+'일 전'}</div>`)}k.querySelectorAll('small').forEach(e=>e.textContent=e.textContent.replace(/스탠딩\s*\/\s*시티드\s*/g,''));H.appendChild(k)}else{const st=[...w.children].find(c=>!c.className&&/진행/.test(c.textContent)&&c.children.length>1);if(st)st.classList.add('hst')}
  const ps=[...w.querySelectorAll(':scope>.pyl,:scope>button')];if(ps.length){const r=document.createElement('div');r.className='hrow';ps.forEach(e=>{e.style&&(e.style.margin='0');r.appendChild(e)});w.appendChild(r)}
  const K=document.querySelector('#main .mdkey');if(K)K.querySelectorAll('button,a').forEach(e=>{const t=e.textContent.trim(),z={'📅 다음 수업 잡기':'📅 수업 잡기','🔁 고정 요일':'🔁 고정','🙋 요청 기록':'🙋 요청','📞 전화':'📞','💬 문자':'💬'}[t];if(z){e.setAttribute('aria-label',t.replace(/^\S+ /,''));e.textContent=z}});
  const c=[...document.querySelectorAll('#main>.card')].find(e=>{const f=e.firstElementChild;return f&&f.classList.contains('nm')&&/^🗂 관리/.test(f.textContent)});if(c&&!D.cfg.memDFull){const f=c.firstElementChild,o=!!D.ui.mgO;f.dataset.act='mgT';f.setAttribute('role','button');f.setAttribute('aria-expanded',o);f.classList.add('mgh');f.insertAdjacentHTML('beforeend',`<b>${o?'▴':'▾'}</b>`);if(!o)[...c.children].slice(1).forEach(e=>e.style.display='none')}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{if(D.ui.tab==='mem'&&D.ui.mview)memTidy()}catch(e){errLog&&errLog(e,'memTidy')}return r}}
{const st=document.createElement('style');st.textContent='.mdhero{flex-wrap:wrap}.mdhero>.kgn{flex:1 0 100%;margin:0}.hst{gap:2px 12px!important;margin:4px 0 0!important}.hst>div{flex:none!important;padding:0!important;align-items:baseline}.hst>div:not([style*="none;"]):not(.hls){display:flex;flex-direction:row-reverse;gap:4px}.hst>.hls{font-size:12.5px;color:var(--m)}.hrow{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:8px}.hrow>.pyl:empty{display:none}.mgh{cursor:pointer;display:flex;align-items:center;gap:6px;min-height:40px}.mgh>b{margin-left:auto}.l3c th[data-act]{cursor:pointer}.l3d{display:block;white-space:nowrap;font-size:14px;line-height:1.35}.l3d.u{color:#15803d}.l3d>i{color:var(--m)}.l3y{background:#fff3cd!important}.l3r{display:flex;gap:10px;align-items:center;min-height:44px}.l3r small{flex:none;width:58px;color:var(--m)}.l3r i{font-style:normal;color:var(--m)}';document.head.appendChild(st)}

// FP: 📅 주간 표 — 센터 앱에만 있는 수업도 보이고, 겹친 시간은 위아래로 (calDay 자체는 그대로 · 보기만)
function calGrid(d,wk,vw){const R=calDay(d,wk),oy=vw&&D.cfg.calOnly,O=R.out.filter(o=>!oy||o.m);if(oy)R.allday=[];try{csLs().filter(l=>l.date===d&&l.start).forEach(l=>{const m=l.cids.map(cMem).find(Boolean);if(!m||O.some(o=>o.m&&o.m.id===m.id&&(hm(o.s)===l.start||!attFind(d,hm(o.s),m)||attFind(d,hm(o.s),m)===l)))return;
    const t=new Date(d+'T'+l.start+':00').getTime();if(isNaN(t))return;const k=attKey(d,l.start,m.id);O.push({k:'c',t:m.name,s:t,e:t+(+l.len>0&&+l.len<=120?+l.len:lessonLen())*6e4,m,done:sameDay(m.id,d).length>0,st:attL()[k]||(attX()[k]?'':l.state==='done'?'done':ctrOff(l,l.start,sameDay(m.id,d).length>0))})})}catch(e){errLog&&errLog(e,'calGrid')}
  // 거의 같은 시각(20분 안)끼리는 칸을 위아래로 나누고, 뒤 수업과 겹치면 거기까지만 그림
  O.sort((a,b)=>a.s-b.s);const G=[];O.forEach(o=>{const g=G[G.length-1];g&&o.s-g[0].s<12e5&&o.s<Math.max(...g.map(x=>x.e))?g.push(o):G.push([o])});
  G.forEach((g,i)=>{const a=g[0].s,nx=G[i+1]?G[i+1][0].s:Infinity,z=Math.min(Math.max(a+4e4*60,Math.min(...g.map(o=>o.e))),nx),w=(z-a)/g.length;g.forEach((o,k)=>{o.vs=a+w*k;o.ve=a+w*(k+1);o.nt=g.length>1||o.ve-o.vs<33*6e4?1:0})});return {out:O,allday:R.allday}}
// 센터 앱에서 취소·노쇼한 수업은 여기서도 그렇게 보기만 (같은 시각일 때만 · 그날 기록이 있으면 한 수업으로 봄)
function ctrOff(l,t,rec){return l&&!rec&&l.start===t&&(l.state==='cancel'||l.state==='noshow')?l.state:''}
// 그 시간과 겹치는 일정 (취소·노쇼 빼고 · 센터 앱 수업까지)
function calClash(d,s,e){return calGrid(d,wkMon(d)).out.filter(o=>o.s<e&&o.e>s&&o.st!=='cancel'&&o.st!=='noshow')}
// 평소 그 요일 그 시간(앞뒤 30분)에 오던 분 · 그날 이미 잡힌 분은 빼고 많이 온 순
function calUsual(d,tm){const w=new Date(d+'T12:00:00').getDay(),mn=t=>{const x=String(t||'').split(':');return +x[0]*60+ +x[1]},t0=mn(tm),C=new Map(),add=(m,dd,t)=>{if(m&&dd!==d&&new Date(dd+'T12:00:00').getDay()===w&&Math.abs(mn(t)-t0)<=30){const k=C.get(m)||new Set();k.add(dd);C.set(m,k)}};
  calEvAll().forEach(e=>add(calMatch(e.t),iso(new Date(e.s)),hm(e.s)));csLs().forEach(l=>{if(l.state!=='cancel')add(l.cids.map(cMem).find(Boolean),l.date,l.start)});Object.keys(attL()).forEach(k=>{const p=k.split('|');if(p.length>=3&&attL()[k]==='done')add(mem(p[2]),p[0],p[1])});
  const on=new Set(calGrid(d,wkMon(d)).out.filter(o=>o.st!=='cancel').map(o=>o.m));return [...C].filter(([m])=>!on.has(m)).sort((a,b)=>b[1].size-a[1].size).slice(0,6).map(x=>x[0])}
// 비어 있는 시간 (운영 시간 안 · 한 시간 이상 · 오늘은 지금부터)
function calFreeL(d){if(d<today()||isOff(d))return [];const T=m=>new Date(d+'T00:00:00').getTime()+m*6e4,o=[];let a=T((+(D.cfg.oh)||9)*60);const z=T((+(D.cfg.ch)||22)*60);if(d===today())a=Math.max(a,Math.ceil(Date.now()/18e5)*18e5);
  calGrid(d,wkMon(d)).out.filter(x=>x.st!=='cancel').concat({s:z,e:z}).forEach(x=>{const e=Math.min(x.s,z);if(e-a>=36e5)o.push([a,e]);a=Math.max(a,x.e)});return o.map(([p,q])=>[Math.ceil(p/18e5)*18e5,q]).filter(([p,q])=>q-p>=30e5)}
PRO_ACT.calFr=function(b){CALSEL={d:b.dataset.d,tm:b.dataset.v,len:lessonLen()};calNewOpen()};
PRO_ACT.calDv=function(b){const d=dAdd(b.dataset.d,+b.dataset.n);D.ui.calD=d;D.ui.calW=wkMon(d);D.ui.calWt=today();D.ui.cdpX=d;const y=scrollY;render();scrollTo(0,y)};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='cnT'&&MODAL&&CALSEL&&e.target.value){CALSEL.tm=e.target.value;calNewOpen()}});
function cdpMore(){const P=document.querySelector('#main .cdp');if(!P||P.dataset.fp)return;P.dataset.fp=1;const d=D.ui.calD,hd=P.firstElementChild,fb=hd.querySelector('button')||hd.lastElementChild,L=ATTR,now=Date.now();
  const nav=n=>`<button class="mini cdv" data-act="calDv" data-d="${d}" data-n="${n}" aria-label="${n<0?'전날':'다음 날'}">${n<0?'‹':'›'}</button>`;fb.insertAdjacentHTML('beforebegin',nav(-1)+nav(1));
  const R=[...P.children].slice(1);if(!R.length||R[0].style.display==='none')return;const up=d===today()?L.findIndex(r=>r.st!=='cancel'&&r.st!=='noshow'&&!r.rec&&new Date(d+'T'+r.start+':00').getTime()+Math.min(r.len||50,120)*6e4>now):-1;
  if(L.length)R.forEach((e,i)=>{const r=L[i];if(!r)return;const nm=e.querySelector('b');if(nm&&!nm.dataset.act){nm.dataset.act='memOpen';nm.dataset.id=r.m.id;nm.style.cursor='pointer'}if(r.st==='cancel')return;
    const A=[];if(i===up){e.classList.add('cdnow');A.push(rowNow(r,d))}A.push(rowInf(r.m,d,1));
    e.insertAdjacentHTML('beforeend',`<div class="sub cds">${A.join(' · ')}</div>`)});
  const F=calFreeL(d);if(F.length)P.insertAdjacentHTML('beforeend',`<div class="cdf"><span class="sub">빈 시간</span>${F.map(([a,b])=>`<button class="mini" data-act="calFr" data-d="${d}" data-v="${hm(a)}">${hm(a)}~${hm(b)==='00:00'?'24:00':hm(b)}</button>`).join('')}</div>`)}
{const _cv=calDayViz;calDayViz=function(){const r=_cv.apply(this,arguments);try{if(D.ui.tab==='cal')cdpMore()}catch(e){errLog&&errLog(e,'cdpMore')}return r}}
{const st=document.createElement('style');st.textContent='.cdv{min-width:36px;text-align:center;justify-content:center;padding-left:0!important;padding-right:0!important}[aria-expanded=false]>.cdv{display:none}.cds{margin-top:2px;font-size:12px}.cds b{color:var(--b)}.cds em{font-style:normal;font-weight:700;color:#b45309}.cdnow{background:linear-gradient(#e6f4f1,#e6f4f1) padding-box;box-shadow:-4px 0 0 var(--b);margin-left:-6px;padding-left:6px!important;margin-right:-6px;padding-right:6px!important}.cdf{display:flex;gap:6px;overflow-x:auto;align-items:center;border-top:1px solid var(--ln);margin-top:8px;padding-top:8px;scrollbar-width:none}.cdf>*{flex:none}';document.head.appendChild(st)}

// FQ: 🏠 수업 홈 짧게 — 끝난 수업 접기 · 다음 수업 표시 · 저녁엔 마무리와 내일 첫 수업
function rowEnd(r){const l=+r.len;return new Date((r.d||today())+'T'+r.start+':00').getTime()+(l>0&&l<=120?l:lessonLen())*6e4}
function rowNow(r,d){const mi=Math.round((new Date(d+'T'+r.start+':00').getTime()-Date.now())/6e4);return `<b>${mi<=0?'▶ 지금':mi<60?`▶ 다음 · ${mi}분 뒤`:'▶ 다음'}</b>`}
function rowInf(m,d,ls){const l=ls&&sessOf(m.id).find(s=>s.date<d),q=remOf(m),x=ctrSum(m),ex=x&&/^\d{4}-\d\d-\d\d$/.test(x.e||'')?Math.round((new Date(x.e+'T00:00')-new Date(today()+'T00:00'))/864e5):null,A=[];if(ls)A.push(l?'지난 수업 '+md(l.date):'첫 수업');if(q!=null&&q<=3)A.push(`<em>${q<=0?'횟수 확인':'남은 '+q+'회'}</em>`);if(ex!=null&&ex<=7)A.push(`<em>${ex<0?'만기 지남':ex?'만기 '+ex+'일 전':'오늘 만기'}</em>`);return A.join(' · ')}
const rowOff=r=>r.st==='cancel'||r.st==='noshow';
// 오늘 수업이 있었고 모두 끝난 때
function dayOver(){if(!calOn())return false;const L=dayLessons(today()).filter(r=>r.st!=='cancel');return L.length>0&&L.every(r=>r.rec||rowOff(r)||rowEnd(r)<=Date.now())}
PRO_ACT.nxAll=function(b){D.ui.nxA=D.ui.nxA===b.dataset.id?'':b.dataset.id;const y=scrollY;render();scrollTo(0,y)};
PRO_ACT.tomGo=function(){D.ui.clk='tom';render();const e=document.querySelector('#main .cltiles');if(e)scrollTo({top:Math.max(0,e.getBoundingClientRect().top+scrollY-90),behavior:'smooth'})};
function homeTidy(){if(D.ui.tab!=='cls'||D.ui.sid||(D.cfg&&D.cfg.clsFull))return;const M=$('#main'),hm=M&&M.querySelector(':scope>.hmc');if(!hm)return;
  const td=[...M.children].find(e=>e.classList.contains('card')&&e.querySelector(':scope>.row [data-act=attRf]'));if(td&&!td.dataset.fq){td.dataset.fq=1;const R=[...td.children].slice(1),L=ATTR;if(L.length&&R.length>=L.length){const up=L.findIndex(r=>!rowOff(r)&&!r.rec&&rowEnd(r)>Date.now()),F=[];
      L.forEach((r,i)=>{const e=R[i],nm=e.querySelector('b');if(nm&&!nm.dataset.act){nm.dataset.act='memOpen';nm.dataset.id=r.m.id;nm.style.cursor='pointer'}if(r.rec&&r.st==='done'){const g=[...e.querySelectorAll('.tag')].find(x=>/기록함/.test(x.textContent)),b=e.querySelector('[data-act=rec]');if(g)g.remove();if(b)b.textContent='✏ 기록'}if(rowOff(r)||r.rec&&r.st==='done'){F.push([e,r]);return}const A=[];if(i===up){e.classList.add('cdnow');A.push(rowNow(r,today()))}else if(!r.rec&&rowEnd(r)<=Date.now())A.push('<em>기록 전</em>');const x=rowInf(r.m,today(),0);if(x)A.push(x);if(A.length)e.insertAdjacentHTML('beforeend',`<div class="sub cds">${A.join(' · ')}</div>`)});
      if(F.length>1){const D1=document.createElement('details');D1.className='hdn';D1.open=!!D.ui.hdO;const N=F.map(x=>nmS(x[1].m)),off=F.filter(x=>rowOff(x[1])).length;D1.innerHTML=`<summary><b>✔ 끝난 수업 ${F.length-off}건${off?` · 취소·노쇼 ${off}`:''}</b><span class="sub">${h(N.join(', '))}</span></summary>`;F.forEach(x=>D1.appendChild(x[0]));D1.addEventListener('toggle',()=>{D.ui.hdO=D1.open?1:0});td.appendChild(D1)}}}
  if(!M.querySelector('.nxc,.nxt1')&&!nxtRow()&&calOn()){const T=dayLessons(dAdd(today(),1)).filter(r=>!rowOff(r));if(T.length)hm.insertAdjacentHTML('beforebegin',`<button class="card nxt1" data-act="tomGo"><b>🌙 내일 첫 수업 ${h(T[0].start)} ${h(nmS(T[0].m))}</b><span class="sub">모두 ${T.length}건 ›</span></button>`)}}
{const _cv=clsViz;clsViz=function(){const r=_cv.apply(this,arguments);try{homeTidy()}catch(e){errLog&&errLog(e,'homeTidy')}return r}}
{const st=document.createElement('style');st.textContent='.card.wl .tag,.hdn .tag{white-space:nowrap;flex:none}.hmc>.hmg{margin-top:0}.hmc .hmb{min-height:64px;padding:8px 2px 7px}.hmc .hmi{font-size:23px}.cltiles.n5{grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:6px}.cltiles.n5 .mtl{font-size:11px;letter-spacing:-.4px}.hdn{border-top:1px solid var(--ln);padding-top:2px}.hdn>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;list-style:none;font-size:14px}.hdn>summary::-webkit-details-marker{display:none}.hdn>summary>b{flex:none;color:var(--b)}.hdn>summary>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hdn>summary::after{content:"▾";color:var(--m)}.hdn[open]>summary::after{content:"▴"}.nxt1{display:flex;width:100%;align-items:center;gap:8px;border:0;font:inherit;text-align:left;cursor:pointer;color:var(--t)}.nxt1>b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hwq{flex-wrap:nowrap!important}.hwq .bdg{white-space:nowrap}.hwq .mini{flex:none}';document.head.appendChild(st)}

// FR: 👥 회원 목록 — 찾기 맨 위 · 숫자로 거르기 · 낮은 카드 · 오늘 수업 먼저
let TODM=null,TODK='';
function todT(m){try{if(!calOn())return '';const k=today()+hhmm();if(TODK!==k||!TODM){TODK=k;TODM={};dayLessons(today()).forEach(r=>{if(!rowOff(r)&&!r.rec&&!(r.m.id in TODM))TODM[r.m.id]=r.start})}return TODM[m.id]||''}catch(e){return ''}}
function mDue(m){const x=ctrSum(m);if(!x||isLost(m)||isHold(m)||!/^\d{4}-\d\d-\d\d$/.test(x.e||''))return '';const d=Math.round((new Date(x.e+'T00:00')-new Date(today()+'T00:00'))/864e5);return d>7?'':`<b class="mdu">${d<0?'만기 지남':d?'만기 '+d+'일 전':'오늘 만기'}</b>`}
PRO_ACT.mNum=function(b){const k='n:'+b.dataset.k;D.ui.mf=D.ui.mf===k?'':k;const y=scrollY;render();scrollTo(0,y)};
{const _ms=memSorted;memSorted=function(){const f=D.ui.mf||'',q=(D.ui.mq||'').trim(),dg=/^[\d\- ]{2,}$/.test(q)?q.replace(/\D/g,''):'';let L;if(f.startsWith('n:')||dg){D.ui.mf=f.startsWith('n:')?'':f;D.ui.mq=dg?'':D.ui.mq;try{L=_ms.apply(this,arguments)}finally{D.ui.mf=f;if(dg)D.ui.mq=q}if(dg)L=L.filter(m=>String(m.phone||'').replace(/\D/g,'').includes(dg));const g=f.startsWith('n:')&&MNUM[f.slice(2)];if(g)L=L.filter(g[1])}else L=_ms.apply(this,arguments);
  if(!(D.ui.msort||'')&&!q){TODM=null;const T=L.filter(m=>todT(m)).sort((a,b)=>todT(a).localeCompare(todT(b)));if(T.length)L=T.concat(L.filter(m=>!T.includes(m)))}return L}}
function memTop(){if(D.ui.tab!=='mem'||mem(D.ui.mview))return;const M=$('#main'),hd=M&&M.firstElementChild,sb=M&&M.querySelector('[data-inp=memq]');if(!sb||M.querySelector('.msr'))return;const card=sb.closest('.card'),q=(D.ui.mq||'').trim(),w=document.createElement('div');w.className='msr';
  const bx=sb.parentElement===card?sb:sb.parentElement;w.appendChild(bx);hd.after(w);card.classList.add('mfltc');[...card.querySelectorAll('.chips')].forEach(c=>{if(!c.closest('details'))c.classList.add('mfl1')});
  const G=M.querySelector('.mgridc')||[...M.children].find(e=>e.querySelector(':scope>.li[data-act=memOpen]')),n=G?G.querySelectorAll('.mt,:scope>.li[data-act=memOpen]').length:0;
  if(G&&G.classList.contains('mgridc'))[...G.children].forEach(e=>{if(e.classList.contains('note')&&/횟수 소진/.test(e.textContent))e.style.display='none'});
  if(q&&!n)[...M.children].forEach(e=>{if(e.classList.contains('card')&&/^🔴 횟수 소진/.test(e.textContent.trim()))e.remove()});
  if(q){const R=[...M.children].filter(e=>e!==hd&&e!==w&&e!==G&&e!==card&&!e.matches('.mtiles,.mfbar,.mpan,.mnum,.mfold,#side')&&e.classList.contains('card')&&e.compareDocumentPosition(card)&Node.DOCUMENT_POSITION_PRECEDING);[...M.children].forEach(e=>{if(e!==hd&&e!==w&&e!==G&&!R.includes(e)&&!(G&&G.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING))e.style.display='none'});
    w.insertAdjacentHTML('beforeend',`<div class="sub msc">${n?`회원 ${n}명`:'이름이나 번호가 맞는 회원이 없어요'}</div>`);if(G){w.after(G);if(n&&R.length)G.after(...R)}}
  else if(String(D.ui.mf||'').startsWith('n:')&&G&&MNUM[D.ui.mf.slice(2)])G.insertAdjacentHTML('beforebegin',`<div class="row msf"><b class="grow">${MNUM[D.ui.mf.slice(2)][0]} ${n}명</b><button class="mini" data-act="mNum" data-k="${D.ui.mf.slice(2)}">✕ 전체 보기</button></div>`)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{memTop()}catch(e){errLog&&errLog(e,'memTop')}return r}}
{const st=document.createElement('style');st.textContent='input[type=search]::-webkit-search-cancel-button{display:none}.msr{margin:0 0 10px}.msc{margin:6px 4px 0}.msf{align-items:center;margin:0 2px 8px}.mnum{display:flex;gap:4px;margin-bottom:8px}.mnum button{flex:1;min-width:0;border:0;background:#fff;border-radius:10px;padding:6px 2px;min-height:48px;font:inherit;color:var(--t);cursor:pointer}.mnum b{display:block;font-size:15px}.mnum span{display:block;font-size:11px;color:#6b7280;white-space:nowrap}.mnum button.on{background:var(--b);color:#fff}.mnum button.on span{color:#fff}.mnum button:disabled{opacity:.55;cursor:default}.mfltc{background:none!important;box-shadow:none!important;border:0!important;padding:0 2px!important;margin-bottom:8px!important}.mfl1{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto;margin-top:6px!important;scrollbar-width:none}.mfl1>*{flex:none}.mt{flex-direction:row;align-items:center;text-align:left;padding:9px 8px;gap:8px;border-radius:14px;min-height:74px}.mt .mtx{margin-top:0;flex:1}.mt .mring{flex:none;width:50px;height:50px}.mt .mring>div{width:39px;height:39px}.mt .mring b{font-size:16px}.mt .mring i{font-size:8.5px;margin-top:1px}.mt .mtn{font-size:15px}.mt .mtx>.sub{padding-right:32px}.mtb{top:auto;bottom:5px;right:5px;width:34px;height:34px;font-size:15px}.mgrid{gap:8px}.mtd{color:var(--b)}.mdu{color:#b45309}';document.head.appendChild(st)}

// FS: 🙋 회원 등록 한 화면 · 🧭 등록 뒤 할 일 · 📋 문진 눌러서 적기 (저장 칸은 예전 그대로)
const RGA=['목','어깨','등','허리','골반·엉덩이','무릎','발목·발','손목·팔꿈치'];
const RGP=[['p0','심장질환·고혈압'],['p1','운동 중 흉통·어지럼'],['p2','관절·뼈 문제'],['p3','임신·최근 수술']];
const CQC={q1:[RGA,1],q4:[['앉아서 일함','서서 일함','몸 쓰는 일','운전','육아·가사','학생'],1],q5:[['1개월 이내','1~6개월','6개월 넘음','사고 뒤','출산 뒤','모름'],1],q11:[['주 1회','주 2회','주 3회','평일 오전','평일 오후','평일 저녁','주말'],1]};
const rgTok=v=>String(v||'').split(/\s*,\s*/).filter(Boolean);
const rgTog=(v,x)=>{let a=rgTok(v);if(x==='없음')return a.length===1&&a[0]==='없음'?'':'없음';a=a.filter(y=>y!=='없음');return (a.includes(x)?a.filter(y=>y!==x):a.concat(x)).join(', ')};
const rgCh=(act,k,v,on,t)=>`<button class="chip ${on?'on':''}" data-act="${act}" data-k="${k}" data-v="${h(v)}">${t||h(v)}</button>`;
const rgKeep=()=>{const y=scrollY;try{dirty()}catch(e){}TC={};save();render();scrollTo(0,y)};
function rgDup(m){const nq=x=>String(x||'').replace(/\s/g,''),n=nq(m.name),p=telOf(m);const L=D.members.filter(x=>x.id!==m.id&&!x._new&&((n&&nq(x.name)===n)||(p.length>=9&&telOf(x)===p)));return L.length?`<div class="bx y">${L.slice(0,3).map(x=>`<div class="row"><div class="grow">${p.length>=9&&telOf(x)===p?'같은 번호':'같은 이름'}의 회원이 있어요 · <b>${h(x.name)}</b></div><button class="mini" data-act="rgOpen" data-id="${x.id}">그분 열기</button></div>`).join('')}</div>`:''}
function rgHtml(m){const f=card(m).f,u=D.ui,q=rgTok(f.q1),py=u.rgPy===m.id||parqN(m)>0,pOk=!parqL(m).length&&!parqN(m);
  return `<div class="card rgc"><div class="nm">🙋 새 회원 <span class="sub">이름만 적어도 등록돼요</span></div>
  ${fld('성함 <span class="sub">2인 수업은 쉼표로 (홍길동,김철수)</span>',inp(m,'name',{ph:'성함을 먼저 적어 주세요'}))}
  ${fld('연락처',`<input type="tel" inputmode="tel" data-own="phone" data-id="${m.id}" value="${h(m.phone||'')}" placeholder="010-1234-5678">`)}<div id="rgdup">${rgDup(m)}</div>
  <div class="fld"><label>운동 목적</label><div class="chips">${GOALS.map(g=>rgCh('rgM','goal',g,m.goal===g)).join('')}</div></div>
  <div class="fld"><label>불편한 곳 <span class="sub">여러 곳 가능</span></label><div class="chips">${rgCh('rgT','q1','없음',q[0]==='없음','😊 없음')}${RGA.map(x=>rgCh('rgT','q1',x,q.includes(x))).join('')}</div></div>
  ${q.length&&q[0]!=='없음'?`<div class="fld"><label>지금 불편한 정도 <span class="sub">0 없음 · 10 가장 심함</span></label>${nrs(f,'q3')}</div>`:''}
  <div class="fld"><label>건강 문진 <span class="sub">심장·혈압 / 흉통·어지럼 / 관절·뼈 / 임신·수술</span></label><div class="chips">${pOk?`<button class="chip on" data-act="rgPn">✔ 네 가지 다 해당 없음</button>`:`<button class="chip" data-act="rgPn">네 가지 다 해당 없음</button>`}<button class="chip ${py&&!pOk?'on':''}" data-act="rgPy">해당 있음</button></div>
  ${py&&!pOk?`<div class="chips" style="margin-top:6px">${RGP.map(([k,t])=>rgCh('rgP',k,'예',f[k]==='예',t)).join('')}</div>${parqN(m)&&parqL(m).length?`<button class="mini" style="margin-top:6px" data-act="parqAll" data-id="${m.id}">나머지는 여쭤봤고 해당 없음</button>`:''}${parqN(m)?`<div class="bx r" style="margin-top:6px">의료진 소견을 확인한 뒤 진행해 주세요.</div>${fld('의사 소견·주의사항',inp(f,'h6',{ph:'들은 내용을 적어 두세요'}))}`:''}`:''}</div>
  <div class="fld"><label>개인정보·사진 촬영 동의</label><div class="chips">${rgCh('rgF','cons','예',f.cons==='예','✔ 동의하심')}${rgCh('rgF','cons','아니오',f.cons==='아니오','아직')}</div></div>
  <div class="fld"><label>어떻게 오셨나요</label><div class="chips">${SRCQ.map(x=>rgCh('rgM','src',x,m.src===x)).join('')}</div></div>
  <button class="btn w" data-act="newDone" data-id="${m.id}">✔ 등록하기</button><button class="btn o w" style="margin-top:8px" data-act="rgAll">📋 문진 전체 이어 적기 ›</button></div>`}
const rgCur=()=>mem(D.ui.mview);
Object.assign(PRO_ACT,{rgM(b){const m=rgCur();if(!m)return;m[b.dataset.k]=m[b.dataset.k]===b.dataset.v?'':b.dataset.v;rgKeep()},
  rgF(b){const m=rgCur();if(!m)return;const f=card(m).f;f[b.dataset.k]=f[b.dataset.k]===b.dataset.v?'':b.dataset.v;rgKeep()},
  rgT(b){const m=rgCur();if(!m)return;const f=card(m).f;f[b.dataset.k]=rgTog(f[b.dataset.k],b.dataset.v);if(b.dataset.k==='q1'&&m._new&&(!f.q1||f.q1==='없음'))f.q3='';rgKeep()},
  rgPn(){const m=rgCur();if(!m)return;const f=card(m).f,un=!parqL(m).length&&!parqN(m);RGP.forEach(([k])=>{f[k]=un?'':'아니오'});D.ui.rgPy='';rgKeep()},
  rgPy(){const m=rgCur();if(!m)return;const f=card(m).f,op=D.ui.rgPy===m.id;if(parqN(m))return;RGP.forEach(([k])=>{f[k]=''});D.ui.rgPy=op?'':m.id;rgKeep()},
  rgP(b){const m=rgCur();if(!m)return;const f=card(m).f;f[b.dataset.k]=f[b.dataset.k]==='예'?'':'예';D.ui.rgPy=m.id;rgKeep()},
  rgAll(){const m=rgCur();if(!m)return;D.ui.rgA=m.id;D.ui.mdk_card='q';render();scrollTo(0,0)},
  rgOpen(b){const m=rgCur(),x=mem(b.dataset.id);if(!x)return;if(m&&m._new&&!D.sessions.some(s=>s.mid===m.id)){if((m.goal||Object.values(card(m).f).some(Boolean))&&!confirm('지금 적던 새 회원 내용은 지우고 '+x.name+' 회원을 열까요?'))return;D.members.splice(D.members.indexOf(m),1)}D.ui.mview=x.id;D.ui.mid=x.id;D.ui.msub='sum';try{dirty()}catch(e){}save();render();scrollTo(0,0)}});
{const _nd=PRO_ACT.newDone;PRO_ACT.newDone=function(b){const m=mem(b.dataset.id);if(m&&m._new)D.ui.rgA='';if(m&&m._new&&String(m.name||'').trim())m.name=m.name.split(',').map(x=>x.trim()).filter(Boolean).join(',');return _nd.apply(this,arguments)}}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.f==='name'&&t.closest('.rgc'))setTimeout(()=>{const m=rgCur(),x=$('#rgdup');if(m&&x)x.innerHTML=rgDup(m)},0)});
document.addEventListener('change',e=>{const t=e.target;if(t&&t.dataset&&t.dataset.own==='phone'&&t.closest('.rgc'))setTimeout(()=>{const m=rgCur(),x=$('#rgdup');if(m&&x)x.innerHTML=rgDup(m)},0)});
// 등록 뒤 할 일: 첫 수업 기록 전까지만 (기록이 생기면 기존 「신규」 확인표로)
const cqN=m=>{const f=cf(m);return ['q1','q3','q4','q5','q6','q7','q9','q11','cons'].filter(k=>!nE(f[k])).length+(parqL(m).length?0:1)};
const cqMiss=m=>{const f=cf(m);return [[nE(f.q1),'불편한 곳'],[parqL(m).length>0,'건강 문진'],[nE(f.cons),'동의'],[nE(f.q11),'가능한 요일']].filter(x=>x[0]).map(x=>x[1])};
function rgNext(m){if(m._new||isLost(m)||sessAsc(m.id).length||!m.created||daysSince(m.created)>30)return '';const bk=rgBook(m),c=ctrSum(m),pay=num(m.total)>0||!!(c&&c.r!=null)||!!cm(m),mi=cqMiss(m);
  const row=(ok,i,t,s,b)=>`<div class="li" style="cursor:default;flex-wrap:nowrap"><div class="grow" style="min-width:0"><b>${ok?'✔':i} ${t}</b><div class="sub">${s}</div></div>${b}</div>`;
  return `<div class="card rgn"><div class="nm">🧭 다음 할 일 <span class="sub">첫 수업 전까지 보여요</span></div>${row(bk,'①','첫 수업 예약',bk?h(bk):'날짜와 시간을 골라요',bk?'':`<button class="btn s" data-act="rgBk" data-id="${m.id}">📅 예약</button>`)}${row(pay,'②','결제·횟수',pay?'들어가 있어요':inOne()?'매출 쪽으로 바로 넘어가요':'등록 횟수를 적어요',pay||!inOne()?'':`<button class="btn s" data-act="goPay" data-id="${m.id}">💰 결제</button>`)}${row(!mi.length,'③','문진',mi.length?'남은 것: '+mi.join(' · '):'중요한 것은 다 적었어요',mi.length?`<button class="btn s o" data-act="rgCard" data-id="${m.id}">📋 이어 적기</button>`:'')}</div>`}
function rgBook(m){try{if(m.nx&&m.nx.date>=today())return `${md(m.nx.date)} ${m.nx.time||''}`.trim();for(let i=0;i<14;i++){const d=dAdd(today(),i),r=dayLessons(d).find(x=>x.m.id===m.id&&!rowOff(x));if(r)return `${md(d)} ${r.start||''}`.trim()}}catch(e){}return ''}
Object.assign(PRO_ACT,{rgBk(b){const m=mem(b.dataset.id);if(m)nxBookOpen(m,null)},rgCard(b){D.ui.msub='card';D.ui.mdk_card='q';render();scrollTo(0,0)}});
{const _nc=newCheck;newCheck=function(m){return !m._new&&!sessAsc(m.id).length&&rgNext(m)?'':_nc.apply(this,arguments)}}
// 문진: 고르는 칸 → 단추 · 자주 쓰는 답 · 덜 쓰는 칸 접기
PRO_ACT.cqS=function(b){const s=b.parentElement.parentElement.querySelector('select');if(!s)return;s.value=s.value===b.dataset.v?'':b.dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}));if(['q2','p0','p1','p2','p3','cons'].includes(s.dataset.f))rgKeep();else b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x.dataset.v===s.value))};
function cardViz(){if(D.ui.tab!=='mem'||D.ui.msub==='det')return;const m=mem(D.ui.mview),M=$('#main');if(!m||!M)return;
  if(D.ui.msub==='sum'){if(M.querySelector('.rgn'))return;const x=rgNext(m);if(x){const a=M.querySelector('.mdkey')||M.querySelector('.mdhero');if(a)a.insertAdjacentHTML('afterend',x)}return}
  if(D.ui.msub!=='card'||M.querySelector('.rgc,.cqh'))return;
  if(m._new&&D.ui.rgA!==m.id){const hd=M.firstElementChild;[...M.children].forEach((e,i)=>{if(e!==hd&&e.id!=='side')e.style.display='none'});hd.insertAdjacentHTML('afterend',rgHtml(m));return}
  const f=card(m).f,F=k=>{const e=M.querySelector(`[data-f="${k}"][data-up="ctags"]`);return e&&e.closest('.fld')};
  ['q2','q7','q9','p0','p1','p2','p3','cons','h7'].forEach(k=>{const w=F(k),s=w&&w.querySelector('select');if(!s)return;const O=[...s.options].filter(o=>o.value);s.style.display='none';if(O.length>3)w.style.gridColumn='1/-1';s.insertAdjacentHTML('afterend',`<div class="chips cqs">${O.map(o=>`<button class="chip ${s.value===o.value?'on':''}" data-act="cqS" data-v="${h(o.value)}">${h(o.textContent)}</button>`).join('')}</div>`)});
  Object.keys(CQC).forEach(k=>{const w=F(k),i=w&&w.querySelector('input');if(!i)return;const T=rgTok(f[k]);i.insertAdjacentHTML('beforebegin',`<div class="chips cqs">${CQC[k][0].map(x=>rgCh('rgT',k,x,T.includes(x))).join('')}</div>`);i.placeholder='직접 적기'});
  const q0=F('q0');if(q0){const l=q0.querySelector('label'),i=q0.querySelector('input');if(l)l.textContent='① 이루고 싶은 것';if(i)i.placeholder='예: 오래 앉아도 편한 자세'}const x2=F('q2x');if(x2){if(f.q2!=='기타'&&!f.q2x)x2.style.display='none';else x2.style.gridColumn='1/-1'}
  ['n','hn'].forEach(p=>{for(let i=2;i<=4;i++){const w=F(p+i);if(w&&!f[p+i]&&!f[p+(i-1)])w.style.display='none'}});
  const q4=F('q4'),q8=F('q8');if(q4&&q8&&q4.parentElement===q8.parentElement){const L=[];for(let e=q4;e;e=e.nextElementSibling){L.push(e);if(e===q8)break}const w=document.createElement('div');q4.before(w);L.forEach(e=>w.appendChild(e));const n=['q4','q5','q6','q7','q9','q8'].filter(k=>!nE(f[k])).length;foldBox(w,'cqm',`🗒 생활·습관 더 적기 <span class="sub">${n?n+'/6 적음':'직업 · 시기 · 동작 · 수면'}</span>`)}
  const nm=M.querySelector('input[data-f=name]'),cd=nm&&nm.closest('.card'),mi=cqMiss(m);if(cd)cd.insertAdjacentHTML('beforeend',`<div class="sub cqh">${mi.length?`아직 안 여쭤본 것: <b>${mi.join(' · ')}</b>`:'✔ 중요한 것은 다 적었어요'}</div>`)}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{cardViz()}catch(e){errLog&&errLog(e,'cardViz')}return r}}
{const st=document.createElement('style');st.textContent='.rgc .fld{margin-top:12px}.rgc .chips,.cqs{display:flex;flex-wrap:wrap;gap:6px}.rgc .chip,.cqs .chip{min-height:40px;margin:0}.cqs{margin-bottom:6px}.rgc>.btn{margin-top:14px}.rgn .li .btn{flex:none}.cqh{margin-top:8px}.cqh b{color:#b45309}';document.head.appendChild(st)}

// 첫 예약: 고른 날의 빈 시간을 눌러서 (평소 시간이 아직 없는 분만)
function nxFree(){const d=($('#nxD')||{}).value,x=$('#nxFr');if(!x||!d)return;let L=[];try{calFreeL(d).forEach(([a,b])=>{for(let t=a;t+3e6<=b;t+=36e5)L.push(hm(t))})}catch(e){}L=[...new Set(L)];const gd=cevG()[wkMon(d)];x.innerHTML=!gd?'<span class="sub">이 주는 일정을 아직 못 불러와서 빈 시간을 알 수 없어요.</span>':L.length?`<div class="sub">${md(d)} ${dow(d)} 빈 시간 · 누르면 시간이 골라져요</div><div class="chips cqs" style="margin-top:6px">${L.map(t=>`<button class="chip" data-act="nxFt" data-v="${t}">${t}</button>`).join('')}</div>`:`<span class="sub">${md(d)}은 비어 있는 시간이 없어요.</span>`}
PRO_ACT.nxFt=function(b){const t=$('#nxT');if(t)t.value=b.dataset.v;b.parentElement.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b))};
{const _nb=nxBookOpen;nxBookOpen=function(m,base){const r=_nb.apply(this,arguments);try{if(m&&!base&&!sessAsc(m.id).length&&calOn()&&$('#nxD')){const i=$('#nxD');i.value=dAdd(today(),1);i.closest('.row').insertAdjacentHTML('afterend','<div id="nxFr" style="margin-top:10px"></div>');nxFree()}}catch(e){errLog&&errLog(e,'nxFree')}return r}}
document.addEventListener('change',async e=>{if(!e.target||e.target.id!=='nxD'||!$('#nxFr'))return;const w=wkMon(e.target.value);try{if(!cevG()[w])await calFetch(w,true)}catch(x){}nxFree()});

// 화면을 다시 그리는 동안, 지워지는 칸이 내는 change 는 무시 (글자는 적을 때 이미 저장됨 · 번호가 새로 매겨져 다른 칸에 들어가는 것 방지)
let RNDG=0;{const _rd=render;render=function(){RNDG++;try{return _rd.apply(this,arguments)}finally{RNDG--}}}
addEventListener('change',e=>{const t=e.target;if(RNDG&&t&&t.dataset&&t.dataset.o!=null&&e.isTrusted)e.stopImmediatePropagation()},true);

// FT: 📐 재평가 화면 — 3분 재평가·처음과 지금·사진·결과 한 장을 한 칸에. 빈 표·빈 열은 숨김
const rvNm=m=>String(m.name||'').split(/[,·]/).map(x=>x.trim()).filter(Boolean).slice(0,2).join(' · ');
function rqAuto(m){let L=[];try{L=rviFacts(m).filter(x=>x.g>0&&/^[nvk]$/.test(x.k))}catch(e){}return L.length?`<div class="card"><div class="nm">📈 수업 기록에서 달라진 것</div>${L.map(x=>`<div class="kv"><span>${h(x.l)}</span><b>${h(x.v)}</b></div>`).join('')}</div>`:''}
function revTop(m){const a=sessAsc(m.id),n=a.length,ld=lastRev(m),td=rqCol(m),after=ld?a.filter(s=>s.date>ld).length:n,F=n?rviFacts(m):[],ok=F.filter(x=>x.g>=0),bad=F.filter(x=>x.g<0),C=rv(m).cols,H=rvOrd(C).filter(c=>c.date&&(!nE(c.nrs)||Object.values(c.f||{}).some(Boolean)||Object.values(c.meas||{}).some(x=>!nE(x)))).reverse(),P=mph(m),no=consentNo(m),pr=no?[]:rviPairs(m),np=P.card.length+P.rv.length;
  let say='';try{const d=document.createElement('div');d.innerHTML=revGoHtml(m);const x=[...d.querySelectorAll('.card')].find(e=>/^💬/.test((e.querySelector('.nm')||{}).textContent||''));if(x&&n){x.querySelector('.nm').remove();say=x.innerHTML}}catch(e){}
  return `<div class="card noprint noimg"><div class="nm">📐 재평가 <span class="sub">${td?'오늘 했어요':ld?`지난번 ${md(ld)} · 그 뒤 ${after}회`:n?`아직 안 했어요 · 지금까지 ${n}회`:'첫 수업 때 재 두면 기준이 돼요'}</span></div>
   <button class="btn ${td?'o':''} w" style="margin-top:10px" data-act="rqO" data-id="${m.id}">⚡ 3분 재평가 ${td?'고치기':'시작'}</button>${!td&&ld&&after<10?`<div class="sub" style="margin-top:6px">다음 재평가는 ${10-after}회 뒤쯤이 좋아요.</div>`:''}</div>
  ${ok.length?`<div class="card"><div class="nm">↔ 처음과 지금 <span class="sub">기록에서 저절로</span></div><div class="rvt">${ok.map(x=>`<div><span>${h(x.l)}</span><b${x.g?'':' class="z"'}>${h(x.v)}</b>${x.g?'':'<i>그대로</i>'}</div>`).join('')}</div></div>`:''}
  ${bad.length?`<details class="card noprint noimg rvb"><summary class="nm">🔒 나만 보기 <span class="sub">처음보다 아쉬운 것 ${bad.length}가지</span></summary>${bad.map(x=>`<div class="kv"><span>${h(x.l)}</span><b>${h(x.v)}</b></div>`).join('')}<div class="sub">결과 이미지에는 안 들어가요.</div></details>`:''}
  ${no?'':`<div class="card noprint"><div class="nm">📷 사진 <span class="sub">${np?np+'장':'아직 없어요'}</span></div>${pr.length?`<div class="rvp" data-act="baOpen" data-id="${m.id}">${pr[0].map((p,i)=>`<div><img data-ph="${h(p)}" alt="${i?'지금':'처음'} 사진"><span>${i?'지금':'처음'} ${ghDate(p)}</span></div>`).join('')}</div>`:''}<button class="btn s o w" style="margin-top:8px" data-act="revCam" data-id="${m.id}">📷 ${np?'처음과 같은 자세로 찍기':'기준이 될 첫 사진 찍기'}</button></div>`}
  ${n?`<button class="btn w" data-act="rviOpen" data-id="${m.id}">📄 결과 한 장 만들기</button>`:''}
  ${say?`<details class="card noprint rvs" style="margin-top:10px"><summary class="nm">💬 이렇게 말해 보세요</summary>${say}</details>`:''}
  ${H.length?`<div class="card noprint"><div class="nm">🕘 지난 재평가 <span class="sub">${H.length}번</span></div>${H.map(c=>{const k=Object.values(c.f||{}).filter(Boolean).length+Object.values(c.meas||{}).filter(x=>!nE(x)).length;return `<div class="li" style="cursor:default;flex-wrap:nowrap"><div class="grow"><b>${md(c.date)}</b> <span class="sub">${[nE(c.nrs)?'':`불편감 ${h(c.nrs)}점`,k?`항목 ${k}개`:''].filter(Boolean).join(' · ')}</span></div><button class="mini" data-act="rvEdit" data-i="${C.indexOf(c)}">✏ 고치기</button></div>`}).join('')}</div>`:''}`}
const RVW=[['통증 강도 NRS','재평가 때 불편감'],['평균 통증 (전)','수업 전 불편감 평균'],['평균 통증 (후)','수업 뒤 불편감 평균'],['평균 RPE','힘든 정도 (RPE)'],['총 볼륨','총 운동량 (kg)']];
function rvTrim(t){const R=[...t.rows];if(R.length<2)return;const st=R.find(r=>/^진행 상태/.test(r.cells[0]&&r.cells[0].textContent||'')),W=st?[...st.cells].findIndex(c=>/^대기/.test(c.textContent.trim())):-1;
  const nc=R[0].cells.length;for(let i=1;i<nc;i++){const hid=st?W>0&&i>W:R.slice(1).every(r=>!r.cells[i]||/^-?$/.test(r.cells[i].textContent.trim()));if(hid)R.forEach(r=>{if(r.cells[i])r.cells[i].style.display='none'})}
  R.forEach(r=>{const c=r.cells[0],x=c&&c.textContent.trim();if(x==='평균 RIR'){r.style.display='none';return}const w=RVW.find(w=>w[0]===x);if(w)c.textContent=w[1]});if(!st)R.slice(1).forEach(r=>{if([...r.cells].slice(1).every(c=>/^-?$/.test(c.textContent.trim())))r.style.display='none'})}
function revViz(){if(D.ui.tab!=='mem'||D.ui.msub!=='rev')return;const m=mem(D.ui.mview),M=$('#main');if(!m||m._new||!M||M.querySelector('.rvtop'))return;const g=M.querySelector('.mtiles.mdt'),c0=[...M.querySelectorAll('.card')].find(e=>/^재평가 비교/.test(((e.querySelector('.nm')||{}).textContent||'').trim()));if(!c0)return;
  M.querySelectorAll('.tw table').forEach(rvTrim);if(!g)return;
  const d=document.createElement('div');d.className='rvtop';d.innerHTML=revTop(m);c0.before(d);d.style.display=c0.style.display;const w=document.createElement('div');c0.before(w);w.appendChild(c0);w.style.display=c0.style.display;foldBox(c0,'rvtb','✏ 표로 자세히 적기 <span class="sub">초기 수치 · 회차별</span>');
  const f=cf(m),C=rv(m).cols,hf=C.some(c=>Object.values(c.f||{}).some(Boolean))||EV.some(e=>f[e.k]),hm=Object.values(rv(m).m0).some(x=>!nE(x))||C.some(c=>Object.values(c.meas||{}).some(x=>!nE(x)));
  [['b',hf],['m',hm]].forEach(([k,v])=>{const t=g.querySelector(`[data-k="${k}"]`);if(t&&!v&&!t.classList.contains('on'))t.style.display='none'});const vn=[...g.children].filter(e=>e.style.display!=='none').length;if(vn>4&&innerWidth<700){g.classList.add('rvg');g.style.setProperty('--n',vn)}hydrate()}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{revViz()}catch(e){errLog&&errLog(e,'revViz')}return r}}
{const st=document.createElement('style');st.textContent='.rvt{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}.rvt>div{background:#f3f7f7;border-radius:12px;padding:10px 12px;min-width:0}.rvt>div:last-child:nth-child(odd){grid-column:1/-1}.rvt span{display:block;font-size:12px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rvt b{font-size:18px;color:#0f766e}.rvt b.z{color:#475569}.rvt i{font-style:normal;font-size:11px;color:#64748b;margin-left:6px}.rvp{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px;cursor:pointer}.rvp>div{position:relative;border-radius:12px;overflow:hidden;background:#dde5e7;aspect-ratio:3/4}.rvp img{width:100%;height:100%;object-fit:cover;display:block}.rvp span{position:absolute;left:8px;top:8px;background:rgba(15,118,110,.9);color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:3px 9px}.rvtop{margin-bottom:10px}.rvg{grid-template-columns:repeat(var(--n),minmax(0,1fr))!important;gap:6px!important}.rvg .mtl{font-size:10.5px;letter-spacing:-.6px}';document.head.appendChild(st)}

// FU: 📈 성과 화면 — 무엇을 보낼까요 · 달라진 숫자 · 늘어난 무게만 먼저
function nmA(m){return String((m&&m.name)||'').split(/[,·]/).map(x=>x.trim()).filter(Boolean).slice(0,2).join('·')}
function repTop(m){const P=report(m),k=mrKey(),dt=d=>d.replace(/-/g,'.'),ph=mph(m),np=ph.card.length+ph.rv.length,has=sessAsc(m.id).some(s=>s.date.slice(0,7)===k),sent=mrSent(m,k),b=(a,i,t,s,x)=>`<button data-act="${a}" data-id="${m.id}"><span>${i}</span><b>${t}</b><i${x?' class="'+x+'"':''}>${s}</i></button>`,U=mrGains(P.ss,99);
  const F=[[`함께한 시간`,`${P.weeks||1}주 · ${P.n}회`],['최근 30일',P.d30+'회']];if(P.pd>0)F.push(['불편감 (처음 → 최근)',`${fmt(P.p0)} → ${fmt(P.p1)}`]);if(P.vp>0)F.push(['한 번에 하는 운동량',`+${Math.round(P.vp*100)}%`]);if(P.hw>=.6)F.push(['홈 과제',pct(P.hw)]);if(P.imp.length)F.push(['재평가에서 좋아진 것',P.imp.length+'가지']);
  return `<div class="card noprint noimg"><div class="nm">📤 무엇을 보낼까요?</div><div class="rpb">${has?b('monImg','📅',`${+k.slice(5)}월 리포트`,sent?'✔ 보냈어요':'한 달 기록 · 아직 안 보냄',sent?'ok':''):b('monImg','📅','월간 리포트','지난달 것 보기')}${b('repImg','📷','성과 이미지','처음부터 지금까지')}${b('rviOpen','📄','재평가 결과','처음·지금 + 8주 계획')}${np>1&&!consentNo(m)?b('baOpen','📸','전후 사진','사진만 나란히'):''}</div></div>
  <div class="card"><div class="nm">📈 ${h(rvNm(m))} 회원님 <span class="sub">${dt(P.from)} ~ ${dt(P.to)}</span></div><div class="rvt">${F.map(x=>`<div><span>${h(x[0])}</span><b>${h(x[1])}</b></div>`).join('')}</div></div>
  ${P.rereg&&!/^🟢/.test(P.rereg)?`<div class="bx y noprint noimg" style="margin-bottom:10px">📣 ${h(P.rereg)}</div>`:''}
  ${U.length?`<div class="card"><div class="nm">🏋 늘어난 무게 <span class="sub">${U.length}가지</span></div>${U.slice(0,3).map(repUp).join('')}${U.length>3?`<button class="btn s o w noprint" style="margin-top:8px" data-act="tpT" data-s="mdk_rep" data-k="w">모두 보기 ›</button>`:''}</div>`:''}`}
const repUp=g=>`<div class="kv"><span>${h(g.n)} <span class="sub">${g.c}번</span></span><b class="up">${h(g.t)}</b></div>`;
function repViz(){if(D.ui.tab!=='mem'||D.ui.msub!=='rep')return;const m=mem(D.ui.mview),M=$('#main');if(!m||m._new||!M||M.querySelector('.rptop'))return;const g=M.querySelector('.mtiles.mdt');if(!g||!sessAsc(m.id).length)return;
  const C=[...M.querySelectorAll('.card')],c0=C.find(e=>/회원님 · \d{4}\./.test((e.querySelector(':scope>.nm')||{}).textContent||'')),c1=C.find(e=>/^총 운동/.test(e.textContent.trim()));if(!c0)return;const vis=c0.style.display,P=report(m);
  const d=document.createElement('div');d.className='rptop';d.innerHTML=repTop(m);d.style.display=vis;c0.before(d);c0.remove();if(c1)c1.remove();
  M.querySelectorAll('details').forEach(e=>{const s=e.querySelector(':scope>summary');if(s&&/^🔒 나만 보기/.test(s.textContent.trim())){e.open=false;s.style.setProperty('display','list-item','important')}});
  M.querySelectorAll('h3').forEach(e=>{const t=e.textContent.trim(),w=/^회당 운동량/.test(t)?'한 번에 하는 운동량':/^불편감 변화/.test(t)?'수업 전 불편감':'';if(!w)return;e.textContent=w;const c=e.nextElementSibling;if(c&&c.querySelector('svg'))c.insertAdjacentHTML('beforeend',`<div class="row sub"><span class="grow">${md(P.from)}</span><span>${md(P.to)}</span></div>`)});
  const h3=[...M.querySelectorAll('h3')].find(e=>/^주요 운동/.test(e.textContent)),tc=h3&&h3.nextElementSibling;if(tc){h3.textContent='🏋 늘어난 무게';const U=mrGains(P.ss,99),w=document.createElement('div');w.style.display=tc.style.display;w.innerHTML=`<div class="card">${U.length?U.map(repUp).join(''):'<div class="note">같은 운동을 두 번 이상 적고 무게가 늘면 여기에 나와요.</div>'}</div>`;tc.before(w);const q=document.createElement('div');w.appendChild(q);tc.style.display='';q.appendChild(tc);foldBox(tc,'rptb','📋 모든 운동 표로 보기 <span class="sub">그대로인 운동 · 추정 근력</span>')}
  M.querySelectorAll('button.w[data-act=repImg],button.w[data-act=monImg],button.w[data-act=baOpen]').forEach(e=>{if(!e.closest('.rptop'))e.style.display='none'});
  const vn=[...g.children].filter(e=>e.style.display!=='none').length;if(vn>4&&innerWidth<700){g.classList.add('rvg');g.style.setProperty('--n',vn)}}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{repViz()}catch(e){errLog&&errLog(e,'repViz')}return r}}
{const st=document.createElement('style');st.textContent='.rpb{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:10px}.rpb button{border:1px solid var(--ln);background:#fff;border-radius:14px;padding:12px 8px;font:inherit;color:inherit;cursor:pointer;min-width:0;text-align:center}.rpb button:first-child{background:#e6f4f1;border-color:var(--b)}.rpb button:last-child:nth-child(odd){grid-column:1/-1}.rpb span{display:block;font-size:22px;line-height:1.2}.rpb b{display:block;font-size:14.5px;margin-top:4px}.rpb i{display:block;font-style:normal;font-size:11.5px;color:#64748b;margin-top:2px}.rpb i.ok{color:#0f766e;font-weight:700}.mrc{display:flex;flex-direction:column}.mrc1{order:-1;margin-top:10px}';document.head.appendChild(st)}

// 2인 무게를 날짜순으로 이어 보며 누구 것인지 맞춤 (뒤바꿔 적은 날은 바로잡고, 애매한 날·운동은 뺌). 앞 숫자가 첫 번째 분
function duoTrk(m){const by={},out=new Map();sessAsc(m.id).forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||isAst(i.n)||isOdd(i))return;const v=duoV(i);if(v&&v.length===2&&v.every(x=>x>0))(by[i.n]=by[i.n]||[]).push([i,v])}));
  Object.values(by).forEach(L=>{let ref=null,same=0,sw=0;const T=[];L.forEach(([i,v])=>{const a=ref?duoAl(v,ref):v;if(!a)return;T.push([i,a]);if(v[0]!==v[1]){a[0]===v[0]?same++:sw++;ref=a}});if(sw&&sw===same)return;T.forEach(([i,a])=>out.set(i,sw>same?[a[1],a[0]]:a))});return out}

// FV: 🍚 영양 — 체중만으로 단백질 · 먹은 양 더하기 · 편의점 조합 · 상황별 한마디 / 🏋 운동별 — 목록 · 오래 안 한 운동 · 최근 4주 부위
const NU={mid:'',i:0,eat:[{},{}],sit:{},set:{}};
function nuSync(m){if(NU.mid===m.id)return;Object.assign(NU,{mid:m.id,i:0,eat:[{},{}],sit:{},set:{},io:[{},{}]});NFB.g={};NFB.t={}}
const nuNew=()=>({sex:'',ht:'',wt:'',act:'가벼운 활동 (주 1~3회 운동)',goal:'',med:'해당 없음'});
// 2인은 두 번째 분 값을 nut.d2에 따로 둠
function nuP(m,i){if(!m.nut)m.nut=nuNew();const d=duoNames(m);if(!i||!d)return {n:m.nut,a:m,m,who:d?d[0]:''};const n=m.nut.d2=m.nut.d2||nuNew();return {n,a:n,m:{id:m.id,name:d[1],nut:n,age:n.age,card:m.card},who:d[1]}}
function nuHist(m){const f=((m.card||{}).f)||{},t=['h0','h2','h3','h6'].map(k=>f[k]||'').join(' / '),o=[];String(t).replace(/당뇨|신장|콩팥|투석|고혈압|심장|심근|협심|심부전|임신|수유|간경화|통풍/g,(w,ix)=>{if(!/^\s*[:은는이가]?\s*(없|아님|무\b|x\b)/i.test(t.slice(ix+w.length,ix+w.length+8))&&!o.includes(w))o.push(w);return w});return o}
{const _n=nutCalc;nutCalc=function(m){const n=m.nut||{};if((!n.med||n.med==='해당 없음')&&!n.medOk){const H=nuHist(m);if(H.length)return {err:`상담카드에 “${H.join('·')}”이(가) 적혀 있어요. 식사 숫자를 안내하기 전에 지금 상태를 확인해 주세요.`,hist:H}}if((!n.med||n.med==='해당 없음')&&num(m.age)>0&&num(m.age)<18)return {err:'만 18세 미만은 성인 공식을 그대로 쓰지 않아요. 보호자·전문가와 상의해 주세요.'};return _n.apply(this,arguments)}}
const nuGoal=(n,m)=>n.goal||(/다이어트|감량/.test(m.goal||'')?'체중 감량':/근력|근육|증량|근성장/.test(m.goal||'')?'근육 증량':'체중 유지');
// 체중만 있어도 되는 단백질 범위 (목표별 g/kg는 nutCalc와 같음)
function nuPro(p,g0){const n=p.n;if(n.med&&n.med!=='해당 없음')return null;const c=nutCalc(p.m);if(c.hist||/18세/.test(c.err||''))return null;if(!c.err)return {pLo:c.pLo,pHi:c.pHi,per:c.perMeal,c};const wt=num(n.wt)||(p.who?null:lastMeas(p.m,9));if(!(wt>=25&&wt<=250))return null;const g=nuGoal(n,g0),q=g==='체중 감량'?[1.6,2]:g==='근육 증량'?[1.6,2.2]:[1.2,1.6],a=Math.round(wt*q[0]),b=Math.round(wt*q[1]);return {pLo:a,pHi:b,per:Math.round((a+b)/8),g}}
const nuEx=per=>per<=22?'닭가슴살 1팩 (약 21g)':per<=28?'닭가슴살 1팩 + 계란 1개 (약 27g)':per<=35?'닭가슴살 1팩 + 계란 2개 (약 33g)':'닭가슴살 1팩 + 계란 1개 + 그릭요거트 (약 39g)';
function nuMsg(m){const d=duoNames(m),L=[0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({p,q:nuPro(p,m)})).filter(x=>x.q);if(!L.length)return '';
  const b=x=>{const c=x.q.c;return (c?`• 에너지: 약 ${c.kcal} kcal\n`:'')+`• 단백질: ${x.q.pLo}~${x.q.pHi} g (한 끼에 약 ${x.q.per} g씩)\n• 한 끼 예: ${nuEx(x.q.per)}`+(c&&c.wk?`\n• 체중 변화는 한 주 ${c.wk[0]}~${c.wk[1]}kg 안쪽이면 무리 없는 속도예요`:'')};
  return `${m.name?nmA(m)+' ':''}회원님, 하루 식사 기준을 정리해 드려요 🍚\n\n`+(d?L.map(x=>`■ ${x.p.who}님\n${b(x)}`).join('\n\n'):'■ 하루 목표(대략)\n'+b(L[0]))+'\n\n처음부터 완벽하게 지키지 않아도 괜찮아요. 일주일에 5일만 비슷하게 맞춰도 충분해요. 식사 사진을 편하게 보내 주시면 다음 계획에 반영할게요 :)\n(개인 상태에 따라 달라질 수 있는 참고 값이에요)'}
const NUF=[['계란 1개',6],['닭가슴살 1팩',21],['고기·생선 한 접시(100g)',20],['두부 반 모',12],['그릭요거트 1컵',12],['우유·두유 1팩',6],['참치캔 1개',17],['단백질 음료 1병',20],['밥 1공기',5],['제육볶음 1접시',27],['소불고기 1접시',28],['순두부찌개',15],['국밥 1그릇',25],['김밥 1줄',12],['라면 1봉',10],['햄버거 1개',25],['샌드위치 1개',15],['식빵 2장',7],['견과 한 줌',5]],NUFN=9;
const NUC=[['든든하게','닭가슴살 1팩 + 삼각김밥 1개 + 우유','약 30~35g'],['가볍게','삶은 계란 2개 + 그릭요거트 + 바나나','약 23~28g'],['채소까지','샐러드 + 참치캔(기름 빼고) + 두유','약 22~28g'],['급할 때','프로틴바 1개 + 우유','약 21~27g']];
const NUS=[['한식·백반','고기·생선·계란 반찬을 하나 꼭 고르고, 밥은 2/3만 드셔 보세요'],['고깃집','고기는 천천히 드시고, 쌈 채소를 먼저 · 냉면이나 볶음밥은 나눠 드세요'],['국밥·찌개','건더기를 먼저 드시고 국물은 남겨 주세요 · 밥은 반 공기부터'],['면·분식','계란이나 고기 토핑을 더하고, 면은 조금 남겨 보세요'],['치킨·배달','구운 쪽을 고르고 소스는 따로 · 샐러드나 채소를 같이 시켜 보세요'],['포케·샐러드','닭·연어·두부를 넣고, 소스는 반만 뿌려 드세요'],['회식·술자리','빈속으로 가지 않기 · 안주는 고기·두부·계란부터 · 중간중간 물 한 잔'],['아침을 거를 때','계란 2개나 두유 1팩처럼 5분 안에 되는 것 하나만 드셔 보세요'],['야식 생각날 때','저녁에 단백질을 조금 더 드시고, 그래도 배고프면 그릭요거트나 두유로 가볍게'],['주말·여행','세 끼를 다 지키려 하지 말고, 하루 한 끼만 단백질을 챙겨 보세요'],['운동 1~2시간 전','바나나 1개나 고구마 반 개처럼 가볍게 · 든든한 식사는 2~3시간 전에 드세요'],['운동 끝나고','다음 식사에 단백질 한 가지와 밥을 같이 드세요 · 식사가 늦어지면 단백질 음료나 두유 1팩'],['카페','시럽 없는 음료를 고르고, 출출하면 빵보다 샌드위치나 요거트로'],['명절·가족 모임','전과 떡은 접시에 덜어서 · 고기·생선·나물을 먼저 드세요']];
vNut=function(m){nuSync(m);const d=duoNames(m);if(!d)NU.i=0;const i=NU.i,p=nuP(m,i),n=p.n,c=nutCalc(p.m),q=nuPro(p,m),lm=p.who?null:lastMeas(m,9),g=nuGoal(n,m),med=n.med&&n.med!=='해당 없음',X=D.ui.nuX,E=NU.eat[i],sum=NUF.reduce((t,f,k)=>t+f[1]*(E[k]||0),0),lastC=(m.calls||[]).filter(x=>x.t==='식단 피드백').slice(-1)[0],ch=(f,v,l,on)=>`<button class="chip ${on?'on':''}" data-act="nuSet" data-f="${f}" data-v="${h(v)}">${h(l)}</button>`;
  const sit=NUS.filter((x,k)=>NU.sit[k]),set=NUC.filter((x,k)=>NU.set[k]),fg=FB_GOOD.some((x,k)=>NFB.g[k]),ft=FB_TWEAK.filter((x,k)=>NFB.t[k]).length;
  return `<div class="card"><div class="nm">🍚 하루 목표</div>${d?`<div class="chips noimg" style="margin-top:8px">${d.map((w,k)=>`<button class="chip ${i===k?'on':''}" data-act="nuWho" data-i="${k}">${h(w)}</button>`).join('')}</div>`:''}
   <div class="noprint noimg"><div class="chips" style="margin-top:8px">${NGOAL.map(x=>ch('goal',x,x,g===x)).join('')}</div><div class="nuw"><label>체중</label>${inp(n,'wt',{im:'decimal',re:1,ph:lm?String(lm):''})}<span>kg</span></div>
   <button class="nux" data-act="nuX">${X?'▾':'▸'} 키·나이까지 넣기 <span class="sub">하루 에너지도 나와요</span></button>${X?`<div class="chips">${['남','여'].map(x=>ch('sex',x,x,n.sex===x)).join('')}</div><div class="grid g2">${fld('키 (cm)',inp(n,'ht',{im:'numeric',re:1}))}${fld('나이',inp(p.a,'age',{im:'numeric',re:1}))}</div>${fld('활동량',sel(n,'act',Object.keys(NACT),'',{}))}`:''}
   ${fld('건강 상태',sel(n,'med',NMED,''))}</div></div>
  ${c.hist?`<div class="bx y noimg" style="margin-bottom:10px">⚠ ${h(c.err)}<div class="row" style="margin-top:8px;gap:6px"><button class="btn s o grow" data-act="nuSet" data-f="med" data-v="${/임신|수유/.test(c.hist.join())?'임신·수유 중':'만성질환(당뇨·신장·심혈관 등)'}">해당돼요</button><button class="btn s o grow" data-act="nuSet" data-f="medOk" data-v="1">지금은 해당 없어요</button></div></div>`:med||/18세/.test(c.err||'')?`<div class="bx r" style="margin-bottom:10px">${h(c.err)}</div>`:!q?'<div class="bx y noimg" style="margin-bottom:10px">체중만 넣으면 하루 단백질이 바로 나와요.</div>':`<div class="card">${kv('하루 단백질',`<span class="up nub">${q.pLo}~${q.pHi} g</span>`)}${kv('한 끼에',`약 ${q.per} g`)}<div class="sub" style="margin:2px 0 8px">예: ${h(nuEx(q.per))}</div>${q.c?kv('하루 에너지',`약 ${q.c.kcal} kcal`)+(q.c.wk?kv('권장 감량 속도',`주 ${q.c.wk[0]}~${q.c.wk[1]} kg 이내`):'')+kv('지방 · 탄수화물',`약 ${q.c.fat} g · 약 ${q.c.carb} g`)+(q.c.floored?'<div class="note">감량 폭이 너무 커지지 않도록 하한에 맞췄어요.</div>':''):''}<div class="note">${n.goal?'':`‘${g}’ 기준 · `}공식으로 계산한 참고 값이에요. 2~3주마다 체중을 보며 조정해요.</div><button class="btn w" data-act="nutCopy">📋 ${d?'두 분 목표 한 번에 복사':'회원께 보낼 문구 복사'}</button></div>`}${med||c.hist||/18세/.test(c.err||'')?'':`<button class="btn o w noimg" style="margin-bottom:12px;padding:14px" data-act="cdO">🗞 식단 카드뉴스 보내기</button>${dmH(m,p,q)}${plH(m,p,q)}<button class="btn o w noimg" style="margin-bottom:12px;padding:14px" data-act="nmO" data-id="${m.id}">📅 식단 한 달 이미지 만들기</button>${wlH(m,p,q)}`}${nuIoH(m,p,q)}
  <div class="card noimg"><div class="nm">🧮 오늘 먹은 단백질 <span class="sub">누르면 더해져요</span></div><div class="nut2"><b>${sum} g</b>${q?`<span class="sub">${sum>=q.pLo?'오늘 목표를 채웠어요 👏':`목표까지 약 ${q.pLo-sum} g`}</span><i><u style="width:${Math.min(100,Math.round(sum/q.pLo*100))}%"></u></i>`:''}</div>${pdGrid(E)}${sum?'<div class="row" style="gap:6px;margin-top:8px"><button class="btn s o grow" data-act="nuEat" data-i="u">↩ 하나 빼기</button><button class="btn s o grow" data-act="nuEat" data-i="x">처음부터</button></div>':''}${pdH(m,p,q,E,sum)}</div>
  <div class="card"><div class="nm">🏪 편의점 한 끼 <span class="sub">고르면 문구가 돼요</span></div><div class="nus">${NUC.map((x,k)=>`<div class="${NU.set[k]?'on':''}" data-act="nuTog" data-k="set" data-i="${k}"><b>${h(x[0])} <span class="up">${h(x[2])}</span></b><span>${h(x[1])}</span></div>`).join('')}</div>${set.length?`<button class="btn w" data-act="nuCp" data-k="set">📋 ${set.length}가지 문구 복사</button>`:''}<details class="qd"><summary>하나씩 보기 <span class="sub">제품·양에 따라 달라요</span></summary>${FOOD_CVS.map(x=>kv(x[0],x[1])).join('')}</details></div>
  <div class="card"><div class="nm">🍽 외식·상황별 한마디 <span class="sub">고르면 문구가 돼요</span></div><div class="nus">${NUS.map((x,k)=>`<div class="${NU.sit[k]?'on':''}" data-act="nuTog" data-k="sit" data-i="${k}"><b>${h(x[0])}</b><span>${h(x[1])}</span></div>`).join('')}</div>${sit.length?`<button class="btn w" data-act="nuCp" data-k="sit">📋 ${sit.length}가지 문구 복사</button>`:''}</div>
  <div class="card noimg"><div class="nm">📸 식단 사진 피드백</div>${lastC?`<div class="sub">마지막으로 문구 복사 ${md(lastC.date)}</div>`:''}<div class="sub nul">👍 좋았던 점</div><div class="chips">${FB_GOOD.map((x,k)=>`<button class="chip ${NFB.g[k]?'on':''}" data-act="fbTog" data-k="g" data-i="${k}">${h(x)}</button>`).join('')}</div><div class="sub nul">💡 바꿀 점 ${ft}/2</div><div class="nus">${FB_TWEAK.map((x,k)=>`<div class="${NFB.t[k]?'on':''}" data-act="fbTog" data-k="t" data-i="${k}"><span>${h(x.split('(')[0].trim())}</span></div>`).join('')}</div>${fg||ft?`<pre class="msg" style="margin-top:10px">${h(nuFb(m))}</pre><button class="btn w" data-act="fbCopy">📋 문구 복사</button>${ft&&!nuNo(m)?'<button class="btn s o w" style="margin-top:8px" data-act="plFb">🤝 바꿀 점을 이번 주 약속으로</button>':''}`:'<div class="note">하나만 골라도 문구가 만들어져요.</div>'}</div>`};
function nuFb(m){const g=FB_GOOD.filter((x,i)=>NFB.g[i]),t=FB_TWEAK.filter((x,i)=>NFB.t[i]);return (m.name?nmA(m)+' ':'')+'회원님, 식사 사진 잘 봤어요 😊\n'+(g.length?'\n✔ 좋았던 점\n'+g.map(x=>'• '+x).join('\n')+'\n':'')+(t.length?'\n💡 이번 주에 바꿔 볼 점\n'+t.slice(0,2).map(x=>'• '+x).join('\n')+'\n':'')+'\n완벽보다 꾸준함이 중요해요. 다음 식사 사진도 기다릴게요!'}
const nuRe=()=>{const y=scrollY;render();scrollTo(0,y)};
Object.assign(PRO_ACT,{nuX(){D.ui.nuX=D.ui.nuX?0:1;nuRe()},nuWho(b){NU.i=+b.dataset.i;nuRe()},
  nuSet(b){const m=mem(D.ui.mview);if(!m)return;const p=nuP(m,NU.i),f=b.dataset.f,v=b.dataset.v;p.n[f]=f==='medOk'?1:v;save();nuRe()},
  nuEat(b){const E=NU.eat[NU.i],k=b.dataset.i;if(k==='x')NU.eat[NU.i]={};else if(k==='u'){const l=(E._||[]).pop();if(l!=null&&!--E[l])delete E[l]}else{E[k]=(E[k]||0)+1;(E._=E._||[]).push(k)}nuRe()},
  nuTog(b){const o=NU[b.dataset.k],i=b.dataset.i;o[i]?delete o[i]:o[i]=1;nuRe()},
  nuCp(b){const m=mem(D.ui.mview);if(!m)return;const k=b.dataset.k,L=k==='set'?NUC.filter((x,i)=>NU.set[i]).map(x=>`• ${x[1]} (단백질 ${x[2]})`):NUS.filter((x,i)=>NU.sit[i]).map(x=>`■ ${x[0]}\n• ${x[1]}`);if(!L.length)return;copy(`${nmA(m)} 회원님, ${k==='set'?'편의점에서 이렇게 고르시면 간편해요 🏪':'이럴 때는 이렇게 드셔 보세요 🍽'}\n\n${L.join(k==='set'?'\n':'\n\n')}\n\n${k==='set'?'제품마다 양이 조금씩 달라요. ':''}한 번에 다 바꾸지 않아도 괜찮아요. 하나만 골라서 해 봐요 :)`,'문구를 복사했어요. 카톡에 붙여 넣으세요.')}});
PLUS_ACT.nutCopy=function(){const m=mem(D.ui.mview);if(!m)return;const t=nuMsg(m);if(!t){toast('체중을 먼저 넣어 주세요');return}copy(t,'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','하루 목표')};
PLUS_ACT.fbTog=function(b){const k=b.dataset.k,i=b.dataset.i,o=NFB[k];if(!o[i]&&k==='t'&&FB_TWEAK.filter((x,j)=>o[j]).length>=2){toast('바꿀 점은 2가지까지가 좋아요. 하나를 빼고 골라 주세요');return}o[i]=!o[i];nuRe()};
PLUS_ACT.fbCopy=function(){const m=mem(D.ui.mview);if(!m)return;copy(nuFb(m),'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백')};

const LX={mid:'',s:'r',q:'',all:0};
function lxRows(m){const g=exStats(m,false),up={};mrGains(sessAsc(m.id),999).forEach(x=>up[x.n]=x);return Object.entries(g).map(([n,a])=>{const l=a[a.length-1];return {n,c:a.length,d:l.s.date,i:l.i,u:up[n]}})}
function lxHtml(m){const all=lxRows(m),old=x=>x.c>=3&&x.d<dAdd(today(),-28);let L=all.slice();if(LX.s==='o')L=L.filter(old);L.sort(LX.s==='r'?(a,b)=>b.d.localeCompare(a.d)||b.c-a.c:(a,b)=>b.c-a.c||b.d.localeCompare(a.d));const q=LX.q.replace(/\s/g,'').toLowerCase();if(q)L=L.filter(x=>x.n.replace(/\s/g,'').toLowerCase().includes(q));const N=LX.all||q?L.length:12,no=all.filter(old).length;
  return `<div class="chips">${[['r','최근 한'],['c','많이 한'],['o',`오래 안 한 ${no}`]].map(x=>`<button class="chip ${LX.s===x[0]?'on':''}" data-act="lxS" data-k="${x[0]}">${x[1]}</button>`).join('')}</div>${LX.s==='o'?'<div class="note">3번 이상 했는데 4주 넘게 안 한 운동이에요. 다시 넣을 만한지 살펴보세요.</div>':''}${L.slice(0,N).map(x=>`<div class="li lxr" data-act="l3Ex" data-m="${m.id}" data-n="${h(x.n)}"><div class="grow"><b>${h(sdNm(x.n))}</b><small>${md(x.d)} · ${x.c}번</small></div><span>${qTxM({n:x.i.n,kg:x.i.kg,reps:nE(x.i.kg)?x.i.reps:''},m)||'-'}${x.u?'<em>▲ 늘었어요</em>':''}</span></div>`).join('')||'<div class="sub" style="padding:14px 0">맞는 운동이 없어요.</div>'}${L.length>N?`<button class="btn s o w" style="margin-top:8px" data-act="lxA">나머지 ${L.length-N}개 더 보기</button>`:''}`}
function lxPart(m){const S=sessAsc(m.id).filter(s=>s.date>dAdd(today(),-28)),t={},ix={};DB().ex.forEach(e=>{if(!ix[e.n])ix[e.n]=e.p});S.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n)return;const k=num(i.set)||0;if(!k)return;const c=i.n.split('+').map(x=>x.trim()).filter(Boolean);(c.length>1?c.map(x=>ix[x]):[PSP.includes(i.p)?i.p:ix[i.n]]).forEach(p=>{if(PSP.includes(p))t[p]=(t[p]||0)+k})}));
  const M5=['하체전면','하체후면','가슴','등','어깨'],L=M5.concat(['팔·전완','코어·전신'].filter(p=>t[p])),mx=Math.max(1,...L.map(p=>t[p]||0)),lo=M5.filter(p=>(t[p]||0)<mx*.25),pu=(t['가슴']||0)+(t['어깨']||0);
  return `<div class="nm">💪 최근 4주 <span class="sub">수업 ${S.length}번 · 세트 수</span></div>${S.length?`<div class="lxb">${L.map(p=>`<div><span>${p}</span><i><u class="${lo.includes(p)?'lo':''}" style="width:${Math.round((t[p]||0)/mx*100)}%"></u></i><b>${t[p]||0}</b></div>`).join('')}</div>${S.length>=3&&lo.length?`<div class="bx y">다른 부위보다 적었어요: <b>${lo.join(' · ')}</b></div>`:''}${pu&&t['등']?`<div class="sub" style="margin-top:8px">등 : 가슴+어깨 = ${t['등']} : ${pu}${t['등']>=pu?' · 당기는 운동이 충분해요':' · 당기는 운동이 더 적어요'}</div>`:''}<div class="note">일부러 뺀 부위라면 그대로 두셔도 돼요.</div>`:'<div class="note">최근 4주에는 수업 기록이 없어요.</div>'}`}
function lxWeek(m){const S=sessAsc(m.id),w0=wkMon(today()),W=[];for(let i=7;i>=0;i--){const a=dAdd(w0,-7*i),z=dAdd(a,7);W.push({a,n:S.filter(s=>s.date>=a&&s.date<z).length})}const mx=Math.max(1,...W.map(x=>x.n)),n4=S.filter(s=>s.date>dAdd(today(),-28)).length;
  return `<div class="nm">📊 수업 흐름</div><div class="rvt"><div><span>지금까지</span><b>${S.length}회</b></div><div><span>최근 4주</span><b>${n4}회</b></div></div><div class="sub nul">주마다 온 횟수 (최근 8주)</div><div class="lxw">${W.map(x=>`<div><b>${x.n||''}</b><i style="height:${Math.round(x.n/mx*56)+3}px"></i><span>${md(x.a)}</span></div>`).join('')}</div>`}
function logViz(){if(D.ui.tab!=='mem'||D.ui.msub!=='log')return;const m=mem(D.ui.mview),M=$('#main');if(!m||m._new||!M||M.querySelector('.lxt')||!sessAsc(m.id).length||!M.querySelector('.mtiles.mdt'))return;if(LX.mid!==m.id)Object.assign(LX,{mid:m.id,s:'r',q:'',all:0});
  const H=t=>[...M.querySelectorAll(':scope>h3')].find(e=>vTtl(e).startsWith(t)||e.textContent.trim().startsWith(t));[['운동별',`<input id="lxQ" placeholder="🔍 운동 찾기" value="${h(LX.q)}" autocomplete="off"><div id="lxL">${lxHtml(m)}</div>`,'📋 표로 보기 · 날짜별 자세히'],['부위별',lxPart(m),'📋 주차별 표로 보기'],['주간요약',lxWeek(m),'📋 주차별 표로 보기 <span class="sub">수업 6번씩 묶음</span>']].forEach(([t,x,l],k)=>{const h3=H(t);if(!h3)return;const vis=h3.style.display,R=[];let e=h3.nextElementSibling;while(e&&e.classList.contains('card')&&!e.querySelector(':scope>[data-act=fullT]')){R.push(e);e=e.nextElementSibling}
    const d=document.createElement('div');d.className='lxt';d.style.display=vis;d.innerHTML=`<div class="card noimg">${x}</div>`;h3.before(d);const q=document.createElement('div');h3.style.display='';R.forEach(c=>c.style.display='');q.append(h3,...R);d.appendChild(q);foldBox(q,'lxf'+k,l)})}
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{logViz()}catch(e){errLog&&errLog(e,'logViz')}return r}}
document.addEventListener('input',e=>{if(!e.target||e.target.id!=='lxQ')return;LX.q=e.target.value;const m=mem(LX.mid),b=$('#lxL');if(m&&b)b.innerHTML=lxHtml(m)});
Object.assign(PRO_ACT,{lxS(b){LX.s=b.dataset.k;LX.all=0;$('#lxL').innerHTML=lxHtml(mem(LX.mid))},lxA(){LX.all=1;$('#lxL').innerHTML=lxHtml(mem(LX.mid))}});
// 이미지로 만들 때는 접어 둔 표까지 담음
{const _s=PRO_ACT.scrImg;PRO_ACT.scrImg=function(){const L=[...document.querySelectorAll('#main .lxt details.fb:not([open]),#main details.qd:not([open])')];L.forEach(e=>e.open=true);try{return _s.apply(this,arguments)}finally{L.forEach(e=>e.open=false)}}}
// 📒 날짜별 기록에 무게 그래프 (1인 · 숫자 무게 3번 이상)
{const _l=PRO_ACT.l3Ex;PRO_ACT.l3Ex=function(b){const r=_l.apply(this,arguments),m=mem(b.dataset.m),n=b.dataset.n;if(!m||!MODAL||duoNames(m)||isBar(n)||isAst(n))return r;const K=exHist(m.id,n).filter(x=>!isOdd(x.i)).map(x=>kgNum(x.i)).filter(x=>x>0);if(K.length<3)return r;const f=MODAL.f,G=`<div class="card"><div class="row"><div class="sub grow">처음 ${fmt(K[0])}kg → 최근 <b>${fmt(K[K.length-1])}kg</b></div><div class="sub">최고 ${fmt(Math.max(...K))}kg</div></div>${spark(K,'#0f766e')}</div>`;MODAL.f=()=>f().replace('<div class="card">',()=>G+'<div class="card">');const y=$('#mb');y.innerHTML=MODAL.f();hydrate();return r}}
{const st=document.createElement('style');st.textContent='.nuw{display:flex;align-items:center;gap:10px;margin:12px 0 4px}.nuw label{margin:0;font-weight:700}.nuw input{width:120px;font-size:20px;font-weight:700;text-align:center}.nux{border:0;background:none;font:inherit;font-weight:700;color:var(--b);padding:10px 0;cursor:pointer;text-align:left}.nub{font-size:20px}.nut2{margin:10px 0}.nut2 b{font-size:22px;color:#0f766e;margin-right:8px}.nut2 i{display:block;height:8px;border-radius:9px;background:#e6ebed;margin-top:8px;overflow:hidden}.nut2 u{display:block;height:100%;background:#0f766e}.nug{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.nug button{position:relative;border:1px solid var(--ln);background:#fff;border-radius:12px;padding:10px 4px;font:inherit;font-size:13px;font-weight:600;color:inherit;cursor:pointer;line-height:1.3}.nug button.on{background:#e6f4f1;border-color:var(--b)}.nug small{display:block;font-weight:400;color:#64748b;margin-top:2px}.nug em{position:absolute;top:-6px;right:-4px;min-width:20px;height:20px;line-height:20px;border-radius:10px;background:var(--b);color:#fff;font-style:normal;font-size:12px}.nus{margin:8px 0}.nus>div{border:1px solid var(--ln);border-radius:12px;padding:10px 12px;margin-top:6px;cursor:pointer}.nus>div.on{background:#e6f4f1;border-color:var(--b)}.nus b{display:block;font-size:14.5px}.nus b .up{float:right;font-size:13px}.nus span{font-size:13.5px;line-height:1.45}.nul{font-weight:700;margin:12px 0 6px}.lxr{align-items:center;gap:10px;cursor:pointer}.lxr b{font-size:15px;display:block;line-height:1.35}.lxr small{color:#64748b}.lxr>span{text-align:right;font-weight:700;font-size:14px;max-width:48%}.lxr em{display:block;font-style:normal;font-size:12px;color:#0f766e}#lxQ{margin-bottom:8px}.lxb{margin-top:10px}.lxb>div{display:grid;grid-template-columns:76px 1fr 32px;gap:8px;align-items:center;padding:5px 0;font-size:14px}.lxb i{height:12px;border-radius:9px;background:#eef2f3;overflow:hidden}.lxb u{display:block;height:100%;border-radius:9px;background:#0f766e}.lxb u.lo{background:#e0a030}.lxb b{text-align:right}.lxw{display:grid;grid-template-columns:repeat(8,1fr);gap:4px;align-items:end;text-align:center}.lxw i{display:block;background:#0f766e;border-radius:5px 5px 2px 2px;margin:2px 5px}.lxw span{font-size:10.5px;color:#64748b}.lxw b{font-size:12.5px}';document.head.appendChild(st)}

// FW: ⚡ 브리핑 — 적었던 부위 · 오래 안 한 운동 담기 · 홈 과제 확인 · 다음 회원 / 🧾 마무리 — 두 분 점수 · 예약 나중에 · 내일 첫 수업
let BRX=null;
const BRC=[[/어깨/,'어깨'],[/무릎/,'하체전면']];
function pt4(m){const t={},ix={},S=sessAsc(m.id).filter(s=>s.date>dAdd(today(),-28)&&s.date<=today());DB().ex.forEach(e=>{if(!ix[e.n])ix[e.n]=e.p});S.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n)return;const k=num(i.set)||0;if(!k)return;const c=i.n.split('+').map(x=>x.trim()).filter(Boolean);(c.length>1?c.map(x=>ix[x]):[PSP.includes(i.p)?i.p:ix[i.n]]).forEach(p=>{if(PSP.includes(p))t[p]=(t[p]||0)+k})}));return {S,t}}
partHint=function(m){const {S,t}=pt4(m);if(S.length<3)return '';const M5=['하체전면','하체후면','가슴','등','어깨'],mx=Math.max(...M5.map(p=>t[p]||0));if(!mx)return '';const cs=tg(m).c.join(' '),no=BRC.filter(x=>x[0].test(cs)).map(x=>x[1]),L=M5.filter(p=>(t[p]||0)<mx*.4&&!no.includes(p)).sort((a,b)=>(t[a]||0)-(t[b]||0)).slice(0,2);return L.length?`<div class="sub brpt">🧭 최근 4주에 적었던 부위 → <b>${L.map(p=>`${p}(${t[p]||0}세트)`).join(' · ')}</b></div>`:''}
function brOld(m){const g=exStats(m,false),a=dAdd(today(),-28),z=dAdd(today(),-240);return Object.entries(g).map(([n,x])=>({n,c:x.length,d:x[x.length-1].s.date,p:x[x.length-1].i.p})).filter(x=>x.c>=3&&x.d<a&&x.d>z&&!/\+/.test(x.n)).sort((x,y)=>y.c-x.c).slice(0,3)}
let BRT=null;
const brOn=(m,n)=>{const t=BRT&&BRT.mid===m.id?BRT:todayS(m.id);return t?t.items.some(i=>i.n===n):!!BRX&&BRX.mid===m.id&&BRX.L.includes(n)};
function brOldH(m){const L=brOld(m)||[];return L.length?`<div class="brold"><div class="sub">🕰 자주 했는데 오래 안 한 운동 <span style="font-weight:400">누르면 오늘 수업에 같이 담겨요</span></div>${L.map(x=>`<button class="chip ${brOn(m,x.n)?'on':''}" data-act="brAdd" data-id="${m.id}" data-n="${h(x.n)}">${brOn(m,x.n)?'✔':'＋'} ${h(sdNm(x.n))} <small>${Math.floor(daysSince(x.d)/7)}주 전</small></button>`).join('')}</div>`:''}
// 지난 수업에서 내 준 과제의 결과는 '오늘' 수업에 적힘. 아직 시작 전이면 눌러 둔 것을 보관했다가 시작할 때 넣음
const brhGet=m=>{const q=(D.ui.brh||{})[m.id];return q&&q.d===today()?q.v:''};
function brHw(m,l){const t=BRT||todayS(m.id),v=t?t.hwd:brhGet(m);return `<div class="sub" style="margin-top:8px">하셨는지 여쭤보고 눌러 주세요</div><div class="row" style="gap:6px;margin-top:6px;flex-wrap:nowrap">${HWD.map(x=>`<button class="btn s grow ${v===x?'':'o'}" data-act="brHw" data-id="${m.id}" data-v="${x}">${x}</button>`).join('')}</div>`}
function brNut(m){const c=(m.calls||[]).filter(x=>x.t==='식단 피드백').slice(-1)[0];return c&&daysSince(c.date)<=14?`<div class="sub" style="margin-bottom:6px">🍚 ${md(c.date)}에 식단 안내를 드렸어요 → 어떻게 드시는지 여쭤보세요</div>`:''}
{const _bh=briefHtml;briefHtml=function(m){const o=_bh.apply(this,arguments);if(!sessOf(m.id).length)return o;try{const d=document.createElement('template');d.innerHTML=o;const R=d.content.firstElementChild&&d.content.children.length===1&&d.content.firstElementChild.querySelector('.brf')?d.content.firstElementChild:d.content,tx=e=>e.textContent.trim(),K=()=>[...R.children],F=R.querySelector('details.brf');
  const top=K().filter(e=>e.classList.contains('bx')&&/^(🔙|🚫)/.test(tx(e))).sort((a,b)=>/^🔙/.test(tx(a))?-1:1);const pv=R.querySelector('.pvc');if(pv)R.prepend(pv);top.reverse().forEach(e=>R.prepend(e));
  if(F){const btn=F.querySelector(':scope>.row');[...R.querySelectorAll('.note,.sub')].filter(e=>!F.contains(e)&&(/^🏋 힘이/.test(tx(e))||/^📆 최근 4주/.test(tx(e))&&!e.closest('.bx'))).forEach(e=>btn?btn.before(e):F.appendChild(e))}
  const c=K().find(e=>e.classList.contains('card')&&e.querySelector('.nm')&&/회차/.test(e.querySelector('.nm').textContent)),x=document.createElement('template');x.innerHTML=brNut(m)+brOldH(m);if(c)c.before(x.content);const p=R.querySelector('.brpt'),q=R.querySelector('.brold');if(p&&q)q.before(p);
  const w=document.createElement('div');w.appendChild(d.content);return w.innerHTML}catch(e){errLog&&errLog(e,'brPost');return o}}}
// 오늘 이 회원 다음 수업
function brNx(m){if(!calOn())return null;const L=dayLessons(today()).filter(r=>r.m&&r.start&&r.st!=='cancel'&&r.st!=='noshow').sort((a,b)=>a.start.localeCompare(b.start)),i=L.findIndex(r=>r.m.id===m.id);return i<0?null:L.slice(i+1).find(r=>r.m.id!==m.id&&!todayS(r.m.id))||null}
{const _g=brGo;brGo=function(m){let r=_g.apply(this,arguments);const n=BRX&&BRX.mid===m.id&&!todayS(m.id)?BRX.L.length:0;if(n)r=r.replace('🔁 지난 그대로',`🔁 지난 그대로 +${n}`);let x=null;try{x=brNx(m)}catch(e){}return r+(x?`<button class="btn s o w" style="margin-top:8px" data-act="brief" data-id="${x.m.id}">다음 ${h(x.start)} ${h(x.m.name)} 브리핑 ›</button>`:'')}}
const brRe=()=>{const b=$('#mb');if(!MODAL||!b)return;const y=b.scrollTop;b.innerHTML=MODAL.f();hydrate();b.scrollTop=y};
{const _b=PRO_ACT.brief;PRO_ACT.brief=function(b){const id=b.dataset.id||D.ui.mid;if(BRX&&BRX.mid!==id)BRX=null;const r=_b.apply(this,arguments),y=$('#mb');if(y)y.scrollTop=0;return r}}
Object.assign(PRO_ACT,{brAdd(b){const id=b.dataset.id,n=b.dataset.n,t=todayS(id);if(t){pvIn(t,n);brRe();return}if(!BRX||BRX.mid!==id)BRX={mid:id,L:[]};BRX.at=Date.now();const i=BRX.L.indexOf(n);i>=0?BRX.L.splice(i,1):BRX.L.push(n);brRe()},
  brHw(b){const id=b.dataset.id,m=mem(id),v=b.dataset.v,t=todayS(id);if(t){t.hwd=t.hwd===v?'':v;try{dirty()}catch(e){}save();brRe();return}D.ui.brh=Object.fromEntries(Object.entries(D.ui.brh||{}).filter(x=>x[1].d===today()));if(brhGet(m)===v)delete D.ui.brh[id];else D.ui.brh[id]={d:today(),v};save();brRe()},
  dcLt(b){const L=dcLts();L.push(b.dataset.id);D.ui.dcL={d:today(),L:uniq(L)};save();const y=scrollY;render();scrollTo(0,y);toast('오늘은 남은 일에서 뺐어요')},
  dcD(b){const s=D.sessions.find(x=>x.id===b.dataset.id);if(!s)return;const y=scrollY,k=b.dataset.j,v=b.dataset.v;dpPut(s,p=>{if(k==='n')p.a=p.b='0';else p[k]=String(p[k])===v?'':v});const w=dpOf(s);if(w&&w.every(x=>x!=null)){DCN='';render();toast(dpTx(s))}scrollTo(0,y)},
  dcTm(){D.ui.clk='tom';render();const e=document.querySelector('.mtile.on');if(e)scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-90))}});
const dcLts=()=>D.ui.dcL&&D.ui.dcL.d===today()?D.ui.dcL.L.slice():[];
function dcDuo(m,s){const dn=duoNames(m),v=dpOf(s)||[null,null];return `<div style="width:100%;margin-top:8px"><button class="chip" data-act="dcD" data-id="${s.id}" data-j="n">😊 두 분 다 불편한 곳 없음</button><div class="sub">${NRSG}</div>${dn.map((n,j)=>`<div style="margin-top:8px"><b>${h(n)}님</b><div class="nrs" style="margin-top:4px">${[...Array(11)].map((_,i)=>`<button data-act="dcD" data-id="${s.id}" data-j="${j?'b':'a'}" data-v="${i}" class="${v[j]===i?'on':''}">${i}</button>`).join('')}</div></div>`).join('')}</div>`}
{const _r=dcRows;dcRows=function(){const o=_r.apply(this,arguments),L=dcLts();o.forEach(x=>{if(L.includes(x.m.id))x.L=x.L.filter(k=>k!=='nx');if(x.s&&DCN===x.s.id&&dpOf(x.s)&&!x.L.includes('pre'))x.L.push('pre')});return o}}
function dcTom(){if(!calOn())return '';const t=dAdd(today(),1),L=dayLessons(t).filter(r=>r.m&&r.st!=='cancel').sort((a,b)=>String(a.start).localeCompare(String(b.start)));return `<button class="btn s o w" style="margin-top:10px" data-act="dcTm">${L.length?`🌙 내일 ${L.length}명 · 첫 수업 ${h(L[0].start)} ${h(L[0].m.name)} ›`:'🌙 내일은 수업이 없어요'}</button>`}
{const _t=todayDone;todayDone=function(){const r=_t.apply(this,arguments);if(!r)return r;try{return r.replace(/<\/div>\s*$/,()=>dcTom()+'</div>')}catch(e){errLog&&errLog(e,'dcTom');return r}}}
// 브리핑에서 눌러 둔 것(운동·과제 확인)을 새로 시작한 오늘 수업에 넣음
function brPut(){const q=Object.keys(D.ui.brh||{});if(!BRX&&!q.length)return;let ch=0;q.forEach(id=>{const x=D.ui.brh[id];if(x.d!==today()){delete D.ui.brh[id];ch=1;return}const s=mem(id)&&todayS(id);if(!s)return;if(!s.hwd)s.hwd=x.v;delete D.ui.brh[id];ch=2});
  if(BRX){const m=mem(BRX.mid),s=m&&todayS(m.id);if(!m)BRX=null;else if(s){const g=exStats(m,false),L=(s.ct||0)>=BRX.at-1000?BRX.L.filter(n=>g[n]&&!s.items.some(i=>i.n===n)):[];BRX=null;L.forEach(n=>s.items.push(pvCp(g[n][g[n].length-1].i)));if(L.length){ch=2;toast(`골라 둔 운동 ${L.length}개도 담았어요`)}}}
  if(ch){if(ch>1)try{dirty()}catch(e){}save()}}
{const _rd=render;render=function(){try{brPut()}catch(e){errLog&&errLog(e,'brPut')}return _rd.apply(this,arguments)}}
{const st=document.createElement('style');st.textContent='.brold{margin:4px 0 10px}.brold .sub{font-weight:700;margin-bottom:4px}.brold .chip small{opacity:.7;font-weight:500}.brpt{margin:8px 0;font-size:14px}';document.head.appendChild(st)}

// FX: 📋 지난 수업 나란히 — 오늘 것은 빼고 그 전 5번을 옆으로. [＋]로 오늘 수업에 담기 (브리핑 · 시작 창 · 기록 화면)
const pvCp=i=>({sec:'본운동',p:i.p,n:i.n,set:i.set,reps:i.reps,rir:'',kg:'',t:i.t||'',int:i.int||'',done:'',memo:''});
const pvS=m=>{const A=sessAsc(m.id).filter(s=>s.date<today()&&s.items.some(i=>i.n)),B=A.filter(s=>s.items.some(i=>i.n&&i.sec==='본운동'));return (B.length?B:A).slice(-5).reverse()};
function pvIn(t,n){const k=t.items.findIndex(i=>i.n===n&&i.sec==='본운동');if(k>=0){const i=t.items[k];if(i.ok||!nE(i.kg)||!nE(i.done)){toast('이미 적은 운동이라 그대로 뒀어요');return}t.items.splice(k,1)}else{const x=sessAsc(t.mid).filter(s=>s.date<today()).reverse().flatMap(s=>s.items).find(i=>i.n===n&&i.sec==='본운동');if(!x)return;t.items.push(pvCp(x))}try{dirty()}catch(e){}save()}
function pvOn(m,n,rs){return rs&&RSL&&RSL.id===m.id?RSL.L.includes(n):brOn(m,n)}
function pvCard(m,rs){const S=pvS(m);if(!S.length)return '';return `<div class="card pvc"><div class="nm">📋 지난 수업 <span class="sub">${S.length>1?'옆으로 밀면 그 전 · ':''}＋ 오늘 수업에</span></div><div class="pvs">${S.map(s=>{const M=s.items.filter(i=>i.sec==='본운동'&&i.n),F=M.map(sdRp),c=F.length>1&&F[0]&&F.every(x=>x===F[0])?F[0]:'',O=['웜업','쿨다운'].map(k=>[k,uniq(s.items.filter(i=>i.sec===k&&i.n).map(i=>sdNm(i.n)))]).filter(x=>x[1].length),g=Math.floor(daysSince(s.date)),dp=dpOf(s);
  return `<div class="pvd"><div class="pvh" data-act="l3Go" data-id="${s.id}"><b>${md(s.date)}</b> <span class="sub">${g}일 전${c?' · 모두 '+h(c):''}</span><i>›</i></div>${nPre(s)!=null?`<div class="sub">😊 불편감 ${dp?h(dpTx(s)):h(String(s.pre))+'점'+(nE(s.post)?'':' → '+h(String(s.post))+'점')}</div>`:''}${M.length?M.map(i=>{const w=sdW(i,m),r=c?'':sdRp(i),mm=String(i.memo||'').trim(),on=pvOn(m,i.n,rs);return `<div class="pvr"><div><b>${h(sdNm(i.n))}</b><span>${w.length>1?w.map(h).join('<br>')+(r?'<br>'+h(r):''):h([w[0],r].filter(Boolean).join(' × '))}</span>${mm?`<small>📝 ${h(mm)}</small>`:''}</div><button class="${on?'on':''}" data-act="pvAdd" data-id="${m.id}" data-n="${h(i.n)}" data-rs="${rs?1:''}" aria-label="${h(i.n)} 오늘 수업에 담기">${on?'✔':'＋'}</button></div>`}).join(''):'<div class="sub" style="padding:8px 0">본운동 기록은 없어요</div>'}${O.map(x=>`<div class="sub pvo">${x[0]}: ${h(x[1].join(', '))}</div>`).join('')}${s.note?`<div class="sub pvo">📝 ${h(s.note)}</div>`:''}</div>`}).join('')}</div></div>`}
brMain=function(m,L,ls,last,rec){const c=pvCard(m);if(!c)return '';const T=L.map(x=>[x,rec(x)]).filter(x=>x[1]);return c+(T.length?`<div class="card" style="padding:10px 14px">${T.map(([x,t])=>`<div>${t} <b>${h(sdNm(x.i.n))}</b></div>`).join('')}</div>`:'')};
// 오늘 만들어 둔 수업은 잠깐 빼고 계산 → 브리핑은 언제나 '그 전 수업' 기준
{const _bh=briefHtml;briefHtml=function(m){const t=todayS(m.id),T=today();if(!D.sessions.some(s=>s.mid===m.id&&s.date>=T))return _bh.apply(this,arguments);const A=D.sessions,r0=remain(m);let o='',r1=null;try{BRT=t||null;D.sessions=A.filter(s=>s.mid!==m.id||s.date<T);delete LC[m.id];r1=remain(m);o=_bh.apply(this,arguments)}finally{D.sessions=A;delete LC[m.id];BRT=null}
  if(r0!=null&&r1!=null&&r0!==r1)o=o.replace(`남은 ${r1}회`,`남은 ${r0}회`);return t?o.replace(/다음 (\d+회차)/,'오늘 $1'):o}}
const pvKeep=f=>{const a=[...document.querySelectorAll('.pvs')].map(e=>e.scrollLeft);f();document.querySelectorAll('.pvs').forEach((e,i)=>{if(a[i])e.scrollLeft=a[i]})};
{const _r=brRe;PRO_ACT.pvAdd=function(b){const id=b.dataset.id,n=b.dataset.n,t=todayS(id);pvKeep(()=>{if(b.dataset.rs&&RSL&&RSL.id===id&&!t)PRO_ACT.rsT({dataset:{n}});else PRO_ACT.brAdd({dataset:{id,n}});if(!MODAL){const y=scrollY;render();scrollTo(0,y)}});PVD=!!t&&!!MODAL}}
let PVD=false;
{const _c=closeM;closeM=function(){const r=_c.apply(this,arguments);if(PVD){PVD=false;const y=scrollY;render();scrollTo(0,y)}return r}}
{const _t=rsTop;rsTop=function(m){return _t.apply(this,arguments)+pvCard(m,1)}}
PRO_ACT.pvO=function(b){const m=mem(b.dataset.id);if(!m)return;openM('📋 지난 수업 · '+m.name,()=>(pvCard(m)||'<div class="empty">그 전 수업 기록이 아직 없어요.</div>')+(D.ui.tab==='cls'&&D.ui.sid?'':brGo(m)))};
{const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{const s=D.ui.tab==='cls'&&curS();if(s){const b=document.querySelector('#main [data-act=brief]');if(b&&!document.querySelector('#main [data-act=pvO],#side .pvc')&&sessAsc(s.mid).some(x=>x.date<today()))b.insertAdjacentHTML('beforebegin',`<button class="btn s o" data-act="pvO" data-id="${s.mid}">📋 지난 수업</button>`)}}catch(e){errLog&&errLog(e,'pvO')}return r}}
{const st=document.createElement('style');st.textContent='.slx{color:#334155;font-size:14px;line-height:1.5}.pvs{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x proximity;margin:10px -4px 0;padding:0 4px 6px;-webkit-overflow-scrolling:touch}.pvd{flex:0 0 86%;min-width:0;scroll-snap-align:start;border:1px solid var(--ln);border-radius:14px;padding:10px 12px}.pvd:first-child{border-color:var(--b);background:#f6fbfa}.pvd:only-child{flex-basis:100%}.pvh{display:flex;align-items:baseline;gap:6px;cursor:pointer;margin-bottom:4px}.pvh b{font-size:16px}.pvh i{margin-left:auto;font-style:normal;color:#8a98a1}.pvr{display:flex;align-items:center;gap:8px;padding:7px 0;border-top:1px solid var(--ln)}.pvr>div{flex:1;min-width:0}.pvr b{font-size:14.5px;margin-right:6px}.pvr span{color:#475569;font-size:14px}.pvr small{display:block;color:#64748b}.pvr button{flex:none;width:38px;height:38px;border-radius:11px;border:1px solid var(--ln);background:#fff;font:inherit;font-size:17px;font-weight:700;color:var(--b);cursor:pointer}.pvr button.on{background:var(--b);color:#fff;border-color:var(--b)}.pvo{margin-top:6px}.pvc{margin-top:10px}#side .pvc{margin:0;padding:0;box-shadow:none;border:0;background:none}#side .pvd{flex-basis:90%}#side .pvd:only-child{flex-basis:100%}@media(min-width:760px){.pvd{flex-basis:calc(33.3% - 7px)}}';document.head.appendChild(st)}

// FY: 구글 캘린더에서 옮기거나 지운 수업 — 센터앱에 남은 옛 사본(예정·취소)은 빼고 봄. 구글 일정이 원본, 출석·노쇼 기록은 그대로
const gBase=x=>String(x||'').replace(/@google\.com$/,'').replace(/_\d{8}(T\d{6}Z)?$/,'');
function csStale(l){if(csSk(l))return true;if(!l.g||l.date<today()||!calOn()||!(l.state==='booked'||l.state==='cancel'))return false;const w=cevG()[wkMon(l.date)];if(!w||!Array.isArray(w.ev))return false;
  return !calEvs(w).some(e=>{if(e.ad||iso(new Date(e.s))!==l.date||hm(e.s)!==l.start)return false;if(gBase(e.id)===gBase(l.g))return true;const m=calMatch(e.t);return !!m&&l.cids.includes(m.cid)})}
function csLs(){const L=CC.ls||[];try{return L.filter(l=>!csStale(l))}catch(e){return L}}
// 다른 앱(캘린더)에서 고치고 돌아오면 바로 새로 읽기 — 수업·홈 화면도
document.addEventListener('visibilitychange',()=>{try{if(document.visibilityState==='visible'&&calOn()&&D.ui&&D.ui.tab==='cls'&&!D.ui.sid){const w=wkMon(today()),c=cevG()[w];if(!c||Date.now()-c.at>15000)calFetch(w,true)}}catch(e){}});

// FZ: 📌 보낼 이미지·4컷 창 — 누른 자리가 화면에서 안 움직이게
let STY=null;
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#mb [data-act]');STY=t&&MODAL&&/^(📷 보낼 이미지|📸 4컷)/.test(MODAL.t)?{t:MODAL.t,a:t.dataset.act,k:t.dataset.k,v:t.dataset.v,top:t.getBoundingClientRect().top}:null},true);
{const _om=openM;openM=function(t){const B=$('#mb'),on=MODAL&&$('#modal').classList.contains('on')&&MODAL.t===t&&/^(📷 보낼 이미지|📸 4컷)/.test(t),y=on?B.scrollTop:0,r=_om.apply(this,arguments);
  if(on){B.scrollTop=y;const q=STY&&STY.t===t?STY:null,e=q&&[...B.querySelectorAll('[data-act]')].find(x=>x.dataset.act===q.a&&x.dataset.k===q.k&&x.dataset.v===q.v);if(e){const d=e.getBoundingClientRect().top-q.top,w=B.scrollTop+d;if(w<0&&B.firstElementChild){B.firstElementChild.style.marginTop=-w+'px'}B.scrollTop=Math.max(0,w)}}return r}}
{const st=document.createElement('style');st.textContent='.spg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:4px 0 8px}.spg>div{position:relative;aspect-ratio:1;border-radius:8px;overflow:hidden;border:3px solid transparent;background:#e6ebed;cursor:pointer}.spg>div.on{border-color:#2a9d5c}.spg img{width:100%;height:100%;object-fit:cover}.spg span{position:absolute;left:4px;top:4px;background:#2a9d5c;color:#fff;border-radius:10px;padding:0 7px;font-size:12px}';document.head.appendChild(st)}

// GA: 🙈 수업 아닌 일정(메모처럼 쓰는 것) 숨기기 — 화면에서만. 구글 일정·출결 기록은 그대로
// D.fav.__calmap 에 같이 기억: [제목]='-제목' 같은 제목 모두 · ['#id|시각']='-제목' 그 일정만
const calSkK=e=>{const M=CALMAP(),a=calKey(e.t),b='#'+e.id+'|'+e.s;return /^-/.test(M[a]||'')?a:/^-/.test(M[b]||'')?b:''};
function calEvs(w){return ((w&&w.ev)||[]).filter(e=>!calSkK(e))}
function csSk(l){if(!l.g||!(l.state==='booked'||l.state==='cancel'))return false;const w=cevG()[wkMon(l.date)];return !!w&&(w.ev||[]).some(e=>calSkK(e)&&gBase(e.id)===gBase(l.g)&&iso(new Date(e.s))===l.date&&hm(e.s)===l.start)}
// 제목이 회원 이름뿐이면(보통 수업) 같은 제목을 다 숨기면 안 되니 그 일정만
function calOne(x){if(!x.m)return false;let t=calKey(x.t);String(x.m.name||'').split(/[,·&\/+]/).map(calKey).filter(Boolean).forEach(n=>{t=t.split(n).join('');if(n.length>=3)t=t.split(n.slice(1)).join('')});return !t.replace(/pt|피티|수업|체험|회원|님|\d+회(차)?|[^가-힣a-z0-9]/g,'')}
function calHidL(wk){const a=new Date(wk+'T00:00:00').getTime(),b=new Date(dAdd(wk,7)+'T00:00:00').getTime();return ((cevG()[wk]||{}).ev||[]).filter(e=>e.s<b&&e.e>a).map(e=>({e,k:calSkK(e)})).filter(x=>x.k||(D.cfg.calOnly&&(x.e.ad||!calMatch(x.e.t)))).sort((x,y)=>x.e.s-y.e.s)}
function calHidBar(wk){if(!calOn())return '';const n=calHidL(wk).length,any=n||Object.values(CALMAP()).some(v=>/^-/.test(v));return `<div class="row" style="gap:6px;margin-bottom:8px;flex-wrap:wrap"><button class="btn s${D.cfg.calOnly?'':' o'}" data-act="calOnly">${D.cfg.calOnly?'✔ ':''}회원 수업만 보기</button>${any?`<button class="btn s o" data-act="calHid">🙈 숨긴 일정 ${n}개</button>`:''}</div>`}
const calRe=()=>{const y=scrollY;render();scrollTo(0,y)};
PRO_ACT.calOnly=function(){D.cfg.calOnly=!D.cfg.calOnly;if(!D.cfg.calOnly)delete D.cfg.calOnly;dirty();save();calRe()};
function calHidH(){const wk=D.ui.calW||wkMon(today()),L=calHidL(wk),in1=new Set(L.map(x=>x.k)),M=CALMAP(),O=Object.keys(M).filter(k=>/^-/.test(M[k])&&k[0]!=='#'&&!in1.has(k)),W='일월화수목금토',
  row=(t,sub,bt)=>`<div class="row" style="align-items:center;border-top:1px solid var(--ln);padding:9px 0;gap:8px"><div class="grow" style="min-width:0"><b>${h(t)}</b><div class="sub">${sub}</div></div>${bt}</div>`,re=k=>`<button class="btn s o" style="flex:none" data-act="calSkX" data-k="${h(k)}">다시 보이기</button>`;
  return `<div class="note">화면에서만 숨겼어요. 구글 캘린더에는 그대로 있어요.</div><div class="card"><div class="nm">이번 주에 숨긴 일정 ${L.length}개</div>${L.length?L.map(({e,k})=>{const d=iso(new Date(e.s)),w=`${md(d)}(${W[new Date(e.s).getDay()]}) ${e.ad?'하루 종일':hm(e.s)+'~'+hm(e.e)}`;return row(e.t,w,k?re(k):e.ad?'':`<button class="btn s o" style="flex:none" data-act="calHidO" data-d="${d}" data-id="${h(e.id)}" data-s="${e.s}">수업이에요</button>`)}).join(''):'<div class="sub">없어요</div>'}</div>${O.length?`<div class="card"><div class="nm">다른 주에 숨긴 제목</div>${O.map(k=>row(M[k].slice(1),'같은 제목 모두',re(k))).join('')}</div>`:''}`}
PRO_ACT.calHid=function(){openM('🙈 숨긴 일정',calHidH)};
PRO_ACT.calSkX=function(b){delete CALMAP()[b.dataset.k];dirty();save();calRe();const B=$('#mb'),y=B.scrollTop;B.innerHTML=calHidH();B.scrollTop=y;toast('다시 보여요')};
// 이름을 못 찾아 숨은 새 회원 수업 → 바로 회원 고르기
PRO_ACT.calHidO=function(b){const d=b.dataset.d,i=calGrid(d,wkMon(d)).out.findIndex(o=>o.k==='g'&&o.id===b.dataset.id&&o.s===+b.dataset.s);if(i<0)return;PRO_ACT.calEv({dataset:{d,j:i,all:1}})};
PRO_ACT.calSk=function(){const x=CALSEL&&CALSEL.x;if(!x||x.k!=='g')return;const s=x.s0||x.s;CALMAP()[calOne(x)?'#'+x.id+'|'+s:calKey(x.t)]='-'+x.t;dirty();save();closeM();calRe();toast('숨겼어요. [🙈 숨긴 일정]에서 다시 볼 수 있어요')};
{const _ce=PRO_ACT.calEv;PRO_ACT.calEv=function(){_ce.apply(this,arguments);try{const x=CALSEL&&CALSEL.x;if(!x||!MODAL||x.k!=='g'||x.app)return;const f0=MODAL.f,b=`<button class="btn o w" style="${x.m?'margin-top:10px':'margin-bottom:10px'}" data-act="calSk">🙈 수업 아니에요 · 숨기기</button><div class="sub" style="margin:${x.m?'4px 0 0':'-4px 0 10px'}">${calOne(x)?'이 일정 하나만 숨겨요.':`‘${h(x.t)}’ 일정은 앞으로도 안 보여요.`} 구글 캘린더는 그대로예요.</div>`;
  MODAL.f=()=>x.m?f0()+b:b+f0();$('#mb').innerHTML=MODAL.f();hydrate()}catch(e){errLog&&errLog(e,'calSk')}}}

// GB: 📱 인아웃(칼로리 기록 앱)과 같이 쓰기 — 안내 문구 · 하루 평균만 적으면 목표와 비교(나만 보기) · 회원 문구엔 잘한 점과 바꿀 점 하나만
// n.io=[{d:적은 날,k:하루 평균 kcal,p:단백질 g,n:기록한 날 수}] · 2인 둘째 분은 nut.d2.io
const ioL=n=>Array.isArray(n.io)?n.io:[];
const ioAdd=g=>g<=8?'계란 1개나 두유 1팩':g<=14?'계란 2개나 두부 반 모':g<=25?'닭가슴살 1팩':'닭가슴살 1팩과 계란 2개를 두 번에 나눠';
// me: 나만 보는 비교 · good: 회원께 말할 잘한 점 · tip: 바꿀 점 하나
function ioChk(q,e){const me=[],good=[],tips=[],c=q.c;if(e.n){if(e.n>=5)good.push(`일주일에 ${e.n}일이나 기록하셨어요`);else if(e.n<4)tips.push([2,'이번 주에는 하루만 더 기록해 보세요. 간단히 적으셔도 괜찮아요'])}
  if(e.k&&c){const r=e.k/c.kcal,df=Math.round((e.k-c.kcal)/10)*10,x=c.goal;me.push(['에너지',`목표보다 ${Math.abs(df)} kcal ${df>0?'많음':'적음'}`,r>=.9&&r<=1.1]);
    if(r<.8){me.push(['⚠ 확인',`많이 적어요. 빠뜨린 음식이 있는지, 끼니를 거르는지 먼저 물어보세요`,false]);tips.push([1,'끼니를 거르지 말고, 드시는 양을 조금만 늘려 보세요'])}
    else if(r<.9)(x==='근육 증량')&&tips.push([4,'운동한 날에 밥 반 공기나 바나나 1개를 더해 보세요']);
    else if(r<=1.1)good.push('하루에 드시는 양이 목표와 잘 맞아요');else tips.push([4,'음료나 간식 중에 하나만 줄여 보세요'])}
  if(e.p){const ok=e.p>=q.pLo;me.push(['단백질',ok?'목표를 채움':`목표까지 ${q.pLo-e.p} g`,ok]);if(ok)good.push('단백질을 잘 챙기고 계세요');else tips.push([3,`하루에 ${ioAdd(q.pLo-e.p)}${q.pLo-e.p>25?'':q.pLo-e.p<=8||q.pLo-e.p>14?'을':'를'} 더해 보세요`])}
  tips.sort((a,b)=>a[0]-b[0]);return {me,good,tip:tips.length?tips[0][1]:''}}
function ioRow(m){const d=duoNames(m);return [0].concat(d?[1]:[]).map(i=>{const p=nuP(m,i),q=nuPro(p,m),e=ioL(p.n).slice(-1)[0];if(!q||!e||e.d<dAdd(today(),-13))return null;if(q.c)q.c.goal=p.n.goal;return {w:p.who,r:ioChk(q,e)}}).filter(Boolean)}
function ioMsg(m){const d=duoNames(m),L=ioRow(m).filter(x=>x.r.good.length||x.r.tip);if(!L.length)return '';const b=r=>[r.good.length?'✔ 잘하고 계신 점\n'+r.good.map(x=>'• '+x).join('\n'):'',r.tip?'💡 이번 주에 하나만 바꿔 봐요\n• '+r.tip:'💡 지금처럼만 이어 가 주세요'].filter(Boolean).join('\n\n');
  return `${nmA(m)} 회원님, 인아웃 기록 잘 봤어요 😊\n\n${d?L.map(x=>`■ ${x.w}님\n${b(x.r)}`).join('\n\n'):b(L[0].r)}\n\n완벽보다 꾸준함이 중요해요. 다음 주 기록도 기다릴게요!`}
function ioGuide(m){const d=duoNames(m),L=[0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({p,q:nuPro(p,m)})).filter(x=>x.q);if(!L.length)return '';const b=q=>(q.c?`• 칼로리: 약 ${q.c.kcal} kcal\n• 탄수화물: 약 ${q.c.carb} g · 지방: 약 ${q.c.fat} g\n`:'')+`• 단백질: ${q.pLo}~${q.pHi} g`;
  return `${nmA(m)} 회원님, 식단은 ‘인아웃’ 앱으로 같이 볼게요 📱\n\n1) 앱스토어나 플레이스토어에서 ‘인아웃’을 설치해 주세요\n2) 드신 음식을 검색해서 적어 주세요. 양은 대략이어도 괜찮아요\n3) 일주일에 한 번, 주간 화면을 캡처해서 보내 주세요\n\n${d?L.map(x=>`■ ${x.p.who}님 하루 목표\n${b(x.q)}`).join('\n\n'):'■ 하루 목표\n'+b(L[0].q)}\n\n앱에서 추천하는 숫자와 다를 수 있어요. 위 숫자를 기준으로 봐 주세요.\n매일 못 적으셔도 괜찮아요. 일주일에 5일만 적어도 충분해요 :)`}
function nuIoH(m,p,q){if(!q)return '';if(q.c)q.c.goal=p.n.goal;const T=(NU.io=NU.io||[{},{}])[NU.i],L=ioL(p.n),e=L[L.length-1],r=e&&ioChk(q,e),ms=ioMsg(m),I=(k,l,u)=>`<label><span>${l}</span><input inputmode="numeric" class="ioi" data-k="${k}" value="${h(T[k]||'')}" autocomplete="off" aria-label="하루 평균 ${l}"><small>${u}</small></label>`;
  return `<div class="card noimg"><div class="nm">📱 인아웃 기록 보기</div>${nuWhoH(m)}<button class="btn s o w" style="margin-top:8px" data-act="ioGd">📋 인아웃 쓰는 법 문구 복사</button>
  <div class="sub nul">회원이 보낸 주간 화면에서 <b>하루 평균</b>만 옮겨 적으세요</div><div class="iog">${I('k','칼로리','kcal')}${I('p','단백질','g')}</div><div class="sub nul">기록한 날 (몰라도 돼요)</div><div class="iod">${[1,2,3,4,5,6,7].map(x=>`<button class="chip ${T.n===x?'on':''}" data-act="ioN" data-v="${x}">${x}일</button>`).join('')}</div><button class="btn w" style="margin-top:10px" data-act="ioS">저장하고 비교하기</button>
  ${r?`<div class="ior"><div class="sub">🔒 나만 보기 · ${md(e.d)} 기록</div>${r.me.map(x=>kv(x[0],`<span class="${x[2]?'up':''}">${h(x[1])}</span>`)).join('')}${e.k&&!q.c?'<div class="note">위에서 키·나이까지 넣으면 칼로리도 비교해요.</div>':''}</div>${ms?`<pre class="msg">${h(ms)}</pre><button class="btn w" data-act="ioCp">📋 문구 복사</button>${r.tip?'<button class="btn s o w" style="margin-top:8px" data-act="plIo">🤝 바꿀 점을 이번 주 약속으로</button>':''}`:''}`:''}
  ${L.length?`<details class="qd"><summary>지난 기록 ${L.length}번</summary>${L.slice(-8).reverse().map(x=>`<div class="row" style="align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--ln)"><b>${md(x.d)}</b><span class="grow">${[x.k?x.k+' kcal':'',x.p?'단백질 '+x.p+' g':'',x.n?x.n+'일':''].filter(Boolean).join(' · ')}</span><button class="mini" data-act="ioX" data-d="${x.d}" aria-label="${md(x.d)} 기록 지우기">✕</button></div>`).join('')}</details>`:''}</div>`}
document.addEventListener('input',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('ioi'))NU.io[NU.i][t.dataset.k]=t.value});
const ioP=()=>{const m=mem(D.ui.mview);return m?[m,nuP(m,NU.i)]:[]};
Object.assign(PRO_ACT,{ioN(b){const T=NU.io[NU.i],v=+b.dataset.v;T.n=T.n===v?0:v;b.parentNode.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',+x.dataset.v===T.n))},
  ioS(){const [m,p]=ioP();if(!m)return;const T=NU.io[NU.i],N=x=>{const v=num(String(x||'').replace(/,|kcal|g/gi,'').trim());return v>0?Math.round(v):0},k=N(T.k),q=N(T.p);if(!k&&!q){toast('칼로리나 단백질 중 하나는 적어 주세요');return}if(k&&(k<300||k>7000)||q>500){toast('숫자를 한 번 더 확인해 주세요. 일주일 합계가 아니라 하루 평균이에요');return}
    const e={d:today()};if(k)e.k=k;if(q)e.p=q;if(T.n)e.n=T.n;p.n.io=ioL(p.n).filter(x=>x.d!==e.d).concat(e).slice(-60);NU.io[NU.i]={};dirty();save();nuRe();toast('저장했어요')},
  ioX(b){const [m,p]=ioP();if(!m||!confirm(`${md(b.dataset.d)} 기록을 지울까요?`))return;p.n.io=ioL(p.n).filter(x=>x.d!==b.dataset.d);dirty();save();nuRe();const e=[...document.querySelectorAll('#main [data-act=ioX]')][0];if(e)e.closest('details').open=true},
  ioGd(){const [m]=ioP(),t=m&&ioGuide(m);if(!t)return;copy(t,'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','인아웃 안내')},
  ioCp(){const [m]=ioP(),t=m&&ioMsg(m);if(!t)return;copy(t,'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','인아웃')}});
{const st=document.createElement('style');st.textContent='.iog{display:grid;grid-template-columns:1fr 1fr;gap:8px}.iog label{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 6px;margin:0}.iog span{grid-column:1/3;font-weight:700;font-size:13px}.iog input{font-size:18px;font-weight:700;text-align:center;min-width:0}.iod{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:4px}.iod .chip{padding:9px 0;text-align:center;margin:0}.ior{background:#f6f8f9;border-radius:12px;padding:10px 12px;margin:12px 0}';document.head.appendChild(st)}

// GC: 🗞 식단 카드뉴스 12장 보내기 — 이미지는 cards/food-01~12.jpg · 보낸 장은 연락 기록 메모(카드뉴스 2·4)로 기억
const CDN=['표지','식단 원칙','하루 먹을 양','하루 식단 구성','식품 고르기','식단표 월·화·수','식단표 목·금·토','앱에 담기','먹는 순서와 양','저녁 맞추기','체중 흐름 보기','마무리 정리'];
const CDS=[['처음 시작할 때',[2,4,8]],['식단표',[5,6,7]],['순서·양 조절',[9,10]],['체중이 신경 쓰일 때',[11]],['전부',[1,2,3,4,5,6,7,8,9,10,11,12]]];
const CD={id:'',on:[],b:{}},cdU=n=>`cards/food-${String(n).padStart(2,'0')}.jpg`;
const cdSent=m=>{const o=new Set();(m.calls||[]).forEach(c=>{const x=/^카드뉴스 ([\d·]+)/.exec(c.memo||'');if(x)x[1].split('·').forEach(n=>o.add(+n))});return o};
function cdLoad(){for(let n=1;n<=12;n++)if(!CD.b[n])CD.b[n]=fetch(cdU(n)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>CD.b[n]=b).catch(()=>{delete CD.b[n]})}
function cdH(){const m=mem(CD.id);if(!m)return '';const S=cdSent(m),L=CD.on,n=L.length,pc=isPc(),one=pc&&canCp()&&n===1;
  return `<div class="chips">${CDS.map(([t,a],i)=>`<button class="chip ${a.length===n&&a.every(x=>L.includes(x))?'on':''}" data-act="cdS" data-i="${i}">${t}</button>`).join('')}</div>
  <button class="mini" style="margin-top:10px" data-act="rcO" data-m="${m.id}">🏠 하루 1분 루틴 카드 보기</button>
  <div class="cdg">${CDN.map((t,i)=>{const k=i+1,o=L.includes(k);return `<button class="${o?'on':''}" data-act="cdT" data-i="${k}" aria-pressed="${o}"><img src="${cdU(k)}" alt="" loading="lazy">${o?'<i>✔</i>':''}<span>${k}. ${t}</span>${S.has(k)?'<em>보냈어요</em>':''}</button>`}).join('')}</div>
  <div class="cdf"><button class="btn w" ${n?'':'disabled style="opacity:.45"'} data-act="cdGo">${!n?'보낼 장을 골라 주세요':one?'📋 복사 → 카톡에 붙여넣기':pc?`이미지 ${n}장 저장`:`카톡 등으로 ${n}장 보내기`}</button></div>`}
const cdRe=()=>{const B=$('#mb'),y=B.scrollTop;B.innerHTML=cdH();B.scrollTop=y};
const cdDone=(m,L)=>{addCall(m,'식단 피드백','카드뉴스 '+L.join('·'));CD.on=[];if(MODAL&&/^🗞/.test(MODAL.t))cdRe()};
function cdSave(L){L.forEach(([b,n],i)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},i*350))}
// 카드 묶음 보내기: L=[[blob,파일이름]] · 휴대폰은 공유창, PC는 한 장이면 복사 / 여러 장이면 저장 · 취소하면 done을 부르지 않음
async function cdOut(L,done){
  if(isPc()){if(L.length===1&&canCp())try{await navigator.clipboard.write([new ClipboardItem({'image/png':cdPng(L[0][0])})]);done();toast(`복사했어요. 카톡 대화창에서 ${vKey()}를 누르세요`);return}catch(e){}
    cdSave(L);done();toast('이미지로 저장했어요. 카톡 창에 끌어다 놓으세요');return}
  const fs=L.map(([b,n])=>new File([b],n,{type:'image/jpeg'}));
  try{if(navigator.canShare&&navigator.canShare({files:fs})){await navigator.share({files:fs});done();return}}catch(e){if(e&&e.name==='AbortError')return}
  cdSave(L);done();toast('이 기기에서는 바로 보내기가 안 돼서 이미지로 저장했어요')}
async function cdPng(b){const u=URL.createObjectURL(b);try{const im=await loadImg(u),c=document.createElement('canvas');c.width=im.width;c.height=im.height;c.getContext('2d').drawImage(im,0,0);return await new Promise((ok,no)=>c.toBlob(x=>x?ok(x):no(new Error('png')),'image/png'))}finally{URL.revokeObjectURL(u)}}
Object.assign(PRO_ACT,{cdO(){const m=mem(D.ui.mview);if(!m)return;CD.id=m.id;CD.on=[];cdLoad();openM('🗞 식단 카드뉴스 · '+m.name,cdH)},
  cdS(b){const a=CDS[+b.dataset.i][1];CD.on=a.length===CD.on.length&&a.every(x=>CD.on.includes(x))?[]:a.slice();cdRe()},
  cdT(b){const k=+b.dataset.i;CD.on=CD.on.includes(k)?CD.on.filter(x=>x!==k):CD.on.concat(k).sort((x,y)=>x-y);cdRe()},
  async cdGo(){const m=mem(CD.id),L=CD.on.slice();if(!m||!L.length)return;if(!L.every(n=>CD.b[n] instanceof Blob)){cdLoad();toast('카드를 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요');return}
    return cdOut(L.map(n=>[CD.b[n],`식단카드_${String(n).padStart(2,'0')}.jpg`]),()=>cdDone(m,L))}});
{const st=document.createElement('style');st.textContent='.cdg{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin:12px 0}.cdg button{position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;border:3px solid transparent;background:#fff;border-radius:12px;padding:0 0 6px;overflow:hidden;font:inherit;color:inherit;cursor:pointer;text-align:center}.cdg button.on{border-color:#0f766e}.cdg img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;background:#e6ebed}.cdg span{display:block;font-size:12.5px;font-weight:700;line-height:1.3;padding:6px 4px 0}.cdg em{display:block;font-style:normal;font-size:11.5px;color:#64748b}.cdg i{position:absolute;right:6px;top:6px;background:#0f766e;color:#fff;border-radius:50%;width:26px;height:26px;line-height:26px;font-style:normal}.cdf{position:sticky;bottom:-20px;background:#eceff1;padding:10px 0 26px;margin-bottom:-20px;z-index:2}';document.head.appendChild(st)}

// GD: 🏠 하루 1분 루틴 카드 5종을 홈 과제로 보내기 — 이미지는 cards/rt-*.jpg · 수업에서 보내면 이번 홈 과제에도 적힘
const RCL=[['neck','거북목',6,['목'],'뒤통수 아래 풀기 · 목 늘리기 · 턱 당기기 · 가슴 펴기'],['shoulder','굽은 어깨',6,['어깨'],'가슴 앞 풀기 · 문틀 가슴 늘리기 · 벽에 팔 올리기 · 목 옆 늘리기'],['back','허리 뻐근',6,['허리','고관절'],'엉덩이 풀기 · 고관절 앞 늘리기 · 엉덩이 들기 · 무릎 안기'],['leg','다리 꼬는 습관',7,['고관절'],'엉덩이 옆 풀기 · 4자 늘리기 · 무릎 열기 · 옆구리 늘리기'],['calf','종아리',7,['발목'],'종아리 풀기 · 늘리기 · 천천히 까치발 · 발목 돌리기']];
const RCT='🏠 하루 1분 루틴 카드',rcU=(k,n)=>`cards/rt-${k}-${n}.jpg`,rcN=x=>`하루 1분 ${x[1]} 루틴`,rcBtn='<button class="btn w o noimg" style="margin:10px 0" data-act="rcO">🗞 하루 1분 루틴 카드로 보내기</button>';
let RC=null;const RCB={};
const rcRe=()=>{if(!RC||!MODAL||MODAL.t!==RC.t)return;const B=$('#mb'),y=B.scrollTop;B.innerHTML=rcH();B.scrollTop=y};
function rcLoad(x){const L=RCB[x[0]]=RCB[x[0]]||[];return Promise.all([...Array(x[2])].map((_,i)=>L[i]||fetch(rcU(x[0],i+1)).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{L[i]=b}))).then(rcRe,()=>toast('카드를 못 불러왔어요. 인터넷 연결을 확인해 주세요'))}
const rcOk=x=>{const L=RCB[x[0]]||[];for(let i=0;i<x[2];i++)if(!L[i])return false;return true};
function rcH(){const m=RC&&mem(RC.mid);if(!m)return '';const ca=tg(m).c,x=RCL[RC.i],ok=x&&rcOk(x),pc=isPc();
  return `<div class="rcl">${RCL.map((y,i)=>{const c=(m.calls||[]).filter(z=>z.memo==='루틴 카드 '+y[1]).slice(-1)[0],w=y[3].filter(z=>ca.includes(z));return `<button class="${i===RC.i?'on':''}" data-act="rcT" data-i="${i}" aria-pressed="${i===RC.i}"><img src="${rcU(y[0],1)}" alt=""><span><b>${y[1]}</b><small>${y[4]}</small>${w.length||c?`<em>${[w.length?'주의 부위 '+w.join('·'):'',c?md(c.date)+' 보냈어요':''].filter(Boolean).join(' · ')}</em>`:''}</span></button>`}).join('')}</div>
  <div class="cdf">${!x?'<button class="btn w" disabled style="opacity:.45">루틴을 골라 주세요</button>':!ok?'<button class="btn w" disabled style="opacity:.6">카드를 불러오는 중…</button>':`<div class="row" style="gap:8px"><button class="btn grow" data-act="rcGo">${pc?`${x[2]}장 모두 저장`:`${x[2]}장 모두 보내기`}</button><button class="btn o" data-act="rcGo" data-one="1">${pc?'첫 장만 복사':'첫 장만'}</button></div>`}</div>`}
Object.assign(PRO_ACT,{rcO(b){const s=b.dataset.m?null:curS(),id=s?s.mid:b.dataset.m,m=mem(id);if(!m)return;const bk=MODAL&&$('#modal').classList.contains('on')?MODAL:null;RC={mid:id,sid:s?s.id:'',i:-1,t:RCT+' · '+m.name,back:bk};openM(RC.t,rcH)},
  rcT(b){if(!RC)return;RC.i=+b.dataset.i;rcRe();const x=RCL[RC.i];if(!rcOk(x))rcLoad(x)},
  rcGo(b){const x=RC&&RCL[RC.i],m=RC&&mem(RC.mid),sid=RC&&RC.sid;if(!x||!m||!rcOk(x))return;const L=RCB[x[0]].slice(0,b.dataset.one?1:x[2]).map((f,i)=>[f,`${x[1].replace(/ /g,'')}루틴_${i+1}.jpg`]);
    return cdOut(L,()=>{const s=sid&&D.sessions.find(z=>z.id===sid);let ad=0;if(s){s.hw=s.hw||[];if(!s.hw.some(z=>z.n===rcN(x))){s.hw.push(Object.assign(hwItem('카드뉴스',rcN(x)),{t:'60s'}));ad=1;try{dirty()}catch(e){}}}
      addCall(m,'기타','루틴 카드 '+x[1]);closeM();render();toast(ad?'이번 홈 과제에도 적었어요':'보낸 기록을 남겼어요')})}});
{const _c=closeM;closeM=function(){if(RC&&MODAL&&MODAL.t===RC.t){const b=RC.back;RC=null;if(b){openM(b.t,b.f);return}}return _c.apply(this,arguments)}}
{const _f=finHw;finHw=function(){return _f.apply(this,arguments).replace('<button class="mini" style="margin-top:8px" data-act="finHwG">','<button class="mini" style="margin:8px 6px 0 0" data-act="rcO">🗞 1분 루틴 카드</button><button class="mini" style="margin-top:8px" data-act="finHwG">')}}
{const st=document.createElement('style');st.textContent='.rcl{display:grid;gap:8px}.rcl button{display:flex;gap:12px;align-items:center;text-align:left;border:3px solid transparent;background:#fff;border-radius:14px;padding:8px;font:inherit;color:inherit;cursor:pointer}.rcl button.on{border-color:#0f766e}.rcl img{width:84px;aspect-ratio:4/5;object-fit:cover;border-radius:8px;background:#e6ebed;flex:none}.rcl b{display:block;font-size:16px}.rcl small{display:block;font-size:13px;line-height:1.45;color:#475569;margin-top:3px;word-break:keep-all}.rcl em{display:block;font-style:normal;font-size:12.5px;color:#0f766e;margin-top:4px}.rcl+.cdf .btn{white-space:nowrap}.rcl+.cdf .row{display:flex}.rcl+.cdf .row .grow{flex:1 1 auto;width:auto;max-width:none}';document.head.appendChild(st)}

// GE: 🤝 매주 관리 — 이번 주 약속 하나(지켰는지 확인) · 체중 흐름 · 식단 챙길 회원
// nut.pl=[{d:정한 날,t:약속,r:결과,rd:확인한 날}] (2인은 둘이 하나) · n.wl=[{d,w}] 집에서 잰 체중 (수업 때 잰 s.wt와 합쳐서 봄)
function wtAll(m,n){const o={},nn=n||(duoNames(m)?{}:m.nut||{});(Array.isArray(nn.wl)?nn.wl:[]).forEach(x=>o[x.d]={date:x.d,wt:x.w});if(!n||!duoNames(m))sessAsc(m.id).forEach(x=>{if(num(x.wt)!=null)o[x.date]=x});return Object.values(o).sort((a,b)=>a.date<b.date?-1:1)}
const PLP=[['끼니마다 단백질 하나 넣기'],['아침에 계란이나 두유 하나 먹기'],['채소 먼저 먹기'],['단 음료 대신 물 마시기'],['국물은 남기기'],['밥은 3분의 2 공기만 먹기','체중 감량'],['야식은 일주일에 한 번까지만','체중 감량'],['운동한 날 밥 반 공기 더 먹기','근육 증량'],['천천히 10분 넘게 먹기'],['인아웃에 5일 적기']];
const plL=m=>Array.isArray((m.nut||{}).pl)?m.nut.pl:[],plCur=m=>{const p=plL(m).slice(-1)[0];return p&&(!p.r||p.rd===today())?p:null},plDay=p=>Math.max(0,Math.round(daysSince(p.d)));
const plBtns=(m,p)=>`<div class="row" style="gap:6px;margin-top:8px;flex-wrap:nowrap">${[['✔','지켰어요'],['△','반쯤'],['✕','못 했어요']].map(([k,l])=>`<button class="btn s grow ${p.r===k?'':'o'}" style="padding-left:4px;padding-right:4px;white-space:nowrap" data-act="plR" data-id="${m.id}" data-v="${k}">${k} ${l}</button>`).join('')}</div>`;
const plMsg=(m,p)=>`${nmA(m)} 회원님, 이번 주 식단 약속은 딱 하나예요 🤝\n\n• ${p.t}\n\n매일 못 지켜도 괜찮아요. 일주일에 5일만 해도 충분해요.\n다음 수업 때 어떠셨는지 여쭤볼게요 :)`;
function plH(m,p,q){const c=plCur(m),L=plL(m),g=nuGoal(p.n,m),e=ioL(p.n).slice(-1)[0],lowP=q&&e&&e.p&&e.p<q.pLo&&e.d>=dAdd(today(),-13),open=!c||c.r||NU.plx===m.id,D8=L.filter(x=>x.r).slice(-8),k8=D8.filter(x=>x.r==='✔').length,prev=L.filter(x=>x!==c).slice(-1)[0];
  return `<div class="card noimg"><div class="nm">🤝 이번 주 약속 <span class="sub">하나만 정해요</span></div>
  ${c?`<div class="plt">${h(c.t)}</div><div class="sub">${c.d===today()?'오늘 정했어요':md(c.d)+'에 정했어요 · '+plDay(c)+'일째'}${duoNames(m)?' · 두 분 같이':''}</div>${c.d===today()&&!c.r?`<button class="btn w" style="margin-top:10px" data-act="plCp">📋 약속 문구 복사</button>`:`<div class="sub nul">어떠셨는지 여쭤보고 눌러 주세요</div>${plBtns(m,c)}${c.r?'':`<button class="btn s o w" style="margin-top:8px" data-act="plCp">📋 약속 문구 다시 복사</button>`}`}${c.r?'':`<button class="mini" style="margin-top:8px" data-act="plX">${open?'▾':'▸'} 다른 약속으로 바꾸기</button>`}`:''}
  ${open?`<div class="sub nul">${c&&c.r?(c.r==='✔'?'잘 지키셨어요. 다음 약속을 정해요':'더 쉬운 것으로 줄여도 좋아요. 다음 약속을 정해요'):c?'바꿀 약속을 고르세요':'고르면 바로 정해져요'}</div>${c&&c.r?`<button class="chip" data-act="plS" data-same="1">↩ 같은 약속 한 주 더</button>`:''}<div class="chips" style="margin-top:6px">${PLP.map((x,i)=>x[1]&&x[1]!==g?'':`<button class="chip ${c&&!c.r&&c.t===x[0]?'on':''}" data-act="plS" data-i="${i}">${lowP&&i===0?'⭐ ':''}${h(x[0])}</button>`).join('')}<button class="chip" data-act="plS" data-i="w">✏ 직접 적기</button></div>${lowP?'<div class="note">⭐ 최근 인아웃 기록에서 단백질이 모자랐어요.</div>':''}`:''}
  ${D8.length>1?`<div class="note">🔒 최근 ${D8.length}번 중 ${k8}번 지켰어요</div>`:''}${L.length?`<details class="qd"><summary>지난 약속 ${L.length}개</summary>${L.map((x,i)=>[x,i]).slice(-10).reverse().map(([x,i])=>`<div class="row" style="align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--ln)"><b>${md(x.d)}</b><span class="grow">${h(x.t)}</span><span>${x.r||'<span class="sub">확인 전</span>'}</span><button class="mini" data-act="plD" data-i="${i}" aria-label="약속 지우기">✕</button></div>`).join('')}</details>`:''}</div>`}
// 최근 8주 체중의 한 주 변화(kg) — 2주 넘게, 2번 넘게 잰 때만
function wlRate(L){const A=L.filter(x=>x.date>=dAdd(today(),-56)&&wtOk(x.wt)!=null).map(x=>[(+new Date(x.date))/6048e5,num(x.wt)]);if(A.length<2||A[A.length-1][0]-A[0][0]<2)return null;const n=A.length,mx=A.reduce((t,a)=>t+a[0],0)/n,my=A.reduce((t,a)=>t+a[1],0)/n,sx=A.reduce((t,a)=>t+(a[0]-mx)**2,0);return {r:A.reduce((t,a)=>t+(a[0]-mx)*(a[1]-my),0)/sx,w:A[A.length-1][0]-A[0][0],b:A[n-1][1]}}
function wlSay(x,g){const r=x.r,a=Math.abs(r),t=a<.1?'거의 그대로예요':`한 주에 약 ${fmt(Math.round(a*10)/10)}kg씩 ${r<0?'줄고':'늘고'} 있어요`,up=x.b*.01;let ok=1,s='';
  if(g==='체중 감량'){if(-r>up){ok=0;s='조금 빨라요. 끼니를 거르거나 너무 적게 드시는지 먼저 여쭤보세요'}else if(r<=-.1)s='무리 없는 속도예요. 지금처럼 이어 가요';else if(r>=.1){ok=0;s='기록에서 빠진 간식·음료가 있는지 먼저 보고, 하나만 줄여 봐요'}else{ok=x.w<3?1:0;s=x.w<3?'아직 짧아요. 1~2주 더 지켜봐요':'3주 넘게 비슷해요. 빠뜨린 기록이 있는지 보고, 간식 하나를 줄여 봐요'}}
  else if(g==='근육 증량'){if(r>x.b*.005){ok=0;s='조금 빨라요. 간식 양을 살짝 줄여도 괜찮아요'}else if(r>=.1)s='무리 없는 속도예요. 지금처럼 이어 가요';else{ok=x.w<3?1:0;s=x.w<3?'아직 짧아요. 1~2주 더 지켜봐요':'운동한 날에 밥 반 공기나 바나나를 더해 봐요'}}
  else if(a>=.25){ok=0;s='유지가 목표라면 드시는 양이 달라졌는지 여쭤보세요'}else s='잘 유지하고 있어요';return {t,s,ok}}
function nuWhoH(m){const d=duoNames(m);return d?`<div class="chips" style="margin-top:8px">${d.map((w,k)=>`<button class="chip ${NU.i===k?'on':''}" data-act="nuWho" data-i="${k}">${h(w)}</button>`).join('')}</div>`:''}
function wlH(m,p){const d=duoNames(m),L=wtAll(m,d?p.n:null),l=L[L.length-1],f=L[0],x=wlRate(L),r=x&&wlSay(x,nuGoal(p.n,m)),v=L.slice(-12).map(z=>num(z.wt)),nw=num(p.n.wt),gap=l&&nw!=null&&Math.abs(nw-num(l.wt))>=1.5,g=d?null:num(m.goalWt);
  return `<div class="card noimg"><div class="nm">⚖ 체중 흐름 <span class="sub">🔒 나만 보기</span></div>${nuWhoH(m)}<div class="nuw"><label>오늘 체중</label><input class="wli" inputmode="decimal" autocomplete="off" aria-label="오늘 체중" placeholder="${l?fmt(num(l.wt)):''}"><span>kg</span><button class="btn s" data-act="wlS">저장</button></div>
  ${l?`${kv('최근',`${fmt(num(l.wt))}kg <span class="sub">${md(l.date)}</span>`)}${L.length>1?kv('처음부터',`${fmt(num(f.wt))} → ${fmt(num(l.wt))}kg`):''}${g!=null?kv('목표까지',Math.abs(num(l.wt)-g)<.05?'도착했어요':fmt(Math.round(Math.abs(num(l.wt)-g)*10)/10)+'kg'):''}${v.length>1?wlSvg(v):''}${r?`<div class="bx ${r.ok?'g':'y'}" style="margin-top:8px"><b>${r.t}</b><div style="margin-top:3px">${r.s}</div></div>`:`<div class="note">2주 넘게 두 번 재면 한 주에 얼마나 바뀌는지 나와요.</div>`}${gap?`<button class="btn s o w" style="margin-top:8px" data-act="wlN">하루 목표를 ${fmt(num(l.wt))}kg 기준으로 다시 계산 <span class="sub">지금 ${fmt(nw)}kg</span></button>`:''}`:'<div class="note">집에서 잰 체중을 카톡으로 받아 적어도 돼요. 수업 때 적은 체중도 같이 보여요.</div>'}</div>`}
function wlSvg(v){const W=320,H=84,a=Math.min(...v),b=Math.max(...v),R=Math.max(b-a,1),X=i=>10+i/(v.length-1)*(W-20),Y=y=>H-14-(y-a)/R*(H-36);return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;margin-top:6px"><polyline fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linejoin="round" points="${v.map((y,i)=>X(i)+','+Y(y)).join(' ')}"/>${v.map((y,i)=>`<circle cx="${X(i)}" cy="${Y(y)}" r="3.5" fill="#0f766e"/>`).join('')}<text x="8" y="12" font-size="12" fill="#475569">${fmt(v[0])}</text><text x="${W-8}" y="12" font-size="12" fill="#475569" text-anchor="end">${fmt(v[v.length-1])}</text></svg>`}
const plSv=()=>{try{dirty()}catch(e){}save()};
Object.assign(PRO_ACT,{plX(){const m=mem(D.ui.mview);if(!m)return;NU.plx=NU.plx===m.id?'':m.id;nuRe()},
  plS(b){const m=mem(D.ui.mview);if(!m||!m.nut)return;const L=plL(m).slice(),c=plCur(m);let t=b.dataset.same?c&&c.t:b.dataset.i==='w'?prompt('이번 주 약속을 짧게 적어 주세요. (예: 점심에 채소 반찬 하나)',''):PLP[+b.dataset.i][0];t=String(t||'').trim().slice(0,40);if(!t)return;
    if(c&&!c.r&&c.d===today())L.pop();L.push({d:today(),t});m.nut.pl=L.slice(-40);NU.plx='';plSv();nuRe();toast('이번 주 약속을 정했어요')},
  plR(b){const m=mem(b.dataset.id),c=m&&plCur(m);if(!c)return;if(c.r===b.dataset.v){delete c.r;delete c.rd}else{c.r=b.dataset.v;c.rd=today()}plSv();if(MODAL)brRe();else nuRe()},
  plMore(b){const m=mem(b.dataset.id),c=m&&plCur(m);if(!c||!c.r)return;m.nut.pl=plL(m).concat({d:today(),t:c.t}).slice(-40);plSv();brRe();toast('같은 약속을 한 주 더 해요')},
  plD(b){const m=mem(D.ui.mview);if(!m||!confirm('이 약속을 지울까요?'))return;m.nut.pl=plL(m).filter((x,i)=>i!==+b.dataset.i);plSv();nuRe()},
  plCp(){const m=mem(D.ui.mview),c=m&&plCur(m);if(!c)return;copy(plMsg(m,c),'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','약속')},
  wlS(){const [m,p]=ioP(),e=document.querySelector('#main .wli');if(!m||!e)return;const v=wtOk(String(e.value||'').replace(',','.').replace(/kg/i,'').trim());if(v==null){toast('체중을 숫자로 적어 주세요 (예: 62.5)');return}
    p.n.wl=(Array.isArray(p.n.wl)?p.n.wl:[]).filter(x=>x.d!==today()).concat({d:today(),w:String(v)}).slice(-120);const s=!duoNames(m)&&D.sessions.find(x=>x.mid===m.id&&x.date===today()&&num(x.wt)!=null);if(s)s.wt=String(v);plSv();nuRe();toast('저장했어요')},
  wlN(){const [m,p]=ioP();if(!m)return;const l=wtAll(m,duoNames(m)?p.n:null).slice(-1)[0];if(!l)return;p.n.wt=String(l.wt);plSv();nuRe();toast('하루 목표를 다시 계산했어요')},
  nuGo(b){const m=mem(b.dataset.id);if(!m)return;closeM();D.ui.tab='mem';D.ui.mview=m.id;D.ui.msub='nut';D.ui.sid='';MDM=m.id;D.ui.mdk_nut='k';render();scrollTo(0,0)},
  nuCare(){openM('🍚 식단 챙길 회원',nuCareH)}});
// ⚡ 브리핑: 지난번 약속을 지켰는지 바로 누르기
{const _b=brNut;brNut=function(m){const c=plCur(m);if(!c||c.d===today())return c?'':_b.apply(this,arguments);return `<div class="card" style="padding:12px 14px"><div class="sub">🍚 식단 약속 · ${plDay(c)}일째</div><b>${h(c.t)}</b>${plBtns(m,c)}${c.r?`<button class="mini" style="margin-top:8px" data-act="plMore" data-id="${m.id}">↩ 같은 약속 한 주 더</button>`:''}</div>`}}
// 식단 챙길 회원: 약속·인아웃·식단 안내가 있던 회원 중 7일 넘게 비었으면 위로
const nuNo=m=>{const n=m.nut||{};return !!(n.med&&n.med!=='해당 없음')||num(m.age)>0&&num(m.age)<18||!n.medOk&&nuHist(m).length>0};
function nuCareL(){const A=[],B=[];D.members.forEach(m=>{if(!actv(m)||isHold(m)||nuNo(m))return;const n=m.nut||{},p=plL(m).slice(-1)[0],io=[n,n.d2||{}].map(x=>(ioA(x).slice(-1)[0]||{}).d||'').sort().pop(),c=((m.calls||[]).filter(x=>x.t==='식단 피드백').slice(-1)[0]||{}).date||'',d=[p?p.rd||p.d:'',io,c].sort().pop();if(d&&daysSince(d)<=60){const k=Math.max(0,Math.round(daysSince(d)));A.push({m,p,k,due:k>=7})}else if(m.goal==='다이어트'||n.goal==='체중 감량')B.push(m)});
  A.sort((a,b)=>b.k-a.k);return {A,B}}
function nuCareH(){const {A,B}=nuCareL(),row=(m,t,bt)=>`<div class="li" data-act="nuGo" data-id="${m.id}"><div class="grow" style="min-width:0"><div class="nm">${h(m.name)}</div><div class="sub">${t}</div></div>${bt}</div>`,W=A.filter(x=>x.due),O=A.filter(x=>!x.due),tx=x=>`${x.p&&!x.p.r?'약속: '+h(x.p.t)+' · 확인 전':x.p?'다음 약속을 정할 차례':'아직 약속이 없어요'}`;
  return `${W.length?`<h3>이번 주에 챙겨요 ${W.length}명</h3><div class="card">${W.map(x=>row(x.m,tx(x),`<b style="color:#b45309;white-space:nowrap">${x.k}일 전</b>`)).join('')}</div>`:'<div class="bx g">일주일 넘게 비어 있는 회원이 없어요 👏</div>'}${O.length?`<h3>잘 이어 가는 중 ${O.length}명</h3><div class="card">${O.map(x=>row(x.m,tx(x),`<span class="sub" style="white-space:nowrap">${x.k?x.k+'일 전':'오늘'}</span>`)).join('')}</div>`:''}${B.length?`<details class="card"><summary class="nm">다이어트 목표인데 아직 시작 안 한 회원 ${B.length}명</summary>${B.map(m=>row(m,'누르면 약속부터 정할 수 있어요','')).join('')}</details>`:''}`}
{const _mt=memTools;memTools=function(){const o=_mt.apply(this,arguments);let c='';if(!(D.cfg&&D.cfg.memList))return o;try{const {A,B}=nuCareL(),w=A.filter(x=>x.due).length;if(A.length||B.length)c=`<button class="chip" data-act="nuCare">🍚 식단 챙길 회원${w?' '+w:''}</button>`}catch(e){errLog&&errLog(e,'nuCare')}if(!c)return o;const i=o.lastIndexOf('<div class="chips" style="margin-bottom:8px">');return i<0?o+`<div class="chips" style="margin-bottom:8px">${c}</div>`:o.slice(0,i)+o.slice(i).replace('<div class="chips" style="margin-bottom:8px">','<div class="chips" style="margin-bottom:8px">'+c)}}
// 회원 탭 맨 위 그림칸 끝에 🍚 식단 (목록형으로 볼 때는 위쪽 버튼 줄)
{const _mv=memViz;memViz=function(){const r=_mv.apply(this,arguments);try{const g=D.ui.tab==='mem'&&!mem(D.ui.mview)&&document.querySelector('#main>.mtiles');if(g&&!g.querySelector('[data-act=nuCare]')){const {A,B}=nuCareL(),w=A.filter(x=>x.due).length;if(A.length||B.length){g.insertAdjacentHTML('beforeend',`<button class="mtile" data-act="nuCare"><span class="mti">🍚</span>${w?`<b class="mtbd">${w}</b>`:''}<span class="mtl">식단</span></button>`);if(innerWidth<700&&g.children.length>4){g.classList.add('rvg');g.style.setProperty('--n',g.children.length)}}}}catch(e){errLog&&errLog(e,'nuTile')}return r}}
{const _ml=mdLay;mdLay=function(){const r=_ml.apply(this,arguments);if(D.ui.tab==='mem'&&D.ui.msub==='nut'){const g=document.querySelector('#main .mtiles.mdt');if(g&&g.children.length>4&&innerWidth<700){g.classList.add('rvg');g.style.setProperty('--n',g.children.length)}}return r}}
{const st=document.createElement('style');st.textContent='.plt{font-size:19px;font-weight:800;line-height:1.35;margin:10px 0 2px;word-break:keep-all}#main .mtiles.rvg .mtbd{top:1px;right:1px;font-size:10px}.nuw .wli{width:110px;font-size:18px;font-weight:700;text-align:center}';document.head.appendChild(st)}

// GF: 🍱 하루 식단 만들기 — 목표 에너지·단백질에 맞춰 밥 양과 더할 것을 계산 · 못 먹는 음식 빼기
// [이름, kcal, 단백질 g, 들어 있는 것] · 흔히 먹는 양의 어림값. n.dm=[아침,점심,간식,저녁 번호] · n.no=[못 먹는 것]
const DMS=['아침','점심','간식','저녁'],DMNO=['우유·유제품','계란','생선·해산물','고기','견과'];
const DMF=[[['계란 2개 + 바나나 1개 + 우유 1컵',360,19,'01'],['그릭요거트 1컵 + 블루베리 + 견과 한 줌',330,19,'04'],['통밀식빵 2장 + 계란 2개 + 두유 1팩',430,25,'1'],['고구마 1개 + 계란 2개 + 두유 1팩',450,20,'1'],['오트밀 1그릇(두유) + 계란 1개',330,17,'1'],['통밀식빵 2장 + 두유 1팩 + 바나나 1개',385,14,''],['누룽지 1그릇 + 계란 2개',330,16,'1'],['두부 반 모 + 고구마 1개',330,14,'']],
 [['제육볶음 1접시 + 나물 + 쌈 채소',400,27,'3'],['생선구이 1토막 + 된장국 + 나물',360,29,'2'],['소불고기 1접시 + 채소 반찬',340,28,'3'],['닭가슴살 포케(소스 반만)',260,29,'3'],['순두부찌개 + 계란 1개 + 나물',350,23,'12'],['두부구이 반 모 + 콩나물 + 버섯볶음',290,20,''],['국밥 1그릇(국물은 남기기)',620,30,'3',1],['비빔밥 1그릇(고추장 반만)',580,20,'13',1],['회덮밥 1그릇(소스 반만)',580,28,'12',1],['김밥 1줄 + 삶은 계란 2개',600,24,'123',1],['닭가슴살 샌드위치 1개 + 우유 1컵',520,30,'013',1],['고기 반찬 도시락 1개',650,27,'13',1],['닭갈비 1접시(떡·면 빼기) + 쌈 채소',380,30,'3'],['오징어볶음 1접시 + 나물',330,27,'2'],['돼지고기 김치찌개 + 나물',360,25,'3'],['닭가슴살 카레 1접시 + 채소 반찬',370,28,'3'],['두부조림 반 모 + 계란 1개 + 나물',330,21,'1'],['청국장 + 두부 반 모 + 나물',340,23,''],['두부 버섯전골 + 나물',300,20,'']],
 [['두유 1팩',110,6,''],['삶은 계란 2개',140,12,'1'],['그릭요거트 1컵',145,13,'0'],['사과 반 개 + 아몬드 10알',120,3,'4'],['단백질 음료 1병',130,20,'0'],['바나나 1개',95,1,'']],
 [['닭가슴살 1팩 + 샐러드',210,25,'3'],['소고기 살코기 100g + 구운 채소',265,28,'3'],['연어 1토막 + 샐러드',300,27,'2'],['두부 반 모 + 계란 1개 + 나물',290,21,'1'],['새우·오징어 채소볶음',255,27,'2'],['두부 반 모 + 버섯·나물',235,16,''],['돼지 안심 100g + 쌈 채소',230,27,'3'],['닭볶음탕 1접시(국물은 남기기)',330,30,'3'],['고등어구이 1토막 + 나물',320,25,'2'],['샤브샤브 1인분(면·죽 빼기)',430,33,'34',1],['닭가슴살 월남쌈 1접시',290,27,'3'],['참치 1캔(기름 빼기) + 샐러드',200,25,'2'],['소고기 버섯볶음 1접시',300,27,'3'],['조갯살 두부탕 + 나물',240,23,'2'],['계란 2개 + 버섯볶음 + 나물',250,17,'1'],['두부 스테이크 한 모 + 샐러드',310,25,'']]];
// 더할 것: 서로 다른 것 3가지까지 · 앞 글자가 같은 것(계란 1개/2개)은 하나만
const DMX=(()=>{const E=[['계란 1개',70,6,'1'],['계란 2개',140,12,'1'],['두유 1팩',110,6,''],['두부 반 모',130,12,''],['두부 한 모',260,24,''],['닭가슴살 1팩',125,23,'3'],['닭가슴살 2팩',250,46,'3'],['단백질 음료 1병',130,20,'0'],['고구마 1개',200,2,''],['바나나 1개',95,1,''],['견과 한 줌',150,5,'4']],o=[[]],k=x=>x[0].slice(0,2),n=E.length;
  for(let a=0;a<n;a++){o.push([E[a]]);for(let b=a+1;b<n;b++){if(k(E[a])===k(E[b]))continue;o.push([E[a],E[b]]);for(let c=b+1;c<n;c++)if(k(E[c])!==k(E[a])&&k(E[c])!==k(E[b]))o.push([E[a],E[b],E[c]])}}return o})();
const DMR=[[0,''],[.5,'밥 반 공기'],[.67,'밥 3분의 2 공기'],[1,'밥 1공기'],[1.5,'밥 1공기 반']],DMZ=[[1,''],[1.5,' (1.5배)'],[2,' (2배)']];
const dmNo=n=>Array.isArray(n.no)?n.no:[],dmOk=(n,x)=>!dmNo(n).some(t=>x[3].includes(String(DMNO.indexOf(t)))),dmPool=(n,k)=>DMF[k].filter(x=>dmOk(n,x));
function dmPlan(m,p,q,M0){const n=p.n,I=Array.isArray(n.dm)?n.dm:[0,0,0,0],M=M0||DMS.map((_,k)=>{const L=dmPool(n,k);return L[(I[k]||0)%L.length]}),o1=M[1][4],o3=M[3][4],R0=[DMR[0]],K=q.c?q.c.kcal:null,pT=Math.round((q.pLo*2+q.pHi)/3),g=nuGoal(n,m),nm=M.map(x=>x[0]).join(' ');let best=null;
  const RS=(K?DMR:DMR.filter(r=>r[0]===(g==='체중 감량'?.67:1))),Z=K?DMZ:[DMZ[0]],dup=x=>nm.includes(x[0].slice(0,3))?.25:0,XS=DMX.filter(X=>X.every(x=>dmOk(n,x))).map(X=>({X,k:X.reduce((t,x)=>t+x[1],0),p:X.reduce((t,x)=>t+x[2],0),c:X.length*.12+(X.length>2?.15:0)+X.reduce((t,x)=>t+dup(x),0)}));
  Z.forEach(z=>{const bk=M[0][1]+M[2][1]+M[1][1]*(o1?1:z[0])+M[3][1]*(o3?1:z[0]),bp=M[0][2]+M[2][2]+M[1][2]*(o1?1:z[0])+M[3][2]*(o3?1:z[0]);(o1?R0:RS).forEach(r1=>{if(!r1[0]&&!o1)return;(o3?R0:K||o1?RS:[r1]).forEach(r2=>{if(!o1&&r2[0]>r1[0])return;const rk=(r1[0]+r2[0])*310,rp=(r1[0]+r2[0])*5.5,c0=(z[0]-1)*.5+(r2[0]||o3?0:.5);
    XS.forEach(e=>{const kc=bk+rk+e.k,pr=bp+rp+e.p,c=c0+e.c+(K?Math.abs(kc-K)/K*10:0)+(pr<q.pLo?(q.pLo-pr)/q.pLo*12+.3:0)+(pr>q.pHi*1.15?(pr-q.pHi*1.15)/q.pHi*4:0)+Math.abs(pr-pT)/pT*.6;if(!best||c<best.c)best={c,X:e.X,r1,r2,z,kc:Math.round(kc/10)*10,pr:Math.round(pr)}})})})});
  const o=M.map((x,k)=>({t:DMS[k],a:[k===1?best.r1[1]:k===3?best.r2[1]:'',x[0]+(k%2&&!x[4]?best.z[1]:'')].filter(Boolean)}));best.X.forEach((x,i)=>o[i===1?0:2].a.push(x[0]));return {o,kc:best.kc,pr:best.pr,K,okK:!K||Math.abs(best.kc-K)<=K*.08,okP:best.pr>=q.pLo*.97}}
const dmWho=m=>{const d=duoNames(m);return [0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({p,q:nuPro(p,m)})).filter(x=>x.q).map(x=>({w:x.p.who,q:x.q,r:dmPlan(m,x.p,x.q)}))};
function dmH(m,p,q){if(!q)return '';const r=dmPlan(m,p,q),n=p.n,no=dmNo(n);return `<div class="card noimg"><div class="nm">🍱 하루 식단 만들기 <span class="sub">메뉴를 누르면 골라요</span></div>${nuWhoH(m)}
  <div class="dml">${r.o.map((x,k)=>`<div><b>${x.t}</b><span class="dmp" role="button" tabindex="0" data-act="dmP" data-k="${k}">${x.a.map(h).join('<br>')}</span><button class="mini" data-act="dmN" data-k="${k}" aria-label="${x.t} 바꾸기">↻</button></div>`).join('')}</div>
  <div class="dmt">${r.K?`<span>약 <b>${r.kc}</b> kcal <small>목표 ${r.K}</small></span>`:''}<span>단백질 약 <b>${r.pr}</b> g <small>목표 ${q.pLo}~${q.pHi}</small></span></div>${r.okK&&r.okP?'':`<div class="note">${r.okP?'':'단백질이 조금 모자라요. '}${r.okK?'':r.kc>r.K?'목표보다 조금 많아요. ':'목표보다 조금 적어요. '}${no.length>2?'뺀 음식이 많아 다 맞추기 어려워요. 이 숫자는 참고만 하세요.':'↻로 메뉴를 바꿔 보세요.'}</div>`}${r.K?'':'<button class="btn s o w" style="margin-top:8px" data-act="nuHt">📏 키·나이 넣고 밥 양까지 맞추기</button>'}
  <button class="btn s o w" style="margin-top:8px" data-act="dmN" data-k="a">↻ 네 끼 모두 바꾸기</button><details class="qd"${no.length||NU.dmo?' open':''} id="dmno"><summary>🚫 못 먹는 음식 빼기 <span class="sub">${no.length?h(no.join(' · ')):'알레르기·싫어하는 것'}</span></summary><div class="chips" style="margin-top:6px">${DMNO.map(t=>`<button class="chip ${no.includes(t)?'on':''}" data-act="dmX" data-v="${t}">${t}</button>`).join('')}</div><div class="note">큰 재료만 빼요. 알레르기가 있으면 소스·양념 성분은 회원이 꼭 직접 확인해야 해요.</div></details>
  <div class="row" style="gap:6px;margin-top:10px"><button class="btn grow" data-act="dmImg">📷 이미지로</button><button class="btn o grow" data-act="dmCp">📋 글로 복사</button></div><div class="row" style="gap:6px;margin-top:8px"><button class="btn o grow" data-act="dwO">🗓 일주일 · 장보기</button><button class="btn o grow" data-act="mdO">📆 한 달 식단표</button></div><div class="note">흔히 먹는 양으로 어림한 값이에요. 제품·양에 따라 달라요.</div></div>`}
const dmFoot='메뉴는 예시예요. 비슷한 음식으로 바꿔 드셔도 돼요. 알레르기가 있으면 성분을 꼭 확인해 주세요.';
function dmMsg(m){const L=dmWho(m);if(!L.length)return '';return `${nmA(m)} 회원님, 하루 식단 예시를 짜 봤어요 🍱\n\n${L.map(x=>`${x.w?`■ ${x.w}님\n`:''}${x.r.o.map(o=>`[${o.t}] ${o.a.join(' + ')}`).join('\n')}\n→ ${x.r.K?`약 ${x.r.kc} kcal · `:''}단백질 약 ${x.r.pr} g`).join('\n\n')}\n\n${dmFoot}`}
// 식단 이미지 공통 틀
function nuCv(sub,nm,sm,H=4200){const W=1080,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d'),F=(z,b)=>`${b?'bold ':''}${z}px sans-serif`,o={c,F,y:264,RR(x,y,w,hh,r,f){c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,hh,r);c.fill()},fit(t,z,w,b){c.font=F(z,b);while(z>20&&c.measureText(t).width>w){z-=2;c.font=F(z,b)}},T(t){o.y+=34;c.fillStyle='#1f2937';c.font=F(38,1);c.fillText(t,60,o.y+10);o.y+=36},
  end(f){c.fillStyle='#7b8794';c.font=F(23);o.y=wrapTxt(c,'※ '+f,60,o.y+44,960,34);const r=document.createElement('canvas');r.width=W;r.height=Math.min(H,o.y+20);r.getContext('2d').drawImage(cv,0,0);return r}};
  c.fillStyle='#eef2f3';c.fillRect(0,0,W,H);c.fillStyle='#0f766e';c.fillRect(0,0,W,250);c.fillStyle='rgba(255,255,255,.85)';c.font=F(30);c.fillText(CENTER+' PT&헬스 서산점 · '+sub,60,72);c.fillStyle='#fff';o.fit(nm,60,960,1);c.fillText(nm,60,152);c.fillStyle='rgba(255,255,255,.9)';c.font=F(30);c.fillText(sm,60,208);return o}
function dmDraw(m){const L=dmWho(m),o=nuCv('하루 식단',`${rvNm(m)} 회원님의 하루 식단`,L.length>1?'두 분 목표에 맞춘 예시':'목표에 맞춘 예시'),c=o.c;L.forEach(x=>{if(x.w)o.T(x.w+'님');else o.y+=26;x.r.o.forEach(e=>{c.font=o.F(33);const n=e.a.map(t=>wrapLines(c,t,690)),k=n.reduce((t,a)=>t+a.length,0),H=Math.max(110,52+k*48);o.RR(60,o.y,960,H,22,'#fff');o.RR(84,o.y+H/2-32,120,64,16,'#e6f4f1');c.fillStyle='#0f766e';c.font=o.F(31,1);c.textAlign='center';c.fillText(e.t,144,o.y+H/2+11);c.textAlign='left';c.fillStyle='#1f2937';c.font=o.F(33);let y=o.y+(H-k*48)/2+36;n.forEach(a=>a.forEach(t=>{c.fillText(t,236,y);y+=48}));o.y+=H+14});
  const t=`${x.r.K?`약 ${x.r.kc} kcal  ·  `:''}단백질 약 ${x.r.pr} g`;o.RR(60,o.y,960,92,22,'#0f766e');c.fillStyle='#fff';o.fit(t,38,900,1);c.textAlign='center';c.fillText(t,540,o.y+59);c.textAlign='left';o.y+=108});return o.end(dmFoot)}
let NIM=null;
async function nuShow(t,cv,fn,m,memo,body){const b=await new Promise((ok,no)=>cv.toBlob(x=>x?ok(x):no(new Error('img')),'image/jpeg',.92)),url=cv.toDataURL('image/jpeg',.9);NIM={b,fn,id:m.id,memo};REPIMG={name:nmA(m),fn,cvs:[cv],sid:''};const pc=isPc()&&canCp(),on=MODAL&&MODAL.t===t?$('#mb').scrollTop:0;
  openM(t,()=>`${body?body.top||'':''}<img src="${url}" alt="${h(fn)} 이미지" style="width:100%;border-radius:12px;display:block"><button class="btn w" style="margin-top:10px" data-act="nimGo">${pc?'📋 복사 → 카톡에 붙여넣기':'📤 카톡으로 보내기'}</button><button class="btn s o w" style="margin-top:8px" data-act="repSave">이미지 저장</button>${body?body.bot||'':''}`);$('#mb').scrollTop=on}
// GG: 📅 식단 한 달 이미지 — 좋아진 것만 기본으로 들어가고, 아쉬운 것은 나만 보기. 2인은 한 장 · 2인 체중은 서로 보이므로 기본은 뺌
let NMM=null;
const nmIn=(k,d)=>String(d||'').slice(0,7)===k,nmSent=(m,k)=>(m.calls||[]).some(c=>c.memo===`${k} 식단 이미지`);
function nmKeys(m){const n=m.nut||{},L=[].concat(plL(m).map(x=>x.d),ioA(n).map(x=>x.d),ioA(n.d2||{}).map(x=>x.d),(n.wl||[]).map(x=>x.d),((n.d2||{}).wl||[]).map(x=>x.d));return uniq(L.map(d=>String(d).slice(0,7))).sort()}
function nmFacts(m,k){const d=duoNames(m),o=[];[0].concat(d?[1]:[]).forEach(i=>{const p=nuP(m,i),q=nuPro(p,m),w=p.who?p.who+'님 ':'',n=p.n,IO=ioA(n),M=IO.filter(x=>nmIn(k,x.d)),dy=M.reduce((t,x)=>t+(x.n||0),0),g=nuGoal(n,m);
    if(dy)o.push({k:'d'+i,l:w+'식단 기록한 날',v:dy+'일',s:'식단 기록 기준',g:dy>=M.length*4?1:0});
    const P=M.filter(x=>x.p);if(P.length&&q){const b=P[P.length-1].p,pv=P.length>1?P[0]:IO.filter(x=>x.p&&x.d<k&&x.d>=dAdd(k+'-01',-45)).pop(),a=pv?pv.p:null,ok=b>=q.pLo;o.push({k:'p'+i,l:w+'하루 단백질',v:a!=null&&a<b?`${a} → ${b} g`:b+' g',s:ok?'목표를 채웠어요':a!=null&&a<b?'조금씩 늘고 있어요':`목표 ${q.pLo} g부터`,g:ok||a!=null&&a<b?1:-1})}
    const e=M.filter(x=>x.k).pop();if(e&&q&&q.c){const r=e.k/q.c.kcal;o.push({k:'e'+i,l:w+'하루 에너지',v:r>=.9&&r<=1.1?'목표와 잘 맞아요':`${e.k} kcal`,s:'최근 기록 하루 평균',g:r>=.9&&r<=1.1?1:-1,big:0})}
    const W=wtAll(m,d?n:null).filter(x=>wtOk(x.wt)!=null),C=W.filter(x=>nmIn(k,x.date)),b0=W.filter(x=>x.date<k+'-01'&&x.date>=dAdd(k+'-01',-14)).pop(),A=b0?[b0].concat(C):C;if(C.length&&A.length>1){const x=num(A[0].wt),y=num(A[A.length-1].wt),df=Math.round((y-x)*10)/10,wk=Math.max(1,(new Date(A[A.length-1].date)-new Date(A[0].date))/6048e5),fast=Math.abs(df)/wk>x*.01;
      const gd=g==='체중 감량'?df<0:g==='근육 증량'?df>0:Math.abs(df)<=1;o.push({k:'w'+i,l:w+'체중',v:g==='체중 유지'&&gd?'잘 유지 중이에요':`${fmt(x)} → ${fmt(y)}kg`,s:`${md(A[0].date)} ~ ${md(A[A.length-1].date)}`,g:gd?(fast?0:1):-1,fast:gd&&fast,wt:1})}});return o}
const nmPl=(m,k)=>plL(m).filter(x=>nmIn(k,x.d)),nmKept=(m,k)=>nmPl(m,k).filter(x=>x.r==='✔'),nmNow=(m,k)=>{const c=plL(m).slice(-1)[0];return c&&!c.r&&nmIn(k,c.d)?c:null};
const nmBar=(m,k)=>{if(duoNames(m))return null;const p=nuP(m,0),q=nuPro(p,m),L=ioA(p.n).filter(x=>x.p&&nmIn(k,x.d)).slice(-5);return q&&L.length>1&&L[L.length-1].p>=L[0].p?{L,q}:null};
function nmIdeas(m,k){const F=nmFacts(m,k),K=nmKept(m,k),o=[];if(K.length)o.push(`‘${K[K.length-1].t}’ 약속, 잘 지켜 주셨어요! 다음 달에도 하나씩만 더해 봐요.`);if(F.some(x=>x.k[0]==='p'&&x.g>0))o.push('단백질을 챙기는 습관이 자리 잡고 있어요. 다음 달에는 아침 한 끼에도 넣어 봐요.');if(F.some(x=>x.k[0]==='w'&&x.g>0))o.push('무리하지 않고 잘 가고 있어요. 다음 달에도 지금 속도로 가요.');o.push('완벽하지 않아도 괜찮아요. 일주일에 5일만 챙겨도 충분해요.','바쁜 날에는 한 끼만 챙겨도 좋아요. 다음 달도 같이 해 봐요!');return o.slice(0,3)}
function nmDraw(m){const k=NMM.k,o=nuCv('식단 한 달',`${rvNm(m)} 회원님의 ${+k.slice(5)}월 식단`,'하나씩 바꿔 온 한 달이에요'),c=o.c,L=nmFacts(m,k).filter(x=>NMM.on[x.k]);
  if(L.length){o.T('이번 달 기록');L.forEach((x,i)=>{const last=i===L.length-1&&i%2===0,X=i%2?550:60,w=last?960:470;o.RR(X,o.y,w,156,22,'#fff');c.fillStyle='#64748b';o.fit(x.l,28,w-56);c.fillText(x.l,X+28,o.y+46);c.fillStyle=x.g>0?'#0f766e':'#1f2937';o.fit(x.v,46,w-56,1);c.fillText(x.v,X+28,o.y+102);c.fillStyle='#94a3b8';c.font=o.F(22);c.fillText(x.s,X+28,o.y+137);if(i%2||last)o.y+=176})}
  const K=NMM.pl?nmKept(m,k):[];if(K.length){o.T(`지킨 약속 ${K.length}개`);K.slice(-6).forEach(x=>{c.font=o.F(32);const n=wrapLines(c,x.t,800).length,H=44+n*44;o.RR(60,o.y,960,H,20,'#fff');c.fillStyle='#0f766e';c.beginPath();c.arc(108,o.y+H/2,24,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=5;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(97,o.y+H/2+1);c.lineTo(105,o.y+H/2+9);c.lineTo(120,o.y+H/2-8);c.stroke();c.fillStyle='#1f2937';c.font=o.F(32);wrapTxt(c,x.t,152,o.y+54,800,44);o.y+=H+12});o.y+=6}
  const B=NMM.br&&nmBar(m,k);if(B){o.T('하루 단백질 변화');o.RR(60,o.y,960,290,22,'#fff');const mx=Math.max(B.q.pLo,...B.L.map(x=>x.p))*1.12,cw=900/B.L.length,base=o.y+230,gy=base-B.q.pLo/mx*170;c.strokeStyle='#e0a100';c.lineWidth=3;c.setLineDash([10,8]);c.beginPath();c.moveTo(84,gy);c.lineTo(996,gy);c.stroke();c.setLineDash([]);c.textAlign='center';B.L.forEach((x,i)=>{const X=90+cw*(i+.5),H=Math.max(8,x.p/mx*170);o.RR(X-40,base-H,80,H,10,x.p>=B.q.pLo?'#0f766e':'#9cc9c2');c.fillStyle='#fff';c.font=o.F(25,1);if(H>40)c.fillText(x.p+'g',X,base-H+32);c.fillStyle='#64748b';c.font=o.F(24);c.fillText(md(x.d),X,base+38)});c.textAlign='left';c.fillStyle='#8a6400';c.font=o.F(22,1);c.fillText(`목표 ${B.q.pLo}g`,84,gy-10);o.y+=310}
  const N=NMM.nx&&nmNow(m,k);if(N){o.T('지금 하고 있는 약속');c.font=o.F(34,1);const n=wrapLines(c,N.t,880).length,H=52+n*48;o.RR(60,o.y,960,H,22,'#e6f4f1');c.fillStyle='#0f5f58';c.font=o.F(34,1);wrapTxt(c,N.t,96,o.y+62,880,48);o.y+=H+16}
  const tx=(((m.nut||{}).mt||{})[k]||'').trim();if(tx){c.font=o.F(31);const n=wrapLines(c,tx,890).length,H=94+n*46;o.y+=14;o.RR(60,o.y,960,H,22,'#fff7d6');c.fillStyle='#7a5b00';c.font=o.F(27,1);c.fillText('트레이너 한마디',92,o.y+50);c.fillStyle='#3f3000';c.font=o.F(31);wrapTxt(c,tx,92,o.y+98,890,46);o.y+=H+18}
  return o.end('회원님이 적어 주신 기록을 모은 요약이에요. 체중은 물이나 식사로도 하루에 조금씩 달라질 수 있어요.')}
function nmSet(m,k){const on={},d=duoNames(m);nmFacts(m,k).forEach(x=>on[x.k]=x.g>0&&!(d&&x.wt));NMM={id:m.id,k,on,pl:true,br:true,nx:true}}
const nmAny=m=>nmFacts(m,NMM.k).some(x=>NMM.on[x.k])||NMM.pl&&nmKept(m,NMM.k).length||NMM.nx&&nmNow(m,NMM.k)||(((m.nut||{}).mt||{})[NMM.k]||'').trim();
async function nmShow(){const my=NMM,m=mem(NMM.id),k=NMM.k,K=nmKeys(m),i=K.indexOf(k),F=nmFacts(m,k),bad=F.filter(x=>x.g<0&&!NMM.on[x.k]),A=nmPl(m,k).filter(x=>x.r),miss=A.filter(x=>x.r!=='✔').length,fast=F.filter(x=>x.fast),tg=(q,t,on)=>`<button class="chip ${on?'on':''}" data-act="nmT" data-k="${q}">${h(t)}</button>`,cv=nmDraw(m);
  await nuShow(`📅 식단 한 달 · ${m.name}`,cv,+k.slice(5)+'월식단',m,`${k} 식단 이미지`,{top:`<div class="row" style="margin-bottom:8px;align-items:center"><button class="mini" data-act="nmM" data-d="-1" ${i>0?'':'disabled style="opacity:.35"'}>◀ 이전 달</button><b class="grow" style="text-align:center">${monLab(k)}${nmSent(m,k)?' <span class="sub">✔ 보냈어요</span>':''}</b><button class="mini" data-act="nmM" data-d="1" ${i<K.length-1?'':'disabled style="opacity:.35"'}>다음 달 ▶</button></div>`,
   bot:`${bad.length||miss||fast.length?`<div class="card" style="margin-top:12px"><div class="nm">🔒 나만 보기 <span class="sub">이미지에는 안 들어가요</span></div>${bad.map(x=>kv(x.l,x.v)).join('')}${miss?kv('못 지켰거나 반쯤 지킨 약속',`${A.length}번 중 ${miss}번`):''}${fast.map(x=>`<div class="note">${h(x.l)}이 조금 빠르게 바뀌고 있어요 (${h(x.v)}). 끼니를 거르지 않는지 먼저 여쭤보세요.</div>`).join('')}</div>`:''}
   <div class="card" style="margin-top:12px"><div class="nm">넣을 내용 <span class="sub">누르면 빼고 넣어요</span></div><div class="chips" style="margin-top:8px">${F.map(x=>tg('f:'+x.k,x.l,NMM.on[x.k])).join('')}${nmKept(m,k).length?tg('pl','지킨 약속',NMM.pl):''}${nmBar(m,k)?tg('br','단백질 그래프',NMM.br):''}${nmNow(m,k)?tg('nx','지금 약속',NMM.nx):''}</div>${duoNames(m)&&F.some(x=>x.wt)?'<div class="note">두 분이 같이 보는 이미지라 체중은 빼 두었어요.</div>':''}</div>
   <div class="card"><div class="nm">트레이너 한마디 <span class="sub">누르면 바로 들어가요</span></div>${nmIdeas(m,k).map((t,j)=>`<button class="btn s o w" style="margin-top:6px;text-align:left;font-weight:500;white-space:normal;line-height:1.45" data-act="nmI" data-i="${j}">${h(t)}</button>`).join('')}<textarea id="nmTx" rows="2" style="margin-top:10px" placeholder="직접 적어도 돼요">${h((((m.nut||{}).mt||{})[k]||''))}</textarea><button class="btn s o" style="margin-top:6px" data-act="nmX">한마디 넣기</button></div>`});if(NMM!==my)return}
const nmPut=(m,t)=>{t=String(t||'').trim();const o=m.nut.mt=m.nut.mt||{};if(t)o[NMM.k]=t;else delete o[NMM.k];plSv()};
const plSh=t=>{const M=[[/단백질 한 가지를/,'다음 끼니에 단백질 하나 더하기'],[/밥·면의 양/,'밥·면은 조금 줄이고 채소 늘리기'],[/당류/,'단 음료·간식 하나 줄이기'],[/시간이 불규칙/,'한 끼는 정해진 시간에 먹기'],[/운동 전후/,'운동 전후로 식사 챙기기'],[/저녁 늦은/,'늦은 저녁은 조금만 먹기'],[/하루만 더 기록/,'인아웃에 하루 더 적기'],[/끼니를 거르지/,'끼니 거르지 않기'],[/운동한 날에/,'운동한 날 밥 반 공기나 바나나 더 먹기'],[/음료나 간식/,'음료나 간식 하나 줄이기']],x=M.find(y=>y[0].test(t));return x?x[1]:t.replace(/ 더해 보세요$/,' 더 먹기')};
function plPut(m,t){const L=plL(m).slice(),c=plCur(m);if(c&&!c.r&&c.t===t){toast('이미 이번 주 약속이에요');return}if(c&&!c.r&&c.d!==today()&&!confirm(`지금 약속을 아직 확인하지 않았어요. (${c.t})\n새 약속으로 바꿀까요?`))return;if(c&&!c.r&&c.d===today())L.pop();L.push({d:today(),t});m.nut.pl=L.slice(-40);NU.plx='';plSv();nuRe();toast('이번 주 약속으로 정했어요: '+t)}
Object.assign(PRO_ACT,{dmN(b){const [m,p]=ioP();if(!m)return;const I=Array.isArray(p.n.dm)?p.n.dm.slice():[0,0,0,0];(b.dataset.k==='a'?[0,1,2,3]:[+b.dataset.k]).forEach(k=>I[k]=((I[k]||0)+1)%dmPool(p.n,k).length);p.n.dm=I;plSv();nuRe()},
  dmX(b){const [m,p]=ioP();if(!m)return;const v=b.dataset.v,L=dmNo(p.n);p.n.no=L.includes(v)?L.filter(x=>x!==v):L.concat(v);NU.dmo=1;plSv();nuRe()},
  dmCp(){const [m]=ioP(),t=m&&dmMsg(m);if(!t)return;copy(t,'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','하루 식단')},
  dmImg(){const [m]=ioP();if(!m||!dmWho(m).length)return;return nuShow('🍱 하루 식단 · '+m.name,dmDraw(m),'하루식단',m,'하루 식단')},
  nimGo(){const x=NIM,m=x&&mem(x.id);if(!m)return;const d=nmA(m).replace(/[^\w가-힣]/g,'_');return cdOut([[x.b,`${d}_${x.fn}.jpg`]],()=>{if(!(m.calls||[]).some(c=>c.date===today()&&c.memo===x.memo))addCall(m,'식단 피드백',x.memo)})},
  nmO(b){const m=mem(b.dataset.id);if(!m)return;const K=nmKeys(m);if(!K.length){toast('아직 식단 기록이 없어요. 이번 주 약속이나 인아웃 기록을 하나만 적으면 만들 수 있어요');return}const t=today().slice(0,7),pk=shiftMon(t,-1),k=+today().slice(8)<=10&&K.includes(pk)&&!nmSent(m,pk)?pk:K[K.length-1];nmSet(m,k);if(!nmAny(m)){toast('아직 이미지에 넣을 내용이 적어요. 약속을 하나 정하면 만들 수 있어요');return}return nmShow()},
  nmT(b){const q=b.dataset.k,m=mem(NMM.id);const o=q.startsWith('f:')?NMM.on:NMM,z=q.startsWith('f:')?q.slice(2):q;o[z]=!o[z];if(!nmAny(m)){o[z]=!o[z];toast('하나는 남겨 두어야 해요');return}return nmShow()},
  nmM(b){const m=mem(NMM.id),K=nmKeys(m),k=K[K.indexOf(NMM.k)+ +b.dataset.d];if(!k)return;nmSet(m,k);return nmShow()},
  nmI(b){const m=mem(NMM.id);nmPut(m,nmIdeas(m,NMM.k)[+b.dataset.i]);toast('한마디를 넣었어요');return nmShow()},
  nmX(){const m=mem(NMM.id);nmPut(m,($('#nmTx')||{}).value);return nmShow()},
  plIo(){const [m,p]=ioP();if(!m)return;const q=nuPro(p,m),e=ioL(p.n).slice(-1)[0];if(!q||!e)return;if(q.c)q.c.goal=p.n.goal;const t=ioChk(q,e).tip;if(t)plPut(m,(p.who?p.who+'님: ':'')+plSh(t))},
  plFb(){const m=mem(D.ui.mview),t=FB_TWEAK.filter((x,k)=>NFB.t[k])[0];if(m&&t)plPut(m,plSh(t))}});
// 월말·월초에는 「식단 챙길 회원」 창에 한 달 이미지 보낼 분
{const _h=nuCareH;nuCareH=function(){const o=_h.apply(this,arguments),d=+today().slice(8),k=d>=25?today().slice(0,7):d<=7?shiftMon(today().slice(0,7),-1):'';if(!k)return o;const L=D.members.filter(m=>actv(m)&&!nuNo(m)&&nmKeys(m).includes(k)&&!nmSent(m,k)&&(nmKept(m,k).length||nmFacts(m,k).some(x=>x.g>0)));const X=L.length?`<h3>📅 ${+k.slice(5)}월 식단 이미지 보낼 회원 ${L.length}명</h3><div class="card">${L.map(m=>`<div class="li" data-act="nmO" data-id="${m.id}"><div class="grow nm">${h(m.name)}</div><span class="sub">보기 ›</span></div>`).join('')}</div>`:'',i=o.search(/<h3>[^<]*잘 이어 가는 중/);return i<0?o+X:o.slice(0,i)+X+o.slice(i)}}
{const st=document.createElement('style');st.textContent='.dml{margin-top:8px}.dml>div{display:grid;grid-template-columns:44px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--ln)}.dml>div:first-child{border-top:0}.dml b{color:#0f766e;font-size:14px}.dml span{line-height:1.5;word-break:keep-all}.dml .mini{min-width:44px;min-height:40px;font-size:18px}.dmt{display:flex;flex-wrap:wrap;gap:4px 16px;background:#e6f4f1;border-radius:12px;padding:10px 12px}.dmt b{font-size:18px;color:#0f766e}.dmt small{color:#64748b}';document.head.appendChild(st)}

// GH: 🧮 먹은 단백질 저장 — n.pd=[{d,p,f:{음식:개수}}] 하루 하나 · 인아웃 기록이 없는 주는 주 평균으로 한 달 이미지에 들어감
const pdL=n=>Array.isArray(n.pd)?n.pd:[],pdS=(n,L)=>{n.pd=L.slice().sort((a,b)=>a.d<b.d?-1:1).slice(-120)},pdMon=d=>dAdd(d,-((new Date(d+'T12:00:00').getDay()+6)%7));
function ioA(n){const io=ioL(n),W={};pdL(n).forEach(x=>{const w=pdMon(x.d);if(io.some(e=>e.p&&pdMon(e.d)===w))return;(W[w+x.d.slice(0,7)]=W[w+x.d.slice(0,7)]||[]).push(x)});return io.concat(Object.values(W).map(L=>({d:L.map(x=>x.d).sort().pop(),p:Math.round(avg(L.map(x=>x.p))),n:L.length,pd:1}))).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0)}
const pdBtn=(E,x,k)=>`<button class="${E[k]?'on':''}" data-act="nuEat" data-i="${k}">${h(x[0])}<small>+${x[1]}g</small>${E[k]?`<em>${E[k]}</em>`:''}</button>`;
const pdGrid=E=>{const A=NUF.map((x,k)=>pdBtn(E,x,k)),n=NUF.slice(NUFN).filter((x,k)=>E[k+NUFN]).length;return `<div class="nug">${A.slice(0,NUFN).join('')}</div><button class="nux noprint" data-act="pdM">${NU.mf?'▾':'▸'} 찌개·김밥·외식도 <span class="sub">${n?n+'가지 골랐어요':'한 그릇씩 누르기'}</span></button>${NU.mf?`<div class="nug" id="pdm">${A.slice(NUFN).join('')}</div>`:''}`};
const pdF=E=>{const o={};NUF.forEach((x,k)=>{if(E[k])o[x[0]]=E[k]});return o},pdSum=f=>NUF.reduce((t,x)=>t+x[1]*(f[x[0]]||0),0),pdT=f=>Object.entries(f||{}).map(([a,c])=>a.replace(/\(100g\)/,'')+(c>1?' ×'+c:'')).join(' · ');
// 모자란 만큼 채우는 조합 (못 먹는 음식은 빼고) · 40g 넘게 모자라면 나눠 먹기
const PDX=[['계란 1개',6,'1'],['두유 1팩',6,''],['계란 2개',12,'1'],['두부 반 모',12,''],['그릭요거트 1컵',12,'0'],['참치캔 1개',17,'2'],['단백질 음료 1병',20,'0'],['닭가슴살 1팩',21,'3']];
function pdFill(n,need){if(need<=0)return [];const P=PDX.filter(x=>dmOk(n,[0,0,0,x[2]])),C=[];P.forEach((a,i)=>{C.push([[a],a[1]]);P.slice(i+1).forEach(b=>{if(a[0].slice(0,2)!==b[0].slice(0,2))C.push([[a,b],a[1]+b[1]])})});const T=need>38?20:need,U={},o=[];C.filter(x=>x[1]>=T-2).sort((a,b)=>(a[1]-b[1])+(a[0].length-b[0].length)*3).forEach(x=>{const k=x[0].map(y=>y[0].slice(0,2));if(o.length<3&&!k.some(y=>U[y])){k.forEach(y=>U[y]=1);o.push({t:x[0].map(y=>y[0]).join(' + '),g:x[1]})}});return o.length?o:C.sort((a,b)=>b[1]-a[1]).slice(0,1).map(x=>({t:x[0].map(y=>y[0]).join(' + '),g:x[1]}))}
function pdH(m,p,q,E,sum){const L=pdL(p.n),R=L.slice(-7).reverse(),nd=q?q.pLo-sum:0,F=q&&sum?pdFill(p.n,nd):[],av=R.length>1?Math.round(avg(R.map(x=>x.p))):0,no=nuNo(m);
  return `${F.length?`<div class="pdf"><b>💡 ${nd>38?'남은 끼니마다 이 중 하나씩':'이 중 하나를 더해 보세요'}</b>${F.map(x=>`<div>${h(x.t)} <span class="sub">약 ${x.g}g</span></div>`).join('')}</div>`:''}
  ${sum&&q&&!no?`<div class="row noimg" style="gap:6px;margin-top:10px">${E.ed?`<button class="btn grow" data-act="pdSv" data-d="${E.ed}">💾 ${md(E.ed)} 기록 고쳐서 저장</button>`:`<button class="btn grow" data-act="pdSv" data-d="${today()}">💾 오늘 기록으로 저장</button><button class="btn o" data-act="pdSv" data-d="${dAdd(today(),-1)}">어제로</button>`}</div><button class="btn s o w noimg" style="margin-top:8px" data-act="pdCp">📋 회원께 보낼 문구 복사</button>`:''}
  ${R.length?`<div class="pdl noimg"><div class="nm" style="margin-bottom:4px">저장한 날 <span class="sub">${av?`최근 ${R.length}번 평균 ${av}g`:'누르면 고쳐요'}</span></div>${R.map(x=>`<div class="pdr"><button data-act="pdE" data-d="${x.d}"><b>${md(x.d)}</b><span><i><u style="width:${q?Math.min(100,Math.round(x.p/q.pLo*100)):50}%"></u></i><small>${h(pdT(x.f))}</small></span><em>${x.p}g${q&&x.p>=q.pLo?' ✔':''}</em></button><button class="mini" data-act="pdX" data-d="${x.d}" aria-label="${md(x.d)} 기록 지우기">✕</button></div>`).join('')}</div>`:''}<div class="note">대략의 양이에요.${no||!q?'':` 저장하면 ${duoNames(m)?'':'그래프로 쌓이고 '}식단 한 달 이미지에도 들어가요.`}</div>`}
function pdMsg(m){const d=duoNames(m),L=[0].concat(d?[1]:[]).map(i=>{const p=nuP(m,i),q=nuPro(p,m),s=pdSum(pdF(NU.eat[i]));return q&&s?{w:p.who,s,q,F:pdFill(p.n,q.pLo-s).slice(0,2)}:null}).filter(Boolean);if(!L.length)return '';
  return `${nmA(m)} 회원님, 드신 것으로 단백질을 세어 봤어요 🧮\n\n${L.map(x=>`${x.w?x.w+'님: ':''}약 ${x.s}g 챙기셨어요 👍\n${x.F.length?(x.q.pLo-x.s>38?'남은 끼니마다 이 중 하나씩 드셔 보세요\n':'여기에 이 중 하나를 더해 보세요\n')+x.F.map(f=>`• ${f.t}`).join('\n'):'하루 목표를 채우셨어요! 지금처럼만 가요.'}`).join('\n\n')}\n\n흔히 먹는 양으로 어림한 값이에요. 편하게 참고해 주세요.`}
Object.assign(PRO_ACT,{pdM(){NU.mf=NU.mf?0:1;nuRe()},
  pdSv(b){const [m,p]=ioP();if(!m)return;const E=NU.eat[NU.i],d=b.dataset.d,f=pdF(E),L=pdL(p.n),old=L.find(x=>x.d===d);if(!pdSum(f))return;if(old&&E.ed!==d)Object.entries(old.f||{}).forEach(([k,c])=>f[k]=(f[k]||0)+c);const g=pdSum(f);pdS(p.n,L.filter(x=>x.d!==d).concat({d,p:g,f}));NU.eat[NU.i]={};plSv();nuRe();toast(old&&E.ed!==d?`${md(d)} 기록에 더했어요 (${old.p} → ${g}g)`:`${md(d)} 기록으로 저장했어요 · ${g}g`)},
  pdE(b){const [m,p]=ioP(),x=m&&pdL(p.n).find(y=>y.d===b.dataset.d);if(!x)return;const E={_:[],ed:x.d};NUF.forEach((y,k)=>{const c=(x.f||{})[y[0]]||0;if(c){E[k]=c;for(let i=0;i<c;i++)E._.push(String(k));if(k>=NUFN)NU.mf=1}});NU.eat[NU.i]=E;nuRe();const g=document.querySelector('.nug');if(g)g.closest('.card').scrollIntoView();toast(md(x.d)+' 기록을 불러왔어요. 고치고 저장하세요')},
  pdX(b){const [m,p]=ioP(),d=b.dataset.d;if(!m||!confirm(`${md(d)} 단백질 기록을 지울까요?`))return;pdS(p.n,pdL(p.n).filter(x=>x.d!==d));if(NU.eat[NU.i].ed===d)NU.eat[NU.i]={};plSv();nuRe()},
  pdCp(){const [m]=ioP(),t=m&&pdMsg(m);if(!t)return;copy(t,'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','먹은 단백질')},
  nuHt(){D.ui.nuX=1;render();const e=document.querySelector('.nux');if(e){e.scrollIntoView({block:'center'})}},
  nuKp(){const [m,p]=ioP();if(!m)return;p.n.goal='체중 유지';plSv();nuRe();toast('목표를 체중 유지로 바꿨어요')}});
// 키에 비해 가벼운데 목표가 감량이면 나만 보이는 안내 (BMI 20 미만)
{const _v=vNut;vNut=function(m){const o=_v.apply(this,arguments);try{const p=nuP(m,NU.i),w=wtOk(p.n.wt),t=num(p.n.ht),b=w&&t>=130&&t<=210?w/(t/100)**2:0;if(b&&b<20&&nuGoal(p.n,m)==='체중 감량'&&!nuNo(m)){const i=o.indexOf('<div class="card"><div class="kv">');if(i>0)return o.slice(0,i)+`<div class="bx y noimg noprint" style="margin-bottom:10px">🔒 키에 비해 이미 ${b<18.5?'많이 가벼워요. 감량은 권하지 않아요':'가벼운 편이에요. 감량보다 유지하면서 힘을 기르는 쪽이 더 맞을 수 있어요'}.<button class="btn s o w" style="margin-top:8px" data-act="nuKp">체중 유지로 바꾸기</button></div>`+o.slice(i)}}catch(e){errLog&&errLog(e,'nuBmi')}return o}}
// ⚡ 브리핑: 최근 2주 안에 적은 단백질 한 줄
{const _b=brNut;brNut=function(m){const o=_b.apply(this,arguments);if(!m.nut||nuNo(m))return o;const d=duoNames(m),L=[0].concat(d?[1]:[]).map(i=>{const p=nuP(m,i),q=nuPro(p,m),x=pdL(p.n).slice(-1)[0];return q&&x&&daysSince(x.d)<=14?`${p.who?h(p.who)+'님 ':''}${md(x.d)} 단백질 ${x.p}g${x.p>=q.pLo?' · 목표 채움 👏':` · 목표까지 ${q.pLo-x.p}g`}`:''}).filter(Boolean);return o+(L.length?`<div class="sub" style="margin-bottom:6px">🧮 ${L.join('<br>')}</div>`:'')}}
{const st=document.createElement('style');st.textContent='.pdf{background:#fff7d6;border-radius:12px;padding:10px 12px;margin-top:10px;line-height:1.7}.pdf b{color:#7a5b00}.pdl{margin-top:16px;border-top:1px solid var(--ln);padding-top:12px}.pdr{display:flex;align-items:center;gap:6px;border-bottom:1px solid var(--ln)}.pdr>button:first-child{flex:1;min-width:0;display:grid;grid-template-columns:48px 1fr auto;gap:10px;align-items:center;border:0;background:none;font:inherit;color:inherit;text-align:left;padding:10px 0;cursor:pointer}.pdr span{min-width:0}.pdr i{display:block;height:7px;border-radius:9px;background:#e6ebed;overflow:hidden}.pdr u{display:block;height:100%;background:#0f766e}.pdr small{display:block;color:#64748b;margin-top:4px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pdr em{font-style:normal;font-weight:700;color:#0f766e}.pdr .mini{min-width:40px;min-height:40px}';document.head.appendChild(st)}

// GI: 🗓 일주일 식단표 · 🛒 장보기 목록 · 메뉴 바로 고르기. n.wo=1이면 평일 점심은 사 먹기, n.ws=섞은 번호
const DWD=['월','화','수','목','금','토','일'];
function dwPlan(m,p,q,w){if(w!=null)return mdPlan(m,p,q,w);const n=p.n,s=num(n.ws)||0,st=[1,1,2,1],P=[0,1,2,3].map(k=>dmPool(n,k)),H=P.map(L=>L.filter(x=>!x[4])),O=P[1].filter(x=>x[4]);return DWD.map((d,j)=>{const M=H.map((L,k)=>L[(s*(k+1)+j*(L.length%st[k]||st[k]===1?st[k]:1)+k)%L.length]);if(n.wo&&j<5&&O.length)M[1]=O[(s+j)%O.length];return {d,out:!!M[1][4],r:dmPlan(m,p,q,M)}})}
let DWK=null;
const dwWho=(m,w=DWK)=>{const d=duoNames(m);return [0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({p,q:nuPro(p,m)})).filter(x=>x.q).map(x=>({w:x.p.who,q:x.q,W:dwPlan(m,x.p,x.q,w)}))};
// 장보기: 개수로 세는 것은 더하고, 반찬은 몇 번 먹는지로
const DWN={'두부구이':'두부','소고기 살코기':'소고기','생선구이':'구이용 생선','고등어구이':'고등어','제육볶음':'제육용 돼지고기','소불고기':'불고기용 소고기','닭볶음탕':'닭볶음탕용 닭','순두부찌개':'순두부찌개 재료','닭가슴살 포케':'포케 재료(닭가슴살·채소)','새우·오징어 채소볶음':'새우·오징어와 볶음 채소','버섯볶음':'버섯','버섯·나물':'버섯','닭갈비':'닭갈비용 닭','오징어볶음':'볶음용 오징어','돼지고기 김치찌개':'찌개용 돼지고기·김치','닭가슴살 카레':'카레와 닭가슴살','두부조림':'두부','청국장':'청국장','두부 버섯전골':'전골용 두부·버섯','닭가슴살 월남쌈':'월남쌈 재료(닭가슴살·채소)','소고기 버섯볶음':'볶음용 소고기·버섯','조갯살 두부탕':'조갯살과 두부','두부 스테이크':'두부'};
function dwBuy(W){const C={},V={};W.forEach(x=>x.r.o.forEach((o,k)=>{if(k===1&&x.out||k===3&&x.free)return;const mul=(/\((\d(?:\.\d)?)배\)/.exec(o.a.join(' '))||[0,1])[1]*1;o.a.forEach(l=>l.replace(/ \([\d.]+배\)/,'').split(' + ').forEach(t=>{t=t.trim();if(/^(밥|된장국)|공기|3분의/.test(t)||!t)return;t=t.replace(/\((소스|국물|면|떡|기름).*?\)/,'').replace('삶은 ','').replace('두유)','').replace('오트밀 1그릇(','오트밀 1그릇');let r=/^(.+?) (\d+)(개|팩|컵|장|토막|접시|병|알|그릇|캔|g)$/.exec(t),nm,v,u;if(r){nm=r[1];v=+r[2];u=r[3]}else if((r=/^(.+?) (반|한) (모|개|줌)$/.exec(t))){nm=r[1];v=r[2]==='반'?.5:1;u=r[3]}else{t=DWN[t]||t;V[t]=(V[t]||0)+1;return}nm=DWN[nm]||nm;const key=nm+'|'+u;C[key]=(C[key]||0)+v*(k%2?mul:1)}))}));
  const A=Object.entries(C).map(([k,v])=>{const [a,u]=k.split('|');return {a,t:`${a} ${u==='g'?Math.ceil(v/100)*100:Math.ceil(v)}${u}${u==='접시'?' 분':''}`}}),pr=/계란|두부|닭|소고기|소불고기|돼지|제육|연어|생선|고등어|순두부|새우|오징어|조갯|참치|청국장|포케|요거트|우유|두유|단백질 음료/;const G=[['🥩 단백질',A.filter(x=>pr.test(x.a)).map(x=>x.t).concat(Object.keys(V).filter(k=>pr.test(k)).map(k=>`${k} ${V[k]}번`))],['🥬 채소·반찬',Object.keys(V).filter(k=>!pr.test(k)).map(k=>`${k} ${V[k]}번`)],['🍞 그 밖에',A.filter(x=>!pr.test(x.a)).map(x=>x.t)]];return G.filter(x=>x[1].length)}
function dwMsg(m){const L=dwWho(m);return `${nmA(m)} 회원님, ${DWK!=null?mdT(m,DWK).d+' ':'이번 주 '}장보기 목록이에요 🛒\n\n${L.map(x=>(x.w?`■ ${x.w}님\n`:'')+dwBuy(x.W).map(g=>`${g[0]}\n${g[1].map(t=>'• '+t).join('\n')}`).join('\n\n')).join('\n\n')}\n\n${duoNames(m)?'':'한 사람 양이에요. 가족과 같이 드시면 요리 재료만 인원만큼 늘려 주세요. '}집에 있는 것은 빼고 사시면 돼요. 쌀과 양념은 뺐어요.`}
function dwDraw(m){const L=dwWho(m),T=DWK!=null&&mdT(m,DWK),o=nuCv(T?'한 달 식단 '+(DWK+1)+'주차':'일주일 식단',`${rvNm(m)} 회원님의 ${T?DWK+1+'주차':'일주일'} 식단`,(T?T.d+' · ':'')+(L.length>1?'두 분 목표에 맞춘 예시':'목표에 맞춘 예시'),6400),c=o.c;L.forEach(x=>{if(x.w)o.T(x.w+'님');else o.y+=26;x.W.forEach(e=>{c.font=o.F(28);const N=e.r.o.map(z=>wrapLines(c,z.a.join(' + ')+(z.tg?` (${z.tg})`:''),690)),k=N.reduce((t,a)=>t+a.length,0),H=66+k*40+(N.length-1)*8;o.RR(60,o.y,960,H,22,'#fff');o.RR(60,o.y,92,H,22,'#0f766e');c.fillStyle='#fff';c.font=o.F(38,1);c.textAlign='center';c.fillText(e.d,106,o.y+H/2+13);c.textAlign='left';let y=o.y+42;N.forEach((a,i)=>{c.fillStyle='#0f766e';c.font=o.F(26,1);c.fillText(DMS[i],178,y);c.fillStyle='#1f2937';c.font=o.F(28);a.forEach(t=>{c.fillText(t,254,y);y+=40});y+=8});c.fillStyle='#94a3b8';c.font=o.F(22);c.textAlign='right';c.fillText(e.free?'':`${e.r.K?`약 ${e.r.kc} kcal · `:''}단백질 약 ${e.r.pr} g`,996,o.y+H-14);c.textAlign='left';o.y+=H+12})});
  return o.end('순서를 바꿔 드셔도 되고, 일주일에 5일만 챙겨도 충분해요. '+dmFoot)}
async function dwShow(){{const [m]=ioP();if(m&&DWK!=null&&mdEz(m)===2)return hmShow(m)}const [m,p]=ioP();if(!m||!dwWho(m).length)return;const L=dwWho(m),n=m.nut,bad=L.some(x=>x.W.some(e=>!e.r.okK||!e.r.okP));await nuShow('🗓 일주일 식단 · '+m.name,dwDraw(m),'일주일식단',m,'일주일 식단',{top:`${DWK!=null?`<div class="chips" style="margin-bottom:8px"><button class="chip" data-act="mdO">‹ 한 달</button>${[0,1,2,3].map(i=>`<button class="chip ${i===DWK?'on':''}" data-act="mdK" data-i="${i}">${i+1}주</button>`).join('')}</div>`:''}<div class="chips" style="margin-bottom:8px"><button class="chip ${n.wo?'':'on'}" data-act="dwW" data-v="0">집밥 위주</button><button class="chip ${n.wo?'on':''}" data-act="dwW" data-v="1">평일 점심은 사 먹기</button><button class="chip" data-act="dwR">↻ 메뉴 섞기</button></div>${bad?'<div class="note">🔒 목표와 조금 차이 나는 날이 있어요. ↻로 섞으면 달라져요.</div>':''}`,
  bot:`<div class="card" style="margin-top:12px"><div class="nm">🛒 장보기 목록 <span class="sub">일주일 치</span></div>${L.map(x=>`${x.w?`<b>${h(x.w)}님</b>`:''}${dwBuy(x.W).map(g=>`<div class="dwb"><b>${g[0]}</b><span>${g[1].map(h).join(' · ')}</span></div>`).join('')}`).join('')}<button class="btn o w" style="margin-top:10px" data-act="dwCp">📋 장보기 목록 복사</button></div>`})}
Object.assign(PRO_ACT,{dwO(){const [m]=ioP();if(!m)return;const o=mdOn(m);DWK=o?o.i:null;return dwShow()},dwW(b){const [m]=ioP();if(!m)return;[m.nut,m.nut.d2].filter(Boolean).forEach(n=>n.wo=+b.dataset.v);plSv();return dwShow()},
  dwR(){const [m]=ioP();if(!m)return;[m.nut,m.nut.d2].filter(Boolean).forEach(n=>n.ws=((num(n.ws)||0)+1)%60);plSv();return dwShow()},
  dwCp(){const [m]=ioP();if(!m)return;copy(DWK!=null&&mdEz(m)===2?hmMsg(m,DWK):dwMsg(m),'장보기 목록을 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','장보기 목록')},
  dmP(b){const [m,p]=ioP();if(!m)return;const k=+b.dataset.k,L=dmPool(p.n,k),c=((Array.isArray(p.n.dm)?p.n.dm[k]:0)||0)%L.length,row=(x,i)=>`<div class="li" data-act="dmQ" data-k="${k}" data-i="${i}"><div class="grow"><div class="nm">${i===c?'✔ ':''}${h(x[0])}</div><div class="sub">약 ${x[1]} kcal · 단백질 약 ${x[2]} g</div></div></div>`,A=L.map((x,i)=>[x,i]),H=A.filter(y=>!y[0][4]),O=A.filter(y=>y[0][4]);openM(`🍱 ${DMS[k]} 고르기`,()=>`<div class="card">${H.map(y=>row(...y)).join('')}</div>${O.length?`<h3>🍽 사 먹을 때 <span class="sub">밥까지 들어 있어요</span></h3><div class="card">${O.map(y=>row(...y)).join('')}</div>`:''}<div class="note">${k%2?'밥 양과 ':''}더할 음식은 목표에 맞춰 자동으로 바뀌어요.</div>`)},
  dmQ(b){const [m,p]=ioP();if(!m)return;const I=Array.isArray(p.n.dm)?p.n.dm.slice():[0,0,0,0];I[+b.dataset.k]=+b.dataset.i;p.n.dm=I;plSv();closeM();nuRe()}});
{const st=document.createElement('style');st.textContent='.dmp{cursor:pointer;text-decoration:underline dotted #9cc9c2;text-underline-offset:5px;padding:6px 0}.dwb{margin-top:10px;line-height:1.6;word-break:keep-all}.dwb b{display:block;color:#0f766e;font-size:14px}';document.head.appendChild(st)}

// GJ: 🧭 영양 상담 순서 — 누르면 그 자리로, 일주일 안에 한 것은 ✔
const ncSt=(m,p,q)=>{const r=d=>d&&daysSince(d)<=7,c=plCur(m),x=pdL(p.n).slice(-1)[0];return [['키·나이',!!q&&!!q.c],['먹은 것',!!x&&r(x.d)],['하루 식단',(m.calls||[]).some(z=>/^(하루|일주일|한 달) 식단$/.test(z.memo||'')&&r(z.date))],['약속',!!c&&r(c.d)]]};
{const _v=vNut;vNut=function(m){const o=_v.apply(this,arguments);try{const p=nuP(m,NU.i),q=nuPro(p,m);if(nuNo(m)||!q)return o;return `<div class="card noimg noprint ncs"><div class="nm">🧭 상담 순서 <span class="sub">누르면 그 자리로 가요</span></div><div class="ncr">${ncSt(m,p,q).map((x,i)=>`<button class="${x[1]?'on':''}" data-act="ncGo" data-i="${i}"><b>${x[1]?'✔':i+1}</b>${x[0]}</button>`).join('')}</div></div>`+o}catch(e){errLog&&errLog(e,'ncs');return o}}}
PRO_ACT.ncGo=function(b){const i=+b.dataset.i;if(!i)return PRO_ACT.nuHt();if(i===3&&D.cfg)D.ui.mdk_nut='k';render();const e=i===1?document.querySelector('.nug'):i===2?document.querySelector('.dml'):[...document.querySelectorAll('#main .card')].find(x=>/이번 주 약속/.test(x.textContent)&&x.offsetParent);const c=e&&(e.closest('.card')||e);if(c)scrollTo(0,Math.max(0,c.getBoundingClientRect().top+scrollY-((document.querySelector('header')||{}).offsetHeight||70)-14))};
{const st=document.createElement('style');st.textContent='.ncr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:8px}.ncr button{border:1px solid var(--ln);background:#fff;border-radius:12px;padding:8px 2px;font:inherit;font-size:13px;font-weight:600;color:inherit;cursor:pointer;min-height:56px}.ncr b{display:block;color:#64748b;font-size:16px}.ncr .on{background:#e6f4f1;border-color:#9cc9c2}.ncr .on b{color:#0f766e}';document.head.appendChild(st)}

// GK: 📌 웜업·쿨다운을 눌러도 화면이 안 움직이게 — 누른 운동을 그 자리에 두고, 추가한 운동은 안 보일 때만 조금 내려가 보여 줌
const skTop=()=>{const H=document.querySelector('header'),j=$('#jmpb');return (H?H.offsetHeight:0)+(j&&getComputedStyle(j).position==='sticky'?j.offsetHeight:0)+8},skBot=()=>{const q=[...document.querySelectorAll('nav,.bnav')].map(e=>e.getBoundingClientRect()).filter(r=>r.height>0&&r.height<140&&r.bottom>=innerHeight-4&&r.width>innerWidth*.6);return innerHeight-(q.length?Math.max(...q.map(r=>r.height)):0)-12};
function skNear(c){if(!c||!c.offsetParent)return;const r=c.getBoundingClientRect(),t=skTop(),b=skBot();let d=0;if(r.top<t)d=r.top-t;else if(r.bottom>b)d=Math.min(r.bottom-b,r.top-t);if(Math.abs(d)>2)scrollBy(0,d)}
const skMark=c=>{c.style.transition='box-shadow .3s';c.style.boxShadow='0 0 0 3px #2f8f5b';setTimeout(()=>{c.style.boxShadow=''},1600)};
const skCard=it=>{const i=R.indexOf(it),e=i<0?null:document.querySelector(`#main [data-o="${i}"]`);return e&&e.closest('.it')};
itFocus=function(it){const c=(QN&&QN.cur===it&&$('#qcur'))||skCard(it);if(it.sec==='웜업'||it.sec==='쿨다운'){const g=n=>s.items.filter(i=>i.sec===it.sec&&i.n).length,s=curS();if(c&&c.offsetParent)skMark(c);const r=c&&c.getBoundingClientRect();if(!r||r.top>skBot()-40||r.bottom<skTop()+20)toast(`＋ ${it.n} · ${it.sec} 맨 아래에 넣었어요 (${g()}개)`);return}if(!c||!c.offsetParent)return;skNear(c);skMark(c)};
goItem=function(){};
const skSec=e=>{const c=e.closest('#main .it,#main .sec');let x=c;while(x&&!/^es_[02]$/.test(x.id||'')){if(/^es_/.test(x.id||'')||x.id==='qend')return '';x=x.previousElementSibling}return x?x.id:''};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('#main [data-act]');if(!t||D.ui.tab!=='cls'||!D.ui.sid||MODAL)return;const a=t.dataset.act;if(!/^(pick|wxT|doneAll|qWu|step|sdT|setDone|hdT|hdAll)$/.test(a))return;const k=skSec(t);if(!k)return;const s=curS(),cd=t.closest('.it');if(!s)return;
  let it=null;if(cd){const o=cd.querySelector('[data-o]'),x=cd.querySelector('[data-act=wxT][data-i]');it=o?R[+o.dataset.o]:x?s.items[+x.dataset.i]:null}
  // 하나씩 눌러 다 끝냈을 때는 칸을 접지 않음 (다음에 열 때는 접혀 있음)
  if(it&&a==='pick'&&t.dataset.f==='done'&&QN){const I=s.items.filter(i=>i.sec===it.sec&&i.n);if(!it.done&&I.every(i=>i===it||i.done))QN.wu[k]=true}
  const y=(cd||$('#'+k)).getBoundingClientRect().top,fix=()=>{if(D.ui.sid!==s.id||MODAL)return;let c=it&&skCard(it);if(!c||!c.offsetParent)c=cd?null:$('#'+k);if(!c)return;const d=c.getBoundingClientRect().top-y;if(Math.abs(d)>1)scrollBy(0,d)};
  setTimeout(fix,0);requestAnimationFrame(fix)},true);

// [지금 동기화]를 누르면 캘린더도 같이
PRO_ACT.syncNow=function(){const r=SYNC_ACT.syncNow.apply(this,arguments);try{if(calOn())calFetch(wkMon(today()),true)}catch(e){}return r};

// GL: 📆 한 달(4주) 식단표 — 한 장으로 미리 보기 + 주마다 자세한 식단표. m.nut.ms=시작 월요일, n.fr=0이면 토요일 저녁 자유 식사 없음
const mdDef=()=>{const w=wkMon(today());return daysSince(w)<=1?w:dAdd(w,7)},mdSn=(m,t,d)=>(m.calls||[]).some(c=>c.memo===t&&c.date>=d),mdS=m=>{const s=(m.nut||{}).ms;return s&&today()<=dAdd(s,27)?s:mdDef()};
const mdT=(m,w)=>{const a=dAdd(mdS(m),w*7);return {a,d:`${md(a)}~${md(dAdd(a,6))}`}},mdOn=m=>{const s=(m.nut||{}).ms;if(!s||today()>dAdd(s,27)||!mdSn(m,'한 달 식단',dAdd(s,-10)))return null;return {s,i:Math.max(0,Math.min(3,Math.floor(daysSince(s)/7)))}};
// 그 주의 메뉴: 아침·간식은 두 가지를 번갈아(장보기 쉽게), 점심·저녁은 날마다 다르게. 같은 날 점심·저녁 주재료가 겹치면 다음 메뉴로
const mdKey=x=>(/닭|두부|제육|돼지|소고기|소불고기|오징어|참치|계란/.exec(x[0])||[x[0]])[0].replace('제육','돼지').replace('소불고기','소고기');
function mdMenu(n,ez){if(ez===1)return ezMenu(n);const s=num(n.ws)||0,P=[0,1,2,3].map(k=>dmPool(n,k)),H=P.map(L=>L.filter(x=>!x[4])),O=P[1].filter(x=>x[4]),pk=(L,i,bad)=>{for(let a=0;a<L.length;a++){const x=L[(i+a)%L.length];if(!bad(x))return x}return null},o=[];let a=null;const B=[];
  for(let t=0;t<28;t++){const w=Math.floor(t/7),j=t%7,L1=n.wo&&j<5&&O.length>1?O:H[1],f=(L,z)=>L[(s+w*2+(j%2)+z)%L.length],l=pk(L1,s*2+t+(L1.length%7?0:w),x=>x===a)||L1[0],i=s*4+t+3+(H[3].length%7?0:w),u=k=>B.slice(-k),r=pk(H[3],i,x=>u(3).includes(x)||mdKey(x)===mdKey(l))||pk(H[3],i,x=>u(1).includes(x)||mdKey(x)===mdKey(l))||pk(H[3],i,x=>u(1).includes(x))||H[3][0];a=l;B.push(r);o.push([f(H[0],0),l,f(H[2],1),r])}return o}
function mdPlan(m,p,q,w){const fr=p.n.fr!==0,M=mdMenu(p.n,mdEz(m));return DWD.map((d,j)=>{const x=M[w*7+j],r=dmPlan(m,p,q,x),free=fr&&j===5;if(x.ck!=null)r.o[x.ck].tg='요리하는 날';if(x.lf!=null)r.o[x.lf].tg='남은 것';if(free)r.o[3]={t:'저녁',a:['자유 식사 (먹고 싶은 것으로, 배부르기 전까지)']};return {d,out:!!x[1][4],free,r}})}
const MDFO={'체중 감량':['끼니마다 단백질 한 가지 먹기','밥 양을 정해 두고 먹기','단 음료·간식은 하루 하나까지','외식할 때 국물·소스 남기기'],'근육 증량':['끼니 거르지 않기','끼니마다 단백질 한 가지 먹기','운동한 날 밥 반 공기 더 먹기','간식으로 단백질 한 번 더 먹기'],'체중 유지':['끼니마다 단백질 한 가지 먹기','채소 반찬 한 가지 곁들이기','밥·면 양을 일정하게 먹기','외식할 때 국물·소스 남기기']};
const mdFo=(m,w)=>{const G=uniq(wnWho(m).map(x=>x.g));return (MDFO[G.length===1?G[0]:'체중 유지']||MDFO['체중 유지'])[w]};
const mdNm=x=>x[0].replace(/\(.*?\)/g,'').split(' + ').slice(0,2).map(t=>t.replace(/ (?:\d+(?:개|팩|컵|장|토막|접시|병|알|그릇|캔|g|줄|인분)|[반한] (?:모|개)|한 줌)$/,'').trim()).filter((t,i)=>!i||!/^(나물|채소 반찬|쌈 채소|된장국|콩나물)$/.test(t)).join(' + ');
const mdWho=m=>{const d=duoNames(m);return [0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({w:p.who,n:p.n,q:nuPro(p,m)})).filter(x=>x.q).map(x=>({...x,M:mdMenu(x.n,mdEz(m))}))};
function mdDraw(m){if(mdEz(m)===2)return hmDraw(m,null);const EZ=mdEz(m)===1,L=mdWho(m),same=L.length>1&&JSON.stringify(L[0].M)===JSON.stringify(L[1].M),A=same?[L[0]]:L,o=nuCv('한 달 식단표',`${rvNm(m)} 회원님의 한 달 식단표`,`${md(mdS(m))} ~ ${md(dAdd(mdS(m),27))} · 4주`,7000),c=o.c;o.y+=26;
  o.RR(60,o.y,960,34+L.length*50+42,22,'#e6f4f1');let y=o.y+52;L.forEach(x=>{const t=`${x.w?x.w+'님 ':''}하루 ${x.q.c?`약 ${x.q.c.kcal.toLocaleString()} kcal · `:''}단백질 ${x.q.pLo}~${x.q.pHi} g`;c.fillStyle='#0f766e';o.fit(t,34,900,1);c.fillText(t,92,y);y+=50});c.fillStyle='#475569';c.font=o.F(26);c.fillText(EZ?'요리는 일주일에 2번만. 넉넉히 해서 다음 날 한 번 더 드세요.':'밥 양과 더할 음식은 주마다 보내 드리는 식단표에 있어요.',92,y-4);o.y+=34+L.length*50+42+18;
  A.forEach(x=>{if(!same&&x.w)o.T(x.w+'님');for(let w=0;w<4;w++){c.font=o.F(25);const W=x.M.slice(w*7,w*7+7),f=k=>uniq(W.map(z=>z[k][0])).join('  /  '),B=[['아침',[f(0)]],['간식',[f(2)]]],bh=B.reduce((t,b)=>t+b[1].length*34,0)+30,H=64+44+7*50+bh+8;o.RR(60,o.y,960,H,22,'#fff');o.RR(60,o.y,960,64,22,'#0f766e');c.fillStyle='#0f766e';c.fillRect(60,o.y+36,960,28);c.fillStyle='#fff';c.font=o.F(30,1);c.fillText(`${w+1}주`,88,o.y+43);c.font=o.F(26);c.fillText(mdT(m,w).d,150,o.y+42);c.textAlign='right';o.fit('목표: '+mdFo(m,w),26,560);c.fillText('목표: '+mdFo(m,w),994,o.y+42);c.textAlign='left';
    let y=o.y+96;c.fillStyle='#94a3b8';c.font=o.F(23,1);c.fillText('점심',204,y);c.fillText('저녁',616,y);y+=12;W.forEach((z,j)=>{if(j%2===0){c.fillStyle='#f6f9f9';c.fillRect(60,y,960,50)}c.fillStyle=j>4?'#b45309':'#0f766e';c.font=o.F(26,1);c.fillText(DWD[j],88,y+34);c.fillStyle='#94a3b8';c.font=o.F(22);c.fillText(md(dAdd(mdT(m,w).a,j)),120,y+33);c.fillStyle='#1f2937';const a=mdNm(z[1]),b=x.n.fr!==0&&j===5?'자유 식사':mdNm(z[3]);const tg=(k,x)=>{const t=z.ck===k?'요리':z.lf===k?'남은 것':'';if(!t)return;const u=c.measureText(k===1?a:b).width;c.fillStyle='#b45309';c.font=o.F(21,1);c.fillText(t,x+u+12,y+33);c.fillStyle='#1f2937'};o.fit(a,27,z.lf===1?310:396);c.fillText(a,204,y+34);tg(1,204);if(b==='자유 식사')c.fillStyle='#b45309';o.fit(b,27,z.ck===3||z.lf===3?300:384);c.fillText(b,616,y+34);if(b!=='자유 식사')tg(3,616);y+=50});
    y+=36;B.forEach(b=>{c.fillStyle='#0f766e';c.font=o.F(24,1);c.fillText(b[0],88,y);c.fillStyle='#475569';c.font=o.F(25);b[1].forEach(t=>{o.fit(t,25,840);c.fillText(t,158,y);y+=34})});o.y+=H+16}});
  return o.end('같은 주 안에서는 날짜를 바꿔 드셔도 돼요. 하루 놓쳐도 다음 끼니부터 이어 가면 돼요. '+dmFoot)}
async function mdShow(){const [m]=ioP();if(!m||!mdWho(m).length)return;const n=m.nut,s=mdS(m),w=wkMon(today()),C=uniq([s].concat(daysSince(w)<4?w:[],dAdd(w,7))).sort(),on=mdOn(m),i=on?on.i:0;DWK=null;
  await nuShow('📆 한 달 식단표 · '+m.name,mdDraw(m),'한달식단',m,'한 달 식단',{top:`<div class="ezs">${EZT.map(x=>`<button class="${mdEz(m)===x[0]?'on':''}" data-act="mdE" data-v="${x[0]}"><b>${x[1]}</b>${x[2]}</button>`).join('')}</div><div class="chips" style="margin-bottom:8px">${C.map(d=>`<button class="chip ${d===s?'on':''}" data-act="mdD" data-v="${d}">${md(d)}(월) 시작</button>`).join('')}</div><div class="chips" style="margin-bottom:8px">${mdEz(m)===2?'':`<button class="chip ${n.wo?'on':''}" data-act="mdW">평일 점심은 사 먹기</button>`}<button class="chip ${n.fr!==0?'on':''}" data-act="mdF">토요일 저녁 자유 식사</button><button class="chip" data-act="mdR">↻ ${mdEz(m)===2?'아침·간식':'메뉴'} 섞기</button></div>`,
    bot:`<div class="card" style="margin-top:12px"><div class="nm">🗓 주마다 보낼 자세한 식단표 <span class="sub">밥 양 · 장보기까지</span></div>${[0,1,2,3].map(k=>`<div class="li" data-act="mdK" data-i="${k}"><div class="grow"><div class="nm">${k+1}주 ${mdT(m,k).d}</div><div class="sub">목표: ${h(mdFo(m,k))}</div></div><span class="sub" style="white-space:nowrap">${on&&k===i?'이번 차례 ›':'보기 ›'}</span></div>`).join('')}<button class="btn o w" style="margin-top:10px" data-act="mdP" data-i="${i}">🤝 ${i+1}주 목표를 이번 주 약속으로</button><div class="note">한 달 표를 보낸 회원은 [🍚 식단 챙길 회원]에 매주 보낼 차례로 떠요.</div></div>`})}
{const ns=m=>[m.nut,m.nut.d2].filter(Boolean),go=g=>function(b){const [m]=ioP();if(!m)return;m.nut.ez=mdEz(m);m.nut.ms=mdS(m);g(m,b);plSv();return mdShow()};
Object.assign(PRO_ACT,{mdO(){const [m]=ioP();if(!m)return;const o=m.nut.ms;if(o&&today()>dAdd(o,27)){ns(m).forEach(n=>n.ws=((num(n.ws)||0)+5)%60);delete m.nut.ms;plSv()}return mdShow()},
  mdD:go((m,b)=>{m.nut.ms=b.dataset.v}),mdE:go((m,b)=>{m.nut.ez=+b.dataset.v}),mdW:go(m=>{const v=m.nut.wo?0:1;ns(m).forEach(n=>n.wo=v)}),mdF:go(m=>{const v=m.nut.fr===0?1:0;ns(m).forEach(n=>n.fr=v)}),mdR:go(m=>ns(m).forEach(n=>n.ws=((num(n.ws)||0)+1)%60)),
  mdK(b){const [m]=ioP();if(!m)return;DWK=+b.dataset.i;return dwShow()},mdP(b){const [m]=ioP();if(m)plPut(m,mdFo(m,+b.dataset.i))},
  mdG(b){const m=mem(b.dataset.id);if(!m)return;MDM=m.id;NU.i=0;PRO_ACT.nuGo({dataset:{id:m.id}});return +b.dataset.e?PRO_ACT.mdO():PRO_ACT.dwO()}});
const _g=PRO_ACT.nimGo;PRO_ACT.nimGo=function(){const x=NIM,m=x&&mem(x.id);if(m&&x.memo==='한 달 식단'){m.nut.ez=mdEz(m);m.nut.ms=mdS(m);plSv()}return _g.apply(this,arguments)}}
// 한 달 표를 보낸 회원: 이번 주 식단표 보낼 차례 · 4주가 끝난 뒤 일주일 동안은 다음 한 달
function mdCare(){return D.members.filter(m=>!isLost(m)&&!isHold(m)&&!nuNo(m)&&(m.nut||{}).ms).map(m=>{const s=m.nut.ms,o=mdOn(m);if(o)return today()>=dAdd(s,-1)&&!mdSn(m,'일주일 식단',dAdd(s,o.i*7-(o.i?1:10)))?{m,t:`${o.i+1}주차 · ${mdT(m,o.i).d}`}:null;return today()>dAdd(s,27)&&today()<=dAdd(s,34)&&mdSn(m,'한 달 식단',dAdd(s,-10))?{m,e:1,t:'4주가 끝났어요 · 다음 한 달 만들기'}:null}).filter(Boolean)}
{const _h=nuCareH;nuCareH=function(){const o=_h.apply(this,arguments);let L=[];try{L=mdCare()}catch(e){errLog&&errLog(e,'mdCare')}if(!L.length)return o;const X=`<h3>🗓 이번 주 식단표 보낼 회원 ${L.length}명</h3><div class="card">${L.map(x=>`<div class="li" data-act="mdG" data-id="${x.m.id}" data-e="${x.e||0}"><div class="grow"><div class="nm">${h(x.m.name)}</div><div class="sub">${x.t}</div></div><span class="sub">보기 ›</span></div>`).join('')}</div>`,i=o.search(/<h3>[^<]*(식단 이미지 보낼|잘 이어 가는 중)/);return i<0?o+X:o.slice(0,i)+X+o.slice(i)}}

// GM: ⇄ 세트(묶음) 안의 운동 하나만 바꾸기·빼기 — 나머지 운동의 무게·횟수·세트는 그대로. it.fk = 아직 안 적은 운동에서 이어받은 지난 숫자
const spP=n=>String(n||'').split('+').map(x=>x.trim()).filter(Boolean);
{const _l=qLast;qLast=function(s,it){const x=_l.apply(this,arguments);return x||!it.fk||it.fk.n!==it.n?x:{s:{id:'',date:it.fk.d,mid:s.mid},i:{n:it.n,p:it.p,kg:it.fk.kg,reps:it.fk.reps,set:it.fk.set},fk:1}}}
{const _f=qFill;qFill=function(s,it){const r=_f.apply(this,arguments);delete it.fk;return r}}
// 바꿔 넣을 운동의 최근 무게: 그 운동만 한 날이나 다른 세트에서 한 날
function spKg(s,n,duo){const si=sessAsc(s.mid).findIndex(x=>x.id===s.id),L=logOf(s.mid);for(let j=L.length-1;j>=0;j--){const x=L[j];if(si>=0&&x.si>=si)continue;const i=x.i,k=kgC(i.kg);if(!k)continue;
  if(duo){if(i.n===n){const v=k.split('/').map(y=>y.trim());if(v.length===2&&v.every(y=>y&&!/[+,]/.test(y)))return v}const d=duoM(i.n,i.kg),q=d?d.P.indexOf(n):-1;if(q>=0&&d.a[q].every(Boolean))return d.a[q];continue}
  if(i.n===n&&/^\d+(\.\d+)?(칸)?$/.test(k))return [k];const c=/\+/.test(i.n)&&cmbP(i),z=c&&c.find(y=>y.n===n&&y.x!=null);if(z)return [z.v]}return duo?['','']:['']}
function spPart(P,old){if(P.length>3)return '자이언트세트(4종 연속)';if(P.length===3)return '트라이세트(3종 연속)';const n=P.join('+'),e=DB().ex.find(x=>x.n===n)||P.length===1&&exOf('',n);if(e)return e.p;
  const G=P.map(x=>cmPG((exOf('',x)||{}).p||'')),leg=G.filter(x=>x==='하').length,p=leg===2?'하체 세트(하체 2종)':leg?(G.includes('코')?'하체·복부 세트':'상체+하체 세트'):G.includes('밀')?'상체 세트(가슴·등)':G.some(Boolean)?'상체 세트(어깨·팔·코어)':'';return p||old}
const SPU=new WeakMap(),spOne=(it,k)=>{const a=kgC(k);return !a?['']:/[\/+,]/.test(a)?null:[a]};
function spSet(s,it,j,n,add,val){const m=mem(s.mid),P=spP(it.n),duo=!!duoNames(m),was=it.n,dn=qDone(s,it),pl=qPlan(s,it),q=qPt(s,m,it),w=duo?2:1,on=q&&!q.n1&&(duo?q.mx||P.length===1&&q.sep==='/':q.v.length===P.length),v=on?q.v.slice():!duo&&P.length===1?spOne(it,pl.kg):duo&&P.length===1&&!kgC(pl.kg)?['','']:null;if(add?!n:!P[j]||P.length<2)return false;
  if(add&&!v&&!(q&&q.sh)&&kgC(pl.kg)){toast('무게가 나눠 적혀 있어요. [✏ 고치기]에서 무게를 먼저 하나로 적어 주세요');return false}
  if(it.pf&&!qPfOn(it)&&!it.ok)['kg','reps','set'].forEach((f,k)=>{it[f]=it.pf.o[k]});delete it.pf;
  if(!n){const L=SPU.get(it)||[];SPU.set(it,L.filter(x=>x.n!==P[j]).concat({n:P[j],j,v:v?v.slice(j*w,j*w+w):null}).slice(-4))}
  if(v)v.splice(j*w,add?0:w,...(n?val||spKg(s,n,duo):[]));if(add)P.splice(j,0,n);else if(n)P[j]=n;else P.splice(j,1);if(n&&SPU.has(it))SPU.set(it,SPU.get(it).filter(x=>x.n!==n));
  const one=P.length===1,sh=q&&q.sh,kg=v?(v.some(Boolean)?(duo?(one?v.map(x=>x||'-').join('/'):duoJ(v.map(x=>x||'-'))):v.map(x=>x||(one?'':'-')).join(P.length>1&&q&&q.v.length>1?q.sep:'+')):''):duo&&sh&&!P.some(isBar)?q.v.join('/'):'';
  it.n=P.join('+');it.p=spPart(P,it.p);delete it.lr;delete it.fk;
  if(dn){if(kg||v)it.kg=kg}else{it.kg='';if(kg&&pl.x)it.fk={n:it.n,d:pl.x.s.date,kg,reps:pl.reps,set:pl.set};else if(kg){it.kg=kg;it.ok=0}}
  phRen(s,was,it.n);if(QN){if(QN.cur===it||!dn)QN.cur=it;if(it.fk||!P.length)QN.open=0}try{dirty()}catch(e){}save();return true}
let SPT=null;
PRO_ACT.spO=function(b){const [s,it]=qIt(b),j=+b.dataset.j,P=it&&spP(it.n);if(!it||!P[j])return;SPT={s:s.id,it,j,n:P[j]};const e=exOf('',P[j]);
  picker('본운동',(p,n)=>{if(curS()!==s||!s.items.includes(it))return;if(/\+/.test(n)){toast('운동을 하나만 골라 주세요');return}if(P.includes(n)){toast('이미 이 세트에 있는 운동이에요');return}spSet(s,it,j,n);toast(`${P[j]} → ${n}(으)로 바꿨어요`)});
  PK.sp=SPT;if(e&&DB().lists.main.includes(e.p))PK.p=e.p;$('#mb').innerHTML=pkHtml();const t=document.querySelector('#modal .mh b,#modal .mh .grow');if(t&&/운동 고르기/.test(t.textContent))t.textContent='⇄ '+P[j]+' 바꾸기'};
PRO_ACT.spX=function(){const x=SPT,s=curS();if(!x||!s||s.id!==x.s||!s.items.includes(x.it))return;closeM();spSet(s,x.it,x.j,'');render();toast(`${x.n}만 뺐어요`)};
// ✕ 바로 빼기 · ↩ 뺀 것 다시 넣기 · ＋ 세트에 더하기
PRO_ACT.spD=function(b){const [s,it]=qIt(b),j=+b.dataset.j,P=it&&spP(it.n);if(!it||P.length<2||!P[j])return;spSet(s,it,j,'');render();toast(`${P[j]} 뺐어요. [↩]를 누르면 다시 들어가요`)};
PRO_ACT.spU=function(b){const [s,it]=qIt(b),x=it&&(SPU.get(it)||[]).find(y=>y.n===b.dataset.n);if(!x)return;if(spSet(s,it,Math.min(x.j,spP(it.n).length),x.n,1,x.v)){render();toast(x.n+' 다시 넣었어요')}};
PRO_ACT.spA=function(b){const [s,it]=qIt(b);if(!it)return;const P=spP(it.n),e=exOf('',P[P.length-1]);picker('본운동',(p,n)=>{if(curS()!==s||!s.items.includes(it))return;if(/\+/.test(n)){toast('운동을 하나만 골라 주세요');return}const L=spP(it.n);if(L.includes(n)){toast('이미 이 세트에 있는 운동이에요');return}if(spSet(s,it,L.length,n,1))toast(n+' 더했어요')});
  PK.sp={add:1,it,n:P.join(' + ')};if(e&&DB().lists.main.includes(e.p))PK.p=e.p;$('#mb').innerHTML=pkHtml();const t=document.querySelector('#modal .mh b,#modal .mh .grow');if(t&&/운동 고르기/.test(t.textContent))t.textContent='＋ 세트에 더하기'};
{const _pk=pkHtml;pkHtml=function(){const r=_pk.apply(this,arguments);return PK&&PK.sp&&PK.sp.add?`<div class="card" style="margin-bottom:10px"><b>${h(PK.sp.n)}</b><div class="sub">고른 운동을 여기에 이어서 묶어요</div></div>`+r:PK&&PK.sp?`<div class="card" style="margin-bottom:10px"><div class="row" style="align-items:center"><div class="grow"><b>${h(PK.sp.n)}</b><div class="sub">아래에서 고르면 이 운동만 바뀌어요</div></div><button class="mini d" data-act="spX">🗑 이 운동만 빼기</button></div></div>`+r:r}}
{const _l=pkList;pkList=function(){const all=PK&&PK.sp&&PK.q.trim()&&PK.p,p0=all?PK.p:'';if(all)PK.p='';let r;try{r=_l.apply(this,arguments)}finally{if(all)PK.p=p0}if(!PK||!PK.sp)return r;const d=document.createElement('div');d.innerHTML=r;d.querySelectorAll('[data-act=pk]').forEach(x=>{const n=(x.dataset.k||'').split('|').slice(1).join('|');if(/\+/.test(n)||spP(PK.sp.it.n).includes(n))x.remove()});const c=d.querySelectorAll('[data-act=pk]').length,t=d.querySelector('.note');if(t&&c&&!/60개만/.test(t.textContent))t.textContent=c+'개';return d.innerHTML}}
// 운동마다 무게 칸이 있으면 그 이름을, 없으면 이름표 줄을 눌러요
const spXb=(ix,j,n)=>`<button class="spx" data-act="spD" data-i="${ix}" data-j="${j}" aria-label="${h(n)} 빼기">✕</button>`,spAdd=(it,ix)=>`${(SPU.get(it)||[]).map(x=>`<button class="chip" data-act="spU" data-i="${ix}" data-n="${h(x.n)}">↩ ${h(x.n)}</button>`).join('')}${spP(it.n).length<6?`<button class="chip spa" data-act="spA" data-i="${ix}">${spP(it.n).length>1?'＋ 세트에 운동 더하기':'＋ 묶어서 세트로'}</button>`:''}`;
const spB=(ix,j,n,c)=>`<button class="${c}" data-act="spO" data-i="${ix}" data-j="${j}" aria-label="${h(n)} 바꾸기">${h(n.replace('스탠딩/시티드 ',''))} <i>⇄</i></button>`;
{const _q=qPtRows;qPtRows=function(s,m,it,ix){let r=_q.apply(this,arguments);const P=spP(it.n);if(!r||P.length<2)return r;const q=qPt(s,m,it);if(!q)return r;r=r.replace(/value="-"/g,'value=""');let k=0;if(q.mx)return r.replace(/<div class="qph">[^<]*<\/div>/g,()=>{const j=k++;return `<div class="qph spw">${spB(ix,j,P[j],'spn')}${spXb(ix,j,P[j])}</div>`});return duoNames(m)||q.v.length!==P.length?r:r.replace(/<div class="qp"><span>[^<]*<\/span>/g,()=>{const j=k++;return `<div class="qp"><div class="spw">${spB(ix,j,P[j],'spn')}${spXb(ix,j,P[j])}</div>`})}}
{const _v=qView;qView=function(s){const r=_v.apply(this,arguments);try{const c=$('#qcur'),it=QN&&QN.cur;if(!c||!it)return r;const P=spP(it.n),ix=s.items.indexOf(it);
  if(it.fk&&!QN.open){const l=c.querySelector('.qv .sub'),o=c.querySelector('.qok');if(l)l.textContent=md(it.fk.d)+' 숫자를 이어받았어요';if(o)o.textContent='✔ 이대로 했어요'}
  const t=`<div class="spr">${P.length<2||c.querySelector('[data-act=spO]')?'':P.map((n,j)=>`<span class="spc">${spB(ix,j,n,'chip')}${spXb(ix,j,n)}</span>`).join('')}${spAdd(it,ix)}</div>`,a=QN.open?c.querySelector(':scope>.row'):c.querySelector('.qb');if(a)a.insertAdjacentHTML(QN.open?'afterend':'beforebegin',t)}catch(e){errLog&&errLog(e,'spv')}return r}}
{const st=document.createElement('style');st.textContent='#main .spw{display:flex;align-items:center;min-width:0}#main .spw>.spx,.spc>.spx{flex:none;width:38px;height:44px;border:0;background:none;color:#94a3b8;font-size:16px;font-weight:700;cursor:pointer;padding:0}.spc{display:inline-flex;align-items:center}.spa{border-style:dashed!important;color:#0f766e}#main .spw>.spn{flex:1 1 auto;min-width:0;height:auto;min-height:44px;width:100%;border:0;background:none;text-align:left;padding:4px 0;font:inherit;font-size:14px;font-weight:700;line-height:1.25;word-break:keep-all;color:inherit;cursor:pointer}.spn i,.spr i{font-style:normal;color:#0f766e;font-size:13px;white-space:nowrap}.spr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:8px}';document.head.appendChild(st)}

// GN: 🏋 운동하는 날 먹기 — 수업 시간에 맞춘 식사 시간표 + 보충제 답변. m.nut.wh=직접 고른 수업 시간(없으면 예약·고정·캘린더)
const WNH=[['07:00','아침 7시'],['10:00','오전 10시'],['15:00','오후 3시'],['19:00','저녁 7시'],['21:00','밤 9시']];
function wnAuto(m){const t=today();if(m.nx&&m.nx.time&&m.nx.date>=t)return m.nx.time;if(m.fix&&m.fix.time)return m.fix.time;try{const n=Date.now(),L=[wkMon(t),dAdd(wkMon(t),7)].flatMap(w=>calEvs(cevG()[w])).filter(e=>!e.ad).sort((a,b)=>a.s-b.s),mine=L.filter(e=>{const x=calMatch(e.t);return x&&x.id===m.id}),x=mine.find(e=>e.s>n)||mine.pop();if(x)return hm(x.s)}catch(e){}return ''}
const wnT=m=>(m.nut||{}).wh||wnAuto(m)||'19:00',wnMin=t=>{const [a,b]=String(t).split(':').map(Number);return a*60+(b||0)};
const wnK=x=>{x=Math.round(((x%1440)+1440)%1440/30)*30%1440;const a=Math.floor(x/60),b=x%60;return `${a<12?'오전':'오후'} ${a%12||12}시${b?' 반':''}`};
const wnWho=m=>{const d=duoNames(m);return [0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({w:p.who,n:p.n,q:nuPro(p,m),g:nuGoal(p.n,m)})).filter(x=>x.q)};
const wnG={'체중 감량':'먹는 총량은 쉬는 날과 같게 하고, 밥은 운동 전후 끼니에 나눠 드세요','근육 증량':'운동하는 날은 밥 반 공기쯤 더 드세요','체중 유지':'평소 양 그대로, 운동 전후 끼니만 거르지 마세요'};
function wnPlan(m){const L=wnWho(m),t=wnMin(wnT(m)),end=t+lessonLen(),early=t<540,late=end>=1260,ok=x=>L.every(y=>dmOk(y.n,['',0,0,x[1]])),pick=A=>A.filter(ok).slice(0,2).map(x=>x[0]).join(' 또는 '),per=L.map(x=>`${x.w&&L.length>1?x.w+'님 ':''}약 ${x.q.per} g`).join(' · '),cut=L.every(x=>x.g==='체중 감량'),o=[];
  if(early)o.push(['운동 전',wnK(t-60)+'쯤','바나나 1개나 두유 1팩처럼 가볍게. 속이 불편하면 물만 드셔도 돼요']);
  else{o.push(['식사',`${wnK(t-180)}~${wnK(t-120)}`,'밥과 단백질 반찬이 있는 보통 식사. 기름진 음식은 조금만']);o.push(['간식',wnK(t-60)+'쯤',cut?'배고플 때만 바나나 반 개나 고구마 반 개':'식사한 지 오래됐으면 바나나 1개나 고구마 반 개'])}
  o.push(['수업 중','물','목마르기 전에 몇 모금씩. 한 시간 안쪽 수업은 물이면 충분해요']);
  o.push(['운동 후',early?`${wnK(end+30)}~${wnK(end+120)}`:late?wnK(end+30)+'쯤':`${wnK(end+30)}~${wnK(end+120)}`,`${late?'가볍게, 단백질은 챙겨서. ':'단백질 한 가지와 밥. '}예: ${pick(late?[['계란 2개와 두유 1팩','1'],['그릭요거트 1컵','0'],['두부 반 모와 두유 1팩','']]:[['밥과 계란 2개·두부 반 모','1'],['밥과 닭가슴살 1팩','3'],['밥과 두부 한 모','']])}`]);
  return {o,per,L,late}}
const wnGl=L=>{const G=uniq(L.map(x=>x.g));return G.length===1?[wnG[G[0]]]:L.map(x=>`${x.w}님: ${wnG[x.g]}`)};
const wnFt='시간은 참고예요. 하루 전체로 고르게 드시는 것이 더 중요해요.';
function wnMsg(m){const r=wnPlan(m);return `${nmA(m)} 회원님, 수업 있는 날은 이렇게 드셔 보세요 🏋\n(${wnK(wnMin(wnT(m)))} 수업 기준)\n\n${r.o.map(x=>`■ ${x[0]} · ${x[1]}\n${x[2]}`).join('\n\n')}\n\n✔ 한 끼 단백질: ${r.per}\n${wnGl(r.L).map(x=>'✔ '+x).join('\n')}\n\n${wnFt}`}
function wnDraw(m){const r=wnPlan(m),o=nuCv('운동하는 날 먹기',`${rvNm(m)} 회원님 운동하는 날`,`${wnK(wnMin(wnT(m)))} 수업 기준`),c=o.c;o.y+=26;r.o.forEach(x=>{c.font=o.F(33);const n=wrapLines(c,x[2],640),H=Math.max(124,70+n.length*46+22);o.RR(60,o.y,960,H,22,'#fff');o.RR(60,o.y,230,H,22,x[0]==='운동 후'?'#b45309':'#0f766e');c.fillStyle='#fff';c.textAlign='center';c.font=o.F(36,1);c.fillText(x[0],175,o.y+H/2+12);c.textAlign='left';c.fillStyle='#0f766e';c.font=o.F(28,1);c.fillText(x[1],322,o.y+48);c.fillStyle='#1f2937';c.font=o.F(33);let y=o.y+96;n.forEach(t=>{c.fillText(t,322,y);y+=46});o.y+=H+14});
  c.font=o.F(30);const T=['한 끼 단백질: '+r.per].concat(wnGl(r.L)).map(t=>wrapLines(c,t,830)),H=40+T.reduce((t,a)=>t+a.length*44+8,0);o.RR(60,o.y,960,H,22,'#e6f4f1');let y=o.y+52;T.forEach(a=>{c.fillStyle='#0f766e';c.font=o.F(30,1);c.fillText('✔',90,y);c.fillStyle='#1f2937';c.font=o.F(30);a.forEach(t=>{c.fillText(t,136,y);y+=44});y+=8});o.y+=H;return o.end(wnFt+' 알레르기가 있으면 성분을 꼭 확인해 주세요.')}
const WNS=[['단백질 보충제','식사로 하루 단백질이 모자랄 때만 채우는 용도로 드시면 돼요. 음식으로 충분히 드시면 꼭 필요하지는 않아요.'],['크레아틴','근력 운동에 도움이 된다는 연구가 많은 편이에요. 보통 하루 3~5 g을 꾸준히 먹고, 처음에는 몸에 수분이 늘어 체중이 조금 오를 수 있어요.'],['카페인·커피','운동 한 시간 전 커피 한 잔 정도면 충분해요. 성인은 하루 400 mg 이하로 하고, 저녁 수업 날은 잠을 방해할 수 있어 빼는 게 좋아요.'],['BCAA','하루 단백질을 충분히 드시면 따로 챙길 필요는 적어요. 그 비용으로 계란이나 두부를 드시는 쪽을 권해요.'],['이온음료','한 시간 안쪽 수업은 물로 충분해요. 땀을 아주 많이 흘린 날만 조금 드세요.'],['다이어트 보조제','효과가 크지 않은 제품이 많아요. 식사와 활동량을 먼저 맞추고, 드시는 약이 있으면 함께 먹어도 되는지 꼭 확인해 주세요.']];
function wnH(m){const r=wnPlan(m),au=wnAuto(m),n=m.nut,T=wnT(m);return `<div class="card noimg wnc"><div class="nm">운동하는 날 먹기 <span class="sub">수업 시간에 맞춰요</span></div><div class="chips" style="margin-top:8px">${au?`<button class="chip ${n.wh?'':'on'}" data-act="wnH" data-v="">수업 시간 ${wnK(wnMin(au))}</button>`:''}${WNH.map(x=>`<button class="chip ${(n.wh||(au?'':'19:00'))===x[0]?'on':''}" data-act="wnH" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
  <div class="wnl">${r.o.map(x=>`<div><b>${x[0]}</b><span><i>${x[1]}</i>${h(x[2])}</span></div>`).join('')}</div><div class="dmt" style="display:block"><div>한 끼 단백질 <b>${h(r.per)}</b></div>${wnGl(r.L).map(x=>`<div class="sub" style="margin-top:4px">${h(x)}</div>`).join('')}</div>
  <div class="row" style="gap:6px;margin-top:10px"><button class="btn grow" data-act="wnI">📷 이미지로</button><button class="btn o grow" data-act="wnC">📋 글로 복사</button></div><div class="note">${wnFt}</div></div>
  <div class="card noimg"><div class="nm">보충제 물어볼 때 <span class="sub">고르면 답변이 돼요</span></div><div class="nus">${WNS.map((x,i)=>`<div class="${WNO[i]?'on':''}" data-act="wnS" data-i="${i}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>${Object.values(WNO).some(Boolean)?'<button class="btn w" data-act="wnSc">📋 고른 답변 복사</button>':''}<div class="note">신장·간·심장 질환이 있거나 약을 드시거나 임신 중이면 의료진에게 먼저 확인하도록 안내해 주세요.</div></div>`}
const WNO={};
{const _v=vNut;vNut=function(m){const o=_v.apply(this,arguments);try{return nuNo(m)||!wnWho(m).length?o:o+wnH(m)}catch(e){errLog&&errLog(e,'wn');return o}}}
{const M=()=>mem(D.ui.mview);Object.assign(PRO_ACT,{wnH(b){const m=M();if(!m)return;if(b.dataset.v)m.nut.wh=b.dataset.v;else delete m.nut.wh;plSv();nuRe()},wnS(b){WNO[b.dataset.i]=!WNO[b.dataset.i];nuRe()},
  wnC(){const m=M();if(!m)return;copy(wnMsg(m),'글을 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','운동 전후 식사')},
  wnSc(){const m=M();if(!m)return;copy(`${nmA(m)} 회원님, 물어보신 보충제 정리해 드려요 💊\n\n${WNS.filter((x,i)=>WNO[i]).map(x=>`■ ${x[0]}\n${x[1]}`).join('\n\n')}\n\n질환이 있거나 드시는 약이 있으면 먼저 의사나 약사에게 확인해 주세요.`,'답변을 복사했어요. 카톡에 붙여 넣으세요.')},
  wnI(){const m=M();if(m)return nuShow('🏋 운동하는 날 먹기 · '+m.name,wnDraw(m),'운동하는날',m,'운동 전후 식사')}})}
{const st=document.createElement('style');st.textContent='.wnl{margin:10px 0}.wnl>div{display:grid;grid-template-columns:62px minmax(0,1fr);gap:8px;padding:10px 0;border-top:1px solid var(--ln);line-height:1.5}.wnl>div:first-child{border-top:0}.wnl b{color:#0f766e;font-size:14px;padding-top:1px}.wnl i{display:block;font-style:normal;font-weight:700}.wnl span{word-break:keep-all}';document.head.appendChild(st)}

// GO: 🍚 한 달 식단을 쉽게 — 2 집밥 그대로(기본) · 1 요리는 주 2번 · 0 매일 다른 메뉴. m.nut.ez (전에 보낸 한 달 표는 0으로 봄)
const EZT=[[2,'🍚 집밥 그대로','따로 요리 안 해요'],[1,'🍳 요리 주 2번','나머지는 꺼내 먹기'],[0,'📋 매일 다르게','손이 많이 가요']];
const mdEz=m=>{const e=(m.nut||{}).ez;return e===0||e===1||e===2?e:mdOn(m)?0:2};
const EZL=[['닭가슴살 1팩 + 김 + 김치',170,25,'3'],['참치 1캔(기름 빼기) + 김 + 쌈 채소',190,26,'2'],['계란 2개 + 김 + 나물',210,14,'1'],['두부 반 모 + 김 + 김치',180,14,'']],EZD=[['닭가슴살 1팩 + 샐러드',210,25,'3'],['두부 반 모 + 계란 1개 + 샐러드',260,20,'1'],['참치 1캔(기름 빼기) + 샐러드',200,25,'2'],['두부 한 모 + 샐러드',310,25,'']];
const EZC=/^(제육볶음|소불고기|닭갈비|돼지고기 김치찌개|닭가슴살 카레|닭볶음탕|청국장|두부 버섯전골|순두부찌개|두부조림)/;
// 월·목 저녁에 넉넉히 요리 → 화·금에 한 번 더. 나머지는 데우거나 꺼내기만
function ezMenu(n){const s=num(n.ws)||0,B=dmPool(n,0),S=dmPool(n,2),O=dmPool(n,1).filter(x=>x[4]),C=[1,3].flatMap(k=>dmPool(n,k)).filter(x=>EZC.test(x[0])&&!x[4]),A=EZL.filter(x=>dmOk(n,x)),E=EZD.filter(x=>dmOk(n,x)),o=[],pk=(L,i,no)=>{for(let a=0;a<L.length;a++){const x=L[(i+a)%L.length];if(!no.includes(mdKey(x)))return x}return no.length>1?pk(L,i,no.slice(1)):L[i%L.length]};let pl='',pd='';
  for(let t=0;t<28;t++){const w=Math.floor(t/7),j=t%7,wo=n.wo&&j<5&&O.length>1,c=C[(s+w*2+(j>2?1:0))%C.length],cook=j===0||j===3,left=j===1||j===4,D=[B[(s+w*2+j%2)%B.length],null,S[(s+w*2+j%2+1)%S.length],null];if(cook){D[3]=c;D.ck=3}if(left){D[wo?3:1]=c;D.lf=wo?3:1}
    if(!D[1])D[1]=wo?pk(O,s+t,[pl,D[3]?mdKey(D[3]):'']):pk(A,s+t,[pl,D[3]?mdKey(D[3]):'']);if(!D[3])D[3]=pk(E,s+t+1,[pd,mdKey(D[1])]);pl=mdKey(D[1]);pd=mdKey(D[3]);o.push(D)}return o}
// 집밥 그대로: 가족 반찬은 그대로 두고 내 밥 양·단백질 양만
const HMF=[['김치찌개·된장찌개','고기와 두부를 먼저, 국물은 반만',''],['제육볶음·불고기','정한 단백질 양만큼 덜고, 쌈이나 나물과 같이','3'],['생선구이','한 토막 다 드셔도 돼요','2'],['나물·김치만 있을 때','아래 ‘꺼내기만 하면 되는 것’을 하나 더해요',''],['카레·짜장','밥을 먼저 덜고 그 위에. 고기 건더기를 넉넉히','3'],['국수·라면','계란이나 두부를 넣고, 국물은 남기기','1'],['삼겹살 먹는 날','쌈 채소 넉넉히, 냉면이나 볶음밥은 나눠 먹기','3'],['치킨·배달','껍질과 소스는 줄이고, 음료는 물이나 무가당으로','3'],['닭볶음탕·찜닭','살 위주로 먹고, 당면과 감자는 조금','3'],['계란말이·계란찜','계란 2개만큼, 채소 반찬과 같이','1'],['미역국·뭇국','건더기 위주로, 두부나 고기 반찬을 곁들이기',''],['비빔밥·볶음밥','밥은 정한 양만, 고기나 두부를 넉넉히','']];
const HME=[['계란 2개','1'],['두부 반 모',''],['닭가슴살 1팩','3'],['참치 1캔','2'],['두유 1팩',''],['그릭요거트 1컵','0']];
const HMT={'끼니마다 단백질 한 가지 먹기':'고기·생선·계란·두부가 없는 끼니에만 하나 더해요','밥 양을 정해 두고 먹기':'먹기 전에 정한 만큼만 먼저 덜어요','단 음료·간식은 하루 하나까지':'하나만 물이나 무가당 음료로 바꿔요','외식할 때 국물·소스 남기기':'건더기부터 먹고, 소스는 찍어 먹어요','끼니 거르지 않기':'바쁜 끼니는 꺼내기만 하면 되는 것으로 5분 안에','운동한 날 밥 반 공기 더 먹기':'운동 끝난 뒤 첫 끼니에 더해요','간식으로 단백질 한 번 더 먹기':'꺼내기만 하면 되는 것으로 충분해요','채소 반찬 한 가지 곁들이기':'김치 말고 나물이나 쌈 채소 하나면 돼요','밥·면 양을 일정하게 먹기':'늘 같은 그릇에 담으면 재지 않아도 돼요'};
const hmOk=m=>{const L=wnWho(m);return t=>L.every(y=>dmOk(y.n,['',0,0,t]))};
const hmBf=(m,w)=>{const L=wnWho(m),s=num(L[0].n.ws)||0,f=k=>DMF[k].filter(x=>L.every(y=>dmOk(y.n,x))),B=f(0),S=f(2);return {b:uniq([0,1].map(j=>B[(s+w*2+j)%B.length])),s:uniq([1,2].map(j=>S[(s+w*2+j)%S.length]))}};
function hmP(m){const F=hmBf(m,0),d=duoNames(m),H=['집 반찬',330,25,''];return [0].concat(d?[1]:[]).map(i=>nuP(m,i)).map(p=>({p,q:nuPro(p,m)})).filter(x=>x.q).map(x=>{const r=dmPlan(m,x.p,x.q,[F.b[0],H,F.s[0],H]),o=r.o,rc=k=>o[k].a.length>1&&/^밥/.test(o[k].a[0])?o[k].a[0].replace('밥 ',''):'',z=+(/\((\d(?:\.\d)?)배\)/.exec(o[1].a.join())||[0,1])[1],a=rc(1),b=rc(3),X=o[0].a.slice(1).concat(o[2].a.slice(1));return {w:x.p.who,q:x.q,K:r.K,rice:a===b?`한 끼 ${a}`:b?`점심 ${a}, 저녁 ${b}`:`점심 ${a}, 저녁은 반찬 위주`,pro:z>=2?'손바닥 두 장':z>1?'손바닥 한 장 반':'손바닥 한 장',X}})}
function hmBuy(m,w){const F=hmBf(m,w),k=wnWho(m).length,W=DWD.map((d,j)=>({r:{o:[{a:[F.b[j%F.b.length][0]]},{a:[]},{a:[F.s[j%F.s.length][0]]},{a:[]}]}}));return dwBuy([].concat(...Array(k).fill(W)))}
const hmAsk=m=>{const ok=hmOk(m),E=HME.filter(x=>ok(x[1])).slice(0,2).map(x=>x[0].replace(/ (\d|반).*/,''));return `가족에게 부탁할 것은 하나예요. ${E.length>1?E.join('과 ').replace('두부과','두부와'):E[0]}만 떨어지지 않게!`};
function hmDraw(m,w){const wk=w!=null,P=hmP(m),ok=hmOk(m),o=nuCv(wk?`한 달 식단 ${w+1}주차`:'한 달 식단표',`${rvNm(m)} 회원님의 ${wk?w+1+'주차':'한 달'} 식단`,`${wk?mdT(m,w).d:`${md(mdS(m))} ~ ${md(dAdd(mdS(m),27))}`} · 따로 요리하지 않아요`,7000),c=o.c;
  const box=(R,f)=>{c.font=o.F(30);const N=R.map(x=>wrapLines(c,x[1],x[2]||600)),H=N.reduce((t,a)=>t+a.length*42+26,0)+18;o.RR(60,o.y,960,H,22,f||'#fff');let y=o.y+48;R.forEach((x,i)=>{if(i){c.fillStyle='#e5ebec';c.fillRect(88,y-40,904,2)}c.fillStyle='#0f766e';o.fit(x[0],29,270,1);c.fillText(x[0],88,y);c.fillStyle='#1f2937';c.font=o.F(30);N[i].forEach(t=>{c.fillText(t,378,y);y+=42});y+=26});o.y+=H+6};
  const goal=(k,big)=>{const g=mdFo(m,k),t=HMT[g]||'',b=hmBf(m,k),R=[['아침',b.b],['간식',b.s]];c.font=o.F(26);const N=R.map((x,i)=>i?[x[1].map(z=>z[0]).join(' 또는 ')]:x[1].map((z,k)=>(k?'또는 ':'')+z[0])),H=118+34+N.reduce((t,a)=>t+a.length*36+4,0)+(wk?0:58);o.RR(60,o.y,960,H,22,'#fff');o.RR(60,o.y,960,118,22,'#0f766e');c.fillStyle='#0f766e';c.fillRect(60,o.y+90,960,28);c.fillStyle='#fff';o.fit(`${k+1}주 · ${g}`,33,wk?900:680,1);c.fillText(`${k+1}주 · ${g}`,88,o.y+50);if(!wk){c.font=o.F(25);c.textAlign='right';c.fillText(mdT(m,k).d,994,o.y+49);c.textAlign='left'}c.fillStyle='rgba(255,255,255,.92)';o.fit(t,27,900);c.fillText(t,88,o.y+94);let y=o.y+158;R.forEach((x,i)=>{c.fillStyle='#0f766e';c.font=o.F(26,1);c.fillText(x[0],88,y);c.fillStyle='#475569';c.font=o.F(26);N[i].forEach(z=>{c.fillText(z,164,y);y+=36});y+=4});
    if(!wk){c.fillStyle='#94a3b8';c.font=o.F(23);c.fillText('지킨 날',88,y+22);DWD.forEach((d,j)=>{const x=250+j*108;c.strokeStyle='#9cc9c2';c.lineWidth=3;c.beginPath();c.arc(x,y+14,22,0,7);c.stroke();c.fillStyle='#94a3b8';c.textAlign='center';c.fillText(d,x,y+22);c.textAlign='left'})}o.y+=H+14};
  if(wk){o.y+=26;goal(w)}
  o.T('내 양만 정해요');P.forEach(x=>{if(x.w&&P.length>1){o.y+=8;c.fillStyle='#0f766e';c.font=o.F(30,1);c.fillText(x.w+'님',66,o.y+20);o.y+=38}box([['밥',x.rice],['단백질 반찬',`한 끼 ${x.pro}만큼 (고기·생선·두부·계란)`],['채소 반찬','양껏. 김치 말고 한 가지 더']].concat(x.X.length?[['하루에 더할 것',x.X.join(', ')+(/계란|닭|두부|단백질|두유/.test(x.X.join())?' (다른 단백질로 바꿔도 돼요)':'')]]:[]))});
  o.T('오늘 반찬이 이거라면');const F=HMF.filter(x=>ok(x[2])),I=wk?[0,1,2,3].map(i=>F[(w*3+i)%F.length]):F.slice(0,7);box(uniq(I).map(x=>[x[0],x[1]]));
  o.T('꺼내기만 하면 되는 것');box([['단백질이 없을 때',HME.filter(x=>ok(x[1])).map(x=>x[0]).join(', ')+' 중 하나']]);
  if(!wk){o.T('한 주에 하나씩만');o.y+=4;[0,1,2,3].forEach(k=>goal(k))}
  c.font=o.F(31,1);const A=wrapLines(c,hmAsk(m),860),H=36+A.length*46;o.y+=12;o.RR(60,o.y,960,H,22,'#fef3e2');c.fillStyle='#b45309';let y=o.y+54;A.forEach(t=>{c.fillText(t,92,y);y+=46});o.y+=H;
  return o.end(`${m.nut.fr!==0?'토요일 저녁은 자유롭게 드셔도 돼요. ':''}양은 어림이라 배고픔과 체중을 보며 맞춰 가요. 알레르기가 있으면 성분을 꼭 확인해 주세요.`)}
const hmMsg=(m,w)=>`${nmA(m)} 회원님, ${mdT(m,w).d} 장보기예요 🛒\n아침과 간식만 챙기면 돼요. 점심·저녁은 집 반찬 그대로 드세요.\n\n${hmBuy(m,w).map(g=>`${g[0]}\n${g[1].map(t=>'• '+t).join('\n')}`).join('\n\n')}\n\n${hmAsk(m)}`;
function hmShow(m){return nuShow('🗓 일주일 식단 · '+m.name,hmDraw(m,DWK),'일주일식단',m,'일주일 식단',{top:`<div class="chips" style="margin-bottom:8px"><button class="chip" data-act="mdO">‹ 한 달</button>${[0,1,2,3].map(i=>`<button class="chip ${i===DWK?'on':''}" data-act="mdK" data-i="${i}">${i+1}주</button>`).join('')}</div>`,bot:`<div class="card" style="margin-top:12px"><div class="nm">🛒 장보기 <span class="sub">아침·간식만</span></div>${hmBuy(m,DWK).map(g=>`<div class="dwb"><b>${g[0]}</b><span>${g[1].map(h).join(' · ')}</span></div>`).join('')}<button class="btn o w" style="margin-top:10px" data-act="dwCp">📋 장보기 목록 복사</button></div>`})}
{const st=document.createElement('style');st.textContent='.ezs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:10px}.ezs button{border:1px solid var(--ln);background:#fff;border-radius:12px;padding:10px 4px;font:inherit;font-size:12px;color:#64748b;cursor:pointer;word-break:keep-all;line-height:1.4}.ezs b{display:block;font-size:14px;color:#1f2937}.ezs .on{background:#e6f4f1;border-color:#0f766e;box-shadow:inset 0 0 0 1px #0f766e}.ezs .on b{color:#0f766e}';document.head.appendChild(st)}

// GP: ⚖ 2주 점검 — 체중 흐름을 보고 하루 양을 밥 반 공기(150kcal)씩 조절. n.adj={k:더하고 뺀 kcal,d:점검한 날,g:그때 목표,p:그 전 값,v:이번에 고른 것}
const AJS=150,ajK=n=>n.adj&&n.adj.g===n.goal?Math.max(-300,Math.min(450,num(n.adj.k)||0)):0;
{const _n=nutCalc;nutCalc=function(m){const c=_n.apply(this,arguments),n=m.nut||{};if(c.err)return c;const lo=Math.round(Math.max(c.bmr,n.sex==='여'?1200:1500)/10)*10,k=ajK(n);c.lo=lo;c.k0=c.kcal;if(k){c.kcal=k<0?Math.min(c.kcal,Math.max(lo,c.kcal+k)):c.kcal+k;c.fat=Math.round(c.kcal*.25/9);c.carb=Math.max(0,Math.round((c.kcal-(c.pLo+c.pHi)/2*4-c.fat*9)/4));c.adj=c.kcal-c.k0}return c}}
// 판단: v=-1 줄이기 · 0 그대로 · 1 늘리기 · null 아직 모름. 줄이기 전에 기록·약속부터, 하한 밑으로는 안 내림
function ajSee(m,p){const q=nuPro(p,m),c=q&&q.c;if(!c)return null;const n=p.n,a=n.adj&&n.adj.g===n.goal?n.adj:null,A=wtAll(m,duoNames(m)?n:null).filter(x=>wtOk(x.wt)!=null),l=A[A.length-1],day=a?Math.round(daysSince(a.d)):99,can=c.kcal-AJS>=c.lo&&ajK(n)>-300,up=ajK(n)<450,o={c,a,day,can,up,v:null,s:''};
  if(a&&day<14){o.s=day?`점검한 지 ${day}일 됐어요. ${md(dAdd(a.d,14))}부터 다시 봐요`:'오늘 점검했어요. 2주 뒤에 다시 봐요';return o}
  if(!l||daysSince(l.date)>14){o.s=l?`마지막 체중이 ${md(l.date)}이에요. 새로 재면 판단해 드려요`:'체중을 2주 넘게 두 번 재면 판단해 드려요';o.w=1;return o}
  const x=wlRate(a?A.filter(y=>y.date>=dAdd(a.d,-2)):A);if(!x){o.s='2주 넘게 두 번 재면 판단해 드려요';o.w=1;return o}
  const r=x.r,g=n.goal,D=plL(m).filter(y=>y.r&&y.rd>=dAdd(today(),-28)),bad=D.length>1&&D.filter(y=>y.r==='✔').length*2<D.length,S=(v,t)=>{o.v=v;o.s=t;return o};
  const less=t=>bad?S(0,t+' 다만 약속을 절반도 못 지켰어요. 양을 줄이기보다 약속을 더 쉬운 것으로 바꿔 보세요'):can?S(-1,t+' 빠뜨린 간식·음료가 없는지 먼저 여쭤보고, 없으면 줄여요'):S(0,t+' 이미 가장 적은 양이라 더 줄이지 않아요. 하루 10분 더 걷기를 권해 보세요');
  if(g==='체중 감량'){if(-r>x.b*.01)return S(1,'조금 빨라요. 양을 늘려 천천히 가요');if(r<=-.1)return S(0,'무리 없는 속도예요. 지금 양 그대로 가요');if(r>=.1)return less('체중이 늘고 있어요.');return x.w<3?S(0,'아직 짧아요. 한 주 더 지켜봐요'):less('3주 넘게 비슷해요.')}
  if(g==='근육 증량'){if(r>x.b*.005)return can?S(-1,'조금 빨라요. 양을 살짝 줄여요'):S(0,'조금 빨라요. 간식부터 살펴봐요');if(r>=.1)return S(0,'무리 없는 속도예요. 지금 양 그대로 가요');return x.w<3?S(0,'아직 짧아요. 한 주 더 지켜봐요'):S(1,'3주 넘게 늘지 않았어요. 양을 늘려요')}
  return r>=.25?less('조금씩 늘고 있어요.'):r<=-.25?S(1,'조금씩 줄고 있어요. 양을 늘려요'):S(0,'잘 유지하고 있어요. 지금 양 그대로 가요')}
const ajB=[[-1,'밥 반 공기 줄이기'],[0,'지금 양 그대로'],[1,'밥 반 공기 늘리기']];
const ajToday=m=>[0].concat(duoNames(m)?[1]:[]).map(i=>nuP(m,i)).filter(p=>p.n.adj&&p.n.adj.d===today()&&p.n.adj.g===p.n.goal&&nuPro(p,m));
function ajMsg(m){const P=ajToday(m),d=duoNames(m),T={'-1':['하루에 밥을 반 공기쯤 덜어요. 저녁밥부터 줄이면 쉬워요','단백질 반찬과 채소는 그대로 드세요'],0:['지금 드시는 양 그대로 이어 가면 돼요'],1:['하루에 밥을 반 공기쯤 더 드세요. 운동한 날은 운동 뒤 끼니에 더하면 좋아요','단백질 반찬은 끼니마다 그대로 챙겨 주세요']};
  return `${nmA(m)} 회원님, 식단 양을 점검해 봤어요 🍚\n\n${P.map(p=>`${d&&P.length>1||p.who?`■ ${p.who}님\n`:''}${T[p.n.adj.v].map(t=>'• '+t).join('\n')}`).join('\n\n')}\n\n2주 뒤에 다시 맞춰 볼게요. 체중은 아침에 일주일에 한두 번만 재서 알려 주세요 :)`}
const ajWm=m=>`${nmA(m)} 회원님, 식단 양을 맞추려고 체중을 여쭤봐요 ⚖\n\n• 아침에 일어나 화장실 다녀온 뒤, 먹기 전에\n• 일주일에 한두 번이면 충분해요\n\n하루하루 숫자는 물이나 짠 음식 때문에 오르내려요. 2주 흐름만 볼 거라 편하게 알려 주세요 :)`;
function ajH(m,p){const q=nuPro(p,m);if(!q)return '';const n=p.n,o=ajSee(m,p),T='<div class="nm">⚖ 2주 점검 <span class="sub">🔒 나만 보기</span></div>'+nuWhoH(m);if(!o)return `<div class="card noimg">${T}<div class="note">키·나이·성별·목표를 넣으면 체중을 보고 밥 양을 조절해 드려요.</div><button class="btn s o w" style="margin-top:8px" data-act="ajHt">📏 넣으러 가기</button></div>`;
  const a=o.a,t=a&&a.d===today(),k=ajK(n);return `<div class="card noimg ajc">${T}${kv('지금 하루 목표',`약 ${o.c.kcal} kcal${o.c.adj?` <span class="sub">처음보다 ${o.c.adj>0?'+':'−'}${Math.abs(o.c.adj)}</span>`:''}`)}<div class="bx ${o.v===0?'g':'y'}" style="margin-top:8px">${o.s}</div>
  <div class="ajb">${ajB.map(([v,l])=>`<button class="${t&&a.v===v?'on':''}" data-act="ajS" data-v="${v}" ${(t?a.v===v:v<0?!o.can:v>0?!o.up:0)?'disabled':''}>${!t&&o.v===v?'⭐ ':t&&a.v===v?'✔ ':''}${l}</button>`).join('')}</div>${!o.can&&!t?'<div class="note">가장 적은 양이라 더 줄일 수 없게 막아 뒀어요.</div>':''}
  ${t?`<button class="btn w" style="margin-top:10px" data-act="ajC">📋 바뀐 양 문구 복사</button><div class="row" style="gap:6px;margin-top:8px"><button class="btn o grow" data-act="mdO">📆 새 양으로 한 달 식단</button><button class="btn o" data-act="ajU">↩ 되돌리기</button></div>`:''}${o.w?'<button class="btn s o w" style="margin-top:8px" data-act="ajW">📋 체중 여쭤보는 문구 복사</button>':''}${k&&!t?`<div class="note">${md(a.d)}에 점검한 양이에요. 식단표와 이미지에 같이 반영돼요.</div>`:''}</div>`}
{const _v=vNut;vNut=function(m){const o=_v.apply(this,arguments);try{if(nuNo(m))return o;const x=ajH(m,nuP(m,NU.i)),i=o.indexOf('<div class="card noimg"><div class="nm">📱 인아웃');return i<0?o+x:o.slice(0,i)+x+o.slice(i)}catch(e){errLog&&errLog(e,'aj');return o}}}
Object.assign(PRO_ACT,{ajS(b){const [m,p]=ioP();if(!m)return;const n=p.n,v=+b.dataset.v,a=n.adj&&n.adj.g===n.goal?n.adj:null,t=a&&a.d===today(),p0=t?a.p:a?{k:a.k,d:a.d,g:a.g,v:a.v}:null,k0=p0?num(p0.k)||0:0,k=k0+v*AJS;n.adj={k:Math.max(-300,Math.min(450,k)),d:today(),g:n.goal,v,p:p0};const c=nutCalc(p.m);if(v<0&&!c.err&&c.kcal>c.k0+k){n.adj=p0||undefined;if(!p0)delete n.adj;plSv();nuRe();toast('가장 적은 양이라 더 줄이지 않아요');return}plSv();nuRe();toast(v?'하루 양을 바꿨어요. 식단표에도 반영돼요':'지금 양 그대로 2주 더 가요')},
  ajU(){const [m,p]=ioP(),a=m&&p.n.adj;if(!a||a.d!==today())return;if(a.p)p.n.adj=a.p;else delete p.n.adj;plSv();nuRe();toast('점검 전으로 되돌렸어요')},
  ajC(){const m=mem(D.ui.mview);if(!m||!ajToday(m).length)return;copy(ajMsg(m),'문구를 복사했어요. 카톡에 붙여 넣으세요.');addCall(m,'식단 피드백','양 점검')},
  ajW(){const m=mem(D.ui.mview);if(m)copy(ajWm(m),'문구를 복사했어요. 카톡에 붙여 넣으세요.')},
  ajHt(){D.ui.mdk_nut='s';PRO_ACT.nuHt()}});
// 식단 챙길 회원 목록에: 양을 바꿔 볼 회원만
const ajCare=()=>D.members.filter(m=>m.nut&&actv(m)&&!isHold(m)&&!nuNo(m)).map(m=>{const i=[0].concat(duoNames(m)&&m.nut.d2?[1]:[]).find(i=>{const o=ajSee(m,nuP(m,i));return o&&o.v});return i==null?null:{m,i,v:ajSee(m,nuP(m,i)).v}}).filter(Boolean);
PRO_ACT.ajG=function(b){NU.i=+b.dataset.i;PRO_ACT.nuGo(b);const e=document.querySelector('.ajc');if(e)e.scrollIntoView({block:'center'})};
{const _h=nuCareH;nuCareH=function(){const o=_h.apply(this,arguments);let L=[];try{L=ajCare()}catch(e){errLog&&errLog(e,'ajCare')}if(!L.length)return o;const X=`<h3>⚖ 밥 양을 바꿔 볼 회원 ${L.length}명</h3><div class="card">${L.map(x=>`<div class="li" data-act="ajG" data-id="${x.m.id}" data-i="${x.i}"><div class="grow"><div class="nm">${h(x.m.name)}</div><div class="sub">${x.v<0?'줄여 볼 때예요':'늘려 볼 때예요'}</div></div><span class="sub">보기 ›</span></div>`).join('')}</div>`,i=o.search(/<h3>[^<]*(이번 주 식단표|식단 이미지 보낼|잘 이어 가는 중)/);return i<0?o+X:o.slice(0,i)+X+o.slice(i)}}
{const st=document.createElement('style');st.textContent='.ajb{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:10px}.ajb button{border:1px solid var(--ln);background:#fff;border-radius:12px;padding:12px 4px;min-height:58px;font:inherit;font-size:14px;font-weight:700;color:#1f2937;cursor:pointer;word-break:keep-all;line-height:1.35}.ajb button:disabled{opacity:.4;cursor:default}.ajb .on,.ajb .on:disabled{opacity:1;background:#e6f4f1;border-color:#0f766e;color:#0f766e}';document.head.appendChild(st)}

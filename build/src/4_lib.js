/* ---------- 루틴 ---------- */
function vRt(){const rts=DB().routines,r=rts.find(x=>x.name===D.ui.rt)||rts[0],m=mem(D.ui.mid);D.ui.rt=r?r.name:'';
  let o=`<div class="card"><div class="grid g2"><div><label>회원 (주의·맞춤 표시)</label>${memSel(D.ui.mid,'회원 선택 안 함')}</div><div><label>루틴 ${rts.length}개</label><select data-chg="selRt">${(m?rtRank(m):rts.map(x=>({name:x.name}))).map((x,i)=>`<option value="${h(x.name)}" ${r&&x.name===r.name?'selected':''}>${m&&i<3&&(tg(m).b.length||tg(m).c.length)?'🎯 ':''}${h(x.name)}</option>`).join('')}</select></div></div>
   <div class="row" style="margin-top:8px"><button class="mini" data-act="rtNew">+ 새 루틴</button>${r?`<button class="mini" data-act="rtEdit">편집</button><button class="mini" data-act="rtDup">복제</button><button class="mini d" data-act="rtDel">삭제</button>`:''}</div></div>`;
  o+=rtUseCard(rts);
  if(!r){$('#main').innerHTML=o+'<div class="empty">루틴이 없어요.</div>';return}
  const min=estMin(r.items),sc=m?rtScore(r,m):null,hitN=m?r.items.filter(i=>i.s!=='홈과제'&&hits(exOf(i.p,i.n),m).length).length:0;
  o+=`<div class="card"><div class="nm">${h(r.name)}</div><div class="sub">⏱ 예상 시간 약 ${min}분 <span class="sub">(1종 세트 2분, 연속 세트는 종목당 +1분)</span></div>${(()=>{const u=rtUse()[r.name];return `<div class="sub">📊 ${u?`수업에서 ${u.n}회 사용 · 마지막 ${md(u.last)} · 회원 ${u.m.size}명`:'아직 수업에서 쓴 적 없어요'}</div>`})()}
   ${m?(hitN?`<div class="bx y">🚫 ${h(m.name)} · ${h(tg(m).c.join('·'))} 주의 운동 ${hitN}개 <span class="sub">대체 후보는 아래</span></div>`:'')+(sc&&(!hitN||/^🎯/.test(sc.memo))?`<div class="note">${h(sc.memo)}</div>`:''):''}
   <div class="row" style="margin-top:10px"><button class="btn grow" data-act="startRt">이 루틴으로 수업 시작</button><button class="btn o" data-act="hoR">🧾 회원 전달용</button></div></div>`;
  SECS.concat('홈과제').forEach(sec=>{const it=r.items.filter(i=>i.s===sec);if(!it.length)return;o+=`<div class="sec"><span>${SECI[sec]} ${sec} <span class="sub">${it.length}종목</span></span></div><div class="card">`+it.map(i=>{const e=exOf(i.p,i.n),hit=hits(e,m),al=hit.length?alts(i.p,i.n,m):[];
    return `<div class="li" style="cursor:default;display:block"><div class="row"><div class="grow"><span class="nm">${h(i.n.replace(/\+/g,' + '))}</span> <span class="sub">${h(i.p)}</span></div><span class="sub">${h(presc(i))}</span></div>${hit.length?`<div><span class="tag r">🚫 주의 · ${h(hit.join('·'))}</span></div><div class="note">대체 후보: ${al.length?h(al.map(a=>a.n).join(' / ')):'(같은 부위에 대체 없음 → 강도·가동범위 조절)'}</div>`:''}${fits(e,m).map(x=>`<span class="tag y">맞춤 ${h(x)}</span>`).join('')}${e&&e.c?`<div class="cue">💡 ${h(e.c)}</div>`:''}${e&&e.w?`<div class="warn">⚠ ${h(e.w)}</div>`:''}${e&&e.v?`<div class="sub"><a href="${h(e.v)}" target="_blank" rel="noopener">▶ 영상</a></div>`:''}</div>`}).join('')+'</div>'});
  $('#main').innerHTML=o}
let RE=null;
function rtForm(){const r=RE;return `<div class="card">${fld('루틴 이름',inp(r,'name',{ph:'[수업] 하체 A'}))}<div class="note">이름을 [재활] 허리 … 처럼 지으면 주의 부위 회원에게 재활 전용 루틴으로 추천돼요.</div></div>`+
  SECS.concat('홈과제').map(sec=>`<div class="sec"><span>${SECI[sec]} ${sec}</span><button class="btn s o" data-act="reAdd" data-sec="${sec}">+ 추가</button></div><div class="card">${r.items.map((i,ix)=>[i,ix]).filter(p=>p[0].s===sec).map(p=>`<div style="border-bottom:1px solid var(--ln);padding:8px 0"><div class="row"><div class="grow"><span class="nm">${h(p[0].n)}</span> <span class="sub">${h(p[0].p)}</span></div><button class="mini" data-act="reMv" data-i="${p[1]}" data-d="-1">▲</button><button class="mini" data-act="reMv" data-i="${p[1]}" data-d="1">▼</button><button class="mini d" data-act="reDel" data-i="${p[1]}">✕</button></div><div class="grid g3" style="margin-top:6px">${fld('SET',inp(p[0],'set',{im:'numeric'}))}${fld('횟수',inp(p[0],'reps',{im:'numeric'}))}${fld('시간(초)',inp(p[0],'sec',{im:'numeric'}))}</div></div>`).join('')||'<div class="note">비어 있어요.</div>'}</div>`).join('')+
  `<div class="note">예상 시간 약 ${estMin(r.items)}분</div><button class="btn w" data-act="reSave">루틴 저장</button>`}

/* ---------- 운동 찾기 ---------- */
function exFilter(u,m){const q=(u.q||'').trim().toLowerCase();return DB().ex.filter(e=>(!u.p||cmIn(e,u.p))&&(!u.e||e.e===u.e)&&(!u.t||(e.t||[]).includes(u.t))&&(!u.fav||isFav(e))&&(!u.safe||!m||!hits(e,m).length)&&(!q||exHas(e,q)))
  .map((e,i)=>[e,i]).sort((a,b)=>(u.p?isFav(b[0])-isFav(a[0]):0)||a[1]-b[1]).map(x=>x[0])}
function vEx(){const u=D.ui.ex=D.ui.ex||{},L=DB().lists,eqs=uniq(DB().ex.map(e=>e.e).filter(Boolean)).sort(),q=queue();
  $('#main').innerHTML=exUseCard()+(q.length?`<div class="card"><div class="nm">➕ 신규 운동 대기열 <span class="sub">${q.length}개</span></div><div class="note">수업에서 ‘기타(직접입력)’로 적었는데 운동DB에 없는 운동이에요. 부위를 골라 운동DB에 넣어 두면 다음부터 목록에서 고를 수 있어요.</div>${q.map(x=>`<div class="row" style="margin-top:8px"><div class="grow"><b>${h(x.n)}</b> <span class="sub">사용 ${x.c}회</span></div><select style="width:auto" data-qn="${h(x.n)}">${opt(L.parts.filter(p=>p!=='기타(직접입력)'),'','넣을 부위')}</select><button class="mini" data-act="qAdd" data-n="${h(x.n)}">DB에 추가</button></div>`).join('')}</div>`:'')+
  `<div class="card"><input placeholder="운동 이름·별칭 검색" value="${h(u.q||'')}" data-inp="exq"><div class="grid g2" style="margin-top:8px"><select data-chg="exF" data-k="p">${opt(L.parts.filter(p=>p!=='기타(직접입력)'),u.p||'','부위 전체')}</select><select data-chg="exF" data-k="e">${opt(eqs,u.e||'','기구 전체')}</select><select data-chg="exF" data-k="t">${opt(bodyTags(),u.t||'','체형 태그 전체')}</select>${memSel(D.ui.mid,'회원 선택 안 함')}</div>
   <div class="chips" style="margin-top:8px"><button class="chip ${u.fav?'on':''}" data-act="exT" data-k="fav">⭐ 즐겨찾기만</button><button class="chip red ${u.safe?'on':''}" data-act="exT" data-k="safe">🚫 이 회원 주의 운동 빼기</button><button class="chip" data-act="exNew">+ 운동 추가</button></div></div><div id="exl"></div>`;exList()}
function exCard(e,m){const hit=hits(e,m),fit=fits(e,m),k=h(e.p+'|'+e.n);
  return `<div class="card it ${hit.length?'hit':''}"><div class="row"><div class="grow"><span class="nm">${h(e.n)}</span> <span class="sub">${h(e.p)}${e.e?' · '+h(e.e):''}</span></div><button class="mini" data-act="exEdit" data-k="${k}">편집</button><button class="star ${isFav(e)?'on':''}" data-act="fav" data-k="${k}">★</button></div>
   <div>${hit.length?`<span class="tag r">🚫 주의 · ${h(hit.join('·'))}</span>`:''}${fit.map(x=>`<span class="tag y">맞춤 ${h(x)}</span>`).join('')}${(e.t||[]).filter(x=>!fit.includes(x)).map(x=>`<span class="tag">${h(x)}</span>`).join('')}${(e.x||[]).filter(x=>!hit.includes(x)).map(x=>`<span class="tag">주의:${h(x)}</span>`).join('')}</div>
   ${e.a?`<div class="sub">별칭: ${h(e.a)}</div>`:''}${e.c?`<div class="cue">💡 ${h(e.c)}</div>`:''}${e.w?`<div class="warn">⚠ ${h(e.w)}</div>`:''}${e.v?`<div class="sub"><a href="${h(e.v)}" target="_blank" rel="noopener">▶ 영상</a></div>`:''}</div>`}
function exList(){const m=mem(D.ui.mid),r=exFilter(D.ui.ex||{},m);$('#exl').innerHTML=`<div class="note">${r.length}개${r.length>50?' · 위에서 50개만 보여요. 조건을 좁혀 주세요.':''}</div>`+(r.slice(0,50).map(e=>exCard(e,m)).join('')||'<div class="empty">조건에 맞는 운동이 없어요.</div>')}
let XE=null;
function exForm(){const e=XE.e,L=DB().lists;return `<div class="card">${fld('부위',sel(e,'p',L.parts.filter(p=>p!=='기타(직접입력)'),'선택',{nore:1}))}${fld('운동종목',inp(e,'n'))}${XE.old?'<div class="note">이름을 바꾸면 지난 수업 기록의 같은 이름과 연결이 끊겨요. 오타 수정이 아니면 그대로 두는 게 좋아요.</div>':''}${fld('큐잉 (💡)',txa(e,'c'))}${fld('주의 (⚠)',txa(e,'w'))}${fld('영상 링크',inp(e,'v',{ph:'https://'}))}${fld('기구',inp(e,'e'))}${fld('별칭 (검색용)',inp(e,'a'))}
   <label>체형 태그 (도움 되는 체형)</label>${tgl(e,'t',bodyTags())}<label style="margin-top:10px">주의 대상 (이 상태인 회원은 주의)</label>${tgl(e,'x',L.caut,'red')}<label style="margin-top:10px"><input type="checkbox" style="width:auto" data-o="${ref(e)}" data-f="f" ${e.f?'checked':''}> ⭐ 즐겨찾기</label></div>
   <div class="row"><button class="btn grow" data-act="exSave">저장</button>${XE.old?'<button class="btn d" data-act="exDel">삭제</button>':''}</div>`}

/* ---------- 설정 ---------- */
function vSet(){const d=DB(),bytes=(localStorage.getItem(LS)||'').length;
  $('#main').innerHTML=`${guideSet()}${comfortCard()}${gradCard()}${toolsCard()}${altCard()}<div class="card"><div class="nm">백업 · 복원</div><div class="note">${syncOn()?'기기 연동이 켜져 있어 기록은 구글 드라이브에도 저장돼요. 실수로 지우거나 바뀔 때를 위해 주 1회 백업 파일도 받아 두세요.':'기록은 이 기기의 브라우저에만 저장돼요. 브라우저 데이터를 지우면 사라지니 주 1회 백업 파일을 받아 두세요.'} 이 기기에 있는 사진도 함께 담겨요.</div><div class="row"><button class="btn grow" data-act="exp">백업 파일 받기</button><button class="btn o w" style="margin-top:8px" data-act="csvAll">📤 전체 회원 기록로그 엑셀(CSV)</button><label class="btn o grow" for="impf" style="text-align:center;margin:0;font-size:15px">백업에서 복원</label></div><div class="note">회원 ${D.members.length}명 · 수업 ${D.sessions.length}회 · ${Math.round(bytes/1024)}KB 사용 · 사진 <span id="phn">-</span>장</div></div>${trashCard()}
  <div class="card"><div class="nm">🔒 앱 잠금 PIN</div><div class="note">숫자 PIN을 넣으면 앱을 열 때마다 PIN을 입력해야 회원·수업 기록이 보여요. 비우고 저장하면 잠금이 꺼져요. PIN은 이 기기에만 저장돼요.</div><input id="pinset" type="text" inputmode="numeric" autocomplete="off" name="nbf-pinset" style="-webkit-text-security:disc;text-security:disc" value="${h((D.cfg||{}).pin||'')}" placeholder="숫자 PIN (비우면 잠금 없음)"><button class="btn w" style="margin-top:8px" data-act="pinSave">잠금 설정 저장</button></div>
   <div class="card"><div class="nm">⚡ 입력 방식</div><div class="note">수업 중 SET·REPS·RIR을 한 번 터치로 고르는 칩 방식이에요. 예전 드롭다운 방식이 편하면 켜세요. 이 기기에만 저장돼요.</div><label class="row" style="margin-top:6px"><input type="checkbox" data-o="${ref((D.cfg=D.cfg||{}))}" data-f="slowInput" data-re="1" ${D.cfg.slowInput?'checked':''} style="width:22px;height:22px;margin-right:8px"><span>예전 드롭다운 방식 쓰기</span></label></div>
   
   
   <div class="fld" style="margin-top:8px"><div class="nm">센터 이름</div><div class="note">회원에게 보내는 글·이미지·동영상에 이 이름이 들어가요. 비워 두면 ‘뉴트럴바디핏’이에요.</div>${inp(D.cfg,'cname',{ph:'뉴트럴바디핏',at:'maxlength="20" aria-label="센터 이름"'})}<button class="btn s o" style="margin-top:8px" data-act="obO">🏁 처음 설정 (이름·지역·로고 한 번에)</button></div><div class="fld" style="margin-top:8px"><div class="nm">지역 이름</div><div class="note">홍보 글감·해시태그에 들어가요. 비워 두면 ‘서산 · 예천동’이에요. 바꾼 뒤에는 앱을 한 번 껐다 켜 주세요.</div><div class="row" style="gap:8px">${inp(D.cfg,'city',{ph:'시·군 (서산)',at:'maxlength="10" aria-label="시·군 이름"'})}${inp(D.cfg,'dong',{ph:'동네 (예천동)',at:'maxlength="10" aria-label="동네 이름"'})}</div></div><div class="fld" style="margin-top:8px"><div class="nm">센터 로고</div><div class="note">회원에게 보내는 카드·동영상 위쪽에 들어가요. 바탕이 투명한 가로형 그림이 잘 어울려요.</div><div class="row" style="gap:10px;align-items:center"><img id="lgPv" src="${h((D.cfg&&D.cfg.logo)||'cards/fn/logo.png')}" alt="지금 로고" style="height:48px;max-width:150px;object-fit:contain;background:#f1f4f5;border-radius:8px;padding:4px"><button class="btn s o" data-act="lgPick">🖼 로고 그림 고르기</button>${D.cfg&&D.cfg.logo?'<button class="btn s o" data-act="lgDel">기본 로고로</button>':''}</div></div><div class="fld" style="margin-top:8px"><div class="nm">주간 수업 목표</div><div class="note">수업 탭에 ‘이번 주 수업 n/목표’가 떠요.</div>${inp(D.cfg,'goalWeek',{im:'numeric',ph:'예: 40'})}</div><div class="fld" style="margin-top:8px"><div class="nm">취소 규정 문구</div><div class="note">취소·노쇼 일정 조율 문구 끝에 들어가요. 비워 두면 넣지 않아요.</div>${inp(D.cfg,'cancelPolicy',{ph:'예: 수업 전날까지 알려 주시면 횟수가 차감되지 않아요'})}</div>${rvUrlHtml()}
  ${syncHTML()}
  ${centerHTML()}
  <div class="card"><div class="nm">운동DB · 루틴</div><div class="note">현재 운동 ${d.ex.length}개 · 루틴 ${d.routines.length}개${d.asof?' ('+h(d.asof)+' 기준)':''}<br>운동DB·루틴은 앱 파일에 들어 있지 않고 이 기기와 내 구글 드라이브(연동 시)에만 보관돼요. 운동 탭·루틴 탭에서 바로 추가·편집할 수 있어요.</div>${d.ex.length?'':'<div class="bx y">받아 둔 <b>운동DB_루틴.json</b> 파일을 아래 버튼으로 고르거나, 이 화면 위로 끌어다 놓으세요.</div>'}
   <div class="row"><label class="btn o grow" for="impf" style="text-align:center;margin:0;font-size:15px">운동DB 파일 불러오기</label>${d.ex.length?'<button class="btn o grow" data-act="dbExp">운동DB 파일로 내보내기</button>':''}</div>
   <details style="margin-top:8px"><summary>구글시트에서 붙여넣어 갱신</summary><div class="note">운동DB 시트: 제목 줄 포함 A~U열 전체를 복사 · 루틴 시트: 제목 줄 포함 A~K열 전체를 복사해서 붙여넣어 주세요.</div>${fld('운동DB',`<textarea id="pdb" placeholder="운동DB 시트 붙여넣기"></textarea>`)}${fld('루틴',`<textarea id="prt" placeholder="루틴 시트 붙여넣기"></textarea>`)}<button class="btn w" data-act="pasteDb">붙여넣은 내용으로 갱신</button></details></div>
  <div class="card"><div class="nm">구글시트와 다른 점</div><div class="note">• 시트의 계산 규칙(볼륨·추정 1RM·증량 추천·예상 시간·태그 자동 감지·재평가 판정·리포트)을 그대로 옮겼어요.<br>• 회원 여러 명을 한 앱에서 관리해요 (시트는 회원마다 파일 1개).<br>• PC·핸드폰 연동을 켜면 내 기기끼리 기록과 사진이 맞춰져요. 회원이 직접 기록하는 기능은 없어요. 회원에게는 ‘회원 전달용’·‘메시지’·‘성과 리포트 인쇄’로 공유해 주세요.<br>• 센터관리 앱의 ‘회원 성과’와는 아직 연결되지 않아요.</div></div>
  <div class="card"><div class="nm">전체 삭제</div><button class="btn d w" style="margin-top:8px" data-act="wipe">이 기기의 회원·수업 기록 모두 지우기</button></div>`;
  IDB.keys().then(k=>{const el=$('#phn');if(el)el.textContent=k.length}).catch(()=>{})}
function tsv(t){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"'&&c==='')q=true;else if(ch==='\t'){r.push(c);c=''}else if(ch==='\n'){r.push(c);rows.push(r);r=[];c=''}else if(ch!=='\r')c+=ch}if(c!==''||r.length){r.push(c);rows.push(r)}return rows}
function parseDb(t){const Rw=tsv(t),g=(r,i)=>(r[i]||'').trim(),hi=Rw.findIndex(r=>g(r,0)==='부위'&&g(r,1)==='운동종목');if(hi<0)return null;
  const ex=[],L={parts:[],wu:[],main:[],body:[],caut:[]},sp=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
  Rw.slice(hi+1).forEach(r=>{if(g(r,0)&&g(r,1))ex.push({p:g(r,0),n:g(r,1),c:g(r,2),w:g(r,3),v:g(r,6),t:sp(g(r,13)),x:sp(g(r,14)),e:g(r,18),a:g(r,19),f:g(r,20).toUpperCase()==='TRUE'});
    [['parts',9],['wu',11],['main',12],['body',16],['caut',17]].forEach(k=>{if(g(r,k[1]))L[k[0]].push(g(r,k[1]))})});
  return ex.length?{ex,lists:L}:null}
function parseRt(t){const Rw=tsv(t),g=(r,i)=>(r[i]||'').trim(),hi=Rw.findIndex(r=>g(r,2)==='루틴명'&&g(r,3)==='구간');if(hi<0)return null;
  const names=[],rr={},ord=['웜업','본운동','쿨다운','홈과제'];
  Rw.slice(hi+1).forEach((r,ix)=>{if(ix<38&&g(r,0).startsWith('['))names.push(g(r,0));if(g(r,2)&&g(r,6)&&ord.includes(g(r,3)))(rr[g(r,2)]=rr[g(r,2)]||[]).push({s:g(r,3),o:+g(r,4)||0,p:g(r,5),n:g(r,6),set:g(r,7),reps:g(r,8),sec:g(r,9)})});
  Object.keys(rr).forEach(n=>{if(!names.includes(n))names.push(n)});
  const out=names.filter(n=>rr[n]).map(n=>({name:n,items:rr[n].sort((a,b)=>ord.indexOf(a.s)-ord.indexOf(b.s)||a.o-b.o)}));return out.length?out:null}
const phArr=t=>{const [k,id]=t.split(':');if(k==='s'){const s=D.sessions.find(x=>x.id===id);return s?(s.ph=s.ph||[]):null}const m=mem(id);return m?mph(m)[k==='c'?'card':'rv']:null};
const allPh=()=>[].concat(...D.sessions.map(s=>s.ph||[]),...D.members.map(m=>m.ph?m.ph.card.concat(m.ph.rv):[]));
const dropPh=ids=>{ids.forEach(id=>IDB.del(id).catch(()=>{}));queuePhDel(ids)};
let PHT='';

/* ---------- 동작 ---------- */
const sortRt=r=>{const ord=SECS.concat('홈과제');r.items=ord.flatMap(s=>r.items.filter(i=>i.s===s));r.items.forEach((i,ix)=>i.o=ix+1)};
const A={
  tab(b){D.ui.tab=b.dataset.t;if(b.dataset.t!=='cls')D.ui.sid='';if(b.dataset.t==='mem')D.ui.mview='';render();scrollTo(0,0)},
  mclose(){closeM();render()},mdone(){closeM();render();toast('저장했어요.')},rerender(){render()},
  pick(b){const o=R[b.dataset.o],f=b.dataset.f,v=b.dataset.v;o[f]=String(o[f]==null?'':o[f])===v?'':v;render()},
  tgl(b){const o=R[b.dataset.o],f=b.dataset.f,v=b.dataset.v,a=o[f]=o[f]||[];const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1);render()},
  start(){startSess(D.ui.mid,$('#srt').value,$('#sdate').value)},
  open(b){D.ui.sid=b.dataset.id;D.ui.tab='cls';render();scrollTo(0,0)},
  back(){D.ui.sid='';render();scrollTo(0,0)},
  delSess(b){if(!confirm('이 수업 기록을 삭제할까요?'))return;const s=D.sessions.find(x=>x.id===b.dataset.id);dropPh(s.ph||[]);D.sessions=D.sessions.filter(x=>x.id!==s.id);D.ui.sid='';render()},
  add(b){const sec=b.dataset.sec,s=curS();picker(sec,(p,n)=>{if(sec==='홈과제')(s.hw=s.hw||[]).push(hwItem(p,n));else{let at=s.items.length;for(let i=s.items.length-1;i>=0;i--)if(SECS.indexOf(s.items[i].sec)<=SECS.indexOf(sec)){at=i+1;break}else at=i;s.items.splice(at,0,newItem(sec,p,n))}})},
  swap(b){const s=curS(),it=s.items[+b.dataset.i];picker(it.sec,(p,n)=>{const o=it.n;it.p=p;it.n=n;phRen(s,o,n)})},
  swapTo(b){const s=curS(),it=s.items[+b.dataset.i],e=EX[b.dataset.k];const o=it.n;it.p=e.p;it.n=e.n;phRen(s,o,e.n);render();toast('대체 운동으로 바꿨어요.')},
  del(b){curS().items.splice(+b.dataset.i,1);render()},
  mv(b){const a=curS().items,i=+b.dataset.i,j=i+ +b.dataset.d;if(j<0||j>=a.length||a[j].sec!==a[i].sec)return;[a[i],a[j]]=[a[j],a[i]];render()},
  hwDel(b){curS().hw.splice(+b.dataset.i,1);render()},
  pkP(b){PK.p=PK.p===b.dataset.v?'':b.dataset.v;$('#mb').innerHTML=pkHtml()},
  pk(b){const e=EX[b.dataset.k],cb=PK.cb;closeM();cb(e.p,e.n);render()},
  pkCn(b){$('#pkc').value=b.dataset.v},
  pkC(){const n=$('#pkc').value.trim();if(!n){toast('운동 이름을 적어 주세요.');return}const cb=PK.cb;closeM();cb('기타(직접입력)',n);render()},
  msg(b){const s=b.dataset.id?D.sessions.find(x=>x.id===b.dataset.id):null,m=mem(s?s.mid:b.dataset.m);if(!m)return;msgModal(m,s||sessOf(m.id)[0])},
  copyM(b){copy(MSG[+b.dataset.i][1],'메시지를 복사했어요.')},copyT(){copy(COPY)},print(){window.print()},
  hoS(b){const s=D.sessions.find(x=>x.id===b.dataset.id),m=mem(s.mid),items=s.items.concat((s.hw||[]).map(x=>Object.assign({sec:'홈과제'},x))),H=handout((m?nmS(m)+' 회원님 · ':'')+(s.routine||'오늘의 운동'),items,estMin(s.items.map(i=>({s:i.sec,n:i.n,set:i.set}))));COPY=H.txt;openM('🧾 회원 전달용',H.html)},
  hoR(){const r=DB().routines.find(x=>x.name===D.ui.rt),H=handout(r.name,r.items,estMin(r.items));COPY=H.txt;openM('🧾 회원 전달용',H.html)},
  memNew(){const m={id:uid(),name:'',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:today(),_new:1,card:{date:today(),f:{}}};D.members.push(m);D.ui.tab='mem';D.ui.mview=m.id;D.ui.msub='card';D.ui.mid=m.id;render();scrollTo(0,0);setTimeout(()=>{const i=document.querySelector('#main input[data-f=name]');if(i){i.placeholder='성함을 먼저 적어 주세요';i.focus()}},60)},
  memSave(){const m=A._nm;if(!m.name.trim()){toast('성함을 적어 주세요.');return}m.name=m.name.trim();m.created=today();D.members.push(m);D.ui.mview=m.id;D.ui.msub='card';D.ui.mid=m.id;closeM();render()},
  memOpen(b){D.ui.tab='mem';D.ui.mview=b.dataset.id;D.ui.msub=D.ui.msub||'sum';D.ui.sid='';render();scrollTo(0,0)},
  memBack(){D.ui.mview='';render()},msub(b){D.ui.msub=b.dataset.v;render();scrollTo(0,0)},
  delMem(b){const m=mem(b.dataset.id),n=sessOf(m.id).length;if(!confirm(`${m.name} 회원과 수업 기록 ${n}회를 모두 삭제할까요? 되돌릴 수 없어요.`))return;
    dropPh([].concat(...sessOf(m.id).map(s=>s.ph||[]),m.ph?m.ph.card.concat(m.ph.rv):[]));D.members=D.members.filter(x=>x.id!==m.id);D.sessions=D.sessions.filter(x=>x.mid!==m.id);if(D.ui.mid===m.id)D.ui.mid='';D.ui.mview='';render()},
  startFor(b){D.ui.mid=b.dataset.id;D.ui.sid='';D.ui.tab='cls';render();scrollTo(0,0)},
  rvEdit(b){const m=mem(D.ui.mview),i=+b.dataset.i;if(i>=0&&!rv(m).cols[i].date)rv(m).cols[i].date=today();openM(i<0?'초기 측정 수치':(i+1)*10+'회 재평가 입력',()=>rvForm(m,i))},
  rvCopy(b){const m=mem(D.ui.mview),r=rv(m),i=+b.dataset.i,c=r.cols[i],src=Object.assign({},cf(m));for(let j=0;j<i;j++)Object.assign(src,Object.fromEntries(Object.entries(r.cols[j].f||{}).filter(e=>e[1])));EV.forEach(e=>{if(!c.f[e.k]&&src[e.k])c.f[e.k]=src[e.k]});render();toast('이전 값을 불러왔어요. 달라진 항목만 고쳐 주세요.')},
  lex(b){D.ui.lex=b.dataset.n;render()},
  rtOpen(b){D.ui.rt=b.dataset.n;D.ui.mid=D.ui.mview||D.ui.mid;D.ui.tab='rt';render();scrollTo(0,0)},
  startRt(){if(!mem(D.ui.mid)){toast('위에서 회원을 먼저 골라 주세요.');return}startSess(D.ui.mid,D.ui.rt)},
  rtNew(){RE={name:'',items:[],_new:1};openM('새 루틴',rtForm)},
  rtEdit(){const r=DB().routines.find(x=>x.name===D.ui.rt);RE=JSON.parse(JSON.stringify(r));RE._old=r.name;openM('루틴 편집',rtForm)},
  rtDup(){const r=DB().routines.find(x=>x.name===D.ui.rt);RE=JSON.parse(JSON.stringify(r));RE.name=r.name+' (복사)';RE._new=1;openM('루틴 복제',rtForm)},
  rtDel(){if(!confirm(`루틴 ‘${D.ui.rt}’을(를) 삭제할까요? 지난 수업 기록은 그대로 남아요.`))return;const d=ownDb();d.routines=d.routines.filter(x=>x.name!==D.ui.rt);D.ui.rt='';render()},
  reAdd(b){const sec=b.dataset.sec,keep=RE;picker(sec,(p,n)=>{keep.items.push({s:sec,o:0,p,n,set:sec==='본운동'?'3':'2',reps:sec==='본운동'?'12':'',sec:sec==='본운동'?'':'30'});sortRt(keep);RE=keep;openM(keep._old?'루틴 편집':'새 루틴',rtForm)})},
  reDel(b){RE.items.splice(+b.dataset.i,1);render()},
  reMv(b){const a=RE.items,i=+b.dataset.i,j=i+ +b.dataset.d;if(j<0||j>=a.length||a[j].s!==a[i].s)return;[a[i],a[j]]=[a[j],a[i]];render()},
  reSave(){const nm=(RE.name||'').trim(),d=ownDb();if(!nm){toast('루틴 이름을 적어 주세요.');return}if(d.routines.some(x=>x.name===nm&&x.name!==RE._old)){toast('같은 이름의 루틴이 이미 있어요.');return}
    sortRt(RE);const r={name:nm,items:RE.items};const ix=d.routines.findIndex(x=>x.name===RE._old);if(ix>=0)d.routines[ix]=r;else d.routines.push(r);D.ui.rt=nm;RE=null;closeM();render();toast('루틴을 저장했어요.')},
  exT(b){const u=D.ui.ex;u[b.dataset.k]=!u[b.dataset.k];if(b.dataset.k==='safe'&&u.safe&&!mem(D.ui.mid))toast('회원을 먼저 골라 주세요.');b.classList.toggle('on',u[b.dataset.k]);exList();save()},
  fav(b){const k=b.dataset.k,e=EX[k];D.fav[k]=!isFav(e);b.classList.toggle('on',D.fav[k]);save()},
  exNew(){XE={e:{p:(D.ui.ex||{}).p||'',n:'',c:'',w:'',v:'',t:[],x:[],e:'',a:'',f:false},old:null};openM('운동 추가',exForm)},
  exEdit(b){const e=EX[b.dataset.k];XE={e:JSON.parse(JSON.stringify(e)),old:b.dataset.k};XE.e.f=isFav(e);openM('운동 편집',exForm)},
  exSave(){const e=XE.e,d=ownDb();e.n=(e.n||'').trim();if(!e.p||!e.n){toast('부위와 운동종목을 넣어 주세요.');return}const k=e.p+'|'+e.n;if(k!==XE.old&&d.ex.some(x=>x.p+'|'+x.n===k)){toast('같은 부위에 같은 이름의 운동이 있어요.');return}
    if(XE.old){const ix=d.ex.findIndex(x=>x.p+'|'+x.n===XE.old);delete D.fav[XE.old];if(ix>=0)d.ex[ix]=e;else{d.ex.push(e);if(k!==XE.old)cmHide(XE.old)}}else{let at=-1;d.ex.forEach((x,i)=>{if(x.p===e.p)at=i});at<0?d.ex.push(e):d.ex.splice(at+1,0,e)}
    delete D.fav[k];reindex();XE=null;closeM();render();toast('운동DB에 저장했어요.')},
  exDel(){if(!confirm('이 운동을 운동DB에서 삭제할까요? 지난 수업 기록은 그대로 남아요.'))return;const d=ownDb();d.ex=d.ex.filter(x=>x.p+'|'+x.n!==XE.old);cmHide(XE.old);reindex();XE=null;closeM();render()},
  qAdd(b){const n=b.dataset.n,p=$$('select[data-qn]').find(s=>s.dataset.qn===n).value;if(!p){toast('넣을 부위를 골라 주세요.');return}const d=ownDb();let at=-1;d.ex.forEach((x,i)=>{if(x.p===p)at=i});const e={p,n,c:'',w:'',v:'',t:[],x:[],e:'',a:'',f:false};at<0?d.ex.push(e):d.ex.splice(at+1,0,e);reindex();render();toast('운동DB에 넣었어요. 운동 탭에서 큐잉·태그를 채워 주세요.')},
  phAdd(b){const a=phArr(b.dataset.t);if(b.dataset.t[0]==='s'&&a.length>=12){toast('사진은 수업당 12장까지예요.');return}PHT=b.dataset.t;if(b.dataset.cam&&!b.dataset.sys&&camOK()){camOpen();return}const fi=$(b.dataset.cam?'#phc':'#phf');fi.value='';fi.click()},
  phDel(b){if(!confirm('이 사진을 지울까요?'))return;const a=phArr(b.dataset.t),i=a.indexOf(b.dataset.id);if(i>=0)a.splice(i,1);dropPh([b.dataset.id]);render()},
  phView(b){if(!b.src||MODAL)return;openM('사진',`<img src="${b.src}" style="width:100%;border-radius:10px">`)},
  async exp(){const ph={};try{for(const id of allPh()){const v=await IDB.get(id);if(v)ph[id]=v}}catch(e){}
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'nbf-class',v:2,at:new Date().toISOString(),members:D.members,sessions:D.sessions,fav:D.fav,db:D.db,ph})],{type:'application/json'}));a.download='수업노트_백업_'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);try{localStorage.setItem('nbfc_lastbk',String(Date.now()))}catch(e){};render()},
  imp(){$('#impf').value='';$('#impf').click()},
  pasteDb(){const a=$('#pdb').value,b=$('#prt').value;if(!a.trim()&&!b.trim()){toast('붙여넣은 내용이 없어요.');return}
    const base=JSON.parse(JSON.stringify(DB()));let msg=[];
    if(a.trim()){const r=parseDb(a);if(!r){alert('운동DB 형식을 알아볼 수 없어요. 제목 줄(부위·운동종목)을 포함해 A~U열을 복사해 주세요.');return}base.ex=r.ex;Object.keys(r.lists).forEach(k=>{if(r.lists[k].length)base.lists[k]=r.lists[k]});msg.push('운동 '+r.ex.length+'개')}
    if(b.trim()){const r=parseRt(b);if(!r){alert('루틴 형식을 알아볼 수 없어요. 제목 줄(루틴명·구간)을 포함해 A~K열을 복사해 주세요.');return}base.routines=r;msg.push('루틴 '+r.length+'개')}
    base.asof=today();D.db=base;reindex();render();toast(msg.join(' · ')+' 갱신했어요.')},
  dbExp(){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'nbf-class-db',v:1,at:new Date().toISOString(),db:DB()})],{type:'application/json'}));a.download='수업노트_운동DB_'+today()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)},
  wipe(){if(!confirm('이 기기의 회원·수업 기록·사진을 모두 지울까요? 백업이 없으면 되돌릴 수 없어요.'))return;if(!confirm('정말 지울까요?'))return;const db=D.db,st=(D.cfg||{}).syncToken||'';D=blank();D.db=db;D.cfg.syncToken=st;D.ui.tab='set';IDB.clear().catch(()=>{});GOL=[];goQ=goQ.then(async()=>{await goDb.put('last',null);await goDb.put('gone',[])}).catch(()=>{});render();toast('모두 지웠어요.')},
  pinSave(){const el=$('#pinset');const p=String(el?el.value:'').replace(/\D/g,'');D.cfg=D.cfg||{};D.cfg.pin=p;save();render();toast(p?'앱 잠금 PIN을 저장했어요.':'앱 잠금을 껐어요.')}
};
Object.assign(A,SYNC_ACT,OPS_ACT,CENTER_ACT,MORE_ACT,PRO_ACT,PLUS_ACT,PLAN_ACT,GRAD_ACT,MON_ACT,GUIDE_ACT,COMFORT_ACT);
const C={
  selMem(t){D.ui.mid=t.value;render()},selRt(t){D.ui.rt=t.value;render()},lexSel(t){D.ui.lex=t.value;render()},
  chRt(t){const s=curS();if(s.items.length&&!confirm('루틴을 바꾸면 지금 적은 운동 목록이 새 루틴으로 바뀌어요. 바꿀까요?')){render();return}applyRt(s,t.value);render()},
  exF(t){D.ui.ex[t.dataset.k]=t.value;exList();save()}
};
const U={
  calc(t){const s=curS(),ix=+t.dataset.i,el=$('#calc'+ix);LC={};if(el)el.innerHTML=calcText(s,s.items[ix]);totUp(s)},
  remR(t){const m=mem(t.dataset.mid);if(!m)return;const v=num(t.value);m.total=v==null?m.total:String(sessAsc(m.id).length+v);save();const tt=$('#tt_'+m.id),el=$('#tr_'+m.id);if(tt)tt.value=m.total;if(el)el.innerHTML=totRem(m)},
  totR(t){const m=mem(t.dataset.mid),el=$('#tr_'+t.dataset.mid);if(m&&el)el.innerHTML=totRem(m)},
  ctags(){const m=mem(D.ui.mview);if(!m)return;TC={};const a=$('#ctags'),w=$('#cwarn');if(a)a.innerHTML=ctagsHtml(m);if(w)w.innerHTML=cardWarn(m)}
};
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const f=A[b.dataset.act];if(f)f(b)});
document.addEventListener('input',e=>{const t=e.target;
  if(t.dataset.inp==='memq'){D.ui.mq=t.value;render();const e=document.querySelector('[data-inp=memq]');if(e){e.focus();e.setSelectionRange(e.value.length,e.value.length)}return}
  if(t.dataset.inp==='sessq'){const el=$('#sqres');if(el)el.innerHTML=sessSearch(t.dataset.mid,t.value);return}
  if(t.dataset.inp==='pkq'){PK.q=t.value;$('#pkl').innerHTML=pkList();return}
  if(t.dataset.inp==='exq'){D.ui.ex.q=t.value;exList();save();return}
  if(t.dataset.o==null||t.tagName==='SELECT'||t.type==='checkbox'||t.type==='date')return;R[t.dataset.o][t.dataset.f]=t.value;dirty();if(t.dataset.up)U[t.dataset.up](t);save()});
document.addEventListener('dragover',e=>{if(e.dataTransfer&&[...e.dataTransfer.types].includes('Files'))e.preventDefault()});
document.addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(!f)return;e.preventDefault();if(/\.json$/i.test(f.name)||f.type==='application/json')restore(f)});
document.addEventListener('change',e=>{const t=e.target;
  if(t.id==='phf'||t.id==='phc')return addPhotos(t.files);if(t.id==='impf')return restore(t.files[0]);
  if(t.dataset.chg)return C[t.dataset.chg](t);
  if(t.dataset.o==null)return;R[t.dataset.o][t.dataset.f]=t.type==='checkbox'?t.checked:t.value;dirty();if(t.dataset.up)U[t.dataset.up](t);if(t.dataset.re)render();else save()});
async function addPhotos(files){const a=phArr(PHT);if(!a)return;let n=0;for(const f of [...files]){if(PHT[0]==='s'&&a.length>=12){toast('사진은 수업당 12장까지예요.');break}try{const lm=f.lastModified>1e12&&f.lastModified<=Date.now()?f.lastModified:Date.now(),id='p_'+lm.toString(36)+Math.random().toString(36).slice(2,6);await IDB.put(id,await shrink(f));a.push(id);n++}catch(e){toast('사진을 저장하지 못했어요.')}}if(n){render();toast('사진 '+n+'장을 저장했어요.')}}
function restore(file){if(!file)return;const fr=new FileReader();fr.onerror=()=>alert('파일을 읽지 못했어요. 파일을 다시 내려받아 시도해 주세요.');fr.onload=async()=>{try{const j=JSON.parse(String(fr.result).replace(/^\uFEFF/,''));if(j.app==='nbf-class-db'&&j.db&&Array.isArray(j.db.ex)){if(DB().ex.length&&!confirm(`지금 운동DB(운동 ${DB().ex.length}개 · 루틴 ${DB().routines.length}개)를 파일 내용(운동 ${j.db.ex.length}개 · 루틴 ${j.db.routines.length}개)으로 바꿀까요?`))return;D.db=j.db;reindex();render();toast(`운동 ${j.db.ex.length}개 · 루틴 ${j.db.routines.length}개를 불러왔어요.`);return}if(j.app==='nbf-class-import'&&j.members&&!Array.isArray(j.members)){importSheet(j);return}if(j.app!=='nbf-class'||!Array.isArray(j.members))throw 0;
    if(!confirm(`백업(${(j.at||'').slice(0,10)}) 회원 ${j.members.length}명 · 수업 ${j.sessions.length}회로 지금 기록을 바꿀까요?`))return;
    D.members=j.members;D.sessions=j.sessions;D.fav=j.fav||{};D.db=j.db||null;if(j.ph)for(const k of Object.keys(j.ph))await IDB.put(k,j.ph[k]);migrate();reindex();render();toast('복원했어요.')}catch(e){alert('수업노트 백업 파일이나 운동DB 파일이 아니에요.')}};fr.readAsText(file)}
/* 예전 버전 기록 맞추기 */
function migrate(){D.sessions.forEach(s=>{s.ct=s.ct||0;s.ph=s.ph||[];s.hw=(s.hw||[]).map(x=>x.cue!==undefined?x:hwItem(x.p,x.n,x));if(s.hwd===true)s.hwd='✔ 완료';if(s.hwd===false||s.hwd==null)s.hwd='';if(typeof s.cond==='number'||/^\d+$/.test(s.cond||''))s.cond='';if(typeof s.rpe==='number'||/^\d+$/.test(s.rpe||''))s.rpe='';s.purpose=s.purpose||'';s.hwf=s.hwf||'';
    s.items.forEach(i=>{if(i.done===true)i.done='✔';if(i.done===false||i.done==null)i.done='';i.int=i.int||'';i.memo=i.memo||'';if(i.t&&/^\d+$/.test(String(i.t)))i.t=i.t+'s';if(i.kg==null)i.kg=''})});
  D.members.forEach(m=>{m.body=m.body||[];m.caut=m.caut||[];if(Array.isArray(m.reval))m.reval=null;if(m.card&&!m.card.f)m.card.f={}});
  D.cfg=Object.assign({pin:'',syncToken:''},D.cfg||{})}
migrate();
/* 「+ 회원 등록」은 바로 상담카드로: 아무것도 안 적고 나가면 지우고, 이름만 비었으면 임시 이름을 붙여요 */
function newClean(){const used=m=>m.name.trim()||m.goal||m.total||m.age||m.memo||Object.values((m.card||{}).f||{}).some(Boolean)||D.sessions.some(s=>s.mid===m.id);
  D.members.filter(m=>m._new&&!(D.ui.tab==='mem'&&m.id===D.ui.mview)).forEach(m=>{if(!used(m)){D.members.splice(D.members.indexOf(m),1);return}if(!m.name.trim())m.name='이름 없음 '+String(m.created||'').slice(5);delete m._new})}
{const _r=render;render=function(){try{newClean()}catch(e){}return _r.apply(this,arguments)}}
window.__app={get D(){return D},render,DB,parseDb,parseRt,hint,estMin,rtRank,rtScore,autoTags,tg,report,revCmp,msgs,vol,rm1s,rm1r,logOf,weekly,handout,alts,measRow,strength,recoEx,queue,startSess,IDB,SY,pull,push,scriptText,dataJson,photoSync,remain,A};
/* 잠금 · 10분 미사용 시 자동 잠금 */
const LOCK_MS=600000;
let lastAct=Date.now();
const lockPin=()=>String((D.cfg||{}).pin||'');
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{lastAct=Date.now()},{passive:true,capture:true}));
function bindPin(){$('#pin').oninput=()=>{if($('#pin').value===lockPin()){$('#lock').hidden=true;$('#pin').value='';lastAct=Date.now()}}}
function showLock(){if(!lockPin()||!$('#lock').hidden)return;$('#lock').hidden=false;$('#pin').value='';bindPin();setTimeout(()=>$('#pin').focus(),50)}
function lockCheck(){if(!lockPin())return;lastAct=Date.now();$('#lock').hidden=false;const i=$('#pin');i.value='';bindPin();setTimeout(()=>i.focus(),50)}
function autoLock(){if(lockPin()&&Date.now()-lastAct>=LOCK_MS)showLock()}
setInterval(autoLock,30000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')autoLock()});
render();
lockCheck();
if(syncOn())pull();
if(cOn())cPull(true);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

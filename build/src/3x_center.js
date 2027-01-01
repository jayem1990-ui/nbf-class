/* ---------- 센터 앱 → 수업노트 (읽기 전용 가져오기) ----------
   센터 앱의 구글 스크립트에 'get'만 요청해요. 센터 앱 쪽 데이터는 절대 바꾸지 않아요.
   가져오는 것: 이름 · 남은 횟수 · 결제 날짜/횟수 · 예정 수업. (전화번호·금액·메모는 버려요)
   연결 정보와 가져온 내용은 이 기기의 localStorage('nbfc_center')에만 있고 동기화·백업에 들어가지 않아요. */
const CK='nbfc_center';
let CC=(()=>{try{return JSON.parse(localStorage.getItem(CK))||{}}catch(e){return{}}})();
const cSave=()=>{try{localStorage.setItem(CK,JSON.stringify(CC))}catch(e){}};
const cOn=()=>!!(CC.u&&CC.t);
const cHas=()=>cOn()&&Array.isArray(CC.mem);
const cNorm=s=>String(s||'').replace(/\s+/g,'').toLowerCase();
const cm=m=>{const c=(m&&m.cid&&cHas())?CC.mem.find(x=>x.cid===m.cid)||null:null;if(!c)return c;const r=sumRem(m);return r==null||r===+c.rem?c:Object.assign({},c,{rem:r})};
function cDec(t){try{let x=String(t).replace(/[\s\u200B-\u200D\uFEFF\u00A0]/g,'');const k=x.match(/NBF1[.·]?([A-Za-z0-9+\/_=-]+)/i);x=(k?k[1]:x).replace(/-/g,'+').replace(/_/g,'/').replace(/=+$/,'');while(x.length%4)x+='=';return JSON.parse(decodeURIComponent(escape(atob(x))))}catch(e){return null}}
// 센터 앱과 같은 계산식으로 남은 횟수를 구해요
function cSnap(D0){const P=D0.passes||[],L=D0.lessons||[],M=D0.members||[];
  const mem=M.map(m=>{const ps=P.filter(p=>(p.mids||[]).includes(m.id));
    const b=ps.filter(p=>m.baseRemain==null||!p.hist).reduce((a,p)=>a+(+p.count||0),0);
    const done=L.filter(l=>l.state==='done'&&(l.mids||[]).includes(m.id)&&l.date>=(m.baseDate||'0000')).length;
    const lim=shiftDay(today(),-28),d28=L.filter(l=>l.state==='done'&&(l.mids||[]).includes(m.id)&&l.date>=lim).length;
    return{cid:m.id,nbid:String(m.nbid||''),end:String(m.end||''),lp:ps.map(p=>String(p.date||'')).sort().pop()||'',d28,name:String(m.name||''),st:m.status||'',hd:(Array.isArray(m.holds)?m.holds:[]).map(x=>({id:String(x.id||''),s:String(x.s||''),e:String(x.e||''),why:String(x.why||'')})).filter(x=>x.s),rem:(+m.baseRemain||0)+b+(+m.adj||0)-done,
      passes:ps.filter(p=>!p.hist).map(p=>({date:String(p.date||''),count:+p.count||0}))}});
  const t=today(),bk=L.filter(l=>l.state==='booked'&&l.date>=t&&l.date<=shiftDay(t,7)).map(l=>({date:l.date,start:l.start||'',cids:l.mids||[]}));
  const leads=(D0.leads||[]).map(l=>({name:String(l.name||''),st:l.status||'',prob:l.prob||'',next:l.next||'',when:l.when||''}));
  const ls=L.filter(l=>l.date>=shiftDay(t,-3)&&l.date<=shiftDay(t,14)).map(l=>({id:String(l.id),date:l.date,start:l.start||'',len:+l.len||50,state:l.state||'booked',cids:l.mids||[],kind:l.kind||'',g:l.gsrc==='gcal'?String(l.gid||''):''}));
  return{mem,bk,leads,ls}}
function shiftDay(d,n){const x=new Date(d+'T00:00:00');x.setDate(x.getDate()+n);return iso(x)}
async function cPull(quiet){if(!cOn())return false;
  try{const r=await fetch(CC.u,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({token:CC.t,action:'get'}),redirect:'follow'}).then(x=>x.json());
    if(!r||!r.ok||!r.data){if(!quiet)toast(r&&r.error==='auth'?'센터 앱 연결 코드가 달라요.':'센터 앱 내용을 못 가져왔어요.');return false}
    const s=cSnap(r.data);CC.mem=s.mem;CC.bk=s.bk;CC.leads=s.leads;CC.ls=s.ls;CC.at=Date.now();cSave();render();if(!quiet)toast(`센터 앱에서 회원 ${s.mem.length}명을 가져왔어요.`);return true}
  catch(e){if(!quiet)toast('인터넷 연결을 확인해 주세요.');return false}}
const cAge=()=>{if(!CC.at)return '';const d=new Date(CC.at);return `${d.getMonth()+1}/${d.getDate()} ${d.toTimeString().slice(0,5)}`};
// 연결 안내: 기기마다 한 번 붙여넣어요
function centerHTML(){
  if(!cOn())return `<div class="card"><div class="nm">🏢 센터 앱 연결 <span class="sub">읽기 전용</span></div><div class="note">센터 관리 앱의 회원 이름·남은 횟수를 수업노트로 가져와요. 센터 앱은 바꾸지 않고, 전화번호·결제 금액·메모는 가져오지 않아요. <b>이 기기에서 한 번</b> 연결 코드를 붙여넣어 주세요. (센터 앱 → 설정 → 동기화 → 다른 기기용 연결 코드 복사)</div>
   <input id="cn_code" placeholder="NBF1.…"><button class="btn w" style="margin-top:8px" data-act="cConnect">센터 앱 연결하기</button><div class="note" id="cnres"></div></div>`;
  const L=D.members.filter(m=>m.cid).length,mis=CC.mem?CC.mem.filter(x=>x.st!=='종료'&&!D.members.some(m=>m.cid===x.cid)).length:0;
  return `<div class="card"><div class="nm">🏢 센터 앱 연결 <span class="sub">읽기 전용</span></div><div class="bx">${CC.mem?`회원 ${CC.mem.length}명 가져옴 (${cAge()}) · 수업노트 회원 ${L}명과 연결`:'아직 가져오지 않았어요'}</div>
   ${mis?`<div class="note">센터 앱에만 있는 진행 중 회원 ${mis}명이 있어요. “회원 짝 맞추기”에서 연결하거나 추가할 수 있어요.</div>`:''}
   <div class="row"><button class="btn grow" data-act="cNow">지금 가져오기</button><button class="btn o grow" data-act="cPair">회원 짝 맞추기</button></div>
   <button class="btn d w" style="margin-top:8px" data-act="cOff">센터 앱 연결 해제</button><div class="note">앱을 열 때마다 자동으로 새로 가져와요. 센터 앱의 ‘수업 완료’ 처리와 결제 등록이 남은 횟수에 반영돼요. 연결된 회원은 이 앱에서 등록 횟수를 직접 고치지 않아요.</div></div>`}
// 짝 맞추기 화면
function pairHTML(){if(!cHas())return '<div class="note">먼저 “지금 가져오기”를 눌러 주세요.</div>';
  const C=CC.mem.slice().sort((a,b)=>(a.st==='종료')-(b.st==='종료')||a.name.localeCompare(b.name,'ko'));
  const byName={};CC.mem.forEach(x=>{(byName[cNorm(x.name)]=byName[cNorm(x.name)]||[]).push(x)});
  const used=new Set(D.members.map(m=>m.cid).filter(Boolean));
  const rows=D.members.map(m=>{let sel=m.cid||'',hint='';
    if(!sel){const c=(byName[cNorm(m.name)]||[]).filter(x=>!used.has(x.cid));if(c.length===1)sel=c[0].cid;else if(c.length>1)hint='같은 이름이 여러 명이에요. 직접 골라 주세요.'}
    return `<div class="li" style="cursor:default;flex-wrap:wrap"><div class="grow"><div class="nm">${h(m.name)}</div>${hint?`<div class="sub" style="color:#e24840">${hint}</div>`:''}</div>
     <select class="pairsel" data-id="${m.id}" style="max-width:55%"><option value="">연결 안 함</option>${C.map(x=>`<option value="${h(x.cid)}"${x.cid===sel?' selected':''}>${h(x.name)}${x.st==='종료'?' (종료)':''} · ${x.rem}회</option>`).join('')}</select></div>`}).join('');
  const only=C.filter(x=>x.st!=='종료'&&!D.members.some(m=>m.cid===x.cid)&&!(byName[cNorm(x.name)]&&D.members.some(m=>cNorm(m.name)===cNorm(x.name))));
  return `<div class="note">이름이 같으면 미리 골라 놨어요. 맞는지 확인하고 <b>저장</b>을 눌러 주세요. 연결해도 수업노트 기록은 바뀌지 않아요.</div><div class="card">${rows||'<div class="note">수업노트에 회원이 없어요.</div>'}</div><button class="btn w" data-act="cPairSave">저장</button>
   ${only.length?`<div class="card"><div class="nm">센터 앱에만 있는 진행 중 회원 <span class="sub">${only.length}명</span></div>${only.map(x=>`<div class="li" style="cursor:default"><div class="grow"><div class="nm">${h(x.name)}</div><div class="sub">남은 ${x.rem}회</div></div><button class="mini" data-act="cAdd" data-cid="${h(x.cid)}">수업노트에 추가</button></div>`).join('')}</div>`:''}`}
// 오늘 수업 예정 (수업 시작 카드에서 빠르게 고르기)
function todayLessons(){return '';if(!cHas()||!CC.bk)return '';const t=today(),L=CC.bk.filter(l=>l.date===t).sort((a,b)=>a.start.localeCompare(b.start));if(!L.length)return '';
  const items=[];L.forEach(l=>l.cids.forEach(c=>{const m=D.members.find(x=>x.cid===c),x=CC.mem.find(y=>y.cid===c);if(x)items.push(m?`<button class="mini" data-act="cPick" data-id="${m.id}">${h(l.start)} ${h(m.name)}</button><button class="mini" data-act="brief" data-id="${m.id}">⚡</button>`:`<span class="tag">${h(l.start)} ${h(x.name)} (짝 안 맞음)</span>`)}));
  return items.length?`<div class="note" style="margin-top:8px">📅 오늘 센터 앱 수업 예정 (이름=선택, ⚡=브리핑)<br>${items.join(' ')}</div>`:''}
const CENTER_ACT={
  async cConnect(){const res=$('#cnres'),o=cDec(($('#cn_code')||{}).value||'');if(!o||!o.u||!o.t){res.textContent='연결 코드를 읽지 못했어요. 센터 앱에서 “연결 코드 복사”를 다시 눌러 전체를 붙여넣어 주세요. (NBF1. 로 시작해요)';return}
    if(!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(o.u)){res.textContent='센터 앱 주소가 올바르지 않아요.';return}
    CC={u:o.u,t:o.t};cSave();res.textContent='가져오는 중…';const ok=await cPull(true);if(!ok){CC={};cSave();render();toast('연결하지 못했어요. 코드를 확인해 주세요.');return}render();toast('센터 앱과 연결됐어요. 회원 짝을 맞춰 주세요.');A.cPair()},
  cNow(){cPull(false)},
  cPair(){openM('🏢 회원 짝 맞추기',pairHTML)},
  cPairSave(){const sels=[...document.querySelectorAll('.pairsel')],pick={};let dup=false;
    sels.forEach(s=>{if(s.value){if(pick[s.value])dup=true;pick[s.value]=s.dataset.id}});
    if(dup){toast('같은 센터 회원이 두 번 연결돼 있어요. 확인해 주세요.');return}
    let n=0;sels.forEach(s=>{const m=mem(s.dataset.id);if(!m)return;if(s.value){if(m.cid!==s.value){m.cid=s.value;n++}}else if(m.cid){delete m.cid;n++}});
    save();closeM();render();toast(n?`${n}명의 연결을 저장했어요.`:'바뀐 게 없어요.')},
  cAdd(b){const x=cHas()&&CC.mem.find(y=>y.cid===b.dataset.cid);if(!x||D.members.some(m=>m.cid===x.cid))return;
    const m={id:uid(),name:x.name,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:today(),cid:x.cid};D.members.push(m);save();render();toast(`${x.name} 회원을 수업노트에 추가했어요.`)},
  cOff(){if(!confirm('센터 앱 연결을 끊을까요?\n가져온 내용은 이 기기에서 지워지고, 회원의 연결 표시는 남아요. 수업노트 기록은 그대로예요.'))return;CC={};cSave();render();toast('센터 앱 연결을 해제했어요.')},
  cPick(b){D.ui.mid=b.dataset.id;render()}
};

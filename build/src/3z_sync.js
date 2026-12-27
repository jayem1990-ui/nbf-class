/* ---------- PC·핸드폰 연동 (내 구글 Apps Script) ---------- */
const SK='nbfc_sync';
const SY=Object.assign({url:'',token:'',rev:0,hash:'',dbrev:0,dbhash:'',v:0},(()=>{try{return JSON.parse(localStorage.getItem(SK))||{}}catch(e){return{}}})());
const syncSave=()=>{try{localStorage.setItem(SK,JSON.stringify(SY))}catch(e){}};
const hsh=str=>{let x=5381;for(let i=0;i<str.length;i++)x=((x<<5)+x+str.charCodeAt(i))|0;return String(x)};
const dataJson=()=>JSON.stringify({members:D.members,sessions:D.sessions,fav:D.fav});
const dbJson=()=>D.db?JSON.stringify(D.db):'';
const syncOn=()=>!!(SY.url&&SY.token);
const syncTok=()=>((D.cfg&&D.cfg.syncToken)||SY.token);
const hhmm=()=>new Date().toTimeString().slice(0,5);
let syncTimer,syncBusy=false,syncMsg='',PEND=null;
function setSync(m){syncMsg=m;const a=$('#syn'),b=$('#syncbig');if(a)a.textContent=syncOn()?m.split(' ')[0]:'';if(b)b.textContent=m}
async function api(body){const r=await fetch(SY.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token:syncTok()},body)),redirect:'follow'});return r.json()}
const dataDirty=()=>{const has=D.members.length+D.sessions.length>0;return SY.hash?hsh(dataJson())!==SY.hash:has};
const dbDirty=()=>D.db?(SY.dbhash?hsh(dbJson())!==SY.dbhash:true):false;
/* 같은 기기에서 앱이 두 개(합친 앱 + 예전 앱·탭) 열려 있을 때: 쓰기 전에 다른 창이 적은 것을 먼저 합침.
   기준은 이 창이 마지막으로 읽거나 쓴 내용. wsq=저장 차례. 차례가 뒤진 내용(옛 내용을 든 창이 덮어쓴 것)은 '지웠다'로 보지 않고 양쪽을 다 남김 */
// wid=저장한 창. 차례가 같은데 창이 다르면 같은 순간에 갈라진 것 → 갈라지기 전(LSP)을 기준으로 합침
let LSP=null,lsNeed=false;const WID=Math.random().toString(36).slice(2,8);
function lsMerge(){let cur;try{cur=localStorage.getItem(LS)}catch(e){return false}let ch=false;
  if(cur!=null&&cur!==LSB){let r,b;try{r=JSON.parse(cur);b=JSON.parse(LSB||'{}')}catch(e){return false}if(!r||!Array.isArray(r.members)||!Array.isArray(r.sessions))return false;
    const g=o=>({members:o.members||[],sessions:o.sessions||[],fav:o.fav||{},cfg:o.cfg||{}}),old=(r.wsq||0)<(b.wsq||0),fork=!old&&!!b.wid&&(r.wsq||0)===(b.wsq||0)&&r.wid!==b.wid,x=()=>({conf:[],pick:'l'}),was=dataJson()+mgS(D.cfg)+dbJson(),B0=fork&&LSP?JSON.parse(LSP):b,o=mg3(old?undefined:g(B0),g(D),g(r),x(),[]),put=(A,N)=>{const m=new Map(A.map(e=>[e.id,e]));return N.map(n=>{const e=m.get(n.id);if(!e||e===n)return n;Object.keys(e).forEach(k=>{if(!(k in n))delete e[k]});return Object.assign(e,n)})};
    D.members=put(D.members,o.members);D.sessions=put(D.sessions,o.sessions);D.fav=o.fav;D.cfg=o.cfg;if(r.db)D.db=D.db?mg3(old?undefined:B0.db,D.db,r.db,Object.assign(x(),{db:1}),[]):r.db;
    D.wsq=Math.max(D.wsq||0,b.wsq||0,r.wsq||0);LSP=LSB;LSB=cur;if((old||fork)&&mgS([D.members,D.sessions,D.fav,D.db])!==mgS([r.members,r.sessions,r.fav,r.db]))lsNeed=true;ch=was!==dataJson()+mgS(D.cfg)+dbJson();if(ch){reindex();try{dirty()}catch(e){}}}
  try{const k=JSON.parse(localStorage.getItem(SK)||'null');if(k&&k.url===SY.url){if((k.rev||0)>(SY.rev||0)){SY.rev=k.rev;SY.hash=k.hash}if((k.dbrev||0)>(SY.dbrev||0)){SY.dbrev=k.dbrev;SY.dbhash=k.dbhash}}}catch(e){}
  return ch}
function lsPut(){const ch=lsMerge();let q=0;try{q=JSON.parse(LSB||'{}').wsq||0}catch(e){}D.wsq=Math.max(D.wsq||0,q)+1;D.wid=WID;lsNeed=false;const s=JSON.stringify(D);localStorage.setItem(LS,s);LSP=LSB;LSB=s;if(ch)lsShow()}
let lsT=0;function lsShow(){clearTimeout(lsT);lsT=setTimeout(()=>{if(mgTyping()){lsShow();return}D.ui.sid=D.sessions.some(s=>s.id===D.ui.sid)?D.ui.sid:'';const y=scrollY;render();scrollTo(0,y)},150)}
// 다른 창이 옛 내용으로 덮어썼거나 같은 순간에 갈라졌으면 합친 것을 다시 저장 (둘이 또 겹치지 않게 때를 조금 어긋나게)
addEventListener('storage',e=>{if(e.key!==LS||e.newValue==null)return;if(lsMerge())lsShow();if(lsNeed)setTimeout(()=>{if(lsNeed)save()},Math.random()*500)});
function queuePush(){if(!syncOn())return;if(!dataDirty()&&!dbDirty())return;setSync('☁ 동기화 대기');clearTimeout(syncTimer);syncTimer=setTimeout(()=>push(),3000)}
async function putKey(key,json,baseRev,force){return api({action:'put',key,baseRev,force:!!force,data:JSON.parse(json)})}
async function push(force){if(!syncOn()||syncBusy)return;if(lsMerge())lsShow();if(!force&&!dataDirty()&&!dbDirty())return;syncBusy=true;setSync('☁ 올리는 중…');let conflict=false;
  try{if(force||dataDirty()){const j=dataJson(),r=await putKey('data',j,SY.rev,force);if(r.ok){SY.rev=r.rev;SY.hash=hsh(j);mgPut('data',r.rev,j)}else if(r.conflict)conflict=true;else throw r}
    if(D.db&&(force||dbDirty())){const j=dbJson(),r=await putKey('db',j,SY.dbrev,force);if(r.ok){SY.dbrev=r.rev;SY.dbhash=hsh(j);mgPut('db',r.rev,j)}else if(r.conflict)conflict=true;else throw r}
    syncSave();if(!conflict){setSync('☁ 동기화됨 '+hhmm());setTimeout(photoSync,50)}}
  catch(e){setSync(e&&e.error==='auth'?'⚠ 토큰이 달라요':e&&e.error?'⚠ 동기화 오류':'⚠ 오프라인 — 연결되면 자동으로 올려요')}
  syncBusy=false;if(conflict)await pull()}
/* 받은·합친 내용은 버전 번호보다 먼저 저장 (그 사이 앱이 꺼져도 옛 내용이 올라가지 않게) */
function mgKeep(){const w=()=>lsPut();try{w()}catch(e){try{localStorage.removeItem('nbfc_prev');w()}catch(x){toast('저장 공간이 부족해요. 설정에서 백업 후 정리해 주세요.');throw x}}}
function takeData(r){try{localStorage.setItem('nbfc_prev',dataJson())}catch(e){}D.members=r.data.members||[];D.sessions=r.data.sessions||[];D.fav=r.data.fav||{};migrate();mgKeep();SY.rev=r.rev;SY.hash=hsh(dataJson());mgPut('data',r.rev,dataJson())}
function takeDb(r){D.db=r.data;reindex();mgKeep();SY.dbrev=r.rev;SY.dbhash=hsh(dbJson());mgPut('db',r.rev,dbJson())}
/* 두 기기에서 따로 적은 것 합치기: 마지막으로 맞춘 내용(기준)과 견줘 바뀐 쪽을 고름. 기준은 이 기기 IndexedDB(nbf_base)에만 두고 밖으로 보내지 않음.
   기준이 없거나 버전이 다르면 합치지 않고 예전처럼 물어봄. 양쪽이 같은 칸을 다르게 고친 것만 물어봄 */
const mgDbp=()=>new Promise((ok,no)=>{const q=indexedDB.open('nbf_base',1);q.onupgradeneeded=()=>q.result.createObjectStore('b');q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});
let mgQ=Promise.resolve();
function mgPut(k,rev,j){mgQ=mgQ.then(async()=>{const d=await mgDbp();await new Promise((ok,no)=>{const t=d.transaction('b','readwrite');t.objectStore('b').put({rev,j,u:hsh(SY.url)},k);t.oncomplete=ok;t.onerror=()=>no(t.error)});d.close()}).catch(()=>{});return mgQ}
async function mgGet(k,rev){try{await mgQ;const d=await mgDbp(),v=await new Promise((ok,no)=>{const q=d.transaction('b').objectStore('b').get(k);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)});d.close();return v&&v.rev===rev&&v.u===hsh(SY.url)?JSON.parse(v.j):null}catch(e){return null}}
let mgSd='';function mgSeed(k,rev,j){const t=k+rev;if(mgSd.includes(t+'|'))return;mgSd+=t+'|';mgGet(k,rev).then(v=>{if(!v&&(k==='db'?!dbDirty()&&SY.dbrev:!dataDirty()&&SY.rev)===rev)mgPut(k,rev,j)})}
let mgKt=0;['input','focusin'].forEach(k=>document.addEventListener(k,()=>{mgKt=Date.now()},true));
function mgTyping(){const a=document.activeElement;return Date.now()-mgKt<8000&&!!(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.offsetParent)}
const mgS=v=>v===undefined?'':JSON.stringify(v),mgO=v=>!!v&&typeof v==='object'&&!Array.isArray(v),mgKey=(e,db)=>mgO(e)?e.id!=null?'i'+e.id:db?e.p!=null&&e.n!=null?e.p+'|'+e.n:e.name!=null?'n'+e.name:null:null:null;
// b 기준 · l 이 기기 · r 다른 기기 · x={db,pick,conf}
function mg3(b,l,r,x,path){const B=mgS(b),L=mgS(l),R0=mgS(r);if(L===R0||R0===B)return l;if(L===B)return r;
  if(mgO(l)&&mgO(r)){const o={},bb=mgO(b)?b:{};[...new Set([...Object.keys(l),...Object.keys(r)])].forEach(k=>{const v=mg3(bb[k],l[k],r[k],x,path.concat(k));if(v!==undefined)o[k]=v});return o}
  if(Array.isArray(l)&&Array.isArray(r)){const bb=Array.isArray(b)?b:[],all=[...bb,...l,...r],uq=a=>new Set(a.map(e=>mgKey(e,x.db))).size===a.length;
    if(all.length&&all.every(e=>mgKey(e,x.db)!=null)&&uq(l)&&uq(r)&&uq(bb)){const M=a=>new Map(a.map(e=>[mgKey(e,x.db),e])),mb=M(bb),ml=M(l),mr=M(r),o=[];
      l.forEach(e=>{const k=mgKey(e,x.db);if(mr.has(k))o.push(mg3(mb.get(k),e,mr.get(k),x,path.concat(k)));else if(!mb.has(k)||mgS(mb.get(k))!==mgS(e))o.push(e)});
      r.forEach((e,i)=>{const k=mgKey(e,x.db);if(ml.has(k)||(mb.has(k)&&mgS(mb.get(k))===mgS(e)))return;const pv=i?mgKey(r[i-1],x.db):null,at=pv==null?-1:o.findIndex(y=>mgKey(y,x.db)===pv);at<0?o.push(e):o.splice(at+1,0,e)});return o}
    if(all.every(e=>!mgO(e)&&!Array.isArray(e))||path[0]==='fav'){const S=a=>new Set(a.map(mgS)),sb=S(bb),sl=S(l),sr=S(r);return l.filter(e=>!sb.has(mgS(e))||sr.has(mgS(e))).concat(r.filter(e=>!sb.has(mgS(e))&&!sl.has(mgS(e))))}}
  if(l===undefined)return r;if(r===undefined)return l;if(path[0]!=='fav'&&!x.db)x.conf.push({path,l,r});return x.pick==='r'?r:l}
function mgRun(base,r,pick){const x={conf:[],pick},l={members:D.members,sessions:D.sessions,fav:D.fav},o=mg3(base,l,{members:r.data.members||[],sessions:r.data.sessions||[],fav:r.data.fav||{}},x,[]);return {o,conf:x.conf}}
function mgApply(o,r){try{localStorage.setItem('nbfc_prev',dataJson())}catch(e){}const put=(A,N)=>{const m=new Map(A.map(e=>[e.id,e]));return N.map(n=>{const e=m.get(n.id);if(!e||e===n)return n;Object.keys(e).forEach(k=>{if(!(k in n))delete e[k]});return Object.assign(e,n)})};
  D.members=put(D.members,o.members);D.sessions=put(D.sessions,o.sessions);D.fav=o.fav;migrate();mgKeep();mgPut('data',r.rev,JSON.stringify(r.data));SY.rev=r.rev;SY.hash='merged'}
async function mgTry(r){const base=await mgGet('data',SY.rev);if(!base||!r.data||!Array.isArray(r.data.members)||!Array.isArray(r.data.sessions))return null;const m=mgRun(base,r,'l');if(m.conf.length){MGB=base;return m.conf}mgApply(m.o,r);return 'ok'}
let MGB=null;
async function mgDb(r){const base=await mgGet('db',SY.dbrev);if(!base||!r.data)return false;const o=mg3(base,D.db,r.data,{db:1,conf:[],pick:'l'},[]);D.db=o;reindex();mgKeep();mgPut('db',r.rev,JSON.stringify(r.data));SY.dbrev=r.rev;SY.dbhash='merged';return true}
const MGL={items:'운동 기록',hw:'홈 과제',ph:'사진',note:'메모',pre:'불편감 점수',p2:'불편감 점수(한 분씩)',pa2:'불편한 부위(한 분씩)',post:'수업 후 점수',pa:'불편한 부위',date:'날짜',good:'좋았던 점',say:'회원이 한 말',tnx:'다음 수업 메모',name:'이름',phone:'연락처',status:'상태',locker:'라카',holds:'홀딩',goal:'목표',memo:'메모',card:'상담카드',cond:'컨디션',rpe:'강도',wt:'체중'};
function mgTx(v){if(v==null||v==='')return '비어 있음';if(Array.isArray(v))return v.length?v.map(e=>mgO(e)&&e.n?h(e.n)+(e.kg?' '+h(e.kg)+'kg':'')+(e.reps?'×'+h(e.reps):''):'').filter(Boolean).join(', ')||v.length+'개':'비어 있음';if(mgO(v))return Object.keys(v).length+'칸';return h(String(v).slice(0,80))}
function mgDlg(r,conf){setSync('⚠ 골라 주세요');const seen=new Set(),rows=[];conf.forEach(c=>{const id=String(c.path[1]||'').slice(1),ss=c.path[0]==='sessions'&&D.sessions.find(s=>s.id===id),m=ss?mem(ss.mid):mem(id),k=c.path[2];rows.push(`<div style="padding:10px 0;border-top:1px solid var(--ln)"><b>${h(m?m.name:'회원')}${ss?' · '+md(ss.date)+' 수업':''}</b> <span class="sub">${MGL[k]||'기타'}</span><div class="sub" style="margin-top:4px">📍 이 기기: ${mgTx(c.l)}</div><div class="sub">📱 다른 기기: ${mgTx(c.r)}</div></div>`)});
  openM('같은 칸을 다르게 적었어요',()=>`<div class="card"><div class="note" style="font-size:14px">두 기기에서 따로 적은 나머지는 자동으로 합쳐요. 아래 ${conf.length}곳만 양쪽이 달라서, 어느 것을 쓸지 골라 주세요.</div>${rows.slice(0,12).join('')}${rows.length>12?`<div class="sub">그 밖에 ${rows.length-12}곳</div>`:''}</div><button class="btn w" data-act="mgPick" data-v="l">이 기기에 적은 것 쓰기</button><button class="btn o w" style="margin-top:8px" data-act="mgPick" data-v="r">다른 기기에 적은 것 쓰기</button>`)}
async function pull(){if(!syncOn()||syncBusy||PEND)return;if(lsMerge())lsShow();if(mgTyping()&&dataDirty()){clearTimeout(syncTimer);syncTimer=setTimeout(()=>pull(),4000);setSync('☁ 동기화 대기');return}setSync('☁ 확인 중…');syncBusy=true;let again=false,changed=[];
  try{const r=await api({action:'get',have:{data:SY.rev,db:SY.dbrev}});if(!r.ok){setSync('⚠ '+(r.error==='auth'?'토큰이 달라요':'동기화 오류'));syncBusy=false;return}
    const d=r.data,b=r.db;SY.v=r.v||1;
    if(b.rev===0||b.rev===SY.dbrev){if(dbDirty())again=true;else if(D.db)mgSeed('db',SY.dbrev,dbJson())}
    else if(!dbDirty()||!D.db){takeDb(b);changed.push('운동DB·루틴')}
    else if(await mgDb(b)){changed.push('운동DB·루틴 합침');again=true}
    else if(confirm('다른 기기에서 운동DB·루틴이 바뀌었어요.\n\n[확인] 다른 기기 내용 받기\n[취소] 이 기기 내용으로 덮어쓰기')){takeDb(b);changed.push('운동DB·루틴')}else{SY.dbrev=b.rev;again=true}
    if(d.rev===0||d.rev===SY.rev){if(dataDirty())again=true;else mgSeed('data',SY.rev,dataJson())}
    else if(!dataDirty()){takeData(d);changed.push(`회원 ${D.members.length}명 · 수업 ${D.sessions.length}회`)}
    else{const mg=await mgTry(d);if(mg==='ok'){again=true;changed.push('두 기기에서 적은 것을 합쳤어요')}else{PEND=d;syncBusy=false;syncSave();if(changed.length)render();(mg?mgDlg:conflictDlg)(d,mg);return}}
    syncSave();syncBusy=false;if(changed.length){D.ui.sid=D.sessions.some(s=>s.id===D.ui.sid)?D.ui.sid:'';render();toast('다른 기기의 최신 내용을 받았어요 → '+changed.join(' / '))}
    if(again)await push();else setSync('☁ 동기화됨 '+hhmm());photoSync()}
  catch(e){syncBusy=false;setSync('⚠ 오프라인 — 연결되면 자동으로 올려요')}}
function conflictDlg(r){setSync('⚠ 두 기기 내용이 달라요');openM('두 기기의 내용이 달라요',()=>`<div class="card"><div class="note" style="font-size:14px">이 기기에만 저장된 변경이 있고, 다른 기기에서도 내용이 바뀌었어요. 어느 쪽을 쓸지 골라 주세요.</div>${kv('이 기기',`회원 ${D.members.length}명 · 수업 ${D.sessions.length}회`)}${kv('다른 기기 ('+h((r.updated||'').slice(0,16).replace('T',' '))+')',`회원 ${(r.data.members||[]).length}명 · 수업 ${(r.data.sessions||[]).length}회`)}</div><button class="btn w" data-act="syncTake">다른 기기 내용 받기</button><button class="btn o w" style="margin-top:8px" data-act="syncForce">이 기기 내용으로 덮어쓰기</button><div class="note">받기를 고르면 이 기기의 직전 내용은 한 번 되돌릴 수 있게 따로 보관해요.</div>`)}
/* 사진 동기화: 드라이브의 nbf-class-photos 폴더에 한 장씩 저장 */
const PHK='nbfc_phup',PDK='nbfc_phdel';
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const photoOn=()=>syncOn()&&SY.v>=2;
let phBusy=false,phAgain=false;
function queuePhDel(ids){if(!syncOn()||!ids.length)return;const d=lsGet(PDK,[]);ids.forEach(i=>{if(!d.includes(i))d.push(i)});lsSet(PDK,d);const u=lsGet(PHK,{});ids.forEach(i=>delete u[i]);lsSet(PHK,u)}
async function photoSync(){if(!photoOn())return;if(phBusy){phAgain=true;return}phBusy=true;let up=0,down=0,fail=false;
  try{const refs=uniq(allPh()),done=lsGet(PHK,{}),have=new Set(await IDB.keys());
    const del=lsGet(PDK,[]).filter(i=>!refs.includes(i));if(del.length){const r=await api({action:'phdel',ids:del});if(r.ok)lsSet(PDK,[])}else lsSet(PDK,[]);
    const toUp=refs.filter(i=>have.has(i)&&!done[i]),toDown=refs.filter(i=>!have.has(i)&&!phArc()[i]);
    for(const id of toUp){setSync(`☁ 사진 올리는 중 ${up+1}/${toUp.length}`);const v=await IDB.get(id);if(!v)continue;const r=await api({action:'phput',id,data:v});if(!r.ok){fail=true;break}done[id]=1;lsSet(PHK,done);up++}
    for(const id of toDown){if(fail)break;setSync(`☁ 사진 받는 중 ${down+1}/${toDown.length}`);const r=await api({action:'phget',id});if(!r.ok){fail=true;break}if(r.data){await IDB.put(id,r.data);done[id]=1;lsSet(PHK,done);down++}}
    setSync(fail?'⚠ 사진 동기화 오류 — 잠시 뒤 다시 시도해요':'☁ 동기화됨 '+hhmm());if(down){hydrate();toast('다른 기기의 사진 '+down+'장을 받았어요.')}}
  catch(e){setSync('⚠ 오프라인 — 연결되면 자동으로 올려요')}
  phBusy=false;if(phAgain){phAgain=false;photoSync()}}
const b64e=o=>'NBC1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=t=>{try{let x=String(t).replace(/[\s\u200B-\u200D\uFEFF\u00A0]/g,'');const m=x.match(/NBC1[.·]?([A-Za-z0-9+\/_=-]+)/i);x=(m?m[1]:x).replace(/-/g,'+').replace(/_/g,'/').replace(/=+$/,'');while(x.length%4)x+='=';return JSON.parse(decodeURIComponent(escape(atob(x))))}catch(e){return null}};
const newToken=()=>{const a=new Uint8Array(24);crypto.getRandomValues(a);return [...a].map(x=>'abcdefghijklmnopqrstuvwxyz0123456789'[x%36]).join('')};
const scriptText=tk=>`// 뉴바핏 수업노트 연동 스크립트 v4 (내 구글 드라이브에 데이터 파일 2개와 사진 폴더 1개를 저장하고, 내 기본 구글 캘린더의 일정을 읽고 수업노트 예약만 쓰고 지웁니다)
const TOKEN = ${JSON.stringify(tk)};
const FILES = { data: 'nbf-class-data.json', db: 'nbf-class-db.json' };
const VERSION = 4;
const CAL_TAG = '[수업노트]';
const PHOTO_FOLDER = 'nbf-class-photos';
function getFile_(k) {
  const it = DriveApp.getFilesByName(FILES[k]);
  if (it.hasNext()) return it.next();
  return DriveApp.createFile(FILES[k], JSON.stringify({ rev: 0, data: null }), 'application/json');
}
function read_(k) { return JSON.parse(getFile_(k).getBlob().getDataAsString()); }
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function folder_() {
  const it = DriveApp.getFoldersByName(PHOTO_FOLDER);
  return it.hasNext() ? it.next() : DriveApp.createFolder(PHOTO_FOLDER);
}
function okId_(id) { return /^p_[a-z0-9]{6,40}$/.test(String(id)); }
function okV_(id) { return /^v_[a-z0-9]{6,40}$/.test(String(id)); }
function photo_(req) {
  const dir = folder_();
  if (req.action === 'phput') {
    if (!okId_(req.id)) return out_({ ok: false, error: 'bad id' });
    const m = String(req.data).match(/^data:(image\\/[a-z]+);base64,(.+)$/);
    if (!m) return out_({ ok: false, error: 'bad photo' });
    const old = dir.getFilesByName(req.id + '.jpg');
    while (old.hasNext()) old.next().setTrashed(true);
    dir.createFile(Utilities.newBlob(Utilities.base64Decode(m[2]), m[1], req.id + '.jpg'));
    return out_({ ok: true });
  }
  if (req.action === 'phget') {
    if (!okId_(req.id)) return out_({ ok: false, error: 'bad id' });
    const it = dir.getFilesByName(req.id + '.jpg');
    if (!it.hasNext()) return out_({ ok: true, data: null });
    const b = it.next().getBlob();
    return out_({ ok: true, data: 'data:' + b.getContentType() + ';base64,' + Utilities.base64Encode(b.getBytes()) });
  }
  if (req.action === 'phvput') {
    if (!okV_(req.id) || !(req.i >= 0 && req.i < 200)) return out_({ ok: false, error: 'bad id' });
    const nm = req.id + '.part' + req.i, old = dir.getFilesByName(nm);
    while (old.hasNext()) old.next().setTrashed(true);
    dir.createFile(Utilities.newBlob(Utilities.base64Decode(String(req.data)), 'application/octet-stream', nm));
    return out_({ ok: true });
  }
  if (req.action === 'phvget') {
    if (!okV_(req.id) || !(req.i >= 0 && req.i < 200)) return out_({ ok: false, error: 'bad id' });
    const it = dir.getFilesByName(req.id + '.part' + req.i);
    if (!it.hasNext()) return out_({ ok: true, data: null });
    return out_({ ok: true, data: Utilities.base64Encode(it.next().getBlob().getBytes()) });
  }
  if (req.action === 'phvdel') {
    if (!okV_(req.id)) return out_({ ok: false, error: 'bad id' });
    for (let i = 0; i < 200; i++) {
      const it = dir.getFilesByName(req.id + '.part' + i);
      if (!it.hasNext()) break;
      while (it.hasNext()) it.next().setTrashed(true);
    }
    return out_({ ok: true });
  }
  if (req.action === 'phdel') {
    (req.ids || []).forEach(function (id) {
      if (!okId_(id)) return;
      const it = dir.getFilesByName(id + '.jpg');
      while (it.hasNext()) it.next().setTrashed(true);
    });
    return out_({ ok: true });
  }
  return out_({ ok: false, error: 'unknown action' });
}
function cal_(req) {
  const cal = CalendarApp.getDefaultCalendar();
  const mine = function (ev) { return ev && String(ev.getDescription() || '').indexOf(CAL_TAG) === 0; };
  if (req.action === 'calget') {
    const ev = cal.getEvents(new Date(Number(req.from)), new Date(Number(req.to))).slice(0, 500).map(function (e) {
      return { id: e.getId(), t: e.getTitle(), s: e.getStartTime().getTime(), e: e.getEndTime().getTime(), ad: e.isAllDayEvent(), app: mine(e) };
    });
    return out_({ ok: true, ev: ev });
  }
  if (req.action === 'calput') {
    const s = new Date(Number(req.s)), e = new Date(Number(req.e));
    let ev = req.id ? cal.getEventById(req.id) : null;
    if (ev && !mine(ev)) return out_({ ok: false, error: 'not mine' });
    if (ev) { ev.setTime(s, e); ev.setTitle(String(req.t)); }
    else ev = cal.createEvent(String(req.t), s, e, { description: CAL_TAG + ' ' + String(req.d || '') });
    return out_({ ok: true, id: ev.getId() });
  }
  if (req.action === 'caldel') {
    const ev = cal.getEventById(req.id);
    if (ev && mine(ev)) ev.deleteEvent();
    return out_({ ok: true });
  }
  return out_({ ok: false, error: 'unknown action' });
}
function setup() { getFile_('data'); getFile_('db'); folder_(); CalendarApp.getDefaultCalendar(); }
function doGet(e) { if (!e || !e.parameter || e.parameter.token !== TOKEN) return out_({ ok: false, error: 'auth' }); return out_({ ok: true, msg: 'ready' }); }
function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'bad request' }); }
  if (req.token !== TOKEN) return out_({ ok: false, error: 'auth' });
  if (String(req.action).indexOf('ph') === 0) return photo_(req);
  if (String(req.action).indexOf('cal') === 0) return cal_(req);
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (req.action === 'ping') return out_({ ok: true, v: VERSION });
    if (req.action === 'get') {
      const res = { ok: true, v: VERSION }, have = req.have || {};
      Object.keys(FILES).forEach(function (k) {
        const cur = read_(k);
        res[k] = { rev: cur.rev, updated: cur.updated || '' };
        if (cur.rev !== Number(have[k])) res[k].data = cur.data;
      });
      return out_(res);
    }
    if (req.action === 'put') {
      if (!FILES[req.key]) return out_({ ok: false, error: 'bad key' });
      const f = getFile_(req.key), cur = JSON.parse(f.getBlob().getDataAsString());
      if (Number(req.baseRev) !== Number(cur.rev) && !req.force) return out_({ ok: false, conflict: true, rev: cur.rev });
      const n = { rev: cur.rev + 1, updated: new Date().toISOString(), data: req.data };
      f.setContent(JSON.stringify(n));
      return out_({ ok: true, rev: n.rev });
    }
    return out_({ ok: false, error: 'unknown action' });
  } finally { lock.releaseLock(); }
}
`;
function syncHTML(){
  if(syncOn())return `<div class="card"><div class="nm">PC·핸드폰 연동</div><div class="bx" id="syncbig">${h(syncMsg||'☁ 연결됨')}</div><div class="note">수정하면 몇 초 뒤 자동으로 올라가고, 앱을 열 때마다 최신 내용을 받아와요. 인터넷이 없으면 연결될 때 올라가요. 회원 기록과 운동DB·루틴${photoOn()?'·사진':''}이 함께 맞춰져요.</div>${SY.v>=3?'':`<div class="bx y"><b>사진·구글 캘린더(📅 일정)를 쓰려면 스크립트를 한 번 업데이트해 주세요.</b> (PC에서 · 주소와 연결 코드는 그대로예요)<ol style="padding-left:18px;margin:6px 0 0;line-height:1.7"><li>아래 <b>새 스크립트 복사</b> 누르기</li><li>script.google.com → 전에 만든 수업노트 프로젝트 열기 → 기존 코드를 모두 지우고 붙여넣기 → 저장</li><li>오른쪽 위 <b>배포 → 배포 관리</b> → 연필(수정) → 버전을 <b>새 버전</b>으로 → <b>배포</b></li><li>‘권한 검토’가 뜨면 내 계정 → 허용 (캘린더 권한)</li><li>앱으로 돌아와 <b>지금 동기화</b></li></ol></div><button class="btn o w" style="margin:8px 0" data-act="syncScript">새 스크립트 복사</button>`}
   <div class="row"><button class="btn grow" data-act="syncNow">지금 동기화</button><button class="btn o grow" data-act="syncCode">다른 기기용 연결 코드 복사</button></div>${SY.v>=3?'<button class="btn o w" style="margin-top:8px" data-act="syncScript">스크립트 다시 복사</button>':''}<button class="btn d w" style="margin-top:8px" data-act="syncOff">연동 해제</button><div class="note">연결 코드에는 접속 정보가 들어 있어요. 다른 기기에 붙여넣은 뒤에는 대화방·메모에서 지워 주세요.</div></div>`;
  return `<div class="card"><div class="nm">PC·핸드폰 연동</div><div class="note">내 구글 드라이브에 기록을 저장해서 PC와 핸드폰이 같은 내용을 보게 해요. 운동DB·루틴도 여기에 보관돼서 새 기기에서는 연결만 하면 내려받아요. <b>처음 한 번만</b> 설정하면 돼요. (PC에서 하세요)</div>
   <details><summary>처음 설정하기 (PC)</summary><ol class="note" style="padding-left:20px;line-height:1.8"><li><b>① 스크립트 복사</b>를 누릅니다.</li><li>script.google.com → <b>새 프로젝트</b> → 편집기의 기존 코드를 모두 지우고 붙여넣은 뒤 저장(Ctrl+S).</li><li>위쪽 함수 선택에서 <b>setup</b> → <b>실행</b> → 권한 검토 → 계정 선택 → “고급” → “(프로젝트 이름)으로 이동” → 허용.</li><li><b>배포 → 새 배포</b> → 유형 “웹 앱” → 실행 사용자 <b>나</b>, 액세스 권한 <b>모든 사용자</b> → 배포.</li><li>나온 <b>웹 앱 URL</b>(…/exec)을 아래에 붙여넣고 <b>② 연결하기</b>.</li></ol><button class="btn o w" data-act="syncScript">① 스크립트 복사</button>${fld('웹 앱 URL','<input id="sy_url" placeholder="https://script.google.com/macros/s/…/exec">')}${fld('동기화 비밀키 (선택)','<input id="sy_key" value="'+h((D.cfg||{}).syncToken||'')+'" placeholder="비워 두면 자동으로 만든 키를 씁니다" autocomplete="off">')}<div class="note">Apps Script에도 같은 비밀키를 넣어 두면 URL이 알려져도 키 없이는 읽기·쓰기가 차단됩니다. <b>① 스크립트 복사</b>를 누르면 이 키가 스크립트에 들어가요.</div></details>
   ${fld('다른 기기에서 복사한 연결 코드 (핸드폰은 이것만 넣으면 돼요)','<input id="sy_code" placeholder="NBC1.…">')}<button class="btn w" data-act="syncConnect">② 연결하기</button><div class="note" id="syres"></div></div>`}
const SYNC_ACT={
  syncScript(){if(syncOn()){copy(scriptText(syncTok()),'스크립트를 복사했어요. script.google.com에 붙여넣으세요.');return}const k=(($('#sy_key')||{}).value||'').trim();if(k){D.cfg.syncToken=k;SY.token=k}else{if(!SY.token||D.cfg.syncToken)SY.token=newToken();D.cfg.syncToken=''}syncSave();save();copy(scriptText(SY.token),'스크립트를 복사했어요. script.google.com에 붙여넣으세요.')},
  async syncConnect(){const code=($('#sy_code')||{}).value||'',url=(($('#sy_url')||{}).value||'').trim(),res=$('#syres');const k=(($('#sy_key')||{}).value||'').trim(),hadTok=(D.cfg||{}).syncToken||'';let u=url,t=SY.token;
    if(code.trim()){const o=b64d(code);if(!o||!o.u||!o.t){res.textContent='연결 코드를 읽지 못했어요. 코드가 중간에 잘렸을 수 있어요. PC에서 “연결 코드 복사”를 다시 누르고, 받은 메시지를 길게 눌러 전체 복사한 뒤 붙여넣어 주세요. (지금 '+code.trim().length+'자)';return}u=o.u;t=o.t;D.cfg.syncToken=''}else if(k){D.cfg.syncToken=k;SY.token=k;t=k}
    if(!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(u)){res.textContent='웹 앱 URL이 올바르지 않아요. “…/exec”로 끝나는 주소를 붙여넣으세요.';return}
    if(!t){res.textContent='먼저 “① 스크립트 복사”를 눌러 스크립트를 만드세요.';return}
    SY.url=u;SY.token=t;SY.rev=0;SY.hash='';SY.dbrev=0;SY.dbhash='';lsSet(PHK,{});lsSet(PDK,[]);res.textContent='연결 확인 중…';
    try{const r=await api({action:'ping'});if(!r.ok){SY.url='';D.cfg.syncToken=hadTok;res.textContent=r.error==='auth'?'토큰이 달라요. 스크립트를 다시 복사해 붙여넣고 새로 배포했는지 확인하세요.':'연결에 실패했어요.';return}
      SY.v=r.v||1;syncSave();save();toast('연결됐어요. 동기화를 시작합니다.');render();await pull()}
    catch(e){SY.url='';res.textContent='연결에 실패했어요. 주소가 맞는지, 배포 때 “모든 사용자”를 골랐는지 확인하세요.'}},
  syncNow(){clearTimeout(syncTimer);PEND=null;pull().then(()=>{if(MODAL==null&&D.ui.tab==='set')render()})},
  syncCode(){copy(b64e({u:SY.url,t:SY.token}),'연결 코드를 복사했어요. 다른 기기 설정의 “연결 코드”에 붙여넣으세요.')},
  syncOff(){if(!confirm('연동을 해제할까요? 이 기기의 기록은 그대로 남고, 드라이브의 데이터 파일도 그대로 있어요.'))return;SY.url='';SY.token='';SY.rev=0;SY.hash='';SY.dbrev=0;SY.dbhash='';SY.v=0;syncSave();lsSet(PHK,{});lsSet(PDK,[]);setSync('');render()},
  syncTake(){const r=PEND;PEND=null;closeM();if(r){takeData(r);syncSave();D.ui.sid='';render();setSync('☁ 동기화됨 '+hhmm());toast('다른 기기 내용을 받았어요.')}},
  goSync(){closeM();D.ui.tab='set';D.ui.stk='sync';render();const e=$('#sy_code');if(e)e.scrollIntoView({block:'center'})},
  mgPick(b){const r=PEND,B=MGB;PEND=null;MGB=null;closeM();if(!r||!B)return;mgApply(mgRun(B,r,b.dataset.v).o,r);syncSave();save();D.ui.sid=D.sessions.some(s=>s.id===D.ui.sid)?D.ui.sid:'';render();toast('고른 내용으로 합쳤어요.');push()},
  syncForce(){const r=PEND;PEND=null;closeM();if(r){SY.rev=r.rev;syncSave();push(true)}}
};
document.addEventListener('visibilitychange',()=>{if(!syncOn())return;if(document.visibilityState==='visible'){PEND=null;pull()}else{clearTimeout(syncTimer);push()}});
window.addEventListener('online',()=>{if(syncOn())pull()});

/* ---------- PC·핸드폰 연동 (내 구글 Apps Script) ---------- */
const SK='nbfc_sync';
const SY=Object.assign({url:'',token:'',rev:0,hash:'',dbrev:0,dbhash:''},(()=>{try{return JSON.parse(localStorage.getItem(SK))||{}}catch(e){return{}}})());
const syncSave=()=>{try{localStorage.setItem(SK,JSON.stringify(SY))}catch(e){}};
const hsh=str=>{let x=5381;for(let i=0;i<str.length;i++)x=((x<<5)+x+str.charCodeAt(i))|0;return String(x)};
const dataJson=()=>JSON.stringify({members:D.members,sessions:D.sessions,fav:D.fav});
const dbJson=()=>D.db?JSON.stringify(D.db):'';
const syncOn=()=>!!(SY.url&&SY.token);
const hhmm=()=>new Date().toTimeString().slice(0,5);
let syncTimer,syncBusy=false,syncMsg='',PEND=null;
function setSync(m){syncMsg=m;const a=$('#syn'),b=$('#syncbig');if(a)a.textContent=syncOn()?m.split(' ')[0]:'';if(b)b.textContent=m}
async function api(body){const r=await fetch(SY.url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({token:SY.token},body)),redirect:'follow'});return r.json()}
const dataDirty=()=>{const has=D.members.length+D.sessions.length>0;return SY.hash?hsh(dataJson())!==SY.hash:has};
const dbDirty=()=>D.db?(SY.dbhash?hsh(dbJson())!==SY.dbhash:true):false;
function queuePush(){if(!syncOn())return;if(!dataDirty()&&!dbDirty())return;setSync('☁ 동기화 대기');clearTimeout(syncTimer);syncTimer=setTimeout(()=>push(),3000)}
async function putKey(key,json,baseRev,force){return api({action:'put',key,baseRev,force:!!force,data:JSON.parse(json)})}
async function push(force){if(!syncOn()||syncBusy)return;if(!force&&!dataDirty()&&!dbDirty())return;syncBusy=true;setSync('☁ 올리는 중…');let conflict=false;
  try{if(force||dataDirty()){const j=dataJson(),r=await putKey('data',j,SY.rev,force);if(r.ok){SY.rev=r.rev;SY.hash=hsh(j)}else if(r.conflict)conflict=true;else throw r}
    if(D.db&&(force||dbDirty())){const j=dbJson(),r=await putKey('db',j,SY.dbrev,force);if(r.ok){SY.dbrev=r.rev;SY.dbhash=hsh(j)}else if(r.conflict)conflict=true;else throw r}
    syncSave();if(!conflict)setSync('☁ 동기화됨 '+hhmm())}
  catch(e){setSync(e&&e.error==='auth'?'⚠ 토큰이 달라요':e&&e.error?'⚠ 동기화 오류':'⚠ 오프라인 — 연결되면 자동으로 올려요')}
  syncBusy=false;if(conflict)await pull()}
function takeData(r){try{localStorage.setItem('nbfc_prev',dataJson())}catch(e){}D.members=r.data.members||[];D.sessions=r.data.sessions||[];D.fav=r.data.fav||{};migrate();SY.rev=r.rev;SY.hash=hsh(dataJson())}
function takeDb(r){D.db=r.data;reindex();SY.dbrev=r.rev;SY.dbhash=hsh(dbJson())}
async function pull(){if(!syncOn()||syncBusy||PEND)return;setSync('☁ 확인 중…');syncBusy=true;let again=false,changed=[];
  try{const r=await api({action:'get',have:{data:SY.rev,db:SY.dbrev}});if(!r.ok){setSync('⚠ '+(r.error==='auth'?'토큰이 달라요':'동기화 오류'));syncBusy=false;return}
    const d=r.data,b=r.db;
    if(b.rev===0||b.rev===SY.dbrev){if(dbDirty())again=true}
    else if(!dbDirty()||!D.db){takeDb(b);changed.push('운동DB·루틴')}
    else if(confirm('다른 기기에서 운동DB·루틴이 바뀌었어요.\n\n[확인] 다른 기기 내용 받기\n[취소] 이 기기 내용으로 덮어쓰기')){takeDb(b);changed.push('운동DB·루틴')}else{SY.dbrev=b.rev;again=true}
    if(d.rev===0||d.rev===SY.rev){if(dataDirty())again=true}
    else if(!dataDirty()){takeData(d);changed.push(`회원 ${D.members.length}명 · 수업 ${D.sessions.length}회`)}
    else{PEND=d;syncBusy=false;syncSave();if(changed.length)render();conflictDlg(d);return}
    syncSave();syncBusy=false;if(changed.length){D.ui.sid=D.sessions.some(s=>s.id===D.ui.sid)?D.ui.sid:'';render();toast('다른 기기의 최신 내용을 받았어요 → '+changed.join(' / '))}
    if(again)await push();else setSync('☁ 동기화됨 '+hhmm())}
  catch(e){syncBusy=false;setSync('⚠ 오프라인 — 연결되면 자동으로 올려요')}}
function conflictDlg(r){setSync('⚠ 두 기기 내용이 달라요');openM('두 기기의 내용이 달라요',()=>`<div class="card"><div class="note" style="font-size:14px">이 기기에만 저장된 변경이 있고, 다른 기기에서도 내용이 바뀌었어요. 어느 쪽을 쓸지 골라 주세요.</div>${kv('이 기기',`회원 ${D.members.length}명 · 수업 ${D.sessions.length}회`)}${kv('다른 기기 ('+h((r.updated||'').slice(0,16).replace('T',' '))+')',`회원 ${(r.data.members||[]).length}명 · 수업 ${(r.data.sessions||[]).length}회`)}</div><button class="btn w" data-act="syncTake">다른 기기 내용 받기</button><button class="btn o w" style="margin-top:8px" data-act="syncForce">이 기기 내용으로 덮어쓰기</button><div class="note">받기를 고르면 이 기기의 직전 내용은 한 번 되돌릴 수 있게 따로 보관해요.</div>`)}
const b64e=o=>'NBC1.'+btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const b64d=t=>{try{let x=String(t).replace(/[\s\u200B-\u200D\uFEFF\u00A0]/g,'');const m=x.match(/NBC1[.·]?([A-Za-z0-9+\/_=-]+)/i);x=(m?m[1]:x).replace(/-/g,'+').replace(/_/g,'/').replace(/=+$/,'');while(x.length%4)x+='=';return JSON.parse(decodeURIComponent(escape(atob(x))))}catch(e){return null}};
const newToken=()=>{const a=new Uint8Array(24);crypto.getRandomValues(a);return [...a].map(x=>'abcdefghijklmnopqrstuvwxyz0123456789'[x%36]).join('')};
const scriptText=tk=>`// 뉴바핏 수업노트 연동 스크립트 (내 구글 드라이브에 데이터 파일 2개를 저장합니다)
const TOKEN = ${JSON.stringify(tk)};
const FILES = { data: 'nbf-class-data.json', db: 'nbf-class-db.json' };
function getFile_(k) {
  const it = DriveApp.getFilesByName(FILES[k]);
  if (it.hasNext()) return it.next();
  return DriveApp.createFile(FILES[k], JSON.stringify({ rev: 0, data: null }), 'application/json');
}
function read_(k) { return JSON.parse(getFile_(k).getBlob().getDataAsString()); }
function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
function setup() { getFile_('data'); getFile_('db'); }
function doGet() { return out_({ ok: true, msg: 'ready' }); }
function doPost(e) {
  let req;
  try { req = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'bad request' }); }
  if (req.token !== TOKEN) return out_({ ok: false, error: 'auth' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    if (req.action === 'ping') return out_({ ok: true });
    if (req.action === 'get') {
      const res = { ok: true }, have = req.have || {};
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
  if(syncOn())return `<div class="card"><div class="nm">PC·핸드폰 연동</div><div class="bx" id="syncbig">${h(syncMsg||'☁ 연결됨')}</div><div class="note">수정하면 몇 초 뒤 자동으로 올라가고, 앱을 열 때마다 최신 내용을 받아와요. 인터넷이 없으면 연결될 때 올라가요. 회원 기록과 운동DB·루틴이 함께 맞춰지고, 사진은 찍은 기기에만 남아요.</div>
   <div class="row"><button class="btn grow" data-act="syncNow">지금 동기화</button><button class="btn o grow" data-act="syncCode">다른 기기용 연결 코드 복사</button></div><button class="btn d w" style="margin-top:8px" data-act="syncOff">연동 해제</button><div class="note">연결 코드에는 접속 정보가 들어 있어요. 다른 기기에 붙여넣은 뒤에는 대화방·메모에서 지워 주세요.</div></div>`;
  return `<div class="card"><div class="nm">PC·핸드폰 연동</div><div class="note">내 구글 드라이브에 기록을 저장해서 PC와 핸드폰이 같은 내용을 보게 해요. 운동DB·루틴도 여기에 보관돼서 새 기기에서는 연결만 하면 내려받아요. <b>처음 한 번만</b> 설정하면 돼요. (PC에서 하세요)</div>
   <details><summary>처음 설정하기 (PC)</summary><ol class="note" style="padding-left:20px;line-height:1.8"><li><b>① 스크립트 복사</b>를 누릅니다.</li><li>script.google.com → <b>새 프로젝트</b> → 편집기의 기존 코드를 모두 지우고 붙여넣은 뒤 저장(Ctrl+S).</li><li>위쪽 함수 선택에서 <b>setup</b> → <b>실행</b> → 권한 검토 → 계정 선택 → “고급” → “(프로젝트 이름)으로 이동” → 허용.</li><li><b>배포 → 새 배포</b> → 유형 “웹 앱” → 실행 사용자 <b>나</b>, 액세스 권한 <b>모든 사용자</b> → 배포.</li><li>나온 <b>웹 앱 URL</b>(…/exec)을 아래에 붙여넣고 <b>② 연결하기</b>.</li></ol><button class="btn o w" data-act="syncScript">① 스크립트 복사</button>${fld('웹 앱 URL','<input id="sy_url" placeholder="https://script.google.com/macros/s/…/exec">')}</details>
   ${fld('다른 기기에서 복사한 연결 코드 (핸드폰은 이것만 넣으면 돼요)','<input id="sy_code" placeholder="NBC1.…">')}<button class="btn w" data-act="syncConnect">② 연결하기</button><div class="note" id="syres"></div></div>`}
const SYNC_ACT={
  syncScript(){if(!SY.token){SY.token=newToken();syncSave()}copy(scriptText(SY.token),'스크립트를 복사했어요. script.google.com에 붙여넣으세요.')},
  async syncConnect(){const code=($('#sy_code')||{}).value||'',url=(($('#sy_url')||{}).value||'').trim(),res=$('#syres');let u=url,t=SY.token;
    if(code.trim()){const o=b64d(code);if(!o||!o.u||!o.t){res.textContent='연결 코드를 읽지 못했어요. 코드가 중간에 잘렸을 수 있어요. PC에서 “연결 코드 복사”를 다시 누르고, 받은 메시지를 길게 눌러 전체 복사한 뒤 붙여넣어 주세요. (지금 '+code.trim().length+'자)';return}u=o.u;t=o.t}
    if(!/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec/.test(u)){res.textContent='웹 앱 URL이 올바르지 않아요. “…/exec”로 끝나는 주소를 붙여넣으세요.';return}
    if(!t){res.textContent='먼저 “① 스크립트 복사”를 눌러 스크립트를 만드세요.';return}
    SY.url=u;SY.token=t;SY.rev=0;SY.hash='';SY.dbrev=0;SY.dbhash='';res.textContent='연결 확인 중…';
    try{const r=await api({action:'ping'});if(!r.ok){SY.url='';res.textContent=r.error==='auth'?'토큰이 달라요. 스크립트를 다시 복사해 붙여넣고 새로 배포했는지 확인하세요.':'연결에 실패했어요.';return}
      syncSave();toast('연결됐어요. 동기화를 시작합니다.');render();await pull()}
    catch(e){SY.url='';res.textContent='연결에 실패했어요. 주소가 맞는지, 배포 때 “모든 사용자”를 골랐는지 확인하세요.'}},
  syncNow(){clearTimeout(syncTimer);pull()},
  syncCode(){copy(b64e({u:SY.url,t:SY.token}),'연결 코드를 복사했어요. 다른 기기 설정의 “연결 코드”에 붙여넣으세요.')},
  syncOff(){if(!confirm('연동을 해제할까요? 이 기기의 기록은 그대로 남고, 드라이브의 데이터 파일도 그대로 있어요.'))return;SY.url='';SY.token='';SY.rev=0;SY.hash='';SY.dbrev=0;SY.dbhash='';syncSave();setSync('');render()},
  syncTake(){const r=PEND;PEND=null;closeM();if(r){takeData(r);syncSave();D.ui.sid='';render();setSync('☁ 동기화됨 '+hhmm());toast('다른 기기 내용을 받았어요.')}},
  syncForce(){const r=PEND;PEND=null;closeM();if(r){SY.rev=r.rev;syncSave();push(true)}}
};
document.addEventListener('visibilitychange',()=>{if(!syncOn())return;if(document.visibilityState==='visible')pull();else{clearTimeout(syncTimer);push()}});
window.addEventListener('online',()=>{if(syncOn())pull()});

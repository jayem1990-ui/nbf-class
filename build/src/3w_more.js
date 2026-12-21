/* ---------- 추가 도구: 소진 예정일 · 재평가 시점 알림 · 성과 이미지 · 백업 알림 ---------- */
// 1) 소진 예정일: 최근 4주 수업 속도(주당 횟수)로 남은 횟수가 언제 끝나는지 계산
function eta(m,r){if(r==null||r<=0)return null;const c=cm(m);let cnt;
  if(c&&c.d28!=null)cnt=c.d28;else cnt=sessAsc(m.id).filter(s=>daysSince(s.date)<=28).length;
  if(!cnt)return {none:1};const pace=cnt/4,days=Math.round(r/pace*7);return {pace,days,date:shiftDay(today(),days),cnt}}
function etaTxt(m,r){const e=eta(m,r);if(!e)return '';if(e.none)return ' · 최근 4주 수업이 없어 예정일 계산 불가';
  return ` · 최근 4주 주 ${fmt(e.pace)}회 기준 약 ${e.days<=10?e.days+'일':Math.round(e.days/7)+'주'} 뒤(${md(e.date)}) 소진 예상`}
// 2) 재평가 시점: 마지막 재평가(없으면 첫 수업) 후 4주 이상, 최근 한 달 안에 수업한 회원
function revAlert(m,o){const ss=sessAsc(m.id);if(ss.length<4||(typeof revPlanned==='function'&&revPlanned(m)))return;
  if(daysSince(ss[ss.length-1].date)>30)return;
  if(o.some(a=>a[2]===m.id&&/재평가 할 차례/.test(a[1])))return;
  const ds=((m.reval&&m.reval.cols)||[]).map(c=>c.date).filter(Boolean).sort(),base=ds.length?ds[ds.length-1]:ss[0].date,w=Math.floor(daysSince(base)/7);
  if(w>=4)o.push(['y',`🔄 ${m.name} · ${ds.length?'마지막 재평가':'첫 수업'} 후 ${w}주 지났어요 → 재평가 할 시점 (재등록 상담 근거)`,m.id])}
// 수업 정리 이미지 보냄 여부 (최근 3일 안의 마지막 수업)
function sentAlert(m,o){const l=sessOf(m.id)[0];if(!l||l.sent||l.src==='sheet'||daysSince(l.date)>3||!l.items.some(i=>i.sec==='본운동'&&i.n))return;o.push(['y',`📨 ${m.name} · ${md(l.date)} 수업 정리를 아직 안 보냈어요 (회원 메시지 → 이미지로 보내기)`,m.id])}
// 4) 백업 알림: 이 기기에서 마지막 백업 파일 받은 날 기준
const BK='nbfc_lastbk',BF='nbfc_firstseen';
function bkAlert(o){if(!D.sessions.length)return;let t=+localStorage.getItem(BK)||0;
  if(!t){t=+localStorage.getItem(BF)||0;if(!t){try{localStorage.setItem(BF,String(Date.now()))}catch(e){}return}}
  const d=Math.floor((Date.now()-t)/864e5);if(d>=7)o.push(['y',`💾 ${+localStorage.getItem(BK)?'마지막 백업 후':'백업 파일을 받은 적 없이'} ${d}일 지났어요 → 설정 탭에서 “백업 파일 받기”`,''])}
// 3) 재등록 상담용 성과 이미지 (카톡으로 보내는 한 장)
function wrapLines(c,t,w){const out=[];String(t==null?'':t).split('\n').forEach(par=>{let line='';const put=tk=>{if(c.measureText(line+tk).width<=w||!line.trim()){if(c.measureText(line+tk).width>w){for(const ch of tk){if(c.measureText(line+ch).width>w&&line){out.push(line.trimEnd());line=ch.trimStart()}else line+=ch}}else line+=tk}else{out.push(line.trimEnd());line='';put(tk.trimStart())}};
  (par.match(/\S+\s*|\s+/g)||['']).reduce((a,t)=>{if(a.length&&/^[·×→+\-]\s*$/.test(a[a.length-1]))a[a.length-1]+=t;else a.push(t);return a},[]).forEach(put);out.push(line.trimEnd())});return out}
function wrapTxt(c,t,x,y,w,lh){let yy=y;const L=wrapLines(c,t,w);if(L.length===1&&!L[0])return yy;L.forEach(l=>{c.fillText(l,x,yy);yy+=lh});return yy}
function drawCover(c,im,x,y,w,h){const r=Math.max(w/im.width,h/im.height),sw=w/r,sh=h/r;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h);c.restore();if(im._cap){c.save();c.font='bold 30px sans-serif';const tw=Math.min(w-20,c.measureText(im._cap).width+28);c.fillStyle='#000a';c.fillRect(x+10,y+h-58,tw,46);c.fillStyle='#fff';c.fillText(im._cap,x+24,y+h-24,tw-28);c.restore()}}
function drawPair(c,y,pair){c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('자세 사진 변화',70,y);y+=30;[[pair.a,pair.la,60],[pair.b,pair.lb,550]].forEach(p=>{c.fillStyle='#53707f';c.fillRect(p[2],y,470,52);c.fillStyle='#fff';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText(p[1],p[2]+235,y+36);c.textAlign='left';drawCover(c,p[0],p[2],y+52,470,560);if(G&&G.guide)drawGuide(c,p[2],y+52,470,560,G.guide)});return y+632}
// 사진 목록(상담카드·재평가·수업 사진) — 올린 시각 순
const phT=id=>{const n=parseInt(String(id).slice(2,-4),36);return isFinite(n)&&n>1e12?n:0};
function mPhotos(m){const L=[],ph=m.ph||{card:[],rv:[]};
  (ph.card||[]).forEach(id=>{const t=phT(id);L.push({id,t,lab:(t?iso(new Date(t)).replace(/-/g,'.')+' · ':'')+'상담카드'})});
  (ph.rv||[]).forEach(id=>{const t=phT(id);L.push({id,t,lab:(t?iso(new Date(t)).replace(/-/g,'.')+' · ':'')+'재평가'})});
  sessAsc(m.id).forEach(s=>(s.ph||[]).forEach(id=>L.push({id,t:new Date(s.date+'T12:00:00').getTime(),lab:s.date.replace(/-/g,'.')+' · 수업'})));
  return L.sort((a,b)=>a.t-b.t)}
const loadImg=src=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=src});
async function pairOf(a,b){const [x,y]=await Promise.all([IDB.get(a.id),IDB.get(b.id)]);if(!x||!y)return null;const [ia,ib]=await Promise.all([loadImg(x),loadImg(y)]);return{a:ia,b:ib,la:'BEFORE · '+a.lab.split(' · ')[0],lb:'AFTER · '+b.lab.split(' · ')[0]}}
const consentNo=m=>cf(m).cons==='아니오';
let REPIMG=null,G=null,REPST=null;
const scol=sec=>sec==='웜업'?'#e8a33d':sec==='본운동'?'#53707f':sec==='쿨다운'?'#6aa17a':sec==='다음'?'#7a6bb5':'#e24840';
const IMGSECS=['웜업','본운동','쿨다운','홈과제'];
// 시트의 '회원 전달용' 표와 같은 행 만들기 (구간 · 운동 · 처방 · 이렇게 해보세요)
function rowsOf(items,secs,kgShow){return items.filter(i=>i.n).map(i=>{const e=exOf(i.p,i.n),sec=i.s||i.sec;let rx=prescMember({n:i.n,set:i.set,reps:i.reps,sec:i.s?i.sec:i.t});
  if(kgShow&&sec==='본운동'&&String(i.kg||'').trim()!==''){const k=String(i.kg).trim();rx+=' · '+k+(/\d$/.test(k)?'kg':'')}return{sec,n:i.n.replace(/\+/g,' → '),rx,cue:i.cue||(e?e.c:'')||''}}).filter(r=>!secs||secs[r.sec]!==false)}
const sessRows=(s,secs)=>rowsOf(s.items.concat((s.hw||[]).filter(x=>x.n).map(x=>Object.assign({sec:'홈과제'},x))),secs,true);
const nextRows=(name,secs)=>{const r=DB().routines.find(x=>x.name===name);return r?rowsOf(r.items,secs,false):[]};
function drawTable(c,y,title,rows,o){o=o||{};c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText(title,70,y);y+=24;
  const big=o.big,X=big?[60,190,640]:[60,160,430,720,1020],H=big?['구간','운동','처방']:['구간','운동','처방','이렇게 해보세요'];
  c.fillStyle='#53707f';c.fillRect(60,y,960,60);c.fillStyle='#fff';c.font='bold '+(big?30:26)+'px sans-serif';H.forEach((t,i)=>c.fillText(t,X[i]+12,y+41));y+=60;
  const wN=(t,w,font)=>{c.font=font;return Math.max(1,wrapLines(c,t,w).length)};
  const fs=big?{n:'bold 36px sans-serif',r:'34px sans-serif',s:'bold 28px sans-serif',lh:48}:{n:'bold 27px sans-serif',r:'26px sans-serif',s:'bold 25px sans-serif',c:'24px sans-serif',lh:36};
  const wn=big?X[2]-X[1]-300-24:X[2]-X[1]-24,wr=big?356:X[3]-X[2]-24,wc=big?0:X[4]-X[3]-24;
  rows.forEach((r,k)=>{const nl=Math.max(wN(r.n,big?420:wn,fs.n),wN(r.rx,wr,fs.r),big?1:wN(r.cue,wc,fs.c),1),rh=Math.max(big?96:70,nl*fs.lh+28);
    c.fillStyle=k%2?'#faf9f6':'#fff';c.fillRect(60,y,960,rh);c.fillStyle=scol(r.sec);c.fillRect(60,y,8,rh);
    c.fillStyle=scol(r.sec);c.font=fs.s;c.fillText(r.sec,X[0]+18,y+(big?58:44));
    c.fillStyle='#222';c.font=fs.n;wrapTxt(c,r.n,X[1]+12,y+(big?58:42),big?420:wn,fs.lh);
    if(big){c.fillStyle='#53707f';c.font=fs.r;wrapTxt(c,r.rx,X[2]+12,y+58,wr,fs.lh)}
    else{c.fillStyle='#53707f';c.font=fs.r;wrapTxt(c,r.rx,X[2]+12,y+42,wr,fs.lh);c.fillStyle='#555';c.font=fs.c;wrapTxt(c,r.cue,X[3]+12,y+42,wc,fs.lh)}
    y+=rh});
  if(!rows.length){c.fillStyle='#666';c.font='30px sans-serif';c.fillText('(표시할 운동이 없어요)',90,y+50);y+=80}
  return y+20}
function drawSum(c,y,m){const P=report(m),rows=[];
  if(P.p0!=null)rows.push(['통증 NRS (처음 3회 → 최근 3회)',`${fmt(P.p0)} → ${fmt(P.p1)}`,P.pd>0]);
  if(P.v0!=null)rows.push(['회당 운동량',`${fmt(P.v0,0)} → ${fmt(P.v1,0)}${P.vp>0?'  (+'+Math.round(P.vp*100)+'%)':''}`,P.vp>0]);
  if(P.sp!=null&&P.sp!==0)rows.push(['주요 운동 추정 근력 평균',`${P.sp>0?'+':''}${Math.round(P.sp*100)}%`,P.sp>0]);
  if(P.hw!=null)rows.push(['홈 과제 수행률',pct(P.hw),P.hw>=.7]);
  measTrend(m).forEach(t=>rows.push([t.l,`${fmt(t.a)} → ${fmt(t.b)} ${t.u}`,t.good]));
  const imp=P.imp.slice(0,5);c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('기록으로 본 변화',70,y);y+=40;
  if(!rows.length&&!imp.length){c.font='34px sans-serif';c.fillStyle='#666';y=wrapTxt(c,'아직 비교할 기록이 충분하지 않아요. 수업 기록이 쌓이면 변화가 표시돼요.',70,y+50,940,50)}
  rows.forEach(r=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,110);c.fillStyle='#555';c.font='32px sans-serif';c.fillText(r[0],90,y+75);c.textAlign='right';c.fillStyle=r[2]?'#e24840':'#222';c.font='bold 44px sans-serif';c.fillText(r[1],990,y+78);c.textAlign='left';y+=130});
  if(imp.length){y+=40;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('재평가에서 달라진 항목',70,y);y+=20;
    imp.forEach(r=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,70);c.fillStyle='#222';c.font='30px sans-serif';c.fillText(String(r.l).slice(0,16),90,y+57);c.textAlign='right';c.fillStyle='#e24840';c.font='bold 30px sans-serif';c.fillText(`${r.i} → ${r.v}`.slice(0,26),990,y+57);c.textAlign='left';y+=80})}
  return y+20}
const NOTE={sum:'수업 기록을 바탕으로 한 개인별 변화 요약이에요. 의학적 진단이나 치료 효과를 의미하지 않아요. 통증이 계속되면 의료진 상담을 권해요.',ph:'같은 자세·각도로 찍은 기록 사진이에요. 보이는 변화는 사진 조건에 따라 달라질 수 있어요.',wk:'오늘도 수고 많으셨어요. 운동 후 통증이나 불편한 느낌이 있으면 편하게 말씀해 주세요.',nx:'예정된 운동이에요. 몸 상태에 따라 강도와 구성은 달라질 수 있어요.'};
// 한 장(또는 나눠서 여러 장) 이미지 만들기
async function composeImgs(){G.secs=G.secs||{};const m=mem(G.mid),P=report(m),W=1080,s=G.wk?D.sessions.find(x=>x.id===G.wk):null;let pair=null;
  if(G.ph&&G.a&&G.b){try{pair=await pairOf(G.a,G.b)}catch(e){}}
  const wr=s?sessRows(s,G.secs):[],nr=G.nx?nextRows(G.nx,G.secs):[],per=G.big?6:9;
  const chunk=(a,n)=>{const o=[];for(let i=0;i<a.length;i+=n)o.push(a.slice(i,i+n));return o.length?o:[[]]};
  const parts=[];if(G.sum)parts.push({k:'sum'});if(G.mon)parts.push({k:'mon'});if(G.wsum)parts.push({k:'wsum'});if(pair)parts.push({k:'ph'});
  if(s){const cs=G.split?chunk(wr,per):[wr];cs.forEach((r,i)=>parts.push({k:'wk',rows:r,cont:i>0,last:i===cs.length-1}))}
  if(G.nx){const cs=G.split?chunk(nr,per):[nr];cs.forEach((r,i)=>parts.push({k:'nx',rows:r,cont:i>0}))}
  let pages;if(G.split&&parts.length>1){pages=[];let cur=[];parts.forEach(p=>{if((p.k==='sum'||p.k==='ph'||p.k==='mon'||p.k==='wsum')){cur.push(p)}else{if(cur.length){pages.push(cur);cur=[]}pages.push([p])}});if(cur.length)pages.push(cur)}else pages=[parts];
  const out=[];
  for(let pi=0;pi<pages.length;pi++){const pg=pages[pi],cv0=document.createElement('canvas');cv0.width=W;cv0.height=7000;const c=cv0.getContext('2d');
    c.fillStyle='#f4f3f0';c.fillRect(0,0,W,7000);c.fillStyle='#53707f';c.fillRect(0,0,W,300);c.fillStyle='#ffd84d';c.fillRect(0,300,W,10);c.textBaseline='alphabetic';c.fillStyle='#fff';
    const ks=pg.map(p=>p.k),ttl=ks.includes('wsum')&&!ks.includes('mon')&&!ks.includes('sum')?'주차별 변화 리포트':ks.includes('mon')?'월간 변화 리포트':ks.includes('sum')?'운동 기록 요약':(ks.includes('ph')&&!ks.includes('wk'))?'자세 사진 비교':ks.every(k=>k==='nx')?'다음 수업 예고':'수업 정리';
    c.font='bold 40px sans-serif';c.fillText(CENTER+' '+ttl,70,110);if(pages.length>1){c.textAlign='right';c.fillText(`${pi+1} / ${pages.length}`,1010,110);c.textAlign='left'}
    c.font='bold 76px sans-serif';c.fillText(m.name+' 회원님',70,215);c.font='34px sans-serif';
    const sub=ks.includes('wsum')&&!ks.includes('mon')&&!ks.includes('sum')?`최근 ${Math.min(5,weekly(m).length)}주차 · 수업 6회 = 1주차`:ks.includes('mon')?monLab(G.mon):ks.includes('sum')&&P.n?`${P.from.replace(/-/g,'.')} ~ ${P.to.replace(/-/g,'.')} · ${P.weeks}주 · ${P.n}회 운동`:ks.includes('wk')&&s?s.date.replace(/-/g,'.')+' 수업':ks.every(k=>k==='nx')?G.nx:today().replace(/-/g,'.');c.fillText(sub,70,268);
    let y=390;const notes=[];
    for(const p of pg){if(y>390)y+=30;
      if(p.k==='sum'){y=drawSum(c,y,m);notes.push(NOTE.sum)}
      else if(p.k==='mon'){y=drawMon(c,y,m,G.mon);notes.push(NOTE.sum)}
      else if(p.k==='wsum'){y=drawWeeks(c,y,m);notes.push(NOTE.sum,'수업 6회를 1주차로 묶어 회당 운동량으로 비교했어요.')}
      else if(p.k==='ph'){y=drawPair(c,y,pair);notes.push(NOTE.ph)}
      else if(p.k==='wk'){if(!p.cont&&G.sp&&!consentNo(m))y=await drawSess(c,y,s);y=drawTable(c,y,'오늘 진행한 운동'+(p.cont?' (이어서)':''),p.rows,{big:G.big});if(!p.cont||true){if(p.last)y=drawGood(c,y,s)}notes.push(NOTE.wk)}
      else if(p.k==='nx'){y=drawTable(c,y,'다음 수업 예고'+(p.cont?' (이어서)':''),p.rows,{big:G.big});notes.push(NOTE.nx)}}
    if(y<=390){c.fillStyle='#666';c.font='32px sans-serif';y=wrapTxt(c,'아래 버튼에서 넣을 내용을 골라 주세요.',70,y+50,940,48)}
    c.fillStyle='#888';c.font='25px sans-serif';const fy=wrapTxt(c,'※ '+[...new Set(notes.join(' ').split(/(?<=\.)\s+/).map(x=>x.trim()).filter(Boolean))].join(' '),70,y+50,940,36);
    if(fy+40>7000&&!G.split){G.split=true;G.autoSplit=true;return composeImgs()}
    const H=Math.min(7000,Math.max(700,fy+40)),cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.getContext('2d').drawImage(cv0,0,0,W,H,0,0,W,H);out.push(cv)}
  if(G.autoSplit){G.autoSplit=false;setTimeout(()=>toast('내용이 길어서 잘리지 않게 여러 장으로 나눴어요.'),300)}
  return out}
async function showImg(){const m=mem(G.mid);if(!m)return;gDone('img');const L=mPhotos(m),BP=baPhotos(m),can=BP.length>=2&&!consentNo(m);if(!can)G.ph=false;
  if(can&&!G.a){G.a=BP[0];G.b=BP[BP.length-1]}
  const cvs=await composeImgs(),ses=sessOf(m.id).slice(0,12),rts=DB().routines.map(r=>r.name),tb=(k,t)=>`<button class="btn s${G[k]?'':' o'}" data-act="gTog" data-k="${k}">${G[k]?'✔ ':''}${t}</button>`,sb=k=>`<button class="btn s${G.secs[k]===false?' o':''}" data-act="gSec" data-k="${k}">${G.secs[k]===false?'':'✔ '}${k}</button>`;
  REPIMG={name:m.name,fn:G.mon?'월간리포트':G.sum?'성과요약':(G.ph&&!G.wk&&!G.nx)?'전후사진':(G.nx&&!G.wk)?'다음수업예고':'수업정리',cvs,sid:G.wk||''};
  openM('📷 보낼 이미지 · '+m.name,()=>`${cvs.map(cv=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px;margin-bottom:8px">`).join('')}${cvs.length>1?`<div class="note">${cvs.length}장으로 나눴어요. “보내기”를 누르면 한 번에 보내져요.</div>`:''}<div class="note" style="margin-top:4px">넣을 내용 (누르면 바로 바뀌어요)</div><div class="row" style="flex-wrap:wrap">${tb('sum','성과 요약')}${can?tb('ph','전후 사진'):''}${tb('wk','오늘 운동표')}${G.wk&&(((D.sessions.find(x=>x.id===G.wk)||{}).ph||[]).length)&&!consentNo(m)?tb('sp','수업 사진'):''}${tb('mon','월간 변화')}${tb('wsum','주차별 변화')}<button class="btn s${G.nx?'':' o'}" data-act="gTog" data-k="nx">${G.nx?'✔ ':''}다음 수업 예고</button></div>${G.mon?`<div class="row" style="margin-top:8px"><button class="mini" data-act="gMon" data-d="-1">‹</button><b>${monLab(G.mon)}</b><button class="mini" data-act="gMon" data-d="1">›</button><button class="mini" data-act="monGoal">🎯 다음 달 목표${((m.monGoal||{})[G.mon])?' ✔':''}</button></div>`:''}
   ${G.wk?`<div class="fld" style="margin-top:8px"><label>어느 수업의 운동표?</label><select class="gws">${ses.map(x=>`<option value="${x.id}"${x.id===G.wk?' selected':''}>${md(x.date)} ${h(x.routine||'')}</option>`).join('')}</select></div>`:''}
   ${G.nx?`<div class="fld" style="margin-top:8px"><label>예고할 루틴</label><select class="gnx">${rts.map(n=>`<option value="${h(n)}"${n===G.nx?' selected':''}>${h(n)}</option>`).join('')}</select></div>`:''}
   ${(G.wk||G.nx)?`<div class="note" style="margin-top:8px">운동표에 넣을 구간</div><div class="row" style="flex-wrap:wrap">${IMGSECS.map(sb).join('')}</div>`:''}
   <div class="note" style="margin-top:8px">보기 방식</div><div class="row" style="flex-wrap:wrap">${tb('split','나눠서 보내기')}${tb('big','글자 크게 (설명 줄임)')}</div>
   ${can&&G.ph?`<button class="btn o w" style="margin-top:8px" data-act="gGuide">📐 ${GUIDE_LAB[G.guide||'']} (누르면 바뀌어요)</button><button class="btn o w" style="margin-top:8px" data-act="baOpen" data-id="${m.id}">전후 사진 다시 고르기</button>`:''}${!can&&L.length>=2&&consentNo(m)?'<div class="note">상담카드의 사진 촬영 동의가 “아니오”라 사진은 넣지 않았어요.</div>':''}
   <div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div>
   ${G.wk?`<button class="btn s o w" style="margin-top:8px" data-act="sentMark">📨 다른 방법으로 보냈어요 (보냄 표시)</button>`:''}<div class="note">보내기 전에 내용을 한 번 확인해 주세요. 기록된 내용만 담았어요.</div>`)}
const newG=(m,o)=>Object.assign({mid:m.id,sum:false,ph:false,wk:'',nx:'',secs:{},split:false,big:false,a:null,b:null},o);
function markSent(){const s=D.sessions.find(x=>x.id===(REPIMG||{}).sid);if(s){s.sent=today();save()}}
// 휴식 타이머 (수업 기록 화면에서만 보이는 떠 있는 버튼)
let REST={end:0,open:false,tm:null};
function restInit(){if($('#rest'))return;const st=document.createElement('style');st.textContent='#rest{position:fixed;right:12px;bottom:84px;z-index:30;display:none;flex-direction:column;align-items:flex-end;gap:6px}#rest .rp{background:#53707f;color:#fff;border:0;border-radius:22px;padding:11px 16px;font:700 15px sans-serif;box-shadow:0 2px 10px #0004}#rest.run .rp{background:#e24840}#rest .rr{display:none;background:#fff;border-radius:14px;padding:8px;box-shadow:0 2px 12px #0004;gap:6px;flex-wrap:wrap;max-width:240px;justify-content:flex-end}#rest.open .rr{display:flex}#rest .rr button{border:1px solid #53707f;background:#fff;color:#53707f;border-radius:10px;padding:9px 12px;font:700 14px sans-serif}';document.head.appendChild(st);
  const d=document.createElement('div');d.id='rest';d.innerHTML='<div class="rr"><button data-act="restGo" data-s="60">60초</button><button data-act="restGo" data-s="90">90초</button><button data-act="restGo" data-s="120">2분</button><button data-act="restGo" data-s="180">3분</button><button data-act="restGo" data-s="0">중지</button></div><button class="rp" data-act="restTog">⏱ 휴식</button>';document.body.appendChild(d)}
function restShow(){restInit();const e=$('#rest');if(!e)return;e.style.display=(D.ui.tab==='cls'&&D.ui.sid&&!MODAL)?'flex':'none'}
function restTick(){const e=$('#rest');if(!e)return;const left=Math.ceil((REST.end-Date.now())/1000),b=e.querySelector('.rp');
  if(REST.end&&left<=0){REST.end=0;clearInterval(REST.tm);e.classList.remove('run');b.textContent='⏱ 휴식';try{navigator.vibrate&&navigator.vibrate([300,150,300,150,300])}catch(x){}try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.frequency.value=880;o.connect(a.destination);o.start();setTimeout(()=>o.stop(),500)}catch(x){}toast('휴식 끝! 다음 세트 시작해요 💪');return}
  if(REST.end)b.textContent='⏱ '+Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
// 신규 문의 팔로업 (센터 앱 상담·문의 명단, 읽기 전용)
function leadCard(){if(!cHas()||!CC.leads||!CC.leads.length)return '';const t=today(),R=[];
  CC.leads.forEach(l=>{if(['등록 완료','거절','보류'].includes(l.st))return;let u=0,why='';
    if(l.when===t&&l.st==='체험 예약'){u=1;why='오늘 체험·상담 일정'}
    else if(l.when&&l.when>t&&l.when<=shiftDay(t,1)&&l.st==='체험 예약'){u=3;why='내일 체험·상담 (리마인드)'}
    else if(l.next&&l.next<=t){u=l.next<t?2:1;why=l.next<t?`연락 예정일 ${daysSince(l.next)|0}일 지남`:'오늘 연락 예정'}
    else if(l.st==='체험 완료'&&(!l.next)&&l.when&&daysSince(l.when)>=1){u=2;why=`체험 후 ${daysSince(l.when)|0}일 · 등록 안내 연락`}
    else if(l.st==='문의'&&!l.next){u=4;why='문의만 받고 다음 연락일이 없어요'}
    if(why)R.push({l,u,why})});
  if(!R.length)return '';R.sort((a,b)=>a.u-b.u);
  return `<div class="card"><div class="nm">📞 신규 문의 팔로업 <span class="sub">${R.length}건 · 센터 앱 기준</span></div>${R.slice(0,8).map(x=>`<div class="li" style="cursor:default"><div class="grow"><div class="nm">${h(x.l.name)} <span class="tag ${x.u<=2?'y':''}">${h(x.l.st)}</span></div><div class="sub">${h(x.why)}${x.l.prob==='높음'?' · 가능성 높음':''}</div></div></div>`).join('')}<div class="note">연락한 뒤에는 센터 앱 → 상담·문의에서 상태와 다음 연락일을 바꿔 주세요. 수업노트는 읽기만 해요.</div></div>`}
const MORE_ACT={
  repImg(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 없어요.');return}const l=sessOf(m.id)[0];G=newG(m,{sum:true,ph:true,wk:l&&l.date===today()?l.id:''});showImg()},
  gTog(b){const k=b.dataset.k;if(k==='mon'){G.mon=G.mon?'':today().slice(0,7)}else if(k==='wk'){const l=sessOf(G.mid)[0];G.wk=G.wk?'':(l?l.id:'')}else if(k==='nx'){const m=mem(G.mid),r=m&&rtRank(m)[0],l=sessOf(G.mid)[0];G.nx=G.nx?'':((r&&r.name)||(l&&l.routine)||(DB().routines[0]||{}).name||'')}else G[k]=!G[k];showImg()},
  gSec(b){const k=b.dataset.k;G.secs[k]=G.secs[k]===false?true:false;showImg()},
  sentMark(){markSent();toast('보냄으로 표시했어요.')},
  repSave(){if(!REPIMG)return;REPIMG.cvs.forEach((cv,i)=>cv.toBlob(bl=>{setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=`${REPIMG.fn}_${REPIMG.name}_${today()}${REPIMG.cvs.length>1?'_'+(i+1):''}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)},i*400)}));markSent()},
  async repShare(){if(!REPIMG)return;const fs=await Promise.all(REPIMG.cvs.map((cv,i)=>new Promise(ok=>cv.toBlob(bl=>ok(new File([bl],`${REPIMG.fn}_${REPIMG.name}${REPIMG.cvs.length>1?'_'+(i+1):''}.png`,{type:'image/png'})),'image/png'))));
    try{if(navigator.canShare&&navigator.canShare({files:fs})){await navigator.share({files:fs});markSent();return}}catch(e){if(e&&e.name==='AbortError')return}
    A.repSave();toast('이 기기에서는 바로 보내기가 안 돼서 이미지로 저장했어요.')},
  lessImg(b){const m=mem(b.dataset.id),s=D.sessions.find(x=>x.id===b.dataset.sid);if(!m||!s)return;G=newG(m,{wk:s.id,sp:!!(s.ph||[]).length&&!consentNo(m)});showImg()},
  baOpen(b){const m=mem(b.dataset.id);if(!m)return;if(consentNo(m)){toast('상담카드의 사진 촬영 동의가 “아니오”예요. 동의를 받은 뒤에 만들어 주세요.');return}
    const L0=mPhotos(m),pv=REPST&&REPST.id===m.id?REPST:null;const BI=L0.map((p,i)=>isBody(p)?i:-1).filter(i=>i>=0);REPST={id:m.id,L:L0,b:pv?pv.b:(BI.length?BI[0]:0),a:pv?pv.a:(BI.length>1?BI[BI.length-1]:Math.max(0,L0.length-1)),pick:'b'};
    openM('📸 전후 사진 고르기 · '+m.name,()=>{const L=REPST.L=mPhotos(m),R=REPST;if(R.b>=L.length)R.b=0;if(R.a>=L.length)R.a=Math.max(0,L.length-1);
      const slot=(k,t)=>`<div data-act="baSlot" data-k="${k}" style="border:3px solid ${R.pick===k?'#e24840':'transparent'};border-radius:12px;padding:3px;cursor:pointer"><label>${t}</label><div class="ph" style="aspect-ratio:3/4">${L[R[k]]?`<img data-ph="${h(L[R[k]].id)}" alt="">`:''}</div><div class="sub" style="text-align:center">${L[R[k]]?h(L[R[k]].lab):'사진 없음'}</div></div>`;
      return `<div class="grid g2">${slot('b','BEFORE')}${slot('a','AFTER')}</div><div class="note" style="margin-top:8px">아래 사진첩에서 <b>${R.pick==='b'?'BEFORE':'AFTER'}</b>로 쓸 사진을 눌러요. (위 칸을 누르면 바꿀 칸이 바뀌어요)</div>
       <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:46vh;overflow:auto">${L.map((p,i)=>`<div class="ph" data-act="baPick" data-i="${i}" style="aspect-ratio:3/4;outline:${i===R.b?'3px solid #53707f':i===R.a?'3px solid #e24840':'none'};outline-offset:-3px"><img data-ph="${h(p.id)}" alt=""><span style="position:absolute;left:0;right:0;bottom:0;background:#0007;color:#fff;font-size:11px;text-align:center;padding:2px">${h(p.lab.replace(/^\d{4}\./,''))}${i===R.b?' · B':i===R.a?' · A':''}</span></div>`).join('')||'<div class="note">아직 사진이 없어요.</div>'}</div>
       <button class="btn o w" style="margin-top:8px" data-act="phAdd" data-t="r:${m.id}">📁 사진첩·카메라에서 사진 추가</button><div class="note">추가한 사진은 이 회원의 ‘재평가 사진’으로 저장되고, 같이 동기화돼요.</div>
       ${(cf(m).cons||'')===''?'<div class="note">⚠ 상담카드에 사진 촬영·사용 동의가 기록돼 있지 않아요. 보내기 전에 회원 동의를 꼭 확인해 주세요.</div>':''}<button class="btn o w" style="margin-top:8px" data-act="baSlide">↔ 슬라이더로 겹쳐 보기 (상담용)</button><button class="btn w" style="margin-top:8px" data-act="baMake">이미지로 만들기</button>`})},
  baSlot(b){REPST.pick=b.dataset.k;render()},
  baPick(b){const R=REPST;R[R.pick]=+b.dataset.i;R.pick=R.pick==='b'?'a':'b';render()},
  async baMake(){const m=mem((REPST||{}).id);if(!m)return;const L=REPST.L,a=L[REPST.b],b=L[REPST.a];if(!a||!b){toast('BEFORE와 AFTER 사진을 골라 주세요.');return}if(a===b){toast('서로 다른 사진을 골라 주세요.');return}
    const keep=G&&G.mid===m.id?G:null,l=sessOf(m.id)[0];G=keep?Object.assign(keep,{ph:true,a,b}):newG(m,{ph:true,wk:l&&l.date===today()?l.id:'',a,b});showImg()}
};
document.addEventListener('change',e=>{const t=e.target;if(!t.classList)return;if(t.classList.contains('gws')){G.wk=t.value;showImg()}if(t.classList.contains('gnx')){G.nx=t.value;showImg()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=restTog],[data-act=restGo]');if(!b)return;const r=$('#rest');
  if(b.dataset.act==='restTog'){r.classList.toggle('open');return}
  const s=+b.dataset.s;clearInterval(REST.tm);r.classList.remove('open');if(!s){REST.end=0;r.classList.remove('run');r.querySelector('.rp').textContent='⏱ 휴식';return}
  REST.end=Date.now()+s*1000;r.classList.add('run');REST.tm=setInterval(restTick,500);restTick()});
setTimeout(()=>{restInit();new MutationObserver(restShow).observe($("#main"),{childList:true});setInterval(restShow,400);restShow()},0);

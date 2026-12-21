/* ---------- 오늘 수업 일정표 · 사진 가이드선 · 슬라이더 비교 ---------- */
const GUIDE_BG={v:'linear-gradient(to right,transparent calc(50% - 1px),rgba(255,216,77,.95) calc(50% - 1px),rgba(255,216,77,.95) calc(50% + 1px),transparent calc(50% + 1px))',
  grid:'linear-gradient(to right,transparent calc(50% - 1px),rgba(255,216,77,.95) calc(50% - 1px),rgba(255,216,77,.95) calc(50% + 1px),transparent calc(50% + 1px)),linear-gradient(to right,transparent calc(25% - .5px),rgba(255,216,77,.6) calc(25% - .5px),rgba(255,216,77,.6) calc(25% + .5px),transparent calc(25% + .5px),transparent calc(75% - .5px),rgba(255,216,77,.6) calc(75% - .5px),rgba(255,216,77,.6) calc(75% + .5px),transparent calc(75% + .5px)),linear-gradient(to bottom,transparent calc(25% - 1px),rgba(255,216,77,.8) calc(25% - 1px),rgba(255,216,77,.8) calc(25% + 1px),transparent calc(25% + 1px),transparent calc(50% - 1px),rgba(255,216,77,.8) calc(50% - 1px),rgba(255,216,77,.8) calc(50% + 1px),transparent calc(50% + 1px),transparent calc(75% - 1px),rgba(255,216,77,.8) calc(75% - 1px),rgba(255,216,77,.8) calc(75% + 1px),transparent calc(75% + 1px))'};
const GUIDE_LAB={'':'가이드선 없음',v:'세로 중심선',grid:'격자선'};
// 캔버스(보낼 이미지)에 가이드선 그리기
function drawGuide(c,x,y,w,h,mode){if(!mode)return;c.save();c.setLineDash([14,9]);c.strokeStyle='rgba(255,216,77,.95)';c.lineWidth=3;
  const V=f=>{c.beginPath();c.moveTo(x+w*f,y);c.lineTo(x+w*f,y+h);c.stroke()},Hh=f=>{c.beginPath();c.moveTo(x,y+h*f);c.lineTo(x+w,y+h*f);c.stroke()};
  V(.5);if(mode==='grid'){c.lineWidth=2;[.25,.75].forEach(V);[.25,.5,.75].forEach(Hh)}c.restore()}
// 오늘 · 내일 수업 일정 (센터 앱 예정 수업 기준)
const NEXT_DAY=n=>shiftDay(today(),n);
function schedRows(date){if(!cHas()||!CC.bk)return [];const R=[];CC.bk.filter(l=>l.date===date).sort((a,b)=>a.start.localeCompare(b.start)).forEach(l=>l.cids.forEach(c=>{const x=CC.mem.find(y=>y.cid===c);if(x)R.push({t:l.start,x,m:D.members.find(z=>z.cid===c)||null})}));return R}
function schedBadges(m){const o=[],ss=sessAsc(m.id),r=remain(m),l=ss[ss.length-1];
  if(r!=null)o.push(`<span class="tag ${r<=0?'r':r<=4?'y':''}">남은 ${r}회</span>`);
  if(parqN(m)||tg(m).c.length)o.push('<span class="tag r">⚠ 주의</span>');
  if(stgOf(m))o.push(`<span class="tag">🪜 ${h(stgOf(m).s)}</span>`);
  if((ss.length+1)%10===0)o.push('<span class="tag y">🔔 재평가</span>');
  if(l&&painD(l)>0)o.push('<span class="tag r">통증↑</span>');
  if(l&&l.hwd&&l.hwd[0]==='✕')o.push('<span class="tag y">과제 ✕</span>');
  if(l)o.push(`<span class="tag">${Math.floor(daysSince(l.date))}일 전</span>`);else o.push('<span class="tag g">첫 수업</span>');return o.join(' ')}
function scheduleCard(){
  if(!cOn())return `<div class="card"><div class="nm">📅 오늘 수업 일정</div><div class="note">설정 탭에서 센터 앱을 연결하면 오늘·내일 수업 일정이 여기에 시간순으로 나와요.</div></div>`;
  if(!cHas()||!CC.bk)return '';const T=schedRows(today()),N=schedRows(NEXT_DAY(1));
  return `<div class="card"><div class="nm">📅 오늘 수업 일정 <span class="sub">${T.length}건 · 센터 앱 기준${CC.at?' · '+cAge():''}</span></div>${T.length?T.map(r=>r.m?`<div class="li" style="cursor:default;flex-wrap:wrap"><div class="grow" data-act="memOpen" data-id="${r.m.id}" style="cursor:pointer"><div class="nm"><span class="tag" style="background:#53707f;color:#fff">${h(r.t)}</span> <u style="text-decoration-color:#bbb;text-underline-offset:3px">${h(r.m.name)}</u> <span class="sub">›</span></div><div class="sub" style="margin-top:4px">${schedBadges(r.m)}</div></div><button class="mini" data-act="brief" data-id="${r.m.id}">⚡ 브리핑</button><button class="mini" data-act="startFor" data-id="${r.m.id}">▶ 시작</button></div>`:`<div class="li" style="cursor:default"><div class="grow"><div class="nm"><span class="tag">${h(r.t)}</span> ${h(r.x.name)}</div><div class="sub">수업노트에 짝이 안 맞아요 (설정 → 회원 짝 맞추기)</div></div></div>`).join(''):'<div class="note">오늘 예정된 수업이 없어요. (센터 앱에서 완료 처리한 수업은 목록에서 빠져요)</div>'}
   ${N.length?`<div class="note" style="margin-top:8px">내일 수업 ${N.length}건: ${N.map(r=>`${h(r.t)} ${h(r.m?r.m.name:r.x.name)}${r.m?` <button class="mini" data-act="remMsg" data-id="${r.m.id}">리마인드</button>`:''}`).join(' · ')}</div>`:''}</div>`}
const PLAN_ACT={
  remMsg(b){const m=mem(b.dataset.id);if(!m)return;openM('⏰ 수업 전날 리마인드 · '+m.name,()=>{MSG=msgs(m,null).filter(x=>x[0][0]==='①');return `<div class="card"><div class="row"><div class="nm grow" style="font-size:14px">${h(MSG[0][0])}</div><button class="btn s" data-act="copyM" data-i="0">복사</button></div><pre class="msg">${h(MSG[0][1])}</pre></div><div class="note">보내기 전에 한 번 읽어 보세요.</div>`})},
  gGuide(){G.guide=G.guide===''||G.guide==null?'v':G.guide==='v'?'grid':'';showImg()},
  baSlide(){const R=REPST,L=R&&R.L;if(!L)return;const a=L[R.b],b=L[R.a];if(!a||!b||a===b){toast('BEFORE와 AFTER에 서로 다른 사진을 먼저 골라 주세요.');return}
    const im=(id,st,x)=>`<img ${x||''} data-ph="${h(id)}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;${st||''}">`;
    openM('↔ 겹쳐서 보기',()=>`<div id="bsw" style="position:relative;aspect-ratio:3/4;border-radius:12px;overflow:hidden;background:#000;touch-action:none">${im(b.id)}${im(a.id,'clip-path:inset(0 50% 0 0)','id="bsTop"')}<div id="bsG" style="position:absolute;inset:0;pointer-events:none"></div><div id="bsLine" style="position:absolute;top:0;bottom:0;left:50%;width:3px;margin-left:-1px;background:#fff;box-shadow:0 0 5px #000a;pointer-events:none"></div><span style="position:absolute;left:8px;top:8px;background:#0008;color:#fff;border-radius:6px;padding:3px 8px;font-size:13px">BEFORE ${h(a.lab.split(' · ')[0])}</span><span style="position:absolute;right:8px;top:8px;background:#0008;color:#fff;border-radius:6px;padding:3px 8px;font-size:13px">AFTER ${h(b.lab.split(' · ')[0])}</span></div>
      <input type="range" id="bsR" min="0" max="100" value="50" style="width:100%;margin-top:12px"><div class="note">사진 위를 손가락으로 좌우로 밀거나, 아래 막대를 움직여 보세요. 왼쪽이 BEFORE, 오른쪽이 AFTER예요.</div>
      <button class="btn o w" data-act="baOpen" data-id="${R.id}" style="margin-bottom:8px">← 사진 다시 고르기</button><div class="fld"><label>가이드선</label><select id="bsGs"><option value="">없음</option><option value="v">세로 중심선</option><option value="grid">격자선</option></select></div>`)}
};
function bsSet(v){v=Math.max(0,Math.min(100,v));const t=$('#bsTop'),l=$('#bsLine'),r=$('#bsR');if(!t)return;t.style.clipPath=`inset(0 ${100-v}% 0 0)`;l.style.left=v+'%';if(r)r.value=v}
document.addEventListener('input',e=>{if(e.target.id==='bsR')bsSet(+e.target.value)});
document.addEventListener('change',e=>{if(e.target.id==='bsGs'){const g=$('#bsG');if(g)g.style.background=GUIDE_BG[e.target.value]||'none'}});
{let drag=false;const at=e=>{const w=$('#bsw');if(!w)return;const r=w.getBoundingClientRect();bsSet((e.clientX-r.left)/r.width*100)};
 document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('#bsw')){drag=true;at(e)}});
 document.addEventListener('pointermove',e=>{if(drag)at(e)});document.addEventListener('pointerup',()=>{drag=false})}

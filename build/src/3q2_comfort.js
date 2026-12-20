// 편의: 글자 크기 · 수업 중 화면 꺼짐 방지 (이 기기에만 저장)
const FS_OPT=[['보통',1],['크게',1.12],['아주 크게',1.25]];
const cmf=()=>{D.cfg=D.cfg||{};return D.cfg};
function fsApply(){const f=FS_OPT[+cmf().fs||0]||FS_OPT[0];document.documentElement.style.zoom=f[1]===1?'':String(f[1])}
let WL=null;
async function wlSync(){const want=!!D.ui.sid&&cmf().wake!==false&&document.visibilityState==='visible'&&!!navigator.wakeLock;
  try{if(want&&!WL){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>{WL=null})}else if(!want&&WL){const w=WL;WL=null;await w.release()}}catch(e){WL=null}}
setInterval(wlSync,2500);document.addEventListener('visibilitychange',()=>{wlSync()});
try{fsApply()}catch(e){}
function comfortCard(){const c=cmf(),fs=+c.fs||0;
  return `<div class="card"><div class="nm">🔆 보기 편의</div><div class="note">이 기기에만 저장돼요.</div>
  <label style="margin-top:8px">글자 크기</label><div class="chips">${FS_OPT.map((o,i)=>`<button class="chip ${fs===i?'on':''}" data-act="fsSet" data-v="${i}">${o[0]}</button>`).join('')}</div>
  <label class="row" style="margin-top:12px;align-items:flex-start;font-size:14px"><input type="checkbox" data-act="wakeTog" ${c.wake===false?'':'checked'} style="width:22px;height:22px;margin-right:8px"><span class="grow">수업 기록 중에는 화면이 꺼지지 않게 하기${navigator.wakeLock?'':' <span class="sub">(이 브라우저는 지원하지 않아요)</span>'}</span></label></div>`}
const COMFORT_ACT={fsSet(b){cmf().fs=+b.dataset.v;fsApply();save();render()},wakeTog(b){cmf().wake=!!b.checked;save();wlSync()}};

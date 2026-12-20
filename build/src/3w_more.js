/* ---------- 추가 도구: 소진 예정일 · 재평가 시점 알림 · 성과 이미지 · 백업 알림 ---------- */
// 1) 소진 예정일: 최근 4주 수업 속도(주당 횟수)로 남은 횟수가 언제 끝나는지 계산
function eta(m,r){if(r==null||r<=0)return null;const c=cm(m);let cnt;
  if(c&&c.d28!=null)cnt=c.d28;else cnt=sessAsc(m.id).filter(s=>daysSince(s.date)<=28).length;
  if(!cnt)return {none:1};const pace=cnt/4,days=Math.round(r/pace*7);return {pace,days,date:shiftDay(today(),days),cnt}}
function etaTxt(m,r){const e=eta(m,r);if(!e)return '';if(e.none)return ' · 최근 4주 수업이 없어 예정일 계산 불가';
  return ` · 최근 4주 주 ${fmt(e.pace)}회 기준 약 ${e.days<=10?e.days+'일':Math.round(e.days/7)+'주'} 뒤(${md(e.date)}) 소진 예상`}
// 2) 재평가 시점: 마지막 재평가(없으면 첫 수업) 후 4주 이상, 최근 한 달 안에 수업한 회원
function revAlert(m,o){const ss=sessAsc(m.id);if(ss.length<4)return;
  if(daysSince(ss[ss.length-1].date)>30)return;
  if(o.some(a=>a[2]===m.id&&/재평가 할 차례/.test(a[1])))return;
  const ds=((m.reval&&m.reval.cols)||[]).map(c=>c.date).filter(Boolean).sort(),base=ds.length?ds[ds.length-1]:ss[0].date,w=Math.floor(daysSince(base)/7);
  if(w>=4)o.push(['y',`🔄 ${m.name} · ${ds.length?'마지막 재평가':'첫 수업'} 후 ${w}주 지났어요 → 재평가 할 시점 (재등록 상담 근거)`,m.id])}
// 4) 백업 알림: 이 기기에서 마지막 백업 파일 받은 날 기준
const BK='nbfc_lastbk',BF='nbfc_firstseen';
function bkAlert(o){if(!D.sessions.length)return;let t=+localStorage.getItem(BK)||0;
  if(!t){t=+localStorage.getItem(BF)||0;if(!t){try{localStorage.setItem(BF,String(Date.now()))}catch(e){}return}}
  const d=Math.floor((Date.now()-t)/864e5);if(d>=7)o.push(['y',`💾 ${+localStorage.getItem(BK)?'마지막 백업 후':'백업 파일을 받은 적 없이'} ${d}일 지났어요 → 설정 탭에서 “백업 파일 받기”`,''])}
// 3) 재등록 상담용 성과 이미지 (카톡으로 보내는 한 장)
function wrapTxt(c,t,x,y,w,lh){let line='',yy=y;for(const ch of String(t)){const s=line+ch;if(c.measureText(s).width>w&&line){c.fillText(line,x,yy);line=ch;yy+=lh}else line=s}if(line){c.fillText(line,x,yy);yy+=lh}return yy}
function drawCover(c,im,x,y,w,h){const r=Math.max(w/im.width,h/im.height),sw=w/r,sh=h/r;c.save();c.beginPath();c.rect(x,y,w,h);c.clip();c.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,x,y,w,h);c.restore()}
function drawPair(c,y,pair){c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('자세 사진 변화',70,y);y+=30;[[pair.a,pair.la,60],[pair.b,pair.lb,550]].forEach(p=>{c.fillStyle='#53707f';c.fillRect(p[2],y,470,52);c.fillStyle='#fff';c.font='bold 28px sans-serif';c.textAlign='center';c.fillText(p[1],p[2]+235,y+36);c.textAlign='left';drawCover(c,p[0],p[2],y+52,470,560)});return y+632}
function repCanvas(m,pair){const P=report(m),W=1080,rows=[];
  if(P.p0!=null)rows.push(['통증 NRS (처음 3회 → 최근 3회)',`${fmt(P.p0)} → ${fmt(P.p1)}`,P.pd>0]);
  if(P.v0!=null)rows.push(['회당 운동량',`${fmt(P.v0,0)} → ${fmt(P.v1,0)}${P.vp>0?'  (+'+Math.round(P.vp*100)+'%)':''}`,P.vp>0]);
  if(P.sp!=null&&P.sp!==0)rows.push(['주요 운동 추정 근력 평균',`${P.sp>0?'+':''}${Math.round(P.sp*100)}%`,P.sp>0]);
  if(P.hw!=null)rows.push(['홈 과제 수행률',pct(P.hw),P.hw>=.7]);
  const imp=P.imp.slice(0,5),H=Math.max(1000,640+rows.length*130+(imp.length?120+imp.length*80:0)+(pair?720:0)+220);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.fillStyle='#f4f3f0';c.fillRect(0,0,W,H);c.fillStyle='#53707f';c.fillRect(0,0,W,300);
  c.fillStyle='#ffd84d';c.fillRect(0,300,W,10);c.fillStyle='#fff';c.textBaseline='alphabetic';
  c.font='bold 40px sans-serif';c.fillText(CENTER+' 운동 기록 요약',70,110);
  c.font='bold 76px sans-serif';c.fillText(m.name+' 회원님',70,215);
  c.font='34px sans-serif';c.fillText(`${P.from.replace(/-/g,'.')} ~ ${P.to.replace(/-/g,'.')} · ${P.weeks}주 · ${P.n}회 운동`,70,268);
  let y=390;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('기록으로 본 변화',70,y);y+=40;
  if(!rows.length&&!imp.length){c.font='34px sans-serif';c.fillStyle='#666';y=wrapTxt(c,'아직 비교할 기록이 충분하지 않아요. 수업 기록이 쌓이면 변화가 표시돼요.',70,y+50,940,50)}
  rows.forEach(r=>{c.fillStyle='#fff';c.beginPath();c.roundRect?c.roundRect(60,y+10,960,110,22):c.rect(60,y+10,960,110);c.fill();
    c.fillStyle='#555';c.font='32px sans-serif';c.fillText(r[0],90,y+75);c.textAlign='right';c.fillStyle=r[2]?'#e24840':'#222';c.font='bold 44px sans-serif';c.fillText(r[1],990,y+78);c.textAlign='left';y+=130});
  if(imp.length){y+=40;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('재평가에서 달라진 항목',70,y);y+=20;
    imp.forEach(r=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,70);c.fillStyle='#222';c.font='30px sans-serif';c.fillText(String(r.l).slice(0,16),90,y+57);c.textAlign='right';c.fillStyle='#e24840';c.font='bold 30px sans-serif';c.fillText(`${r.i} → ${r.v}`.slice(0,26),990,y+57);c.textAlign='left';y+=80})}
  if(pair){y+=40;y=drawPair(c,y,pair)}
  c.fillStyle='#888';c.font='26px sans-serif';wrapTxt(c,'※ 수업 기록을 바탕으로 한 개인별 변화 요약이에요. 의학적 진단이나 치료 효과를 의미하지 않아요. 통증이 계속되면 의료진 상담을 권해요.',70,H-110,940,38);
  return cv}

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
let REPIMG=null,REPST=null;
function imgModal(title,cv,extra){REPIMG=Object.assign({},REPIMG,{cv});openM(title,()=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px">${extra||''}<div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div><div class="note">보내기 전에 내용을 한 번 확인해 주세요. 기록된 내용만 담았어요.</div>`)}
async function showRep(m,withPh){let pair=null;const L=mPhotos(m),can=L.length>=2&&!consentNo(m);
  if(withPh&&can){try{pair=await pairOf(L[0],L[L.length-1])}catch(e){}}
  REPIMG={name:m.name};REPST={id:m.id,withPh:!!pair};
  imgModal('📷 성과 이미지 · '+m.name,repCanvas(m,pair),can?`<button class="btn o w" style="margin-top:10px" data-act="repTog">${pair?'전후 사진 빼기':'전후 사진 넣기'}</button>`:(L.length>=2&&consentNo(m)?'<div class="note">상담카드의 사진 촬영 동의가 “아니오”라 사진은 넣지 않았어요.</div>':'<div class="note">사진이 2장 이상 있으면 전후 사진도 넣을 수 있어요.</div>'))}
// 수업 정리 이미지 (수업 후 메시지 + 홈 과제를 한 장으로)
function lessCanvas(m,s){const ex=s.items.filter(i=>i.sec==='본운동'&&i.n),hw=(s.hw||[]).filter(x=>x.n),W=1080,H=Math.max(1000,420+ex.length*84+(hw.length?140+hw.length*74:0)+260);
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#f4f3f0';c.fillRect(0,0,W,H);c.fillStyle='#53707f';c.fillRect(0,0,W,260);c.fillStyle='#ffd84d';c.fillRect(0,260,W,10);
  const d=new Date(s.date+'T00:00:00');c.fillStyle='#fff';c.font='bold 38px sans-serif';c.fillText(CENTER+' 수업 정리',70,100);c.font='bold 70px sans-serif';c.fillText(`${m.name} 회원님`,70,190);c.font='32px sans-serif';c.fillText(`${d.getMonth()+1}월 ${d.getDate()}일 수업`,70,238);
  let y=350;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('오늘 한 운동',70,y);y+=20;
  if(!ex.length){c.fillStyle='#666';c.font='32px sans-serif';c.fillText('(기록된 본운동이 없어요)',70,y+60);y+=90}
  ex.forEach(i=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,74);c.fillStyle='#222';c.font='30px sans-serif';c.fillText(i.n.replace(/\+/g,' → ').slice(0,18),90,y+58);
    const t=[String(i.kg||'').trim()!==''?i.kg+'kg':'',i.reps!==''&&i.reps!=null?i.reps+'회':'',i.set?i.set+'세트':''].filter(Boolean).join(' × ');c.textAlign='right';c.fillStyle='#53707f';c.font='bold 30px sans-serif';c.fillText(t,990,y+58);c.textAlign='left';y+=84});
  if(hw.length){y+=50;c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('🏠 홈 과제'+(s.hwf?' ('+s.hwf+')':''),70,y);y+=20;
    hw.forEach(x=>{c.fillStyle='#fff3c4';c.fillRect(60,y+10,960,64);c.fillStyle='#222';c.font='29px sans-serif';c.fillText(x.n.slice(0,20),90,y+52);const t=[x.set?x.set+'세트':'',x.reps?x.reps+'회':x.t?String(x.t).replace(/s$/,'')+'초':''].filter(Boolean).join(' × ');c.textAlign='right';c.font='bold 29px sans-serif';c.fillText(t,990,y+52);c.textAlign='left';y+=74})}
  c.fillStyle='#888';c.font='27px sans-serif';wrapTxt(c,'오늘도 수고 많으셨어요. 운동 후 통증이나 불편한 느낌이 있으면 편하게 말씀해 주세요.',70,H-120,940,40);return cv}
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
  repImg(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 있어야 만들 수 있어요.');return}showRep(m,true)},
  repTog(){const m=mem((REPST||{}).id);if(m)showRep(m,!REPST.withPh)},
  repSave(){if(!REPIMG)return;REPIMG.cv.toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=`${REPIMG.fn||'성과요약'}_${REPIMG.name}_${today()}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)})},
  repShare(){if(!REPIMG)return;REPIMG.cv.toBlob(async bl=>{const f=new File([bl],`${REPIMG.fn||'성과요약'}_${REPIMG.name}.png`,{type:'image/png'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
    A.repSave();toast('이 기기에서는 바로 보내기가 안 돼서 이미지로 저장했어요.')})},
  lessImg(b){const m=mem(b.dataset.id),s=D.sessions.find(x=>x.id===b.dataset.sid);if(!m||!s)return;REPIMG={name:m.name,fn:'수업정리'};imgModal('📷 수업 정리 이미지 · '+m.name,lessCanvas(m,s))},
  baOpen(b){const m=mem(b.dataset.id);if(!m)return;if(consentNo(m)){toast('상담카드의 사진 촬영 동의가 “아니오”예요. 동의를 받은 뒤에 만들어 주세요.');return}
    const L=mPhotos(m);if(L.length<2){toast('비교하려면 사진이 2장 이상 필요해요. (상담카드·재평가·수업 사진)');return}
    REPST={id:m.id,L};const opt=sel=>L.map((p,i)=>`<option value="${i}"${i===sel?' selected':''}>${h(p.lab)}</option>`).join('');
    openM('📸 전후 사진 비교 · '+m.name,()=>`<div class="grid g2"><div><label>BEFORE</label><select id="baB" class="baph">${opt(0)}</select></div><div><label>AFTER</label><select id="baA" class="baph">${opt(L.length-1)}</select></div></div><div class="grid g2" id="baPrev" style="margin-top:8px"></div>${(cf(m).cons||'')===''?'<div class="note">⚠ 상담카드에 사진 촬영·사용 동의가 기록돼 있지 않아요. 보내기 전에 회원 동의를 꼭 확인해 주세요.</div>':''}<button class="btn w" style="margin-top:8px" data-act="baMake">이미지로 만들기</button>`);baPrev()},
  async baMake(){const m=mem((REPST||{}).id);if(!m)return;const L=REPST.L,a=L[+$('#baB').value],b=L[+$('#baA').value];if(a===b){toast('서로 다른 사진을 골라 주세요.');return}
    const p=await pairOf(a,b).catch(()=>null);if(!p){toast('사진을 불러오지 못했어요. 사진이 아직 이 기기에 내려오지 않았을 수 있어요.');return}
    const W=1080,H=1000,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.fillStyle='#f4f3f0';c.fillRect(0,0,W,H);c.fillStyle='#53707f';c.fillRect(0,0,W,170);c.fillStyle='#ffd84d';c.fillRect(0,170,W,8);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText(CENTER+' 자세 사진 비교',60,70);c.font='bold 54px sans-serif';c.fillText(m.name+' 회원님',60,138);
    drawPair(c,230,p);c.fillStyle='#888';c.font='25px sans-serif';wrapTxt(c,'※ 같은 자세·각도로 찍은 기록 사진이에요. 보이는 변화는 사진 조건에 따라 달라질 수 있고 의학적 진단·치료 효과를 의미하지 않아요.',60,H-80,960,36);
    REPIMG={name:m.name,fn:'전후사진'};imgModal('📸 전후 사진 · '+m.name,cv)}
};
function baPrev(){const L=(REPST||{}).L,el=$('#baPrev');if(!el||!L)return;el.innerHTML=[$('#baB'),$('#baA')].map(s=>`<div class="ph"><img data-ph="${h(L[+s.value].id)}" alt=""></div>`).join('');hydrate()}
document.addEventListener('change',e=>{if(e.target.classList&&e.target.classList.contains('baph'))baPrev()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-act=restTog],[data-act=restGo]');if(!b)return;const r=$('#rest');
  if(b.dataset.act==='restTog'){r.classList.toggle('open');return}
  const s=+b.dataset.s;clearInterval(REST.tm);r.classList.remove('open');if(!s){REST.end=0;r.classList.remove('run');r.querySelector('.rp').textContent='⏱ 휴식';return}
  REST.end=Date.now()+s*1000;r.classList.add('run');REST.tm=setInterval(restTick,500);restTick()});
setTimeout(()=>{restInit();new MutationObserver(restShow).observe($("#main"),{childList:true});setInterval(restShow,400);restShow()},0);

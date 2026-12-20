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
let REPIMG=null;
function wrapTxt(c,t,x,y,w,lh){let line='',yy=y;for(const ch of String(t)){const s=line+ch;if(c.measureText(s).width>w&&line){c.fillText(line,x,yy);line=ch;yy+=lh}else line=s}if(line){c.fillText(line,x,yy);yy+=lh}return yy}
function repCanvas(m){const P=report(m),W=1080,rows=[];
  if(P.p0!=null)rows.push(['통증 NRS (처음 3회 → 최근 3회)',`${fmt(P.p0)} → ${fmt(P.p1)}`,P.pd>0]);
  if(P.v0!=null)rows.push(['회당 운동량',`${fmt(P.v0,0)} → ${fmt(P.v1,0)}${P.vp>0?'  (+'+Math.round(P.vp*100)+'%)':''}`,P.vp>0]);
  if(P.sp!=null&&P.sp!==0)rows.push(['주요 운동 추정 근력 평균',`${P.sp>0?'+':''}${Math.round(P.sp*100)}%`,P.sp>0]);
  if(P.hw!=null)rows.push(['홈 과제 수행률',pct(P.hw),P.hw>=.7]);
  const imp=P.imp.slice(0,5),H=Math.max(1000,640+rows.length*130+(imp.length?120+imp.length*80:0)+220);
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
  c.fillStyle='#888';c.font='26px sans-serif';wrapTxt(c,'※ 수업 기록을 바탕으로 한 개인별 변화 요약이에요. 의학적 진단이나 치료 효과를 의미하지 않아요. 통증이 계속되면 의료진 상담을 권해요.',70,H-110,940,38);
  return cv}
const MORE_ACT={
  repImg(b){const m=mem(b.dataset.id);if(!m)return;if(!sessAsc(m.id).length){toast('수업 기록이 있어야 만들 수 있어요.');return}
    const cv=repCanvas(m);REPIMG={cv,name:m.name};openM('📷 성과 이미지 · '+m.name,()=>`<img src="${cv.toDataURL('image/png')}" style="width:100%;border-radius:10px"><div class="row" style="margin-top:10px"><button class="btn grow" data-act="repShare">카톡 등으로 보내기</button><button class="btn o grow" data-act="repSave">이미지 저장</button></div><div class="note">보내기 전에 숫자를 한 번 확인해 주세요. 과장 없이 기록된 변화만 담았어요.</div>`)},
  repSave(){if(!REPIMG)return;REPIMG.cv.toBlob(bl=>{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=`성과요약_${REPIMG.name}_${today()}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)})},
  repShare(){if(!REPIMG)return;REPIMG.cv.toBlob(async bl=>{const f=new File([bl],`성과요약_${REPIMG.name}.png`,{type:'image/png'});
    try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}
    A.repSave();toast('이 기기에서는 바로 보내기가 안 돼서 이미지로 저장했어요.')})}
};

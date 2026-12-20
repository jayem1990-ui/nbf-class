// 월간 리포트 보강: 출석 도장 · 늘어난 중량 · 다음 달 목표
function monStamps(c,y,S,k){const [Y,M]=k.split('-').map(Number),dim=new Date(Y,M,0).getDate(),first=new Date(Y,M-1,1).getDay(),att=new Set(S.map(s=>+s.date.slice(8,10)));
  y+=56;c.fillStyle='#222';c.font='bold 38px sans-serif';c.fillText('📅 이번 달 출석 도장',70,y);y+=16;
  const rowsN=Math.ceil((first+dim)/7),W=960/7,H=62,hh=36+rowsN*H+16;c.fillStyle='#fff';c.fillRect(60,y+10,960,hh);
  c.textAlign='center';c.font='bold 22px sans-serif';'일월화수목금토'.split('').forEach((d,i)=>{c.fillStyle=i===0?'#e24840':'#888';c.fillText(d,60+W*i+W/2,y+42)});
  for(let d=1;d<=dim;d++){const pos=first+d-1,cx=60+W*(pos%7)+W/2,cy=y+46+H*Math.floor(pos/7)+H/2;
    if(att.has(d)){c.fillStyle='#e24840';c.beginPath();c.arc(cx,cy,24,0,7);c.fill();c.fillStyle='#fff';c.font='bold 22px sans-serif';c.fillText(d,cx,cy+8)}
    else{c.fillStyle='#bbb';c.font='22px sans-serif';c.fillText(d,cx,cy+8)}}
  c.textAlign='left';return y+hh+10}
function monGain(c,y,S,k){const by={};S.forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n)return;const kg=kgNum(i);if(!(kg>0))return;(by[i.n]=by[i.n]||[]).push({d:s.date,kg})}));
  const L=Object.keys(by).map(n=>{const a=by[n].sort((x,z)=>x.d.localeCompare(z.d)),f=a[0],l=a[a.length-1];return a.length>=2&&l.kg>f.kg?{n,f:f.kg,l:l.kg}:null}).filter(Boolean).sort((a,b)=>(b.l/b.f)-(a.l/a.f)).slice(0,3);
  if(!L.length)return y;y+=56;c.fillStyle='#222';c.font='bold 38px sans-serif';c.fillText('💪 이번 달 늘어난 중량',70,y);y+=16;
  L.forEach(g=>{c.fillStyle='#fff';c.fillRect(60,y+10,960,70);c.fillStyle='#222';c.font='28px sans-serif';c.fillText(g.n.replace(/\+/g,' → ').slice(0,18),90,y+55);c.textAlign='right';c.fillStyle='#e24840';c.font='bold 30px sans-serif';c.fillText(`${fmt(g.f)}kg → ${fmt(g.l)}kg  (+${fmt(g.l-g.f)})`,990,y+55);c.textAlign='left';y+=78});return y}
function monGoalBox(c,y,m,k){const t=((m.monGoal||{})[k]||'').trim();if(!t)return y;y+=40;c.font='30px sans-serif';const hh=lineN(c,t,880)*44+90;
  c.fillStyle='#fff8d6';c.fillRect(60,y+10,960,hh);c.fillStyle='#ffd84d';c.fillRect(60,y+10,8,hh);c.fillStyle='#222';c.font='bold 34px sans-serif';c.fillText('🎯 다음 달 목표',90,y+62);c.fillStyle='#444';c.font='30px sans-serif';wrapTxt(c,t,90,y+110,880,44);return y+hh+20}
const MON_ACT={monGoal(){const m=mem(G&&G.mid);if(!m||!G.mon)return;m.monGoal=m.monGoal||{};const v=prompt('다음 달 목표를 한두 줄로 적어 주세요. (비우면 삭제)',m.monGoal[G.mon]||'');if(v==null)return;if(v.trim())m.monGoal[G.mon]=v.trim();else delete m.monGoal[G.mon];save();showImg()}};

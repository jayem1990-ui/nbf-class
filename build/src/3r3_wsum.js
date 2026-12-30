// 주차별 변화 이미지 (시트 '주간요약'의 회원용 버전: 수업 6회 = 1주차)
function drawWeeks(c,y,m){const Wk=weekly(m);{let k=0;Wk.forEach(w=>{w.r=w.n>1?`${k+1}~${k+w.n}회`:`${k+1}회`;k+=w.n})}const L=Wk.slice(-5),mx=Math.max(1,...L.map(w=>w.avgv));
  c.fillStyle='#222';c.font='bold 40px sans-serif';c.fillText('수업 6회마다의 변화',70,y);y+=30;
  if(!L.length){c.fillStyle='#666';c.font='32px sans-serif';return wrapTxt(c,'수업 기록이 쌓이면 6회마다의 변화가 나와요.',70,y+50,940,48)+20}
  const F=L.filter(w=>w.n>=3); // 수업 3회 미만(진행 중) 주차는 첫·끝 비교에서 뺌
  if(F.length>=2){const a=F[0].avgv,b=F[F.length-1].avgv;const p=a>0?Math.round((b/a-1)*100):0;if(p>0){c.fillStyle='#fff8d6';c.fillRect(60,y+10,960,96);c.fillStyle='#ffd84d';c.fillRect(60,y+10,8,96);c.fillStyle='#222';c.font='bold 32px sans-serif';
    wrapTxt(c,`${F[0].r} → ${F[F.length-1].r} 회당 운동량 ${p>=0?'+':''}${p}%`,90,y+70,900,40);y+=116}}
  const dn=F.length>=2&&F[F.length-1].avgv<F[0].avgv;L.forEach((w,i)=>{const pv=i?L[i-1]:Wk[Wk.indexOf(w)-1],lo=dn||pv&&w.avgv<pv.avgv,pc=pv&&pv.avgv&&w.n>=3?Math.round((w.avgv/pv.avgv-1)*100):null,d=w.pre!=null&&w.post!=null&&w.post<w.pre?[w.pre,w.post]:null;
    c.fillStyle='#fff';c.fillRect(60,y+10,960,150);c.fillStyle='#222';c.font='bold 32px sans-serif';c.fillText(w.r,90,y+56);c.fillStyle='#888';c.font='24px sans-serif';c.fillText(`${w.n}회 운동${w.n<6?' (진행 중)':''}`,250,y+56);
    if(pc!=null&&pc>0){c.textAlign='right';c.fillStyle=pc>=0?'#e24840':'#53707f';c.font='bold 28px sans-serif';c.fillText(`바로 전보다(회당) ${pc>=0?'▲':'▼'} ${Math.abs(pc)}%`,990,y+56);c.textAlign='left'}
    if(lo){c.fillStyle='#555';c.font='26px sans-serif';c.fillText([w.n+'회 함께 운동했어요'].concat(d?`불편감 ${fmt(d[0])} → ${fmt(d[1])}`:[],w.hw>=.6?`과제 ${pct(w.hw)}`:[]).join('   ·   '),90,y+108);y+=166;return}
    c.fillStyle='#eee';c.fillRect(90,y+74,900,26);c.fillStyle=i===L.length-1?'#e24840':'#53707f';c.fillRect(90,y+74,Math.max(6,900*w.avgv/mx),26);
    c.fillStyle='#555';c.font='24px sans-serif';const bits=[`회당 운동량 ${fmt(w.avgv,0)}`];if(d)bits.push(`불편감 ${fmt(d[0])} → ${fmt(d[1])}`);if(w.hw>=.6)bits.push(`과제 ${pct(w.hw)}`);c.fillText(bits.join('   ·   '),90,y+136);y+=166});
  const PS=partSets(m),last=PS[PS.length-1]||{},tags=PSP.filter(p=>last[p]).map(p=>`${p} ${last[p]}`);
  if(tags.length){y+=56;c.fillStyle='#222';c.font='bold 36px sans-serif';c.fillText(`${Wk.length?Wk[Wk.length-1].r+' ':''}부위별 세트 수`,70,y);y+=16;c.fillStyle='#fff';c.font='28px sans-serif';const hh=lineN(c,tags.join('   '),880)*42+44;c.fillRect(60,y+10,960,hh);c.fillStyle='#333';wrapTxt(c,tags.join('   '),90,y+58,880,42);y+=hh+10}
  return y+20}

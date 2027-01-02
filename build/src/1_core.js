'use strict';
const DEF=/*DATA*/;
const EVD=/*EV*/;
const EV=EVD.ev,MEAS=EVD.meas;
const CENTER='뉴트럴바디핏';const cenN=()=>{try{return String(D.cfg&&D.cfg.cname||'').trim()||CENTER}catch(e){return CENTER}},cenF=()=>{const n=cenN();return n===CENTER&&!cenX()?CENTER+' PT&헬스 서산점':n};const cenG=f=>{try{return String(D.cfg&&D.cfg[f]||'').trim()}catch(e){return ''}},cenC=()=>cenG('city')||'서산',cenD=()=>cenG('dong')||cenG('city')||'예천동',cenX=()=>!!(cenG('city')||cenG('dong'));
const LS='nbfc_v1';
const SECS=['웜업','본운동','쿨다운'];
const SECI={'웜업':'🔥','본운동':'💪','쿨다운':'🧘','홈과제':'🏠'};
const PURPOSE=['통증케어','체형교정','안정성운동','근력운동','다이어트'];
const CONDS=['보통','적당','불편함','힘듬'],RPES=['1~3','3~6','6~8','8~10'],RPEMID={'1~3':2,'3~6':4.5,'6~8':7,'8~10':9};
const HWD=['✔ 완료','△ 일부','✕ 안함'],HWF=['매일','주 5회','주 3회','주 2회'];
const blank=()=>({members:[],sessions:[],fav:{},db:null,cfg:{pin:'',syncToken:''},ui:{tab:'cls'}});
let LSB=null;try{LSB=localStorage.getItem(LS)}catch(e){} // 이 창이 마지막으로 읽거나 쓴 내용
let D=(()=>{try{return Object.assign(blank(),JSON.parse(localStorage.getItem(LS)||'{}'))}catch(e){return blank()}})();
D.ui=Object.assign({tab:'cls'},D.ui||{});
let saveT;const save=()=>{clearTimeout(saveT);saveT=setTimeout(()=>{try{lsPut()}catch(e){toast('저장 공간이 부족해요. 설정에서 백업 후 정리해 주세요.')}queuePush()},150)};
let DBX=null;const DB=()=>DBX?DBX(D.db||DEF):(D.db||DEF);
const ownDb=()=>{if(!D.db){D.db=JSON.parse(JSON.stringify(DEF));D.db.asof=today()+' 앱에서 수정'}return D.db};
let EX={},EXN={};
const reindex=()=>{if(DBX)DBX(null);EX={};EXN={};DB().ex.forEach(e=>{EX[e.p+'|'+e.n]=e;if(!EXN[e.n])EXN[e.n]=e})};
reindex();
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today=()=>iso(new Date());
const num=v=>{if(v===''||v==null)return null;const n=Number(String(v).trim());return isFinite(n)?n:null};
// 엑셀이 날짜로 바꾼 무게(46181 → 6/8)는 원래 숫자로, 끝에 남은 + / 는 떼고 보여 줌 (저장된 기록은 그대로)
const kgD=v=>{const k=String(v==null?'':v).trim();if(!/^[45]\d{4}$/.test(k))return v;const d=new Date(Date.UTC(1899,11,30)+k*864e5);return (d.getUTCMonth()+1)+'/'+d.getUTCDate()};
const kgC=v=>{const k=String(kgD(v)==null?'':kgD(v)).trim();return k.replace(/^[+\/\s]+|[+\/\s]+$/g,'')};
// 푸시업은 바 높이(칸)로 적음: 단위 없이 12 이하 숫자만 있으면 칸으로 보여 줌
const kanN=(n,v)=>isExt(n)?/^\d(\/\d)?$/.test(kgC(v))&&kgC(v).split('/').every(x=>+x<=4):/푸시업/.test(String(n||''))&&!/\+/.test(n)&&/^\d{1,2}(\/\d{1,2})?$/.test(kgC(v))&&kgC(v).split('/').every(x=>+x>0&&+x<=12);
// 스미스머신 바 높이로 하는 푸시업: 숫자가 작을수록 낮아서 어려움 → 무게·운동량·1RM 계산에서 빼고 '높이'로만 비교
// 백익스텐션·힙익스텐션도 같은 방식 (0칸이 가장 낮음, 숫자만 적은 것은 4 이하만 칸으로 봄 — 그 위는 든 무게일 수 있음)
const isExt=n=>/백익스텐션|힙익스텐션/.test(String(n||''))&&!/\+|폼/.test(n);
const isBar=n=>isExt(n)||/푸시업/.test(String(n||''))&&!/\+|벽|삼두/.test(n);
const barNm=n=>isExt(n)?'높이':'바 높이';
const barV=i=>{if(!i||!isBar(i.n))return null;const a=kgC(i.kg).replace(/칸\??/g,'').split('/').map(x=>x.trim());return a.length<=2&&a.every(x=>/^\d{1,2}$/.test(x)&&(isExt(i.n)?/칸/.test(i.kg)||+x<=4:+x>0)&&+x<=12)?a.map(Number):null};
// 세트 운동(1:1): "5칸/5" → 운동마다 [이름, 종류(bar 높이·ast 도움 무게·kg), 숫자]. 값 개수가 운동 수와 다르면 null
const cmbP=i=>{const P=String(i&&i.n||'').split('+').map(x=>x.trim()).filter(Boolean),k=kgC(i&&i.kg);if(P.length<2||!k)return null;let v=null;for(const sp of ['/','+']){const a=k.split(sp).map(x=>x.trim());if(a.length===P.length&&a.every(Boolean)){v=a;break}}if(!v)return null;
  if(P.length===2&&/칸$/.test(v[1])&&!/칸/.test(v[0])&&isBar(P[0])&&!isBar(P[1]))v=[v[1],v[0]];
  return P.map((n,j)=>{const b=isBar(n)&&barV({n,kg:v[j]});if(b&&b.length===1)return {n,t:'bar',x:b[0],v:v[j]};const s=v[j].split('+').map(x=>num(x));return s.every(x=>x!=null&&x>=0)?{n,t:isAst(n)?'ast':'kg',x:s.reduce((a,b)=>a+b,0),v:v[j]}:{n,t:'',x:null,v:v[j]}})};
// 두 분 세트: "107/65, 110/57" = 첫 운동 두 분, 둘째 운동 두 분 (운동은 쉼표, 사람은 /)
const duoM=(n,v)=>{const P=String(n||'').split('+').map(x=>x.trim()).filter(Boolean),k=String(v==null?'':v);if(P.length<2||!k.includes(','))return null;const a=k.split(',').map(x=>x.trim().split('/').map(y=>y.trim()));return a.length===P.length&&a.every(x=>x.length===2)?{P,a}:null};
const kanS0=(n,v)=>/칸/.test(v)||isBar(n)&&kanN(n,v);
const cmbU=q=>q.t==='bar'?q.x+'칸':q.x>0?q.v+'kg':q.x===0?'맨몸':q.v;
const kgW=(v,n)=>{if(n&&(kanN(n,v)||isBar(n)&&/^\d+칸/.test(kgC(v))))return (isBar(n)?barNm(n)+' ':'')+kgC(v)+(/칸/.test(kgC(v))?'':'칸');if(n&&/\+/.test(n)){const dm=duoM(n,v);if(dm)return dm.a.map((x,j)=>x.some(Boolean)?kgW(x.map(y=>y||'-').join('/'),dm.P[j])||'맨몸':'').filter(Boolean).join(' · ');const q=cmbP({n,kg:v});if(q&&q.some(x=>x.t==='bar'))return q.map(cmbU).join(' / ')}const k=kgC(v);return k===''||/^0+(\.0+)?$/.test(k)?'':/^[\d.\s\/+x×*~,-]*\d$/.test(k)?k+'kg':k};
// 회원에게 보여 줄 운동: 본운동이 있으면 본운동, 없으면 릴리즈·스트레칭 등 그날 한 것 · 똑같이 두 번 적은 줄은 하나로
function sendEx(s){const A=(s.items||[]).filter(i=>i.n),B=A.filter(i=>i.sec==='본운동'),O=[],key=i=>[i.n,kgW(i.kg,i.n),i.reps,i.set,i.t].join('|');(B.length?B:A).forEach(i=>{const x=O.find(o=>key(o.i)===key(i));if(x)x.c++;else O.push({i,c:1})});return O}
// 회원님께 나가는 글·이미지: 2인은 이름을 붙이고, 세트는 운동마다 한 줄 (hd=홍보용 이름 가리기)
const sdNm=n=>String(n||'').replace(/스탠딩\s*\/\s*시티드\s*/g,'').replace(/\s*\+\s*/g,' → ').trim();
const sdDn=(m,hd)=>{const d=m&&duoNames(m);return d?(hd?['A','B']:d):null};
const nmS=m=>{const n=String(m&&m.name||'');return m&&duoNames(m)?n.split(/[,·&\/+]/).map(x=>x.trim()).filter(Boolean).join('·'):n};
const sdPl=n=>isAst(n)?'도움 무게 ':isBar(n)?barNm(n)+' ':'';
const sdPr=(n,a,dn)=>{const b=isBar(n),v=a.map(x=>b?String(x).replace(/칸/g,'').trim():String(x).trim()),u=b?'칸':'kg',z=x=>x===''||x==='-'?'-':!b&&/^0+(\.0+)?$/.test(x)?'맨몸':x;if(v.every(x=>!x||x==='-'))return '';if(v[0]===v[1])return sdPl(n)+(z(v[0])==='맨몸'?'두 분 모두 맨몸':`두 분 모두 ${v[0]}${u}`);const l=z(v[1]),f=z(v[0]),w1=(j,t)=>`${sdPl(n)}${dn[j]}님 ${t}${/\d/.test(t)?u:''}`;if(l==='-')return w1(0,f);if(f==='-')return w1(1,l);return `${sdPl(n)}${dn[0]}님 ${z(v[0])}${l==='맨몸'||l==='-'?(/\d/.test(z(v[0]))?u:''):''} · ${dn[1]}님 ${l}${/\d/.test(l)?u:''}`};
function sdW(i,m,hd){const k=kgC(i.kg),dn=sdDn(m,hd),P=String(i.n||'').split('+').map(x=>x.trim()).filter(Boolean),one=()=>{const w=kgW(i.kg,i.n);return w?[isAst(i.n)&&P.length<2&&/^[\d.]+kg$/.test(w)?'도움 무게 '+w:w]:[]};if(!k)return [];
  if(dn){if(/,/.test(k)&&/\+/.test(k)&&sdNm(i.n).includes('/')){const N=sdNm(i.n).split('/').map(x=>x.trim()).filter(Boolean),A=k.replace(/kg/gi,'').split(',').map(x=>x.split('+').map(y=>y.trim()));return N.length>1&&N.length===A.length&&A.every(a=>a.length===2&&a.every(x=>/^\d+(\.\d+)?$/.test(x)))?N.map((n,j)=>n+' '+sdPr(n,A[j],dn)):one()} // 어시스트 풀업/케이블로우 110+72.5,18+36 = 운동마다 두 분
    const d=duoM(i.n,i.kg);if(d)return d.a.map((x,j)=>{const t=sdPr(d.P[j],x,dn);return t?sdNm(d.P[j])+' '+t:''}).filter(Boolean);
    if(P.length>1){const v=k.split('/').map(x=>x.trim()),B=P.map(isBar);if(v.length===2&&v.every(x=>/^\d+(\.\d+)?$/.test(x))&&!B.some(Boolean))return [sdPr('',v,dn)];
      if(P.length===2&&v.length===2&&B[0]!==B[1]&&/칸/.test(v[0])!==/칸/.test(v[1])){const w=B[0]===/칸/.test(v[0])?v:[v[1],v[0]];return P.map((n,j)=>sdNm(n)+' '+sdPr(n,[w[j],w[j]],dn))}return one()}
    const pz=P.length<2?k.split('/').map(x=>x.trim()):[];if(pz.length===2&&pz.includes('-')&&pz.some(x=>/\d/.test(x)))return pz.map((x,j)=>x==='-'?'':`${dn[j]}님 ${sdPl(i.n)}${/^0+(\.0+)?$/.test(x)?'맨몸':/\d$/.test(x)?x+'kg':x}`).filter(Boolean);
    if(pz.length===2&&!isBar(i.n)&&pz.every(x=>/^\d+(\.\d+)?칸$/.test(x)))return [pz[0]===pz[1]?'두 분 모두 '+pz[0]:`${dn[0]}님 ${pz[0]} · ${dn[1]}님 ${pz[1]}`];
    const bv=barV(i);if(bv&&bv.length===2)return [sdPr(i.n,bv.map(String),dn)];
    if(!isBar(i.n)&&duoV(i)){const s=k.replace(/kg/gi,''),v=s.split(s.includes('/')?'/':s.includes(',')?',':'+');if(v.length===2)return [sdPr(i.n,v,dn)]}return one()}
  if(P.length>1){const q=cmbP(i);if(q&&q.length>1)return q.map(x=>`${sdNm(x.n)} ${x.t==='kg'&&x.x===0?'맨몸':sdPl(x.n)+cmbU(x).replace(/^(바 )?높이 /,'')}`)}return one()}
const sdRp=i=>[i.reps!==''&&i.reps!=null?i.reps+'회':i.t?String(i.t).replace(/s$/,'')+'초':'',i.set?i.set+'세트':''].filter(Boolean).join(' × ');
const sdLow=(L,m)=>{const a=L.some(i=>isBar(i.n)&&kgC(i.kg)||/\+/.test(i.n||'')&&/칸/.test(kgC(i.kg))),b=L.some(i=>String(i.n||'').split('+').some(isAst)&&kgC(i.kg));return a||b?`${a&&b?'높이(칸)와 도움 무게는':a?'높이(칸)는':'도움 무게는'} 숫자가 작을수록 힘든 운동이에요.`:''};
const gdL=v=>String(v||'').split(/\s+\/\s+|\n|,\s+(?=[^,]*님 [\d.]+ →)/).map(x=>x.trim()).filter(Boolean),gdB=v=>{const L=gdL(v);return L.length>1?L.map(x=>'• '+x).join('\n'):String(v||'')};
const hdDn=(t,m)=>{const d=duoNames(m);return d?d.reduce((x,n,j)=>x.split(n+'님').join('AB'[j]+'님'),String(t)):String(t)};
const sendLn=i=>[kgW(i.kg,i.n),i.reps!==''&&i.reps!=null?i.reps+'회':i.t?String(i.t).replace(/s$/,'')+'초':'',i.set?i.set+'세트':''].filter(Boolean).join(' × ');
const fmt=(n,d)=>n==null||n===''?'':(Math.round(n*Math.pow(10,d==null?1:d))/Math.pow(10,d==null?1:d)).toLocaleString('ko-KR');
const md=d=>d?(+d.slice(5,7))+'/'+(+d.slice(8,10)):'';
const dow=d=>d?['일','월','화','수','목','금','토'][new Date(d+'T00:00:00').getDay()]+'요일':'';
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const pct=x=>x==null?'':Math.round(x*100)+'%';
const uniq=a=>[...new Set(a)];
let toastT;const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)};
const copy=(t,ok)=>(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast(ok||'복사했어요.'),()=>prompt('아래 내용을 복사하세요',t));
const mem=id=>D.members.find(m=>m.id===id);
const exOf=(p,n)=>EX[p+'|'+n]||EXN[n]||(n&&typeof exVir==='function'?exVir(n):null);
const isFav=e=>{const k=e.p+'|'+e.n;return k in D.fav?D.fav[k]:!!e.f};
const bodyTags=()=>DB().lists.body.filter(x=>!/^[·•]/.test(x));
const opt=(arr,sel,ph)=>(ph==null?'':`<option value="">${h(ph)}</option>`)+arr.map(x=>`<option ${String(sel)===String(x)?'selected':''}>${h(x)}</option>`).join('')+(sel&&!arr.map(String).includes(String(sel))?`<option selected>${h(sel)}</option>`:'');
const chips=(arr,sel,act,extra)=>arr.map(x=>`<button class="chip ${sel===x?'on':''}" data-act="${act}" data-v="${h(x)}" ${extra||''}>${h(x)}</button>`).join('');

/* ---------- 상담카드 → 태그 자동 감지 (시트 F58·F59 수식과 같은 규칙) ---------- */
const cf=m=>(m&&m.card&&m.card.f)||{};
function autoTags(m){const f=cf(m),g=k=>f[k]||'',ab=(k,n)=>g(k)!==''&&g(k)!==n,b=[],c=[];
  if(/거북목|일자목|역C자/.test(g('b0_1')))b.push('거북목');
  if(/라운드|굽힘/.test(g('b1_1'))||/말림/.test(g('b1_0')))b.push('라운드숄더');
  if(/후만|가동성/.test(g('b4_1')))b.push('흉추후만');
  if(ab('b2_0','정상')||ab('b2_1','정상')||ab('b2_2','정상'))b.push('견갑불안정');
  if(ab('m0_l','양호')||ab('m0_r','양호'))b.push('어깨가동성');
  if(g('b6_1')==='전방경사'||g('b5_1')==='과전만')b.push('골반전방경사');
  if(/후방경사|스웨이백/.test(g('b6_1'))||g('b5_1')==='편평')b.push('골반후방경사');
  if(ab('b6_0','정상')||/높음/.test(g('b5_0'))||ab('b6_2','정상')||/주름/.test(g('b7_2')))b.push('골반비대칭');
  if(/C형|S형/.test(g('b10_2'))||/볼록/.test(g('b10_0')+' '+g('b10_1')))b.push('측만');
  if(g('m3_l')==='단축'||g('m3_r')==='단축')b.push('고관절굴곡근단축');
  if(/처짐/.test(g('b7_2')))b.push('둔근약화');
  if(ab('b8_0','정상')||ab('b8_1','정상')||ab('b8_2','정상'))b.push('무릎정렬');
  if(ab('b9_0','정상')||ab('b9_1','정상')||ab('b9_2','정상'))b.push('발목·발');
  if(/불안정|수행 불가/.test(g('m1_l')+' '+g('m1_r'))||/이탈|불안정/.test(g('m2_l')))b.push('균형');
  if(g('b5_1')==='과전만'||g('b5_1')==='가동성 제한')b.push('코어안정');
  const T=['q1','q2','q2x','q4','q5','q6','n1','n2','n3','n4','h0','h1','h2','h3','h4','h5','h6','h7x','hn1','hn2','hn3','hn4','note'].map(g).join(' ');
  if(/허리|요추|[^목]디스크|^디스크|협착|추간판|좌골|꼬리뼈|척추.{0,4}(디스크|협착|통증|퇴행)/.test(T))c.push('허리');
  if(/경추|목디스크|뒷목|상부목|목.{0,3}(통증|아프|불편|뻐근|결림)/.test(T))c.push('목');
  if(/어깨|회전근|석회|오십견|충돌|견관절/.test(T))c.push('어깨');
  if(/무릎|연골|반월|슬개/.test(T))c.push('무릎');
  if(/손목|팔꿈치|엘보|터널/.test(T))c.push('손목');
  if(/고관절|이상근|서혜|사타구니|골반.{0,3}(통증|아프)/.test(T))c.push('고관절');
  if(g('p0')==='예'||g('p1')==='예'||/고혈압|심장|부정맥|협심/.test(T))c.push('심혈관');
  if(/골다공증|골감소/.test(T))c.push('골다공증');
  if(/낙상|어지럼|넘어/.test(T)||g('m1_l')==='수행 불가'||g('m1_r')==='수행 불가'||g('m2_l')==='불안정')c.push('낙상');
  return {b,c}}
let TC={};
const tg=m=>{if(!m)return {b:[],c:[],ab:[],ac:[]};if(TC[m.id])return TC[m.id];const a=autoTags(m);return TC[m.id]={ab:a.b,ac:a.c,b:uniq(a.b.concat(m.body||[])),c:uniq(a.c.concat(m.caut||[]))}};
// 괜찮다고 한 운동은 그때 확인한 부위만 끔 (m.okA={운동명:[부위]}). 나중에 다른 부위가 생기면 다시 알려 줌
const hits=(e,m)=>{if(!e||!m)return [];const ok=(m.okEx||[]).includes(e.n),A=ok&&m.okA&&m.okA[e.n];if(ok&&!A)return [];return (e.x||[]).filter(x=>tg(m).c.includes(x)&&!(A&&A.includes(x)))};
const fits=(e,m)=>e&&m?(e.t||[]).filter(x=>tg(m).b.includes(x)):[];
const parqL=m=>['p0','p1','p2','p3'].filter(k=>!cf(m)[k]);
const parqN=m=>['p0','p1','p2','p3'].filter(k=>cf(m)[k]==='예').length;

/* ---------- 기록 계산 (시트 주차 시트·기록로그 수식과 같은 규칙) ---------- */
const chrono=(a,b)=>a.date<b.date?-1:a.date>b.date?1:(a.ct||0)-(b.ct||0);
// 회원별 수업 목록 캐시: 같은 화면을 그리는 동안만 재사용 (render 시작·수업 수 변화·다음 틱에 비움). 항상 복사본을 돌려줌
let SAC=null;
const sessAsc=mid=>{if(!SAC||SAC.arr!==D.sessions||SAC.n!==D.sessions.length){SAC={arr:D.sessions,n:D.sessions.length,m:new Map()};const me=SAC;setTimeout(()=>{if(SAC===me)SAC=null},0)}let r=SAC.m.get(mid);if(!r){r=D.sessions.filter(s=>s.mid===mid).sort(chrono);SAC.m.set(mid,r)}return r.slice()};
const sessOf=mid=>sessAsc(mid).reverse();
const noOf=s=>sessAsc(s.mid).findIndex(x=>x.id===s.id)+1;
const kgNum=i=>kanN(i.n,i.kg)?null:num(i.kg);
const kgSum=i=>{if(kanN(i.n,i.kg))return null;const dm=duoM(i.n,i.kg);if(dm)return dm.a.reduce((t,x,j)=>t+(x.some(y=>kanS0(dm.P[j],y))?0:x.reduce((p,y)=>p+(num(y)||0),0)),0);const cq=/\+/.test(i.n||'')?cmbP(i):null;if(cq&&cq.some(x=>x.t==='bar'))return cq.reduce((a,x)=>a+(x.t==='bar'?0:x.x||0),0);const k=String(i.kg==null?'':i.kg).trim();if(k==='')return null;const n=num(k);if(n!=null)return n;const p=k.split(/[\/+]/).map(x=>num(x)||0);return p.reduce((a,b)=>a+b,0)};
// Volume = SET × KG × REPS · KG에 "20/25/30"처럼 적으면 합계로 계산 · 1000 이상은 제외
// 묶은 운동의 횟수 '15/12' = 운동 순서대로. rpA: 나눠 적은 목록 · rpN: 비교용 한 숫자(적은 쪽)
const rpA=v=>{const s=String(v==null?'':v);return /^\s*(\d+|-)(\s*\/\s*(\d+|-))+\s*$/.test(s)?s.split('/').map(x=>num(x)):null},rpN=v=>{const a=rpA(v),b=a&&a.filter(x=>x!=null);return a?b.length?Math.min(...b):null:num(v)};
const rpVol=i=>{const r=rpA(i.reps),a=num(i.set),b=r.filter(x=>x!=null);if(!a||!b.length)return null;const dm=duoM(i.n,i.kg),w=dm?dm.a.map((x,j)=>x.some(y=>kanS0(dm.P[j],y))?0:x.reduce((p,y)=>p+(num(y)||0),0)):(q=>q&&q.map(x=>x.t==='bar'?0:x.x||0))(cmbP(i));if(w&&w.length===r.length)return a*w.reduce((t,x,j)=>t+x*(r[j]||0),0);const k=kgSum(i);return k==null||k>=1000?null:a*k*b.reduce((x,y)=>x+y,0)/b.length};
const vol=i=>{if(kanN(i.n,i.kg))return null;if(rpA(i.reps))return rpVol(i);const a=num(i.set),c=num(i.reps),k=String(i.kg==null?'':i.kg).trim();if(!a||!c||k==='')return null;const n=num(k);if(n!=null)return n>=1000?null:a*n*c;return a*c*kgSum(i)};
const rm1s=i=>{const k=kgNum(i),r=num(i.reps);return k&&r!=null&&i.reps!==''?k*(1+(r+(num(i.rir)||0))/30):null};   // 주차 시트: (REPS+RIR)/30
/* 어시스트 풀업·친업·딥스: 숫자가 클수록 쉬움 → 늘어난 무게로 세지 않음 */
const isAst=n=>/어시스트\s*(풀업|친업|딥스)/.test(String(n||''));
/* 마지막 세트만 더 한 횟수 it.lr={r,k,b}: 적을 때의 무게(k)·횟수(b)와 같을 때만 유효 (나중에 숫자를 고치면 저절로 무시) */
const lrOf=i=>i&&i.lr&&String(i.kg)===i.lr.k&&String(i.reps)===i.lr.b&&+i.lr.r>+i.reps?+i.lr.r:0;
/* 🔎 이상한 숫자: 엑셀이 날짜로 바꾼 값 · 너무 큰 값 · 갑자기 2배 이상 뛴 무게. 고치기 전에는 추천·성과 계산에서 뺌. it.okn=1 이면 맞는 숫자로 확인한 것 */
let ODC=null;
function oddMap(){if(ODC&&ODC.a===D.sessions&&ODC.n===D.sessions.length)return ODC.m;const m=new Map(),me=ODC={a:D.sessions,n:D.sessions.length,m};setTimeout(()=>{if(ODC===me)ODC=null},0);
  D.members.forEach(mb=>{const by={};sessAsc(mb.id).forEach(s=>s.items.forEach(i=>{if(i.sec!=='본운동'||!i.n||i.okn)return i.okn&&kgNum(i)>0?void (by[i.n]=by[i.n]||[]).push({i,s,k:kgNum(i),ok:1}):0;const k=kgNum(i),st=num(i.set),r=rpN(i.reps),put=(f,why,sug)=>m.set(i,{s,mb,i,f,why,sug});
      if(k>=40000&&k<60000&&k%1===0){const d=new Date(Date.UTC(1899,11,30)+k*864e5),t=(d.getUTCMonth()+1)+'/'+d.getUTCDate();return put('kg',`엑셀이 ${t}를 날짜로 바꾼 값 같아요`,{t:`${t}(으)로 바꾸기`,p:{kg:t}})}
      if(k>400)return put('kg','무게가 너무 커요');if(st>10)return put('set','세트 수가 너무 많아요',k==null?{t:`${st}을(를) 무게로 옮기기`,p:{kg:String(st),set:''}}:null);if(r>100)return put('reps','횟수가 너무 많아요');
      if(k>0)(by[i.n]=by[i.n]||[]).push({i,s,k})}));
    Object.values(by).forEach(a=>{let p=null;a.forEach((x,q)=>{if(p&&!x.ok){const up=x.k>=p.k*2&&x.k-p.k>=10,dn=p.k>=x.k*2&&p.k-x.k>=10,nx=a.slice(q+1).find(y=>y.s!==x.s);if((up||dn)&&!(nx&&(up?nx.k>=x.k*.75:nx.k<=x.k*1.34))){m.set(x.i,{s:x.s,mb,i:x.i,f:'kg',why:`바로 전(${p.s.date.slice(5).replace('-','/').replace(/^0/,'')})에는 ${p.k}kg였어요`,pk:p.k});return}}p=x})})});return m}
const isOdd=i=>oddMap().has(i);
const rm1r=i=>{const k=kgNum(i),r=num(i.reps);return k&&k>0&&r!=null?k*(1+r/30):null};                               // 리포트: REPS/30
const sessVol=s=>s.items.reduce((a,i)=>a+(i.sec==='본운동'?(vol(i)||0):0),0);
const sessRir=s=>{const a=s.items.filter(i=>i.sec==='본운동'&&i.rir!==''&&num(i.rir)!=null).map(i=>num(i.rir));return avg(a)};
/* 불편감: 처음 점수(점수를 처음 적은 수업의 pre) → 그날 점수(pre). post 는 적고 싶을 때만 */
const nPre=s=>num(s.pre),painL=mid=>sessAsc(mid).filter(s=>nPre(s)!=null);
const painSt=mid=>painL(mid)[0]||null;
const painPv=s=>{const a=sessAsc(s.mid);for(let i=a.findIndex(x=>x.id===s.id)-1;i>=0;i--)if(nPre(a[i])!=null)return a[i];return null};
const painUp=s=>{const d=painD(s);if(d!=null)return d>0;if(nPre(s)==null)return false;const a=sessAsc(s.mid),n=a[a.findIndex(x=>x.id===s.id)+1];return !!n&&nPre(n)!=null&&nPre(n)-nPre(s)>=2};
/* k(YYYY-MM)까지: 처음 → 그 달 마지막 3번 평균. 처음 적은 날뿐이면 null */
const painSpan=(mid,k)=>{const L=painL(mid),a=L[0],B=L.slice(1).filter(s=>!k||s.date.slice(0,7)===k).slice(-3);return a&&B.length?{a:nPre(a),b:avg(B.map(nPre)),d:a.date,n:B.length}:null};
const painD=s=>{const a=num(s.pre),b=num(s.post);return a!=null&&b!=null?b-a:null};
let LC={};
// 기록로그: 회원의 본운동 기록을 시간순으로 모은 것
function logOf(mid){if(LC[mid])return LC[mid];const out=[];sessAsc(mid).forEach((s,si)=>s.items.forEach(i=>{if(i.sec==='본운동'&&i.n)out.push({s,si,i})}));
  out.forEach((r,ix)=>{const k=kgNum(r.i);r.rec='';if(!(k>0))return;if(painUp(r.s)){r.rec='통증';return}if(isAst(r.i.n))return;if(r.i.rir===''||num(r.i.rir)==null)return;
    let prev=null;for(let j=ix-1;j>=0;j--)if(out[j].i.n===r.i.n&&kgNum(out[j].i)>0){prev=out[j];break}
    r.rec=num(r.i.rir)>=3&&prev&&num(prev.i.rir)>=3&&prev.i.rir!==''?'증량':'유지'});
  return LC[mid]=out}
function hint(s,it){const L=logOf(s.mid),si=sessAsc(s.mid).findIndex(x=>x.id===s.id),o={last:null,rec:''};
  for(let j=L.length-1;j>=0;j--){const r=L[j];if(r.si>=si||r.i.n!==it.n)continue;const k=String(r.i.kg==null?'':r.i.kg).trim();
    if(!o.last&&k!==''&&(kgNum(r.i)==null||kgNum(r.i)>0))o.last=r;if(kgNum(r.i)>0){o.rec=r.rec;break}}
  return o}
// 대체 후보: 같은 부위 · 세트(+) 제외 · 주의에 안 걸리는 것 · 운동DB 순서대로 3개
function alts(p,n,m){if(!m)return[];return DB().ex.filter(x=>x.p===p&&x.n!==n&&!x.n.includes('+')&&!hits(x,m).length).slice(0,4)}
// 예상 시간: 웜업·쿨다운 종목당 1.5분 + 본운동 세트당 2분(연속 세트는 종목당 +1분), 5분 단위
function estMin(items){let t=0;items.forEach(i=>{if(i.s==='웜업'||i.s==='쿨다운')t+=1.5;else if(i.s==='본운동')t+=(num(i.set)||0)*(2+(i.n.match(/\+/g)||[]).length)});return Math.round(t/5)*5}
const presc=i=>[i.set?i.set+'세트':'',i.reps?i.reps+'회':'',(i.sec||i.t)?(String(i.sec||i.t).replace(/s$/,''))+'초':''].filter(Boolean).join(' × ');
// 회원 전달용 처방 문구
const prescMember=i=>i.n.includes('+')&&i.reps?`각 ${i.reps}회씩 쉬지 않고 연속${i.set?` × ${i.set}세트`:''}`:[i.set?`${i.set}세트`:'',i.reps?`${i.reps}회`:(i.sec||i.t)?`${String(i.sec||i.t).replace(/s$/,'')}초`:''].filter(Boolean).join(' × ');
/* 루틴 추천: 체형 맞춤 +2/개, 주의 -5/개(본운동), 주의 부위의 [재활] 루틴은 +10(감점 없음) */
function rtScore(r,m){const main=r.items.filter(i=>i.s==='본운동');let fit=0,hit=0;main.forEach(i=>{const e=exOf(i.p,i.n);if(fits(e,m).length)fit++;if(hits(e,m).length)hit++});
  const rehab=(r.name.startsWith('[재활]')||r.name.endsWith('조심하는 날'))&&tg(m).c.some(c=>r.name.includes(c));
  const memo=rehab?'🎯 주의 부위 재활 전용 루틴'+(hit?` (🚫 ${hit}개는 범위·강도 조절 전제)`:''):hit?`⚠ 주의 운동 ${hit}개 포함 → 루틴 보기에서 대체 후보 확인`:fit?`✅ 체형 맞춤 ${fit}개 · 주의 없음`:'✅ 주의 걸리는 운동 없음';
  return {name:r.name,fit,hit,rehab,n:main.length,score:(rehab?fit*2+10:fit*2-hit*5)+(r.name.endsWith('신규 첫 수업')?(n0=>n0>=5?-50:n0?0:3)(sessAsc(m.id).length):0),memo}}
const rtRank=m=>DB().routines.map((r,i)=>Object.assign(rtScore(r,m),{i})).sort((a,b)=>rtArc(a.name)-rtArc(b.name)||b.score-a.score||b.fit-a.fit||a.i-b.i);
// 체형 태그별 추천 운동 (주의 운동 제외)
function recoEx(m){const out={};tg(m).b.forEach(t=>{const g=[[],[],[]];DB().ex.forEach(e=>{if(!(e.t||[]).includes(t)||hits(e,m).length)return;
  const k=/^(볼 릴리즈|스트레칭)/.test(e.p)?0:/^(기능|코어)/.test(e.p)?1:/^(하체전면|하체후면|가슴|등|어깨|팔|전완|전신)/.test(e.p)?2:-1;if(k>=0&&!g[k].includes(e.n))g[k].push(e.n)});out[t]=g});return out}
/* 사진 저장소 (IndexedDB) */
const IDB=(()=>{let p;const open=()=>p||(p=new Promise((res,rej)=>{const r=indexedDB.open('nbfc',1);r.onupgradeneeded=()=>r.result.createObjectStore('ph');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}));
  const tx=(mode,f)=>open().then(db=>new Promise((res,rej)=>{const t=db.transaction('ph',mode),q=f(t.objectStore('ph'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
  return {put:(k,v)=>tx('readwrite',s=>s.put(v,k)),get:k=>tx('readonly',s=>s.get(k)),del:k=>tx('readwrite',s=>s.delete(k)),keys:()=>tx('readonly',s=>s.getAllKeys()),clear:()=>tx('readwrite',s=>s.clear())}})();
function shrink(file){return new Promise((res,rej)=>{const r=new FileReader();r.onerror=rej;r.onload=()=>{const im=new Image();im.onerror=rej;im.onload=()=>{const M=1280,k=Math.min(1,M/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.8))};im.src=r.result};r.readAsDataURL(file)})}
const phImg=(id,del)=>`<div class="ph"><img data-ph="${h(id)}" data-act="phView" alt="">${del?`<button data-act="phDel" data-id="${h(id)}" data-t="${h(del)}">✕</button>`:''}</div>`;
const hydrate=()=>$$('img[data-ph]').forEach(im=>{if(im.src)return;IDB.get(im.dataset.ph).then(v=>{if(v)im.src=v}).catch(()=>{})});

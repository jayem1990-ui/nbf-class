// 첫 사용 안내: 시작 체크리스트(수업 탭 맨 위) + 기능 지도(설정)
const gData=()=>{D.cfg=D.cfg||{};const g=D.cfg.guide=D.cfg.guide||{hide:false,img:false};if(!g.init){g.init=true;if(D.sessions.length>=3)g.hide=true}return g};
const gDone=k=>{const g=gData();if(!g[k]){g[k]=true;save()}};
function guideSteps(){const g=gData(),bk=+localStorage.getItem('nbfc_lastbk')||0;
  return [
   {ok:DB().ex.length>0,t:'운동DB 불러오기',d:'받아 둔 운동DB_루틴.json 파일을 한 번만 불러와요.',b:'설정으로 가기',go:'set'},
   {ok:D.members.length>0,t:'회원 등록하기',d:'이름과 목표만 적어도 시작할 수 있어요. 나머지는 나중에 채워도 돼요.',b:'회원 등록',go:'mem',then:'memNew'},
   {ok:D.sessions.length>0,t:'첫 수업 기록해 보기',d:'아래 “수업 시작”에서 회원과 루틴을 고르고 시작하세요. SET·REPS·RIR은 버튼 한 번으로 입력돼요.',b:'',go:''},
   {ok:!!g.img,t:'수업 정리 이미지 만들어 보내기',d:'회원 → 회원 이름 → 성과 리포트 → “📷 카톡용 성과 이미지 만들기”. 카톡으로 바로 보낼 수 있어요.',b:'회원 탭으로',go:'mem'},
   {ok:bk>0,t:'백업 파일 받아 두기',d:'기록은 이 폰 안에만 저장돼요. 설정 → “백업 파일 받기”를 주 1회 눌러 두세요.',b:'설정으로 가기',go:'set'}]}
function startGuide(){const g=gData();if(g.hide)return '';const S=guideSteps(),n=S.filter(x=>x.ok).length;if(n===S.length)return '';const cur=S.findIndex(x=>!x.ok);
  return `<div class="card" style="border:2px solid #ffd84d"><div class="row"><div class="nm grow">🚀 시작 가이드 <span class="sub">${n}/${S.length}</span></div><button class="mini" data-act="gHide">숨기기</button></div>
  <div style="height:8px;background:#eee;border-radius:99px;margin:8px 0;overflow:hidden"><div style="height:100%;width:${Math.round(n/S.length*100)}%;background:#53707f"></div></div>
  ${S.map((x,i)=>`<div class="row" style="align-items:flex-start;margin-top:8px;${x.ok?'opacity:.55':''}"><div style="width:24px">${x.ok?'✅':(i===cur?'👉':'⬜')}</div><div class="grow"><b style="font-size:15px">${i+1}. ${h(x.t)}</b>${i===cur?`<div class="note" style="font-size:13.5px">${h(x.d)}</div>${x.b?`<button class="btn s" style="margin-top:6px" data-act="gGo" data-t="${x.go}" data-then="${x.then||''}">${h(x.b)}</button>`:''}`:''}</div></div>`).join('')}
  <div class="note">모두 끝나면 이 카드는 자동으로 사라져요. 설정에서 언제든 다시 볼 수 있어요.</div></div>`}
const MAP=[['📝 수업 탭','오늘 수업 일정(센터 앱 연결 시) · 수업 시작 · 지난 수업 · 오늘 챙길 것(재등록·오래 안 온 회원·문의 팔로업)'],['⏱ 수업 중','SET·REPS·RIR 버튼 · 지난 값 채우기 · KG ±버튼 · 우측 아래 “휴식” 타이머 · ⚡ 30초 브리핑'],['📷 수업 끝나고','수업 화면 아래 “수업 후 메시지”와 “이미지”로 카톡 전송 (운동표·좋았던 점)'],['👤 회원 탭','회원 이름을 누르면 요약·기록·성과 리포트·🍚 영양. 🆕 상담 노트는 신규 상담용'],['📊 성과 리포트','성과 요약 · 전후 사진(가이드선·슬라이더) · 월간 변화(출석 도장·목표) · 다음 수업 예고'],['📋 루틴 / 🔎 운동','루틴 편집 · 운동 추가·수정 (체형 태그·주의 대상 포함)'],['⚙️ 설정','백업 · 드라이브 연동 · 센터 앱 연결 · 가격 안내 문구 · 입력 방식 · 졸업 점검']];
function guideSet(){return `<div class="card"><div class="nm">📖 사용 안내</div><div class="note">처음 쓰시는 분이나 기능이 헷갈릴 때 보세요.</div><div class="row" style="margin-top:6px"><button class="btn o grow" data-act="gMap">기능 지도 보기</button><button class="btn o grow" data-act="gShow">시작 가이드 다시 켜기</button></div></div>`}
const GUIDE_ACT={
  gHide(){gData().hide=true;save();render()},
  gShow(){gData().hide=false;save();D.ui.tab='cls';render();scrollTo(0,0);toast('수업 탭 맨 위에 다시 나와요.')},
  gGo(b){D.ui.tab=b.dataset.t;D.ui.sid='';if(b.dataset.t==='mem')D.ui.mview='';render();scrollTo(0,0);if(b.dataset.then&&A[b.dataset.then])A[b.dataset.then]({dataset:{}})},
  gMap(){openM('📖 기능 지도',()=>MAP.map(x=>`<div class="card" style="margin-bottom:8px"><div class="nm" style="font-size:15px">${x[0]}</div><div class="note" style="font-size:14px">${h(x[1])}</div></div>`).join(''))}
};

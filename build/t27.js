// 회원 검색: 입력칸이 다시 그려지지 않음(한글 조합 보존) · 초성 검색 · 센터 앱에만 있는 회원 표시
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0;
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await ctx.addInitScript(()=>{localStorage.setItem('nbfc_center',JSON.stringify({u:'https://script.google.com/macros/s/X/exec',t:'TK',at:1,mem:[{cid:'c9',name:'테스터 정아',st:'진행중',rem:10,passes:[]},{cid:'c8',name:'김철수',st:'진행중',rem:3,passes:[]}]}))});
await ctx.route('https://script.google.com/**',r=>r.abort());
await pg.goto('file:///home/user/nbf-class/index.html');
await E(()=>{const D=__app.D;['김철수','이영희','정아름','박동명','최민수','한지원','오정아'].forEach((n,i)=>D.members.push({id:'m'+i,name:n,goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'',created:'2025-01-01',cid:n==='김철수'?'c8':undefined}));__app.render()});
await pg.click('nav [data-t=mem]');
await E(()=>{document.querySelector('[data-inp=memq]').__mark=1});
await pg.click('[data-inp=memq]');
for(const ch of ['ㅈ','저','정','정ㅇ','정아']){await E(v=>{const i=document.querySelector('[data-inp=memq]');i.value=v;i.dispatchEvent(new InputEvent('input',{bubbles:true,isComposing:true}))},ch)}
ck('입력칸이 그대로 유지(다시 안 그림)',await E(()=>document.querySelector('[data-inp=memq]').__mark===1));
ck('입력칸 값 정아',await E(()=>document.querySelector('[data-inp=memq]').value)==='정아');
let T=await pg.innerText('#meml');ck('정아 → 정아름·오정아 표시',/정아름/.test(T)&&/오정아/.test(T)&&!/김철수/.test(T),T);
ck('센터 앱에만 있는 테스터 정아 표시',/센터 앱에만 있는 회원/.test(T)&&/테스터 정아/.test(T));
await pg.fill('[data-inp=memq]','ㅈㅇ');T=await pg.innerText('#meml');ck('초성 ㅈㅇ 검색',/정아름/.test(T)&&/오정아/.test(T)&&/테스터 정아/.test(T)&&!/박동명/.test(T),T);
await pg.fill('[data-inp=memq]','김철');T=await pg.innerText('#meml');ck('이미 연결된 센터 회원은 중복 안 보임',!/센터 앱에만/.test(T));
await pg.fill('[data-inp=memq]','없는사람');T=await pg.innerText('#meml');ck('결과 없음 안내',/수업노트에 없어요/.test(T));
await pg.fill('[data-inp=memq]','정아');await pg.click('[data-act=cAdd][data-cid=c9]');await pg.waitForTimeout(200);
ck('수업노트에 추가됨',await E(()=>__app.D.members.some(m=>m.cid==='c9'&&m.name==='테스터 정아')));
T=await pg.innerText('#meml');ck('추가 후 목록에 보이고 검색어 유지',/테스터 정아/.test(T)&&!/센터 앱에만/.test(T)&&await E(()=>document.querySelector('[data-inp=memq]').value)==='정아');
await pg.click('[data-act=mSort][data-v=name]');ck('정렬 눌러도 검색 유지',/테스터 정아/.test(await pg.innerText('#meml'))&&!/김철수/.test(await pg.innerText('#meml')));
ck('에러 없음',!errs.length,errs);console.log(fails?`\n${fails}개 실패`:'\n모두 통과');await b.close();process.exit(fails?1:0)})();

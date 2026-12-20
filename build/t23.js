const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.type()==='prompt'?d.accept('주 2회 유지하고 스쿼트 60kg 도전'):d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(()=>{const D=__app.D,k=new Date().toISOString().slice(0,7);D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});
 [[2,40],[5,42.5],[9,45],[12,45],[16,50],[19,50],[23,55]].forEach(([d,kg],i)=>D.sessions.push({id:'s'+i,mid:'a',date:k+'-'+String(d).padStart(2,'0'),ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:'5',post:'3',note:'',hwd:'✔ 함',hwf:'',ph:[],hw:[],good:i%3===0?'자세가 많이 안정됐어요':'',items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:String(kg),reps:'10',rir:'2'},{sec:'본운동',p:'하체',n:'스쿼트',set:'3',kg:'30',reps:'10',rir:'2'}]}));__app.render()});
await E(()=>__app.A.monImg({dataset:{id:'a'}}));await pg.waitForTimeout(900);
ck('월간 이미지 모달',/월간 변화|이번 달/.test(await pg.innerText('#mb'))||(await pg.$$('#mb img')).length>0);
await pg.click('[data-act=monGoal]');await pg.waitForTimeout(900);
ck('목표 저장',await E(()=>Object.values(__app.D.members[0].monGoal||{})[0]==='주 2회 유지하고 스쿼트 60kg 도전'));
ck('버튼에 ✔ 표시',/다음 달 목표 ✔/.test(await pg.innerText('#mb')));
const n=(await pg.$$('#mb img')).length;ck('이미지 생성',n>=1,n);
const src=await E(()=>[...document.querySelectorAll('#mb img')].map(i=>i.src));
require('fs').writeFileSync('s23_mon.png',Buffer.from(src[0].split(',')[1],'base64'));
console.log('errors',errs,'fails',fails);await b.close()})()

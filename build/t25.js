const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844}});const pg=await ctx.newPage();const errs=[];let fails=0
pg.on('pageerror',e=>errs.push(e.message));pg.on('dialog',d=>d.accept());
const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};const E=(f,a)=>pg.evaluate(f,a);
await pg.goto('file:///home/user/nbf-class/index.html');
await pg.click('nav [data-t=set]');await pg.setInputFiles('#impf','/tmp/claude-0/s/518675832593/scratchpad/db.json');await pg.waitForTimeout(400);
await E(()=>{const D=__app.D;D.members.push({id:'a',name:'김철수',goal:'',memo:'',body:[],caut:[],age:'',rhr:'',total:'10',created:'2025-01-01'});
 for(let i=0;i<14;i++){const d=new Date(Date.now()-(14-i)*3*864e5).toISOString().slice(0,10);D.sessions.push({id:'s'+i,mid:'a',date:d,ct:1,routine:'',purpose:'',cond:'',rpe:'',pre:String(6-Math.floor(i/4)),post:String(4-Math.floor(i/5)),note:'',hwd:i%3?'✔ 함':'△ 일부',hwf:'',ph:[],hw:[],items:[{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:String(30+i),reps:'10',rir:'2'},{sec:'본운동',p:'가슴',n:'벤치프레스',set:'3',kg:String(20+i),reps:'10',rir:'2'},{sec:'본운동',p:'하체전면',n:'스쿼트',set:'3',kg:'30',reps:'10',rir:'2'}]})}__app.render()});
await E(()=>__app.A.repImg({dataset:{id:'a'}}));await pg.waitForTimeout(900);
ck('주차별 변화 토글',/주차별 변화/.test(await pg.innerText('#mb')));
await pg.click('[data-act=gTog][data-k=wsum]');await pg.waitForTimeout(900);
const src=await E(()=>[...document.querySelectorAll('#mb img')].map(i=>i.src));ck('이미지 생성',src.length>=1,src.length);
require('fs').writeFileSync('s25_wk.png',Buffer.from(src[0].split(',')[1],'base64'));
console.log('errors',errs,'fails',fails);await b.close()})()

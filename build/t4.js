const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:390,height:844}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>{if(!localStorage.nbfc_v1)localStorage.nbfc_v1=JSON.stringify({members:[{id:'m1',name:'예전회원',goal:'체형교정',memo:'',body:['거북목'],caut:['무릎'],card:{f:{q1:'어깨'}},reval:[{date:'2026-12-01',items:{}}]}],sessions:[{id:'s1',mid:'m1',date:'2026-12-01',no:'1',routine:'',cond:3,rpe:7,pre:'3',post:'2',note:'',hwd:true,items:[{sec:'웜업',p:'스트레칭',n:'x',set:'2',kg:'',reps:'',rir:'',t:'30',done:true,memo:''},{sec:'본운동',p:'등',n:'랫풀다운',set:'3',kg:'30',reps:'12',rir:'2',t:'',done:false}],hw:[{p:'스트레칭',n:'x',set:'2',reps:'',sec:'30'}]}],fav:{},db:null,ui:{tab:'cls',sid:'s1'}})});
await pg.goto('file:///home/user/nbf-class/index.html');
console.log(await pg.evaluate(()=>{const s=__app.D.sessions[0],m=__app.D.members[0];return JSON.stringify([s.hwd,s.cond,s.items[0].done,s.items[0].t,s.hw[0].t,__app.tg(m)])}));
for(const t of ['mem','rt','ex','set','cls'])await pg.click(`nav [data-t=${t}]`);
await pg.click('nav [data-t=mem]');await pg.click('[data-act=memOpen]');for(const v of ['card','rep','rev','log','sum']){await pg.click(`[data-act=msub][data-v=${v}]`)}
console.log('errors',errs);await b.close()})();

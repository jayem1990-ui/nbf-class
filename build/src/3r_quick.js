// 빠른 입력: SET·REPS·RIR을 한 번 터치로 (설정에서 끌 수 있음)
const qkOn=()=>!(D.cfg&&D.cfg.slowInput);
const qkChips=(it,f,arr,lab)=>`<div class="row qk"><span class="sub">${lab}</span><div class="chips">${arr.map(x=>`<button class="chip ${String(it[f]==null?'':it[f])===String(x)?'on':''}" data-act="pick" data-o="${ref(it)}" data-f="${f}" data-v="${x}">${x}</button>`).join('')}</div></div>`;
const qkReps=it=>{const L=[8,10,12,15],v=parseInt(it.reps,10);if(!(v>0)||L.includes(v)||String(it.reps)!==String(v))return L;const far=L.slice().sort((a,b)=>Math.abs(b-v)-Math.abs(a-v))[0];return L.filter(x=>x!==far).concat(v).sort((a,b)=>a-b)};
const qkSets=it=>{const L=[1,2,3,4,5],v=parseInt(it.set,10);return v>5&&String(it.set)===String(v)?[2,3,4,5,v]:L};
const qkRows=it=>qkChips(it,'set',qkSets(it),'SET')+qkChips(it,'reps',qkReps(it),'REPS');

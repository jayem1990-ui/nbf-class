// 빠른 입력: SET·REPS·RIR을 한 번 터치로 (설정에서 끌 수 있음)
const qkOn=()=>!(D.cfg&&D.cfg.slowInput);
const qkChips=(it,f,arr,lab)=>`<div class="row qk"><span class="sub">${lab}</span><div class="chips">${arr.map(x=>`<button class="chip ${String(it[f]==null?'':it[f])===String(x)?'on':''}" data-act="pick" data-o="${ref(it)}" data-f="${f}" data-v="${x}">${x}</button>`).join('')}</div></div>`;
const qkRows=it=>qkChips(it,'set',[1,2,3,4,5,6],'SET')+qkChips(it,'reps',[5,6,8,10,12,15,20],'REPS')+qkChips(it,'rir',[0,1,2,3,4],'RIR');

// 구글 스크립트 코드 자체를 가짜 DriveApp으로 실행해 보는 검사
const fs=require('fs'),vm=require('vm');const src=fs.readFileSync('src/3z_sync.js','utf8');
const tpl=src.slice(src.indexOf('const scriptText=tk=>`')+'const scriptText=tk=>'.length);const end=tpl.indexOf('`;\nfunction syncHTML');
const scriptText=eval('(tk=>'+tpl.slice(0,end+1)+')');const code=scriptText('tok123');fs.writeFileSync('gas_check.js',code);
const mkFile=(name,content,type)=>({name,content,type,trashed:false,getBlob(){const f=this;return {getDataAsString:()=>f.content,getContentType:()=>f.type,getBytes:()=>f.content}},setContent(c){this.content=c},setTrashed(t){this.trashed=t}});
const iter=a=>{let i=0;return {hasNext:()=>i<a.length,next:()=>a[i++]}};
const root=[],folders={};
const mkFolder=n=>({files:[],getFilesByName(x){return iter(this.files.filter(f=>f.name===x&&!f.trashed))},createFile(b){const f=mkFile(b.name,b.bytes,b.type);this.files.push(f);return f}});
const ctx={DriveApp:{getFilesByName:n=>iter(root.filter(f=>f.name===n&&!f.trashed)),createFile:(n,c,t)=>{const f=mkFile(n,c,t);root.push(f);return f},getFoldersByName:n=>iter(folders[n]?[folders[n]]:[]),createFolder:n=>folders[n]=mkFolder(n)},
 ContentService:{createTextOutput:s=>({s,setMimeType(){return this}}),MimeType:{JSON:'json'}},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
 Utilities:{base64Decode:s=>Buffer.from(s,'base64'),base64Encode:b=>Buffer.from(b).toString('base64'),newBlob:(bytes,type,name)=>({bytes,type,name})}};
vm.createContext(ctx);vm.runInContext(code.replace(/^const /gm,'var '),ctx);
const call=o=>JSON.parse(ctx.doPost({postData:{contents:JSON.stringify(Object.assign({token:'tok123'},o))}}).s);let fails=0;const ck=(n,v,x)=>{if(!v)fails++;console.log(v?'OK  ':'FAIL',n,x===undefined?'':JSON.stringify(x).slice(0,120))};
ctx.setup();ck('setup: 파일 2개 + 폴더',root.length===2&&!!folders['nbf-class-photos']);
ck('토큰 틀리면 거부',JSON.parse(ctx.doPost({postData:{contents:JSON.stringify({token:'x',action:'get'})}}).s).error==='auth');
ck('ping 버전',call({action:'ping'}).v===2);
let g=call({action:'get',have:{data:0,db:0}});ck('get 초기',g.ok&&g.v===2&&g.data.rev===0&&!('data' in g.data));
ck('put',call({action:'put',key:'data',baseRev:0,data:{members:[1]}}).rev===1);
ck('put 충돌',call({action:'put',key:'data',baseRev:0,data:{}}).conflict===true);
ck('put 강제',call({action:'put',key:'data',baseRev:0,force:true,data:{members:[2]}}).rev===2);
g=call({action:'get',have:{data:1,db:0}});ck('get 변경분만',g.data.data.members[0]===2&&!('data' in g.db));
const img='data:image/jpeg;base64,'+Buffer.from('fakejpegbytes').toString('base64');
ck('phput',call({action:'phput',id:'p_abc123def456',data:img}).ok&&folders['nbf-class-photos'].files[0].name==='p_abc123def456.jpg');
ck('phget 왕복 동일',call({action:'phget',id:'p_abc123def456'}).data===img);
ck('phput 덮어쓰기 = 1장',call({action:'phput',id:'p_abc123def456',data:img}).ok&&folders['nbf-class-photos'].files.filter(f=>!f.trashed).length===1);
ck('잘못된 id 거부',call({action:'phput',id:'../x',data:img}).ok===false&&call({action:'phget',id:'data'}).ok===false);
ck('사진 아닌 내용 거부',call({action:'phput',id:'p_abc123def457',data:'hello'}).ok===false);
ck('없는 사진',call({action:'phget',id:'p_zzzzzzzz'}).data===null);
ck('phdel',call({action:'phdel',ids:['p_abc123def456','bad']}).ok&&folders['nbf-class-photos'].files.every(f=>f.trashed));
console.log('fails',fails)

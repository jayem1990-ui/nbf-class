import json,glob
d=json.load(open('data.json',encoding='utf8'))
d['lists']['body']=[x for x in d['lists']['body'] if not x.startswith('·')]
ev=json.load(open('ev.json',encoding='utf8'))
J=lambda o:json.dumps(o,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
js=''.join(open(f,encoding='utf8').read()+'\n' for f in sorted(glob.glob('src/*.js')))
assert js.count('/*DATA*/')==1 and js.count('/*EV*/')==1
pub={'ex':[],'routines':[],'lists':d['lists'],'asof':''}
json.dump({'app':'nbf-class-db','v':1,'at':d.get('asof',''),'db':d},open('../운동DB_루틴.json','w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
js=js.replace('/*DATA*/',J(pub)).replace('/*EV*/',J(ev))
out=open('src/0_head.html',encoding='utf8').read()+'<script>\n'+js+'</script>\n</body>\n</html>\n'
open('../index.html','w',encoding='utf8').write(out)
open('app.js','w',encoding='utf8').write(js)
print('built',len(out))

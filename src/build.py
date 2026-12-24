import json,re,os
HERE=os.path.dirname(os.path.abspath(__file__))
L=open(HERE+'/euro2026.html',encoding='utf8').read().split('\n')
def ix(p,s=0): return next(i for i in range(s,len(L)) if L[i].startswith(p))
# もとの euro2026 の4地域(ポーランド、ウクライナ、バルカン、北欧・バルト)の文章の直し。(直す前, 直した後, 出てくる数)
FIX=[
 # ポーランド
 ('["1791年","5月3日憲法"],["1794年","コシチュシュコの蜂起"],["1793年・1795年","第2次・第3次分割でポーランドが消滅"]',
  '["1791年","5月3日憲法"],["1793年","第2次ポーランド分割"],["1794年","コシチュシュコの蜂起"],["1795年","第3次分割でポーランドが消滅"]',1),
 ('1791年には、ヨーロッパで初めての近代的な成文憲法「5月3日憲法」が定められましたが、','1791年には、ヨーロッパで最初の近代的な成文憲法とされる「5月3日憲法」が定められましたが、',1),
 ('"ロシア(モスクワ大公国)"','"ロシア(モスクワ国家)"',2),  # 1547年からはツァーリの国。北欧・バルトの1600年ごろにもある
 # ウクライナ
 ('2026年11月現在も戦争は続いており、停戦に向けた話し合いが行われていますが、まとまっていません。',
  '2026年12月現在も戦争は続いています。年末年始の短い停戦は合意されましたが、戦争を終わらせる話し合いはまとまっていません。',1),
 # バルカン
 ('ローマは前2世紀からバルカン半島に進出し、','ローマは前3世紀の終わりからバルカン半島に進出し、',1),
 ('["1346年","セルビアのドゥシャンが皇帝を名乗る"],["1330年ごろ・1359年","ワラキア公国、モルドヴァ公国が成立"]',
  '["1330年ごろ","ワラキア公国が成立"],["1346年","セルビアのドゥシャンが皇帝を名乗る"],["1359年ごろ","モルドヴァ公国が成立"]',1),
 ('"title":"オスマン帝国の最大期"','"title":"オスマン帝国の全盛期"',1),
 # 北欧・バルト
 ('各国はソビエト・ロシアなどとの独立戦争をへて、1920年に独立を認めさせます。',
  'フィンランドの独立は、まもなくソビエト・ロシアに認められました。バルト三国は独立戦争をへて、1920年に独立を認めさせます。',1),
 ('["1920年","ソビエト・ロシアがフィンランドとバルト三国の独立を認める"]','["1920年","ソビエト・ロシアがバルト三国の独立を認める"]',1),
]
for a_,b_,n_ in FIX:
    c_=sum(l.count(a_) for l in L); assert c_==n_,(c_,a_)
    L=[l.replace(a_,b_) for l in L]
get=lambda n: L[ix('const '+n+'=')].split('=',1)[1].rstrip().rstrip(';')
D=json.loads(get('D'))
css='\n'.join(L[ix('/* ===== バルカン史ページ'):ix('/* ===== 写真ポップアップ')])
i0=next(i for i,l in enumerate(L) if '#europe-page{' in l)
css='\n'.join(L[i0:ix('/* ===== バルカン史ページ')])+css
html='\n'.join(L[ix('<section id="europe-page"'):ix('<section id="slide"')])
js='\n'.join(L[ix('// ===== ヨーロッパ全体ページ'):ix("document.getElementById('fs')")])
MADE=['france','germany','central','italy','iberia','greece']
plan=json.load(open(HERE+'/plan.json',encoding='utf8'))
def cut(s,a,b='',n=1):
    assert a in s,a; return s.replace(a,b)
js=re.sub(r"^document\.getElementById\('(go-[a-z-]+|e-back|t-back|h-back)'\)\.onclick.*$",'',js,flags=re.M)
js=re.sub(r"^document\.querySelectorAll\('#h-eds button'\).*$",'',js,flags=re.M)
js=re.sub(r"\$\{c\.visited\?.*?:''\}",'',js)
js=cut(js,"hSvg.setAttribute('viewBox',`0 0 ${HD.W} ${HD.H}`)","hSvg.setAttribute('viewBox',HD.vb||`0 0 ${HD.W} ${HD.H}`)")
js=cut(js,"const HNEU='#ece8de';","const HNEU='#ece8de';\n__REG__")
js=cut(js,"width:HD.W+100,height:HD.H+100","width:HD.W+1900,height:HD.H+1900")
js=cut(js,"document.getElementById('h-name').textContent=HED[ed];","")
js=re.sub(r"function hShow\(i\)\{\n",lambda m:m.group(0)+"  if(HD.plan)i=(i+HD.scenes.length)%HD.scenes.length;\n",js)
js=cut(js,"  hHi=-1;\n}\nconst tip","  hHi=-1; hAfter();\n}\nconst tip")
js=re.sub(r"else if\(ev\.key==='Escape'\)\{hPage.*?\}\},true\);","},true);",js)
js=re.sub(r"^document\.addEventListener\('keydown',ev=>\{if\(ev\.key==='Escape'&&tPage.*$",'',js,flags=re.M)
html=re.sub(r'<button[^>]*(?:e-back|h-back)[^>]*>.*?</button>','',html)
eds='<div class="h-eds" id="h-eds"></div>'
html=re.sub(r'<h2 id="h-name">.*?</h2>','',html)
html=re.sub(r'<div class="h-eds".*?</div>',eds,html)
tg=re.findall(r'<button type="button" class="h-tg.*?</button>',html); assert len(tg)==2
for t in tg: html=html.replace(t,'')
html=html.replace('<div id="h-tip"></div>','<div class="h-tgs">'+''.join(tg)+'</div><div id="h-tip"></div>')
html=html.replace('<div class="h-yr" id="h-yr">','<div class="h-plan" id="h-plan">準備中:場面の案だけを入れています</div><div class="h-yr" id="h-yr">')
src=open(HERE+'/shell.html',encoding='utf8').read()
reg=open(HERE+'/reg.js',encoding='utf8').read().replace('__PLAN__',json.dumps(plan,ensure_ascii=False)).replace('/*MADE*/{}','{'+','.join(k+':'+open(HERE+'/maps/out/'+k+'.json',encoding='utf8').read() for k in MADE)+'}')
js=js.replace('__REG__',reg)
a="const big=e.m.length>9?15:e.m.length>5?17:19; mline(hLab,e.m,e.lp.x,e.lp.y,'h-lab',big); });"
js=cut(js,"  s.ents.forEach(e=>{ if(!e.lp||!e.m)return;","  const lk=Math.min(1.45,Math.max(1,620/(hSvg.clientWidth||620)));\n  s.ents.forEach(e=>{ if(!e.lp||!e.m)return;")
js=cut(js,a,"const wk=(s.wk||1)*lk,big=(e.m.length>9?15:e.m.length>5?17:19)*wk; mline(hLab,e.m,e.lp.x,e.lp.y,'h-lab',big); });\n  (s.labels||[]).forEach(l=>mline(hLab,l.t,l.x,l.y,'h-lab',15*(s.wk||1)*lk));\n  (s.dots||[]).forEach(l=>{const k=(s.wk||1)*lk,fs=14*k,d=l.p||'r';hel('circle',{cx:l.x,cy:l.y,r:3.6*k,class:'h-dot'},hLab);const t=mline(hLab,l.t,l.x+(d==='r'?7*k:d==='l'?-7*k:0),l.y+(d==='t'?-12*k:d==='b'?13*k:0),'h-lab h-city',fs);t.style.textAnchor=d==='r'?'start':d==='l'?'end':'middle';});\n  if(HD.vb&&!HD.plan)hSvg.setAttribute('viewBox',s.vb||HD.vb);")
js=cut(js,"hMesh=hel('path',{class:'h-mesh'});","hSub=hel('path',{class:'h-sub'}); hMesh=hel('path',{class:'h-mesh'});")
js=cut(js,"const HNEU=","let hSub;\nconst HNEU=")
js=cut(js,"hMesh.setAttribute('d',s.mesh||'');","hMesh.setAttribute('d',s.mesh||''); hSub.setAttribute('d',s.sub||'');")
js=cut(js,"hel('rect',{x:-50,y:-50","hel('rect',{x:-900,y:-900")
used={k:v for k,v in D['flags'].items()}
out=src.replace('/*CSS*/',css).replace('<!--PAGES-->',html).replace('/*FLAGS*/',json.dumps(used,ensure_ascii=False)).replace('/*JS*/',js)
out=re.sub(r',"visited":(?:true|false)','',out)  # 旅の印は使わない
open(HERE+'/../index.html','w',encoding='utf8').write(out)
print(len(out), re.findall('.{12}(?:旅の|訪問|visited:|今回).{12}',re.sub(r'"visited":\w+','',out))[:10])

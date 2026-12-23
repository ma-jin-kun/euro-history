const PLAN=__PLAN__;
const REG=[
 {k:'france',c:'#7f9fd6',cc:['fr','mc'],vb:[215,520,270,235]},
 {k:'germany',c:'#8e98a4',cc:['de'],vb:[395,420,250,215]},
 {k:'iberia',c:'#e3b04f',cc:['es','pt','ad'],vb:[60,650,330,290]},
 {k:'italy',c:'#8dbb84',cc:['it','sm','va'],vb:[405,625,345,310]},
 {k:'greece',c:'#6fbfc4',cc:['gr'],vb:[640,765,270,235]},
 {k:'central',c:'#b57fb8',cc:['at','cz','sk','hu'],vb:[500,515,270,225]},
 {k:'poland',c:'#e39aae',cc:['pl'],name:'ポーランドの歴史',tab:'ポーランド'},
 {k:'ukraine',c:'#c9b458',cc:['ua'],name:'ウクライナの歴史',tab:'ウクライナ'},
 {k:'balkan',c:'#d58a6c',cc:['ro','bg','rs','me','mk','al','ba','hr','si','xk'],name:'バルカン半島の歴史',tab:'バルカン'},
 {k:'nordic',c:'#a99bd0',cc:['se','no','dk','fi','ee','lv','lt'],name:'北欧・バルトの歴史',tab:'北欧・バルト'}];
REG.forEach(r=>{const p=PLAN[r.k]; if(!p)return; r.name=p.name;r.tab=p.tab;r.plan=true;
  const cs=r.cc.filter(k=>byK[k]&&!byK[k].micro);
  const fill=E.land.map(l=>cs.indexOf(l.k));
  const tint=['#a9bfe6','#c4d6a4','#f0d08a','#a5cfd0'];
  HDS[r.k]={W:E.W,H:E.H,vb:r.vb.join(' '),plan:true,units:E.land.map(l=>l.d),coast:'',borders:E.land.map(l=>l.d).join(''),present:[],
    scenes:p.s.map(s=>({chip:s[0],year:s[1],title:s[2],desc:s[3],events:[],mesh:'',fill,ents:cs.map((k,i)=>({name:byK[k].ja+'(いまの国)',color:i?tint[i]:r.c,m:'',lp:null}))}))};
});
const yearOf=c=>c==='現在'?2026:c.startsWith('前')?-parseInt(c.slice(1)):parseInt(c);
const nearest=(k,y)=>HDS[k].scenes.reduce((b,s,i,a)=>Math.abs(yearOf(s.chip)-y)<Math.abs(yearOf(a[b].chip)-y)?i:b,0);
const MADE=/*MADE*/{};
Object.keys(MADE).forEach(k=>{HDS[k]=MADE[k];const r=REG.find(r=>r.k===k);r.plan=false;r.isNew=true;});

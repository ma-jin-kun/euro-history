// 使い方: node mk.mjs <地域>  → out/<地域>.json(歴史ページの地図データ)
// ed/<地域>.mjs が出すもの
//   VIEW [西,南,東,北]  ふだんの表示範囲 / WIDE scene.wide のときの範囲 / DATA 使う地物の範囲
//   FINE  州・県まで分ける国(iso2) / UNIT(国,名前,地方,経度,緯度) 単位の名前を自分で決める(undefined なら既定)
//   CUT   [[単位, 多角形, 新しい単位], ...] 州の途中で分けるとき / SCENES 場面 / PRESENT いまの国名
//   scene.sub 単位の名前 → まとまりの名前(まとまりの境に細い線を引く)
//   SIMPLE 線の細かさ / ISLE 残す島の大きさ
import fs from 'fs';import * as d3 from 'd3-geo';import {topology} from 'topojson-server';import * as tc from 'topojson-client';import * as ts from 'topojson-simplify';import pc from 'polygon-clipping';
const ed=process.argv[2];const M=await import(`./ed/${ed}.mjs`);
const A=JSON.parse(fs.readFileSync('ne_10m_admin_1_states_provinces.geojson'));
const views=[M.VIEW,...M.SCENES.map(s=>s.view||(s.wide?M.WIDE:null)).filter(Boolean)];
const mm=i=>(i<2?Math.min:Math.max)(...views.map(v=>v[i]));
const [x0,y0,x1,y1]=M.DATA||[mm(0)-14,mm(1)-3,mm(2)+14,mm(3)+3];
const FINE=new Set(M.FINE);
const FIX={KOS:'XK',CYN:'CYN',FRA:'FR',NOR:'NO'};
const wal=['East Wales','West Wales and the Valleys'],sco=['Eastern','Highlands and Islands','North Eastern','South Western'];
const mp=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates;
const cen=P=>{const r=P.map(q=>q[0]).sort((a,b)=>b.length-a.length)[0];const X=r.map(p=>p[0]),Y=r.map(p=>p[1]);return [(Math.min(...X)+Math.max(...X))/2,(Math.min(...Y)+Math.max(...Y))/2];};
const rev=m=>m.map(q=>q.map(g=>g.slice().reverse()));
let feats=[];
for(const f of A.features){const p=f.properties;if(!f.geometry)continue;
  const polys=mp(f.geometry).filter(q=>q[0].some(([x,y])=>x>x0&&x<x1&&y>y0&&y<y1));if(!polys.length)continue;
  const c=FIX[p.adm0_a3]||(/^[A-Z]{2}$/.test(p.iso_a2||'')?p.iso_a2:'-'+p.adm0_a3);
  let u=M.UNIT&&M.UNIT(c,p.name,p.region,...cen(polys));
  if(!u){
    if(c==='GB')u='GB:'+(wal.includes(p.region)?'wal':sco.includes(p.region)?'sco':p.region==='Northern Ireland'?'ni':'en');
    else if(c==='MC')u=FINE.has('FR')?'FR:Alpes-Maritimes':'FR';
    else if(c==='IT')u=FINE.has('IT')?'IT:'+p.region+(M.ITPROV?':'+p.name:''):'IT';
    else u=FINE.has(c)?c+':'+p.name:c;
  }
  feats.push([u,c,polys]);}
// 市町村まで細かい国は、すき間の点が残らないように1つにまとめる
for(const u of ['SI','SI:w','SI:e','MK','LV']){const L=feats.filter(f=>f[0]===u);if(L.length<2)continue;
  const m=pc.union(...L.map(f=>f[2])).map(q=>[q[0],...q.slice(1).filter(r=>Math.abs(d3.geoArea({type:'Polygon',coordinates:[r]})-(d3.geoArea({type:'Polygon',coordinates:[r]})>6?4*Math.PI:0))>1e-6)]);
  feats=[...feats.filter(f=>f[0]!==u),[u,L[0][1],rev(m)]];}
const whole=feats;
for(const [key,ring,n] of M.CUT||[]){const b=[[...ring,ring[0]]];let hit=0;
  feats=feats.flatMap(([u,c,P])=>{if(u!==key)return [[u,c,P]];const a=pc.intersection(P,b);if(!a.length)return [[u,c,P]];hit++;const r=pc.difference(P,b);return [[n,c,rev(a)],...(r.length?[[u,c,rev(r)]]:[])];});
  if(!hit)console.log('分けられない',key,n);}
const names=[...new Set(feats.map(f=>f[0]))];const uIdx=new Map(names.map((n,i)=>[n,i]));
const make=fs=>{let topo=topology({a:{type:'FeatureCollection',features:fs.map(([u,cc,co])=>({type:'Feature',properties:{u,cc},geometry:{type:'MultiPolygon',coordinates:co}}))}},2e5);
topo=ts.presimplify(topo,ts.sphericalTriangleArea);
// ふだんの範囲の外は線を粗くして軽くする
const [vx0,vy0,vx1,vy1]=M.VIEW;for(const arc of topo.arcs)if(!arc.some(([x,y])=>x>vx0-1&&x<vx1+1&&y>vy0-1&&y<vy1+1))for(const p of arc)if(isFinite(p[2]))p[2]*=.12;
topo=ts.simplify(topo,M.SIMPLE||2.2e-7);return ts.filter(topo,ts.filterWeight(topo,M.ISLE||6e-7,ts.sphericalRingArea));};
const topo=make(feats),topoW=make(whole); // topoW: 海岸線といまの国境は、分ける前の形から引く
const G=topo.objects.a.geometries;const units=names.map(n=>G.filter(g=>g.properties.u===n));
const [a,b,c,d]=M.VIEW;const W=1000,H=Math.round(W*(d-b)/((c-a)*Math.cos((b+d)/2*Math.PI/180)));
const proj=d3.geoConicConformal().parallels([b+(d-b)*.2,d-(d-b)*.2]).rotate([-(a+c)/2,0]);
const pts=(X0,Y0,X1,Y1)=>({type:'MultiPoint',coordinates:[0,.25,.5,.75,1].flatMap(t=>[[X0+(X1-X0)*t,Y0],[X0+(X1-X0)*t,Y1]])});
proj.fitExtent([[0,0],[W,H]],pts(...M.VIEW));
const free=d3.geoPath(proj);
const boxOf=v=>{const q=free.bounds(pts(...v));let ww=q[1][0]-q[0][0],wh=q[1][1]-q[0][1];const cx=(q[0][0]+q[1][0])/2,cy=(q[0][1]+q[1][1])/2,r=W/H;if(ww/wh>r)wh=ww/r;else ww=wh*r;return [cx-ww/2,cy-wh/2,ww,wh].map(n=>+n.toFixed(1));};
const boxes=[[0,0,W,H],...views.slice(1).map(boxOf)];
const ext=[[Math.min(...boxes.map(q=>q[0]-q[2]*.4)),Math.min(...boxes.map(q=>q[1]-q[3]*.25))],[Math.max(...boxes.map(q=>q[0]+q[2]*1.4)),Math.max(...boxes.map(q=>q[1]+q[3]*1.25))]];
proj.clipExtent(ext);
const gp=d3.geoPath(proj).digits(1);
// 絶対座標の道筋を、短い相対座標に直す
const rel=s=>{if(!s)return '';let out='',X=0,Y=0,sx=0,sy=0;const n=v=>{const t=(Math.abs(v)%10===0?String(v/10):(v/10).toFixed(1)).replace(/^(-?)0\./,'$1.');return t;};
  for(const m of s.matchAll(/([MLZ])(?:(-?[\d.]+),(-?[\d.]+))?/g)){if(m[1]==='Z'){out+='z';X=sx;Y=sy;continue;}const x=Math.round(m[2]*10),y=Math.round(m[3]*10);
    if(m[1]==='M'){out+='M'+n(x)+','+n(y);sx=x;sy=y;}else{const dx=x-X,dy=y-Y;if(!dx&&!dy)continue;const q=n(dy);out+='l'+n(dx)+(q[0]==='-'?'':',')+q;}X=x;Y=y;}
  return out.replace(/l([^lMz]+)(?=l)/g,'l$1').replace(/(l[^lMz]+)((?:l[^lMz]+)+)/g,(_,f,r)=>f+r.replace(/l(-?)/g,(q,g)=>g||' '));};
const P=x=>rel(gp(x)||'');
const match=(k,n)=>k.endsWith(':')?n.startsWith(k):(n===k||n.startsWith(k+':'));
const fill=s=>names.map(n=>{for(const [ks,id] of s.rules)for(const k of [].concat(ks))if(match(k,n)){if(id===null)return -1;const i=s.ents.findIndex(e=>e.id===id);if(i<0)throw Error(s.chip+' '+id);return i;}return -1;});
const xy=(x,y)=>{const p=proj([x,y]);if(!p)throw Error('範囲外 '+x+','+y);return {x:+p[0].toFixed(1),y:+p[1].toFixed(1)};};
// 書きまちがいと、名札が正しい色の上にあるかを調べる
const inR=(r,x,y)=>{let k=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])k=!k;return k;};
const at=(x,y)=>{const f=feats.find(([, ,P])=>P.some(q=>inR(q[0],x,y)&&!q.slice(1).some(h=>inR(h,x,y))));return f?f[0]:null;};
const F=M.SCENES.map(fill);
M.SCENES.forEach((s,k)=>{const f=F[k];
  for(const [ks] of s.rules)for(const q of [].concat(ks))if(!names.some(n=>match(q,n)))console.log('名前なし',s.chip,q);
  s.ents.forEach((e,i)=>{if(!f.includes(i))console.log('色なし',s.chip,e.name);if(!e.at)return;const u=at(...e.at);if(!u||f[uIdx.get(u)]!==i)console.log('名札ずれ',s.chip,e.name,u||'海');});
  const main=names.filter((n,i)=>f[i]<0&&(M.MUST||[]).some(m=>match(m,n)));if(main.length)console.log('色のない単位',s.chip,main.join(' '));});
const out={W,H,vb:`0 0 ${W} ${H}`,units:units.map(gs=>P(tc.merge(topo,gs))),coast:P(tc.mesh(topoW,topoW.objects.a,(p,q)=>p===q)),borders:P(tc.mesh(topoW,topoW.objects.a,(p,q)=>p!==q&&p.properties.cc!==q.properties.cc)),
 present:M.PRESENT.map(([t,x,y])=>({t,...xy(x,y)})),
 scenes:M.SCENES.map((s,k)=>{const v=s.view||(s.wide?M.WIDE:null),q=v&&boxOf(v),f=F[k];
  return {chip:s.chip,year:s.year,title:s.title,desc:s.desc,events:s.events,note:s.note||'',...(q?{vb:q.join(' '),wk:+(q[2]/W).toFixed(3)}:{}),labels:(s.labels||[]).map(([t,x,y])=>({t,...xy(x,y)})),dots:(s.dots||[]).map(([t,x,y,p])=>({t,...xy(x,y),...(p?{p}:{})})),
   ents:s.ents.map(e=>({name:e.name,color:e.color,m:e.at?(e.m||e.name):'',lp:e.at?xy(...e.at):null})),fill:f,mesh:P(tc.mesh(topo,topo.objects.a,(p,q)=>p!==q&&f[uIdx.get(p.properties.u)]!==f[uIdx.get(q.properties.u)])),...(s.sub?{sub:P(tc.mesh(topo,topo.objects.a,(p,q)=>p!==q&&s.sub(p.properties.u)!==s.sub(q.properties.u)))}:{})};})};
fs.mkdirSync('out',{recursive:true});const js=JSON.stringify(out);fs.writeFileSync(`out/${ed}.json`,js);
console.log(ed,names.length+'単位',Math.round(js.length/1024)+'KB',W+'x'+H,'解説の字数',out.scenes.map(s=>s.desc.length).join(' '));

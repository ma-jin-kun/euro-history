// 使い方: node mk.mjs <地域>  → out/<地域>.json(euro2026 の歴史ページと同じ形)
import fs from 'fs';import * as d3 from 'd3-geo';import {topology} from 'topojson-server';import * as tc from 'topojson-client';import * as ts from 'topojson-simplify';import pc from 'polygon-clipping';
const ed=process.argv[2];const M=await import(`./ed/${ed}.mjs`);
const [x0,y0,x1,y1]=M.WIDE;
const A=JSON.parse(fs.readFileSync('ne_10m_admin_1_states_provinces.geojson'));
const I2={FRA:'FR',DEU:'DE',BEL:'BE',NLD:'NL',CHE:'CH',ITA:'IT',ESP:'ES',GBR:'GB',POL:'PL',AUT:'AT'};
const O2={PRT:'PT',LUX:'LU',CZE:'CZ',DNK:'DK',IRL:'IE',SVN:'SI',HRV:'HR',HUN:'HU',SVK:'SK',LIE:'LI',AND:'AD',MCO:'FR:Alpes-Maritimes'};
const wal=['East Wales','West Wales and the Valleys'],sco=['Eastern','Highlands and Islands','North Eastern','South Western'];
const box=(a,b,c,d)=>[[[a,b],[c,b],[c,d],[a,d],[a,b]]];
const SPL={'DE:Nordrhein-Westfalen':[box(5,50,6.85,51.45),'DE:nw_l'],'DE:Niedersachsen':[box(5,52.55,10,55),'DE:nis_n']};
const mp=g=>g.type==='Polygon'?[g.coordinates]:g.coordinates;
const feats=[];
for(const f of A.features){const p=f.properties,c=p.adm0_a3;if(!f.geometry)continue;
  let polys=mp(f.geometry).filter(q=>q[0].some(([x,y])=>x>x0-14&&x<x1+14&&y>y0-3&&y<y1+3));if(!polys.length)continue;
  let u=I2[c]?I2[c]+':'+p.name:O2[c]||('-'+c);
  if(c==='GBR')u='GB:'+(wal.includes(p.region)?'wal':sco.includes(p.region)?'sco':p.region==='Northern Ireland'?'ni':'en');
  if(c==='ITA')u='IT:'+p.region;
  if(c==='IRL')u='IE';
  if(SPL[u]){const [b,n]=SPL[u];const rev=m=>m.map(q=>q.map(g=>g.slice().reverse()));const a=rev(pc.intersection(polys,b)),r=rev(pc.difference(polys,b));feats.push([n,I2[c],a]);polys=r;}
  feats.push([u,I2[c]||u,polys]);}
const topo0=topology({a:{type:'FeatureCollection',features:feats.map(([u,cc,co])=>({type:'Feature',properties:{u,cc},geometry:{type:'MultiPolygon',coordinates:co}}))}},2e5);
let topo=ts.presimplify(topo0,ts.sphericalTriangleArea);topo=ts.simplify(topo,+(process.argv[3]||2.2e-7));topo=ts.filter(topo,ts.filterWeight(topo,6e-7,ts.sphericalRingArea));
const G=topo.objects.a.geometries;const names=[...new Set(G.map(g=>g.properties.u))];
const units=names.map(n=>G.filter(g=>g.properties.u===n));const uIdx=new Map(names.map((n,i)=>[n,i]));
const W=1000,H=Math.round(W*(M.VIEW[3]-M.VIEW[1])/((M.VIEW[2]-M.VIEW[0])*Math.cos((M.VIEW[1]+M.VIEW[3])/2*Math.PI/180)));
const [a,b,c,d]=M.VIEW;
const proj=d3.geoConicConformal().parallels([b+2,d-2]).rotate([-(a+c)/2,0]);
const pts=(X0,Y0,X1,Y1)=>({type:'MultiPoint',coordinates:[[X0,Y0],[(X0+X1)/2,Y0],[X1,Y0],[X0,Y1],[(X0+X1)/2,Y1],[X1,Y1]]});
proj.fitExtent([[0,0],[W,H]],pts(...M.VIEW));
const free=d3.geoPath(proj).bounds(pts(x0,y0,x1,y1));const pad=0;
const wb=[free[0][0]+pad,free[0][1]+pad,free[1][0]-pad,free[1][1]-pad];
// 広い表示は 1000:H と同じ縦横比にそろえる
let ww=wb[2]-wb[0],wh=wb[3]-wb[1];{const r=W/H;if(ww/wh>r)ww=wh*r;else wh=ww/r;}const cx=(wb[0]+wb[2])/2,cy=(wb[1]+wb[3])/2;const wvb=[cx-ww/2,cy-wh/2,ww,wh].map(v=>+v.toFixed(1));
proj.clipExtent([[wvb[0]-ww*.35,wvb[1]-5],[wvb[0]+ww*1.35,wvb[1]+wh+5]]);
const path=d3.geoPath(proj).digits(1);
const P=x=>path(x)||'';
const U=units.map(gs=>P(tc.merge(topo,gs)));
const fill=s=>names.map(n=>{for(const [ks,id] of s.rules){for(const k of [].concat(ks)){if(k.endsWith(':')?n.startsWith(k):(n===k||n.startsWith(k+':')))return id===null?-1:(()=>{const i=s.ents.findIndex(e=>e.id===id);if(i<0)throw Error(s.chip+id);return i;})();}}return -1;});
// 割り当ての名前の書きまちがいを調べる
for(const s of M.SCENES)for(const [ks] of s.rules)for(const k of [].concat(ks))if(!names.some(n=>k.endsWith(':')?n.startsWith(k):(n===k||n.startsWith(k+':'))))console.log('名前なし',s.chip,k);
const xy=(x,y)=>{const p=proj([x,y]);return {x:+p[0].toFixed(1),y:+p[1].toFixed(1)};};
const out={W,H,vb:`0 0 ${W} ${H}`,wide:wvb.join(' '),wk:+(ww/W).toFixed(3),units:U,coast:P(tc.mesh(topo,topo.objects.a,(p,q)=>p===q)),borders:P(tc.mesh(topo,topo.objects.a,(p,q)=>p!==q&&p.properties.cc!==q.properties.cc)),
 present:M.PRESENT.map(([t,x,y])=>({t,...xy(x,y)})),
 scenes:M.SCENES.map(s=>{const f=fill(s);s.ents.forEach((e,i)=>{if(!f.includes(i))console.log('色なし',s.chip,e.name);});
  return {chip:s.chip,year:s.year,title:s.title,desc:s.desc,events:s.events,note:s.note||'',wide:!!s.wide,labels:(s.labels||[]).map(([t,x,y])=>({t,...xy(x,y)})),ents:s.ents.map(e=>({name:e.name,color:e.color,m:e.at?(e.m||e.name):'',lp:e.at?xy(...e.at):null})),fill:f,mesh:P(tc.mesh(topo,topo.objects.a,(p,q)=>p!==q&&f[uIdx.get(p.properties.u)]!==f[uIdx.get(q.properties.u)]))};})};
// 名札が正しい色の上にあるかを調べる
for(const s of M.SCENES){const f=fill(s);s.ents.forEach((e,i)=>{if(!e.at)return;const k=units.findIndex(gs=>d3.geoContains(tc.merge(topo,gs),e.at));if(k<0||f[k]!==i)console.log('名札ずれ',s.chip,e.name,k<0?'海':names[k]);});}
fs.mkdirSync('out',{recursive:true});fs.writeFileSync(`out/${ed}.json`,JSON.stringify(out));
console.log(ed,names.length,'単位',JSON.stringify(out).length,'文字',W,H,wvb,'字数',out.scenes.map(s=>s.desc.length).join(' '));

// フランスの歴史: 場面ごとの支配勢力の割り当て(単位は県・州。境界はおおよそ)
const F=s=>s.split(',').map(n=>'FR:'+n);
const ILE=F("Paris,Hauts-de-Seine,Seine-Saint-Denis,Val-d'Oise,Yvelines,Essonne,Seien-et-Marne,Val-de-Marne");
const ALS=F('Bas-Rhin,Haute-Rhin'),BEL=F('Territoire de Belfort'),MOS=F('Moselle'),LOR=F('Meuse,Meurthe-et-Moselle,Vosges');
const FC=F('Doubs,Jura,Haute-Saône'),SAV=F('Savoie,Haute-Savoie'),NIC=F('Alpes-Maritimes'),AIN=F('Ain'),COR=F('Haute-Corse,Corse-du-Sud');
const BRE=F("Finistère,Côtes-d'Armor,Ille-et-Vilaine,Morbihan,Loire-Atlantique"),NOR=F('Manche,Calvados,Orne,Eure,Seine-Maritime');
const MAI=F('Mayenne,Sarthe'),ANJ=F('Maine-et-Loire'),TOU=F('Indre-et-Loire'),BLO=F('Loir-et-Cher,Eure-et-Loir'),LOI=F('Loiret');
const POI=F('Vienne,Deux-Sèvres,Vendée,Charente,Charente-Maritime'),LIM=F('Haute-Vienne,Creuse,Corrèze'),PER=F('Dordogne');
const GAS=F('Gironde,Landes,Gers,Pyrénées-Atlantiques,Hautes-Pyrénées,Lot-et-Garonne');
const TLS=F('Haute-Garonne,Tarn,Tarn-et-Garonne,Aveyron,Lot,Gard,Hérault,Aude,Lozère,Ariège'),ROU=F('Pyrénées-Orientales');
const PRO=F('Bouches-du-Rhône,Var,Alpes-de-Haute-Provence'),VAU=F('Vaucluse'),DAU=F('Isère,Drôme,Hautes-Alpes'),ARD=F('Ardèche');
const BOU=F("Côte-d'Or,Saône-et-Loire,Nièvre,Yonne"),CHA=F('Ardennes,Marne,Aube,Haute-Marne'),PIC=F('Aisne,Oise,Somme'),ART=F('Nord,Pas-de-Calais');
const CHER=F('Cher'),INDRE=F('Indre'),ALL=F('Allier'),AUV=F('Puy-de-Dôme,Cantal,Haute-Loire'),RHO=F('Rhône'),FOR=F('Loire');
const FLA=['BE:West Flanders','BE:East Flanders'],CAT=['ES:Gerona','ES:Barcelona','ES:Tarragona','ES:Lérida'],ARA=['ES:Huesca','ES:Zaragoza','ES:Teruel'];
const WCH=['CH:Vaud','CH:Valais','CH:Genève','CH:Neuchâtel','CH:Fribourg','CH:Jura'];
const NIT=['IT:Piemonte',"IT:Valle d'Aosta",'IT:Liguria','IT:Lombardia','IT:Veneto','IT:Trentino-Alto Adige','IT:Friuli-Venezia Giulia','IT:Emilia-Romagna','IT:Toscana'];
const MIT=['IT:Umbria','IT:Marche','IT:Lazio'],SIT=['IT:Abruzzo','IT:Molise','IT:Campania','IT:Apulia','IT:Basilicata','IT:Calabria'];
const DDR=['DE:Brandenburg','DE:Berlin','DE:Mecklenburg-Vorpommern','DE:Sachsen','DE:Sachsen-Anhalt','DE:Thüringen'];
const e=(id,name,color,o={})=>({id,name,color,...o});
const C={fr:'#7f9fd6',fr2:'#a9c0ea',eng:'#e08a7d',bur:'#c98fc0',hre:'#cdc8b8',sp:'#e8c35f',rome:'#a58fd6',it:'#9ccaa7',dut:'#f3a05a',sav:'#b9d27a',lor:'#d9b38c',pap:'#f2e08a',bre:'#8cc7b5',ara:'#f0cf84',ger:'#a8a097',sw:'#c5b0a0',nor:'#8fbfd8',ge:'#b0b46a',neu:'#dcd6c6',mus:'#a5c98a'};
const OUT=['DE:','AT','NL:','BE:','LU','CH:','CZ','LI'];
export const WIDE=[-11,35.5,19,56];
export const SCENES=[
{chip:'前50',year:'紀元前50年ごろ',title:'ガリアとローマ',
 desc:'いまのフランスにあたる土地は、ローマ人から「ガリア」と呼ばれ、ケルト系の人びとの部族が多く暮らしていました。地中海沿いは、前2世紀の終わりごろにはローマの属州となっています。前58年からカエサルが遠征を始め、前52年のアレシアの戦いでウェルキンゲトリクスの率いる連合軍を破りました。ガリアはローマの支配に入り、街道や都市、ラテン語が広まっていきます。',
 events:[['前121年ごろ','南部がローマの属州になる'],['前58〜前51年','カエサルのガリア遠征'],['前52年','アレシアの戦い'],['前43年','ルグドゥヌム(いまのリヨン)がつくられる']],
 ents:[e('cel','ケルト人の部族(ローマが征服)',C.fr,{m:'ケルト人の部族',at:[2.3,47.2]}),e('bel','ベルガエ人の部族(ローマが征服)',C.nor,{m:'ベルガエ人',at:[3.6,49.9]}),e('aqu','アクイタニ人の部族(ローマが征服)',C.fr2,{m:'アクイタニ人',at:[-0.1,43.9]}),
  e('rom','ローマの属州と領土',C.rome,{m:'ローマの属州',at:[4.6,43.95]}),e('alp','アルプスの部族(まだ独立)',C.sw,{m:'アルプスの部族',at:[7.6,46.1]}),e('gem','ゲルマン人の部族',C.hre,{m:'ゲルマン人',at:[9.3,49.8]}),e('bri','ブリトン人の部族',C.ge,{m:'ブリトン人',at:[-1.5,51.3]})],
 rules:[[[...PRO,...VAU,...F('Isère,Drôme,Haute-Garonne,Aude,Hérault,Gard,Tarn'),...ROU,...ARD,'ES:'],'rom'],[[...F('Savoie,Hautes-Alpes'),...NIC,'CH:Valais','CH:Ticino','CH:Graubünden','CH:Uri',"IT:Valle d'Aosta",'IT:Trentino-Alto Adige','AT'],'alp'],[COR,'rom'],[['IT:'],'rom'],
  [[...GAS,...F('Ariège')],'aqu'],[[...PIC,...ART,...F('Ardennes,Marne,Seine-Maritime'),'BE:','LU','DE:Rheinland-Pfalz','DE:Saarland','DE:nw_l'],'bel'],[['FR:','CH:'],'cel'],[['DE:','NL:'],'gem'],['GB:','bri']]},
{chip:'500',year:'500年ごろ',title:'フランク王国のはじまり',
 desc:'ゲルマン人の移動のなかで、476年に西ローマ帝国がほろぶと、ガリアはいくつもの王国に分かれました。北部では、フランク人の王クローヴィスが勢力を広げます。クローヴィスは500年前後にカトリックの洗礼を受け、ローマ系の住民や教会の支持を得ました。507年には西ゴート王国を破って南西部を手に入れます。地図は、その直前のようすです。',
 events:[['481年ごろ','クローヴィスがフランク人の王になる'],['486年','ソワソンの戦いで北ガリアをおさえる'],['500年前後','クローヴィスがカトリックの洗礼を受ける'],['507年','ヴイエの戦いで西ゴート王国を破る']],
 ents:[e('fr','フランク王国',C.fr,{at:[2.4,49.1]}),e('vis','西ゴート王国',C.sp,{at:[0.8,44.9]}),e('bur','ブルグント王国',C.bur,{m:'ブルグント\n王国',at:[5.3,46.0]}),e('ost','東ゴート王国',C.it,{at:[9.3,45.2]}),
  e('ale','アレマン人',C.lor,{at:[9.0,48.2]}),e('bre','ブルトン人',C.bre,{at:[-3.0,48.2]}),e('van','ヴァンダル王国',C.dut,{m:'ヴァンダル王国',at:[9.1,42.2]}),e('ang','アングロ・サクソン人とブリトン人',C.eng,{m:'アングロ・サクソン人',at:[-0.8,51.4]})],
 rules:[[BRE.filter(x=>!x.includes('Loire')),'bre'],[[...COR,'IT:Sardegna'],'van'],[[...FC,...BEL,...SAV,...AIN,...RHO,...FOR,...DAU,...ARD,...VAU,...F("Côte-d'Or,Saône-et-Loire,Nièvre"),...WCH],'bur'],[[...ALS,'CH:','DE:Baden-Württemberg'],'ale'],
  [[...POI,...LIM,...PER,...GAS,...TLS,...ROU,...PRO,...NIC,...CHER,...INDRE,...ALL,...AUV,...TOU,'ES:'],'vis'],[['IT:'],'ost'],[['FR:','BE:','LU','DE:Rheinland-Pfalz','DE:Saarland','DE:nw_l','DE:Hessen'],'fr'],['GB:','ang']]},
{chip:'843',year:'843年',title:'カール大帝の帝国とその分割',wide:true,
 desc:'フランク王国のカール大帝(シャルルマーニュ)は、西ヨーロッパの広い範囲をまとめ、800年にローマ教皇から皇帝の冠を受けました。しかし、孫の代に争いがおこり、843年のヴェルダン条約で帝国は3つに分けられます。西フランク王国はのちのフランス、東フランク王国はのちのドイツのもとになりました。中部フランク王国は、このあとさらに分かれます。',
 events:[['732年','トゥール・ポワティエ間の戦い'],['751年','ピピンが王となる(カロリング朝)'],['800年','カール大帝が皇帝の冠を受ける'],['843年','ヴェルダン条約で帝国が3つに分かれる']],
 ents:[e('w','西フランク王国',C.fr,{at:[1.2,46.9]}),e('m','中部フランク王国',C.bur,{at:[7.6,45.0]}),e('o','東フランク王国',C.dut,{at:[10.8,49.8]}),e('bre','ブルターニュ',C.bre,{at:[-3.3,48.2]}),e('mus','後ウマイヤ朝(イスラム)',C.mus,{m:'後ウマイヤ朝',at:[-4.2,38.9]}),
  e('ast','アストゥリアス王国',C.sp,{m:'アストゥリアス',at:[-6.2,43.0]}),e('ang','アングロ・サクソン諸王国',C.eng,{m:'アングロ・\nサクソン諸王国',at:[-1.3,52.4]}),e('byz','東ローマ帝国領と南イタリアの諸公国',C.rome,{m:'南イタリア',at:[15.6,40.8]})],
 rules:[[BRE.filter(x=>!x.includes('Loire')),'bre'],[[...ALS,...BEL,...MOS,...LOR,...FC,...AIN,...SAV,...NIC,...RHO,...DAU,...ARD,...PRO,...VAU,...COR,'BE:Hainaut','BE:Namur','BE:Luxembourg','BE:Liege','BE:Antwerp','BE:Limburg','BE:Brussels','BE:Flemish Brabant','BE:Walloon Brabant','NL:','LU','DE:nw_l','DE:Rheinland-Pfalz','DE:Saarland',...WCH,...NIT,...MIT],'m'],
  [['FR:',...FLA,'ES:Gerona','ES:Barcelona'],'w'],[['DE:','CH:','AT','LI'],'o'],[['IT:Sardegna'],'byz'],[SIT,'byz'],[['ES:Asturias','ES:Cantabria','ES:Lugo','ES:La Coruña','ES:Pontevedra','ES:Orense','ES:León'],'ast'],[['ES:Navarra','ES:Gipuzkoa','ES:Bizkaia','ES:Álava'],null],[['ES:','PT'],'mus'],['GB:en','ang']]},
{chip:'1000',year:'1000年ごろ',title:'カペー朝の小さな王領',
 desc:'987年、西フランク王国でユーグ・カペーが王に選ばれ、カペー朝が始まりました。しかし、王が直接おさめる土地は、パリとオルレアンのまわりだけでした。ノルマンディー公、アキテーヌ公、フランドル伯などの諸侯は、王の家臣でありながら、自分の領地を国のように治めていました。東のブルグント王国やロレーヌは、まだフランス王国の外にあります。',
 events:[['911年','北欧から来たノルマン人の首長ロロが土地を得る(のちのノルマンディー公国)'],['987年','ユーグ・カペーが王となる(カペー朝)'],['1066年','ノルマンディー公がイングランド王になる']],
 ents:[e('dom','王の直接の領地',C.fr,{m:'王領',at:[2.3,48.35]}),e('nor','ノルマンディー公国',C.nor,{m:'ノルマンディー',at:[0.1,49.0]}),e('bre','ブルターニュ公国',C.bre,{m:'ブルターニュ',at:[-2.8,48.15]}),e('anj','アンジュー伯領',C.lor,{m:'アンジュー',at:[-0.55,47.4]}),e('fla','フランドル伯領',C.sp,{m:'フランドル',at:[3.0,50.7]}),
  e('aqu','アキテーヌ公国',C.eng,{at:[0.9,46.0]}),e('gas','ガスコーニュ公国',C.dut,{at:[-0.2,44.0]}),e('tou','トゥールーズ伯領など南部の諸領',C.ge,{m:'トゥールーズ伯領',at:[2.3,43.75]}),e('bou','ブルゴーニュ公国',C.bur,{m:'ブルゴーニュ',at:[4.2,47.3]}),e('oth','そのほかの諸侯の領地',C.fr2),
  e('arl','ブルグント王国(アルル王国)',C.sav,{m:'ブルグント王国',at:[6.0,45.2]}),e('hre','神聖ローマ帝国',C.hre,{at:[8.8,49.3]}),e('eng','イングランド王国',C.pap,{at:[-1.0,51.4]}),e('cat','カタルーニャの諸伯領',C.ara,{m:'カタルーニャ',at:[1.9,41.95]})],
 rules:[[[...ILE,...LOI],'dom'],[NOR,'nor'],[BRE,'bre'],[ANJ,'anj'],[[...ART,...FLA],'fla'],[[...POI,...LIM,...PER,...AUV],'aqu'],[GAS,'gas'],[TLS,'tou'],[BOU,'bou'],[[...FC,...AIN,...SAV,...NIC,...RHO,...DAU,...ARD,...PRO,...VAU,...WCH],'arl'],[[...ALS,...BEL,...MOS,...LOR,...OUT,...NIT],'hre'],[[...ROU,'ES:Gerona','ES:Barcelona'],'cat'],[COR,null],['FR:','oth'],['GB:en','eng']]},
{chip:'1180',year:'1180年ごろ',title:'イングランド王の広い領地',
 desc:'アンジュー伯のアンリは、1152年にアキテーヌ公国の女性領主アリエノールと結婚し、1154年にはイングランド王ヘンリー2世となりました。こうしてフランスの西半分が、イングランド王の領地になります。形のうえではフランス王の家臣でしたが、その領地は王領よりずっと広いものでした。1180年に即位したフィリップ2世は、のちにノルマンディーなどを取りもどします。',
 events:[['1152年','アンリとアリエノールの結婚'],['1154年','アンリがイングランド王ヘンリー2世になる'],['1180年','フィリップ2世がフランス王になる'],['1204年','フィリップ2世がノルマンディーを取りもどす']],
 ents:[e('dom','フランス王の直接の領地',C.fr,{m:'フランス王領',at:[2.4,48.3]}),e('ang','イングランド王(プランタジネット家)の領地',C.eng,{m:'イングランド王の領地',at:[0.0,46.4]}),e('oth','フランス王国の諸侯の領地',C.fr2,{m:'諸侯の領地',at:[4.4,47.3]}),e('tou','トゥールーズ伯領など',C.ge,{m:'トゥールーズ伯領',at:[2.4,43.8]}),
  e('ara','アラゴン連合王国',C.ara,{at:[0.6,41.7]}),e('hre','神聖ローマ帝国',C.hre,{at:[7.7,48.6]})],
 rules:[[[...ILE,...LOI,...CHER,...F('Oise')],'dom'],[[...NOR,...BRE,...MAI,...ANJ,...TOU,...POI,...LIM,...PER,...GAS,...INDRE,'GB:en'],'ang'],[TLS,'tou'],[[...ROU,...CAT,...ARA],'ara'],[[...ALS,...BEL,...MOS,...LOR,...FC,...AIN,...SAV,...NIC,...RHO,...DAU,...ARD,...PRO,...VAU],'hre'],[COR,null],[['FR:',...FLA],'oth'],[[...OUT,...NIT],'hre']]},
{chip:'1429',year:'1429年ごろ',title:'百年戦争とジャンヌ・ダルク',
 desc:'フランスの王位をめぐって、1337年にイングランドとの百年戦争が始まりました。15世紀の初めには、イングランドがブルゴーニュ公と結び、パリをふくむ北部をおさえます。王太子シャルルは、ロワール川より南を中心に抵抗しました。1429年、ジャンヌ・ダルクの加わった軍がオルレアンを救い、シャルル7世はランスで正式に王となります。戦争は1453年にフランスの勝利で終わりました。',
 events:[['1337年','百年戦争が始まる'],['1415年','アザンクールの戦いでイングランドが大勝'],['1429年','オルレアンの解放、シャルル7世の戴冠'],['1431年','ジャンヌ・ダルクがルーアンで処刑される'],['1453年','百年戦争が終わる']],
 note:'北部は支配がたびたび入れかわりました。地図は、オルレアンが救われる前のおおよその勢力です。',
 ents:[e('ch','シャルル7世に従う地域',C.fr,{m:'シャルル7世の勢力',at:[2.0,45.6]}),e('eng','イングランド王に従う地域',C.eng,{m:'イングランドの勢力',at:[0.8,48.9]}),e('bur','ブルゴーニュ公の領地',C.bur,{m:'ブルゴーニュ公',at:[4.7,47.2]}),e('bre','ブルターニュ公国',C.bre,{m:'ブルターニュ',at:[-2.8,48.15]}),
  e('pro','プロヴァンス伯領',C.ge,{m:'プロヴァンス',at:[6.0,43.75]}),e('pap','教皇の領地(アヴィニョンなど)',C.pap),e('sav','サヴォイア公国',C.sav,{m:'サヴォイア',at:[6.8,45.6]}),e('ara','アラゴン連合王国',C.ara,{at:[0.6,41.7]}),e('hre','神聖ローマ帝国',C.hre,{at:[7.7,48.6]}),e('gen','ジェノヴァ共和国',C.dut,{m:'ジェノヴァ',at:[9.1,42.2]})],
 rules:[[BRE,'bre'],[[...NOR,...ILE,...MAI,...CHA,...F('Eure-et-Loir,Oise,Aisne,Gironde,Landes'),'GB:en','GB:wal'],'eng'],[[...ART,...F("Somme,Côte-d'Or,Saône-et-Loire,Nièvre,Yonne"),...FC,...FLA,'BE:Namur'],'bur'],[PRO,'pro'],[VAU,'pap'],[[...SAV,...AIN,...NIC,"IT:Valle d'Aosta",'IT:Piemonte','CH:Vaud'],'sav'],[[...ROU,...CAT,...ARA,'IT:Sardegna'],'ara'],[[...COR,'IT:Liguria'],'gen'],[[...ALS,...BEL,...MOS,...LOR,...OUT],'hre'],['FR:','ch']]},
{chip:'1600',year:'1600年ごろ',title:'宗教戦争とブルボン朝',
 desc:'16世紀のフランスでは、カトリックと、ユグノーと呼ばれるプロテスタントが激しく争いました(ユグノー戦争)。1589年に王となったアンリ4世はブルボン朝を開き、自分はカトリックに改宗したうえで、1598年にナントの王令を出してプロテスタントの信仰を認めます。このころのフランスは、北も東も南も、スペインの王家であるハプスブルク家の領地にかこまれていました。',
 events:[['1532年','ブルターニュがフランス王国に正式に統合される'],['1562〜1598年','ユグノー戦争'],['1572年','サン・バルテルミの虐殺'],['1589年','アンリ4世が即位(ブルボン朝)'],['1598年','ナントの王令']],
 ents:[e('fr','フランス王国',C.fr,{at:[1.8,46.9]}),e('sp','スペイン王(ハプスブルク家)の領地',C.sp,{m:'スペイン領',at:[-1.2,42.0]}),e('lor','ロレーヌ公国など',C.lor,{m:'ロレーヌ',at:[6.0,48.7]}),e('sav','サヴォイア公国',C.sav,{m:'サヴォイア',at:[6.7,45.6]}),e('pap','教皇の領地(アヴィニョンなど)',C.pap),
  e('dut','オランダ(独立戦争のさなか)',C.dut,{m:'オランダ',at:[5.6,52.1]}),e('hre','神聖ローマ帝国',C.hre,{at:[9.0,50.3]}),e('sw','スイス',C.sw,{at:[8.2,46.9]}),e('gen','ジェノヴァ共和国',C.ge,{m:'ジェノヴァ',at:[9.1,42.2]}),e('eng','イングランド王国',C.eng,{at:[-1.0,51.4]})],
 rules:[[[...ART,...FC,...ROU,'ES:','PT','IT:Lombardia','IT:Sardegna'],'sp'],[['BE:Liege'],'hre'],[['BE:','LU'],'sp'],[[...LOR,...MOS],'lor'],[[...ALS,...BEL],'hre'],[[...SAV,...AIN,...NIC,"IT:Valle d'Aosta",'IT:Piemonte'],'sav'],[VAU,'pap'],[[...COR,'IT:Liguria'],'gen'],['NL:','dut'],['CH:','sw'],['FR:','fr'],[['DE:','AT','CZ'],'hre'],[['GB:en','GB:wal'],'eng']]},
{chip:'1700',year:'1700年ごろ',title:'ルイ14世の時代',
 desc:'ルイ14世は1643年に即位し、1661年からは自分で政治をおこないました。貴族の力をおさえて王に権力を集め、豪華なヴェルサイユ宮殿に宮廷を移します。何度も戦争をして、北のアルトワやフランドルの一部、東のフランシュ・コンテ、アルザス、南のルシヨンなどへ領土を広げました。一方で、ナントの王令を廃止したため、多くのプロテスタントが国を出ます。重なる戦争は、国の財政を苦しくしました。',
 events:[['1648年','ウェストファリア条約(アルザスの権利を得る)'],['1659年','ピレネー条約(ルシヨンなどを得る)'],['1678年','ナイメーヘンの和約(フランシュ・コンテを得る)'],['1682年','宮廷がヴェルサイユへ移る'],['1685年','ナントの王令を廃止']],
 ents:[e('fr','フランス王国',C.fr,{at:[1.8,46.9]}),e('new','1601年から1700年までに加わった土地',C.fr2),e('sp','スペイン領',C.sp,{at:[-1.2,42.0]}),e('lor','ロレーヌ公国など',C.lor,{m:'ロレーヌ',at:[6.0,48.7]}),e('sav','サヴォイア公国',C.sav,{m:'サヴォイア',at:[6.7,45.6]}),e('pap','教皇の領地(アヴィニョンなど)',C.pap),
  e('dut','オランダ共和国',C.dut,{m:'オランダ',at:[5.6,52.1]}),e('hre','神聖ローマ帝国',C.hre,{at:[9.0,50.3]}),e('sw','スイス',C.sw,{at:[8.2,46.9]}),e('gen','ジェノヴァ共和国',C.ge,{m:'ジェノヴァ',at:[9.1,42.2]}),e('eng','イングランド王国',C.eng,{at:[-1.0,51.4]})],
 rules:[[[...ART,...FC,...ROU,...ALS,...BEL,...AIN],'new'],[['ES:','IT:Lombardia','IT:Sardegna'],'sp'],[['BE:Liege'],'hre'],[['BE:','LU'],'sp'],[[...LOR,...MOS],'lor'],[[...SAV,...NIC,"IT:Valle d'Aosta",'IT:Piemonte'],'sav'],[VAU,'pap'],[[...COR,'IT:Liguria'],'gen'],['NL:','dut'],['CH:','sw'],['FR:','fr'],[['DE:','AT','CZ'],'hre'],[['GB:en','GB:wal'],'eng']]},
{chip:'1789',year:'1789年',title:'フランス革命',
 desc:'財政に行きづまったルイ16世は、1789年に身分ごとの代表の会議(三部会)を開きました。平民の代表は国民議会をつくり、7月14日にはパリの民衆がバスティーユ牢獄をおそいます。8月には人権宣言が出され、自由と平等がうたわれました。1790年には古い州にかわって県がおかれます。1792年に王政は廃止され、翌年、ルイ16世は処刑されました。',
 events:[['1766年','ロレーヌがフランス領になる'],['1768年','ジェノヴァがコルシカ島をフランスにゆずる'],['1789年','バスティーユ襲撃、人権宣言'],['1792年','王政の廃止と共和政'],['1793年','ルイ16世の処刑']],
 ents:[e('fr','フランス王国',C.fr,{at:[2.2,46.9]}),e('sav','サルデーニャ王国(サヴォイア家)',C.sav,{m:'サルデーニャ王国',at:[7.4,45.0]}),e('pap','教皇の領地(1791年にフランスへ)',C.pap),e('aus','オーストリア領ネーデルラント',C.bur,{m:'オーストリア領\nネーデルラント',at:[4.6,50.65]}),e('dut','オランダ共和国',C.dut,{m:'オランダ',at:[5.6,52.1]}),
  e('hre','神聖ローマ帝国',C.hre,{at:[9.0,50.3]}),e('sw','スイス',C.sw,{at:[8.2,46.9]}),e('sp','スペイン王国',C.sp,{at:[-1.2,42.0]}),e('gb','イギリス',C.eng,{at:[-1.0,51.4]}),e('gen','ジェノヴァ共和国',C.ge)],
 rules:[[[...SAV,...NIC,"IT:Valle d'Aosta",'IT:Piemonte','IT:Sardegna'],'sav'],[VAU,'pap'],['BE:Liege','hre'],[['BE:','LU'],'aus'],['NL:','dut'],['CH:','sw'],['FR:','fr'],['IT:Liguria','gen'],[['DE:','AT','CZ','IT:Lombardia','IT:Trentino-Alto Adige'],'hre'],['ES:','sp'],['GB:','gb']]},
{chip:'1812',year:'1812年',title:'ナポレオンの帝国',wide:true,
 desc:'革命の混乱のなかで力をつけた軍人ナポレオンは、1804年に皇帝となりました。戦争に勝ち続け、オランダやドイツの北西部、イタリアの西部までをフランス帝国に組み入れ、まわりの国ぐにも従わせます。法の前の平等などを定めたナポレオン法典は、各地に影響をあたえました。しかし、1812年のロシア遠征に失敗し、1815年のワーテルローの戦いで敗れて、時代は終わります。',
 events:[['1804年','ナポレオン法典、皇帝に即位'],['1805年','アウステルリッツの戦い、トラファルガーの海戦'],['1806年','神聖ローマ帝国がなくなる'],['1812年','ロシア遠征の失敗'],['1815年','ワーテルローの戦い']],
 note:'アドリア海沿いは、フランスが直接治めたイリュリア州です。カタルーニャは1812年に4つの県に分けられましたが、編入の正式な手続きは終わりませんでした。',
 ents:[e('fr','フランス帝国',C.fr,{at:[2.4,47.0]}),e('sat','フランスに従う国ぐに',C.fr2,{m:'従う国ぐに',at:[10.6,49.5]}),e('prs','プロイセン王国',C.ger,{m:'プロイセン',at:[14.3,53.1]}),e('aut','オーストリア帝国',C.sp,{m:'オーストリア',at:[15.2,48.4]}),e('gb','イギリス',C.eng,{at:[-1.5,52.6]}),e('por','ポルトガル(イギリスと同盟)',C.dut,{m:'ポルトガル',at:[-8.1,39.6]}),
  e('ns','シチリア王国・サルデーニャ王国',C.sav,{m:'シチリア',at:[14.2,37.5]}),e('dk','デンマーク',C.sw,{at:[9.3,55.7]})],
 rules:[[COR,'fr'],[['FR:','BE:','NL:','LU','DE:nw_l','DE:Rheinland-Pfalz','DE:Saarland','DE:nis_n','DE:Bremen','DE:Hamburg','CH:Genève','CH:Valais','CH:Jura','IT:Piemonte',"IT:Valle d'Aosta",'IT:Liguria','IT:Toscana','IT:Umbria','IT:Lazio','SI',...CAT],'fr'],[['IT:Sicily','IT:Sardegna'],'ns'],[['DE:Brandenburg','DE:Berlin','PL:West Pomeranian','PL:Pomeranian','PL:Lower Silesian','PL:Opole','PL:Lubusz','PL:Warmian-Masurian'],'prs'],[['DE:Schleswig-Holstein','DK'],'dk'],['PL:Subcarpathian','aut'],[['DE:','CH:','LI','IT:','ES:','PL:','AT:Tirol','AT:Vorarlberg','AT:Salzburg'],'sat'],['AT:Kärnten','fr'],[['AT','CZ','HU','SK'],'aut'],['HR','fr'],['PT','por'],[['GB:','IE'],'gb']]},
{chip:'1871',year:'1871年',title:'普仏戦争と第三共和政',
 desc:'1852年に皇帝となったナポレオン3世は、パリの大改造や工業の発展を進め、1860年にはサヴォワとニースを手に入れました。しかし、1870年に始まったプロイセンとの戦争(普仏戦争)に敗れます。皇帝の政治は終わり、第三共和政が始まりました。フランスは、アルザスと、ロレーヌの一部を新しいドイツ帝国に割譲します。これは、のちの対立の原因になりました。',
 events:[['1852年','ナポレオン3世が皇帝になる'],['1860年','サヴォワとニースがフランス領になる'],['1870年','普仏戦争が始まり、第三共和政へ'],['1871年','パリ・コミューン、フランクフルト条約'],['1889年','パリ万博でエッフェル塔が完成']],
 ents:[e('fr','フランス共和国',C.fr,{at:[2.2,46.9]}),e('el','ドイツに割譲した土地',C.lor,{m:'アルザス・\nロレーヌ',at:[7.2,48.6]}),e('ger','ドイツ帝国',C.ger,{at:[9.0,50.0]}),e('it','イタリア王国',C.it,{at:[9.0,45.0]}),e('be','ベルギー',C.ge,{at:[4.6,50.6]}),e('nl','オランダ',C.dut,{at:[5.6,52.1]}),e('lu','ルクセンブルク',C.nor),e('sw','スイス',C.sw,{at:[8.2,46.9]}),e('sp','スペイン',C.sp,{at:[-1.2,42.0]}),e('gb','イギリス',C.eng,{at:[-1.0,51.4]})],
 rules:[[[...ALS,...MOS],'el'],['FR:','fr'],['DE:','ger'],['IT:','it'],['BE:','be'],['NL:','nl'],['LU','lu'],['CH:','sw'],['ES:','sp'],['GB:','gb']]},
{chip:'1919',year:'1919年ごろ',title:'第一次世界大戦のあと',
 desc:'1914年に始まった第一次世界大戦では、フランスの北東部が主な戦場となり、塹壕にこもる長い戦いが続きました。ヴェルダンやソンムでは、数十万人もの死傷者が出ます。フランスは勝った側に立ち、1919年のヴェルサイユ条約でアルザスとロレーヌを取りもどしました。ドイツのライン川西岸には、連合国の軍隊がおかれます。国の受けた傷は深く、二度と戦争をくり返したくないという思いが広がりました。',
 events:[['1914年','第一次世界大戦が始まる、マルヌの戦い'],['1916年','ヴェルダンの戦い、ソンムの戦い'],['1918年','休戦'],['1919年','ヴェルサイユ条約'],['1923年','フランスとベルギーがルール地方を占領']],
 ents:[e('fr','フランス共和国',C.fr,{at:[2.2,46.9]}),e('el','取りもどした土地',C.fr2,{m:'アルザス・\nロレーヌ',at:[7.2,48.6]}),e('rh','連合国が占領したライン川西岸など',C.bur,{m:'占領地域',at:[7.2,50.1]}),e('ger','ドイツ',C.ger,{at:[9.3,49.5]}),e('it','イタリア王国',C.it,{at:[9.0,45.0]}),e('be','ベルギー',C.ge,{at:[4.6,50.6]}),e('nl','オランダ',C.dut,{at:[5.6,52.1]}),e('lu','ルクセンブルク',C.nor),e('sw','スイス',C.sw,{at:[8.2,46.9]}),e('sp','スペイン',C.sp,{at:[-1.2,42.0]}),e('gb','イギリス',C.eng,{at:[-1.0,51.4]})],
 rules:[[[...ALS,...MOS],'el'],['FR:','fr'],[['DE:Rheinland-Pfalz','DE:Saarland','DE:nw_l'],'rh'],['DE:','ger'],['IT:','it'],['BE:','be'],['NL:','nl'],['LU','lu'],['CH:','sw'],['ES:','sp'],['GB:','gb']]},
{chip:'1942',year:'1942年ごろ',title:'占領とヴィシー政権',
 desc:'第二次世界大戦が始まると、1940年6月、フランスはドイツに敗れました。北部と大西洋沿いはドイツ軍に占領され、南部は、ドイツに協力するペタンのヴィシー政権がおさめます。ユダヤ人の迫害には、ヴィシー政権も手を貸しました。一方で、ロンドンに逃れたド・ゴールや国内のレジスタンスが抵抗を続けます。1942年11月には南部も占領されました。1944年に連合軍が上陸し、パリは解放されます。',
 events:[['1940年6月','休戦協定、ド・ゴールが抵抗を呼びかける'],['1942年7月','パリでユダヤ人の大量検挙(ヴェル・ディヴ事件)'],['1942年11月','南部もドイツ軍などが占領'],['1944年6月','ノルマンディー上陸作戦'],['1944年8月','パリの解放']],
 note:'地図は、南部が占領される1942年11月より前のようすです。占領地との境は、県の途中を通る所もありました。',
 ents:[e('occ','ドイツ軍の占領地域',C.lor,{m:'占領地域',at:[1.6,48.3]}),e('vi','ヴィシー政権の地域',C.fr,{m:'ヴィシー政権の地域',at:[3.0,44.8]}),e('ger','ドイツ(併合した土地をふくむ)',C.ger,{m:'ドイツ',at:[9.0,49.6]}),e('oc2','ドイツが占領したほかの国',C.hre,{m:'ドイツの占領地',at:[4.9,51.3]}),e('it','イタリア',C.it,{at:[9.0,45.0]}),e('gb','イギリス(連合国)',C.eng,{m:'イギリス',at:[-1.0,51.4]}),e('neu','中立国',C.pap,{m:'スペイン(中立)',at:[-1.2,42.0]})],
 rules:[[[...ALS,...MOS,'LU','DE:','AT'],'ger'],[[...LIM,...PER,...TLS,...ROU,...PRO,...VAU,...NIC,...DAU,...ARD,...AUV,...ALL,...RHO,...FOR,...SAV,...AIN,...COR,...INDRE,...F('Lot-et-Garonne,Gers,Hautes-Pyrénées,Saône-et-Loire')],'vi'],['FR:','occ'],[['BE:','NL:'],'oc2'],['IT:','it'],['GB:','gb'],[['ES:','CH:','PT','AD','LI'],'neu']]},
{chip:'1960',year:'1960年ごろ',title:'第五共和政と欧州統合',
 desc:'戦後のフランスは、長く争ってきた西ドイツと手を結ぶ道を選びました。石炭と鉄鋼を共同で管理するしくみから始まり、1957年のローマ条約で、6か国のヨーロッパ経済共同体(EEC)がつくられます。国内では、アルジェリア独立戦争をきっかけに政治がゆらぎ、1958年にド・ゴールが強い大統領制の第五共和政を始めました。1960年にはアフリカの多くの植民地が、1962年にはアルジェリアが独立します。',
 events:[['1951年','ヨーロッパ石炭鉄鋼共同体(ECSC)の条約に調印'],['1957年','ローマ条約(EECは1958年に発足)'],['1958年','第五共和政が始まる'],['1960年','アフリカの多くの植民地が独立'],['1962年','アルジェリアの独立']],
 ents:[e('fr','フランス(EEC加盟国)',C.fr,{m:'フランス',at:[2.2,46.9]}),e('eec','ほかのEEC加盟国',C.fr2),e('ddr','東ドイツ',C.eng),e('oth','EECに入っていない国',C.neu)],
 labels:[['西ドイツ',9.0,49.8],['イタリア',9.0,45.0],['ベルギー',4.6,50.6],['オランダ',5.6,52.1],['スイス',8.2,46.9],['スペイン',-1.2,42.0],['イギリス',-1.0,51.4]],
 rules:[['FR:','fr'],[DDR,'ddr'],[['DE:','IT:','BE:','NL:','LU'],'eec'],[['CH:','ES:','PT','GB:','IE','AT','AD','LI'],'oth']]},
{chip:'現在',year:'現在',title:'いまのフランス',
 desc:'フランスは、ドイツとともにヨーロッパ統合の中心となってきました。1992年に調印されたマーストリヒト条約でEUが生まれ、2002年からはユーロの紙幣と硬貨が使われています。2016年には、国内の地域圏がまとめられ、ヨーロッパにある部分は13になりました。地図では、この13の地域圏を色分けしています。このほか、カリブ海やインド洋、南アメリカにも、フランスの海外領土があります。',
 events:[['1968年','五月革命(学生と労働者の大きな運動)'],['1981年','死刑の廃止'],['1992年','マーストリヒト条約に調印(EUは1993年に発足)'],['2002年','ユーロの紙幣と硬貨が使われはじめる'],['2016年','本土の地域圏が13に']],
 ents:[e('hdf','オー・ド・フランス','#d6c27a',{m:'オー・ド・\nフランス',at:[2.7,49.95]}),e('nor','ノルマンディー',C.nor,{at:[0.1,49.0]}),e('idf','イル・ド・フランス',C.eng,{m:'イル・ド・\nフランス',at:[2.5,48.7]}),e('ges','グラン・テスト',C.lor,{at:[5.6,48.6]}),e('bre','ブルターニュ',C.bre,{at:[-2.8,48.15]}),e('pdl','ペイ・ド・ラ・ロワール',C.sav,{m:'ペイ・ド・\nラ・ロワール',at:[-0.7,47.4]}),e('cvl','サントル・ヴァル・ド・ロワール',C.pap,{m:'サントル・ヴァル・\nド・ロワール',at:[1.6,47.5]}),
  e('bfc','ブルゴーニュ・フランシュ・コンテ',C.bur,{m:'ブルゴーニュ・\nフランシュ・コンテ',at:[4.9,47.2]}),e('naq','ヌーヴェル・アキテーヌ',C.fr2,{m:'ヌーヴェル・\nアキテーヌ',at:[0.1,45.2]}),e('ara','オーヴェルニュ・ローヌ・アルプ',C.fr,{m:'オーヴェルニュ・\nローヌ・アルプ',at:[4.5,45.5]}),e('occ','オクシタニー',C.ge,{at:[2.1,43.7]}),e('pac','プロヴァンス・アルプ・コート・ダジュール',C.dut,{m:'プロヴァンス・アルプ・\nコート・ダジュール',at:[6.1,43.95]}),e('cor','コルシカ(コルス)',C.it,{m:'コルシカ',at:[9.1,42.2]})],
 rules:[[[...PIC,...ART],'hdf'],[NOR,'nor'],[ILE,'idf'],[[...CHA,...LOR,...MOS,...ALS],'ges'],[BRE.filter(x=>!x.includes('Loire')),'bre'],[[...F('Loire-Atlantique,Vendée'),...ANJ,...MAI],'pdl'],[[...BLO,...LOI,...TOU,...CHER,...INDRE],'cvl'],[[...BOU,...FC,...BEL],'bfc'],[[...LIM,...PER,...F('Vienne,Deux-Sèvres,Charente,Charente-Maritime,Gironde,Landes,Pyrénées-Atlantiques,Lot-et-Garonne')],'naq'],[[...AUV,...ALL,...RHO,...FOR,...AIN,...SAV,...ARD,...F('Isère,Drôme')],'ara'],[[...PRO,...VAU,...NIC,...F('Hautes-Alpes')],'pac'],[COR,'cor'],['FR:','occ']]},
];
export const PRESENT=[['フランス',2.4,46.6],['スペイン',-1.6,42.0],['イタリア',9.0,45.2],['ドイツ',9.0,50.0],['スイス',8.2,46.8],['ベルギー',4.6,50.6],['オランダ',5.6,52.1],['イギリス',-1.0,51.5]];
export const FINE=['FR','DE','BE','NL','CH','IT','ES','PL','AT'];
export const DATA=[-26,32,34,60];
// ライン川の西岸と、ニーダーザクセンの北部を分ける
export const CUT=[['DE:Nordrhein-Westfalen',[[5.5,50.2],[7.22,50.2],[7.22,50.65],[6.96,50.95],[6.77,51.22],[6.72,51.45],[6.6,51.65],[6.24,51.84],[5.5,51.95]],'DE:nw_l'],
 ['DE:Niedersachsen',[[5,52.55],[10,52.55],[10,55],[5,55]],'DE:nis_n']];
export const VIEW=[-5.6,41.2,10.4,51.9];

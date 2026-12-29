import {RACES,key,inVillage} from './world.js';
import {buildProgress,cropStage} from './village-work.js';
import {bridgeEnds} from './bridge.js';
import {camp,isCamp,campLite} from './camp.js';
import {building,construction} from './model.js';
import {heritage,ornament} from './heritage.js';
import {guildMesh,steles} from './guild-mesh.js';
import {queSpots,queProp,feastDoor,feastDoors} from './que-mesh.js';
import {Mesh,rise,WATER,GRASS,LAMP,rgb,footprint} from './world-geometry.js';
import {groundZ,meadow,grove,bamboo,lotus,trail,hearth,fireCentre} from './riverside.js';
import {streamPaint} from './earth-light.js';

const wood=0x915339,gold=0xffbf55,cream=0xffedc6,slate=0x355268,red=0xe74e35;
const surfaces={
 earth:[[0x80ba58,0x84bd59,0x86bf55,0x80ba56],0x199fa8,0xa77646],
 moon:[[0xb6add8,0xc4b8e2,0xcabce8,0xb4abd2],0x419fce,0x826998],
 mars:[[0xe68553,0xea925e,0xd97e57,0xed9d68],0x327ba9,0x944a38]
};
export {groundZ};

function outcrop({box},planet,lite){
  const stone=planet==='mars'?0xb4523c:planet==='moon'?0x8173ab:0x9aa6a4;
  box(-.08,0,0,.62,.52,.24,stone,.54,.44);
  if(lite)return;
  box(-.12,-.04,.23,.38,.32,.16,planet==='mars'?0xd96f4a:planet==='moon'?0x9b8cc6:0xb5bfba,.32,.26);
  if(planet==='moon')for(const k of [-1,0,1])box(k*.17,.05,.24,.11,.11,k===0?.6:.34,LAMP+(k?0x9db6ff:0x71e4e9),.05,.05);
  else if(planet==='mars')box(-.12,-.04,.38,.24,.22,.18,0xe8895a,.2,.18);
  box(.27,.2,0,.24,.22,.15,stone,.2,.18);
}
function farmland({box,round},kind,d){
 if(kind==='paddy'){
  box(0,0,.005,.98,.98,.025,0xa38d3a);
  for(let k=-2;k<=2;k++)box(k*.19,0,.03,.156,.95,.12,d>.5?0xf5c84a:0xdae954,.072,.89);
 }else if(kind==='lotus'){
  round(0,0,.045,.28,.28,0,0x4f9158);
  round(0,0,.046,.055,.12,.105,0xffacb7);
 }else if(kind==='sampan'){
  box(0,0,.03,.7,.17,.12,wood,.91,.29);
  box(0,0,.15,.47,.3,.17,0xe5a751,.3,.18);
 }else if(kind==='fence'){
  for(const k of [-1,0,1])box(k*.36,-.22,0,.06,.06,.32,wood);
  box(0,-.22,.16,.9,.056,.09,0xe6ba7a);
 }else if(kind==='flower-cart'){
  box(0,0,.1,.6,.33,.25,wood);
  for(let k=-2;k<=2;k++)round(k*.12,0,.33,.065,.08,.145,k%2?red:gold);
 }else if(kind==='buffalo'){
  // Trâu Trắng faces the path. The horns taper up outside the ears.
  const milk=0xfff1ce,shadow=0xd0b7a0,ink=0x302b42;
  box(-.085,0,.143,.53,.35,.255,shadow,.46,.38);
  box(-.085,0,.23,.54,.397,.224,milk,.40,.30);
  for(const k of [-1,1])for(const j of [-1,1]){
   box(-.075+k*.179,j*.125,.042,.088,.084,.177,milk,.12,.10);
   box(-.075+k*.179,j*.125,0,.097,.093,.065,ink);
  }
  box(.086,0,.258,.079,.408,.17,0xe63826);
  box(.167,0,.154,.09,.094,.097,LAMP+0xffbd23);
  box(.214,0,.277,.284,.344,.129,shadow,.369,.449);
  box(.214,0,.366,.371,.45,.244,milk,.291,.342);
  box(.363,0,.277,.149,.27,.13,0xff9589,.163,.302);
  for(const k of [-1,1]){
   box(.449,.069*k,.344,.019,.026,.025,0x853435);
   box(.391,k*.121,.424,.027,.068,.096,ink);
   box(.408,k*.124,.48,.009,.027,.03,0xffffff);
   box(.185,k*.241,.422,.114,.13,.085,0xffb6a0,.071,.073);
   box(.15,k*.211,.523,.101,.132,.09,ink,.085,.097);
   box(.15,k*.265,.591,.077,.074,.115,ink,.028,.031);
  }
  box(.247,0,.608,.156,.09,.051,milk,.086,.055);
  box(-.365,0,.166,.029,.028,.18,shadow);
  box(-.365,0,.115,.054,.069,.066,ink);
 }
}
function crossing({box},s,b){
 const ends=bridgeEnds(s,b);
 if(b.direction!=='x')ends.reverse();
 for(let k=0;k<9;k++){
  const t=k/8,x=(t-.5)*1.16,z=.07+rise*(ends[0]*(1-t)+ends[1]*t+2.1*t*(1-t));
  box(x,0,z-.07,.146,.65,.07,k%2?0xcc834e:0xe8ad66);
  for(const side of [-1,1]){
   if(k%2===0)box(x,.3*side,0,.065,.065,z+.27,wood);
   box(x,.3*side,z+.17,.15,.064,.055,0xd85b39);
  }
 }
}
function landmark({box,round},motif){
 const x=-.41,y=-.36;
 if(motif==='green'){
  for(let i=0;i<3;i++){
   box(x,y,.15*i,.28,.22,.115,0x238688);
   round(x,y,.15*i+.11,.106,.065,.08,0x92d970);
  }
  return;
 }
 box(x,y,0,.045,.045,.79,wood);
 if(motif==='light'){
  box(x,y,.73,.4,.06,.063,slate);
  for(const k of [-1,1])round(x+k*.15,y,.52,.085,.075,.22,LAMP+gold);
 }else if(motif==='sail'){
  box(x+.135,y,.33,.27,.05,.37,cream,.06,.05);
  box(x-.09,y,.33,.18,.05,.23,red,.04,.05);
 }else if(motif==='mill'){
  box(x,y+.04,.34,.065,.06,.57,cream);box(x,y+.04,.59,.57,.06,.065,cream);
  box(x,y+.08,.56,.14,.09,.14,red);
 }
}
// Pots of flowers where the child lent a hand today, and what the share jar bought.
function thanks(part,b,s){
 const {box,round}=part;
 if(s.guestView)return;
 guildMesh(part,b,s.v.guild);
 if(b.type==='plaza'&&b.starter&&s.steles)steles(part,s.steles);
 if(s.feast&&feastDoors.has(b.type))feastDoor(part,b,s.feast);
 if(s.helped?.has(b.x+','+b.y))for(const k of [-1,1]){
  round(k*.43,.45,0,.05,.07,.10,0xc33d27,7);round(k*.43,.45,.10,.07,.07,.09,0x4f9a45,7);
  for(let i=0;i<3;i++)round(k*.43+.045*Math.cos(i*2.1),.45+.045*Math.sin(i*2.1),.18,.03,.012,.05,[0xffd75b,0xff8f73,0xffffff][i],6);
 }
 if(b.type==='plaza'&&b.starter&&s.shared){
  box(-.42,-.05,0,.10,.34,.11,0xc9a354);box(-.46,-.05,.11,.03,.34,.12,0xb98a3c);
  if(s.shared>1){round(.43,-.12,0,.05,.09,.10,0x9a5a32,9);round(.43,-.12,.10,.09,.06,.08,0x9a5a32,9);round(.43,-.12,.18,.05,.05,.01,0x68b7c9,9);}
  if(s.shared>2){box(.43,.12,0,.10,.24,.30,0x8a5a34);for(let i=0;i<4;i++)box(.41,.04+i*.05,.30,.08,.04,.09,[0xc33d27,0x1f5a6b,0xe9b13c,0x5c9a3f][i]);}
 }
}
export function architecture(part,b,s,progress=1,lite=campLite(s)){
 const {box,round}=part,{type,level}=b;
 if(progress<.65)return construction(box,progress);
 if(isCamp(type,s.v.planet,s.race,s.period)){
  camp(part,b,s.v,lite,b.starter&&type==='garden'?(s.fieldColours||[]).map(rgb):[]);
  thanks(part,b,s);
  return;
 }
 if(type==='bridge'){crossing(part,s,b);return;}
 const trim=rgb(RACES[s.race].colour);
 if(type==='path')building(box,b,s.period,{shade:0x739c56},false);
 else if(s.period<2&&type==='plaza'&&b.starter&&s.v.planet==='earth')hearth(part);
 // Peoples without a camp of their own begin in the farming village.
 else heritage(part,b,{period:Math.max(1,s.period),planet:s.v.planet,race:s.race});
 if(type!=='path')ornament(part,b);
 thanks(part,b,s);
 if(type==='plaza'&&b.starter){
  const col=s.fairColour||s.lanternColour||'#ee8845';
  for(const k of [-1,1]){
   box(k*.4,-.34,0,.042,.042,.94,wood);
   round(k*.4,-.34,.68,.1,.08,.2,LAMP+rgb(col),6);
  }
  if(s.duoLights||s.festivalLights||s.storyProgress){
   box(0,-.34,.91,.85,.04,.04,wood);
   for(let k=-1;k<=1;k++)round(k*.2,-.34,.75,.07,.066,.13,LAMP+[0xf98775,gold,0xffcc67][k+1]);
  }
  if(s.seedFlowers)for(let k=-1;k<=1;k++){
   box(k*.105,.38,0,.04,.04,.25,0x3a8e4a);
   round(k*.105,.38,.25,.084,.06,.09,[0xe35457,0x6675df,gold][k+1]);
  }
  const trip=s.v.cartTrip;
  if(!s.guestView&&trip?.delivered&&!trip.promise){
   const onTable=trip.keepsakes.includes('table');
   if(onTable){
    for(const k of [-1,1])box(.32*k,.37,.05,.049,.05,.29,wood);
    box(0,.37,.33,.75,.27,.053,0xe19a48);
   }
   round(.12,.37,onTable?.38:.055,.12,.16,.11,gold);
  }
  if(s.v.stall||s.projectEra){
   box(.35,.31,.06,.18,.14,.38,wood);box(.35,.31,.39,.21,.17,.08,trim);
  }
 }
 if((type==='plaza'||type==='school')&&s.motif)landmark(part,s.motif);
 if(type==='garden'&&b.starter){
  const stage=cropStage(s.v);
  if(stage>=0)for(let i=-2;i<=2;i++)box(i*.13,.38,.19,.055,.045,.11*stage+.14,stage===3?gold:0x96ce51);
  for(const [i,col] of (s.fieldColours||[]).entries())
   for(const k of [-1,0,1])round(i*.54-.27,.23*k,.32,.085,.052,.12,rgb(col),6);
 }
}

export const facing=b=>b.type==='bridge'?(b.direction==='x'?0:-Math.PI/2):((b.gate??(b.flipped?0:1))-1)*Math.PI/2;
export function landMesh(s,tiles,lite,previous){
 const mesh=new Mesh(),{planet}=s.v,[palette,water,soil]=surfaces[planet];
 // Only retain ranges into this window. Rebuild structures separately
 // because they can have multiple plot IDs, lamps and production stages.
 const ranges=new Map(),season=s.weather.season;
 // A crown one diagonal away can mask the deck or the two landings
 // in the orthographic view. Keep these silhouettes low in every season.
 const approaches=new Set();
 function markBridge(b){
  if(b?.type!=='bridge')return;
  const dx=b.direction==='x'?1:0,dy=1-dx;
  for(const i of [-1,0,1])for(const a of [-1,1])for(const c of [-1,1])
   approaches.add(key(b.x+i*dx+a,b.y+i*dy+c));
 }
 for(const b of Object.values(s.v.buildings))markBridge(b);
 markBridge(s.preview?.plot);
 const home=queSpots(s),snow=s.weather.sky==='snow',indexes=new Map(),lights=[];
 for(const t of tiles){
  const {x,y,detail:d}=t,k=key(x,y),b=s.v.buildings[k],z=groundZ(t);
  const item={t,b},part=mesh.part(item,x,y,z);
  const {box,quad,point}=part;
  indexes.set(k,part.id);
  const old=previous?.ranges.get(k);
  if(old&&previous.snow===snow&&(!old.foliage||previous.season===season)&&
   (previous.lite===lite||old.simple)){
   const start=mesh.used;
   mesh.appendPlot(previous,old.start,old.end,part.id);
   ranges.set(k,{...old,start,end:mesh.used});
   continue;
  }
  const start=mesh.used;
  const outside=!inVillage(s.v,x,y),wet=t.wet||b?.type==='pond';
  const surface=wet&&planet==='earth'?streamPaint(s,x,y,
   b?.type==='bridge'&&buildProgress(b)>=.65&&!s.preview?.fade.has(k)?b:null):water;
  const top=wet?WATER+surface:snow?0xdff1f0:t.shore?0xf8d796:palette[Math.floor(d*4)];
  // Only the surface and exposed banks enter the buffer, never buried walls.
  if(planet==='earth'&&!wet){
   const clear=b||s.streets.has(k)||s.preview?.fade.has(k)||s.preview?.plot?.x===x&&s.preview.plot.y===y;
   meadow(part,s,t,snow||t.shore?top:GRASS+top,lite,clear);
  }else{
   box(0,0,0,1,1,0,top);
   for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
    const bottom=groundZ(s.tile(x+dx,y+dy))-z;
    if(bottom>=0)continue;
    const a=(dx+dy)/2,c=(dy-dx)/2;
    quad(point(a,c,bottom),point(-c,a,bottom),point(-c,a,0),point(a,c,0),soil);
   }
  }
  if(b){
   if(s.preview?.plot&&(s.preview.fade.has(k)||s.preview.plot.x===x&&s.preview.plot.y===y))continue;
   const progress=buildProgress(b),structure=mesh.part(item,x,y,z,facing(b),footprint(b.type));
   // Walks run on under the walls of the house or up to the square they serve.
   if(planet==='earth'&&!wet&&!snow&&b.type!=='bridge'){
    const near=new Set();for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){const n=key(x+dx,y+dy);if(s.streets.get(n)?.has(k)||b.type==='path'&&s.streets.get(k)?.has(n))near.add(n);}
    if(near.size||b.type==='path')trail(part,t,near,lite,{paved:s.period>0});
    if(b.type==='path')continue;
   }
   if(progress===1&&!['garden','bridge','path','pond'].includes(b.type)){
    const fire=b.starter&&b.type==='plaza'&&s.period<2&&planet==='earth';
    const [a,c]=fire?fireCentre:[0,.36];
    lights.push(planet==='earth'?[...structure.point(a,c,.34),!!fire]:[x,y]);
   }
   architecture(structure,b,s,progress);
   continue;
  }
  if(s.preview?.plot?.x===x&&s.preview.plot.y===y||s.preview?.fade.has(k))continue;
  const street=s.streets.get(k);
  const wild=t.vegetation&&(outside||Math.abs(x)+Math.abs(y)>5);
  const que=!street&&!wild&&home.get(k),kind=!street&&!wild&&planet==='earth'&&(que&&(que.kind!=='hoi'||s.feast)?que.kind:s.decoration(t));
  const range={start,foliage:t.vegetation||kind==='bamboo'};
  ranges.set(k,range);
  if(que&&kind===que.kind)queProp(part,que.kind,s.feast);
  else if(wet&&planet==='earth'&&!lite&&!snow&&d>.72&&!approaches.has(k)&&
   !street&&[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>!s.tile(x+a,y+b).wet)){
   if(season!==3)lotus(part,t);
   range.foliage=true;
  }else if(street&&!wet){
   if(planet==='earth')trail(part,t,street,lite,{paved:s.period>0,drops:[[1,0],[0,1],[-1,0],[0,-1]].map(([dx,dy])=>{const n=s.tile(x+dx,y+dy);return n.wet||s.v.buildings[key(x+dx,y+dy)]?.type==='bridge'?0:Math.max(0,z-groundZ(n));})});
   else{
    box(0,0,.009,.39,.39,0,0xe0b575);
    for(const [tx,ty] of street.values()){
     box((tx-x)*.25,(ty-y)*.25,.011,tx===x?.37:.51,tx===x?.51:.37,0,0xdeb477);
    }
    if(!lite)box(.083,-.075,.015,.11,.06,0,cream);
   }
  }else if(wild){
   if(planet==='earth'&&!t.stone)grove(part,t,s.v.seed,season,lite,approaches.has(k));
   else outcrop(part,planet,lite);
  }else if(!lite){
   if(kind==='bamboo')bamboo(part,season);
   else if(kind==='rocks')outcrop(part,planet,false);
   else if(kind)farmland(part,kind,d);
   else if(!wet&&!snow&&d<.41){
    const u=d-.19;
    if(d<.12){
     for(let j=0;j<3;j++){
      const x=u+.124*j,y=u+.117*(j%2);
      box(x,y,0,.026,.026,.12,0x4c903a);
      box(x,y,.115,.10,.10,.05,j===1?0xffce47:[cream,0xff9db0][Math.abs(t.x+t.y)%2]);box(x,y,.16,.045,.045,.025,j===1?0xf08a3c:0xffc23e);
     }
    }else{
     box(u,u,.005,.05,.04,.125,0x589642);
     box(u+.08,u,.005,.054,.04,.075,0x84b349);
    }
   }
  }
  range.end=mesh.used;
  // A plain surface, with no cliff or fine vegetation at either LOD.
  range.simple=!wet&&!street&&!t.vegetation&&!kind&&(snow||d>=.41)&&range.end-start<=4*21;
 }
 return Object.assign(mesh,{indexes,lights,ranges,lite,season,snow});
}

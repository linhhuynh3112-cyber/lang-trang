import {festivalMesh} from './river-lights.js';
import {festMesh,festSpots} from './march-mesh.js';
import {stepAside} from './march-route.js';
import {RACES,key} from './world.js';
import {walkingHeight} from './bridge.js';
import {mayorId} from './mayor-map.js';
import {LAMP,rgb,rise,SKIN,WOOD,CLOTH} from './world-geometry.js';
import {architecture,facing,groundZ} from './world-land.js';
import {skits,patterns,palette} from './square-comedy.js';
import {kiteDesign} from './kite.js';
import {drawDino} from './dino-mesh.js';
import {motion,guideMotions,posture,tools,shuttlecock,shoulderPole} from './work-mesh.js';

const ink=0x302636,cream=0xffedbd,gold=0xffb632,wood=0x89503b;
const uniforms={pupil:0x3284aa,trader:0xd65a42,farmer:0x438462};
const belts=[0xd4975a,0x976138,0xea9541,0xf2dec1,0xe6ac39,0x53648b,0x28d3dd,0xbcaafa];
const motifInk={mill:0xc17b43,sail:0xebb956,light:0xf9df6a,green:0x76be63};

function animal({box},walk){
 box(0,0,.15,.21,.37,.17,0xb96a32);
 box(0,.17,.25,.19,.17,.15,0xe29855);
 for(const k of [-1,1]){
  box(k*.07,.14,.4,.05,.04,.06,wood);
  box(k*.065,.258,.34,.024,.02,.025,ink);
  for(const n of [-1,1])box(k*.068,n*.12,0,.052,.055,.16,wood,.05,.055,k*n*walk);
 }
}

// Octagonal cheeks keep a flat plane for eyes, with a narrower chin.
function face({point,quad},y,z,skin){
 const ring=(r,h)=>[[-.10,-.14],[.10,-.14],[.17,-.079],[.17,.082],
  [.102,.146],[-.102,.146],[-.17,.082],[-.17,-.079]].map(([x,v])=>point(x*r,y+v*r,z+h));
 const jaw=ring(.72,0),cheeks=ring(1,.065),temples=ring(1,.244);
 for(let i=0;i<8;i++){
  const j=(i+1)%8;
  quad(jaw[i],jaw[j],cheeks[j],cheeks[i],skin);
  quad(cheeks[i],cheeks[j],temples[j],temples[i],skin);
 }
}

// The shoes stay planted; body mass shifts forward from the hips.
export function mamMesh(part,p,skin,hair){
 const {box,round,contact}=part;
 const m=p.mam,coat=CLOTH+0x2b7963,scarf=CLOTH+0xd85236;
 const bend=m.lean,y=.035+bend*.7,z=.43-bend*.55;
 contact(0,0,0,.23,.19,.52);
 for(const k of [-1,1]){
  box(k*.071,.008,0,.112,.163,.065,WOOD+wood);
  box(k*.071,.014,.062,.098,.094,.202,0x393851,.10,.11,-bend*.7);
 }
 box(0,y*.48,.218,.27,.19,.27-bend*.16,coat,.226,.17);
 box(0,y*.54+.035,.325,.25,.17,.06,scarf);
 box(0,y*.54+.035,.362,.253,.174,.014,0xffcf61);
 box(-.074,y*.52-.073,.318,.08,.05,.119,scarf,.052,.026,-.54);
 face(part,y,z,skin);
 // Twin knots and trailing scarf identify Mầm even from the back.
 for(const k of [-1,1]){
  const u=.158*k;
  round(u,y-.077,z+.205,.068,.094,.077,hair);
  round(u,y-.077,z+.282,.094,.052,.071,hair);
  round(u,y-.077,z+.254,.095,.099,.034,scarf);
  box(.115*k,y+.137,z+.079,.044,.02,.022,0xf07856);
  box(.043*k,-.106,.235+bend*.32,.071,.03,.126,scarf,.05,.03,-.36-bend);
 }
 box(0,y-.021,z+.215,.353,.297,.083,hair,.27,.255);
 box(0,y-.097,z+.247,.277,.176,.085,hair,.18,.115);
 box(0,y-.147,z+.086,.28,.054,.167,hair);
 box(-.123,y+.125,z+.173,.095,.027,.09,hair,.056,.021,.52);
 box(.059,y+.135,z+.199,.112,.029,.063,hair,.086,.025,-.49);
 for(const k of [-1,1]){
  box(k*.168,y-.034,z+.03,.055,.215,.202,hair,.038,.18);
  box(k*.071,y+.14,z+.104,.075,.027,m.blink?.012:.071,cream);
  if(!m.blink){
   const x=k*.071+.019*m.gaze,h=z+.119-.014*m.gaze;
   box(x,y+.16,h,.046,.018,.052,ink);
   box(x-.01,y+.172,h+.029,.017,.009,.018,0xffffea);
  }
  box(k*.076,y+.15,z+.188,.06,.021,.018,ink);
 }
 box(.014,y+.154,z+.065,m.phase==='drop'?.035:.061,.019,m.phase==='drop'?.038:.018,0x6b3731);
 // In the courtyard Mầm braces the axle instead of carrying a basket.
 if(m.brace){
  for(const k of [-1,1]){
   const hand=m.brace(k),shoulder=.392-bend*.32;
   const dy=hand.y-y*.48,dz=shoulder-hand.z,len=Math.hypot(dy,dz);
   box(k*.15,y*.48,shoulder-len,.085,.085,len,coat,.10,.10,Math.atan2(dy,dz));
   box(k*.15,hand.y,hand.z-.037,.084,.088,.084,skin);
  }
  return;
 }
 const rim=.325-bend*.22,front=.219+bend*.29;
 for(let i=0;i<3;i++)box(-.04,front,rim-.114+.033*i,.283+.016*i,.206+.014*i,.014,0xe7a643);
 box(-.04,front,rim-.133,.26,.173,.116,WOOD+0x88512a,.316,.217);
 for(const k of [-1,1])box(-.04+k*.147,front,rim-.025,.025,.244,.036,WOOD+0xb47843);
 for(const k of [-1,1])box(-.04,front+k*.115,rim-.025,.317,.029,.036,WOOD+0xbc8748);
 const reach=m.reach,armZ=m.phase==='reply'?.51:rim-.014-.156*reach;
 box(-.169,front*.5,rim-.024,.079,front,.077,coat);
 box(-.169,front-.006,rim-.014,.072,.07,.073,skin);
 // Build the sleeve between the shoulder and the wrist in every pose.
 const wrist=front+.052*reach,shoulder=.379-bend*.32;
 const dy=wrist-y*.48,dz=shoulder-armZ,length=Math.hypot(dy,dz);
 box(.143,y*.48,shoulder-length,.085,.085,length,coat,.098,.092,Math.atan2(dy,dz));
 box(.147,front+.052*reach,armZ,.079,.084,.076,skin);
 if(reach>0.6)box(.15,front+.102*reach,armZ+.002,.027,.057,.025,skin);
 const a=m.carrot;
 if(a.shown){
  if(a.roll>.8)contact(a.x,a.y,.006,.12,.10,.46);
  // Root and leafy crown shift forward and settle flat on the path.
  for(let i=0;i<4;i++){
   const l=i/3,turn=(1-a.roll)*.97;
   round(a.x+.156*l*a.roll,a.y-.095*l*a.roll,a.z-.05+.128*l*turn,.022+.061*l,.022+.061*l,.104,SKIN+0xff8010,7);
  }
  for(const k of [-1,0,1])box(a.x+.195*a.roll+.042*k,a.y-.137*a.roll,a.z+.155*(1-a.roll),.054,.096,.121,0x65b52d,.027,.046,.62*k);
 }
}

export function actorMesh(mesh,s,p,z,time,tracked){
 const mayor=p.id===mayorId,guide=p.guide!==undefined,child=p.role==='pupil';
 const race=RACES[s.race],skin=SKIN+rgb(race.skin),hair=rgb(race.hair);
 const items=mayor?s.mayorLook?.items||[]:[];
 const hat=items.find(o=>o.slot===0),shirt=items.find(o=>o.slot===1),bag=items.find(o=>o.slot===2);
 const asleep=p.activity==='sleep'&&!p.walking;
 const angle=guide||asleep?-s.yaw-Math.PI/4:Math.atan2(-(p.dx??.7),p.dy??.7);
 const scale=p.mam?1.24:mayor?1.13:child?.85:1;
 const part=mesh.part({p,tracked},p.x,p.y,z,angle,scale);
 const {box,round,contact}=part;
 const kind=mayor||p.mam?null:guide?guideMotions[p.guide]:motion(p),pose=kind&&posture(kind,s.reduce?1:time,p);
 const walk=p.walking&&!s.reduce?Math.sin(p.phase||0)*.57:0;
 if(p.animal){animal({box},walk);return;}
 if(p.mam){mamMesh(part,p,skin,hair);return;}
 if(p.mamIdentity){
  box(0,0,.33,.239,.199,.06,CLOTH+0xd85236);
  box(-.102,-.115,.285,.06,.044,.123,CLOTH+0xd85236,.04,.022);
 }
 if(s.v.planet==='earth'&&!asleep){
  contact(0,0,0,.26,.196,.46);
  if(p.cartIcon)contact(0,-.318,0,.31,.196,.37);
 }
 const coat=CLOTH+(shirt?rgb(shirt.ink):mayor?0x21677d:guide?[0xe65543,0x7165b5,0xda9327][p.guide]:uniforms[p.role]||0x457da5);
 const band=shirt?rgb(shirt.trim):motifInk[s.motif]||belts[s.period];
 const working=p.working&&!p.walking,beat=s.reduce?0:Math.sin(time*4+p.id);
 const bob=.019*Math.abs(walk)+(!s.reduce?.006*Math.sin(time*2+p.id):0)+(pose?pose.hop-pose.drop:0);
 if(asleep){
  // A sleeping villager rests on a woven mat at the home waypoint.
  box(0,0,0,.91,.48,.061,wood);
  box(.264,0,.059,.31,.43,.095,cream);
  box(.256,0,.138+bob,.314,.32,.226,skin);
  box(.391,0,.129+bob,.093,.36,.25,hair);
  for(const side of [-1,1])box(.235,side*.074,.362+bob,.018,.06,.016,ink);
  box(-.15,0,.061,.54,.42,.21+bob,coat,.49,.37);
  box(.043,0,.060,.066,.433,.22+bob,band);
  for(let i=0;i<3;i++)box(-.34+i*.13,0,.269+bob,.018,.37,.012,cream);
  return;
 }
 // During a stride only the recovering foot lifts. Keep the support
 // foot on the ground, and solve each leg back to its own hip.
 const drink=p.activity==='meal'||p.activity==='tea';
 const carrying=drink||working||p.errand&&s.period>=6||p.crew||p.shipment||p.cartIcon;
 const load=drink?.31+.06*beat:.29+.035*beat;
 if(pose){
  for(const k of [-1,1]){
   if(pose.sit){box(k*.078,.13,.022,.105,.25,.09,0x43405d);box(k*.078,.25,.022,.105,.09,.075,wood);}
   else{
    // Bent knees come forward so the feet stay planted.
    const lift=k>0&&pose.kick?.13*pose.kick:0,bend=.62*Math.min(1,pose.drop*7);
    box(k*.075,0,pose.hop+lift*.4,.095,.105,Math.max(.05,.196+bob-pose.hop-lift*.4),0x43405d,.11,.11,lift?1.1*pose.kick:0);
    if(bend)box(k*.075,.045,.05,.10,.10,.09,0x43405d);
    box(k*.075,.02+lift*1.2,pose.hop+lift,.115,.15,.063,wood);
   }
   const [y,hand]=pose.hands[k<0?0:1],drop=.425+bob-hand,arm=Math.hypot(y,drop);
   box(k*.157,0,.425+bob-arm,.085,.092,arm,coat,.09,.1,Math.atan2(y,drop));
   box(k*.15,y,hand-.038,.082,.084,.085,skin);
  }
  tools(part,kind,s.reduce?1:time,p,pose,s);
  if(kind==='shuttle')shuttlecock(part,p);
 }else for(const k of [-1,1]){
  const step=.19*Math.sin(walk*k);
  const heel=p.walking&&!s.reduce?.056*Math.max(0,k*Math.cos(p.phase||0)):0;
  const leg=.196+bob-heel,len=Math.hypot(step,leg);
  box(k*.068,0,.196+bob-len,.095,.105,len,0x43405d,.11,.11,Math.atan2(step,leg));
  box(k*.068,.02+step,heel,.115,.15,.063,wood);
  // Grip the rim instead of swinging through a load when walking.
  const y=carrying?.216:-.165*Math.sin(walk*k);
  const hand=carrying?load+.056:.425+bob-.165*Math.cos(walk);
  const drop=.425+bob-hand,arm=Math.hypot(y,drop);
  const x=k*(drink?(p.activity==='tea'?.095:.141):.157);
  box(x,0,.425+bob-arm,.085,.092,arm,coat,.09,.1,Math.atan2(y,drop));
  box(x,y,hand-.038,.082,.084,.085,skin);
 }
 box(0,0,.164+bob,.273,.194,.27,coat,.226,.172);
 box(0,0,.23+bob,.279,.198,.046,band);
 box(0,.074,.344+bob,.085,.052,.082,cream);
 face(part,0,.43+bob,skin);
 box(0,.148,.501+bob,.043,.015,.014,0x873d33);
 box(.068,.103,.261+bob,.036,.023,.087,band,.032,.026,-.34);
 box(0,-.02,.665+bob,.36,.331,.103,hair,.313,.29);
 box(0,-.134,.502+bob,.35,.072,.18,hair);
 for(const k of [-1,1]){
  box(k*.164,0,.58+bob,.052,.21,.113,hair);
  box(k*.077,.148,.54+bob,.047,.022,.061,ink);
  box(k*.077-.01,.162,.576+bob,.016,.008,.018,cream);
  box(k*.072,.144,.622+bob,.065,.019,.015,hair);
  box(k*.112,.148,.506+bob,.043,.017,.023,0xed8262);
  if(s.race==='fairy')box(k*.196,-.109,.29+bob,.19,.052,.24,0xffaed3,.086,.03);
  if(['demon','beast','woodland'].includes(s.race))box(k*.153,0,.69+bob,.091,.117,.152,s.race==='demon'?gold:hair,.026,.03);
 }
 const wet=s.weather.sky==='rain'&&!!pose;
 if(hat||wet||p.role==='farmer'||guide||s.period>=5){
  const color=hat?rgb(hat.ink):guide?coat-CLOTH:s.period>=6?0x75d2df:0xf6bd61;
  const conical=hat?hat.style===2:wet||p.role==='farmer'&&s.period<5;
  if(conical){
   round(0,0,.711+bob,.294,.294,.024,0x99582c,12);
   round(0,0,.81+bob,.189,.17,.014,0xffe293,12);
  }
  round(0,0,.728+bob,conical?.287:.22,conical?.026:.16,conical?.19:.1,color);
  round(0,0,.72+bob,.233,.236,.036,hat?rgb(hat.trim):band);
 }else if(mayor||child||s.mayorLook?.gender==='female'&&p.id%2===0){
  round(0,-.1,.735+bob,.085,.058,.108,hair);
 }
 if(mayor){
  round(0,0,.947+bob,.024,.085,.096,LAMP+gold,4);
  round(0,0,1.043+bob,.085,.004,.093,LAMP+gold,4);
 }
 if(bag)box(.183,.115,.205,.11,.11,.171,rgb(bag.ink));
 if(pose);
 else if(p.errand&&p.walking&&s.period<6)shoulderPole(part,p,time,s,bob);
 else if(drink){
  const tea=p.activity==='tea',h=load;
  round(0,.233,h,.069,tea?.081:.136,.111,tea?0x239769:cream);
  round(0,.233,h+.111,tea?.061:.11,.044,.038,tea?wood:gold);
 }else if(working||p.errand||p.crew||p.shipment||p.cartIcon){
  const y=.219,h=load;
  if(p.historical&&s.period>=6){
   box(0,y,h,.269,.082,.204,ink);
   box(0,y+.044,h+.025,.212,.012,.152,LAMP+0x67e0df);
   for(let i=-1;i<=1;i++)box(i*.055,y+.055,h+.04,.025,.012,.06+.03*i,cream);
  }else if(p.historical&&[1,3].includes(s.period)&&!child){
   round(0,y,h-.06,.089,.14,.148,0xbe5d36);
   round(0,y,h+.088,.14,.076,.08,0xf5944c);
   round(0,y,h+.168,.085,.091,.035,cream);
  }else if(p.historical&&s.period===4){
   if(child){
    round(0,y,h,.136,.136,.154,0xd34332);
    round(0,y,h+.154,.146,.146,.041,cream);
   }else{
    for(const i of [-1,1])box(.135*i,y,h-.024,.03,.07,.23,wood);
    for(let i=0;i<4;i++)box(0,y,h+.04*i,.24,.046,.04,i%2?band:coat);
   }
  }else if(child||p.job==='library'){
   box(0,y,h,.265,.134,.11,cream);box(0,y+.05,h,.273,.056,.126,0x245686);
  }else{
   box(0,y,h-.079,.283,.174,.179,WOOD+wood,.327,.206);
   box(0,y,h+.062,.338,.216,.024,0xd99743);
   for(const k of [-1,0,1])round(k*.088,y,h+.085,.058,.037,.071,p.role==='farmer'?0x9ad153:gold,5);
  }
 }
 if(p.cartIcon){
  box(0,-.318,.09,.37,.258,.165,WOOD+wood);
  for(const k of [-1,1])box(k*.19,-.315,.01,.072,.209,.204,ink);
 }
 // Hands at work are busy: conical hats outside, umbrellas only on the road.
 if(s.weather.sky==='rain'&&!pose){
  // Held high and small enough to leave faces and neighbours in view.
  box(.17,.1,.31,.022,.022,.76,wood);round(.06,-.04,1.02,.25,.04,.13,coat);
 }
}

function kite(mesh,s){
 const {site,bows,design}=s.kitePlan||{},k=s.v.kite;
 if(!site||!k)return;
 const {x,y}=site,t={x,y},z=groundZ(s.tile(x,y));
 const {box,point,triangle}=mesh.part({b:site,t},x+.45,y-.28,z,-Math.PI/4);
 box(0,0,0,.043,.043,1.53,wood);
 if(k.step>=2)for(let i=0;i<bows;i++)box(.07,0,.4+i*.14,.16,.045,.058,k.ribbon?0xff78ae:gold);
 if(k.step<3){box(.12,0,1.4,.23,.064,.112,gold);return;}
 const {red,star}=kiteDesign(design);
 for(const side of [-1,1]){
  const a=point(0,0,1.28),b=point(.269*side,0,1.58),c=point(0,0,1.89);
  triangle(a,b,c,red?0xe33a34:0x247ddd);triangle(c,b,a,red?0xe33a34:0x247ddd);
  box(.045*side,0,1.56,.09,.038,.084,cream,star?.023:.119,.04);
 }
 box(0,0,1.47,.012,.038,.09,cream,.13,.038);
}
function production(mesh,s,time){
 const active=s.production;
 if(!active)return;
 const phase=active.step??(s.reduce?2:Math.floor((time-active.start)/2)%3);
 for(const [k,site] of active.sites){
  const {x,y}=site,b=s.v.buildings[k];
  if(!b)continue;
  const {box}=mesh.part({t:{x,y},b},x,y,groundZ(s.tile(x,y)),-s.yaw-Math.PI/4);
  box(0,.52,.06,.57,.27,.2,wood);
  const color=site.made.food?0xbad654:site.made.craft?0x6699ab:cream;
  for(let i=0;i<=phase;i++){
   const lift=active.step===undefined&&!s.reduce&&i===phase?.065*(1+Math.sin(time*5)):0;
   box((i-1)*.16,.52,.26+lift,.14,.18,.135,color);
  }
  if(phase===2)box(0,.52,.392,.6,.29,.04,gold);
 }
}
// The comedy scene shares the plaza and camera with the other villagers.
// Local coordinates face the audience after each quarter turn.
function comedy(mesh,s){
 const e=s.event;
 if(!e?.skit||s.guestView)return;
 const play=skits[e.id],after=e.joined;
 const t=s.reduce?1:Math.max(0,(s.eventTime||0)/1000-(after?e.joinTime:e.start));
 const f=s.reduce?1:Math.min(1,t/1.45),hop=i=>Math.abs(Math.sin(t*3+i));
 const yaw=s.yaw+Math.PI/4,z=groundZ(s.tile(-1,0))+.07;
 const item={b:s.v.buildings['-1,0'],t:{x:-1,y:0}};
 const {point,round,box}=mesh.part(item,-1,0,z,-yaw);
 const [x,y]=point(-.29,.54,0);
 actorMesh(mesh,s,{id:4,x,y,role:play.role,dx:Math.sin(yaw),dy:Math.cos(yaw)},z,t,false);
 const toy=(name,u,h,k=1,v=.49)=>{
  const rows=patterns[name],unit=.039*k;
  for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){
   const colour=palette[rows[j][i]];
   if(colour)box(u+(i-rows[j].length/2)*unit,v,h+(rows.length-1-j)*unit,unit,unit*2.8,unit,rgb(colour));
  }
 };
 switch(play.prop){
  case 'duck':
   if(after){box(-.12,.6,.24,.025,.025,.54,wood);box(-.02,.6,.63,.21,.029,.15,0xef493d);}
   for(let i=0;i<3;i++)toy('duck',.12+i*(after?.14:.26),.05*hop(i),.79,.39+i*.13);
   break;
  case 'hat':
   if(after)toy('duck',.3,0);
   toy('hat',.3+Math.sin(t*2)*(after?0:.19),after?.2:.05*hop(0));break;
  case 'bun':
   toy('bowl',.24,0,1.25);toy('bun',.24,after?.09+.39*(1-f):.17+.37*hop(0));break;
  case 'orange':
   toy('bowl',.26,0);
   for(let i=0;i<4;i++)toy('orange',after?(i===3?-.29:.14+i*.12):.09+i*.14+.07*Math.sin(t*2+i),after?(i===3?.85*f:.08):.09*hop(i),.78);
   break;
  case 'frog':
   for(let i=0;i<3;i++)toy('frog',.07+.22*i,after?0:.12*hop(i),.8);
   break;
  case 'shoe':
   box(.27,.47,after?.27:.04,.014,.018,after?.43:.66,cream);toy('shoe',.27,after?.27:.04);break;
  case 'tea':
   toy('tea',.23,0,1.23);toy('hat',.23-.52*(after?f:0),after?.82+.21*Math.sin(f*Math.PI):.24+.073*hop(0));break;
  case 'kite':{
   const h=after?.11+.63*(1-f):.78+.13*hop(0);
   toy('book',.27,0);box(.27,.49,.08,.012,.015,h,cream);toy('kite',.27,h,1.24);break;
  }
  case 'drum':
   if(after)toy('duck',.22+.34*f,0);
   round(.16,.57,.05*hop(0),.16,.16,.22,0xe66238);round(.16,.57,.22+.05*hop(0),.17,.17,.035,gold);break;
  case 'carrot':toy('carrot',.2-(after?.3*f:0),after?.23*f:0,after?.8:1.72);break;
 }
}

export function movingMesh(mesh,s,people,following,time){
 mesh.reset();
 const plot=s.preview?.plot;
 if(plot){
  const {x,y}=plot;
  architecture(mesh.part({b:plot,t:{x,y}},x,y,groundZ(s.tile(x,y)),facing(plot)),plot,s);
 }
 festivalMesh(mesh,s,time);
 festMesh(mesh,s,time,(p,z)=>actorMesh(mesh,s,p,z,time,false));
 kite(mesh,s);production(mesh,s,time);comedy(mesh,s);drawDino(mesh,s,time);
 const parade=festSpots(s,time);
 if(parade)people=stepAside(people,parade.r,parade.d,parade.m.show);
 for(const p of people){
  if(p.opacity===0)continue;
  const x=Math.round(p.x),y=Math.round(p.y),b=s.v.buildings[key(x,y)];
  const foot=walkingHeight(s,p.x,p.y);
  const ground=Math.max(foot,s.tile(x,y).height);
  const z=ground*rise+(b?.type==='path'?.08:b?.type==='plaza'?.055:.012);
  const [sx,sy]=s.project(p.x,p.y,z/rise),u=s.unit();
  if(sx< -u||sx>s.width+u||sy< -u||sy>s.height+u)continue;
  s.peopleOnScreen.push({p,x:sx,y:sy,depth:p.x+p.y});
  actorMesh(mesh,s,p,z,time,p===following);
 }
 return mesh;
}

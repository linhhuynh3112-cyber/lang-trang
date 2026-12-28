import {LAMP,LEAF,SOIL,WOOD,CLOTH} from './world-geometry.js';

// Every named activity has a visible motion on the 3D map. Local coordinates:
// x to the side, y forward, z up from the feet. Shoulders sit near z=.42.
const wood=0x89503b,pale=0xd99743,cream=0xffedbd,gold=0xffb632,steel=0x9fb3bb,red=0xd8483a,ink=0x302636,green=0x6fae3f;
const groups={
 hoe:'hoe seedSow',water:'water',pick:'harvest berrySort replant',fish:'fish',
 hammer:'repair reuse ingotWeigh',pot:'potCoil claySeal',crank:'grind olivePress turnWheel hoist',weave:'weave',drum:'drumCall',
 study:'read scrollRead draw trackSketch',console:'chart circuit probe record dockCell orbitPlot caliper',
 pack:'pack arrange sift bake tie',sweep:'sweep',tea:'tea',meal:'meal',shuttle:'shuttle',chat:'chat',look:'look'
};
export const motions=Object.fromEntries(Object.entries(groups).flatMap(([kind,list])=>list.split(' ').map(a=>[a,kind])));
export const motion=p=>p.walking||p.animal?null:motions[p.activity]||null;
export const guideMotions=['cook','mail','lute'];
const seated=new Set(['lute','fish','pot','weave','study','tea','meal']);
const fall=(u,up)=>u<up?.5-.5*Math.cos(Math.PI*u/up):1-((u-up)/(1-up))**2;

// Hands are [forward, height] for the left and right arm. drop lowers the
// whole upper body: a little for bending, a lot for sitting on the mat.
export function posture(kind,time,p){
 const t=time+p.id*.73,wave=Math.sin(t*3),sit=seated.has(kind),drop=sit?.135:0;
 const make=(left,right,extra={})=>({sit,drop,hop:0,sway:0,...extra,hands:[left,right]});
 switch(kind){
  case 'cook':return make([.17,.27],[.24+.05*Math.cos(t*2.4),.37+.02*Math.sin(t*2.4)]);
  // The postwoman reads the address, then waves the letter about.
  case 'mail':{const call=t%7<2;return make([.21,.30],call?[.05,.60+.03*Math.sin(t*9)]:[.22,.30],{call});}
  case 'lute':return make([.18,.35],[.19,.22+.045*Math.sin(t*7)]);
  case 'hoe':{const lift=fall(t*.8%1,.68);return make([.20,.26+.16*lift],[.24,.21+.29*lift],{drop:.05*(1-lift),lift});}
  case 'water':return make([.19,.30],[.21,.31+.025*wave],{drop:.02});
  case 'pick':{const u=(t*.55%1),down=Math.max(0,Math.sin(u*Math.PI*2)),back=Math.max(0,-Math.sin(u*Math.PI*2));return make([.21,.27-.16*back],[.21,.27-.16*down],{drop:.095,u});}
  case 'fish':{const pull=Math.max(0,Math.sin(t*.7))**6;return make([.18,.21+.05*pull],[.21,.24+.09*pull],{pull});}
  case 'hammer':{const lift=fall(t*1.25%1,.6);return make([.24,.235],[.19+.03*lift,.27+.25*lift],{drop:.03,lift});}
  case 'pot':return make([.25,.17+.03*wave],[.25,.17-.03*wave]);
  case 'crank':return make([.24+.06*Math.cos(t*2.6),.30+.07*Math.sin(t*2.6)],[.24+.06*Math.cos(t*2.6),.30+.07*Math.sin(t*2.6)],{drop:.02});
  case 'weave':{const u=Math.sin(t*2.2);return make([.20+.05*u,.22],[.20-.05*u,.22],{u});}
  case 'drum':{const a=Math.max(0,Math.sin(t*6)),b=Math.max(0,-Math.sin(t*6));return make([.21,.34+.16*a],[.21,.34+.16*b],{a,b});}
  // A pupil writes, and now and then raises a hand to answer.
  case 'study':{const ask=(t+p.id*2.3)%11<2.2;return make([.21,.185],ask?[.03,.60+.02*wave]:[.23+.02*Math.sin(t*5),.19],{ask});}
  case 'console':return make([.22,.29+.012*Math.sin(t*7)],[.22,.29+.012*Math.cos(t*8)]);
  case 'pack':{const u=.5-.5*Math.cos(t*1.7);return make([.23,.15+.17*u],[.23,.15+.17*u],{drop:.07*(1-u),u});}
  case 'sweep':return make([.17,.36],[.21,.26],{sway:Math.sin(t*2.8)});
  case 'tea':case 'meal':{const sip=Math.max(0,Math.sin(t*(kind==='tea'?.9:1.7)))**3;return make([.18,.19],[.21-.05*sip,.17+.18*sip],{sip});}
  case 'shuttle':{const kick=p.kick||0;return make([.02,.34+.12*kick],[-.02,.34+.12*kick],{hop:.05*kick,kick});}
  case 'chat':{const talk=p.speaker?1:.25;return make([.13+.05*talk*wave,.27+.09*talk*Math.max(0,wave)],[.13-.05*talk*wave,.27+.09*talk*Math.max(0,-wave)]);}
  case 'look':return make([-.02,.19],[.10,.565]);
 }
 return null;
}

export function tools({box,round},kind,time,p,pose,s){
 const t=time+p.id*.73,cloth=[0xd85236,0x2f7fae,0x5a9a4a,0x9a63c4,0xe0a13a][Math.abs(p.id)%5];
 const mat=(w=.52,d=.62,y=.14)=>{box(0,y,0,w,d,.022,CLOTH+0xe9cf8e);for(const k of [-1,1])box(0,y+k*(d/2-.04),.022,w,.035,.004,CLOTH+cloth);};
 // A long handle that hangs from [y,z] and leans forward by angle.
 const rod=(x,y,z,l,angle,w=.03,col=wood)=>{box(x,y,z-l,w,w,l,col,w,w,angle);return [y+l*Math.sin(angle),z-l*Math.cos(angle)];};
 const sprout=(x,y,k=1)=>{for(const n of [-1,0,1])box(x+n*.028,y,.01,.024,.03,.085*k,LEAF+green,.01,.012,n*.45);};
 switch(kind){
  case 'cook':{
   round(0,.44,0,.21,.18,.17,0xb8683f,9);box(0,.60,.03,.14,.05,.09,LAMP+0xff8a2a);
   round(0,.44,.17,.17,.20,.10,0x4d5560,10);round(0,.44,.27,.17,.17,.012,0xf4d9a0,10);
   box(.10*Math.cos(t*2.4),.42+.06*Math.sin(t*2.4),.25,.024,.024,.2,wood,.024,.024,-.35);
   // Bamboo steamers wait beside the stove, one bun peeping out on top.
   for(let i=0;i<3;i++){round(.44,.30,i*.10,.15,.15,.085,WOOD+pale,10);round(.44,.30,i*.10+.085,.155,.155,.015,wood,10);}
   for(const k of [-1,1])round(.44+k*.055,.30,.30,.05,.025,.05,cream,7);
   if(!s.reduce)for(let i=0;i<4;i++){const u=(t*.4+i/4)%1;round((i%2?.44:0)+.03*Math.sin(t*2+i*2),i%2?.30:.44,.34+.36*u,.045*(1-u),.03*(1-u),.05,cream,5);}
   break;
  }
  case 'mail':{
   box(-.38,.10,0,.06,.06,.36,wood);box(-.38,.10,.36,.25,.2,.17,CLOTH+0x7165b5);box(-.38,.10,.53,.29,.24,.035,gold,.2,.16);box(-.38,.205,.44,.13,.012,.025,ink);
   box(.34,.16,0,.24,.2,.16,WOOD+wood,.27,.23);for(let i=0;i<3;i++)box(.27+i*.07,.16,.15,.05,.15,.05+.02*(i%2),cream);
   const [y,z]=pose.hands[1];box(.13,y+.03,z+.01,.15,.02,.10,cream);box(.13,y+.042,z+.045,.035,.01,.035,red);
   break;
  }
  case 'lute':{
   mat(.66,.62,.05);
   box(.10,.235,.14,.24,.06,.2,WOOD+pale,.18,.06);box(.10,.27,.17,.17,.012,.14,cream,.13,.012);
   box(-.12,.235,.29,.30,.035,.04,wood);box(-.28,.235,.27,.07,.05,.09,wood);
   for(let i=0;i<3;i++)box(-.05,.28,.295+i*.014,.36,.006,.005,gold);
   round(.36,.34,0,.10,.13,.07,WOOD+wood,9);
   if(!s.reduce)for(let i=0;i<2;i++){const u=(t*.5+i/2)%1,k=1-u*.5;box(.20+.16*u+.03*Math.sin(t*3+i),.2,.55+.45*u,.05*k,.03,.035*k,gold);box(.225+.16*u+.03*Math.sin(t*3+i),.2,.58+.45*u,.012,.02,.10*k,gold);}
   break;
  }
  case 'hoe':{
   box(0,.46,0,.5,.3,.035,SOIL+0x8a5b34,.42,.24);
   const [y,z]=rod(.03,.17,.44+.20*pose.lift,.46,.72+1.5*pose.lift);
   box(.03,y+.02,z-.05,.13,.05,.09,steel);
   for(const x of [-.17,.17])sprout(x,.46,.7);
   if(pose.lift<.25)for(const k of [-1,1])box(.05*k,.47,.05+.05*(1-pose.lift*4),.03,.03,.03,SOIL+0x8a5b34);
   break;
  }
  case 'water':{
   round(0,.27,.21,.085,.075,.13,0x3f9aa0);box(0,.40,.27,.035,.16,.035,0x3f9aa0);round(0,.48,.27,.045,.045,.03,0x2c6f78);
   if(!s.reduce)for(let i=0;i<5;i++){const u=(t*1.7+i/5)%1;box(((i*37)%5-2)*.018,.50+.07*u,.27-.24*u*u,.014,.014,.035,0x8fe0f2);}
   for(const x of [-.13,0,.13])sprout(x,.57,1.1+.1*Math.sin(t+x*9));
   break;
  }
  case 'pick':
   for(const x of [-.15,0,.15]){sprout(x,.36,1.2);round(x,.36,.085,.028,.012,.045,x?0xe5543f:gold,6);}
   round(.30,.12,0,.10,.135,.12,WOOD+pale,9);for(let i=0;i<4;i++)round(.26+(i%2)*.08,.08+(i>>1)*.08,.12,.038,.02,.05,i%2?gold:0xe5543f,6);
   round((pose.u<.5?1:-1)*.10,.22,pose.hands[pose.u<.5?1:0][1]+.02,.032,.018,.05,0xe5543f,6);
   break;
  case 'fish':{
   mat(.42,.36,-.02);
   const tilt=1.95+.35*pose.pull,[y,z]=rod(.05,.20,pose.hands[1][1]+.03,.78,tilt,.022,pale);
   box(.05,y,.02,.007,.007,Math.max(.05,z-.02),cream);
   round(.05,y,.02+.015*Math.sin(t*2)+.12*pose.pull,.035,.02,.05,red,6);
   if(pose.pull>.55)box(.05,y,.02+.1*pose.pull,.05,.12,.05,steel,.02,.04);
   round(-.27,.10,0,.09,.11,.13,WOOD+wood,8);
   break;
  }
  case 'hammer':{
   box(0,.40,.19,.46,.27,.045,WOOD+pale);for(const k of [-1,1])for(const n of [-1,1])box(k*.18,.40+n*.09,0,.045,.045,.19,wood);
   box(-.05,.40,.235,.18,.10,.05,steel);
   const [y,z]=rod(.13,.19+.03*pose.lift,.30+.25*pose.lift,.22,1.45+.8*pose.lift);
   box(.11,y,z-.045,.10,.07,.08,0x59656d);
   if(pose.lift<.2&&!s.reduce)for(const k of [-1,1])box(.07+k*.07,.42,.29,.018,.018,.05,LAMP+gold);
   break;
  }
  case 'pot':
   mat(.5,.4,-.02);round(0,.36,0,.15,.15,.05,WOOD+wood,10);
   round(0,.36,.05,.07,.12,.08,0xc56b41,9);round(0,.36,.13,.12,.075+.01*Math.sin(t*2),.08,0xd67d4f,9);box(.105*Math.cos(t*6),.36+.105*Math.sin(t*6),.06,.02,.02,.03,cream);
   break;
  case 'crank':{
   round(0,.44,0,.19,.19,.12,0x9b978b,10);round(0,.44,.13,.17,.17,.10,0xbab6a8,10);
   const a=t*2.6;box(.0,.44+.07*Math.cos(a),.23,.04,.04,.12,wood);box(0,.33+.04*Math.cos(a),.30+.05*Math.sin(a),.30,.035,.035,wood);
   round(0,.44,.23,.07,.03,.03,gold,7);
   break;
  }
  case 'weave':
   mat(.62,.42,0);for(const k of [-1,1]){box(k*.24,.40,0,.05,.05,.46,wood);}
   box(0,.40,.44,.55,.05,.05,wood);box(0,.40,.05,.55,.05,.05,wood);
   for(let i=0;i<6;i++)box(-.17+i*.068,.40,.1,.012,.012,.34,cream);
   for(let i=0;i<4;i++)box(0,.40,.1+i*.042,.40,.026,.036,CLOTH+(i%2?cloth:cream));
   box(.16*pose.u,.37,.275,.12,.045,.04,gold);
   break;
  case 'drum':
   round(0,.42,.12,.15,.19,.10,red,10);round(0,.42,.22,.19,.15,.10,red,10);round(0,.42,.32,.15,.15,.015,cream,10);for(const k of [-1,1])box(k*.13,.42,0,.04,.04,.15,wood);
   for(const [k,h] of [[-1,pose.a],[1,pose.b]])box(k*.10,.20,.36+.16*h-.02,.022,.022,.22,wood,.022,.022,2.0+.4*h);
   break;
  case 'study':{
   mat(.6,.7,.12);box(0,.35,.10,.42,.22,.03,WOOD+pale);for(const k of [-1,1])box(k*.17,.35,0,.04,.17,.10,wood);
   for(const k of [-1,1])box(k*.075,.34,.13,.145,.16,.014,cream);box(0,.34,.13,.012,.16,.018,cloth);
   if(!pose.ask)box(.15+.01*Math.sin(t*5),.27,.17,.014,.014,.10,ink,.014,.014,.5);
   break;
  }
  case 'console':
   box(0,.40,0,.12,.12,.2,WOOD+wood);box(0,.38,.2,.38,.22,.04,WOOD+pale);
   box(0,.45,.24,.32,.03,.2,s.period>=5?0x33475c:cream);
   for(let i=0;i<4;i++)box(-.105+i*.07,.43,.265,.036,.012,.04+.05*(1+Math.sin(t*2+i*1.4)),s.period>=5?LAMP+0x67e0df:cloth);
   break;
  case 'pack':{
   box(0,.37,0,.36,.25,.15,WOOD+wood,.4,.29);
   for(const k of [-1,0,1])round(k*.10,.37,.14,.05,.03,.06,k?gold:green,6);
   round(0,.27,pose.hands[0][1]-.01,.07,.05,.09,gold,7);
   box(-.33,.22,0,.18,.18,.13,WOOD+pale);box(-.33,.22,.13,.16,.16,.11,WOOD+wood);
   break;
  }
  case 'sweep':{
   const x=.14*pose.sway;box(x*.5,.24,.10,.026,.026,.36,wood,.026,.026,.25);
   for(let i=0;i<5;i++)box(x+(i-2)*.03,.35,0,.03,.05,.13,gold,.018,.03);
   if(!s.reduce)for(let i=0;i<3;i++){const u=(t*.9+i/3)%1;box(x+.12*Math.sign(pose.sway||1)*u+.03*i,.42+.09*u,.03+.09*u*(1-u)*4,.035,.03,.008,LEAF+0xd98a35);}
   break;
  }
  case 'tea':case 'meal':{
   mat(.66,.74,.13);
   if(p.host!==false){
    round(0,.40,.022,.17,.17,.03,WOOD+wood,10);
    if(kind==='tea'){round(-.05,.40,.05,.06,.05,.085,0x2d8f77,8);box(.03,.40,.09,.07,.025,.025,0x2d8f77);round(.09,.42,.05,.025,.03,.035,cream,7);}
    else{round(-.07,.42,.05,.05,.07,.05,cream,8);round(-.07,.42,.10,.06,.03,.03,0xfffaf0,8);round(.08,.42,.05,.06,.065,.025,cream,8);box(.08,.42,.075,.06,.05,.03,green);round(.02,.32,.05,.045,.05,.02,0xe5743f,7);}
    if(!s.reduce)for(let i=0;i<2;i++){const u=(t*.45+i/2)%1;round(-.05+.02*Math.sin(t+i*3),.40,.15+.2*u,.02*(1-u),.012*(1-u),.04,cream,5);}
   }
   round(.12,pose.hands[1][0]+.03,pose.hands[1][1]+.015,.028,.042,.045,kind==='tea'?0x2d8f77:cream,7);
   break;
  }
  case 'look':break;
 }
}
// The feathered jianzi flies between two friends who face each other.
export function shuttlecock({box,round},p){
 if(!p.flight)return;
 const {reach,u}=p.flight,y=.2+(reach-.4)*u,z=.16+1.7*u*(1-u)*Math.min(1,reach*.8);
 round(0,y,z,.035,.035,.022,red,7);for(const k of [-1,0,1])box(k*.016,y,z+.02,.016,.016,.10,k?cream:gold,.03,.02,k*.12);
}
// A shoulder pole keeps errands readable from far away.
export function shoulderPole({box,round},p,time,s,bob){
 const spring=s.reduce?0:.018*Math.sin((p.phase||0)*2),col=p.role==='farmer'?0x9ad153:p.role==='pupil'?0xd85236:gold;
 box(.13,0,.44+bob,.035,.98,.025,pale);
 for(const k of [-1,1]){
  const y=k*.45,h=.10+spring*k;
  for(const n of [-1,1])box(.13+n*.055,y,h+.10,.008,.008,.33-h+.02+bob,cream);
  round(.13,y,h,.085,.125,.10,WOOD+wood,9);for(const n of [-1,0,1])round(.13+n*.05,y,h+.09,.045,.02,.055,col,6);
 }
}

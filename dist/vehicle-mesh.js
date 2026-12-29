// The vehicles as blocks. Local +y is the way they go, one unit is one plot.
import {Mesh,LAMP,WOOD,CLOTH,SKIN,rise} from './world-geometry.js';
import {shade} from './model.js';
import {canvasModel} from './model-render.js';
import {vehicles,makeFleet,driveFleet} from './vehicles.js';
const wood=WOOD+0x8d5a35,plank=WOOD+0xc98a4e,dark=0x33303a,rubber=0x2f3038,steel=0xb9c2c9,cream=0xfff0cf,gold=0xffc23e,red=0xd93f33,glass=0xa8dff0,ink=0x2a2330,straw=0xe7b04b,skin=SKIN+0xe5a170,hair=0x48312a;

function wheel({point,triangle,quad},x,y,z,r,w,roll,tyre=rubber,hub=steel,spokes=false){
 const n=8,at=(side,a,q)=>point(x+side*w/2,y+q*Math.cos(a),z+q*Math.sin(a)),turn=-roll/r;
 for(let i=0;i<n;i++){
  const a=turn+i*Math.PI*2/n,b=a+Math.PI*2/n,col=spokes?(i%2?hub:0x7b5434):hub;
  quad(at(1,a,r),at(-1,a,r),at(-1,b,r),at(1,b,r),tyre);quad(at(-1,a,r),at(1,a,r),at(1,b,r),at(-1,b,r),tyre);
  for(const s of [1,-1]){const tri=(p,q,o,c)=>s>0?triangle(p,q,o,c):triangle(o,q,p,c),in_=r*.68;
   tri(at(s,a,r),at(s,b,r),at(s,b,in_),tyre);tri(at(s,a,r),at(s,b,in_),at(s,a,in_),tyre);tri(at(s,0,0),at(s,a,in_),at(s,b,in_),i===0&&!spokes?dark:col);}
 }
}
// Someone seated, or standing when legs is given. The mayor keeps the folded turban.
function rider({box,round},y,z,coat,{mayor=false,hat='',legs=0,swing=0,x=0,arms=.1}={}){
 if(legs)for(const k of [-1,1]){box(x+k*.05,y,z-legs,.07,.08,legs,0x43405d,.075,.08,k*swing);}
 else for(const k of [-1,1])box(x+k*.05,y+.08,z-.01,.07,.17,.06,0x43405d);
 box(x,y,z,.19,.13,.18,CLOTH+(mayor?0x21677d:coat),.16,.12);box(x,y,z+.02,.195,.135,.03,gold);
 for(const k of [-1,1]){box(x+k*.115,y+arms*.5,z+.09,.055,arms+.06,.055,CLOTH+(mayor?0x21677d:coat));box(x+k*.11,y+arms,z+.085,.055,.05,.055,skin);}
 box(x,y,z+.18,.23,.2,.17,skin);for(const k of [-1,1])box(x+k*.05,y+.102,z+.245,.034,.012,.055,ink);
 box(x,y-.02,z+.335,.25,.22,.07,hair,.22,.19);box(x,y-.095,z+.21,.24,.05,.14,hair);
 if(mayor){box(x,y,z+.36,.29,.25,.045,0x23455a);box(x,y,z+.40,.27,.23,.03,gold);box(x,y,z+.43,.25,.21,.04,0x23455a);}
 else if(hat==='non'){round(x,y,z+.36,.25,.02,.15,straw,10);}
 else if(hat==='mu'){box(x,y,z+.3,.27,.25,.12,[red,0x3f7fc1][coat%2],.2,.18);box(x,y+.11,z+.3,.22,.04,.05,glass);}
 else if(hat==='kinh'){round(x,y,z+.15,.17,.17,.18,0xf4f7f8,8);round(x,y,z+.33,.17,.08,.07,0xf4f7f8,8);box(x,y+.15,z+.2,.2,.05,.11,LAMP+0xffc96a);}
}
function beast({box,contact},y,{col,mane=0,horns=0,snout=col,harness=red},roll){
 const s=.45*Math.sin(roll*17);contact(0,y,0,.2,.3,.5);
 for(const k of [-1,1])for(const j of [-1,1])box(k*.075,y+j*.13,0,.065,.07,.19,j<0&&mane?mane:col,.075,.08,s*k*j);
 box(0,y,.17,.22,.4,.19,col,.2,.37);box(0,y+.03,.355,.23,.09,.025,harness);
 if(horns){box(0,y+.25,.2,.17,.17,.17,col);box(0,y+.335,.2,.13,.05,.09,snout);for(const k of [-1,1]){box(k*.11,y+.23,.35,.09,.05,.045,0xe9dcc0);box(k*.155,y+.21,.385,.04,.045,.08,0xe9dcc0,.02,.02);box(k*.1,y+.27,.28,.07,.04,.04,col);}}
 else{box(0,y+.2,.27,.11,.13,.23,col,.1,.1);box(0,y+.3,.4,.12,.22,.12,col,.11,.18);box(0,y+.4,.4,.1,.04,.08,snout);box(0,y+.17,.38,.045,.09,.17,mane);for(const k of [-1,1])box(k*.04,y+.24,.51,.03,.03,.05,mane);}
 for(const k of [-1,1])box(k*(horns?.087:.062),y+(horns?.29:.32),horns?.3:.46,.012,.03,.035,ink);
 box(0,y-.2,.2,.035,.03,.14,mane||snout);
}
// Two blades on one shaft, seen from above and below.
function blades({point,quad},x,y,z,r,a,col){for(const q of [a,a+Math.PI]){const c=Math.cos(q),s=Math.sin(q),w=r*.13,at=(l,k)=>point(x+c*l-s*k,y+s*l+c*k,z),f=[at(0,-w),at(r,-w),at(r,w),at(0,w)];quad(...f,col);quad(...f.reverse(),col);}}
const poles=({box},a,b,z,col=plank)=>{for(const k of [-1,1])box(k*.13,(a+b)/2,z,.03,b-a,.03,col);};
const draw={
 cang(p,c){const {box}=p,s=.5*Math.sin(c.roll*19);rider(p,.2,.2,0xb5613a,{legs:.2,swing:s,arms:-.06});
  for(const k of [-1,1])for(let i=0;i<4;i++)box(k*(.1+.015*i),.08-i*.13,.24-.06*i,.032,.16,.032,wood);box(0,-.14,.12,.25,.24,.035,0xc49a6c);box(-.02,-.13,.155,.2,.17,.08,0xa8743f);for(let i=0;i<4;i++)box(-.07+i*.045,-.13,.235,.05,.05,.05,[0xe8803c,0x9cc04a][i%2]);},
 quet(p,c){const {box}=p;beast(p,.28,{col:0x6d6670,horns:1,snout:0xc9b8ae},c.roll);poles(p,-.42,.28,.17,wood);for(const k of [-1,1])box(k*.13,-.26,0,.05,.44,.05,wood);box(0,-.26,.05,.32,.42,.05,plank);
  for(let i=0;i<4;i++)box((i%2-.5)*.14,-.34+(i>1?.13:0),.1,.13,.12,.13,0xe9c878,.1,.1);rider(p,-.09,.13,0x4f8a5b,{hat:'non',mayor:c.mayor});},
 bo(p,c){const {box,round}=p;beast(p,.28,{col:0xc98a55,horns:1,snout:cream},c.roll);poles(p,-.42,.28,.2,wood);box(0,-.27,.19,.3,.42,.04,plank);for(const k of [-1,1]){box(k*.15,-.27,.23,.025,.42,.09,wood);wheel(p,k*.19,-.27,.15,.15,.045,c.roll,0x7b4a2c,0xa86f43);}
  for(const [x,y] of [[-.06,-.38],[.07,-.36]]){round(x,y,.23,.05,.075,.07,0xb9573c,8);round(x,y,.3,.075,.035,.05,0xd0714b,8);}rider(p,-.12,.25,0xc77b3a,{hat:'non',mayor:c.mayor});},
 ngua(p,c){const {box}=p;beast(p,.27,{col:0xb06a3c,mane:0x3b2a24,snout:0xd9a87a},c.roll*.8);poles(p,-.3,.27,.23,wood);box(0,-.27,.17,.3,.26,.04,plank);box(0,-.15,.2,.32,.035,.2,red);for(const k of [-1,1]){box(k*.155,-.24,.2,.03,.22,.14,red);box(k*.155,-.24,.33,.035,.22,.025,gold);wheel(p,k*.2,-.28,.15,.15,.04,c.roll,0x5b3a26,gold,true);}rider(p,-.28,.38,0x3f7fc1,{legs:.18,mayor:c.mayor,arms:.14});},
 cutkit(p,c){const {box,round}=p,s=.5*Math.sin(c.roll*19);rider(p,-.2,.2,0x7a5aa0,{legs:.2,swing:s,hat:'non',arms:.14});poles(p,-.1,.3,.2,wood);wheel(p,0,.27,.1,.1,.045,c.roll,0x5b3a26,plank,true);box(0,.12,.21,.24,.24,.04,plank);for(const [x,y,q] of [[-.06,.07,0xb9573c],[.06,.08,0x2b9d93],[0,.18,0xe0a03e]]){round(x,y,.25,.04,.06,.06,q,8);round(x,y,.31,.06,.03,.04,q,8);}},
 kieu(p,c){const {box}=p;beast(p,.36,{col:0x8a5638,mane:0x2f2420,snout:0xcf9d72},c.roll*.8);poles(p,-.45,.36,.24,wood);box(0,-.28,.19,.32,.5,.06,wood);for(const k of [-1,1]){for(const y of [-.48,-.16])box(k*.14,y,.25,.03,.03,.36,red);box(k*.15,-.32,.25,.025,.32,.14,red);wheel(p,k*.2,-.14,.13,.13,.04,c.roll,0x5b3a26,gold,true);wheel(p,k*.2,-.45,.13,.13,.04,c.roll,0x5b3a26,gold,true);}
  box(0,-.32,.6,.4,.46,.04,0x8f3626);box(0,-.32,.64,.36,.42,.1,0xc4492f,.12,.22);box(0,-.32,.74,.1,.2,.03,gold);rider(p,-.03,.27,0x2b7963,{hat:'non',mayor:c.mayor});rider(p,-.33,.28,0xe07a9a,{arms:.06});},
 dap(p,c){const {box}=p,a=c.roll*9;for(const y of [-.16,.17])wheel(p,0,y,.105,.105,.028,c.roll,rubber,0xe8edf0,true);box(0,0,.1,.025,.32,.025,red);box(0,-.05,.12,.025,.03,.17,red);box(0,.13,.12,.025,.03,.2,red);box(0,.04,.27,.025,.2,.025,red);box(0,-.06,.29,.07,.1,.025,ink);box(0,.13,.32,.2,.025,.025,steel);box(0,.21,.25,.12,.09,.08,straw);
  for(const k of [-1,1])box(k*.05,.02+.045*Math.cos(a+k*1.57),.07+.045*Math.sin(a+k*1.57),.05,.07,.2,0x43405d,.06,.08);rider(p,-.05,.31,0xffffff,{hat:'non',mayor:c.mayor,arms:.16});},
 oto(p,c){const {box,round}=p;for(const y of [-.19,.2])for(const k of [-1,1])wheel(p,k*.17,y,.095,.095,.04,c.roll,rubber,gold,true);box(0,0,.09,.27,.56,.07,0x7d2a24);box(0,.17,.16,.2,.2,.12,0xb5402f);box(0,.28,.16,.18,.025,.11,gold);box(0,-.13,.16,.28,.26,.11,0xb5402f);box(0,-.24,.27,.28,.05,.12,0x5b3a26);
  box(0,.05,.27,.25,.02,.12,glass);for(const k of [-1,1]){round(k*.09,.3,.2,.03,.03,.05,LAMP+0xffe08a,6);box(k*.13,-.24,.27,.02,.02,.28,ink);box(k*.13,.04,.39,.02,.02,.16,ink);}box(0,-.1,.55,.32,.34,.03,0x4b3a30);rider(p,-.12,.2,0x3b4a63,{mayor:c.mayor,arms:.12});},
 may(p,c){const {box}=p;for(const y of [-.16,.17])wheel(p,0,y,.09,.09,.045,c.roll,rubber,steel);box(0,-.1,.12,.11,.22,.11,0x2f9d93);box(0,-.09,.23,.1,.24,.035,ink);box(0,.02,.09,.12,.12,.03,0x2f9d93);box(0,.12,.1,.13,.05,.2,0x2f9d93);box(0,.13,.3,.2,.03,.03,ink);box(0,.155,.25,.07,.03,.05,LAMP+0xfff0b0);box(0,-.23,.17,.06,.03,.04,LAMP+0xff5a4a);rider(p,-.05,.265,0xe0a03e,{hat:c.mayor?'':'mu',mayor:c.mayor,arms:.15});},
 xehoi(p,c){const {box}=p;for(const y of [-.18,.18])for(const k of [-1,1])wheel(p,k*.14,y,.075,.075,.045,c.roll);box(0,0,.06,.3,.58,.12,0x3f8fd6,.29,.56);box(0,-.03,.18,.26,.32,.11,glass,.21,.22);box(0,-.03,.285,.21,.22,.025,0x3f8fd6);for(const k of [-1,1]){box(k*.1,.285,.11,.06,.015,.04,LAMP+0xfff0b0);box(k*.1,-.285,.11,.06,.015,.04,LAMP+0xff5a4a);}if(c.mayor)rider(p,-.03,.24,0,{mayor:true});},
 buyt(p,c){const {box}=p;for(const y of [-.27,.27])for(const k of [-1,1])wheel(p,k*.15,y,.075,.075,.045,c.roll);box(0,0,.06,.32,.82,.15,0x35a06b);box(0,0,.21,.31,.8,.14,glass);box(0,0,.35,.32,.82,.05,0xf6f3e6);for(const k of [-1,1]){for(let i=0;i<5;i++)box(k*.157,-.36+i*.18,.21,.012,.03,.14,0xf6f3e6);box(k*.11,.412,.12,.06,.015,.04,LAMP+0xfff0b0);}box(0,.41,.3,.2,.02,.045,LAMP+0xffb347);box(0,-.1,.4,.2,.4,.03,0x2f4a63);if(c.mayor)rider(p,.2,.4,0,{mayor:true});},
 tulai(p,c){const {box,round}=p;for(const y of [-.17,.17])for(const k of [-1,1])wheel(p,k*.13,y,.06,.06,.05,c.roll,rubber,0x7fe6ef);box(0,0,.06,.31,.54,.1,0xf4f7f8,.29,.5);box(0,0,.155,.3,.5,.02,LAMP+0x7fe6ef);box(0,0,.175,.27,.44,.15,0x8fd6e6,.2,.3);box(0,0,.325,.2,.3,.02,0xf4f7f8);round(0,.02,.345,.03,.03,.04,ink,8);if(c.mayor)rider(p,0,.28,0,{mayor:true});},
 giao(p,c,t){const {box,round}=p;box(0,0,.02,.2,.2,.07,0xf4f7f8);box(0,.1,.04,.06,.02,.03,LAMP+0x7fe6ef);box(0,0,-.13,.16,.16,.14,0xc98a4e);box(0,0,-.13,.165,.04,.145,red);for(const k of [-1,1])for(const j of [-1,1]){box(k*.14,j*.14,.05,.05,.05,.05,ink);blades(p,k*.14,j*.14,.11,.12,t*31*k*j+k,ink);}},
 luna(p,c){const {box,round}=p;for(const y of [-.22,.22])for(const k of [-1,1]){wheel(p,k*.18,y,.09,.09,.07,c.roll,0xc9cdd2,0x8b9199,true);box(k*.18,y,.18,.09,.17,.02,0xe9a23c);}box(0,0,.12,.26,.56,.05,0xd7dbe0);box(0,-.24,.17,.24,.1,.1,gold);box(.09,.22,.17,.02,.02,.26,steel);round(.09,.22,.43,.02,.1,.04,0xf4f7f8,8);rider(p,-.05,.19,0xf4f7f8,{hat:c.mayor?'':'kinh',mayor:c.mayor});},
 nhay(p,c){const {box,round}=p;for(let i=0;i<3;i++){const a=i*2.094+.5;box(.17*Math.cos(a),.17*Math.sin(a),0,.09,.09,.025,steel);box(.14*Math.cos(a),.14*Math.sin(a),.02,.03,.03,.17,steel);}round(0,0,.15,.13,.2,.08,gold,8);round(0,0,.23,.2,.2,.14,0xf4f7f8,8);round(0,0,.37,.2,.08,.12,0x9adcf0,8);round(0,0,.02,.02,.09,.12,LAMP+0xff9d3c,8);box(0,.19,.27,.12,.03,.07,LAMP+0xffd873);if(c.mayor)rider(p,0,.36,0,{mayor:true});},
 sau(p,c,t){const {box}=p;for(const y of [-.22,0,.22])for(const k of [-1,1])wheel(p,k*.17,y,.065,.065,.06,c.roll,0x565c66,steel,true);for(const k of [-1,1])box(k*.13,0,.11,.03,.44,.03,steel);box(0,-.02,.13,.24,.38,.09,0xf4f7f8);box(0,-.13,.22,.2,.12,.03,0x2f4a63);box(.06,.13,.22,.03,.03,.2,steel);box(.06,.15,.41,.13,.06,.06,0xf4f7f8);for(const k of [-1,1])box(.06+k*.03,.183,.425,.03,.01,.03,LAMP+0x7fe6ef);box(-.07,.24+.03*Math.sin(t*1.3),.17,.03,.14,.03,steel);},
 khoang(p,c){const {box}=p;for(const y of [-.27,0,.27])for(const k of [-1,1])wheel(p,k*.18,y,.09,.09,.07,c.roll,0x4b4650,gold);box(0,-.05,.12,.31,.62,.24,0xf4f7f8,.27,.56);box(0,.27,.14,.27,.14,.16,glass,.24,.07);box(0,-.05,.18,.315,.63,.04,red);for(const k of [-1,1])for(const y of [-.22,.03])box(k*.148,y,.25,.012,.12,.07,LAMP+0xffd873);box(0,-.18,.36,.18,.2,.03,0x2f4a63);if(c.mayor)rider(p,.08,.36,0,{mayor:true});},
 truc(p,c,t){const {box}=p;box(0,0,0,.13,.13,.11,0xd7dbe0);box(0,0,.11,.02,.02,.15,steel);for(const k of [-1,1])for(const j of [-1,1])box(k*.1,j*.1,-.09,.018,.018,.12,ink);for(const [z,d] of [[.17,1],[.22,-1]])blades(p,0,0,z,.32,t*29*d+z*9,ink);box(0,0,.26,.11,.11,.015,0x2f4a63);},
 docmoc(p,c,t){hull(p,.9,.24,0x7b4a2c,0xa86f43);const s=Math.sin(t*2.2);rider(p,-.1,.1,0xb5613a,{mayor:c.mayor,arms:.13});p.box(.17,.02+.12*s,.0,.03,.03,.34,wood);p.box(.17,.02+.12*s-.02,-.03,.05,.02,.12,plank);},
 cheo(p,c,t){hull(p,1,.3,WOOD+0x9a5f38,plank);const s=Math.sin(t*2.2);for(const y of [.18,-.14]){rider(p,y,.12,y>0?0x4f8a5b:0xc77b3a,{hat:'non',mayor:c.mayor&&y<0,arms:.12});}for(const k of [-1,1])p.box(k*.23,.05+.11*s,.09,.2,.03,.025,plank);p.round(0,-.36,.1,.06,.08,.1,0xb9573c,8);},
 buom(p,c,t){hull(p,1,.32,WOOD+0x8a4f2f,plank);const {box}=p;box(0,.08,.1,.035,.035,.85,wood);const w=.04*Math.sin(t*1.4);for(let i=0;i<4;i++)box(w*(i%2?1:.6),-.08+.02*i,.28+i*.15,.02,.46-.07*i,.13,[0xd9683c,0xe88a4c][i%2]);box(0,.08,.93,.02,.14,.06,red);rider(p,-.32,.12,0x3f7fc1,{hat:'non',mayor:c.mayor});},
 hoinuoc(p,c,t){hull(p,1.1,.36,0x2f4a63,plank,red);const {box,round}=p;box(0,.02,.12,.24,.46,.16,cream);for(const k of [-1,1])for(const y of [-.12,.03,.18])box(k*.122,y,.17,.012,.08,.07,LAMP+0xffd873);box(0,.02,.28,.28,.5,.03,red);round(0,-.06,.31,.05,.055,.26,ink,8);round(0,-.06,.5,.06,.06,.04,red,8);wheel(p,.21,-.2,.1,.13,.07,c.roll*1.6,0x8a4f2f,red,true);wheel(p,-.21,-.2,.1,.13,.07,c.roll*1.6,0x8a4f2f,red,true);
  for(let i=0;i<4;i++){const f=(t*.35+i/4)%1,q=.05+.09*f;box(.05*Math.sin(t+i*2),-.06-.3*f,.6+.4*f,q,q,q,0xf2f4f5);}if(c.mayor)rider(p,.3,.13,0,{mayor:true});},
 cano(p,c){hull(p,.8,.3,0xf4f7f8,0x3f8fd6,red);const {box}=p;box(0,.12,.12,.22,.02,.1,glass);box(0,-.38,.06,.1,.08,.16,ink);rider(p,-.05,.12,0xff8a3c,{mayor:c.mayor});},
 mattroi(p,c){hull(p,.95,.32,0xf4f7f8,plank,0x2b9d93);const {box}=p;for(const k of [-1,1])for(const y of [-.24,.2])box(k*.12,y,.1,.02,.02,.42,steel);box(0,-.02,.52,.34,.56,.025,0xf4f7f8);for(let i=0;i<3;i++)for(const k of [-1,1])box(k*.078,-.2+i*.18,.545,.14,.16,.012,0x24508a);rider(p,-.1,.12,0x2b9d93,{mayor:c.mayor});}
};
function hull({box},l,w,out,deck,stripe){
 box(0,0,-.05,w*.7,l*.72,.07,out,w*.9,l*.86);box(0,0,.02,w*.92,l*.88,.08,stripe??out,w,l*.94);box(0,0,.095,w*.8,l*.78,.012,deck);
 for(const j of [-1,1])box(0,j*l*.46,.06,w*.42,l*.12,.09,out,w*.2,l*.05);
}
export function vehicleMesh(part,c,time=0){draw[c.kind](part,c,time);}

const cache=new Map();
export function vehicleArt(kind){
 if(cache.has(kind))return cache.get(kind);
 const canvas=document.createElement('canvas'),width=canvas.width=320,height=canvas.height=240,mesh=new Mesh(65536);
 vehicleMesh(mesh.part({},0,0,0,-Math.PI*.5),{kind,roll:.05},.2);
 // Fill the frame whatever the shape: a tall sail, a long bus or a flat drone.
 const flat=[[.72,-.72,0],[.36,.36,-.88]],box=[[Infinity,-Infinity],[Infinity,-Infinity]];
 for(let i=0;i<mesh.used;i+=7)flat.forEach((f,k)=>{const n=f[0]*mesh.buffer[i]+f[1]*mesh.buffer[i+1]+f[2]*mesh.buffer[i+2];box[k][0]=Math.min(box[k][0],n);box[k][1]=Math.max(box[k][1],n);});
 const k=Math.min(290/(box[0][1]-box[0][0]),214/(box[1][1]-box[1][0])),row=(f,[lo,hi],size)=>[...f.map(n=>n*k),size/2-k*(lo+hi)/2];
 const r=canvasModel(canvas);r.draw(shade(mesh.vertices),{width,height,right:row(flat[0],box[0],width),down:row(flat[1],box[1],height),near:[1,1,.9]},-1);r.dispose();
 cache.set(kind,canvas);return canvas;
}
// ---- On the map ----------------------------------------------------------------------
const quiet=s=>s.march?.show||s.mamFocus||s.guestView;
export function stepVehicles(s,ms,people){
 if(quiet(s)){s.fleet=null;s.fleetSig='';return;}
 if(s.fleetSig!==s.routeSig){s.fleetSig=s.routeSig;s.fleet=makeFleet(s.v,s.period);s.ride=null;s.fleetAt=ms;}
 const dt=s.reduce?0:Math.min(.1,Math.max(0,(ms-(s.fleetAt??ms))/1000));s.fleetAt=ms;driveFleet(s.fleet,dt,people);
 for(const c of s.fleet){
  const kind=vehicles[c.kind],cell=s.tile(Math.round(c.x),Math.round(c.y)),t=s.reduce?0:ms/1000;
  c.mayor=s.ride===c;c.z=kind.air?1.25+.05*Math.sin(t*1.7):kind.water?-.03+.008*Math.sin(t*2+c.at):cell.height*rise+.045+(kind.hop?.2*Math.abs(Math.sin(c.roll*4.2)):0);
 }
 if(s.ride){s.cx=s.ride.x;s.cy=s.ride.y;}
}
export function drawVehicles(mesh,s,time){
 if(!s.fleet||quiet(s))return;const u=s.unit();
 for(const c of s.fleet){const [x,y]=s.project(c.x,c.y,c.z/rise);if(x< -u||y< -u||x>s.width+u||y>s.height+u)continue;
  vehicleMesh(mesh.part({vehicle:c},c.x,c.y,c.z,Math.atan2(-c.dx,c.dy),.92),c,s.reduce?0:time);}
}
// Where there is no 3D view, the same models as small pictures.
export function paintVehicles(s,c){
 if(s.world||!s.fleet||quiet(s))return;const u=s.unit();
 for(const car of s.fleet){const [x,y]=s.project(car.x,car.y,car.z/rise);if(x< -u||y< -u||x>s.width+u||y>s.height+u)continue;
  const size=u*Math.max(.62,vehicles[car.kind].long)*.95;c.save();c.translate(x,y);if((car.dx-car.dy)<0)c.scale(-1,1);c.drawImage(vehicleArt(car.kind),-size/2,-size*.6,size,size*.75);c.restore();}
}
export const vehicleSpots=s=>quiet(s)?[]:(s.fleet||[]).map(c=>{const [x,y]=s.project(c.x,c.y,c.z/rise);return {name:c.kind,x,y:y-s.unit()*.14};});
export function vehicleAt(s,x,y){
 if(!s.fleet||quiet(s))return null;const u=s.unit();let best=null,near=u*.3;
 for(const c of s.fleet){const [a,b]=s.project(c.x,c.y,c.z/rise),d=Math.hypot(x-a,y-b+u*.14);if(d<near){near=d;best=c;}}
 return best;
}

import {LAMP,WOOD,CLOTH,ROOF,LEAF,SOIL} from './world-geometry.js';

// Each kind of building has its own silhouette, each period its own way of
// building, and each planet its own materials. Local +y is the entrance.
// Everything stays inside one plot: |x|,|y| at most .5.
const C={wood:WOOD+0x8a4f2f,beam:WOOD+0x6d3b24,plank:WOOD+0xc98a4e,bamboo:WOOD+0xe3b45f,straw:ROOF+0xe7b04b,thatch:ROOF+0xc98f3c,tile:ROOF+0xc4492f,tileDark:ROOF+0x8f3626,
 cream:0xfff0cf,plaster:0xf6d9a0,ochre:0xf0b93f,mud:0xcf8d5b,mudLight:0xe5ae78,brick:0xb9573c,stone:0xa9a596,stoneLight:0xd3cdb9,slate:0x47596b,ink:0x2d3540,
 bronze:0x7fa07c,gold:0xffc23e,red:0xd93f33,teal:0x2b9d93,blue:0x3f7fc1,plum:0x8b4c8f,leaf:LEAF+0x4f9b42,leafLight:LEAF+0x8fcb4e,soil:SOIL+0x8a5b34,glass:0xa8e6e4,glow:LAMP+0xffd873,cyan:LAMP+0x7fe6ef,water:0x43b9c8,white:0xf8f6ee};
const sides=[-1,1];

// Roofs take the colour of the people who live under them.
const roofTints={fairy:[0xf08cb4,0xd95f93,0xf7c3d9],demon:[0x6b3a44,0x4b2630,0xe8703a],woodland:[0x5f9a4a,0x3d6f3a,0xa8c65a],beast:[0xe0a03e,0xb0762b,0xf0c873],tiny:[0x5f95ad,0x3f6c86,0x9fc3cf]};
function tinted(part,race){
 const t=roofTints[race];if(!t)return part;
 const swap=new Map([[C.tile,ROOF+t[0]],[C.tileDark,ROOF+t[1]],[C.straw,ROOF+t[2]],[C.thatch,ROOF+t[1]],[C.teal+ROOF,ROOF+t[0]],[C.slate,t[1]]]);
 const to=c=>swap.get(c)??c;
 return {...part,
  box:(u,v,h,w,d,l,c,...rest)=>part.box(u,v,h,w,d,l,to(c),...rest),
  round:(u,v,h,r,q,l,c,n)=>part.round(u,v,h,r,q,l,to(c),n),
  quad:(a,b,c,d,col)=>part.quad(a,b,c,d,to(col)),triangle:(a,b,c,col)=>part.triangle(a,b,c,to(col))};
}
function kit(part){
 const {box,round,point,quad,triangle}=part;
 // Both faces of a thin sheet, so low camera angles never see through it.
 const sheet=(a,b,c,d,col,under=col)=>{quad(a,b,c,d,col);quad(d,c,b,a,under);};
 // A two-sided roof with its ridge along x. sag curves the slope, lift turns
 // the eave corners up, ends raises the ridge tips like the bow of a boat.
 function roof(x,y,h,w,d,rise,col,{sag=0,lift=0,ends=0,taper=0,under=0x7b4a2c,cap}={}){
  const nx=lift||ends?6:1,ny=sag?3:1;
  const at=(i,j,side)=>{
   const u=i/nx*2-1,t=j/ny,z=h+rise*(t-sag*Math.sin(t*Math.PI)*.5)+lift*Math.abs(u)**3*(1-t)**2+ends*Math.abs(u)**2.4*t;
   return point(x+u*w/2*(1-taper*t+(ends?.10*t:0)),y+side*d/2*(1-t),z);
  };
  for(const side of sides)for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){
   const q=[at(i,j,side),at(i+1,j,side),at(i+1,j+1,side),at(i,j+1,side)];
   if(side>0)q.reverse();
   sheet(...q,col,under);
  }
  for(const e of [0,nx]){
   for(let j=0;j<ny;j++){const q=[at(e,j,1),at(e,j+1,1),at(e,j+1,-1),at(e,j,-1)];sheet(...(e?q:q.reverse()),cap??under);}
  }
  return h+rise;
 }
 const dome=(x,y,h,r,col,n=10,squash=1)=>{
  let low=r,z=h;
  for(const a of [.42,.84,1.25,1.571]){const next=Math.max(.012,r*Math.cos(a)),top=h+r*squash*Math.sin(a);round(x,y,z,low,next,top-z,col,n);low=next;z=top;}
  return z;
 };
 const vault=(x,y,h,w,d,r,col,ribs,n=6)=>{
  const at=(i,s)=>{const a=Math.PI*i/n;return point(x+s*w/2,y+d/2*Math.cos(a),h+r*Math.sin(a));};
  for(let i=0;i<n;i++){sheet(at(i,-1),at(i,1),at(i+1,1),at(i+1,-1),col);for(const s of sides)triangleBoth(at(i,s),at(i+1,s),point(x+s*w/2,y,h),col);}
  if(ribs)for(let k=0;k<4;k++){const u=x+(k/3-.5)*(w+.01);for(let i=0;i<n;i++){const a=Math.PI*(i+.5)/n;box(u,y+d/2*Math.cos(a)*1.02,h+r*Math.sin(a)*1.0-.018,.026,.075,.034,ribs);}}
 };
 const triangleBoth=(a,b,c,col)=>{triangle(a,b,c,col);triangle(c,b,a,col);};
 const pillars=(xs,ys,h,l,col,r=.032)=>{for(const x of xs)for(const y of ys)round(x,y,h,r*1.12,r,l,col,7);};
 const window=(x,y,z,w=.12,l=.15,frame=C.beam,face='y',glass=C.glow)=>{
  if(face==='y'){box(x,y,z-.015,w+.04,.022,l+.03,frame);box(x,y+.012,z,w,.02,l,glass);box(x,y+.022,z,.014,.012,l,frame);}
  else{box(x,y,z-.015,.022,w+.04,l+.03,frame);box(x+Math.sign(x)*.012,y,z,.02,w,l,glass);box(x+Math.sign(x)*.022,y,z,.012,.014,l,frame);}
 };
 const door=(x,y,z,w,l,col=C.beam,arch)=>{box(x,y,z,w+.05,.03,l+.03,C.stoneLight);box(x,y+.014,z,w,.025,l,col);if(arch)round(x,y+.004,z+l-.02,w*.56,w*.2,w*.42,col,8);round(x+w*.28,y+.03,z+l*.45,.012,.012,.02,C.gold,5);};
 const steps=(x,y,n,w,col=C.stoneLight,run=.05,rise=.04)=>{for(let i=0;i<n;i++)box(x,y+(n-1-i)*run*.5,0,w,(n-i)*run,(i+1)*rise,col);};
 const plant=(x,y,z,s=1,col=C.leaf)=>{round(x,y,z,.03*s,.055*s,.05*s,col,6);round(x,y,z+.05*s,.055*s,.012*s,.07*s,col===C.leaf?C.leafLight:col,6);};
 const flower=(x,y,z,col=C.red)=>{box(x,y,z,.012,.012,.07,C.leaf);round(x,y,z+.065,.022,.034,.022,col,6);};
 const jar=(x,y,z,s=1,col=0x9a5531)=>{round(x,y,z,.045*s,.075*s,.06*s,col,8);round(x,y,z+.06*s,.075*s,.045*s,.05*s,col,8);round(x,y,z+.11*s,.052*s,.056*s,.018*s,0xc98455,8);};
 const palm=(x,y,h)=>{round(x,y,0,.026,.018,h,0xb9a47c,6);for(let i=0;i<6;i++){const a=i*Math.PI/3;const p=point(x,y,h),q=point(x+.15*Math.cos(a-.22),y+.15*Math.sin(a-.22),h+.045),r=point(x+.20*Math.cos(a),y+.20*Math.sin(a),h-.07),s=point(x+.15*Math.cos(a+.22),y+.15*Math.sin(a+.22),h+.045);sheet(p,q,r,s,C.leaf,C.leafLight);}};
 // A bronze drum with its sun star, the emblem of the early Việt people.
 const drum=(x,y,z,s=1)=>{round(x,y,z,.13*s,.09*s,.07*s,C.bronze,12);round(x,y,z+.07*s,.09*s,.13*s,.09*s,C.bronze,12);round(x,y,z+.16*s,.14*s,.14*s,.018*s,0xa9c49a,12);round(x,y,z+.178*s,.055*s,.02*s,.012*s,C.gold,8);};
 const gear=(x,y,z,r,col=C.gold,face='y')=>{for(let i=0;i<8;i++){const a=i*Math.PI/4,u=r*Math.cos(a),w=r*Math.sin(a);face==='y'?box(x+u,y,z+w-.02,.045,.04,.045,col):box(x,y+u,z+w-.02,.04,.045,.045,col);}for(let i=0;i<4;i++){const a=i*Math.PI/4;const l=r*1.8;face==='y'?box(x,y,z-l/2*Math.abs(Math.sin(a))-.016,Math.max(.05,l*Math.abs(Math.cos(a))),.03,Math.max(.05,l*Math.abs(Math.sin(a))),col):box(x,y,z-l/2*Math.abs(Math.sin(a))-.016,.03,Math.max(.05,l*Math.abs(Math.cos(a))),Math.max(.05,l*Math.abs(Math.sin(a))),col);}};
 const book=(x,y,z,w,d,l,col)=>{box(x,y,z,w,d,l*.16,CLOTH+col);box(x-.012,y,z+l*.16,w-.045,d-.04,l*.68,C.cream);box(x,y,z+l*.84,w,d,l*.16,CLOTH+col);box(x+w/2-.012,y,z,.026,d,l,CLOTH+col);};
 const flag=(x,y,z,l,col=C.red)=>{box(x,y,z,.022,.022,l,C.beam);const a=point(x,y,z+l),b=point(x,y,z+l*.62),c=point(x+.2,y,z+l*.76);triangleBoth(a,b,c,CLOTH+col);};
 const lantern=(x,y,z,col=C.red)=>{box(x,y,z+.09,.008,.008,.05,C.gold);round(x,y,z,.022,.045,.045,LAMP+col,7);round(x,y,z+.045,.045,.022,.045,LAMP+col,7);};
 const crystal=(x,y,z,s=1,col=0x9db6ff)=>{round(x,y,z,.045*s,.062*s,.13*s,LAMP+col,5);round(x,y,z+.13*s,.062*s,.004,.13*s,LAMP+0xd5e4ff,5);};
 const boat=(x,y,z,s=1,col=C.wood)=>{box(x,y,z,.26*s,.11*s,.05*s,col,.4*s,.17*s);box(x,y,z+.05*s,.32*s,.11*s,.012,C.plank);};
 const petals=(x,y,z,r,l,col,n=8,open=.55)=>{for(let i=0;i<n;i++){const a=i*2*Math.PI/n,b=Math.PI/n*.98,p=(q,k,h)=>point(x+q*Math.cos(a+k),y+q*Math.sin(a+k),z+h);sheet(p(r*.5,-b,0),p(r*.5,b,0),p(r,b*.8,l*open),p(r,-b*.8,l*open),col);triangleBoth(p(r,-b*.8,l*open),p(r,b*.8,l*open),p(r*.93,0,l),col);}};
 return {...part,sheet,roof,dome,vault,pillars,window,door,steps,plant,flower,jar,palm,drum,gear,book,flag,lantern,crystal,boat,petals,triangleBoth};
}

const homes={
 1(k,up){ // Nhà sàn mái thuyền
  k.pillars([-.30,0,.30],[-.24,.24],0,.27,C.beam,.036);
  k.box(0,0,.25,.78,.62,.05,C.plank);
  k.box(0,-.04,.30,.62,.44,.24+up,C.bamboo);for(const x of [-.31,-.155,0,.155,.31])k.box(x,.185,.30,.024,.022,.24+up,C.beam);
  k.box(0,.19,.31,.13,.02,.19,C.ink);
  k.roof(0,0,.50+up,.80,.86,.44,C.straw,{ends:.24,sag:.12,cap:C.thatch});
  for(const s of sides)k.box(s*.43,0,1.10+up,.03,.10,.06,C.beam);
  for(let i=0;i<5;i++)k.box(0,.32+.034*i,.23-.05*i,.17,.04,.022,C.beam);
  k.jar(-.17,.12,0);k.jar(.16,-.08,0,.8,0xb87440);
 },
 2(k,up){ // Nhà đất nện nhiều tầng, sân thượng có trống đồng
  k.box(0,0,0,.92,.86,.045,C.mudLight);k.box(0,-.03,.045,.78,.70,.40+up,C.mud,.73,.65);
  for(let i=-3;i<=3;i++){k.box(i*.105,.32,.36+up,.03,.10,.03,C.beam);k.box(.385,i*.09,.36+up,.10,.03,.03,C.beam);}
  k.box(0,-.03,.44+up,.79,.71,.05,C.mudLight);k.box(-.16,-.14,.49+up,.40,.38,.30,C.mud,.37,.35);k.box(-.16,-.14,.79+up,.43,.41,.04,C.mudLight);
  for(const x of [-.35,.35])for(const y of [-.33,.27])k.box(x,y,.49+up,.07,.07,.07,C.mudLight,.03,.03);
  k.door(-.12,.31,.045,.15,.25,C.beam);k.window(.18,.31,.20,.09,.09);k.window(-.05,.045,.60+up,.08,.10);
  k.drum(.20,.10,.49+up,.8);
  for(let i=0;i<6;i++)k.box(.41,.28-.085*i,0,.10,.09,.07*(i+1),C.mudLight);
  k.roof(-.12,.38,.31,.30,.16,.05,C.straw);
 },
 3(k,up){ // Nhà cột, mái chồng diêm
  k.box(0,0,0,.94,.90,.07,C.stoneLight);k.box(0,-.06,.07,.70,.56,.42+up,C.cream);k.box(0,-.06,.07,.72,.58,.10,0xc8553d);
  k.pillars([-.36,-.13,.13,.36],[.32],.07,.40+up,C.white,.034);for(const x of [-.36,-.13,.13,.36])k.box(x,.32,.47+up,.10,.10,.03,C.gold);
  k.roof(0,-.01,.49+up,.98,.94,.24,C.teal+ROOF,{sag:.25,lift:.07,taper:.35});
  k.box(0,-.03,.62+up,.44,.36,.18,C.cream);for(const x of [-.13,0,.13])k.window(x,.155,.66+up,.06,.08,0xc8553d);
  k.roof(0,-.03,.78+up,.64,.56,.24,C.teal+ROOF,{sag:.25,lift:.07,taper:.3});k.box(0,-.03,1.0+up,.42,.05,.04,C.gold);
  k.door(0,.23,.07,.15,.28,0xa8402f);for(const s of sides)k.jar(s*.30,.41,.07,.6,0x3f8d92);
 },
 4(k,up){ // Nhà ba gian hai chái, sân gạch, hàng cau, chum nước
  k.box(0,0,0,.98,.94,.035,0xd49a6b);for(let i=-2;i<=2;i++)k.box(i*.17,.36,.035,.15,.16,.008,i%2?0xc47f55:0xdba878);
  k.box(0,-.10,.035,.90,.62,.07,C.stoneLight);k.box(0,-.14,.105,.78,.46,.30+up,C.plaster);
  k.pillars([-.39,-.14,.14,.39],[.16],.105,.31+up,C.beam,.027);
  for(const x of [-.265,0,.265]){k.box(x,.095,.105,.20,.025,.27+up,C.wood);for(let i=-1;i<=1;i++)k.box(x+i*.055,.112,.12,.036,.014,.22+up,C.plank);}
  k.roof(0,-.08,.40+up,.99,.80,.40,C.tile,{sag:.30,lift:.05,taper:.14,cap:C.plaster});
  k.box(0,-.08,.785+up,.80,.06,.05,C.tileDark);for(const s of sides)k.box(s*.41,-.08,.80+up,.07,.05,.11,C.tileDark,.02,.03);
  k.palm(-.36,.33,.86+up);k.jar(.40,.38,.035,.95);k.lantern(-.14,.20,.27+up);k.lantern(.14,.20,.27+up);
 },
 5(k,up){ // Nhà phố thời công nghiệp: tường vàng, cửa chớp xanh
  k.box(0,0,0,.90,.88,.05,C.stone);k.box(0,-.04,.05,.74,.66,.72+up,C.ochre);k.box(0,-.04,.38,.78,.70,.04,C.white);k.box(0,-.04,.75+up,.82,.74,.05,C.white);
  k.box(0,-.04,.80+up,.76,.68,.24,C.slate,.52,.44);k.box(0,-.04,1.04+up,.54,.46,.03,C.white);
  for(const x of [-.22,.22]){k.window(x,.30,.12,.11,.19,C.white);for(const s of sides)k.box(x+s*.095,.305,.12,.05,.02,.19,0x3f8a63);}
  for(const x of [-.22,0,.22]){k.window(x,.30,.48,.09,.20,C.white);for(const s of sides)k.box(x+s*.08,.305,.48,.045,.02,.20,0x3f8a63);}
  for(const y of [-.22,.10]){k.window(.375,y,.48,.10,.19,C.white,'x');k.window(.375,y,.12,.10,.17,C.white,'x');}
  k.door(0,.30,.05,.13,.24,0x7a3f2a,true);k.box(0,.37,.42,.60,.13,.025,C.white);for(let i=-4;i<=4;i++)k.box(i*.07,.43,.445,.012,.012,.09,C.ink);k.box(0,.43,.53,.60,.02,.016,C.ink);
  k.box(-.24,-.20,.86+up,.12,.12,.34,C.brick);k.box(-.24,-.20,1.2+up,.15,.15,.03,C.stone);for(const x of [-.25,.25])k.flower(x,.40,.445);
 },
 6(k,up){ // Nhà ống nhiều tầng, ban công cây xanh, pin mặt trời
  k.box(0,0,0,.90,.90,.04,0xc9ced0);
  const floors=[[0x4fb0a5,.06],[C.cream,-.03],[0xf08a5d,.05]];
  floors.forEach(([col,x],i)=>{const z=.04+i*.30;k.box(x,-.08,z,.48,.66,.28,col);k.box(x,-.06,z+.28,.54,.74,.025,C.white);k.window(x-.10,.26,z+.06,.15,.17,C.ink,'y',i===1?C.glow:C.cyan);if(i){k.box(x+.02,.33,z+.0,.44,.16,.03,C.white);k.box(x+.02,.405,z+.03,.44,.02,.08,C.glass);for(let n=-1;n<=1;n++)k.plant(x+n*.13,.37,z+.03,.8);}for(const y of [-.25,.02])k.window(x+.245,y,z+.07,.11,.13,C.ink,'x',C.cyan);});
  k.door(.15,.26,.04,.12,.21,C.slate);const top=.965+up;k.box(.05,-.08,.94,.48,.60,.03+up,C.white);
  for(const y of [-.24,.02])k.box(.02,y,top+.05,.36,.20,.02,0x26599c,.36,.20,0);for(const x of [-.12,.14])k.box(x,-.12,top,.02,.02,.06,C.ink);k.round(.20,.12,top,.07,.07,.13,0xb8c4c8,9);
  k.box(-.34,.22,.04,.18,.26,.09,0x5a7185,.14,.2);k.box(-.34,.20,.12,.13,.13,.06,C.cyan,.1,.1);
 },
 7(k,up){ // Tháp vườn treo mở như đoá sen
  k.round(0,0,0,.46,.44,.05,C.white,12);
  for(let i=0;i<3;i++){const z=.05+i*.29,r=.36-.055*i,x=(i%2?1:-1)*.035;k.round(x,0,z,r*.82,r*.82,.21,C.glass,10);for(let n=0;n<5;n++){const a=n*1.256+i*.6;k.box(x+r*.79*Math.cos(a),r*.79*Math.sin(a),z+.02,.05,.05,.16,C.cyan);}k.round(x,0,z+.21,r,r*1.08,.05,C.white,12);for(let n=0;n<8;n++){const a=n*Math.PI/4+i*.4;k.plant(x+r*.94*Math.cos(a),r*.94*Math.sin(a),z+.255,.95);}}
  k.petals(-.03,0,.93+up*.5,.26,.26,0xffb3c6,8);k.round(-.03,0,.94+up*.5,.09,.05,.13,C.glow,8);k.door(0,.29,.05,.13,.19,0x6a7fd2,true);
 }
};
const fields={
 1(k){k.box(0,0,0,.92,.90,.04,C.soil);for(let r=0;r<4;r++)for(let i=0;i<5;i++)k.box(-.33+i*.165,-.31+r*.19,.04,.05,.05,.17+.02*((i+r)%2),C.leafLight,.015,.015);for(let i=0;i<5;i++)for(const s of sides)k.box(-.42+i*.21,s*.44,0,.024,.024,.17,C.bamboo);for(const s of sides)k.box(0,s*.44,.11,.88,.016,.02,C.bamboo);k.box(.02,-.02,.04,.028,.028,.46,C.beam);k.box(.02,-.02,.33,.40,.03,.03,C.beam);k.box(.02,-.02,.22,.17,.09,.17,CLOTH+C.red,.12,.08);k.round(.02,-.02,.43,.05,.055,.08,C.cream,7);k.round(.02,-.02,.49,.14,.01,.09,C.straw,10);},
 2(k){k.box(0,0,0,.94,.92,.05,C.mudLight);k.box(0,0,.05,.10,.88,.006,C.water);k.box(0,.0,.05,.88,.10,.007,C.water);for(const x of sides)for(const y of sides){k.box(x*.245,y*.245,.05,.32,.32,.035,C.soil);for(let i=0;i<4;i++)k.plant(x*.245+(i%2-.5)*.15,y*.245+((i>>1)-.5)*.15,.08,1.15);}for(const s of sides)k.box(-.34+s*.04,.42,.05,.03,.03,.42,C.beam,.03,.03,0);k.box(-.19,.42,.45,.56,.03,.03,C.plank);k.round(-.05,.42,.20,.045,.065,.08,C.bronze,8);k.box(-.05,.42,.28,.008,.008,.18,C.cream);k.round(-.45,.42,.38,.05,.04,.10,C.stone,6);},
 3(k){k.box(0,0,0,.94,.90,.06,C.stoneLight);for(let i=0;i<3;i++){const y=.27-i*.27,h=.07+i*.13;k.box(0,y,0,.88,.24,h,C.stone);k.box(0,y,h,.80,.17,.02,C.soil);for(let n=-2;n<=2;n++)i===1?k.flower(n*.16,y,h+.02,n%2?C.gold:C.red):k.plant(n*.16,y,h+.02,1.2);}k.pillars([-.38,.38],[-.30,.0],.2,.44,C.white,.028);for(const x of [-.38,.38])k.box(x,-.15,.64,.05,.46,.04,C.beam);for(let i=0;i<5;i++)k.box(0,-.33+i*.09,.68,.92,.028,.025,C.plank);for(let i=0;i<4;i++)k.plant(-.27+i*.18,-.2,.70,1.1);},
 4(k){k.box(0,0,0,.94,.92,.04,C.soil);for(const x of [-.32,-.12]){k.box(x,.0,.04,.14,.80,.05,SOIL+0x6f4527,.10,.76);for(let i=0;i<5;i++)k.plant(x,-.32+i*.16,.09,1.25);}k.pillars([.09,.42],[-.36,.0,.36],.04,.50,C.bamboo,.018);for(let i=0;i<5;i++)k.box(.255,-.36+i*.18,.54,.40,.022,.022,C.bamboo);for(let i=0;i<3;i++)k.box(.12+i*.135,0,.56,.02,.80,.02,C.bamboo);for(let i=0;i<6;i++)k.box(.14+(i%2)*.22,-.30+(i>>1)*.30,.58,.18,.20,.035,i%2?C.leaf:C.leafLight);for(let i=0;i<4;i++){const y=-.27+i*.18,x=.15+(i%2)*.2;k.round(x,y,.36,.045,.03,.06,0xb9d66b,7);k.round(x,y,.42,.03,.02,.10,0xb9d66b,7);}k.jar(-.40,.40,.04,.7);},
 5(k){k.box(0,0,0,.94,.92,.05,C.soil);for(const x of [-.30,0])for(const y of [-.28,.02,.32]){k.round(x,y,.05,.026,.02,.15,C.beam,6);k.round(x,y,.18,.09,.12,.10,C.leaf,8);k.round(x,y,.28,.12,.03,.12,C.leafLight,8);for(let i=0;i<3;i++)k.round(x+.10*Math.cos(i*2.1),y+.10*Math.sin(i*2.1),.24,.022,.022,.035,0xf4722b,6);}for(const a of sides)for(const b of sides)k.box(.30+a*.08,-.18+b*.08,.05,.026,.026,.72,C.slate,.022,.022);k.box(.30,-.18,.40,.15,.15,.018,C.slate);for(let i=0;i<8;i++){const a=i*Math.PI/4;k.box(.30+.10*Math.cos(a),-.10,.80+.12*Math.sin(a)-.05,.05,.014,.12,i%2?C.white:C.red);}k.round(.30,-.13,.79,.03,.03,.05,C.gold,6);k.round(.30,.24,.05,.11,.11,.10,C.stone,9);k.round(.30,.24,.15,.09,.09,.004,C.water,9);},
 6(k){k.box(0,0,0,.94,.92,.04,0xc9ced0);for(let i=0;i<4;i++){const y=-.33+i*.22,z=.05+(3-i)*.08;for(const x of [-.36,.36])k.box(x,y,.04,.03,.03,z,C.slate);k.box(0,y,z+.03,.84,.15,.06,C.white);for(let n=0;n<6;n++)k.plant(-.33+n*.132,y,z+.09,1.05);}k.box(0,-.44,.04,.03,.03,.60,C.slate);k.box(0,-.24,.63,.70,.03,.03,C.slate);for(let i=0;i<4;i++)for(let n=1;n<3;n++)k.box(-.27+i*.18,-.24,.63-n*.07,.012,.012,.04,C.cyan);},
 7(k){k.round(0,0,0,.44,.40,.05,C.white,12);k.round(0,0,.05,.07,.05,.80,C.white,8);for(let i=0;i<4;i++){const a=i*1.75,z=.14+i*.17,x=.23*Math.cos(a),y=.23*Math.sin(a);k.round(x,y,z,.10,.20,.06,C.white,10);k.round(x,y,z+.06,.17,.17,.012,C.soil,10);for(let n=0;n<5;n++)k.plant(x+.10*Math.cos(n*1.256),y+.10*Math.sin(n*1.256),z+.07,1.1);}k.petals(0,0,.82,.17,.17,0xffd1a6,7);k.round(0,0,.84,.05,.03,.08,C.cyan,7);}
};
const squares={
 1(k){ // Kho giống chung
  k.box(0,0,0,.92,.90,.04,0xe0b877);k.pillars([-.22,.22],[-.20,.20],.04,.26,C.beam,.04);for(const x of [-.22,.22])for(const y of [-.20,.20])k.round(x,y,.25,.075,.075,.02,C.stone,8);k.box(0,0,.28,.60,.56,.04,C.plank);k.round(0,0,.32,.24,.27,.28,C.bamboo,10);for(let i=0;i<3;i++)k.round(0,0,.36+i*.09,.275,.275,.018,C.beam,10);k.round(0,0,.58,.38,.02,.36,C.straw,12);k.box(0,.27,.40,.12,.03,.14,C.ink);k.jar(-.36,.34,.04,.9);k.jar(.36,.34,.04,.8,0xb87440);k.jar(.38,-.34,.04,1,0x8d4a2c);},
 2(k){for(let i=0;i<4;i++)k.box(0,-.04,i*.09,.94-i*.19,.90-i*.19,.09,i%2?C.mudLight:C.mud);for(let i=0;i<4;i++)k.box(0,.44-.09*i,0,.18,.08,.09*(i+1),C.cream);k.drum(0,-.04,.36,1.25);for(const x of sides){k.round(x*.40,.40,0,.035,.025,.40,C.bronze,7);k.round(x*.40,.40,.40,.05,.07,.05,C.bronze,8);k.round(x*.40,.40,.45,.05,.005,.13,C.glow,7);}},
 3(k){k.round(0,-.02,0,.47,.47,.04,C.stoneLight,14);for(let i=0;i<3;i++)for(let n=0;n<7;n++){const a=Math.PI*(1.02+n*.16),r=.24+i*.09;k.box(r*Math.cos(a),r*Math.sin(a)-.02,0,.12,.12,.09+i*.085,i%2?C.stone:C.stoneLight);}k.round(0,.12,.04,.17,.17,.05,0xc8553d,12);for(const x of [-.36,.36])k.round(x,.22,.04,.034,.03,.50,C.white,8);k.box(0,.22,.54,.84,.07,.05,C.white);k.box(0,.22,.59,.86,.09,.025,C.gold);k.box(0,.22,.44,.66,.015,.10,CLOTH+C.red,.66,.015);},
 4(k){ // Giếng làng dưới bóng đa
  k.box(0,0,0,.94,.92,.04,0xcf9465);for(let i=0;i<9;i++)k.box((i%3-1)*.30,(Math.floor(i/3)-1)*.30,.04,.27,.27,.008,i%2?0xc07c50:0xdca97a);
  k.round(-.20,-.20,.04,.13,.08,.30,C.beam,8);for(let i=0;i<5;i++)k.box(-.20+.13*Math.cos(i*1.256),-.20+.13*Math.sin(i*1.256),.04,.025,.025,.36,C.wood);for(const [x,y,z,r] of [[-.20,-.20,.36,.27],[-.05,-.27,.44,.19],[-.28,-.08,.46,.19]]){k.round(x,y,z,r*.8,r,.13,C.leaf,9);k.round(x,y,z+.13,r,r*.35,.17,C.leafLight,9);}
  k.round(.20,.16,.04,.18,.17,.12,C.stoneLight,12);k.round(.20,.16,.155,.13,.13,.006,C.water,12);for(const s of sides)k.box(.20+s*.17,.16,.04,.03,.03,.44,C.beam);k.box(.20,.16,.46,.42,.03,.03,C.beam);k.roof(.20,.16,.48,.46,.30,.12,C.tile,{lift:.03,sag:.2});k.round(.20,.16,.26,.035,.045,.06,C.wood,7);k.box(.20,.16,.32,.008,.008,.15,C.cream);k.box(-.22,.34,.04,.34,.10,.09,C.stone);},
 5(k){k.round(0,0,0,.46,.44,.06,C.stone,8);k.round(0,0,.06,.36,.36,.06,C.brick,8);k.round(0,0,.12,.34,.34,.012,C.plank,8);for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;k.round(.31*Math.cos(a),.31*Math.sin(a),.13,.018,.018,.40,C.white,6);if(i!==1)k.box(.29*Math.cos(a+.39),.29*Math.sin(a+.39),.13,.05,.05,.09,C.white);}k.round(0,0,.53,.42,.40,.04,C.white,8);k.round(0,0,.57,.41,.10,.20,0x3f8a63,8);k.round(0,0,.77,.10,.09,.08,C.white,8);k.round(0,0,.85,.13,.01,.13,0x3f8a63,8);k.gear(.40,.36,.12,.08,C.bronze);k.steps(0,.38,3,.2,C.stoneLight,.04,.035);k.round(0,0,.14,.05,.04,.12,C.gold,8);},
 6(k){k.box(0,0,0,.94,.92,.04,0xd7dbdc);k.round(0,-.02,.04,.36,.36,.06,C.white,14);k.round(0,-.02,.10,.32,.32,.006,C.water,14);for(let i=0;i<7;i++){const a=i*.9,h=.16+.05*(i%3);k.box(.19*Math.cos(a),.19*Math.sin(a)-.02,.10,.02,.02,h,C.cyan,.05,.05);}k.round(0,-.02,.10,.05,.03,.42,C.white,8);k.petals(0,-.02,.50,.13,.13,LAMP+0xffa9c4,7);k.box(-.37,-.38,.04,.03,.03,.60,C.slate);k.box(.37,-.38,.04,.03,.03,.60,C.slate);k.box(0,-.38,.36,.80,.05,.34,C.ink);k.box(0,-.352,.39,.74,.012,.28,LAMP+0x3c7fb8);k.box(-.14,-.34,.44,.16,.01,.16,C.glow);k.box(.14,-.34,.44,.20,.01,.05,0xffffff);k.box(.14,-.34,.53,.20,.01,.05,0xffffff);},
 7(k){k.round(0,0,0,.46,.44,.05,C.white,14);k.round(0,0,.05,.36,.36,.012,LAMP+0x9b8cf0,14);k.round(0,0,.06,.27,.27,.012,C.white,14);k.petals(0,0,.10,.34,.30,LAMP+0xff9fc0,9,.4);k.petals(0,0,.14,.22,.36,LAMP+0xffd0de,7,.5);k.round(0,0,.20,.08,.08,.14,C.glow,9);k.round(0,0,.34,.08,.02,.08,C.glow,9);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;k.round(.40*Math.cos(a),.40*Math.sin(a),.05,.03,.02,.34,C.white,6);k.round(.40*Math.cos(a),.40*Math.sin(a),.39,.035,.035,.05,C.cyan,7);}}
};
const schools={
 1(k,up){ // Nhà truyền nghề, hiên mở
  k.box(0,0,0,.94,.90,.06,0xd6a566);k.pillars([-.38,-.13,.13,.38],[-.28,.28],.06,.42+up,C.beam,.03);k.box(0,-.28,.06,.76,.03,.36+up,C.bamboo);
  k.roof(0,0,.46+up,.98,.90,.38,C.thatch,{ends:.12,sag:.1,cap:C.straw});k.box(0,0,.82+up,.86,.07,.05,C.beam);
  for(const x of [-.24,.0]){k.box(x-.07,.05,.06,.03,.03,.30,C.wood);k.box(x+.07,.05,.06,.03,.03,.30,C.wood);k.box(x,.05,.33,.18,.03,.03,C.wood);k.box(x,.05,.13,.13,.02,.20,CLOTH+(x?C.red:C.blue));}k.jar(.27,.16,.06,1.05,0xc56b41);k.jar(.30,-.04,.06,.8);k.box(-.10,.36,.06,.44,.10,.05,C.plank);},
 2(k,up){k.box(0,0,0,.94,.90,.06,C.mudLight);k.box(-.08,-.08,.06,.66,.60,.52+up,C.mud,.58,.52);k.box(-.08,-.08,.58+up,.64,.58,.05,C.mudLight);for(let i=-2;i<=2;i++)k.box(-.08+i*.13,.205,.58+up,.07,.05,.11,C.mudLight,.03,.05);k.door(-.20,.23,.06,.14,.26);
  k.box(.18,.30,.06,.34,.07,.50,0xd98d58,.31,.07);k.round(.18,.30,.54,.155,.10,.05,0xd98d58,10);for(let r=0;r<4;r++)for(let i=0;i<4;i++)if((r*3+i)%5)k.box(.07+i*.072,.342,.14+r*.09,.034,.012,.03,0x7d4529,.018,.012);for(const x of [.38,.30])k.jar(x,-.12+(x-.3)*2,.06,.75,C.bronze);k.drum(-.10,-.10,.63+up,.8);},
 3(k,up){k.steps(0,.40,3,.80,C.white,.05,.035);k.box(0,-.05,0,.90,.80,.105,C.white);k.box(0,-.14,.105,.60,.46,.40+up,C.cream);k.pillars([-.38,-.19,0,.19,.38],[.28],.105,.42+up,C.white,.036);k.pillars([-.38,.38],[-.36,-.15,.07],.105,.42+up,C.white,.036);k.box(0,-.05,.525+up,.92,.82,.06,C.white);k.box(0,.36,.54+up,.86,.02,.03,C.blue);
  // A stone gable faces the street.
  const p=(x,y,z)=>k.point(x,y,z+up),a=p(-.47,.37,.585),b=p(.47,.37,.585),c=p(0,.37,.83),d=p(-.47,-.47,.585),e=p(.47,-.47,.585),f=p(0,-.47,.83);k.triangleBoth(a,b,c,C.white);k.triangleBoth(d,e,f,C.white);k.sheet(c,f,e,b,ROOF+0xd8694a,C.stone);k.sheet(d,a,c,f,ROOF+0xd8694a,C.stone);k.round(0,.385,.64+up,.06,.06,.012,C.gold,8);k.book(0,.40,.67+up,.16,.02,.05,C.blue);k.door(0,.10,.105,.16,.30,0x35648f);},
 4(k,up){ // Gác văn: cổng vuông, cửa sổ tròn như mặt trời
  k.box(0,0,0,.94,.92,.05,0xcf9465);k.box(0,-.02,.05,.76,.72,.05,C.stoneLight);for(const x of sides)for(const y of sides){k.box(x*.27,y*.25-.02,.10,.13,.13,.34,C.brick);k.box(x*.27,y*.25-.02,.42,.16,.16,.03,C.stoneLight);}k.box(0,-.02,.45,.74,.70,.05,C.plank);for(let i=-3;i<=3;i++){k.box(i*.11,.32,.50,.02,.02,.09,C.red);k.box(.36,i*.10-.02,.50,.02,.02,.09,C.red);}k.box(0,.32,.59,.74,.02,.02,C.gold);k.box(.36,-.02,.59,.02,.70,.02,C.gold);
  k.box(0,-.02,.50,.50,.46,.26+up,0xb8382c);for(const x of sides)k.box(x*.25,.21,.50,.045,.045,.27+up,C.gold);
  for(let i=0;i<10;i++){const a=i*Math.PI/5;k.box(.11*Math.cos(a),.225,.62+up/2+.085*Math.sin(a),.02,.018,.03,C.gold);k.box(.262,-.02+.11*Math.cos(a),.62+up/2+.085*Math.sin(a),.018,.02,.03,C.gold);}k.box(0,.215,.575+up/2,.13,.02,.10,C.glow);k.box(.255,-.02,.575+up/2,.02,.13,.10,C.glow);
  k.roof(0,-.02,.75+up,.92,.86,.14,C.tile,{lift:.09,sag:.25,taper:.45});k.box(0,-.02,.85+up,.44,.36,.10,0xb8382c);k.roof(0,-.02,.93+up,.68,.62,.23,C.tile,{lift:.09,sag:.25,taper:.35});k.box(0,-.02,1.15+up,.40,.05,.045,C.gold);k.lantern(0,.10,.28);for(const x of [-.40,.40])k.book(x,.38,.05,.10,.12,.05,x>0?C.blue:C.red);},
 5(k,up){k.box(0,0,0,.94,.92,.04,0xc8a27c);k.box(0,-.12,.04,.90,.54,.44+up,C.ochre);k.box(0,-.12,.04,.92,.56,.07,C.brick);for(const x of [-.34,-.18,.18,.34]){k.window(x,.155,.18,.09,.20,C.white);k.round(x,.16,.38,.055,.02,.045,C.white,8);}for(const y of [-.28,-.04])k.window(.455,y,.18,.12,.20,C.white,'x');k.roof(0,-.12,.48+up,.98,.66,.24,C.tile,{cap:C.ochre});k.box(0,.06,.04,.24,.28,.62+up,C.cream);k.box(0,.06,.66+up,.28,.32,.04,C.white);k.box(0,.06,.70+up,.20,.20,.17,C.cream);k.box(0,.06,.72+up,.10,.26,.11,C.ink);k.round(0,.06,.74+up,.05,.03,.08,C.gold,8);k.box(0,.06,.87+up,.25,.25,.16,C.tile,.02,.02);k.round(0,.208,.50+up,.055,.055,.012,C.white,10);k.box(0,.215,.50+up,.012,.016,.045,C.ink);k.door(0,.205,.04,.13,.26,0x3f8a63,true);k.flag(-.40,.36,.04,.52);},
 6(k,up){ // Mái nhà là một cuốn sách đang mở
  k.box(0,0,0,.94,.92,.04,0xd7dbdc);k.box(0,-.06,.04,.80,.66,.42+up,C.glass);for(let i=0;i<5;i++)k.box(-.36+i*.18,.275,.04,.05,.03,.42+up,[C.red,C.gold,C.teal,C.blue,C.plum][i]);for(let i=0;i<4;i++)k.box(.405,-.31+i*.17,.04,.03,.05,.42+up,[C.gold,C.teal,C.blue,C.red][i]);k.box(0,-.06,.24,.82,.68,.02,C.white);
  for(const s of sides){const p=(u,y,z)=>k.point(s*u,y,z+up);const q=[[0,.36,.52],[.24,.36,.66],[.48,.36,.62]],r=q.map(([u,,z])=>[u,-.46,z]);for(let i=0;i<2;i++){const f=[p(...q[i]),p(...q[i+1]),p(...r[i+1]),p(...r[i])];k.sheet(...f,C.white,0xd9b35c);const g=f.map(([x,y,z])=>[x,y,z-.05]);k.sheet(...g,CLOTH+C.blue);k.sheet(f[0],f[1],g[1],g[0],C.cream);if(i)k.sheet(f[1],f[2],g[2],g[1],C.cream);}for(let n=0;n<4;n++)k.box(s*.24,.22-n*.16,.67+up,.26,.028,.012,0x8aa4b8);}
  k.box(0,-.05,.50+up,.05,.84,.06,CLOTH+C.blue);k.door(0,.28,.04,.16,.24,C.slate);k.box(.05,.33,.56+up,.03,.05,.14,CLOTH+C.red);},
 7(k,up){k.round(0,0,0,.46,.43,.05,C.white,12);k.round(0,0,.05,.32,.34,.30+up,C.glass,12);for(let i=0;i<8;i++){const a=i*Math.PI/4;k.box(.33*Math.cos(a),.33*Math.sin(a),.05,.05,.05,.30+up,C.white);}k.round(0,0,.35+up,.40,.42,.05,C.white,12);k.round(0,0,.40+up,.22,.24,.10,LAMP+0x4f8fd8,12);k.dome(0,0,.50+up,.24,LAMP+0x4f8fd8,12);for(const [a,z] of [[.4,.56],[1.9,.60],[3.6,.54],[5.1,.61]])k.round(.20*Math.cos(a),.20*Math.sin(a),z+up,.07,.05,.05,C.leafLight,6);
  for(let i=0;i<14;i++){const a=i*2*Math.PI/14;k.box(.38*Math.cos(a),.38*Math.sin(a),.56+up+.13*Math.cos(a+.6),.09,.09,.025,C.gold);}k.round(.33,-.12,.72+up,.035,.035,.06,C.cream,8);k.door(0,.33,.05,.14,.21,0x6a7fd2,true);}
};
const libraries={
 5(k,up){k.steps(0,.42,3,.42,C.stoneLight,.045,.035);k.box(0,-.05,0,.90,.80,.10,C.stoneLight);k.box(0,-.08,.10,.80,.62,.42+up,C.brick);for(const x of [-.31,-.16,.16,.31]){k.box(x,.235,.10,.035,.03,.42+up,C.cream);}for(const x of [-.235,.235])k.window(x,.235,.18,.10,.26,C.cream);for(const y of [-.25,.05])k.window(.405,y,.18,.14,.26,C.cream,'x');k.box(0,-.08,.52+up,.86,.68,.05,C.cream);k.round(0,-.08,.57+up,.25,.25,.12,C.cream,10);for(let i=0;i<8;i++)k.box(.25*Math.cos(i*.785),-.08+.25*Math.sin(i*.785),.58+up,.05,.05,.09,C.glow);k.dome(0,-.08,.69+up,.26,ROOF+0x3f8d7c,10,.8);k.round(0,-.08,.89+up,.03,.004,.14,C.gold,6);k.pillars([-.13,.13],[.33],.10,.34,C.cream,.03);k.box(0,.30,.44,.36,.16,.04,C.cream);k.door(0,.235,.10,.15,.28,0x35506f,true);for(const s of sides)k.book(s*.34,.40,.0,.14,.10,.05,s>0?C.plum:C.teal);},
 6(k,up){ // Chồng sách khổng lồ, mỗi tầng là một cuốn
  k.box(0,0,0,.94,.92,.04,0xd7dbdc);const cols=[C.teal,C.red,C.gold,C.plum];let z=.04;for(let i=0;i<4;i++){const l=.20+(i===3?up:0);k.book((i%2?.03:-.03),(i%2?-.04:.02),z,.80-.05*i,.72-.05*i,l,cols[i]);for(let n=-1;n<=1;n++)k.box(-.03+n*.19,(i%2?-.04:.02)+(.36-.025*i)-.015,z+.05,.10,.022,.10,C.glow);z+=l;}k.box(-.16,.34,.20,.08,.03,.64,CLOTH+C.red);k.box(.05,.02,z,.36,.04,.02,C.ink);k.round(-.06,.02,z,.09,.09,.03,C.ink,9);k.round(.16,.02,z,.09,.09,.03,C.ink,9);k.door(.10,.385,.04,.14,.18,C.slate);},
 7(k,up){k.round(0,0,0,.46,.44,.05,C.white,12);k.round(0,0,.05,.10,.07,1.0+up,C.cyan,8);const cols=[C.teal,C.red,C.gold,C.plum,C.blue,0xf08a5d,C.leafLight,C.red,C.teal];for(let i=0;i<9;i++){const a=i*.95,z=.12+i*.105;k.box(.22*Math.cos(a),.22*Math.sin(a),z,.24,.24,.035,C.white);k.box(.22*Math.cos(a),.22*Math.sin(a),z+.035,.20,.20,.055,CLOTH+cols[i]);}k.petals(0,0,1.05+up,.17,.12,C.white,6);k.door(0,.40,.05,.12,.16,0x6a7fd2,true);}
};
const markets={
 5(k,up){ // Nhà lồng chợ có tháp đồng hồ
  k.box(0,0,0,.94,.92,.05,0xc8a27c);k.box(0,-.12,.05,.88,.56,.34+up,C.cream);k.roof(0,-.12,.39+up,.98,.72,.22,C.tile,{cap:C.cream});for(const s of sides){k.round(s*.28,.165,.05,.09,.09,.18,C.ink,10);k.round(s*.28,.165,.23,.09,.04,.07,C.ink,10);}k.box(0,.10,.05,.28,.26,.70+up,C.cream);k.box(0,.10,.75+up,.32,.30,.04,C.white);k.box(0,.10,.79+up,.30,.28,.20,C.tile,.04,.04);k.round(0,.10,.99+up,.012,.012,.12,C.gold,5);
  for(const f of [0,1]){if(f)k.round(0,.235,.56+up,.075,.075,.012,C.white,12);else k.box(.145,.10,.53+up,.014,.13,.13,C.white);}k.box(0,.244,.60+up,.012,.014,.055,C.ink);k.box(.02,.244,.60+up,.045,.014,.012,C.ink);k.door(0,.23,.05,.14,.26,C.ink,true);
  for(const [x,c] of [[-.33,C.red],[.33,C.teal]]){for(let i=-1;i<=1;i++)k.box(x+i*.075,.37,.27,.075,.18,.03,CLOTH+(i%2?C.white:c),.075,.18);for(const s of sides)k.box(x+s*.10,.44,.05,.016,.016,.23,C.beam);k.box(x,.38,.05,.22,.12,.10,C.wood);for(let i=-1;i<=1;i++)k.round(x+i*.065,.38,.15,.03,.03,.045,[C.gold,0xf4722b,C.leafLight][i+1],6);}},
 6(k,up){k.box(0,0,0,.94,.92,.04,0xd7dbdc);const cols=[[C.red,-.24,-.22],[C.gold,.22,-.24],[C.teal,-.22,.20],[0xf08a5d,.24,.18]];cols.forEach(([c,x,y],i)=>{const h=.36+.10*((i+1)%2)+up;for(const a of sides)for(const b of sides)k.box(x+a*.17,y+b*.17,.04,.02,.02,h,C.white);k.box(x,y,h+.02,.44,.44,.05,C.white);k.box(x,y,h+.07,.44,.44,.22,CLOTH+c,.04,.04);k.round(x,y,h+.28,.014,.004,.10,C.gold,5);k.box(x,y,.04,.24,.18,.12,C.plank);for(let n=0;n<4;n++)k.round(x-.08+n*.053,y+.02,.16,.03,.03,.05,[C.red,C.gold,C.leafLight,0xf4722b][(n+i)%4],6);});k.box(0,.42,.04,.03,.03,.44,C.slate);k.box(0,.42,.44,.30,.04,.14,C.ink);k.box(0,.445,.47,.24,.01,.08,LAMP+0xff7ab0);},
 7(k,up){k.round(0,0,0,.46,.44,.05,C.white,12);for(let i=0;i<6;i++){const a=i*Math.PI/3,x=.30*Math.cos(a),y=.30*Math.sin(a);k.round(x,y,.05,.09,.07,.12,C.white,8);k.round(x,y,.17,.06,.08,.05,[C.red,C.gold,C.leafLight,0xf4722b,C.plum,C.teal][i],7);k.round(x,y,.42+up*.5,.13,.03,.09,CLOTH+[C.red,C.gold,C.teal,0xf08a5d,C.plum,C.blue][i],8);k.box(x,y,.05,.016,.016,.38+up*.5,C.white);}k.round(0,0,.05,.08,.05,.72+up,C.white,8);for(let i=0;i<12;i++){const a=i*Math.PI/6;k.box(.28*Math.cos(a),.28*Math.sin(a),.70+up,.10,.10,.03,i%2?C.cyan:C.white);}for(const a of [.5,3.4]){k.box(.24*Math.cos(a),.24*Math.sin(a),.84+up,.12,.08,.05,C.slate);k.box(.24*Math.cos(a),.24*Math.sin(a),.75+up,.07,.07,.06,C.plank);}}
};
const workshops={
 5(k,up){ // Xưởng gạch mái răng cưa, ống khói tròn
  k.box(0,0,0,.94,.92,.04,C.stone);k.box(-.06,-.02,.04,.76,.74,.36+up,C.brick);for(let i=0;i<3;i++){const x=-.31+i*.253,p=(a,y,z)=>k.point(a,y,z+up),a=p(x-.125,.36,.40),b=p(x+.125,.36,.40),c=p(x+.125,.36,.62),d=p(x-.125,-.40,.40),e=p(x+.125,-.40,.40),f=p(x+.125,-.40,.62);k.triangleBoth(a,b,c,C.brick);k.triangleBoth(d,e,f,C.brick);k.sheet(a,c,f,d,ROOF+C.slate);k.sheet(b,e,f,c,C.cyan);}
  k.round(.36,-.30,.0,.095,.06,1.05+up,C.brick,10);k.round(.36,-.30,1.05+up,.075,.075,.05,C.cream,10);k.round(.36,-.30,.60,.085,.08,.04,C.cream,10);k.gear(-.26,.375,.27,.095);k.door(.05,.355,.04,.22,.26,C.slate);for(let i=0;i<4;i++)k.box(.05,.375,.08+i*.055,.20,.012,.012,C.stone);k.box(.37,.22,.04,.16,.18,.11,C.wood);k.box(.37,.22,.15,.12,.12,.08,C.plank);},
 6(k,up){k.box(0,0,0,.94,.92,.04,0xc9ced0);k.box(-.10,-.10,.04,.68,.62,.40+up,C.white);k.vault(-.10,-.10,.44+up,.70,.66,.16,C.slate,C.gold);k.box(-.10,.215,.08,.54,.02,.26,C.cyan);k.gear(-.28,.235,.24,.09,0xf08a5d);k.gear(-.10,.235,.17,.065,C.teal);k.round(.33,.26,.04,.10,.09,.07,C.gold,10);k.box(.33,.26,.10,.07,.07,.30,C.gold,.055,.055);k.round(.33,.26,.39,.05,.05,.06,C.slate,8);k.box(.24,.26,.42,.26,.055,.055,C.gold);k.box(.13,.26,.28,.04,.04,.15,C.slate);for(const s of sides)k.box(.13+s*.035,.26,.22,.018,.03,.07,C.slate);k.box(.13,.34,.04,.14,.14,.12,C.plank);k.box(.34,-.30,.04,.14,.24,.10,C.wood);},
 7(k,up){k.round(0,0,0,.46,.44,.05,C.white,12);for(const x of sides)for(const y of sides)k.box(x*.32,y*.30,.05,.05,.05,.74+up,C.slate);for(const y of sides)k.box(0,y*.30,.79+up,.70,.05,.05,C.slate);k.box(.08,0,.79+up,.09,.66,.06,C.gold);k.box(.08,.06,.60+up,.08,.08,.20,C.white,.10,.10);k.round(.08,.06,.54+up,.012,.03,.06,C.cyan,7);for(let i=0;i<5;i++)k.round(0,.04,.05+i*.065,.23-.022*i,.23-.022*i,.05,i%2?C.cyan:0x9aa7ff,9);k.gear(-.36,.36,.17,.08,0xf08a5d);}
};
const docks={
 deck(k,col=C.plank){for(let i=-3;i<=3;i++)k.box(i*.137,0,.06,.128,.90,.05,i%2?col:C.wood);for(const x of [-.42,.42])for(const y of [-.40,0,.40])k.round(x,y,0,.045,.04,.22,C.beam,7);},
 5(k){docks.deck(k);k.box(-.22,-.22,.11,.38,.36,.24,C.brick);k.roof(-.22,-.22,.35,.46,.46,.16,C.tile,{cap:C.brick});k.door(-.22,-.04,.11,.16,.17,C.wood);k.box(.24,-.22,.11,.05,.05,.62,C.beam);k.box(.24,.0,.70,.045,.48,.045,C.beam);k.box(.24,.20,.40,.01,.01,.30,C.ink);k.box(.24,.20,.30,.13,.13,.11,C.plank);k.boat(-.12,.31,.0,1.05);k.round(.28,.36,.11,.06,.06,.12,C.wood,8);k.round(.38,.26,.11,.06,.06,.12,0xb87440,8);},
 6(k){docks.deck(k,0xc9ced0);const cs=[C.red,C.teal,C.gold,C.blue];for(let i=0;i<4;i++)k.box(-.24,-.29+(i%2)*.21,.11+(i>>1)*.17,.38,.18,.165,cs[i]);for(const x of [.10,.40])k.box(x,-.10,.11,.045,.045,.72,C.gold);k.box(.25,-.10,.80,.36,.06,.06,C.gold);k.box(.25,.12,.86,.06,.66,.05,C.gold);k.box(.25,.32,.50,.012,.012,.36,C.ink);k.box(.25,.32,.38,.20,.12,.12,0xf08a5d);k.boat(-.16,.31,0,1.15,C.white);k.box(-.20,.31,.06,.13,.11,.11,C.cyan);},
 7(k){docks.deck(k,C.white);k.round(0,-.04,.11,.34,.34,.03,C.slate,14);k.round(0,-.04,.14,.27,.27,.008,LAMP+0x6fe6c0,14);k.round(0,-.04,.147,.21,.21,.006,C.slate,14);k.box(0,-.04,.30,.44,.20,.09,C.white,.30,.13);k.box(.04,-.04,.38,.18,.13,.08,C.cyan,.10,.08);for(const x of sides)for(const y of sides)k.round(x*.22,-.04+y*.15,.26,.06,.05,.035,C.gold,8);for(const x of sides){k.round(x*.40,.40,.11,.02,.02,.32,C.white,6);k.round(x*.40,.40,.43,.04,.04,.05,C.cyan,7);}}
};
const halls={
 6(k,up){ // Nhà đón khách đội chiếc nón lá
  k.round(0,0,0,.47,.46,.05,C.stoneLight,14);k.round(0,0,.05,.31,.31,.30+up,C.glass,12);for(let i=0;i<10;i++){const a=i*Math.PI/5;k.round(.36*Math.cos(a),.36*Math.sin(a),.05,.02,.02,.33+up,C.bamboo,6);}k.round(0,0,.36+up,.49,.47,.02,C.beam,16);k.round(0,0,.38+up,.485,.33,.14,0xf5dfa4,16);k.round(0,0,.52+up,.33,.17,.15,0xefd38c,16);k.round(0,0,.67+up,.17,.012,.16,0xf5dfa4,16);for(let i=0;i<3;i++)k.round(0,0,.43+i*.115+up,.44-i*.13,.43-i*.13,.012,0xc99a4c,16);k.box(0,.32,.05,.20,.05,.24,CLOTH+C.red);for(const s of sides){k.lantern(s*.26,.36,.20);k.flag(s*.40,.36,.02,.30,s>0?C.gold:C.red);}},
 7(k,up){k.round(0,0,0,.47,.45,.05,C.white,14);k.round(0,0,.05,.24,.26,.26+up,C.glass,10);k.petals(0,0,.22+up,.47,.40,0xffa7c1,9,.45);k.petals(0,0,.28+up,.33,.50,0xffc9d8,8,.5);k.round(0,0,.40+up,.13,.15,.10,C.gold,10);for(let i=0;i<6;i++)k.round(.08*Math.cos(i*1.05),.08*Math.sin(i*1.05),.50+up,.018,.018,.03,C.glow,5);k.door(0,.26,.05,.14,.18,0x6a7fd2,true);}
};
const centres={
 6(k,up){k.box(0,0,0,.94,.92,.04,0xd7dbdc);k.box(-.10,-.12,.04,.70,.62,.32,C.white);k.box(-.10,.195,.08,.60,.02,.20,C.cyan);k.box(-.10,-.12,.36,.74,.66,.04,C.blue);k.round(.18,.12,.04,.25,.25,.56+up,C.glass,12);for(let i=0;i<4;i++)k.round(.18,.12,.13+i*.14,.262,.262,.02,C.blue,12);k.round(.18,.12,.60+up,.28,.28,.04,C.white,12);for(const [a,c] of [[.0,C.red],[1.05,C.gold],[2.1,C.teal]])for(let i=0;i<12;i++){const t=i*Math.PI/6;k.box(.18+.19*Math.cos(t)*Math.cos(a),.12+.19*Math.cos(t)*Math.sin(a),.86+up+.17*Math.sin(t),.032,.032,.032,c);}k.round(.18,.12,.82+up,.05,.05,.08,C.glow,8);k.box(-.28,-.20,.40,.26,.30,.02,0x26599c);k.door(-.26,.195,.04,.12,.21,C.slate);},
 7(k,up){k.round(0,0,0,.46,.44,.05,C.white,12);k.round(0,0,.05,.18,.12,.40+up,C.white,10);k.round(0,0,.45+up,.36,.40,.06,C.white,14);k.round(0,0,.51+up,.38,.36,.12,C.cyan,14);k.round(0,0,.63+up,.40,.20,.09,C.white,14);k.dome(0,0,.72+up,.17,LAMP+0x9aa7ff,10);for(let i=0;i<5;i++){const a=i*1.256+.3;k.box(.30*Math.cos(a),.30*Math.sin(a),.05,.10,.10,.09,[C.red,C.gold,C.teal,C.blue,C.plum][i]);}k.gear(0,.19,.24,.08,C.gold);}
};
const glasshouses={
 6(k,up){k.box(0,0,0,.94,.92,.05,C.stoneLight);k.box(0,0,.05,.86,.70,.16+up,C.white);k.vault(0,0,.21+up,.86,.72,.44,C.glass,C.white,8);for(let i=0;i<5;i++)k.plant(-.32+i*.16,.375,.05,1.6);for(let i=0;i<4;i++)k.round(.435,-.24+i*.16,.22+up,.05,.03,.12,i%2?C.leaf:C.leafLight,7);for(let i=0;i<4;i++)k.round(-.27+i*.18,.30,.38+up,.06,.02,.10,C.leaf,6);k.door(0,.355,.05,.15,.24,C.teal);k.round(-.40,-.38,.05,.07,.07,.24,C.blue,9);},
 7(k,up){k.round(0,0,0,.46,.44,.06,C.white,12);k.round(0,0,.06,.40,.40,.03,C.soil,12);k.dome(0,0,.09+up,.40,C.glass,7,1.35);for(let i=0;i<7;i++){const a=i*2*Math.PI/7;k.box(.36*Math.cos(a),.36*Math.sin(a),.09,.04,.04,.20+up,C.white);k.plant(.42*Math.cos(a+.4),.42*Math.sin(a+.4),.05,1.4);k.round(.29*Math.cos(a+.4),.29*Math.sin(a+.4),.24+up,.07,.02,.12,i%2?C.leaf:C.leafLight,6);}k.petals(0,0,.60+up,.16,.14,C.leafLight,6);k.door(0,.38,.06,.13,.19,C.teal,true);}
};
const rocket=(k,x,y,z,s,col=C.red)=>{for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;k.box(x+.12*s*Math.cos(a),y+.12*s*Math.sin(a),z,.07*s,.07*s,.20*s,col,.02*s,.02*s);}k.round(x,y,z+.03*s,.07*s,.11*s,.10*s,C.slate,9);k.round(x,y,z+.13*s,.11*s,.125*s,.30*s,C.white,10);k.round(x,y,z+.43*s,.125*s,.09*s,.16*s,C.white,10);k.round(x,y,z+.59*s,.09*s,.006,.20*s,col,10);k.round(x,y,z+.30*s,.128*s,.128*s,.035*s,col,10);k.box(x,y+.115*s,z+.40*s,.07*s,.03*s,.08*s,C.cyan);k.box(x+.115*s,y,z+.40*s,.03*s,.07*s,.08*s,C.cyan);};
const stations={7(k,up){k.round(0,0,0,.47,.45,.06,C.slate,14);k.round(0,0,.06,.36,.36,.01,C.gold,14);k.round(0,0,.068,.31,.31,.008,C.slate,14);rocket(k,.06,.04,.08,1.25+up*.4);k.box(-.28,-.16,.06,.07,.07,.86+up,C.red);for(let i=0;i<5;i++)k.box(-.28,-.16,.14+i*.17,.10,.10,.02,C.white);k.box(-.17,-.10,.60,.20,.04,.03,C.white);k.box(-.17,-.10,.36,.20,.04,.03,C.white);k.round(-.28,.30,.06,.06,.05,.16,C.white,8);k.round(-.28,.30,.22,.02,.10,.06,C.white,9);}};
function pond(k,period,planet){
 const ring=planet==='moon'?0x9d92c4:planet==='mars'?0xb4553a:C.stone;
 for(let i=0;i<12;i++){const a=i*Math.PI/6+.2;k.round(.42*Math.cos(a),.42*Math.sin(a),0,.075,.055,.07+.02*(i%3),ring+(i%2?0x080808:0),6);}
 if(planet==='moon'){for(let i=0;i<4;i++)k.crystal(.22*Math.cos(i*1.6),.22*Math.sin(i*1.6),.0,.9+.3*(i%2),i%2?0x71e4e9:0x9db6ff);k.round(0,0,.02,.30,.30,.004,C.cyan,12);return;}
 if(planet==='mars'){for(let i=0;i<4;i++){const a=i*1.6+.4;k.round(.17*Math.cos(a),.17*Math.sin(a),0,.10,.05,.08+.05*i,0xe48151,8);k.round(.17*Math.cos(a),.17*Math.sin(a),.08+.05*i,.045,.045,.005,C.cyan,8);}return;}
 for(const [x,y,r] of [[-.18,-.14,.12],[.12,.16,.11],[.20,-.12,.09],[-.12,.20,.08]])k.round(x,y,.015,r,r,.012,C.leaf,9);
 k.petals(-.18,-.14,.03,.09,.11,0xff9fbe,7);k.petals(.12,.16,.03,.075,.09,0xffc4d6,7);
 for(let i=-3;i<=3;i++)k.box(i*.075,.0,.07+.10*(1-(i/3.4)**2),.07,.15,.03,period>=6?C.white:C.plank);for(const s of sides)for(let i=-3;i<=3;i+=2)k.box(i*.075,s*.075,.08+.10*(1-(i/3.4)**2),.016,.016,.12,C.red);
 if(period>=6)for(let i=0;i<4;i++)k.round(.34*Math.cos(i*1.57+.5),.34*Math.sin(i*1.57+.5),.02,.025,.035,.05,C.glow,6);
}

// Thin Martian air still carries a very large balloon.
function balloon(k){
 k.box(0,-.04,.14,.20,.18,.13,C.plank,.24,.22);for(const x of sides)for(const y of sides)k.box(x*.10,-.04+y*.09,.27,.012,.012,.26,C.cream);
 let low=.10,z=.50;for(const [r,l,c] of [[.22,.10,C.red],[.30,.12,C.gold],[.32,.12,C.red],[.27,.11,C.gold],[.15,.08,C.red],[.02,.03,C.gold]]){k.round(0,-.04,z,low,r,l,CLOTH+c,12);low=r;z+=l;}
 k.round(0,-.04,.42,.03,.05,.06,LAMP+0xff8a2a,7);for(const s of sides)k.box(s*.30,.24,.08,.12,.12,.12,C.wood);
}
// Off Earth the shell is decided by the ground: buried domes and crystals on
// the Moon, printed clay terraces and arches on Mars. The crown tells the job.
const shells={
 moon(k,up,wide,home,tall){
  if(home){
   // A family pod with a smaller one for the children, joined by a tube.
   k.round(0,0,0,.48,.44,.05,0x9d92c4,12);for(const [x,y,r] of [[-.10,-.10,.29],[.26,.20,.17]]){k.round(x,y,.05,r,r,.09+up*(r/.29),0xe6e0f6,11);for(let i=0;i<6;i++){const a=i*Math.PI/3+.5;k.box(x+r*Math.cos(a),y+r*Math.sin(a),.07,.07,.07,.07,C.cyan);}k.dome(x,y,.14+up*(r/.29),r,x<0?0xd5ccef:0xf3c9dd,11,.85);}k.vault(-.14,.27,.05,.18,.24,.15,0xb7acd9,0,6);k.box(-.14,.395,.05,.12,.02,.12,C.cyan);k.plant(.05,.38,.05,1.1,LEAF+0x58c9b4);
   return .14+up+.29*.85;
  }
  k.round(0,0,0,.48,.44,.07,0x9d92c4,12);for(let i=0;i<9;i++){const a=i*.698+.35;if(Math.sin(a)>.86)continue;k.round(.42*Math.cos(a),.42*Math.sin(a),.03,.07,.05,.09,0xb7acd9,6);}
  const r=wide?.38:.34;k.round(0,-.03,.07,r,r,.10+up,0xe6e0f6,12);for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;k.box(r*Math.cos(a),r*Math.sin(a)-.03,.10,.08,.08,.06+up,C.cyan);}k.dome(0,-.03,.17+up,r,0xd5ccef,12,.72*tall);for(let i=0;i<4;i++){const a=i*Math.PI/2+.78;for(const [q,z] of [[.93,.1],[.72,.17],[.42,.22]])k.box(r*q*Math.cos(a),r*q*Math.sin(a)-.03,.17+up+z*tall*(r/.36),.07,.07,.03,0x8b7fc0);}
  k.vault(0,.37,.05,.20,.22,.15,0xb7acd9,0,6);k.box(0,.475,.05,.13,.02,.12,C.cyan);return .17+up+r*.72*tall;
 },
 mars(k,up,wide,home,tall){
  if(home){
   // Two printed towers share a roof garden.
   k.round(0,0,0,.48,.46,.04,0x9c4128,12);const cols=[0xc9603f,0xde8157,0xb9502f,0xea9a68];for(const [x,y,r,n] of [[-.14,-.12,.29,6],[.22,.10,.22,4]])for(let i=0;i<n;i++)k.round(x,y,.04+i*(.085+up/6),r-.012*i,r-.012*i-.006,.085+up/6,cols[(i+(x>0?1:0))%4],11);
   k.box(.22,.32,.04,.13,.06,.18,0x7a3120);k.round(.22,.32,.20,.075,.03,.05,0x7a3120,8);k.box(.22,.352,.05,.09,.012,.15,C.glow);k.box(-.10,.165,.18,.11,.03,.12,C.glow);k.round(.22,.10,.38+up*.67,.17,.17,.02,C.soil,9);for(let i=0;i<4;i++)k.plant(.22+.09*Math.cos(i*1.57),.10+.09*Math.sin(i*1.57),.39+up*.67,1.3);for(let i=0;i<3;i++)k.box(-.02+i*.05,.38,0,.12,.10,.05*(3-i),0xde8157);
   return .55+up;
  }
  const cols=[0xc9603f,0xde8157,0xb9502f,0xea9a68],n=6,r0=wide?.45:.42;k.round(0,0,0,.48,.46,.04,0x9c4128,12);
  let z=.04;for(let i=0;i<n;i++){const l=.085*tall+up/n,r=r0-.028*i-(i>3?.03*(i-3):0);k.round(0,-.02,z,r,r-.008,l,cols[i%4],12);z+=l;}
  k.box(0,.36,.04,.20,.14,.20,0x7a3120);k.round(0,.36,.22,.11,.05,.07,0x7a3120,8);k.box(0,.432,.05,.13,.012,.17,C.glow);for(const a of [-.35,.05,2.75])k.box((r0-.05)*Math.cos(a),(r0-.05)*Math.sin(a),.22,.09,.09,.10,LAMP+0xffb45c);
  return z;
 }
};
const crowns={
 house(k,z,planet){planet==='moon'?(k.round(-.10,-.10,z-.02,.012,.012,.20,C.white,5),k.round(-.10,-.10,z+.17,.03,.03,.04,C.glow,6)):(k.round(-.14,-.12,z,.13,.13,.02,C.cyan,9),k.box(-.24,-.22,z-.01,.03,.14,.22,CLOTH+C.gold));},
 school(k,z,planet){planet==='moon'?(k.round(0,-.03,z-.02,.09,.08,.05,0x8b7fc0,9),k.box(.02,.02,z+.03,.09,.30,.09,C.white,.12,.12),k.box(.02,.18,z+.045,.13,.05,.12,C.cyan)):(k.pillars([-.13,.13],[-.15,.10],z,.18,0xf3c08d,.022),k.roof(0,-.02,z+.18,.42,.40,.12,ROOF+C.teal,{lift:.05,sag:.2}),k.round(0,-.02,z+.04,.04,.025,.07,C.gold,8));},
 library(k,z,planet){const cs=planet==='moon'?[0x6f7ee0,0x71d4e9,0xc08be8]:[C.teal,C.gold,C.red];cs.forEach((c,i)=>k.book((i%2?.03:-.03),-.02,z-.03+i*.10,.40-.05*i,.32-.04*i,.095,c));},
 market(k,z,planet){const cs=planet==='moon'?[0x71d4e9,0xc08be8]:[C.gold,C.teal];for(const s of sides){const a=k.point(s*.03,.10,z+.24),b=k.point(s*.44,.44,.36),c=k.point(s*.46,-.14,.42);k.triangleBoth(a,b,c,CLOTH+cs[s>0?0:1]);k.box(s*.43,.42,.0,.022,.022,.37,C.white);k.box(s*.33,.40,.04,.18,.12,.10,C.plank);for(let i=-1;i<=1;i++)k.round(s*.33+i*.05,.40,.14,.027,.027,.04,[C.red,C.gold,C.leafLight][i+1],6);}k.box(0,.08,z-.04,.024,.024,.32,C.white);k.lantern(0,.08,z+.13,planet==='moon'?0x71d4e9:C.gold);},
 workshop(k,z,planet){planet==='moon'?(k.box(.22,-.16,.10,.06,.06,z+.30,C.slate),k.box(.05,-.16,z+.32,.42,.05,.05,C.gold),k.round(-.14,-.16,z-.02,.01,.05,.16,C.slate,7),k.box(-.14,-.16,z+.12,.012,.012,.20,C.ink),k.gear(0,.32,.28,.08)):(k.round(.18,-.18,z-.06,.08,.05,.34,0x7a3120,8),k.round(.18,-.18,z+.28,.05,.04,.05,LAMP+0xff8a2a,8),k.gear(-.12,.02,z+.10,.10),k.box(-.12,.0,z-.01,.10,.06,.05,C.slate));},
 dock(k,z){rocket(k,0,-.04,.12,.8,C.gold);},
 hall(k,z,planet){k.petals(0,-.02,z-.05,.30,.24,planet==='moon'?LAMP+0xb9a5ff:0xf6b26b,8,.5);k.round(0,-.02,z-.02,.07,.05,.12,C.glow,8);for(const s of sides)k.flag(s*.38,.34,.05,.38,s>0?C.gold:C.red);},
 centre(k,z){k.round(0,-.02,z-.02,.05,.04,.08,C.white,8);for(const [a,c] of [[.0,C.red],[1.05,C.gold],[2.1,C.cyan]])for(let i=0;i<12;i++){const t=i*Math.PI/6;k.box(.19*Math.cos(t)*Math.cos(a),-.02+.19*Math.cos(t)*Math.sin(a),z+.22+.17*Math.sin(t),.032,.032,.032,c);}k.round(0,-.02,z+.19,.05,.05,.08,C.glow,8);},
 station(k,z,planet){k.round(.26,-.22,.06,.03,.03,z+.10,C.white,6);k.round(.26,-.22,z+.16,.03,.15,.09,C.white,10);k.round(.26,-.22,z+.25,.012,.012,.08,C.red,5);rocket(k,-.17,-.06,z-.12,.75,planet==='moon'?0x8b7fc0:C.red);}
};
const offworldGarden={
 moon(k){k.round(0,0,0,.47,.44,.05,0x9d92c4,12);for(const [x,y,r] of [[-.20,-.16,.22],[.22,-.10,.17],[.02,.24,.17]]){k.round(x,y,.05,r,r,.05,C.white,10);k.round(x,y,.10,r*.92,r*.92,.02,C.soil,10);for(let i=0;i<5;i++)k.plant(x+r*.5*Math.cos(i*1.256),y+r*.5*Math.sin(i*1.256),.12,1.15,i%2?LEAF+0x58c9b4:C.leaf);for(let i=0;i<6;i++){const a=i*Math.PI/3;k.box(x+r*.93*Math.cos(a),y+r*.93*Math.sin(a),.10,.02,.02,r*.8,0xd5ccef);}k.round(x,y,.10+r*.8,r*.97,r*.25,r*.35,C.cyan,10);}k.crystal(.36,.30,.03,.8,0x71e4e9);},
 mars(k){k.box(0,0,0,.94,.92,.05,0x9c4128);for(let i=0;i<3;i++){const y=.29-i*.29,h=.06+i*.10;k.box(0,y,0,.90,.26,h,i%2?0xde8157:0xc9603f);k.box(0,y,h,.82,.17,.025,SOIL+0x6f3020);for(let n=-2;n<=2;n++)k.plant(n*.165,y,h+.02,1.3,n%2?C.leafLight:C.leaf);}for(const x of [-.40,.40])for(const y of [-.38,.10])k.box(x,y,.05,.03,.03,.62,C.white);for(const x of [-.40,0,.40])k.box(x,-.14,.66,.03,.54,.025,C.white);k.box(0,-.27,.685,.84,.24,.012,C.cyan);k.round(.36,.38,.05,.07,.07,.16,C.blue,9);}
};
const offworldSquare={
 moon(k){k.round(0,0,0,.47,.45,.05,0xb7acd9,14);k.round(0,0,.05,.34,.34,.012,0xe6e0f6,14);for(let i=0;i<7;i++){const a=i*.9;k.crystal(.38*Math.cos(a),.38*Math.sin(a),.04,1+.5*(i%3),i%2?0x71e4e9:0x9db6ff);}k.round(0,0,.06,.10,.05,.18,0x8b7fc0,8);k.dome(0,0,.34,.15,LAMP+0x4f8fd8,10);k.round(0,0,.20,.05,.14,.14,LAMP+0x4f8fd8,10);for(const [a,z] of [[.4,.36],[2.4,.40],[4.2,.33]])k.round(.13*Math.cos(a),.13*Math.sin(a),z,.05,.03,.04,C.leafLight,6);},
 mars(k){k.round(0,0,0,.47,.45,.05,0xc9603f,14);k.round(0,0,.05,.36,.36,.012,0xf0b27c,14);for(let i=0;i<12;i++){const a=i*Math.PI/6;k.box(.40*Math.cos(a),.40*Math.sin(a),.05,.07,.07,.09+.05*(i%3===0),i%3?0xde8157:0x9c4128,.05,.05);}const a=k.point(0,-.03,.06),b=k.point(0,.30,.07),c=k.point(0,-.10,.62);k.triangleBoth(a,b,c,C.gold);k.box(0,-.05,.06,.05,.14,.10,C.beam);k.round(.17,-.14,.06,.05,.05,.05,C.cyan,8);}
};
// Public halls stay low and broad, towers of learning rise.
const rises={school:.82,library:1,market:.6,workshop:.9,hall:.55,centre:1.3,station:.68};
const byType={house:homes,garden:fields,plaza:squares,school:schools,library:libraries,market:markets,workshop:workshops,dock:docks,hall:halls,centre:centres,greenhouse:glasshouses,station:stations};
export const heritageTypes=[...Object.keys(byType),'pond'];
const roofless=new Set(['garden','plaza','dock','pond']);

// Every people signs the front of its houses. Humans leave theirs plain.
function crest(k,race,up){
 const y=.445;
 switch(race){
  case 'fairy':for(const s of sides){k.petals(s*.40,y-.06,.02,.075,.11,0xff9fc6,6);k.petals(s*.40,y-.06,.07,.045,.09,0xffd3e6,5);}break;
  case 'demon':for(const s of sides){k.round(s*.40,y-.06,0,.055,.04,.16,0x7a2f2a,6);k.round(s*.40,y-.06,.16,.045,.004,.15,LAMP+0xff7a33,6);}break;
  case 'woodland':for(const s of sides){k.round(s*.40,y-.06,0,.022,.018,.20,C.beam,6);k.round(s*.40,y-.06,.18,.05,.09,.07,C.leaf,7);k.round(s*.40,y-.06,.25,.09,.02,.11,C.leafLight,7);}break;
  case 'beast':for(const s of sides){k.box(s*.40,y-.05,0,.10,.08,.13,0xb47d45,.08,.06);k.round(s*.40,y-.01,.05,.025,.025,.03,C.cream,7);for(const n of sides)k.box(s*.40+n*.028,y-.05,.13,.028,.03,.05,0xb47d45,.006,.02);}break;
  case 'tiny':for(const s of sides){k.box(s*.40,y-.05,0,.03,.03,.17,C.slate);k.gear(s*.40,y-.04,.20,.045,s>0?C.gold:0x688f9b);}break;
 }
}
export function heritage(part,b,{period,planet='earth',race='human'}){
 const k=kit(tinted(part,race)),{type}=b,level=Math.max(1,Math.min(3,b.level||1)),up=(level-1)*.13;
 if(type==='pond'){pond(k,period,planet);return;}
 if(planet!=='earth'){
  if(type==='garden')offworldGarden[planet](k);
  else if(type==='plaza')offworldSquare[planet](k);
  else if(type==='greenhouse'&&planet==='mars'){
   // Glass peaks shed the red dust. Each one keeps a different season.
   k.box(0,0,0,.94,.92,.07+up,0xc9603f);for(const [x,y,w,l,c] of [[-.20,-.20,.48,.62,C.leaf],[.24,-.12,.38,.46,C.leafLight],[-.08,.24,.38,.38,0xf0b33f]]){k.box(x,y,.07+up,w,w,.05,C.white);for(let i=0;i<4;i++)k.round(x+w*.4*Math.cos(i*1.57+.78),y+w*.4*Math.sin(i*1.57+.78),.12+up,.05,.02,.10,c,6);k.box(x,y,.12+up,w*.94,w*.94,l,C.glass,.02,.02);for(const a of sides)k.box(x+a*w*.24,y+w*.25,.12+up+l*.30,.03,.03,.03,C.white);k.round(x,y,.11+up+l,.03,.01,.07,C.gold,6);}
   k.door(.24,.40,.0,.15,.20,C.teal,true);
  }else if(type==='greenhouse'){
   k.round(0,0,0,.47,.45,.06,planet==='moon'?0x9d92c4:0xc9603f,12);k.box(0,0,.06,.84,.64,.10+up,planet==='moon'?0xe6e0f6:0xde8157);k.vault(0,0,.16+up,.84,.64,.36,C.glass,planet==='moon'?0x8b7fc0:C.white,8);
   for(let i=0;i<4;i++)k.round(-.27+i*.18,.27,.32+up,.06,.02,.11,planet==='moon'?LEAF+0x58c9b4:C.leafLight,6);k.door(0,.325,.06,.14,.20,C.teal,true);
  }else if(type==='dock'){
   k.round(0,0,0,.48,.46,.08,planet==='moon'?0x9d92c4:0xc9603f,14);k.round(0,0,.08,.38,.38,.02,C.slate,14);for(let i=0;i<8;i++)k.round(.34*Math.cos(i*.785),.34*Math.sin(i*.785),.10,.025,.025,.03,C.glow,6);planet==='moon'?crowns.dock(k):balloon(k);
   k.box(-.33,-.24,.08,.05,.05,.60,C.white);k.box(-.24,-.18,.52,.20,.04,.03,C.white);
  }else{const z=shells[planet](k,up,['market','hall','station'].includes(type),type==='house',rises[type]);crowns[type](k,z,planet);}
 }else{
  const set=byType[type],min=Math.min(...Object.keys(set).filter(n=>n!=='deck').map(Number));
  set[Math.max(min,period)](k,up);
 }
 // Higher levels also earn a bunting line, readable when height is hidden.
 if(!roofless.has(type)&&level>1){
  for(const s of sides)k.box(s*.47,.47,0,.022,.022,.30,C.beam);
  for(let i=0;i<5;i++){const x=-.36+i*.18,z=.27-.05*(1-(x/.45)**2);k.triangleBoth(k.point(x-.05,.47,z),k.point(x+.05,.47,z),k.point(x,.47,z-.09),CLOTH+[C.red,C.gold,C.teal,level>2?C.plum:C.gold,C.red][i]);}
 }
 if(race!=='human'&&!roofless.has(type))crest(k,race,up);
}
export function ornament(part,b){
 const k=kit(part);
 if(b.ornament==='flag')k.flag(-.42,.42,0,.72);
 else if(b.ornament==='lantern'){k.box(-.42,.42,0,.03,.03,.66,C.beam);k.box(-.38,.42,.64,.12,.025,.025,C.beam);k.lantern(-.34,.42,.48);}
 else if(b.ornament==='flowers'){k.box(-.27,.42,0,.34,.12,.10,C.wood);for(let i=0;i<4;i++)k.flower(-.39+i*.08,.42,.10,[C.red,C.gold,0xff9fc6,C.plum][i]);}
}

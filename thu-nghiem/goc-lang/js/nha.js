// The communal house, homes, stalls, the well, the gate, the bridge and small belongings.
import {THREE,Bo,C,chance,lerp,lampMaterial,solid} from './bo.js';
import {height,riverX} from './dat.js';
const coats={ngoi:[0xdd5530,0xc3421f],ngoc:[0x2fb0a0,0x1f8d80],hong:[0xe5687c,0xc94b62],rom:[0xf2c04c,0xdba334]};
// A hipped roof laid in steps like toy bricks. Its corners climb outward, course by course.
export function roof(b,{w,d,h,ridge,y,lift=.5,kind='ngoi',trim=C.kem,ox=0}){
 const [c1,c2]=coats[kind],n=Math.max(4,Math.round(h/.27)),hh=h/n,at=j=>{const t=(j/n)**.86;return [lerp(w,ridge,t),lerp(d,.16,t)];};
 b.box(w*2+.12,.16,d*2+.12,C.goSam,{p:[ox,y-.02,0]});
 for(let j=0;j<n;j++){const [ex,ez]=at(j),yy=y+.06+hh*(j+.5);b.brick(ex*2,hh*1.02,ez*2,j%2?c2:c1,{p:[ox,yy,0],low:.92});
  // Tiles along each course, staggered like real ones.
  const step=.46,tile=(len,put)=>{const m=Math.max(1,Math.floor(len*2/step));for(let i=0;i<m;i++)if((i+j)%2)put(-len+(i+.5)*len*2/m,len*2/m*.92);};
  tile(ex,(u,q)=>{for(const s of [-1,1])b.brick(q,hh*.72,.1,c1,{p:[ox+u,yy-hh*.12,s*(ez+.05)],low:.9});});tile(ez,(u,q)=>{for(const s of [-1,1])b.brick(.1,hh*.72,q,c1,{p:[ox+s*(ex+.05),yy-hh*.12,u],low:.9});});}
 const k=Math.min(.34,.16+w*.03);
 if(kind!=='rom')for(const sx of [-1,1])for(const sz of [-1,1])for(let i=0;i<4;i++)b.box(k*(1-i*.12),k*(.8+i*.12),k*(1-i*.12),trim,{p:[ox+sx*(w-.05+i*k*.62),y+.12+lift*(i/3)**1.5*.95,sz*(d-.05+i*k*.62)]});
 b.box(ridge*2+.5,k*.8,k*.95,kind==='rom'?c2:trim,{p:[ox,y+h+.12,0]});if(kind!=='rom')for(const s of [-1,1]){b.box(k,k,k,trim,{p:[ox+s*(ridge+.28),y+h+.32,0]});b.box(k*.75,k*.75,k*.75,trim,{p:[ox+s*(ridge+.42),y+h+.32+k*.8,0]});}
 return new THREE.Group();
}
const lantern=(b,l,x,y,z,s=1,c=0xe8472f)=>{b.tube(.012*s,.012*s,.25*s,C.goSam,{p:[x,y+.36*s,z],n:5});l.turn([[.07,-.2],[.17,-.13],[.21,0],[.17,.13],[.07,.2]].map(p=>[p[0]*s,p[1]*s]),c,{p:[x,y,z],n:14,low:1,top:1.1});b.tube(.085*s,.085*s,.045*s,C.vang,{p:[x,y+.21*s,z],n:10}).tube(.085*s,.085*s,.045*s,C.vang,{p:[x,y-.21*s,z],n:10}).tube(.02*s,.035*s,.17*s,C.vang,{p:[x,y-.31*s,z],n:7});};
const pot=(b,x,y,z,s,c=0x9a4f30)=>b.turn([[0,0],[.13,0],[.2,.12],[.21,.24],[.15,.34],[.18,.38],[.15,.38],[.12,.3],[0,.3]].map(p=>[p[0]*s,p[1]*s]),c,{p:[x,y,z],n:14});
const bouquet=(b,x,y,z,s,c)=>{pot(b,x,y,z,s);const r=chance(Math.round(x*77+z*31+99));for(let i=0;i<9;i++){const a=i*2.4,q=.05+.022*i;b.ball(.1*s,i%3?C.la:C.laSam,{p:[x+Math.cos(a)*q*s,y+(.42+r()*.12)*s,z+Math.sin(a)*q*s],n:7});if(i%2)b.ball(.065*s,c,{p:[x+Math.cos(a)*q*1.2*s,y+(.53+r()*.1)*s,z+Math.sin(a)*q*1.2*s],n:7,low:.95});}};
function assemble(b,l,extras,x,z,r,y=height(x,z)){const g=new THREE.Group();g.add(b.mesh());if(l.list.length){const m=l.mesh(lampMaterial,false);g.add(m);}extras.forEach(e=>g.add(e));g.position.set(x,y,z);g.rotation.y=r;return g;}

export function communalHouse(){
 const b=new Bo(),l=new Bo(),x=[];
 for(let i=0;i<3;i++)b.box(12.6-i*.7,.26,8.2-i*.7,i%2?C.daSang:C.da,{p:[0,.13+i*.24,0],soft:.35,low:.8});
 for(let i=0;i<3;i++)b.box(3.4,.22,.5,C.daSang,{p:[0,.1+i*.2,4.5-i*.32],soft:.35});
 for(const s of [-1,1]){b.box(.42,.62,1.35,C.da,{p:[s*1.95,.3,4.25],soft:.4});b.ball(.26,C.daSang,{p:[s*1.95,.78,4.65]});}
 const cols=[];for(const cx of [-4.9,-2.5,2.5,4.9])for(const cz of [-2.9,2.75])cols.push([cx,cz]);cols.push([-4.9,0],[4.9,0]);
 for(const [cx,cz] of cols){b.turn([[.36,0],[.36,.1],[.27,.2],[.22,.26]],C.da,{p:[cx,.72,cz]});b.turn([[.19,0],[.215,.9],[.2,2],[.17,2.75]],C.son,{p:[cx,.95,cz],n:16,low:.66});b.box(.62,.16,.62,C.vang,{p:[cx,3.62,cz],soft:.3});}
 for(const z of [-2.9,2.75])b.box(10.8,.3,.24,C.go,{p:[0,3.5,z],soft:.3});for(const cx of [-4.9,4.9])b.box(.24,.3,6,C.go,{p:[cx,3.5,0],soft:.3});
 // Carved boards between the front posts, a name board and red couplets.
 for(const s of [-1,1])for(let i=0;i<5;i++)b.ring(.15,.035,C.vang,{p:[s*(2.9+i*.38),3.18,2.78],n:14});
 b.box(2.5,.72,.14,C.son,{p:[0,3.12,2.92],soft:.35}).box(2.24,.5,.06,C.vang,{p:[0,3.12,2.99],soft:.4});
 for(const s of [-1,1]){b.box(.34,1.7,.06,C.son,{p:[s*2.5,2.1,3.0],soft:.4});for(let i=0;i<4;i++)b.box(.15,.15,.03,C.vang,{p:[s*2.5,1.55+i*.37,3.04],soft:.3});}
 b.box(9.4,2.7,.16,C.vach,{p:[0,2.1,-2.8],soft:.2});for(let i=-2;i<=2;i++)b.box(1.5,1.6,.1,i%2?C.go:C.goSang,{p:[i*1.8,2,-2.68],soft:.12});
 for(const s of [-1,1]){b.box(.16,1.05,2.4,C.vach,{p:[s*4.9,1.25,-1.5],soft:.2});for(let i=0;i<6;i++)b.tube(.045,.045,.8,C.go,{p:[s*4.9,1.15,.3+i*.4],n:8});b.box(.12,.1,2.5,C.go,{p:[s*4.9,1.56,1.3],soft:.4});}
 // A big drum on its stand and an altar table with fruit.
 b.tube(.62,.62,.95,C.son,{p:[-3.4,1.85,.6],r:[Math.PI/2,0,0],n:22}).tube(.55,.55,1.0,C.kem,{p:[-3.4,1.85,.6],r:[Math.PI/2,0,0],n:22}).ring(.6,.05,C.vang,{p:[-3.4,1.85,1.08]});for(const s of [-1,1])b.box(.1,1.15,.12,C.goSam,{p:[-3.4+s*.7,1.25,.6],r:[0,0,s*.16]});
 b.box(2.6,.14,1,C.son,{p:[.2,1.62,-1.7],soft:.4});for(const s of [-1,1])for(const q of [-1,1])b.box(.14,.9,.14,C.goSam,{p:[.2+s*1.1,1.15,-1.7+q*.36]});for(let i=0;i<7;i++)b.ball(.13,[0xf2a03c,0xd9483b,0x9cc04a,0xf5cf55][i%4],{p:[-.1+(i%3)*.22,1.82+(i>2?.16:0)+(i>5?.14:0),-1.7+(i%2)*.16],n:10});bouquet(b,1.15,1.68,-1.7,.8,0xff9fb4);bouquet(b,-.85,1.68,-1.7,.8,0xffd35c);
 x.push(roof(b,{w:7.4,d:4.9,h:1.75,ridge:4.6,y:3.62,lift:.95,out:.75}));
 b.box(8.6,.62,1.7,C.vach,{p:[0,5.3,0],soft:.1});x.push(roof(b,{w:5.6,d:2.6,h:1.65,ridge:3.5,y:5.55,lift:.75,out:.55}));
 // Two playful dragons looking at the sun on the ridge.
 b.ball(.3,C.vang,{p:[0,7.66,0]});for(let i=0;i<8;i++)b.add(new THREE.ConeGeometry(.07,.26,6),C.son,{p:[Math.cos(i*.785)*.4,7.66+Math.sin(i*.785)*.4,0],r:[0,0,i*.785-Math.PI/2]});
 for(const s of [-1,1]){b.rope([[s*3.1,7.36,0],[s*2.6,7.72,.03],[s*2.1,7.42,0],[s*1.6,7.76,-.03],[s*1.15,7.5,0],[s*.86,7.9,0]],.12,C.ngoc,{steps:36});b.ball(.19,C.ngoc,{p:[s*.8,7.95,0],s:[1.25,.9,.9]});b.rope([[s*.9,8.08,.06],[s*1.1,8.26,.1],[s*1.25,8.2,.1]],.03,C.vang,{n:5});b.ball(.045,0x2b211c,{p:[s*.7,8.0,.15],n:7});}
 for(const cx of [-3.7,-1.5,1.5,3.7])lantern(b,l,cx,2.85,3.7,1.15);
 bouquet(b,-3.4,.72,3.5,1.3,0xffd35c);bouquet(b,3.4,.72,3.5,1.3,0xff9fb4);
 return assemble(b,l,x,3,-13.4,0);
}
function house(px,pz,r,{kind='ngoi',wall=C.vach,shutter=C.cham,w=2.3,d=1.9,seed=1}){
 const b=new Bo(),l=new Bo(),x=[],f=d;
 b.box(w*2+.9,.34,d*2+.9,C.da,{p:[0,.1,0],soft:.4,low:.8});
 b.box(w*2,2.15,d*2,wall,{p:[0,1.3,0],soft:.12,low:.8});
 for(const sx of [-1,1])for(const sz of [-1,1])b.tube(.12,.15,2.35,C.go,{p:[sx*w,1.35,sz*d],n:10});b.box(w*2+.2,.16,.14,C.go,{p:[0,2.32,f+.02],soft:.4});b.box(w*2+.1,.32,.1,0xd9a562,{p:[0,.42,f+.02],soft:.3});
 // A round-topped door, half open, and shuttered windows.
 b.box(1.12,1.62,.14,C.goSam,{p:[-.7,1.08,f+.02],soft:.3}).tube(.56,.56,.14,C.goSam,{p:[-.7,1.85,f+.02],r:[Math.PI/2,0,0],n:20});for(let i=0;i<4;i++)b.box(.21,1.75+(i===1||i===2?.32:.1),.1,i%2?C.goSang:C.go,{p:[-1.03+i*.22,1.1+(i===1||i===2?.12:0),f+.1],soft:.3});b.ball(.05,C.vang,{p:[-.36,1.12,f+.18],n:8});
 l.box(.72,.72,.05,0xffd98a,{p:[1.05,1.42,f+.03],soft:.2,low:1});b.box(.9,.1,.16,C.go,{p:[1.05,1.02,f+.08],soft:.4}).box(.9,.1,.13,C.go,{p:[1.05,1.82,f+.06],soft:.4}).box(.06,.74,.1,C.go,{p:[1.05,1.42,f+.07]}).box(.74,.06,.1,C.go,{p:[1.05,1.42,f+.07]});for(const s of [-1,1])b.box(.36,.84,.09,shutter,{p:[1.05+s*.62,1.42,f+.09],r:[0,s*.32,0],soft:.25});
 b.box(.86,.2,.28,C.goSang,{p:[1.05,.86,f+.2],soft:.3});for(let i=0;i<6;i++){b.ball(.1,i%2?C.la:C.laSam,{p:[.74+i*.125,1.0,f+.22],n:7});b.ball(.055,[0xff9fb4,0xffd35c,0xffffff][i%3],{p:[.74+i*.125,1.1,f+.27],n:7,low:1});}
 for(const s of [-1,1]){l.box(.05,.56,.56,0xffd98a,{p:[s*(w+.02),1.45,-.1],soft:.2,low:1});b.ring(.36,.06,C.go,{p:[s*(w+.03),1.45,-.1],r:[0,Math.PI/2,0]});}
 x.push(roof(b,{w:w+.75,d:d+.75,h:1.75,ridge:w*.62,y:2.32,lift:kind==='rom'?.12:.45,out:kind==='rom'?.05:.35,kind,thick:kind==='rom'?.26:.15,cap:.1}));
 b.box(1.7,.13,1.15,C.goSang,{p:[-.7,.3,f+.85],soft:.4});
 lantern(b,l,-1.55,1.75,f+.42,.95,seed%2?0xe8472f:0xf0a030);b.rope([[-1.55,2.3,f],[-1.55,2.38,f+.42]],.03,C.goSam,{n:5});
 bouquet(b,.35,.25,f+.55,1,seed%2?0xffd35c:0xff9fb4);pot(b,w+.05,.2,f+.35,1.7,0x7a4630);pot(b,w+.5,.05,f-.1,1.2,0xa85c36);
 return assemble(b,l,x,px,pz,r);
}
function stall(px,pz,r,c1,c2,goods){
 const b=new Bo(),l=new Bo();b.box(2.7,.16,1.2,C.goSang,{p:[0,.95,0],soft:.3});b.box(2.5,.8,1,C.go,{p:[0,.48,0],soft:.12});for(let i=0;i<7;i++)b.box(.3,.74,.06,i%2?C.goSang:C.go,{p:[-1.05+i*.35,.48,.52],soft:.3});
 for(const s of [-1,1])for(const q of [-1,1])b.tube(.06,.07,q>0?2.2:2.6,C.tre,{p:[s*1.32,q>0?1.1:1.3,q*.66],n:8});
 // An awning of striped boards that slope toward the buyer.
 for(let i=0;i<8;i++){const x=-1.52+i*.435,c=i%2?c1:c2;b.box(.43,.1,1.9,c,{p:[x,2.42,.12],r:[.3,0,0]});b.box(.43,.3,.09,c,{p:[x,2.02,1.05]});}
 goods.forEach((c,i)=>{const x=-.92+i*.62;b.turn([[0,0],[.2,0],[.27,.16],[.25,.17],[0,.13]],0xd9a45c,{p:[x,1.03,.12],n:14});for(let k=0;k<9;k++){const a=k*2.4,q=.03+.018*k;b.ball(.085,c,{p:[x+Math.cos(a)*q,1.24+.07*(k<3),.12+Math.sin(a)*q],n:8});}});
 lantern(b,l,-1.32,1.75,.92,.8);lantern(b,l,1.32,1.75,.92,.8,0xf0a030);
 return assemble(b,l,[],px,pz,r);
}
function well(px,pz){
 const b=new Bo(),x=[];b.tube(1.45,1.55,.14,C.daSang,{p:[0,.05,0],n:26});for(let row=0;row<3;row++)for(let i=0;i<13;i++){const a=(i+row*.5)*Math.PI*2/13;b.box(.46,.27,.3,[C.da,C.daSang,C.daSam][(i+row*2)%3],{p:[Math.cos(a)*.88,.26+row*.26,Math.sin(a)*.88],r:[0,-a+Math.PI/2,0],soft:.4});}b.ring(.88,.13,C.daSang,{p:[0,.96,0],r:[Math.PI/2,0,0],n:28});b.tube(.78,.78,.05,0x3a8f9d,{p:[0,.62,0],n:24});
 for(const s of [-1,1])b.tube(.09,.11,2.4,C.go,{p:[s*1.12,1.25,0],n:10});b.tube(.07,.07,2.5,C.goSang,{p:[0,2.05,0],r:[0,0,Math.PI/2],n:10});b.rope([[.1,2.05,0],[.1,1.45,.02]],.02,C.kem,{n:5});b.turn([[0,0],[.14,0],[.19,.3],[.16,.3],[0,.05]],C.go,{p:[.1,1.15,.02],n:12});b.ring(.13,.015,C.daSam,{p:[.1,1.46,.02],arc:Math.PI});
 x.push(roof(b,{w:1.75,d:1.2,h:.85,ridge:1.0,y:2.35,lift:.28,out:.2,cap:.07,thick:.1}));return assemble(b,new Bo(),x,px,pz,.35);
}
function gate(px,pz){
 const b=new Bo(),l=new Bo(),x=[];
 for(const s of [-1,1]){b.box(1.05,3.3,1.05,C.vach,{p:[s*2.05,1.6,0],soft:.12,low:.75});b.box(1.3,.3,1.3,C.da,{p:[s*2.05,.12,0],soft:.4});b.box(1.25,.2,1.25,C.kem,{p:[s*2.05,3.2,0],soft:.4});b.box(.5,1.85,.07,C.son,{p:[s*2.05,1.7,.55],soft:.4});for(let i=0;i<4;i++)b.box(.2,.2,.04,C.vang,{p:[s*2.05,1.08+i*.41,.6],soft:.3});x.push(roof(b,{w:.95,d:.95,h:.75,ridge:.25,y:3.28,lift:.3,out:.2,cap:.07,ox:s*2.05}));lantern(b,l,s*1.25,2.35,.45,1);}
 b.box(3.4,.75,.9,C.vach,{p:[0,3.35,0],soft:.15});b.box(1.9,.5,.08,C.son,{p:[0,3.35,.47],soft:.4}).box(1.66,.32,.05,C.vang,{p:[0,3.35,.51],soft:.4});x.push(roof(b,{w:2.0,d:1.05,h:.95,ridge:1.1,y:3.72,lift:.42,out:.3,cap:.09,thick:.12}));
 return assemble(b,l,x,px,pz,0);
}
function bridge(z0){
 const b=new Bo(),x0=riverX(z0),n=15,y=t=>.02+1.15*Math.sin(Math.PI*t);const L=5;
 for(let i=0;i<=n*2;i++){const t=i/(n*2);b.box(.36,.14,2.5,i%2?C.goSang:0xb97f4b,{p:[lerp(-L,L,t),y(t),0],r:[0,0,Math.atan2(y(Math.min(1,t+.02))-y(Math.max(0,t-.02)),.04*L*2)],soft:.35});}
 for(const s of [-1,1]){const rail=k=>Array.from({length:11},(_,i)=>[lerp(-L,L,i/10),y(i/10)+k,s*1.2]);b.rope(rail(.95),.085,C.son,{steps:40});b.rope(rail(.52),.05,C.son,{steps:40});b.rope(rail(-.12),.13,C.go,{steps:40});for(let i=0;i<=8;i++){const t=i/8;b.tube(.075,.085,1.1,C.son,{p:[lerp(-L,L,t),y(t)+.5,s*1.2],n:9});b.ball(.12,C.vang,{p:[lerp(-L,L,t),y(t)+1.1,s*1.2],n:10});}for(const t of [.3,.7])b.tube(.13,.16,2.6,C.go,{p:[lerp(-L,L,t),y(t)-1.3,s*.95],n:9});}
 const g=b.mesh();g.position.set(x0,height(x0+6,z0)*.5,z0);return {g,x0,L,top:(x)=>{const t=(x-x0+L)/(2*L);return t<0||t>1?-9:g.position.y+y(t)+.07;}};
}
function sampan(){const b=new Bo(),g=new THREE.SphereGeometry(1,8,3,0,Math.PI*2,Math.PI*.5,Math.PI*.5),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setY(i,p.getY(i)*.8+Math.abs(x)**3*.95);}g.computeVertexNormals();b.add(g,C.go,{s:[1.9,.45,.55]});b.add(g.clone().scale(.93,.85,.88),C.goSang,{s:[1.9,.45,.55],p:[0,.03,0]});for(const x of [-.8,0,.8])b.box(.22,.06,.9,C.goSang,{p:[x,.02,0],soft:.4});
 for(let i=0;i<14;i++)b.ball(.1,[0xf2a03c,0x9cc04a,0xd9483b][i%3],{p:[.5+(i%4)*.13,.12+.1*(i>7),-.2+(i%5)*.11],n:8});b.tube(.03,.03,2.4,C.tre,{p:[-1,.75,.25],r:[.2,0,.7],n:7});return b.mesh();}
export function belongings(){
 const b=new Bo(),l=new Bo(),h=height;
 // Lantern posts around the square.
 for(const [x,z] of [[-4.4,1],[-1.2,8.9],[7.4,7],[8.7,.3],[-2.6,-7.3],[8.8,-7.6],[.6,17],[5,17],[-8.7,6.3],[12.4,5]]){const y=h(x,z);b.tube(.075,.11,2.5,C.go,{p:[x,y+1.2,z],n:9});b.ring(.17,.05,C.go,{p:[x,y+.12,z],r:[Math.PI/2,0,0],n:12});b.rope([[x,y+2.4,z],[x+.2,y+2.66,z],[x+.5,y+2.58,z]],.05,C.go,{n:7});lantern(b,l,x+.5,y+2.15,z,1.05,x>3?0xf0a030:0xe8472f);}
 // A string of small lights over the square.
 for(const [p,q] of [[[-4.4,1],[8.7,.3]],[[-1.2,8.9],[7.4,7]]]){const pts=[];for(let i=0;i<=16;i++){const t=i/16;pts.push([lerp(p[0],q[0],t),2.95+.75*(2*t-1)**2,lerp(p[1],q[1],t)]);}b.rope(pts,.018,C.goSam,{n:4,steps:40});pts.forEach(([x,y,z],i)=>{if(i%2)l.ball(.1,[0xff8a5c,0xffd35c,0x8fd0bd,0xff9fb4][(i>>1)%4],{p:[x,y-.13,z],n:9,low:1});});}
 // Hay, jars, crates, a cart, fences, benches.
 const hay=(x,z,s)=>{const y=h(x,z);b.turn([[0,0],[1.05,0],[1.18,.5],[.95,1.25],[.45,1.95],[.08,2.25],[0,2.25]].map(p=>[p[0]*s,p[1]*s]),C.rom,{p:[x,y,z],n:18,low:.7});for(let i=0;i<4;i++)b.ring((1.17-.12*i)*s,.05*s,0xc99a3a,{p:[x,y+(.35+i*.34)*s,z],r:[Math.PI/2,0,0]});b.tube(.05,.05,.7*s,C.go,{p:[x,y+2.4*s,z],n:7});};hay(-24,5.7-4.2,1);hay(-26.4,2.6,.8);hay(18.4,-9.4,.9);
 for(const [x,z,s,c] of [[13.3,1.1,2.2,0x7a4630],[14.1,.7,1.7,0xa85c36],[13.6,.3,1.3,0x5f3a2a],[-5.9,-4.3,1.8,0x7a4630],[-6.6,-3.7,1.4,0xa85c36],[7.8,14.2,1.9,0x8a5233]])pot(b,x,h(x,z),z,s,c);
 for(const [x,z,r] of [[-1.7,11.7,.3],[-1.1,12.6,-.2],[-5.6,12.4,.5]]){const y=h(x,z);b.box(.7,.5,.55,C.goSang,{p:[x,y+.25,z],r:[0,r,0],soft:.12});for(let i=0;i<8;i++)b.ball(.11,[0xe8803c,0x9cc04a][Math.round(x)%2?1:0],{p:[x-.2+(i%4)*.13,y+.55,z-.1+(i>3)*.2],n:8});}
 for(const [x,z,r] of [[-3.6,4.6,1.2],[5.2,7.2,-2.6],[7.4,1.2,-1.57]]){const y=h(x,z),t=new Bo();t.box(1.7,.12,.5,C.goSang,{p:[0,.46,0],soft:.4});for(const s of [-1,1])t.box(.14,.44,.42,C.da,{p:[s*.6,.2,0],soft:.3});b.put(t,{p:[x,y,z],r});}
 {const t=new Bo(),x=9.2,z=8.2;for(const s of [-1,1]){t.ring(.42,.07,C.goSam,{p:[0,.45,s*.55],n:20});for(let i=0;i<6;i++)t.tube(.03,.03,.8,C.go,{p:[0,.45,s*.55],r:[0,0,i*Math.PI/6],n:5});t.rope([[-.7,.62,s*.4],[.6,.66,s*.4],[1.6,.42,s*.34]],.05,C.go,{n:6});}t.box(1.5,.1,.95,C.goSang,{p:[0,.72,0],soft:.3});for(const s of [-1,1])t.box(1.5,.3,.07,C.go,{p:[0,.9,s*.47],soft:.3});for(let i=0;i<14;i++)t.ball(.17,i%3?0xe8803c:0x8fb84a,{p:[-.55+(i%5)*.27,.93+(i>9?.18:0),-.25+(i%3)*.25],s:[1,.8,1],n:9});b.put(t,{p:[x,h(x,z),z],r:.6});}
 const fence=(p,q)=>{const n=Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/.95);for(let i=0;i<=n;i++){const x=lerp(p[0],q[0],i/n),z=lerp(p[1],q[1],i/n),y=h(x,z);b.tube(.055,.065,.95,C.tre,{p:[x,y+.42,z],n:7});if(i<n){const x2=lerp(p[0],q[0],(i+1)/n),z2=lerp(p[1],q[1],(i+1)/n),y2=h(x2,z2);for(const k of [.35,.7])b.rope([[x,y+k,z],[(x+x2)/2,(y+y2)/2+k+.02,(z+z2)/2],[x2,y2+k,z2]],.04,C.tre,{n:6,steps:4});}}};
 fence([10.4,-10],[17.6,-10.6]);fence([17.6,-10.6],[20.4,-5]);fence([19.6,8.6],[15.8,12]);fence([-5,18.4],[-.6,20.4]);fence([4.8,24],[9.4,20]);
 return [b.mesh(),l.mesh(lampMaterial,false)];
}
// ---- What the mayor can build. Prices are those of the present game. -------------------
function schoolBlocks(b,l){
 b.box(4.5,.3,4.2,C.da,{p:[0,.12,0]});b.box(3.9,1.7,2.5,0xffe2a0,{p:[0,1.1,-.45]});for(const x of [-1.95,-.65,.65,1.95])b.tube(.11,.12,1.8,C.son,{p:[x,1.15,1.35]});
 for(const x of [-1.25,1.25]){l.box(.8,.72,.06,0xffe08a,{p:[x,1.2,.82]});b.box(.94,.1,.14,C.go,{p:[x,.8,.84]}).box(.94,.1,.14,C.go,{p:[x,1.6,.84]}).box(.07,.76,.12,C.go,{p:[x,1.2,.85]});}
 b.box(.86,1.3,.12,C.ngoc,{p:[0,.92,.84]});b.box(.09,.09,.09,C.vang,{p:[.28,.92,.93]});roof(b,{w:2.45,d:2.05,h:1.15,ridge:1.4,y:2.08,lift:.42});
 b.box(1.5,.42,.12,C.son,{p:[0,2.02,2.14]}).box(1.3,.24,.05,C.vang,{p:[0,2.02,2.21]});
 b.tube(.045,.05,3,C.daSang,{p:[-2,1.6,1.9]});[[.8,C.ngoc],[.6,C.vang],[.4,C.hong],[.2,C.son]].forEach(([w,c],i)=>b.box(w,w,.05+i*.03,c,{p:[-1.53,2.66,1.9]}));
 for(const x of [1.2,1.8]){b.box(.5,.08,.3,C.goSang,{p:[x,.52,1.75]}).box(.08,.3,.24,C.goSam,{p:[x-.17,.36,1.75]}).box(.08,.3,.24,C.goSam,{p:[x+.17,.36,1.75]});}
}
function homeBlocks(b,l){
 b.box(3.9,.3,3.7,C.da,{p:[0,.12,0]});b.box(3,1.7,2.6,0xbfe3ee,{p:[0,1.1,-.1]});for(const x of [-1.5,1.5])b.tube(.11,.12,1.75,C.go,{p:[x,1.12,1.22]});
 b.box(.8,1.3,.12,C.son,{p:[-.6,.9,1.22]});b.box(.09,.09,.09,C.vang,{p:[-.34,.9,1.31]});l.box(.72,.66,.06,0xffe08a,{p:[.68,1.25,1.22]});b.box(.86,.1,.14,C.go,{p:[.68,.88,1.24]}).box(.86,.1,.14,C.go,{p:[.68,1.62,1.24]}).box(.07,.7,.12,C.go,{p:[.68,1.25,1.25]});
 roof(b,{w:2.1,d:1.95,h:1.2,ridge:1.05,y:2.05,lift:.32,kind:'ngoc'});b.box(.86,.2,.28,C.goSang,{p:[.68,.72,1.4]});for(let i=0;i<5;i++)b.box(.14,.14,.14,[0xff94ab,0xffc02e,0xffffff][i%3],{p:[.36+i*.16,.88,1.42]});
}
function gardenBlocks(b){
 b.box(4.2,.2,3.8,0x8a552c,{p:[0,.06,0]});for(let i=0;i<4;i++){const z=-1.35+i*.88;b.box(3.7,.18,.5,0x6f4020,{p:[0,.2,z]});for(let k=0;k<7;k++){const x=-1.56+k*.52;b.box(.17,.2,.17,i%2?0xf07a28:0x57b53a,{p:[x,.36,z]});b.box(.09,.22,.09,0x35862f,{p:[x,.54,z]});b.box(.2,.08,.08,0x57b53a,{p:[x,.6,z]});}}
 for(const s of [-1,1]){for(let i=0;i<9;i++)b.brick(.12,.6,.12,C.goSang,{p:[-2.1+i*.525,.42,s*1.95]});b.brick(4.3,.1,.07,C.go,{p:[0,.5,s*1.95]});}b.tube(.05,.05,1.5,C.go,{p:[1.9,.9,-1.6]});b.box(.8,.1,.1,C.go,{p:[1.9,1.2,-1.6]}).box(.36,.36,.36,0xffd2a0,{p:[1.9,1.65,-1.6]}).box(.62,.09,.62,C.rom,{p:[1.9,1.86,-1.6]}).box(.36,.12,.36,C.rom,{p:[1.9,1.95,-1.6]}).box(.42,.5,.24,C.cham,{p:[1.9,1.18,-1.6]});
}
export const buildings={school:{name:'Trường làng',note:'Mở lớp học cho trẻ',cost:[28,20,6],blocks:schoolBlocks},house:{name:'Nhà ở',note:'Đón thêm cư dân',cost:[18,10,0],blocks:homeBlocks},garden:{name:'Vườn cây',note:'Trồng rau cho làng',cost:[18,6,0],blocks:gardenBlocks}};

export function village(){
 const g=new THREE.Group(),br=bridge(4),boat=sampan();
 g.add(communalHouse(),house(13.4,-7.4,-.42,{kind:'ngoi',seed:1}),house(18.2,4.4,-1.45,{kind:'rom',wall:0xe8b577,shutter:C.ngoc,seed:2}),house(11.4,14.6,-2.5,{kind:'ngoc',wall:C.kem,shutter:C.son,seed:3}),house(-3.6,13.6+3.4,2.2,{kind:'hong',wall:0xf4d9b0,shutter:C.ngoc,seed:4,w:2,d:1.7}),
  stall(-5.3,8.9,1.0,C.son,C.kem,[0xf2a03c,0xd9483b,0x9cc04a,0xf5cf55]),stall(8.7,11,-2.35,C.ngoc,C.kem,[0xff9fb4,0xf5cf55,0xe8803c,0x9cc04a]),well(-4,-2.9),gate(2.6,21.4),br.g,...belongings(),boat);
 return {g,bridge:br,boat};
}
// Solid things to walk around: circles, and turned boxes.
export const walls=[{x:-6.2,z:-9,r:1.75},{x:-4,z:-2.9,r:1.4},{x:.55,z:21.4,r:.8},{x:4.65,z:21.4,r:.8},{x:9.2,z:8.2,r:1.1},
 {x:13.4,z:-7.4,a:-.42,w:2.75,d:2.35},{x:18.2,z:4.4,a:-1.45,w:2.75,d:2.35},{x:11.4,z:14.6,a:-2.5,w:2.75,d:2.35},{x:-3.6,z:17,a:2.2,w:2.5,d:2.1},{x:-5.3,z:8.9,a:1,w:1.5,d:.75},{x:8.7,z:11,a:-2.35,w:1.5,d:.75},
 {x:3,z:-16.3,a:0,w:5.2,d:.5},{x:-1.9,z:-14.9,a:0,w:.35,d:1.5},{x:7.9,z:-14.9,a:0,w:.35,d:1.5},{x:-.4,z:-12.8,r:.8},{x:3.2,z:-15.1,a:0,w:1.4,d:.6},
 ...[[-4.9,2.75],[-2.5,2.75],[2.5,2.75],[4.9,2.75],[-4.9,0],[4.9,0]].map(([x,z])=>({x:3+x,z:z-13.4,r:.36})),
 ...[[-4.4,1],[-1.2,8.9],[7.4,7],[8.7,.3],[-2.6,-7.3],[8.8,-7.6],[.6,17],[5,17],[-8.7,6.3],[12.4,5]].map(([x,z])=>({x,z,r:.28}))];

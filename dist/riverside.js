// Earth scenery. Coordinates stay local to the owning plot, including the
// bevels cut into its exposed edges. None of these meshes defines a route.
import {noise,key,directions} from './world.js';
import {LAMP,LEAF,SOIL,WOOD,rise} from './world-geometry.js';

const tau=Math.PI*2;
export const groundZ=t=>t.wet?-.07:t.height*rise;
const rock=[0x978577,0xb9a792,0x857d71,0xc6b89f];
const leaves=[
 [0x23824a,0x37a24a,0x6cc244,0xb4de58],
 [0x1f7a45,0x329345,0x5cb23f,0x98cf4a],
 [0xd0702f,0xea8c35,0xf8b045,0xffd56a],
 [0x255d57,0x478e71,0x93bc97,0xe6f6f9]
];

function stone({box},x,y,z,r,col){
 box(x,y,z,r*1.7,r*1.5,r*.7,col,r*1.25,r*1.1);
}
// Three upright blades, square like everything else in the village.
function tuft({box},x,y,z,h,angle){
 for(let i=0;i<3;i++){
  const a=angle+2.1*i,r=h*.26;
  box(x+Math.cos(a)*r,y+Math.sin(a)*r,z,.032,.032,h*(.95-i*.2),[0x5fae35,0x7cc443,0x4b9330][i],.022,.022);
 }
}
function reeds({box},x,y){
 for(let i=0;i<3;i++){
  const u=x+(i-1)*.06,v=y+.04*i,h=.24+.08*i;
  box(u,v,0,.02,.02,h,0x6fa33a);box(u,v,h-.02,.045,.045,.11,0xb87a45);
 }
}

export function bamboo({box},season){
 const [,mid,light]=leaves[season];
 for(const i of [-1,0,1]){
  const x=.26+i*.09,y=.17*i,h=.62+i*.15;
  for(let k=0;k<4;k++)box(x,y,h*k/4,.05,.05,h/4-.012,k%2?0xa6c84a:0x86b13c);
  box(x,y,h-.16,.2,.2,.13,LEAF+mid);box(x+.05,y-.03,h-.02,.15,.15,.12,LEAF+light);
 }
}

// Trees are piles of leaf blocks: broad ones, tall ones, and in spring a few in flower.
export function grove(part,t,seed,season,lite,low){
 const {x,y}=t,{box}=part;
 const variant=noise(seed+137,x,y),angle=t.detail*tau;
 const [dark,mid,light,cap]=leaves[season];
 const u=.07*Math.cos(angle),v=.07*Math.sin(angle),leaf=(a,b,h,w,l,col)=>box(a,b,h,w,w,l,LEAF+col);
 if(low){
  leaf(u,v,0,.36,.2,mid);leaf(u-.12,v+.06,.1,.22,.17,light);
  return;
 }
 const size=.72+.4*variant;
 if(variant<.24){
  const h=.2*size;
  box(u,v,0,.12,.12,h+.05,WOOD+0x8a5432);
  for(let i=0;i<4;i++)leaf(u,v,h+i*.21*size,(.62-.135*i)*size,.225*size,[dark,mid,mid,light][i]);
  return;
 }
 const flower=season===0&&variant>.9,[a,b,c]=flower?[0xf2829f,0xffa9bd,0xffd3dc]:[dark,mid,light],h=.42*size;
 box(u,v,0,.15*size,.15*size,h+.06,WOOD+0x8a5432,.12*size,.12*size);
 if(!lite)for(const k of [0,1])box(u+.09*Math.cos(angle+k*2.6),v+.09*Math.sin(angle+k*2.6),0,.09,.09,.06,WOOD+0x74452a);
 leaf(u,v,h,.62*size,.4*size,b);
 leaf(u,v,h+.38*size,.42*size,.2*size,c);
 for(let i=0;i<(lite?2:4);i++){
  const q=angle+i*tau/4+.4,r=.27*size;
  leaf(u+r*Math.cos(q),v+r*Math.sin(q),h+(.02+.07*(i%3))*size,(.34-.03*(i%2))*size,.27*size,i%2?b:a);
 }
 if(!lite&&!flower&&variant>.6)for(let i=0;i<4;i++){
  const q=angle+i*1.73;box(u+.32*size*Math.cos(q),v+.32*size*Math.sin(q),h+.14*size,.075,.075,.075,season===2?0xffd166:0xff7f50);
 }else if(!lite&&!flower)leaf(u+.09*size,v-.08*size,h+.56*size,.2*size,.1*size,cap);
}

// Terraces are cut straight, like steps of toy bricks: turf, a turf lip, then two bands of
// soil. The last band meets the adjacent tile and skirts moving water.
export function meadow(part,s,t,top,lite,clear){
 const {x,y}=t,{point,quad,triangle}=part,seed=s.v.seed;
 const centre=point(0,0,0),snow=s.weather.sky==='snow';
 for(const [dx,dy] of directions){
  const next=s.tile(x+dx,y+dy);
  const bottom=groundZ(next)-groundZ(t);
  const at=(d,z)=>point(dx*.5-dy*d,dy*.5+dx*d,z);
  triangle(centre,at(-.5,0),at(.5,0),top);
  if(bottom>=0)continue;
  const bank=next.wet,k=key(x+dx,y+dy);
  const bare=clear||s.v.buildings[k]||s.preview?.plot&&key(s.preview.plot.x,s.preview.plot.y)===k;
  const random=i=>noise(seed+59*i,x*3+dx,y*3+dy);
  const levels=[0,-Math.min(-bottom*.6,.085),bottom*.77,bottom-(bank?.023:0)];
  const bands=[snow?0xcfe6ea:t.shore?0xf0c987:0x4f9c35,random(12)<.5?0xc98a55:0xbd7c4a,bank?0x8a6148:0xa56c42];
  bands.forEach((col,i)=>quad(at(-.5,levels[i+1]),at(.5,levels[i+1]),at(.5,levels[i]),at(-.5,levels[i]),col));
  if(bare)continue;
  const r=random(21),d=(random(22)-.5)*.52;
  const place=(dist,offset)=>[dx*dist-dy*offset,dy*dist+dx*offset];
  if(bank&&r>.41){
   const radius=.095+r*.107;
   stone(part,...place(.506,d),bottom-.024,radius,rock[Math.floor(4*r)]);
   if(!lite)stone(part,...place(.52,d-.17),bottom-.015,radius*.57,rock[1]);
  }
  if(lite||snow)continue;
  if((bank&&r<.68)||r>.83){
   const [u,v]=place(.294,-d*.75);
   const tall=bank&&r<.53;
   tuft(part,u,v,0,tall?.28:.16,r*tau);
   if(tall)reeds(part,u,v);
   if(r>.7)stone(part,...place(.29,-d+.114),0,.082,rock[2]);
  }

 }
}

// Paving on a grid of six to a plot. Arms reach the edge only where the walk goes on.
const paving=[0xf3d9a6,0xe9c78e,0xf8e4ba,0xdfba80];
export function trail(part,t,street,lite){
 const {box}=part,{x,y}=t,arms=[[1,0],[0,1],[-1,0],[0,-1]].filter(([dx,dy])=>street.has(key(x+dx,y+dy)));
 box(0,0,.003,.37,.37,.012,SOIL+0xc08d56);
 for(const [dx,dy] of arms)box(dx*.34,dy*.34,.003,dx?.32:.37,dy?.32:.37,.012,SOIL+0xc08d56);
 if(lite){
  box(0,0,.016,.31,.31,.006,paving[0]);
  for(const [dx,dy] of arms)box(dx*.33,dy*.33,.016,dx?.34:.31,dy?.34:.31,.006,paving[0]);
  return;
 }
 const slab=(i,j)=>{const k=Math.abs(Math.floor(noise(91,x*6+i,y*6+j)*4))%4;box((i-2.5)/6,(j-2.5)/6,.012,.15,.15,.022,paving[k]);};
 for(const i of [2,3])for(const j of [2,3])slab(i,j);
 for(const [dx,dy] of arms)for(const k of [0,1])for(const j of [2,3]){
  if(dx)slab(dx>0?4+k:k,j);else slab(j,dy>0?4+k:k);
 }
}

// The walk crosses the lawn to the wall of the house it serves.
export function doorstep({box},{x,y},streets,snow){
 if(snow)return;
 for(const [dx,dy] of [[1,0],[0,1],[-1,0],[0,-1]]){
  if(!streets.get(key(x+dx,y+dy))?.has(key(x,y)))continue;
  box(dx*.4,dy*.4,.003,dx?.2:.37,dy?.2:.37,.012,SOIL+0xc08d56);
  for(const j of [-1,1])box(dx*.42+(dx?0:j/12),dy*.42+(dy?0:j/12),.012,.15,.15,.022,paving[j+1]);
 }
}

// A notched lotus leaf with five cupped petals, entirely on its water tile.
export function lotus({point,triangle,round},t){
 const angle=t.detail*tau,u=.15*Math.sin(angle),v=.13*Math.cos(angle);
 const pad=(x,y,r,z)=>{
  const edge=i=>point(x+r*Math.cos(angle+i*tau/10),y+r*Math.sin(angle+i*tau/10),z+.014);
  for(let i=0;i<9;i++)triangle(point(x,y,z),edge(i),edge(i+1),i%2?0x469444:0x69ae47);
 };
 pad(u,v,.216,.009);
 pad(-u,-v,.129,.026);
 for(let i=0;i<5;i++){
  const a=i*tau/5;
  round(u+.055*Math.cos(a),v+.055*Math.sin(a),.033,.054,.014,.114,i%2?0xff89a4:0xffc1cb,5);
 }
 round(u,v,.055,.053,.038,.093,0xffde6b,6);
}

export const fireCentre=[-.155,.136];
export function hearth({round,box,point,triangle}){
 // Leave the east side open for the workers and the path to the school.
 const [x,y]=fireCentre;
 round(0,0,.004,.499,.49,.048,SOIL+0xe2af70,16);
 round(x,y,.052,.287,.29,.014,0x845237,12);
 for(let i=0;i<11;i++){
  const a=tau*i/11;
  round(x+.229*Math.cos(a),y+.229*Math.sin(a),.057,.078,.061,.085+i%3*.012,rock[i%4],6);
 }
 for(const k of [-1,1]){
  box(x,y+k*.084,.075,.37,.085,.074,0x703921,.335,.067);
  box(x+k*.076,y,.144,.087,.357,.062,0xb46633,.068,.325);
 }
 // Flame tongues are tapered, leaning solids, lit like existing lanterns.
 for(const [u,v,r,h,lean,col] of [[0,0,.134,.52,.064,0xff7830],[-.104,.035,.079,.31,-.066,0xffb422],
  [.012,.092,.094,.39,-.031,0xffdf45],[.085,-.055,.074,.3,.083,0xffcc32],[-.035,.133,.057,.211,.024,0xfff8ac]]){
  const cx=x+u,cy=y+v;
  round(cx,cy,.157,r*.6,r,.137,LAMP+col,6);
  const p=i=>point(cx+r*Math.cos(tau*i/6),cy+r*Math.sin(tau*i/6),.294);
  const tip=point(cx+lean,cy,.188+h);
  for(let i=0;i<6;i++)triangle(p(i),p(i+1),tip,LAMP+col);
 }
}

// Things that tell you this is a Vietnamese village: a well, a hay stack, a village gate,
// water jars under an areca palm, storks in the wet field. And what a feast adds.
import {LAMP,WOOD,CLOTH,LEAF,ROOF} from './world-geometry.js';
import {key} from './world.js';
import {hash} from './questions.js';
const wood=WOOD+0x8a5a34,red=0xc33d27,gold=0xf2b632,cream=0xfff0cf,stone=0xb3ad9b,leaf=LEAF+0x4f9b42;
const props={
 gieng({box,round}){
  round(0,0,0,.27,.27,.05,0xc9c2ac,12);round(0,0,.05,.19,.18,.16,stone,12);round(0,0,.20,.145,.145,.012,0x2f6f86,12);
  for(const k of [-1,1])box(k*.2,0,.03,.04,.04,.52,wood);box(0,0,.53,.50,.045,.04,wood);round(0,0,.30,.045,.05,.07,0x9a5a32,8);box(0,0,.36,.008,.008,.17,cream);
  box(0,0,.60,.56,.32,.03,ROOF+0xc4492f,.42,.08);
 },
 rom({round}){round(0,0,0,.27,.33,.20,0xe3b34f,12);round(0,0,.20,.33,.25,.20,0xedc364,12);round(0,0,.40,.25,.05,.22,0xe3b34f,12);round(0,0,.58,.018,.018,.14,wood,6);round(.30,.10,0,.10,.07,.10,0xedc364,8);},
 cong({box,round}){
  for(const k of [-1,1]){box(k*.27,0,0,.17,.20,.56,cream);box(k*.27,0,.56,.21,.24,.04,ROOF+0x8f3626);box(k*.27,.105,.10,.07,.008,.34,red);for(let i=0;i<3;i++)box(k*.27,.112,.16+i*.10,.03,.004,.05,gold);round(k*.27,0,.60,.03,.05,.08,gold,8);}
  box(0,0,.52,.42,.18,.10,cream);box(0,0,.62,.56,.28,.05,ROOF+0xc4492f,.44,.10);box(0,0,.71,.34,.16,.07,cream);box(0,0,.78,.46,.26,.05,ROOF+0xc4492f,.30,.06);box(0,.096,.54,.22,.006,.06,red);
 },
 cau({box,round}){
  round(-.14,-.08,0,.035,.03,.92,0xb9a98a,7);round(-.14,-.08,.88,.04,.035,.10,leaf,7);
  for(let i=0;i<7;i++){const a=i*.9;box(-.14+.14*Math.cos(a),-.08+.14*Math.sin(a),.93-.03*(i%2),.24*Math.abs(Math.cos(a))+.05,.24*Math.abs(Math.sin(a))+.05,.025,leaf);}
  for(let i=0;i<4;i++)round(-.14+.06*Math.cos(i*1.6),-.08+.06*Math.sin(i*1.6),.80,.025,.02,.05,0xe8973a,6);
  for(const [x,y,k] of [[.16,.10,1],[.02,.24,.8],[.28,-.10,.7]]){round(x,y,0,.07*k,.11*k,.10*k,0x7a4a30,10);round(x,y,.10*k,.11*k,.08*k,.09*k,0x8a5636,10);round(x,y,.19*k,.075*k,.075*k,.008,0x5aa7b8,10);}
 },
 co({box,round}){
  for(const [x,y,s] of [[-.12,.05,1],[.17,-.12,.85]]){for(const k of [-1,1])box(x+k*.022,y,0,.01,.01,.13*s,0x4a4038);round(x,y,.13*s,.065*s,.045*s,.08*s,0xffffff,8);round(x+.05*s,y,.19*s,.02*s,.014*s,.11*s,0xffffff,6);round(x+.055*s,y,.29*s,.028*s,.02*s,.035*s,0xffffff,6);box(x+.10*s,y,.30*s,.07*s,.012,.012,gold);}
  for(let i=0;i<9;i++)box(-.32+i%3*.3,-.3+Math.floor(i/3)*.3,0,.02,.02,.13,LEAF+0x7fb04a);
 }
};
const order=['hoi','cong','gieng','rom','cau','co'];
// Open tiles inside the village, always the same for one layout. Building there
// simply moves the thing to the next open tile.
export function queSpots(s){
 if(s.v.planet!=='earth'||s.hushQue)return new Map();
 if(s.queSig===s.routeSig&&s.queSeen===s.v)return s.queMap;
 const open=[];
 for(let x=-7;x<=5;x++)for(let y=-6;y<=5;y++){
  const t=s.tile(x,y),k=key(x,y);
  if(t.wet||t.shore||t.vegetation||t.stone||s.v.buildings[k]||s.streets.has(k))continue;
  const near=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,b])=>s.streets.has(key(x+a,y+b))||s.v.buildings[key(x+a,y+b)]),far=Math.abs(x+1)+Math.abs(y+1);
  open.push({k,near,far,x,y,r:hash(s.v.seed+'|que|'+k)%1000});
 }
 const map=new Map(),apart=p=>[...map.values()].every(q=>Math.abs(q.x-p.x)+Math.abs(q.y-p.y)>2);
 for(const kind of order){
  const list=open.filter(p=>!map.has(p.k)&&(kind==='co'||kind==='rom'?p.far>3:p.near&&p.far>(kind==='hoi'?0:1)&&(kind!=='hoi'||p.far<6))&&apart(p)).sort((a,b)=>kind==='hoi'?a.far-b.far||a.r-b.r:a.r-b.r);
  if(list[0])map.set(list[0].k,{kind,x:list[0].x,y:list[0].y});
 }
 s.queSig=s.routeSig;s.queSeen=s.v;s.queMap=map;return map;
}
export function queProp(part,kind,feast){if(kind==='hoi')return feast&&feastTile(part,feast);props[kind](part);if(feast==='tet'&&kind==='cong')for(const k of [-1,1])blossom(part,k*.42,.18,.8,0xee7f8c);if(feast==='den'&&kind==='cong')part.round(0,.16,.40,.07,.05,.12,LAMP+0xff5a3a,8);}
function blossom({box,round},x,y,k,col){
 round(x,y,0,.05*k,.07*k,.10*k,0x2f6fa8,8);box(x,y,.10*k,.022,.022,.22*k,wood);
 for(let i=0;i<9;i++){const a=i*2.4,r=.03+.012*i;round(x+r*Math.cos(a),y+r*Math.sin(a),(.24+.026*i)*k,.042*k,.034*k,.05*k,i%4===3?leaf:col,6);}
}
function star({point,triangle},x,y,z,r,col){
 const at=(i,q)=>point(x+Math.sin(i*Math.PI/5)*q,y,z+Math.cos(i*Math.PI/5)*q),c=point(x,y,z);
 for(let i=0;i<10;i++){const a=at(i,i%2?r*.42:r),b=at(i+1,i%2?r:r*.42);triangle(c,a,b,LAMP+col);triangle(c,b,a,LAMP+col);}
}
// One tile beside the square belongs to the feast.
export function feastTile(part,look){
 const {box,round}=part;
 if(look==='tet'){
  // A great peach tree in a blue jar, a kumquat, red couplets and a stack of square cakes.
  round(-.14,-.10,0,.13,.17,.20,0x2f6fa8,12);round(-.14,-.10,.20,.18,.15,.03,cream,12);box(-.14,-.10,.2,.05,.05,.42,wood);
  for(let i=0;i<26;i++){const a=i*2.4,r=.05+.0115*i;round(-.14+r*Math.cos(a),-.10+r*Math.sin(a)*.9,1.12-.024*i,.075,.055,.09,[0xee7f8c,0xf7a8b0,0xee7f8c,0xd95f72][i%4],6);}
  round(.30,-.16,0,.09,.12,.14,red,10);round(.30,-.16,.14,.17,.05,.40,leaf,9);for(let i=0;i<12;i++){const a=i*2.4,h=.18+.026*i,r=.165*(1-(h-.14)/.52);round(.30+r*Math.cos(a),-.16+r*Math.sin(a),h,.032,.026,.05,0xf59a23,6);}
  for(const [x,z] of [[.10,0],[.27,0],[.185,.09]]){box(x,.28,z,.155,.155,.085,0x4f9b42);box(x,.28,z+.086,.155,.022,.004,0xf3e2ad);box(x,.28,z+.087,.022,.155,.004,0xf3e2ad);}
  for(const k of [-1,1]){box(-.27+k*.10,.34,0,.03,.03,.62,wood);box(-.27+k*.10,.36,.12,.11,.012,.46,red);for(let i=0;i<4;i++)box(-.27+k*.10,.37,.17+i*.105,.05,.006,.055,gold);}
 }else if(look==='den'){
  box(0,-.05,0,.05,.05,1.25,wood);star(part,0,0,1.0,.34,0xff4a2a);star(part,0,.02,1.0,.17,0xffc23e);round(0,-.05,0,.16,.13,.08,stone,10);
  for(const [x,y,c] of [[-.36,.22,0x4fc3a1],[.36,.22,0xffc23e],[-.32,-.32,0xff5a3a],[.32,-.32,0x8f7bff]]){box(x,y,0,.022,.022,.46,wood);round(x,y,.42,.075,.06,.15,LAMP+c,8);}
  round(0,.30,0,.17,.17,.05,wood,12);round(0,.30,.05,.07,.07,.05,0xd98a3a,10);for(let i=0;i<4;i++)round(.11*Math.cos(i*1.57),.30+.11*Math.sin(i*1.57),.05,.04,.03,.06,[0xf59a23,0xd93f33,0x8fcb4e,0xf2c14e][i],7);
 }else if(look==='co'){
  for(let i=0;i<5;i++){const x=-.38+i*.19,h=.75+.12*(i%2);box(x,-.05+.12*(i%2),0,.026,.026,h,wood);box(x+.075,-.05+.12*(i%2),h-.24,.14,.012,.22,CLOTH+[red,gold,0x2f6fa8,0x4f9b42,red][i]);}
  round(.05,.30,.08,.17,.17,.22,red,12);round(.05,.30,.30,.16,.16,.01,cream,12);for(const k of [-1,1])box(.05+k*.14,.30,0,.03,.12,.12,wood);
 }else for(let i=0;i<9;i++){const x=-.32+i%3*.32,y=-.30+Math.floor(i/3)*.30;round(x,y,0,.08,.10,.12,0xc9743a,8);round(x,y,.12,.10,.08,.12,leaf,7);for(let j=0;j<3;j++)round(x+.05*Math.cos(j*2.1),y+.05*Math.sin(j*2.1),.23,.045,.03,.05,[0xffd75b,0xf08cb4,0xffffff,0xee7f8c][(i+j)%4],6);}
}
// Every house joins in at its own door.
export const feastDoors=new Set(['house','school','market','library','hall','workshop']);
export function feastDoor(part,b,look){
 const {box}=part;
 if(look==='tet'){for(const k of [-1,1]){box(k*.30,.455,.12,.075,.012,.30,red);for(let i=0;i<3;i++)box(k*.30,.463,.16+i*.09,.034,.004,.045,gold);}if((b.x+b.y)%2)blossom(part,.44,.47,1.1,0xee7f8c);else blossom(part,-.44,.47,1.1,0xf2a52e);}
 else if(look==='den'){box(.40,.47,0,.022,.022,.60,wood);box(.34,.47,.58,.14,.018,.018,wood);star(part,.29,.48,.47,.10,(b.x+b.y)%2?0xff5a3a:0xffc23e);}
 else if(look==='co'){box(.40,.47,0,.024,.024,.72,wood);box(.32,.47,.52,.16,.012,.17,CLOTH+[red,gold,0x2f6fa8,0x4f9b42][Math.abs(b.x*3+b.y)%4]);}
}

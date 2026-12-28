// What a craft village leaves outside its doors, and its workplace on the square.
import {LAMP,WOOD,CLOTH} from './world-geometry.js';
const wood=WOOD+0x8a5a34,red=0xc33d27,gold=0xe9b13c,blue=0x2f6fa8,cream=0xf7ecd2,ink=0x2b211c,green=0x5c8a3f;
const silk=[0xd8406a,0xe9b13c,0x3aa394,0x7d5bb8,0xe8743a];
export const guildDoors=new Set(['house','market','workshop','school','library','hall']);
const jar=({round},x,y,z,k,col,band=cream)=>{round(x,y,z,.045*k,.085*k,.07*k,col,9);round(x,y,z+.07*k,.085*k,.05*k,.07*k,col,9);round(x,y,z+.068*k,.087*k,.087*k,.018*k,band,9);round(x,y,z+.14*k,.055*k,.06*k,.02*k,col,9);};
const hat=({round},x,y,z,k=1)=>{round(x,y,z,.13*k,.012,.10*k,0xf3e2ad,12);round(x,y,z-.004,.133*k,.133*k,.008,0xc9a35a,12);};
function sheet({point,quad},x,y,z,w,h,col,sag=.02){
 const at=(u,v)=>point(x+u*w,y+sag*Math.sin(u*Math.PI*2),z-v*h);
 for(let i=0;i<3;i++){const a=at(i/3,0),b=at((i+1)/3,0),c=at((i+1)/3,1),d=at(i/3,1);quad(a,b,c,d,CLOTH+col);quad(d,c,b,a,CLOTH+col);}
}
function line({box},x,y,w,h){for(const k of [0,1])box(x+k*w,y,0,.028,.028,h,wood);box(x+w/2,y,h-.02,w,.014,.014,0xe8d6a8);}
const mod=(n,m)=>((n%m)+m)%m;
const doors={
 gom(p,n){jar(p,.30,.50,0,1.15,[blue,0xb5542f,0x3d8f7a][n%3]);jar(p,.46,.48,0,.95,[0xb5542f,cream,blue][n%3],blue);jar(p,.38,.49,.155,.8,[cream,blue,0xd98a4a][n%3],red);if(n%2)jar(p,-.46,.50,0,.9,0x7a4a30,gold);},
 lua(p,n){line(p,.02,.51,.48,.50);for(let i=0;i<3;i++)sheet(p,.04+i*.155,.51,.48,.135,.30+.05*((n+i)%2),silk[(n+i)%5]);},
 tranh(p,n){
  line(p,.02,.51,.48,.44);
  for(let i=0;i<3;i++){const x=.05+i*.155,c=[red,green,gold][(n+i)%3];sheet(p,x,.51,.42,.125,.22,cream,.004);for(const s of [-1,1]){p.box(x+.062,.51+s*.007,.25,.07,.004,.09,c);p.box(x+.062,.51+s*.008,.34,.035,.004,.04,ink);}}
 },
 non(p,n){p.box(.26,.50,.10,.50,.05,.025,wood);for(const k of [0,.5])p.box(.02+k,.50,0,.03,.03,.12,wood);for(let i=0;i<3;i++)for(let j=0;j<1+((n+i)%3);j++)hat(p,.09+i*.17,.50,.125+j*.035,.62);}
};
const places={
 gom(p){const {box,round}=p;round(-.38,.36,0,.17,.17,.10,0xa5532f,10);round(-.38,.36,.10,.17,.12,.12,0xb9643a,10);round(-.38,.36,.22,.12,.05,.08,0xa5532f,10);round(-.38,.36,.30,.045,.045,.10,0x7a3c24,8);box(-.38,.53,.02,.12,.02,.11,LAMP+0xff9a2e);jar(p,-.14,.46,0,.8,blue);jar(p,-.20,.30,0,.7,cream,red);},
 lua(p){const {box}=p;for(const x of [-.52,-.24])for(const y of [.24,.50])box(x,y,0,.03,.03,y>.4?.24:.40,wood);box(-.38,.50,.22,.32,.04,.03,wood);box(-.38,.24,.38,.32,.04,.03,wood);for(let i=0;i<9;i++)box(-.48+i*.025,.37,.22,.008,.24,.012,silk[i%5],.008,.24);sheet(p,-.49,.53,.22,.22,.20,silk[0],.004);box(-.38,.60-.04,0,.24,.09,.10,wood);},
 tranh(p){const {box,round}=p;box(-.38,.38,.20,.34,.26,.03,wood);for(const x of [-.52,-.24])for(const y of [.28,.48])box(x,y,0,.03,.03,.20,wood);box(-.43,.38,.23,.14,.18,.012,cream);box(-.43,.38,.243,.08,.10,.006,red);box(-.29,.34,.23,.10,.12,.05,0x7a4a2b);[red,gold,green].forEach((c,i)=>round(-.33+i*.055,.48,.23,.022,.026,.035,c,7));},
 non(p){const {box}=p;box(-.38,.36,0,.045,.045,.62,wood);for(let i=0;i<3;i++){const h=.18+i*.16;box(-.38,.36,h,.38-i*.08,.02,.02,wood);for(const k of [-1,1])hat(p,-.38+k*(.15-.035*i),.37,h-.10,.72);}hat(p,-.38,.36,.62,1);}
};
export function guildMesh(part,b,guild){
 if(!guild||!Object.hasOwn(doors,guild))return;
 if(b.type==='plaza'&&b.starter)places[guild](part);
 else if(guildDoors.has(b.type))doors[guild](part,mod(b.x*3+b.y*5,6));
}
// Three steles on stone tortoises, one for each exam passed.
export function steles({box,round},n){
 for(let i=0;i<n;i++){const x=.34,y=-.02-i*.17;round(x,y,0,.075,.055,.05,0x8d9488,8);box(x-.085,y,.015,.05,.05,.035,0x8d9488);box(x,y,.05,.03,.095,.20,0xb8bdb0);round(x,y,.25,.05,.03,.03,0xb8bdb0,8);box(x-.017,y,.10,.006,.05,.10,red);if(i===2)box(x,y,.28,.04,.10,.025,gold);}
}

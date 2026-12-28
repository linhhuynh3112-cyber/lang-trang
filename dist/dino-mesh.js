// Ba sừng, from a warm egg to a ploughing friend. Painted with village
// patterns: indigo cloth on the frill, blue waves of pottery on the flank.
import {LAMP,WOOD,CLOTH,rise} from './world-geometry.js';
import {key,terrainAt,inVillage} from './world.js';

const skin=0x4fa58c,belly=0xf3e0b4,dark=0x2b7467,horn=0xfff2d0,red=0xd84a35,gold=0xffc545,ink=0x2a2330,wood=WOOD+0x8d5a35;
export const dinoSize={egg:1,baby:.62,young:.9,adult:1.24};
export function eggMesh({box,round},time=0){
 const sway=.012*Math.sin(time*5)*(Math.sin(time*.9)>.6?1:0);
 round(0,0,0,.30,.34,.07,0xc99a4c,10);round(0,0,.07,.34,.24,.05,0xe0b661,10);
 for(let i=0;i<9;i++){const a=i*.7;box(.29*Math.cos(a),.29*Math.sin(a),.05,.12,.03,.05,i%2?0xe9c878:0xb98a3e,.05,.02,.2);}
 round(sway,0,.09,.11,.17,.08,0xf6e7c4,10);round(sway,0,.17,.17,.18,.10,0xf6e7c4,10);round(sway*1.6,0,.27,.18,.13,.12,0xf6e7c4,10);round(sway*2,0,.39,.13,.05,.07,0xf6e7c4,10);
 for(let i=0;i<5;i++){const a=i*1.257+.4;box(sway+.165*Math.cos(a),.165*Math.sin(a),.20+.05*(i%2),.06,.06,.06,skin,.03,.03);}
}
// pose: walk phase, plough, rider, time. Facing +y like every other actor.
export function dinoMesh(part,stage,{phase=0,walking=false,time=0,plough=false,rider=null,robe=false}={}){
 const {box,round,contact,point,triangle}=part,small=stage==='baby',big=stage==='adult';
 contact?.(0,0,0,.26,.40,.5);
 const step=walking?.42*Math.sin(phase):0,bob=walking?.012*Math.abs(Math.sin(phase)):.006*Math.sin(time*2),z=.19+bob;
 for(const k of [-1,1]){
  box(k*.13,.17,0,.12,.13,.24,skin,.13,.14,k*step);box(k*.13,-.22,0,.13,.14,.25,skin,.15,.17,-k*step);
  box(k*.13,.235,0,.12,.03,.035,horn);box(k*.13,-.155,0,.13,.03,.035,horn);
 }
 box(0,-.03,z-.02,.30,.50,.06,belly,.36,.56);box(0,-.03,z+.04,.36,.58,.15,skin,.38,.56);box(0,-.04,z+.19,.38,.56,.10,skin,.22,.40);
 // Pottery waves on the flank.
 for(const k of [-1,1])for(let i=0;i<4;i++)box(k*.187,-.24+i*.13,z+.08+.03*(i%2),.012,.085,.045,0xf6efdc,.012,.04);
 if(!small)for(let i=0;i<4;i++)box(0,-.24+i*.12,z+.28,.05,.07,.045,dark,.012,.03);
 const wag=.05*Math.sin(time*3);
 box(wag*.4,-.36,z+.02,.20,.18,.15,skin,.18,.14);box(wag,-.49,z+.03,.13,.16,.10,skin,.11,.12);box(wag*1.8,-.61,z+.04,.07,.13,.06,dark,.05,.08);
 // Head: frill first, then cheeks, beak and three horns.
 const hz=z+(small?.13:.10),hy=.33,nod=.01*Math.sin(time*2.3);
 const f=small?.24:.31,n=9;
 for(let i=0;i<n;i++){
  const a=-.25+i*(Math.PI+.5)/n,b=-.25+(i+1)*(Math.PI+.5)/n,c=point(0,hy-.02,hz+.10),r=f,lift=.09;
  const p=point(r*Math.cos(a),hy-.12,hz+lift+r*Math.sin(a)),q=point(r*Math.cos(b),hy-.12,hz+lift+r*Math.sin(b)),col=CLOTH+(i%2?0x1f5a8a:red);
  triangle(c,p,q,col);triangle(q,p,c,col);
  const m=(a+b)/2;box(r*Math.cos(m),hy-.12,hz+lift+r*Math.sin(m)-.02,.045,.03,.05,gold,.02,.02);
 }
 box(0,hy+.05,hz-.03,.24,.22,.10,skin,.29,.25);box(0,hy+.04,hz+.07+nod,.29,.24,.11,skin,.20,.17);
 box(0,hy+.19,hz-.02+nod,.17,.10,.09,belly,.15,.09);box(0,hy+.255,hz-.02+nod,.10,.05,.08,horn,.06,.03);
 for(const k of [-1,1]){
  const e=small?1.4:1.1;box(k*.135,hy+.10,hz+.045+nod,.022,.07*e,.075*e,0xffffff);box(k*.147,hy+.115,hz+.05+nod,.014,.042*e,.055*e,ink);box(k*.10,hy+.165,hz+.055+nod,.045,.014,.05,ink);
  box(k*.105,hy+.17,hz-.015+nod,.05,.02,.03,0xf79f8d);
  const l=small?.06:big?.24:.15;box(k*.085,hy+.08,hz+.16+nod,.055,.055,l,horn,.014,.014,.55);
 }
 box(0,hy+.215,hz+.06+nod,.045,.045,small?.04:.09,horn,.012,.012,.3);
 if(!small){box(0,-.02,z+.275,.28,.24,.02,CLOTH+red,.24,.22);box(0,-.02,z+.292,.18,.14,.012,CLOTH+gold);round(0,hy-.02,hz-.075,.035,.05,.06,gold,7);}
 if(plough){
  for(const k of [-1,1])box(k*.17,-.42,z+.02,.025,.62,.025,wood);
  box(0,-.72,z-.02,.38,.035,.035,wood);box(0,-.80,0,.05,.10,.24,wood,.04,.04,-.5);box(0,-.80,0,.13,.12,.06,0x68727a,.03,.05);
 }
 if(rider){
  const {skin:face,hair}=rider;
  for(const k of [-1,1])box(k*.15,.02,z+.20,.08,.13,.14,robe?0x9c2217:0x2f6f8f);
  box(0,-.02,z+.30,.20,.16,.20,CLOTH+(robe?0xcf2f22:0x2f8f86),.17,.14);
  for(const k of [-1,1])box(k*.12,.06,z+.36,.05,.18,.05,CLOTH+(robe?0xcf2f22:0x2f8f86));
  box(0,.063,z+.36,.13,.012,.09,robe?gold:0xf7ecd2);
  round(0,-.02,z+.50,.10,.12,.06,face,8);round(0,-.02,z+.56,.12,.10,.10,face,8);
  for(const k of [-1,1])box(k*.04,.10,z+.575,.022,.014,.035,ink);box(0,.105,z+.535,.04,.012,.012,0x9a3d30);
  round(0,-.035,z+.63,.122,.09,.05,robe?ink:hair,8);
  if(robe){round(0,-.03,z+.68,.075,.065,.10,ink,8);for(const k of [-1,1])box(k*.15,-.05,z+.68,.17,.03,.028,ink,.15,.02);box(0,.04,z+.70,.05,.02,.05,gold);
   box(.24,-.14,z+.1,.02,.02,.95,wood);round(.24,-.14,z+1.0,.30,.05,.12,CLOTH+0xe6402c,10);round(.24,-.14,z+.97,.31,.30,.03,CLOTH+gold,10);}
 }
}
// A quiet stretch of open ground near the fields: [from, to] tile centres.
export function dinoYard(v){
 let best=null;
 const ok=(x,y,h)=>{const t=terrainAt(v,x,y);return inVillage(v,x,y)&&!v.buildings[key(x,y)]&&!t.wet&&t.height===h&&!(t.vegetation&&Math.abs(x)+Math.abs(y)>5);};
 for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++){
  const h=terrainAt(v,x,y).height;
  if(!ok(x,y,h)||!ok(x+1,y,h))continue;
  const calf=(x===0||x===-1)&&y===3,score=Math.abs(x-1)+Math.abs(y-2)*1.2+(calf?9:0);
  if(!best||score<best.score)best={x,y,h,score};
 }
 return best;
}
export function dinoSpot(s,time){
 if(!s.dino||s.guestView)return null;
 if(s.dinoSig!==s.routeSig){s.dinoSig=s.routeSig;s.yard=dinoYard(s.v);}
 const g=s.yard;if(!g)return null;
 const night=s.weather?.hour===3,still=s.reduce||s.dino==='egg'||night;
 // Walk over, turn at the end, stop for a breath, walk back.
 const speed=s.dino==='adult'?.16:.24,lap=1/speed,T=2*(lap+3),t=still?0:time%T,back=t>=T/2,u=back?t-T/2:t,f=Math.min(1,u/lap);
 const walking=!still&&u<lap,go=back?1-f:f,turn=u>lap?Math.min(1,(u-lap)/1.2):0;
 const angle=still?Math.PI*.25:(back?Math.PI/2:-Math.PI/2)-(turn*Math.PI);
 return {x:g.x+(still?.4:go),y:g.y,h:g.h,z:g.h*rise+.012,angle,walking,phase:time*7,plough:s.dino==='adult'&&!night,stage:s.dino};
}
export function drawDino(mesh,s,time){
 const p=dinoSpot(s,time);if(!p||s.march?.show)return;
 const part=mesh.part({p:{dino:true,id:-60,x:p.x,y:p.y}},p.x,p.y,p.z,p.angle,dinoSize[p.stage]);
 if(p.stage==='egg')eggMesh(part,s.reduce?0:time);else dinoMesh(part,p.stage,{...p,time:s.reduce?0:time});
}
export {LAMP};

import {LAMP,WOOD,CLOTH,LEAF,rise} from './world-geometry.js';
import {ring,poleSpot,places,speed} from './march-route.js';
import {dinoMesh} from './dino-mesh.js';

const wood=WOOD+0x89503b,gold=0xffc233,cream=0xfff2cf,dark=0x33262f;
const subjectColour={math:0xffb72c,vi:0x5fd07f,en:0xb38cff,khoa:0x8fd14f,cong:0xff8f4a,sudia:0xf26d6d};
export function festRoute(s){
 if(s.festSig!==s.routeSig){s.festSig=s.routeSig;s.festRing=ring(s.v);s.festPole=poleSpot(s.v);}
 return s.festRing;
}
// Distances of every troupe right now, or null when nobody is marching.
export function festSpots(s,time){
 // After an evening has been held, the same troupes stroll out on later nights.
 const m=s.march||(s.fest?.troupes&&s.weather?.hour===3?s.fest:null);
 if(!m||s.mamFocus||s.guestView)return null;
 const r=festRoute(s);
 if(!r)return null;
 const distance=(m.at??Math.max(0,time-(m.start||0)))*speed[m.show?'show':'stroll']+2;
 return {r,d:places(r,m.troupes.length,distance),m};
}

// Follow the troupe being introduced, then pull back for the fireworks.
export function directShow(s,time){
 const m=s.march;
 if(!m?.show)return;
 const now=festSpots(s,time);
 if(!now)return;
 const {r,d}=now,base=s.width<580?70:88,wide=m.fire!=null;
 const q=wide?{x:r.plaza.x+.2,y:r.plaza.y+.2}:r.at(d[Math.min(m.part||0,d.length-1)]-.35);
 const near=Math.min(2.5,Math.max(1.3,s.width/(base*2.7),s.height/(base*4.6)));
 const zoom=wide?Math.max(1,Math.min(near,s.width/(base*4.4))):near,ease=s.reduce?1:.055;
 s.cx+=(q.x-s.cx)*ease;s.cy+=(q.y-s.cy)*ease;s.zoom+=(zoom-s.zoom)*ease;
}
function star(part,x,y,z,k,colour){
 const {round,box}=part;
 box(x,y,z-.3*k,.016,.016,.3*k,wood);
 for(let i=0;i<5;i++){
  const a=i*Math.PI*.4+Math.PI/2;
  part.triangle(part.point(x+.17*k*Math.cos(a),y,z+.17*k*Math.sin(a)),part.point(x+.08*k*Math.cos(a+1),y-.03,z+.08*k*Math.sin(a+1)),part.point(x+.08*k*Math.cos(a-1),y-.03,z+.08*k*Math.sin(a-1)),LAMP+colour);
  part.triangle(part.point(x+.17*k*Math.cos(a),y,z+.17*k*Math.sin(a)),part.point(x+.08*k*Math.cos(a-1),y+.03,z+.08*k*Math.sin(a-1)),part.point(x+.08*k*Math.cos(a+1),y+.03,z+.08*k*Math.sin(a+1)),LAMP+colour);
 }
 round(x,y,z-.05*k,.075*k,.075*k,.1*k,LAMP+0xffe36b,6);
}
function globe({round},x,y,z,k,colour){
 round(x,y,z,.05*k,.1*k,.07*k,LAMP+colour,8);
 round(x,y,z+.07*k,.1*k,.1*k,.05*k,LAMP+colour,8);
 round(x,y,z+.12*k,.1*k,.05*k,.07*k,LAMP+colour,8);
 round(x,y,z+.19*k,.045*k,.045*k,.025*k,gold,6);
 round(x,y,z-.06*k,.008,.022*k,.06*k,0xd23b2a,4);
}
function cloth(part,x,y,z,w,h,colour,wave){
 const n=3,at=(i,v)=>part.point(x+.03*Math.sin(wave+i*1.5)*i/n,y-w*i/n,z+v);
 for(let i=0;i<n;i++){
  const f=1-i/n*.35,g=1-(i+1)/n*.35;
  const a=at(i,-h*f/2),b=at(i+1,-h*g/2),c=at(i+1,h*g/2),d=at(i,h*f/2);
  part.quad(a,b,c,d,CLOTH+colour);part.quad(d,c,b,a,CLOTH+colour);
 }
}
// Children carry the fair. Their size keeps every prop in view.
const role='pupil';
export function festMesh(mesh,s,time,draw){
 pole(mesh,s,time);
 const now=festSpots(s,time);
 if(!now)return;
 const {r,d}=now,z=r.height*rise+.012,still=s.reduce;
 const people=(dist,side,id)=>{
  const q=r.at(dist,side);
  draw({id:900+id,x:q.x,y:q.y,dx:q.dx,dy:q.dy,role,walking:!still,phase:dist*12,opacity:1,historical:false},z);
 };
 const part=(dist,side=0,lift=0)=>{
  const q=r.at(dist,side);
  return mesh.part({b:r.plaza,t:{x:r.plaza.x,y:r.plaza.y}},q.x,q.y,z+lift,Math.atan2(-q.dx,q.dy));
 };
 now.m.troupes.forEach(({kind,colour},n)=>{
  const at=d[n],bob=still?0:.022*Math.sin(at*24),beat=still?0:Math.sin(time*6+n);
  const id=n*10;
  if(kind==='dragon'){
   const parts=9;
   for(let i=parts-1;i>=0;i--){
    const lift=.9+.1*Math.sin(at*5-i*.95),k=1.38*(i===parts-1?.55:1-.035*i);
    const p=part(at-.19*i,0,lift);
    if(i%3===0){people(at-.19*i,0,id+i);p.box(0,0,.4-lift,.02,.02,lift-.42,wood);}
    if(i===0){head(p,colour,beat);continue;}
    p.round(0,0,-.1*k,.1*k,.135*k,.1*k,0xffe9b0,8);
    p.round(0,0,0,.135*k,.09*k,.115*k,LAMP+colour,8);
    p.box(0,0,.105*k,.03,.13*k,.1*k,0xe13a2c,.01,.02);
   }
   return;
  }
  const p=part(at);
  if(kind==='dino'){
   if(!now.m.home){people(at+.62,0,id);globe(p,0,-.06,.82+bob,.9,0xffa02e);}
   dinoMesh(part(at),'adult',{phase:at*11,walking:!still,time:still?0:time,...(now.m.home||{})});
   return;
  }
  if(kind==='lion'){
   people(at-.05,0,id);people(at-.42,0,id+1);
   const h=.5+.07*Math.abs(beat);
   p.round(0,.08,h,.2,.25,.16,colour,8);p.round(0,.08,h+.16,.25,.13,.17,colour,8);
   p.box(0,.3,h+.02,.34,.1,.06,cream);p.box(0,.3,h+.1,.3,.09,.035,0xf7a93a);
   for(const k of [-1,1]){
    p.round(k*.11,.27,h+.18,.07,.06,.07,cream,8);p.box(k*.11,.335,h+.195,.04,.02,.04,dark);
    p.box(k*.2,.02,h+.26,.06,.05,.13,gold,.02,.02);
   }
   p.round(0,.2,h+.31,.03,.05,.09,LAMP+0xffe36b,6);
   for(let i=0;i<4;i++)p.box(0,-.12-.12*i,h+.05-.02*i,.4-.03*i,.13,.18,i%2?gold:colour,.3-.03*i,.13);
   p.box(0,-.6,h+.1,.05,.12,.16,cream,.02,.04);
   return;
  }
  if(kind==='buffalo'){
   const legs=still?0:.4*Math.sin(at*12);
   p.box(0,-.06,.2,.32,.62,.3,colour,.27,.56);
   for(const k of [-1,1]){
    p.box(k*.1,.16,0,.09,.1,.24,colour,.09,.1,k*legs);p.box(k*.1,-.26,0,.09,.1,.24,colour,.09,.1,-k*legs);
    p.box(k*.2,.36,.52,.18,.06,.06,0x57434f,.12,.05);p.box(k*.29,.36,.55,.05,.05,.15,0x57434f,.015,.015);
    p.box(k*.075,.535,.44,.035,.02,.045,dark);p.box(k*.19,.32,.42,.12,.05,.07,0xf0b3a6);
   }
   p.box(0,.38,.3,.26,.3,.24,colour,.22,.24);p.box(0,.55,.29,.2,.07,.12,0xf3a99c);
   p.round(0,.27,.28,.17,.17,.05,0xd23b2a,8);p.round(0,.36,.2,.03,.05,.07,gold,6);
   p.box(0,-.4,.3,.03,.03,.16,colour);
   star(p,0,-.05,.98+bob,1.15,0xff4052);p.box(0,-.05,.5,.02,.02,.3,wood);
   p.box(0,-.06,.49,.34,.3,.03,CLOTH+0xc0392b);
   return;
  }
  if(kind==='drum'){
   people(at-.42,.13,id);people(at-.42,-.13,id+1);
   p.box(0,0,.12,.46,.5,.05,wood);
   for(const k of [-1,1])for(const j of [-1,1])p.round(k*.24,j*.15,.0,.07,.07,.14,dark,8);
   p.round(0,0,.17,.2,.26,.15,colour,10);p.round(0,0,.32,.26,.2,.15,colour,10);
   p.round(0,0,.3,.268,.268,.03,gold,10);p.round(0,0,.47,.2,.19,.025,cream,10);
   for(const k of [-1,1])p.box(k*.1,-.1,.56+.07*Math.max(0,k*beat),.022,.26,.022,wood);
   return;
  }
  if(kind==='lantern'){
   [[.17,0],[-.17,0],[0,-.5]].forEach(([side,back],i)=>{
    people(at+back,side,id+i);
    const q=part(at+back+.13,side);
    q.box(.05,0,.33,.018,.018,.62,wood);
    if(i===2)star(q,.05,0,1.12+bob,1.35,colour);else globe(q,.05,0,.92+bob,1.05,colour);
   });
   return;
  }
  if(kind==='flags'){
   [[.17,0],[-.17,0],[.17,-.45],[-.17,-.45]].forEach(([side,back],i)=>{
    people(at+back,side,id+i);
    const q=part(at+back+.12,side);
    q.box(.03,0,.25,.022,.022,1.05,wood);q.round(.03,0,1.3,.03,.004,.07,gold,5);
    cloth(q,.03,0,1.08,.36,.32,i%3?colour:gold,still?0:time*5+i);
   });
   return;
  }
  if(kind==='litter'){
   for(const [side,back,i] of [[.17,.3,0],[-.17,.3,1],[.17,-.36,2],[-.17,-.36,3]])people(at+back,side,id+i);
   for(const k of [-1,1])p.box(k*.17,-.03,.46+bob,.04,1,.04,wood);
   p.box(0,-.03,.48+bob,.36,.4,.05,gold);
   for(const k of [-1,1])for(const j of [-1,1])p.box(k*.15,-.03+j*.16,.52+bob,.03,.03,.28,0xb03a2a);
   for(const [u,v,c] of [[-.07,-.08,0xff8a2c],[.07,-.08,0xe2413a],[0,.05,0xffd23f],[0,-.02,0x79b84a]])p.round(u,v,.53+bob+(c===0x79b84a?.09:0),.07,.04,.1,c,7);
   p.round(0,-.03,.8+bob,.36,.17,.12,colour,4);p.round(0,-.03,.92+bob,.2,.02,.13,colour,4);
   p.round(0,-.03,1.03+bob,.03,.01,.07,LAMP+gold,5);
   for(const k of [-1,1])globe(p,k*.24,.19,.6+bob,.55,0xff4a3a);
   return;
  }
  if(kind==='fish'){
   people(at+.12,0,id);people(at-.36,0,id+1);
   for(const j of [.12,-.32])p.box(0,j,.4,.02,.02,.42,wood);
   for(let i=0;i<6;i++){
    const k=[.1,.17,.19,.16,.11,.06][i],sway=still?0:.05*Math.sin(time*4-i*.8)*i/3;
    p.round(sway,.3-.14*i,.92-k+bob,k*.7,k,k,LAMP+colour,8);p.round(sway,.3-.14*i,.92+bob,k,k*.55,k*.8,i%2?LAMP+colour:gold,8);
   }
   const tail=still?0:.1*Math.sin(time*4-5);
   for(const h of [-.12,.12]){
    const a=p.point(tail*.5,-.46,.92),b=p.point(tail,-.76,.92+h*2),c=p.point(tail,-.62,.92+h*.2);
    p.triangle(a,b,c,LAMP+gold);p.triangle(c,b,a,LAMP+gold);
   }
   for(const k of [-1,1])p.round(k*.1,.36,.94+bob,.035,.03,.04,cream,6);
   return;
  }
  if(kind==='boat'){
   for(const [side,back,i] of [[.2,.2,0],[-.2,.2,1],[.2,-.3,2],[-.2,-.3,3]])people(at+back,side,id+i);
   const h=.62+bob;
   p.box(0,-.05,h,.2,.72,.14,colour,.36,.98);
   p.box(0,-.05,h+.13,.38,1,.03,gold);
   for(const j of [-1,1])p.box(0,-.05+j*.52,h+.1,.12,.1,.2,colour,.05,.05);
   p.box(0,-.02,h+.14,.025,.025,.62,wood);
   cloth(p,0,.0,h+.52,.36,.4,cream,still?0:time*2);
   for(const j of [.25,-.35])globe(p,0,j,h+.2,.6,0xffa02e);
   return;
  }
  if(kind==='kite'){
   for(const side of [.15,-.15]){
    people(at,side,id+(side>0?0:1));
    const q=part(at+.1,side),h=1.38+(still?0:.1*Math.sin(time*2+side*9)),x=.1*Math.sign(side);
    q.box(0,0,.4,.01,.01,h-.55,cream);
    const a=q.point(x,0,h-.24),b=q.point(x+.2,0,h),c=q.point(x,0,h+.24),e=q.point(x-.2,0,h);
    for(const [u,v,w,col] of [[a,b,c,colour],[a,c,e,gold],[c,b,a,colour],[e,c,a,gold]])q.triangle(u,v,w,LAMP+col);
    for(let i=1;i<4;i++)q.box(x+.03*Math.sin(time*5+i),-.02*i,h-.24-.08*i,.05,.02,.04,0xff7ba6);
   }
   return;
  }
  if(kind==='bird'){
   [[.17,.05],[-.17,.05],[0,-.45]].forEach(([side,back],i)=>{
    people(at+back,side,id+i);
    const q=part(at+back+.1,side),h=1.08+(still?0:.05*Math.sin(time*3+i)),f=still?.1:.15*Math.sin(time*7+i);
    q.box(0,0,.35,.016,.016,h-.35,wood);
    q.round(0,0,h-.04,.05,.07,.05,colour,6);q.round(0,0,h+.01,.07,.03,.05,colour,6);
    q.box(0,.09,h+.02,.05,.1,.05,colour,.03,.06);q.box(0,.17,h+.03,.02,.08,.02,gold);
    for(const k of [-1,1]){
     const a=q.point(k*.05,.05,h+.02),b=q.point(k*.05,-.09,h+.02),c=q.point(k*.3,-.05,h+.05+f);
     q.triangle(a,b,c,LAMP+colour);q.triangle(c,b,a,LAMP+colour);
    }
    q.box(0,-.13,h,.07,.12,.02,colour,.03,.1);
   });
  }
 });
}
function head(q,colour,beat){
 const k0=1.3,p={round:(x,y,z,r,t,l,c,n)=>q.round(x*k0,y*k0,z*k0,r*k0,t*k0,l*k0,c,n),box:(x,y,z,w,d,l,c,a=w,b=d,g=0)=>q.box(x*k0,y*k0,z*k0,w*k0,d*k0,l*k0,c,a*k0,b*k0,g)};
 p.round(0,.05,-.1,.14,.19,.1,LAMP+colour,8);p.round(0,.05,0,.19,.12,.15,LAMP+colour,8);
 p.box(0,.24,-.03,.2,.17,.08,LAMP+colour,.15,.12);
 p.box(0,.23,-.11-.03*Math.max(0,beat),.17,.15,.045,0xe13a2c);
 for(const k of [-1,1]){
  p.round(k*.1,.17,.08,.055,.045,.06,cream,7);p.box(k*.1,.222,.095,.03,.015,.03,dark);
  p.box(k*.09,-.03,.13,.04,.04,.2,gold,.012,.012,.5);
  p.box(k*.13,.32,-.03,.015,.13,.015,gold);
  p.box(k*.17,-.05,-.03,.06,.13,.12,0xe13a2c,.01,.05);
 }
 p.round(0,.32,.03,.03,.02,.035,gold,6);
}
// One ornament per finished game, a brighter lantern per evening.
function pole(mesh,s,time){
 const fest=s.fest;
 if(!fest||!fest.games.length&&!fest.nights||s.mamFocus||s.guestView)return;
 festRoute(s);
 const spot=s.festPole;
 if(!spot)return;
 const z=s.tile(Math.round(spot.x),Math.round(spot.y)).height*rise;
 const part=mesh.part({b:spot.b||undefined,t:{x:Math.round(spot.x),y:Math.round(spot.y)}},spot.x,spot.y,z);
 const {box,round,contact}=part,n=fest.games.length,tall=1.7+.026*n;
 if(s.v.planet==='earth')contact(0,0,.004,.3,.3,.45);
 round(0,0,0,.2,.17,.09,0xb9a48a,8);round(0,0,.09,.13,.11,.07,0xd23b2a,8);
 for(let i=0;i<5;i++)round(0,0,.14+i*tall/5,.034-.004*i,.03-.004*i,tall/5,i%2?0x7fae4a:0x93bd58,6);
 const top=tall+.14,sway=s.reduce?0:.03*Math.sin(time*1.3);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,c=Math.cos(a),d=Math.sin(a);
  const p0=part.point(0,0,top-.02),p1=part.point(.13*c-.03*d,.13*d+.03*c,top+.09),p2=part.point(.3*c+sway,.3*d,top-.02+.03*(i%2)),p3=part.point(.13*c+.03*d,.13*d-.03*c,top+.09);
  for(const [u,v,w] of [[p0,p1,p2],[p0,p2,p3],[p2,p1,p0],[p3,p2,p0]])part.triangle(u,v,w,LEAF+0x5fa23c);
 }
 const list=[...fest.games.map(subject=>({c:subjectColour[subject],k:.5})),...Array.from({length:s.march?.show?s.march.extra||0:0},()=>({c:0xff4a3a,k:.5}))];
 list.forEach(({c,k},i)=>{
  const level=Math.floor(i/8),a=i*Math.PI/4+level*.39,rad=.3-.02*level+(s.reduce?0:.012*Math.sin(time*1.7+i));
  const h=top-.34-level*.3;
  if(i%4===0){const u=a;part.quad(...[[1,.012],[-1,.012],[-1,-.012],[1,-.012]].map(([l,w])=>part.point(l*rad*Math.cos(u)-w*Math.sin(u),l*rad*Math.sin(u)+w*Math.cos(u),h+.13)),wood);}
  globe(part,rad*Math.cos(a),rad*Math.sin(a),h,k,c);
 });
 for(let i=0;i<fest.nights;i++)globe(part,0,0,top+.03+.17*i,.95-.1*i,[0xff4052,0xffa71c,0x31c9bc,0xff64ac][i]);
 // Bunting reaches out to the square once the fair has some company.
 if(n<6)return;
 const colours=[0xe2413a,gold,0x31a9bc,0x79b84a,0xb38cff];
 for(let g=0;g<4;g++){
  const a=Math.PI/4+g*Math.PI/2,far=1.12,ex=far*Math.cos(a),ey=far*Math.sin(a);
  box(ex,ey,0,.03,.03,.86,wood);round(ex,ey,.86,.035,.01,.05,gold,5);
  for(let i=1;i<10;i++){
   const f=i/10,x=ex*f,y=ey*f,h=(top-.1)*(1-f)+.86*f-.42*f*(1-f)*2;
   const w=.045,u=Math.cos(a)*w,v=Math.sin(a)*w,sw=s.reduce?0:.018*Math.sin(time*3+i+g);
   const p0=part.point(x-u,y-v,h),p1=part.point(x+u,y+v,h),p2=part.point(x-v*sw*20,y+u*sw*20,h-.12);
   part.triangle(p0,p1,p2,CLOTH+colours[(i+g)%5]);part.triangle(p2,p1,p0,CLOTH+colours[(i+g)%5]);
  }
 }
}

// Canvas layer: fireworks in both modes, plus a simple pole and procession
// when the map runs without WebGL.
export function paintFest(s,c,ms){
 const time=s.reduce?0:ms*.001,u=s.unit();
 if(!s.world&&s.fest&&(s.fest.games.length||s.fest.nights)&&!s.guestView){
  festRoute(s);
  const spot=s.festPole;
  if(spot){
   const h=s.tile(Math.round(spot.x),Math.round(spot.y)).height,[x,y]=s.project(spot.x,spot.y,h);
   c.fillStyle='#93bd58';c.fillRect(x-u*.02,y-u*1.05,u*.04,u*1.05);
   s.fest.games.forEach((k,i)=>{
    c.fillStyle='#'+subjectColour[k].toString(16);c.beginPath();
    c.arc(x+u*.17*Math.cos(i*.785+Math.floor(i/8)),y-u*(.9-.16*Math.floor(i/8))+u*.05*Math.sin(i*.785),u*.045,0,7);c.fill();
   });
  }
 }
 const now=festSpots(s,time);
 if(!now)return;
 if(!s.world)now.m.troupes.forEach((t,i)=>{
  for(let k=0;k<3;k++){
   const q=now.r.at(now.d[i]-k*.3),[x,y]=s.project(q.x,q.y,now.r.height),b=s.reduce?0:Math.sin(time*7+k+i)*u*.02;
   c.fillStyle='#3a5f86';c.fillRect(x-u*.05,y-u*.2,u*.1,u*.2);c.fillStyle='#f0c294';c.fillRect(x-u*.05,y-u*.3,u*.1,u*.1);
   c.fillStyle='#'+t.colour.toString(16).padStart(6,'0');c.strokeStyle='#40252b';c.lineWidth=1.5;
   c.beginPath();c.arc(x,y-u*.42+b,u*(k?.1:.14),0,7);c.fill();c.stroke();
  }
 });
 const m=now.m,at=m.fire==null?-1:(performance.now()-m.fire)/1000;
 if(!m.show||at<0||at>9||s.reduce)return;
 c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<11;i++){
  const t=at-i*.68;
  if(t<0||t>2)continue;
  const ox=s.width*(.5+.36*Math.sin(i*2.4+1)),oy=s.height*(.2+.13*Math.cos(i*1.9)),hue=(i*67+18)%360;
  if(t<.45){
   c.fillStyle='hsl('+hue+' 100% 80%)';c.fillRect(ox-1.5,s.height*.62+(oy-s.height*.62)*(t/.45),3,12);continue;
  }
  const f=(t-.45)/1.55,rad=Math.min(s.width,s.height)*.3*(1-(1-f)**3);
  c.globalAlpha=(1-f)**1.2;
  for(let ringN=0;ringN<2;ringN++)for(let k=0;k<22;k++){
   const a=k*Math.PI/11+ringN*.14,rr=rad*(ringN?.58:1);
   c.fillStyle='hsl('+(hue+ringN*45)+' 100% '+(72-20*f)+'%)';
   c.beginPath();c.arc(ox+rr*Math.cos(a),oy+rr*Math.sin(a)+34*f*f,4*(1-f*.5),0,7);c.fill();
  }
 }
 c.restore();
}

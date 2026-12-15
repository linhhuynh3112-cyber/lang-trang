import {LAMP,rise} from './world-geometry.js';
import {starter} from './world.js';

const colours=[0xff4052,0xffa71c,0x31c9bc,0xff64ac];
// Reuse the plaza's picking target, even as a lantern sways above its edge.
export function lanternPositions(s,time,draw){
 if(!s.riverLights||s.mamFocus||s.guestView)return;
 const b=starter(s.v,'plaza');
 if(!b)return;
 const z=rise*s.tile(b.x,b.y).height;
 for(let i=0;i<s.riverLights;i++){
  const x=b.x+(i%2?.42:-.42),y=b.y+(i<2?-.42:.42);
  const wave=s.reduce?0:Math.sin(time*1.6+i*2);
  draw(b,x,y,z,1.18+.11*(i%2)+.035*wave,colours[i]);
 }
}

export function festivalMesh(mesh,s,time){
 lanternPositions(s,time,(b,x,y,z,h,col)=>{
  const {round,box}=mesh.part({b,t:{x:b.x,y:b.y}},x,y,z);
  round(0,0,0,.046,.027,.13,0x765035);
  round(0,0,.12,.014,.012,h-.12,0x8e5420,5);
  box(0,0,h-.19,.032,.032,.095,0xcc3311);
  round(0,0,h-.11,.061,.061,.032,0xffb735);
  round(0,0,h-.08,.07,.133,.085,LAMP+col,10);
  round(0,0,h+.005,.134,.134,.016,LAMP+0xffc345,10);
  round(0,0,h+.021,.133,.07,.084,LAMP+col,10);
  round(0,0,h+.105,.06,.05,.03,0xffb735);
  round(0,0,h+.13,.023,.01,.047,LAMP+0xffdd58);
 });
}

export function festivalCanvas(s,c,ms){
 const u=s.unit();
 lanternPositions(s,ms*.001,(b,x,y,z,h,col)=>{
  const [px,py]=s.project(x,y,(z+h)/rise);
  c.save();c.translate(px,py);c.scale(u,u);
  if(!s.world){
   c.fillStyle='#743c25';c.fillRect(-.013,0,.026,(s.project(x,y,z/rise)[1]-py)/u);
   c.fillStyle='#'+col.toString(16);
   c.beginPath();c.ellipse(0,0,.104,.096,0,0,Math.PI*2);c.fill();
   c.fillStyle='#ffcd4d';c.fillRect(-.1,-.01,.2,.02);c.fillRect(-.045,-.116,.09,.026);
  }
  const glow=c.createRadialGradient(0,0,0,0,0,.23);
  glow.addColorStop(0,'#ffe09191');glow.addColorStop(1,'#ffaf2b00');
  c.fillStyle=glow;c.fillRect(-.23,-.23,.46,.46);c.restore();
 });
}

import {Mesh,WOOD,LEAF,SKIN,rgb} from './world-geometry.js';
import {createWorldGL} from './world-gl.js';
import {canvasModel,project} from './model-render.js';
import {mamMesh} from './world-actors.js';
import {RACES} from './world.js';

// Close view of the earthen yard. Local X always runs from the left tray
// to the right one. The camera can orbit without changing the trip.
const arm=1.96,hub=1.38,timber=WOOD+0x914326,rattan=WOOD+0xe29b41;
export function balancePose(delta){
 const angle=Math.atan(Math.max(-.247,Math.min(.247,delta*.075)));
 return {angle,x:arm*Math.cos(angle),drop:arm*Math.sin(angle)};
}
function yard(){
 const mesh=new Mesh();
 mesh.lights=[];
 const {box,round,contact}=mesh.part({},0,0,0);
 box(0,0,-.08,26,26,.05,0x83b84b);
 round(0,1,-.024,5.1,5.1,.022,0xe6b672,18);
 for(let j=0;j<54;j++){
  const x=Math.sin(j*18)*4.3,y=Math.cos(j*7)*4.4;
  if(x*x+y*y<23)box(x,y,0,.08+j%3*.06,.07,.009,j%2?0xd59e65:0xf5ce89);
 }
 // Woven rush mat where the unplaced baskets rest.
 box(0,3.18,.012,4.92,1.38,.015,WOOD+0xe89944);
 for(let j=0;j<28;j++){
  const y=2.51+j*.049;
  box(0,y,.029,5.08,.043,.009,WOOD+(j%3?0xffd580:0xecad51));
 }
 for(const k of [-1,1]){
  for(const x of [2.19,2.32,2.44])box(k*x,3.18,.038,.067,1.41,.015,0xb64426);
  // Split bamboo fence, broad leaves and a row of carrot tops.
  const fence=mesh.part({},k*3.65,-3.35,0,k*.55);
  for(let i=-5;i<=5;i++){
   fence.round(i*.53,0,0,.069,.062,.82+.065*(i%3),rattan);
   if(i%2===0)fence.round(i*.53,0,.49,.09,.09,.065,timber);
  }
  for(const h of [.22,.56])fence.box(0,.045,h,5.6,.082,.085,WOOD+0xc87937);
  for(let j=0;j<8;j++){
   const x=k*(2+j*.37),y=-2.6+j*.3;
   contact(x,y,.024,.29,.23,.35);
   round(x,y,0,.14,.095,.16,0xff8012);
   for(const a of [-1,0,1])round(x+a*.089,y,.14,.08,.035,.22+(a?0:.13),LEAF+(a?0x4b9527:0x80bd2d));
  }
  for(let j=0;j<12;j++){
   const x=k*(4.28+.35*Math.cos(j)),y=j*.77-3.8;
   round(x,y,0,.51,.32,.25+j%3*.23,LEAF+(j%2?0x529343:0x72ac27));
   round(x,y,.28+j%3*.23,.096,.11,.07,j%2?0xffdb52:0xfffada);
  }
  // Wheel in a vertical plane, pegged spokes and hub.
  const cx=k*.98;
  contact(cx,.22,.014,.68,.41,.48);
  for(let j=0;j<16;j++){
   const a=j*Math.PI/8;
   const p=mesh.part({},cx,0,.54);
   const rim=(angle,r,y)=>[cx+Math.sin(angle)*r,y,.54+Math.cos(angle)*r];
   const b=a+Math.PI/8;
   p.quad(rim(a,.54,-.08),rim(b,.54,-.08),rim(b,.54,.18),rim(a,.54,.18),timber);
   p.quad(rim(a,.54,.18),rim(b,.54,.18),rim(b,.414,.18),rim(a,.414,.18),WOOD+0xbc692a);
   if(!(j%2)){
    const d=.094;
    p.quad(rim(a-d,.44,.11),rim(a+d,.44,.11),rim(a+d,.04,.11),rim(a-d,.04,.11),rattan);
   }
  }
  box(cx,.13,.41,.26,.25,.26,rattan);
  box(cx,.272,.48,.12,.04,.12,0x51352b);
 }
 box(0,-1.04,0,1,.84,.13,timber);
 box(0,0,.456,2.12,.17,.168,timber);
 box(0,0,.54,.74,.52,.79,WOOD+0xac572e,.29,.35);
 box(0,.24,hub-.15,.29,.19,.3,rattan);
 box(0,.35,hub-.084,.15,.04,.16,0x68361e);
 return mesh;
}
function hamper(mesh,x,y,z){
 const {round,box,contact}=mesh.part({},x,y,z);
 if(z<.05)contact(0,0,.009,.66,.49,.39);
 round(0,0,0,.31,.39,.44,WOOD+0xb75922,12);
 for(let i=0;i<4;i++){
  const r=.33+.021*i;
  round(0,0,.055+i*.107,r,r+.012,.043,rattan,12);
 }
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5;
  box(.352*Math.cos(a),.352*Math.sin(a),.074,.052,.048,.34,WOOD+0xffc46a);
 }
 round(0,0,.406,.427,.42,.074,WOOD+0xffcd72,12);
 round(0,0,.481,.373,.372,.017,0x733a26,12);
 for(const k of [-1,0,1]){
  const x=k*.195,y=k?.045:-.12;
  round(x,y,.499,.088,.118,.144,0xff7110);
  round(x,y,.643,.118,.061,.047,0xffa328);
  for(const j of [-1,1])box(x+.046*j,y,.685,.085,.086,k?.138:.209,j===1?0x4e9527:0x93c930,.043,.05,.51*j);
 }
}
export function cargoPositions(slots,pose){
 return slots.map((side,i)=>{
  if(!side)return [(i-1)*1.65,3.18,.04];
  const group=[0,1,2].filter(j=>slots[j]===side);
  const offset=group.indexOf(i)-(group.length-1)/2;
  return [side*pose.x+offset*(group.length===3?.88:1.14),0,hub-side*pose.drop+.136];
 });
}
function moving(slots,delta,race,old,lift){
 const mesh=new Mesh(),pose=balancePose(delta);
 const {x,drop,angle}=pose;
 const {quad,box}=mesh.part({},0,0,0);
 const beam=(k,y,h)=>[k*x,y,hub-k*drop+h];
 quad(beam(-1,-.16,.085),beam(1,-.16,.085),beam(1,.16,.085),beam(-1,.16,.085),rattan);
 quad(beam(-1,.16,.085),beam(1,.16,.085),beam(1,.16,-.085),beam(-1,.16,-.085),timber);
 for(const side of [-1,1]){
  const u=x*side,h=hub-drop*side;
  box(u,0,h-.093,2.66,1.1,.195,timber,2.83,1.23);
  for(let j=-2;j<=2;j++)box(u,j*.22,h+.10,2.73,.211,.036,rattan);
  box(u,.619,h+.025,2.84,.047,.061,0xffc672);
  for(const k of [-1,1])box(u+k*1.35,0,h+.108,.106,1.21,.122,WOOD+0xc7702c);
 }
 const scale=3.54;
 mamMesh(mesh.part({},0,-1.04,.13,0,scale),{mam:{
  lean:Math.abs(angle)*.32,gaze:Math.sign(angle),brace:k=>({y:.91/scale,z:(hub-.13)/scale-.15*k*Math.tan(angle)+.023})
 }},SKIN+rgb(RACES[race].skin),rgb(RACES[race].hair));
 const positions=cargoPositions(slots,pose);
 if(old&&lift<1){
  positions.forEach((pos,i)=>{
   if(old.slots[i]===slots[i]){
    // Neighbours slide into the free space without leaving their tray.
    const initial=old.positions[i][0]+slots[i]*(pose.x-old.arm);
    pos[0]=initial*(1-lift)+pos[0]*lift;
    return;
   }
   for(let j=0;j<3;j++)pos[j]=old.positions[i][j]*(1-lift)+pos[j]*lift;
   pos[2]+=.53*Math.sin(Math.PI*lift);
   // Carry a basket in front of the beam, away from Mầm’s face.
   pos[1]+=1.08*Math.sin(Math.PI*lift);
  });
 }
 for(const pos of positions)hamper(mesh,...pos);
 return {mesh,positions};
}

// The Canvas fallback depth-tests the same triangles. Remove material tags
// and shade faces on CPU when no fragment shader is available.
export function software(fixed,mobile){
 const out=new Float32Array(fixed.used+mobile.used);
 out.set(fixed.vertices);out.set(mobile.vertices,fixed.used);
 for(let i=0;i<out.length;i+=21){
  const ax=out[i+7]-out[i],ay=out[i+8]-out[i+1],az=out[i+9]-out[i+2];
  const bx=out[i+14]-out[i],by=out[i+15]-out[i+1],bz=out[i+16]-out[i+2];
  const x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;
  const f=.72+.3*Math.max(0,(z-.45*x+.3*y)/(Math.hypot(x,y,z)||1));
  for(let j=i;j<i+21;j+=7){
   out[j+3]=(out[j+3]%256)*f;out[j+4]*=f;out[j+5]*=f;
  }
 }
 return out;
}
export function openYard(root,eco,reduce,race){
 let canvas=root.querySelector('canvas'),gpu,cpu,frame,yaw=0,delta=0,current;
 const fixed=yard(),labels=root.querySelectorAll('[data-label]');
 if(!eco)try{gpu=createWorldGL(canvas);}catch{}
 function fallback(){
  const next=canvas.cloneNode();
  canvas.replaceWith(next);canvas=next;
  gpu?.dispose();gpu=null;cpu=canvasModel(canvas);
  canvas.dataset.renderer='canvas';
 }
 if(!gpu)fallback();
 else{
  canvas.dataset.renderer='webgl';
  canvas.addEventListener('webglcontextlost',()=>{if(gpu){fallback();draw();}},{once:true});
 }
 function draw(old,lift=1){
  const {width,height}=canvas,u=width/7.76,a=Math.sin(yaw),c=Math.cos(yaw);
  // Roll the orthographic camera to keep the axle horizontal even at an
  // angle. Only a difference in mass should lower a tray on screen.
  const h=.48,b=Math.sqrt(1-h*h),r=Math.hypot(c,h*a);
  const view={width,height,center:[0,0],span:9,
   right:[u*r,-u*b*b*a*c/r,-u*h*a*b/r,width/2],
   down:[0,u*h/r,-u*b*c/r,u*3.43],near:[a*b,c*b,h]};
  const {mesh,positions}=moving(current.slots,delta,race,old,lift);
  if(gpu&&!gpu.render(fixed,mesh,view,{time:0,earth:true,detail:1,sun:[.43,.35],range:12,night:0,shadow:.38,lamps:new Float32Array(12).fill(1e5)}))fallback();
  if(cpu)cpu.draw(software(fixed,mesh),view,-1);
  positions.forEach(([x,y,z],i)=>{
   const style=labels[i].style;
   style.left=100*project(view.right,x,y,z)/width+'%';
   style.top=100*project(view.down,x,y+.4,z+.17)/height+'%';
  });
 }
 function update(next){
  cancelAnimationFrame(frame);
  const from=delta,start=performance.now(),animate=current&&!reduce&&from!==next.delta;
  const old=animate?{slots:current.slots,arm:balancePose(from).x,positions:cargoPositions(current.slots,balancePose(from))}:null;
  current=next;
  function tick(){
   const t=animate?Math.min(1,(performance.now()-start)/335):1;
   delta=from+(next.delta-from)*t*t*(3-2*t);
   draw(old,t*t*(3-2*t));
   if(t<1)frame=requestAnimationFrame(tick);
  }
  tick();
 }
 return {update,turn(){yaw=yaw===0?.17:yaw>0?-.17:0;draw();},
  dispose(){cancelAnimationFrame(frame);const old=gpu;gpu=null;old?.dispose();cpu?.dispose();}};
}

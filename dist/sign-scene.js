import {Mesh,WOOD,LEAF,WATER,ROOF} from './world-geometry.js';
import {createWorldGL} from './world-gl.js';
import {person} from './mail-scene.js';
import {journey,sideOf,houseId} from './sign-route.js';

const timber=WOOD+0x8b4929,amber=0xffb42c;
const view={width:800,height:600,right:[64,0,0,400],down:[0,42,-48,300],
 near:[0,.75,.66],center:[0,0],span:15};
const lamps=new Float32Array(12).fill(1e5);
function cottage(m,x,red){
 const {box,round,contact}=m.part({},x,-3.96,0);
 contact(0,0,0,1.8,1.35,.6);
 box(0,0,0,2.32,1.82,.21,0xc38556);
 box(0,0,.21,2.18,1.58,1.12,0xffde98);
 box(0,.84,.22,.61,.12,1.01,0x673523);
 box(0,.99,.03,.91,.57,.15,0xffda90);
 for(const k of [-1,1]){
  box(k*.98,.91,.12,.12,.13,1.17,timber);
  box(k*.61,.8,.53,.35,.09,.46,0x442634);
  for(let i=-1;i<=1;i++)box(k*.61+i*.1,.87,.54,.038,.05,.43,amber);
  round(k*.92,1.11,.85,.09,.15,.2,0xe3321a);
  round(k*.92,1.11,1.05,.15,.08,.13,0xff7122);
  box(k*.92,1.11,.72,.036,.04,.14,amber);
 }
 for(let i=0;i<5;i++)box(0,0,1.25+.138*i,2.81-i*.18,2.29-i*.42,.15,
  ROOF+(red?0xc54322:0x197555),2.53-i*.18,1.84-i*.42);
 box(0,0,1.94,2.18,.21,.13,red?0xfd9450:0x91d96a);
}
function landmark(m,side,tree){
 const {round,box,contact}=m.part({},side*4.69,1.44,0);
 if(tree){
  contact(0,0,0,1.4,1,.7);
  round(0,0,0,.25,.12,1.78,timber);
  for(const k of [-1,1])box(.31*k,0,.8,.14,.15,.81,timber,.14,.15,k*.62);
  round(0,0,1.27,1.37,1.13,.51,LEAF+0x2a7346,10);
  round(-.16,0,1.77,1.02,.75,.43,LEAF+0x62a336,10);
  round(-.27,0,2.19,.64,.36,.22,LEAF+0xa6cf42,10);
 }else{
  round(0,-.39,-.05,1.47,1.39,.09,0xc6dd87,14);
  round(0,-.39,.04,1.32,1.32,.04,WATER+0x2a999d,14);
  for(const [x,y] of [[-.51,0],[.4,-.29],[.18,-1]]){
   round(x,y,.08,.42,.45,.09,0x74bd40);
   for(let i=0;i<5;i++)round(x+.19*Math.cos(i*1.26),y+.17*Math.sin(i*1.26),.17,.14,.045,.29,0xff77a1,6);
   round(x,y,.24,.19,.09,.36,0xffd2d9);
  }
 }
}
function makeBoard({place,roof,flipped,roofFlipped,talk}){
 const m=new Mesh();m.lights=[];
 const {box,round}=m.part({},0,0,0);
 box(0,0,-.31,20,24,.23,0x82b95d);
 for(let i=-12;i<=12;i++){
  round(i*.58,-6.19,-.08,.99,.46,1.46+.41*Math.sin(i*5),LEAF+0x368350);
  for(const y of [3.9,5.04,6.8]){
   if(Math.abs(i)<4)continue;
   const x=i*.59+.21*Math.cos(i*y),v=y+.33*Math.sin(i*y);
   round(x,v,-.08,.38,.22,.32,LEAF+0x559936);
   round(x,v,.24,.08,.15,.12,i%2?amber:0xfff4da,6);
  }
 }
 function path(x,y,u,v,lit){
  for(let i=0;i<=12;i++){
   const px=x+(u-x)*i/12,py=y+(v-y)*i/12;
   round(px,py,-.07,.55,.55,.035,0xf4c77b);
   if(lit&&i%2===0)round(px,py,-.03,.14,.14,.04,0xaf3623,6);
  }
 }
 function flag(x,y,direction){
  box(x,y,0,.09,.09,1.26,timber);
  box(x,y,.72,.81,.15,.45,0x8b2716);
  box(x,y+.09,.9,.43,.04,.1,0xffdb52);
  for(let i=0;i<3;i++)box(x+direction*(.13+i*.08),y+.1,.78+i*.04,.09,.06,.33-i*.08,0xffdb52);
 }
 for(const side of [-1,1]){
  const fork=side*3,k=side===sideOf(1,flipped)?1:2;
  const marked=n=>talk?.marked.includes(houseId(k,n));
  const chosen=talk?marked(1)||marked(2):place===k;
  landmark(m,side,side===sideOf(1,flipped));
  path(0,5.7,fork,1.24,chosen);
  if(chosen)flag(fork-side*1.02,1.7,side);
  for(const branch of [-1,1]){
   const x=fork+branch*1.5,n=branch===sideOf(1,roofFlipped)?1:2;
   const selected=talk?marked(n):chosen&&roof===n;
   cottage(m,x,branch===sideOf(1,roofFlipped));
   path(fork,1.24,x,-2.86,selected);
   if(selected)flag(x-branch*1.05,-.39,branch);
  }
 }
 return m;
}
function gift(m,x,y,z,who){
 const {box,round}=m.part({},x,y,z);
 if(who==='Mực'){
  box(0,0,0,.49,.13,.41,0xffedab);
  box(-.19,0,0,.11,.15,.42,0xb43820);
 }else if(who==='Mây'){
  round(0,0,0,.01,.36,.49,amber,4);
  round(0,0,.49,.36,.01,.3,0xff5533,4);
  box(0,0,-.24,.05,.05,.31,timber);
 }else if(who==='Vừng'){
  round(0,0,0,.16,.36,.3,0xfff7da);
  round(0,0,.3,.31,.3,.026,0xe5872b);
 }else{
  round(0,0,0,.32,.15,.37,0xffda85);
  round(0,0,.37,.11,.23,.15,0x488342);
 }
}
function walk(m,j,p,race){
 const fork=3*sideOf(j.place,j.flipped),branch=sideOf(j.roof,j.roofFlipped);
 // Pause at the landmark, then approach the door and pass the object.
 const a=Math.min(1,p/.36),b=Math.max(0,Math.min(1,(p-.49)/.32));
 const pass=j.arrived?Math.max(0,(p-.81)/.19):0;
 const approach=j.arrived?Math.max(0,(b-.52)/.48):0;
 const x=fork*a+branch*1.5*b,y=5.7-4.46*a-3.13*b;
 const step=.49*Math.sin((a*8+b*6)*Math.PI);
 const meet=j.arrived&&b===1;
 person(m,x-.53*approach,y,meet?-.82:a>0&&a<1?-fork*.66:b>0&&b<1?-branch*2.4:0,step,1,race,j.guest.who);
 if(j.arrived)person(m,fork+branch*1.5+.59,-1.89,.82,0,pass,race);
 gift(m,x+.24-.52*approach+pass*.68,y+.42,.79+.24*Math.sin(pass*Math.PI),j.guest.who);
 if(pass>.75)for(const i of [-1,0,1])m.part({},x,y,0).round(i*.44,0,2.05-.25*i*i,.12,.01,.25,amber,4);
}

export function mountBoard(root,t,race,reduce){
 const canvas=root.querySelector('canvas');
 let gl,frame,restore;
 try{gl=createWorldGL(canvas);}catch{return;}
 if(!gl)return;
 function dispose(){
  cancelAnimationFrame(frame);
  restore?.();
  delete root.dataset.renderer;
  delete root.dataset.phase;
  if(!gl)return;
  canvas.removeEventListener('webglcontextlost',dispose);
  gl.dispose();gl=null;
 }
 canvas.addEventListener('webglcontextlost',dispose);
 const mobile=new Mesh();
 function update(next,trip,play){
  cancelAnimationFrame(frame);
  if(!gl)return;
  if(next!==root){
   const placeholder=next.querySelector('canvas');
   canvas.setAttribute('aria-label',placeholder.getAttribute('aria-label'));
   placeholder.replaceWith(canvas);
   root=next;
  }
  root.dataset.renderer='webgl';
  const j=journey(trip),fixed=makeBoard(j),start=performance.now();
  const note=root.querySelector('.sign-note'),result=note.textContent;
  restore=()=>{note.textContent=result;};
  if(!j.tried&&!trip.feedback&&!trip.signCheck&&!trip.talk){
   const message=!j.place?'Chọn cây bàng hoặc ao sen trên sa bàn.':
    !j.roof?'Chọn một mái nhà ở lối vừa đặt biển.':'Theo dấu đỏ, kiểm tra hai biển rồi đi thử.';
   note.textContent=message;
  }
  function draw(now){
   const p=!j.tried?0:reduce||!play?1:Math.min(1,Math.max(0,(now-start)/1650));
   walk(mobile.reset(),j,p,race);
   if(!gl.render(fixed,mobile,view,{time:p,earth:true,detail:1,sun:[.48,.33],range:12,night:0,shadow:.33,lamps})){
    dispose();return;
   }
   if(j.tried){
    const message=p<.49?j.guest.who+' đang theo biển tới ngã rẽ…':
     p<1?j.guest.who+' đang tới cửa nhà…':result;
    if(note.textContent!==message)note.textContent=message;
   }
   root.dataset.phase=!j.tried?'ready':p<1?'walking':j.arrived?'given':'stopped';
   if(j.tried&&p<1)frame=requestAnimationFrame(draw);
  }
  draw(start);
 }
 dispose.board=true;
 dispose.update=update;
 update(root,t,false);
 return dispose;
}

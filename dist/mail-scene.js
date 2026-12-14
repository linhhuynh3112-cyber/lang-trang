import {Mesh,WOOD,ROOF,CLOTH,SKIN,WATER,LEAF,rgb} from './world-geometry.js';
import {RACES} from './world.js';
import {createWorldGL} from './world-gl.js';
import {canvasModel} from './model-render.js';
import {software} from './cart-yard.js';
import {currentLetter} from './mail.js';

const wood=WOOD+0x94532c,gold=0xffbf42,ink=0x382231;
function lane(l){
 const m=new Mesh();m.lights=[];
 const {box,round}=m.part({},0,0,0);
 box(0,0,-.2,22,30,.15,0x97c956);
 box(0,4,-.045,1.28,5,.025,0xe6ae67);
 for(let i=-9;i<=9;i++){
  round(i*.32,1.56-Math.abs(i)*.181,-.048,.65,.65,.04,i%3?0xf2c379:0xefbc72);
  round(i*.61,-4.2,-.06,.8,.41,1.1+.33*Math.cos(i*4),LEAF+0x347752);
  for(const y of [-2.8,3.35]){
   if(Math.abs(i)<2)continue;
   round(i*.53,y,-.04,.24,.04,.25,0x549544);
   round(i*.53,y,.14,.08,.12,.09,i%2?gold:0xffedd6);
  }
 }
 for(const side of [-1,1]){
  const x=side*2.76,blue=l.roof==='xanh';
  const tile=blue?0x196e88:0xb44527;
  box(x,-1.47,0,2.42,1.85,.18,0xc88850);
  box(x,-1.47,.18,2.26,1.65,1.29,0xffdc95);
  box(x,-.62,.18,.74,.07,1.05,wood);
  for(let j=-2;j<=2;j++)box(x+.138*j,-.56,.19,.126,.04,1,0x69392a);
  for(const k of [-1,1]){
   box(x+k*.99,-.49,.12,.13,.13,1.35,wood);
   box(x+k*.674,-.63,.57,.39,.1,.44,0x543331);
   for(let j=-1;j<=1;j++)box(x+k*.674+j*.105,-.56,.58,.04,.04,.45,gold);
   round(x+k*.91,-.31,1.06,.106,.16,.18,0xe24323);
   round(x+k*.91,-.31,1.24,.16,.074,.12,0xf96c22);
   box(x+k*.91,-.31,.94,.042,.042,.14,gold);
  }
  for(let j=0;j<5;j++)box(x,-1.45,1.38+j*.155,2.84-j*.18,2.37-j*.426,.165,
   ROOF+tile,2.66-j*.18,1.96-j*.426);
  box(x,-1.45,2.155,2.27,.17,.115,wood);
  for(const k of [-1,1])box(x+k*1.11,-1.45,2.19,.17,.2,.21,gold);
  for(let j=0;j<2;j++)box(x,-.36+j*.24,.05-j*.04,1.1,.24,.115,0xd89753);
 }
 const sign=l.left===2?-1:1,x=4.25*sign;
 round(x,.33,0,.25,.145,1.9,wood);
 for(let i=0;i<3;i++){
  const r=1.13-i*.19;
  round(x,.33,1.32+i*.45,r*.75,r,.28,LEAF+0x216549);
  round(x,.33,1.6+i*.45,r,.35,.39,LEAF+[0x439839,0x73b440,0x98d23f][i]);
 }
 round(-x,1.26,-.04,1.26,1.15,.08,0x5d9148,18);
 round(-x,1.26,.044,1.09,1.09,.02,WATER+0x239fa5,18);
 for(let i=0;i<4;i++){
  const a=-x+.66*Math.sin(i*2),b=1.26+.63*Math.cos(i*2);
  round(a,b,.07,.19,.19,.013,0x74c444);
  if(i%2)round(a,b,.09,.06,.12,.16,0xff8394);
 }
 return m;
}

export function person(mesh,x,y,turn,phase,reach,race,who){
 const {box,round,contact}=mesh.part({},x,y,0,turn);
 const skin=SKIN+rgb(RACES[race].skin),shirt=CLOTH+({Mực:0x295b94,Vừng:0xc04122,Mầm:0x167561}[who]||0xe57423);
 contact(0,0,.01,.52,.39,.5);
 for(const k of [-1,1]){
  const swing=phase*k;
  box(k*.14,0,.075,.21,.23,.42,0x383041,.22,.23,swing);
  box(k*.14,.42*Math.sin(swing)+.03,.42*(1-Math.cos(swing)),.22,.34,.12,ink);
  box(k*.29,0,.56,.16,.21,.35,shirt,.17,.19,.6+reach*.76);
  box(k*.29,.35*Math.sin(.6+reach*.76),.82-.35*Math.cos(.6+reach*.76),.16,.16,.16,skin);
 }
 box(0,0,.43,.61,.41,.56,shirt,.49,.4);
 box(0,0,.54,.63,.42,.084,wood);
 box(0,0,.91,.69,.61,.55,skin);
 box(0,-.04,1.39,.75,.69,.17,ink,.68,.56);
 for(const k of [-1,1]){
  box(k*.147,.31,1.112,.082,.027,.118,ink);
  box(k*.147-.018,.33,1.181,.032,.016,.038,0xfffafa);
  box(k*.226,.312,1.05,.093,.025,.05,0xef8462);
  if(who==='Mầm')round(k*.32,0,1.48,.151,.145,.23,ink);
 }
 box(0,.32,1.021,.135,.027,.036,ink);
 if(!who){
  round(0,0,1.46,.64,.039,.46,0xffd66d,16);
  round(0,0,1.43,.63,.64,.04,wood,16);
  box(-.31,-.07,.46,.23,.54,.35,wood);
 }else box(0,0,1.39,.76,.66,.09,who==='Vừng'?gold:0xc23423);
}

// Rendering never advances a trip. A restored tab shows the committed endpoint.
export function mountMail(root,t,race,eco,reduce,animate){
 const l=currentLetter(t),fixed=lane(l),mobile=new Mesh();
 let m=t.mail;
 let side;
 let canvas=root.querySelector('canvas'),gl,cpu,id;
 const u=80,view={width:800,height:424,right:[u,0,0,400],down:[0,.5*u,-.866*u,232],
  near:[0,.866,.5],center:[0,0],span:12};
 function fallback(){
  const prev=gl;gl=null;prev?.dispose();
  const copy=canvas.cloneNode();canvas.replaceWith(copy);canvas=copy;
  cpu=canvasModel(canvas);root.dataset.renderer='canvas';
 }
 if(!eco)try{gl=createWorldGL(canvas);}catch{}
 if(!gl)fallback();
 else{
  root.dataset.renderer='webgl';
  canvas.addEventListener('webglcontextlost',()=>{if(gl){cancelAnimationFrame(id);fallback();draw(1);}},{once:true});
 }
 function draw(progress){
  const travel=Math.min(1,progress*1.38),pass=m?.receipt?Math.max(0,(progress-.74)/.26):0;
  const x=side*2.11*travel,y=1.94-.99*travel,step=Math.sin(travel*Math.PI*6)*.48;
  mobile.reset();
  person(mobile,x,y,-side*(travel<1?1.25:.65),step,1,race);
  if(m?.receipt)person(mobile,side*3.18,.86,.65*side,0,pass,race,l.who);
  const {box,round}=mobile.part({},x+side*(.25+.56*pass),y+.38,.78+.16*Math.sin(pass*Math.PI));
  box(0,0,0,.48,.06,.34,0xfff7cb);
  box(0,.035,.146,.47,.02,.018,wood);
  box(0,.053,.108,.095,.036,.091,0xbd291a);
  if(m?.receipt&&pass>.65)for(let i=-1;i<=1;i++)round(.43*i,.01,1.21+.31*pass-i*i*.14,.111,.01,.21,gold,4);
  if(gl&&!gl.render(fixed,mobile,view,{time:progress,earth:true,detail:1,sun:[.48,.33],range:12,night:0,shadow:.33,lamps:new Float32Array(12).fill(1e5)}))fallback();
  if(cpu)cpu.draw(software(fixed,mobile),view,-1);
  root.dataset.phase=progress<1?'walking':m?.receipt?'given':side?'stopped':'waiting';
 }
 let start;
 function tick(now){
  const p=Math.min(1,Math.max(0,(now-start)/1050));
  draw(p);
  if(p<1)id=requestAnimationFrame(tick);
 }
 function update(next,trip,play){
  // Keep the existing GL context while editing the same letter.
  cancelAnimationFrame(id);
  if(root!==next){
   const placeholder=next.querySelector('canvas');
   canvas.setAttribute('aria-label',placeholder.getAttribute('aria-label'));
   placeholder.replaceWith(canvas);
   next.dataset.renderer=root.dataset.renderer;
   root=next;
  }
  m=trip.mail;
  side=m?.stop?(m.stop===l.left?-1:1):0;
  start=performance.now();
  if(play&&!reduce&&side)tick(start);else draw(1);
 }
 update(root,t,animate);
 const dispose=()=>{cancelAnimationFrame(id);const prev=gl;gl=null;prev?.dispose();cpu?.dispose()};
 dispose.letter=l;
 dispose.update=update;
 return dispose;
}

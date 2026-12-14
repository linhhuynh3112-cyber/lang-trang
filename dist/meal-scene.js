import {person as reader} from './mail-scene.js';
// The cart travels in a miniature of the two paths. Its milestones are
// independent of the walkable tiles of a particular (possibly old) village.
import {Mesh,WOOD,LEAF,WATER,LAMP,SKIN,CLOTH,ROOF,rgb} from './world-geometry.js';
import {RACES} from './world.js';
import {createWorldGL} from './world-gl.js';
import {canvasModel} from './model-render.js';
import {software} from './cart-yard.js';

const pi=Math.PI,wood=WOOD+0x9e5028,honey=WOOD+0xe19a40,clay=0xa43c22;
const clamp=t=>Math.max(0,Math.min(1,t));
const ease=x=>{const t=clamp(x);return t*t*(3-2*t);};
const mix=(a,b,t)=>a+(b-a)*t;
const bank=s=>s<=0||s>=2?0:2.15*Math.sin(pi*s/2)**2;
const xAt=s=>3*s-8;
const routeLength=(s,path)=>{
 if(!path)return 3*s;
 let d=0;
 for(let i=0;i<s;i+=.05){
  const j=Math.min(i+.05,s);
  d+=Math.hypot(3*(j-i),bank(j)-bank(i));
 }
 return d;
};

function landscape(){
 const mesh=new Mesh();mesh.lights=[];
 const {box,round,contact}=mesh.part({},0,0,0);
 box(0,0,-.12,34,26,.08,0x91bf50);
 box(-4,0,-.038,19,1.98,.024,0xf3bd70);
 for(let i=0;i<=32;i++)round(xAt(i/16),bank(i/16),-.036,.98,.98,.019,0xeeb36b);
 // Water spans multiple tiles. Leave shoreline mask bits clear for this continuous reach.
 box(-5,-5.4,-.011,3.25,11,.015,WATER+0x50c0c0);
 round(-5,.025,-.009,1.61,1.61,.012,WATER+0x50c0c0,16);
 for(let i=0;i<14;i++){
  const a=pi*i/13;
  round(-5+1.6*Math.cos(a),.055+1.57*Math.sin(a),.005,.111,.097,.072,0x83a28c);
 }
 for(let i=0;i<19;i++){
  box(-7+i*.222,0,.019,.213,1.82,.066,i%3?honey:WOOD+0xcf7736);
  for(const k of [-1,1])box(-7+i*.222,k*.745,.086,.048,.048,.01,wood);
 }
 for(const k of [-1,1]){
  box(-5,k*.81,.01,4.35,.13,.14,wood);
  for(const x of [-7,-5,-3])round(x,k*.85,0,.088,.081,k===1?.32:.61,wood);
 }
 box(-5,-.85,.47,4.14,.11,.12,honey);
 for(let i=0;i<14;i++){
  const x=-5+(i%2?1:-1)*1.66,y=-i*.4+.9;
  round(x,y,0,.18+i%3*.06,.16,.19,0x799697);
 }
 for(let i=0;i<56;i++){
  const x=i*.36-11.8,y=-2.55-.56*Math.sin(i);
  if(x>-7&&x<-3)continue;
  round(x,y,-.05,.54,.22,.4+i%4*.2,LEAF+(i%2?0x378347:0x629d36));
  round(x,y,.34+i%4*.2,.124,.05,.12,i%2?0xffcc36:0xfff2ac);
 }
 for(const x of [-11,-8.6,-2,1,7,9]){
  contact(x,-3,0,1.7,1.2,.5);
  round(x,-3,0,.3,.14,1.9,wood);
  for(const k of [-1,1])round(x+k*.52,-3,1.3,.98,.49,1.22,LEAF+0x458937);
  round(x,-3,2.12,1.24,.32,1.23,LEAF+0x92bd29);
 }
 for(let i=0;i<44;i++){
  const x=i*.44-11,y=3.5+.3*Math.cos(i);
  for(const k of [-1,1])round(x+k*.092,y,0,.125,.034,.38+i%3*.097,LEAF+0x499139);
  if(i%3===0)round(x,y,.4,.11,.086,.1,0xffcf48);
 }
 for(const x of [-2,1]){
  box(x,-1.19,0,.13,.12,1.08,wood);
  box(x,-1.19,.78,.76,.16,.41,honey);
  for(let j=0;j<(x<0?2:3);j++)box(x-.18+j*.17,-1.09,.86,.066,.05,.23,0x69331f);
 }
 // Thatch, bamboo posts, hanging ladles and hearth.
 for(const x of [3.15,6.14]){
  round(x,-1.83,0,.106,.086,2.16,wood);
  for(const z of [.3,1.62])round(x,-1.83,z,.12,.12,.105,honey);
 }
 box(4.65,-1.81,1.92,3.5,.16,.21,honey);
 for(let i=0;i<3;i++){
  box(4.65,-2.21,1.97+i*.32,4.13-i*.86,2.13-i*.49,.39,ROOF+0xd98826,3-i*.86,1.48-i*.49);
  for(let j=-7+i*2;j<=7-i*2;j++)box(4.65+.259*j,-1.16-i*.24,1.91+i*.32,.198,.14,.19,ROOF+0xffba38);
 }
 for(let i=0;i<3;i++){
  const x=3.42+i*.24;
  box(x,-1.63,1.55,.05,.05,.38,wood);round(x,-1.63,1.44,.12,.1,.12,honey);
 }
 round(5.62,.24,.01,.81,.71,.21,0x765548,12);
 for(let j=0;j<9;j++){
  const a=2*pi*j/9;
  round(5.62+.62*Math.sin(a),.24+.62*Math.cos(a),.06,.19,.149,.24,0x50464a);
  round(5.62+.34*Math.sin(a),.24+.34*Math.cos(a),.2,.15,.01,.39,LAMP+0xff8914);
 }
 round(5.62,.24,.46,.4,.595,.44,0x48373d,12);
 round(5.62,.24,.9,.63,.62,.09,0x342635,12);
 round(5.62,.24,1,.54,.54,.01,0xffaf28,12);
 for(const k of [-1,1])box(5.62+k*.66,.24,.77,.24,.16,.105,0x392a2c);
 for(let i=0;i<21;i++)box(4.61,1.22+i*.06,.023,2.82,.058,.027,i%2?honey:0xfbd584);
 for(const k of [-1,1])box(4.61+k*1.24,1.82,.05,.083,1.32,.017,clay);
 return mesh;
}

// The same distance drives both the spoke rotation and the stride phase.
function cart(mesh,x,y,z,d){
 const {box,quad,contact}=mesh.part({},0,0,0);
 contact(x,y,z+.015,1,.71,.52);
 box(x-.47,y,z+.62,2.46,.12,.11,wood);
 box(x-.94,y,z+.658,.11,.88,.112,honey);
 box(x,y,z+.69,1.75,.94,.13,honey);
 for(const k of [-1,1]){
  const cy=y+k*.4;
  const rim=(a,r,v)=>[x+r*Math.sin(a),cy+v,z+.39+r*Math.cos(a)];
  for(let j=0;j<16;j++){
   const a=j*pi/8+d/.39,b=a+pi/8;
   quad(rim(a,.39,-.09),rim(b,.39,-.09),rim(b,.39,.09),rim(a,.39,.09),wood);
   quad(rim(a,.39,.09),rim(b,.39,.09),rim(b,.303,.09),rim(a,.303,.09),honey);
   if(!(j%2))quad(rim(a-.1,.33,.05),rim(a+.1,.33,.05),rim(a+.1,.02,.05),rim(a-.1,.02,.05),wood);
  }
  box(x,cy+.08,z+.3,.18,.15,.18,0x63341f);
 }
}
function produce(mesh,x,y,z){
 const {round,box}=mesh.part({},x,y,z);
 box(0,0,0,1.48,.58,.08,wood);
 for(const k of [-1,0,1]){
  const u=.483*k;
  round(u,0,.08,.17,.238,.34,honey);
  for(const h of [.14,.24,.36])round(u,0,h,.196+h*.13,.198+h*.13,.037,wood);
  for(const j of [-1,1]){
   round(u+j*.094,0,.39,.09,.077,.18,0xff7015);
   round(u+j*.122,0,.57,.087,.021,.18,LEAF+0x458236);
  }
 }
}
function person(mesh,x,y,z,turn,step,reach,hand,chef,race,smile,squat=0){
 const {box,round,contact}=mesh.part({},x,y,z-squat,turn);
 const skin=SKIN+rgb(RACES[race].skin),hair=rgb(RACES[race].hair);
 const shirt=CLOTH+(chef?0xae3420:0x207363);
 contact(0,0,.012+squat,.52,.36,.5);
 box(0,0,.49,.69,.46,.67,shirt,.56,.44);
 box(0,0,.69,.68,.48,.1,CLOTH+(chef?0xffbe34:0xe54825));
 box(0,0,1.1,.79,.68,.62,skin);
 box(0,-.04,1.62,.86,.72,.21,hair,.74,.67);
 if(chef){
  round(0,-.1,1.78,.224,.168,.26,hair);
  box(0,0,1.67,.89,.75,.102,CLOTH+0xffcc48);
 }else box(-.22,.31,1.48,.26,.11,.24,hair,.22,.1,.42);
 for(const k of [-1,1]){
  if(!chef){
   round(k*.38,-.16,1.57,.176,.224,.204,hair);
   round(k*.38,-.16,1.774,.224,.132,.148,hair);
   round(k*.38,-.16,1.73,.23,.23,.074,CLOTH+0xd85236);
  }
  box(k*.17,.34,1.35,.166,.04,.171,0xfff1de);
  box(k*.17,.369,1.375,.088,.03,.108,0x382635);
  box(k*.17-.023,.389,1.44,.034,.014,.035,0xfff9df);
  if(smile>0)box(k*.085,.352,1.23,.049,.03,.061*smile,0x873a24);
  box(k*.39,-.07,1.14,.109,.45,.56,hair);
  const stride=.46*Math.sin(k*step);
  const foot=squat+.14*Math.max(0,k*step),leg=Math.hypot(.58-foot,stride);
  box(k*.16,0,.58-leg,.23,.24,leg,0x39374d,.23,.23,Math.atan2(stride,.58-foot));
  box(k*.16,stride+.046,foot,.25,.36,.14,wood);
  const dy=reach,dz=.994-hand-squat,len=Math.hypot(dy,dz);
  box(k*.324,0,.994-len,.17,.16,len,shirt,.21,.21,Math.atan2(dy,dz));
  box(k*.324,dy,hand+squat-.09,.19,.19,.193,skin);
 }
 box(0,.351,1.222,.148,.031,.047,0x873a24);
}

// Only interpolate an already committed move. Restores start at its endpoint.
export function mealPose(t,from,ms){
 const arrival=t.stage==='arrived'&&t.delivered;
 const travel=(t.steps-from)*850;
 const s=mix(from,t.steps,travel?ease(ms/travel):1),x=xAt(s),y=t.path?bank(s):0;
 const d=routeLength(s,t.path),time=arrival?Math.max(0,ms-travel):0;
 const meet=ease(time/920),carry=ease((time-1300)/1080),lower=ease((time-2380)/450);
 const serve=ease((time-2990)/950);
 const phase=ms<travel?'roll':!arrival?'stop':time<920?'meet':time<2380?'carry':time<2990?'set':time<3940?'serve':'meal';
 return {s,x,y,d,time,meet,carry,lower,serve,phase,done:phase==='stop'||phase==='meal'};
}
function thankYou(mesh,t,race){
 const {box,round,contact}=mesh.part({},0,0,0);
 if(t.keepsakes[0]==='table'){
  reader(mesh,3.34,1.02,-.43,0,.55,race,'Mực');
  round(4.03,1.82,.66,.14,.23,.18,0x237674);
  round(4.03,1.82,.84,.23,.23,.026,0xffe7a7);
  for(const k of [-1,1])box(4.06,2.14+k*.04,.66,.59,.033,.031,wood);
 }else{
  // Broad folded hull and a tapering sail beside the cart.
  const x=2.04,y=1.71;
  contact(x,y,.01,.91,.44,.55);
  box(x,y,.01,.97,.25,.36,0xfff2c6,1.68,.61);
  box(x,y,.37,1.68,.61,.093,0x198798,1.86,.68);
  box(x,y,.465,1.72,.58,.018,0xffdda4);
  box(x,y,.48,1.22,.15,.79,0xeb4226,.04,.075);
  box(x,y,.48,.044,.16,.94,wood);
  box(x+.2,y,1.21,.41,.055,.19,0xffca32);
 }
}

function actors(t,p,race){
 const mesh=new Mesh(),{s,x,y,d,meet,carry,lower,serve,time}=p;
 const bridge=!t.path?Math.min(ease((s-.23)*8),ease((1.77-s)*8))*.093:0;
 const stride=p.phase==='roll'?.51*Math.sin(d*6.1):0;
 cart(mesh,x,y,bridge,d);
 // Release the crossbar before turning to watch Vừng unload the tray.
 person(mesh,x-1.42,y,bridge,-pi/2+meet,stride,.48-.27*meet,.72-.22*meet,false,race,meet);
 const cx=4.48-2.5*meet+2.5*carry;
 const lift=ease((time-920)/380);
 const trayZ=mix(.82+bridge+.22*lift,.06,lower);
 produce(mesh,x+2.5*carry,y+.25*carry,trayZ);
 const walk=meet-carry;
 // Hold the two edges until the tray reaches the mat. Only then let
 // go and face the players. The wrist and tray share the same lift curve.
 const grip=meet*(1-ease((time-2830)/160));
 person(mesh,cx,mix(.2+.51*serve,y+.25*carry,grip),0,pi*.5*grip,
  Math.sin(walk*pi*5)*.44,mix(.21+.38*serve,.34,grip),
  mix(.52+.27*serve,trayZ+.04,grip),true,race,lower,.36*lower*grip);
 const {round,box}=mesh.part({},0,0,0);
 const table=t.keepsakes.includes('table');
 if(t.promise==='table'){
  for(const k of [-1,1])box(3.57+.19*k,1.81,.08,.14,.82,.135,wood);
  box(4.87,1.81,.08,1.87,.97,.08,honey);
 }
 if(t.promise==='basket'||t.keepsakes.includes('basket')){
  round(.51,1.38,0,.28,.4,.51,honey);
  for(let j=0;j<4;j++)round(.51,1.38,.1+j*.109,.32+j*.032,.325+j*.032,.035,wood);
  for(let j=0;j<=12;j++){
   if(t.promise==='basket'&&j>3&&j<9)continue;
   const a=pi*j/12;
   round(.51+.36*Math.cos(a),1.38,.46+.38*Math.sin(a),.051,.052,.108,wood);
  }
 }
 if(table){
  for(const k of [-1,1])for(const j of [-1,1])box(4.65+k*.81,1.84+j*.33,.07,.13,.13,.48,wood);
  box(4.65,1.84,.54,1.97,.93,.114,honey);
 }
 if(t.supper==='shared'&&p.phase==='meal')thankYou(mesh,t,race);
 if(serve){
  const bx=mix(5.62,4.65,serve),by=mix(.24,1.84,serve);
  const z=mix(1.05,table?.66:t.promise==='table'?.16:.079,serve)+.36*Math.sin(pi*serve);
  round(bx,by,z,.24,.441,.34,clay,14);
  round(bx,by,z+.34,.458,.47,.064,0xffefb5,14);
  round(bx,by,z+.408,.41,.41,.012,[0xf97a14,0xffca23,0x91b941][t.dish]??0xff9626,14);
  for(const k of [-1,0,1])round(bx+k*.195,by+.08*k*k,z+.42,.094,.073,.051,k?0xf35c19:0x399139);
 }
 for(let j=0;j<3;j++){
  const v=(time/1300+j/3)%1;
  round(5.62+.17*Math.sin(v*6),.24,1.06+v*.89,.115*(1-v),.085*(1-v),.069,0xffeac1);
 }
 return mesh;
}
export function mountMeal(root,t,race,eco,reduce,from,sound){
 const fixed=landscape(),button=root.querySelector('.meal-skip'),caption=root.querySelector('.meal-caption');
 let canvas=root.querySelector('canvas'),gl,cpu,frame,last,elapsed,previous;
 const names={roll:'Mầm đẩy xe',meet:'Vừng ra đón',carry:'Vừng dỡ rau',set:'Rau đã tới bếp',serve:'Vừng dọn món',meal:'Cơm làng đã sẵn sàng',stop:t.steps?'Xe dừng ở mốc '+t.steps+' / 3':'Chọn đường tới bếp'};
 if(t.supper==='shared')names.meal=t.keepsakes[0]==='table'?'Mực đến ăn cùng làng':'Thuyền giấy Mực tặng';
 function fallback(){
  gl?.dispose();gl=null;
  const copy=canvas.cloneNode();canvas.replaceWith(copy);canvas=copy;
  cpu=canvasModel(canvas);canvas.dataset.renderer='canvas';
 }
 if(!eco)try{gl=createWorldGL(canvas);}catch{}
 if(!gl)fallback();
 else{
  canvas.dataset.renderer='webgl';
  canvas.addEventListener('webglcontextlost',()=>{if(gl){fallback();finish();}},{once:true});
 }
 function draw(p){
  const {width,height}=canvas,u=width/8.15,cx=p.x+1.1+.88*ease(p.s-2),cy=p.y*.6;
  const view={width,height,right:[u,0,0,width/2-u*cx],down:[0,.46*u,-Math.sqrt(1-.46**2)*u,height*.676-cy*u*.46],
   near:[0,Math.sqrt(1-.46**2),.46],center:[cx,cy],span:10};
  const moving=actors(t,p,race);
  if(gl&&!gl.render(fixed,moving,view,{time:p.d,earth:true,detail:1,sun:[.48,.33],range:12,night:0,shadow:.33,lamps:new Float32Array(12).fill(1e5)}))fallback();
  if(cpu)cpu.draw(software(fixed,moving),view,-1);
  if(root.dataset.phase!==p.phase){
   root.dataset.phase=p.phase;caption.textContent=names[p.phase];
  }
  root.querySelectorAll('[data-stop]').forEach(el=>el.classList.toggle('passed',Number(el.dataset.stop)<=p.s));
 }
 function tick(now){
  // A slow render or a background tab must not swallow the hand-off.
  elapsed+=Math.min(180,Math.max(0,now-last));
  last=now;
  const p=mealPose(t,from,elapsed);
  draw(p);
  if(p.phase==='roll'&&Math.floor(p.d)!==Math.floor(previous?.d??-1))sound('wheel',-.27);
  if(p.phase!==previous?.phase){
   if(p.phase==='carry')sound('wood',-.43);
   if(p.phase==='set')sound('wood',.16);
   if(p.phase==='serve')sound('soup',.63);
  }
  previous=p;
  if(!p.done)frame=requestAnimationFrame(tick);
  else idle();
 }
 function idle(){
  if(button===document.activeElement&&t.stage!=='arrived')root.closest('article').querySelector('[data-value$="|push|"]')?.focus({preventScroll:true});
  button.hidden=reduce||t.stage!=='arrived';
  button.textContent='Xem lại';button.dataset.playing='no';
 }
 function finish(){
  cancelAnimationFrame(frame);draw(mealPose(t,t.steps,5000));idle();
 }
 function play(){
  elapsed=0;last=performance.now();previous=null;button.hidden=false;button.textContent='Bỏ qua';button.dataset.playing='yes';
  tick(performance.now());
 }
 button.onclick=()=>{
  if(button.dataset.playing==='yes')finish();
  else{from=0;play();}
 };
 if(!reduce&&from<t.steps)play();else finish();
 return ()=>{cancelAnimationFrame(frame);const old=gl;gl=null;old?.dispose();cpu?.dispose();};
}

// The mayor, neighbours, a buffalo, hens and Ba sừng. Round heads, short legs, and a walk
// that is worked out from how far they really move.
import {THREE,Bo,C,solid,canvas,clamp,lerp} from './bo.js';
const ink=0x3a2620,skin=0xffd2a6;
const pivot=(b,p)=>{const g=new THREE.Group();g.position.set(...p);if(b)g.add(b.mesh());return g;};
// Faces are painted once per mood: two tall eyes, a glint, a blush and an easy smile.
const faces={};
function faceMaterial(skinColour,shut,hair){const key=skinColour+(shut?'s':'o')+hair;return faces[key]??=new THREE.MeshStandardMaterial({roughness:.6,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,map:canvas(256,256,x=>{const css=c=>'#'+new THREE.Color(c).getHexString();x.lineCap='round';
 for(const q of [-1,1]){const cx=128+q*50;x.fillStyle='rgba(255,120,110,.5)';x.fillRect(cx+q*18-20,150,40,20);if(shut){x.strokeStyle='#2b1a16';x.lineWidth=10;x.beginPath();x.arc(cx,112,20,.25,Math.PI-.25);x.stroke();}else{x.fillStyle='#2b1a16';x.beginPath();x.roundRect(cx-15,82,30,56,13);x.fill();x.fillStyle='#fff';x.fillRect(cx-7,90,13,15);x.fillRect(cx+4,120,7,8);}x.strokeStyle=css(hair);x.lineWidth=9;x.beginPath();x.moveTo(cx-19,60);x.lineTo(cx+19,60);x.stroke();}
 x.fillStyle='#8f2f28';x.beginPath();x.arc(128,160,25,0,Math.PI);x.fill();x.fillStyle='#ff8d86';x.beginPath();x.arc(128,174,11,Math.PI,0);x.fill();},{repeat:false})});}
export function person({coat=C.cham,trim=C.vang,legs=C.kem,hair=ink,hat='khan',hatColour=C.cham,face=skin,skirt=false,s=1}={}){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const t=new Bo();
 // A square-shouldered tunic with a split hem, sash and crossed collar.
 t.box(.58,.5,.32,coat,{p:[0,.76,0]});t.box(skirt?.64:.6,skirt?.32:.2,skirt?.4:.35,coat,{p:[0,skirt?.4:.44,0],low:.78});t.box(.6,.08,.345,trim,{p:[0,.58,0]});t.box(.09,.3,.02,trim,{p:[.06,.83,.165],r:[0,0,.42]});t.box(.3,.05,.34,C.kem,{p:[0,1.0,0]});t.box(.1,.1,.03,trim,{p:[.14,.58,.18]});body.add(t.mesh());
 const head=pivot(null,[0,1.02,0]),h=new Bo();h.box(.6,.54,.54,face,{p:[0,.29,0],low:.95,top:1.02});
 h.box(.66,.16,.6,hair,{p:[0,.56,-.01]}).box(.66,.42,.14,hair,{p:[0,.36,-.25]});for(const q of [-1,1])h.box(.07,.3,.36,hair,{p:[q*.31,.44,-.08]});for(let i=0;i<4;i++)h.box(.165,.1+.03*(i%2),.07,hair,{p:[-.245+i*.163,.5,.275]});
 if(hat==='khan')for(let i=0;i<3;i++)h.box(.74-.05*i,.105,.7-.05*i,i%2?trim:hatColour,{p:[0,.6+i*.1,-.02]});
 else if(hat==='non')for(let i=0;i<5;i++)h.box(1.08-.23*i,.085,1.08-.23*i,i%2?0xe9cf86:0xf8e6ae,{p:[0,.62+i*.08,-.01]});
 else if(hat==='bui'){h.box(.28,.24,.28,hair,{p:[0,.74,-.08]});h.box(.32,.07,.32,trim,{p:[0,.67,-.08]});}
 else if(hat==='hai')for(const q of [-1,1]){h.box(.22,.22,.22,hair,{p:[q*.36,.66,-.05]});h.box(.1,.1,.24,trim,{p:[q*.28,.6,-.05]});}
 else if(hat==='mu'){h.box(.7,.16,.64,hatColour,{p:[0,.63,-.02]}).box(.5,.05,.26,hatColour,{p:[0,.58,.4]});}
 head.add(h.mesh());const open=faceMaterial(face,false,hair),shut=faceMaterial(face,true,hair),plate=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),open);plate.position.set(0,.25,.274);head.add(plate);body.add(head);
 const arm=()=>new Bo().box(.2,.36,.24,coat,{p:[0,-.16,0]}).box(.215,.06,.255,trim,{p:[0,-.33,0]}).box(.17,.14,.2,face,{p:[0,-.43,0]}),leg=()=>new Bo().box(.24,.32,.27,legs,{p:[0,-.15,0]}).box(.25,.12,.34,ink,{p:[0,-.35,.03]});
 const armL=pivot(arm(),[.4,.98,0]),armR=pivot(arm(),[-.4,.98,0]),legL=pivot(leg(),[.14,.41,0]),legR=pivot(leg(),[-.14,.41,0]);body.add(armL,armR,legL,legR);root.scale.setScalar(s);
 let phase=Math.random()*6,blink=2+Math.random()*3,pace=0,cheer=0;root.userData.cheer=()=>{cheer=1.6;};
 root.userData.move=(speed,dt,now,mood='')=>{
  pace=lerp(pace,speed,Math.min(1,dt*10));phase+=dt*(3+pace*2.55);const k=clamp(pace/3.4),w=Math.sin(phase);cheer=Math.max(0,cheer-dt);
  legL.rotation.x=w*.95*k;legR.rotation.x=-w*.95*k;armL.rotation.x=-w*.95*k;armR.rotation.x=w*.95*k;armL.rotation.z=.05+.03*Math.sin(now*2);armR.rotation.z=-armL.rotation.z;
  body.position.y=Math.abs(Math.cos(phase))*.05*k+(cheer?Math.abs(Math.sin(cheer*8))*.32:0);body.rotation.x=.05*k;body.rotation.z=w*.025*k;head.rotation.z=(1-k)*.03*Math.sin(now*.9);head.rotation.x=(1-k)*.02*Math.sin(now*1.7);
  if(cheer)armL.rotation.x=armR.rotation.x=-2.9+.2*Math.sin(now*14);else if(mood==='chao'){armR.rotation.x=-2.75;armR.rotation.z=-.2+.3*Math.sin(now*9);}else if(mood==='lam'){armR.rotation.x=-1.1+.55*Math.sin(now*5);armL.rotation.x=-.9;}
  blink-=dt;plate.material=blink<.12?shut:open;if(blink<0)blink=2+Math.random()*3.5;
 };
 return root;
}
export function threeHorn(){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);const b=new Bo(),jade=0x4fb39c,pale=0xf6e8c4;
 b.ball(.42,jade,{p:[0,.52,-.12],s:[.92,.86,1.18],n:22,low:.76});b.ball(.36,pale,{p:[0,.43,-.05],s:[.86,.76,1.1],n:18});for(const [x,y,z,r] of [[.24,.82,-.25,.07],[-.2,.85,-.05,.055],[.05,.89,-.38,.06],[-.28,.72,-.4,.05]])b.ball(r,0x2f8a78,{p:[x,y,z],s:[1,.5,1],n:8});
 b.rope([[0,.5,-.5],[0,.42,-.78],[0,.56,-1.0]],.12,jade,{n:10});b.ball(.1,jade,{p:[0,.58,-1.02],n:10});body.add(b.mesh());
 const head=pivot(null,[0,.72,.3]),h=new Bo();h.add(new THREE.SphereGeometry(.46,24,14),0x3f9d8f,{p:[0,.2,-.1],s:[1.12,1,.26],r:[-.35,0,0]});h.ring(.42,.05,C.vang,{p:[0,.2,-.07],r:[-.35,0,0],arc:Math.PI});for(let i=0;i<7;i++){const a=i*Math.PI/6;h.ball(.066,C.vang,{p:[Math.cos(a)*.5,.2+Math.sin(a)*.44,-.12-.12*Math.sin(a)],n:9});}
 h.ball(.31,jade,{p:[0,.08,.16],s:[1,.92,1.05],n:22,low:.82});h.ball(.17,pale,{p:[0,-.02,.4],s:[1.12,.8,.85],n:16});for(const q of [-1,1]){h.add(new THREE.ConeGeometry(.055,.32,10),C.kem,{p:[q*.15,.42,.2],r:[.55,0,-q*.18]});h.ball(.062,0x2b1a16,{p:[q*.17,.13,.39],s:[.8,1.25,.6],n:12});h.ball(.02,0xffffff,{p:[q*.17+.018,.17,.43],n:7,low:1,top:1.2});h.ball(.055,0xff9a86,{p:[q*.235,.0,.33],s:[1,.6,.4],n:9});h.ball(.014,0x2f6f63,{p:[q*.05,.06,.53],n:6});}h.add(new THREE.ConeGeometry(.045,.14,10),C.kem,{p:[0,.14,.5],r:[.9,0,0]});h.rope([[-.08,-.07,.52],[0,-.1,.545],[.08,-.07,.52]],.012,0x8a3a2a,{n:5});head.add(h.mesh());body.add(head);
 const legs=[[.2,.2],[-.2,.2],[.21,-.42],[-.21,-.42]].map(([x,z])=>{const l=new Bo();l.tube(.105,.125,.32,jade,{p:[0,-.14,0],n:12});for(const q of [-1,0,1])l.ball(.036,C.kem,{p:[q*.06,-.28,.1],n:7});const p=pivot(l,[x,.33,z]);body.add(p);return p;});
 let phase=0,pace=0;root.userData.move=(speed,dt,now)=>{pace=lerp(pace,speed,Math.min(1,dt*8));phase+=dt*(2+pace*3.4);const k=clamp(pace/3);legs.forEach((l,i)=>l.rotation.x=Math.sin(phase+(i===0||i===3?0:Math.PI))*.7*k);body.position.y=Math.abs(Math.sin(phase))*.05*k;body.rotation.z=Math.sin(phase)*.04*k;head.rotation.y=(1-k)*.35*Math.sin(now*.8);head.rotation.x=.05*Math.sin(now*2.1);};
 return root;
}
export function buffalo(){const b=new Bo(),g=0x6d6670;b.ball(.62,g,{p:[0,1,0],s:[.8,.78,1.28],n:20,low:.7});for(const [x,z] of [[.27,.5],[-.27,.5],[.27,-.5],[-.27,-.5]])b.tube(.13,.15,.75,g,{p:[x,.36,z],n:10}).tube(.155,.16,.12,0x3d363c,{p:[x,.05,z],n:10});b.ball(.32,g,{p:[0,1.18,.98],s:[.88,.9,1.1],n:16});b.ball(.2,0xc9b8ae,{p:[0,1.05,1.24],s:[1.1,.8,.8],n:14});for(const q of [-1,1]){b.rope([[q*.18,1.4,.9],[q*.5,1.52,.82],[q*.66,1.78,.66],[q*.5,1.95,.55]],.065,0xe9dcc0,{n:8});b.ball(.045,0x201616,{p:[q*.2,1.26,1.2],n:8});b.ball(.11,g,{p:[q*.36,1.24,.88],s:[1.5,.5,.8],n:9});}b.rope([[0,1.1,-.78],[0,.7,-.98],[.05,.45,-.96]],.03,g,{n:6});b.ball(.07,0x3d363c,{p:[.05,.42,-.96],n:7});return b.mesh();}
export function hen(c=0xfff4e0){const b=new Bo();b.ball(.15,c,{p:[0,.2,0],s:[.85,.85,1.15],n:14});b.ball(.1,c,{p:[0,.36,.13],n:12});b.ball(.1,c,{p:[0,.3,-.16],s:[.5,1,.7],r:[-.5,0,0],n:10});b.add(new THREE.ConeGeometry(.03,.08,8),0xf2a03c,{p:[0,.35,.25],r:[Math.PI/2,0,0]});b.ball(.04,0xe0452f,{p:[0,.46,.13],s:[.5,1,1.3],n:8});for(const q of [-1,1]){b.ball(.016,0x201616,{p:[q*.07,.38,.19],n:6});b.tube(.012,.012,.12,0xf2a03c,{p:[q*.05,.05,0],n:5});}return b.mesh();}
// A paper bubble over somebody who has something to say.
export function mark(text='!'){const t=canvas(128,128,x=>{x.fillStyle='#2b211c';x.beginPath();x.arc(64,58,50,0,7);x.fill();x.beginPath();x.moveTo(48,98);x.lineTo(64,124);x.lineTo(80,98);x.fill();x.fillStyle='#ffd45e';x.beginPath();x.arc(64,58,42,0,7);x.fill();x.fillStyle='#a92f1f';x.font='900 66px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,64,62);},{repeat:false});const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true}));s.scale.setScalar(.62);s.renderOrder=5;return s;}

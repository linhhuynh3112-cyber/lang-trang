// The mayor, neighbours, a buffalo, hens and Ba sừng. Round heads, short legs, and a walk
// that is worked out from how far they really move.
import {THREE,Bo,C,solid,canvas,clamp,lerp} from './bo.js';
const ink=0x3a2620,skin=0xffd2a6;
const pivot=(b,p)=>{const g=new THREE.Group();g.position.set(...p);if(b)g.add(b.mesh());return g;};
export function person({coat=C.cham,trim=C.vang,legs=C.kem,hair=ink,hat='khan',hatColour=C.cham,face=skin,skirt=false,s=1}={}){
 const root=new THREE.Group(),body=new THREE.Group();root.add(body);
 const t=new Bo();
 // Long tunic: narrow shoulders, a soft flare, a crossed collar and a sash.
 t.turn(skirt?[[0,.24],[.36,.24],[.33,.42],[.235,.72],[.215,.86],[.16,1.0],[.07,1.04],[0,1.04]]:[[0,.34],[.31,.34],[.29,.46],[.235,.7],[.22,.86],[.165,1.0],[.07,1.04],[0,1.04]],coat,{n:22,low:.72});
 t.ring(.232,.036,trim,{p:[0,.7,0],r:[Math.PI/2,0,0]});t.rope([[-.1,1.0,.1],[0,.88,.2],[.06,.74,.225]],.024,trim,{n:6});t.ring(.095,.03,C.kem,{p:[0,1.02,0],r:[Math.PI/2,0,0],n:14});t.ball(.03,trim,{p:[.09,.6,.262],n:7});
 body.add(t.mesh());
 const head=pivot(null,[0,1.06,0]),h=new Bo();
 h.ball(.335,face,{p:[0,.3,0],s:[1.06,.95,1],n:24,low:.93,top:1.02});for(const q of [-1,1])h.ball(.07,face,{p:[q*.345,.27,0],n:10});h.ball(.036,0xf2a987,{p:[0,.235,.335],n:8,low:1});
 h.ball(.352,hair,{p:[0,.36,-.055],s:[1.06,.93,1.0],n:22,low:.75});
 for(let i=0;i<5;i++)h.ball(.12,hair,{p:[-.22+i*.11,.52-.02*Math.abs(i-2),.245-.035*Math.abs(i-2)],s:[1,.72,.55],r:[0,0,(2-i)*.16],n:10});
 if(hat==='khan'){h.ball(.27,hatColour,{p:[0,.6,-.04],s:[1,.34,1],n:16,low:.6});for(let i=0;i<4;i++)h.ring(.31-.012*i,.052,i%2?hatColour:trim,{p:[0,.5+i*.056,-.03],r:[Math.PI/2-.1,0,0]});}
 else if(hat==='non'){h.add(new THREE.ConeGeometry(.62,.42,26,1,true),0xf1dca0,{p:[0,.7,-.02],low:.9});h.add(new THREE.ConeGeometry(.6,.4,26,1,true).scale(-1,1,1),0xc9a45e,{p:[0,.69,-.02],low:.7,top:.7});for(let i=1;i<4;i++)h.ring(.62*i/4,.008,0xd0aa62,{p:[0,.91-.42*i/4,-.02],r:[Math.PI/2,0,0]});}
 else if(hat==='bui'){h.ball(.16,hair,{p:[0,.72,-.08],n:12});h.ring(.09,.03,trim,{p:[0,.63,-.07],r:[Math.PI/2,0,0],n:12});}
 else if(hat==='hai')for(const q of [-1,1]){h.ball(.13,hair,{p:[q*.28,.62,-.06],n:12});h.ring(.07,.028,trim,{p:[q*.24,.55,-.06],r:[1.2,0,q*.7],n:10});}
 head.add(h.mesh());
 // Eyes are glossy beads, with two glints and a blush below.
 const e=new Bo();for(const q of [-1,1]){e.ball(.057,0x2b1a16,{p:[q*.135,.295,.292],s:[.86,1.3,.5],n:14,low:.9});e.ball(.019,0xffffff,{p:[q*.135+.02,.332,.322],n:8,low:1,top:1.2});e.ball(.01,0xffffff,{p:[q*.135-.016,.268,.322],n:6,low:1,top:1.2});e.ball(.056,0xff9a86,{p:[q*.215,.195,.262],s:[1,.62,.3],n:10,low:1});e.rope([[q*.09,.4,.3],[q*.135,.418,.297],[q*.185,.402,.28]],.0115,hair,{n:5});}
 e.rope([[-.045,.178,.327],[0,.158,.332],[.045,.178,.327]],.0115,0xa3402f,{n:5});const eyes=e.mesh(solid,false);head.add(eyes);
 body.add(head);
 const limb=(len,r1,r2,c,end,ec)=>{const b=new Bo();b.add(new THREE.CapsuleGeometry(r1,len,5,12),c,{p:[0,-len/2-.02,0],s:[1,1,1]});if(end==='tay'){b.tube(r1*1.12,r2,.12,c,{p:[0,-len-.02,0],n:12});b.ball(.062,ec,{p:[0,-len-.1,.005],n:10});}else{b.add(new THREE.SphereGeometry(.1,14,10),ec,{p:[0,-len-.06,.045],s:[.9,.66,1.35]});}return b;};
 const armL=pivot(limb(.24,.068,.1,coat,'tay',face),[.225,.93,0]),armR=pivot(limb(.24,.068,.1,coat,'tay',face),[-.225,.93,0]),legL=pivot(limb(.24,.085,.09,legs,'chan',ink),[.105,.42,0]),legR=pivot(limb(.24,.085,.09,legs,'chan',ink),[-.105,.42,0]);
 armL.rotation.z=.28;armR.rotation.z=-.28;body.add(armL,armR,legL,legR);root.scale.setScalar(s);
 let phase=Math.random()*6,blink=2+Math.random()*3,pace=0;
 root.userData.move=(speed,dt,now,mood='')=>{
  pace=lerp(pace,speed,Math.min(1,dt*10));phase+=dt*(3+pace*2.55);const k=clamp(pace/3.4),w=Math.sin(phase);
  legL.rotation.x=w*.85*k;legR.rotation.x=-w*.85*k;armL.rotation.x=-w*.75*k;armR.rotation.x=w*.75*k;
  body.position.y=Math.abs(Math.cos(phase))*.055*k+(1-k)*.008*Math.sin(now*2.2);body.rotation.x=.09*k;body.rotation.z=w*.035*k;head.rotation.z=-w*.03*k+(1-k)*.03*Math.sin(now*.9+phase*.01);head.rotation.x=-.06*k;
  if(mood==='chao'){armR.rotation.x=-2.5+.1*Math.sin(now*3);armR.rotation.z=-.35+.35*Math.sin(now*9);}else armR.rotation.z=-.28;
  if(mood==='lam'){armR.rotation.x=-1.1+.55*Math.sin(now*5);armL.rotation.x=-.9;}
  blink-=dt;eyes.scale.y=blink<.12?.12:1;eyes.position.y=blink<.12?.26:0;if(blink<0)blink=2+Math.random()*3.5;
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

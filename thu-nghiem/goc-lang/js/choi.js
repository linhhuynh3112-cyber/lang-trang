// One full turn of the game inside the village: somebody asks for help, blocks are the
// lesson, the reward pays for a building, and the village changes.
import {THREE,Bo,C,painted,canvas,lampMaterial,clamp,lerp} from './bo.js';
import {plots,height} from './dat.js';
import {buildings,walls} from './nha.js';
import {person} from './nguoi.js';
import {lessons,wallet,tour} from './bai.js';
const $=s=>document.querySelector(s),make=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;};
export function play({scene,renderer,hero,pet,folk,view,shot,face,tall}){
 const own=[8,6,0],done={math:0,vi:0,en:0},built=[];let mode='',quest=0,learn=null,plan=null,stop=0;
 // ---- Purse and the one thing to do next ------------------------------------------
 const chips=$('#vi');wallet.forEach((w,i)=>{const c=make('span');c.style.setProperty('--mau',w.colour);c.title=w.name;c.append(make('i'),make('b',own[i]),make('small',w.name));chips.append(c);});
 const purse=()=>[...chips.children].forEach((c,i)=>{const b=c.querySelector('b');if(+b.textContent!==own[i]){b.textContent=own[i];c.classList.remove('nay');void c.offsetWidth;c.classList.add('nay');}});
 const who=n=>folk.find(f=>f.name===n),quests=[
  {text:'Trẻ trong làng chưa có chỗ học. Giúp Mầm tính hàng để góp vàng',to:()=>who('Mầm').g.position,ok:()=>own[0]>=28},
  {text:'Lên đình giúp Bà Thu soạn lời mời, góp năng lượng',to:()=>who('Bà Thu').g.position,ok:()=>own[1]>=20},
  {text:'Đón cô Anna từ xa đến, góp ngoại giao',to:()=>who('Anna').g.position,ok:()=>own[2]>=6},
  {text:'Đủ rồi! Xây Trường làng trên khu đất trống',to:()=>plots[0],ok:()=>built.some(b=>b.id==='school')},
  {text:'Làng có trường rồi! Học thêm để xây nhà, hoặc bấm Tính năng',to:()=>null,ok:()=>false}];
 function next(){while(quests[quest].ok())quest++;$('#viec b').textContent=quests[quest].text;$('#viec small').textContent='Việc '+Math.min(quest+1,4)+'/4';$('#viec').classList.toggle('xong',quest===4);}
 const guide=new THREE.Group();{const b=new Bo();b.add(new THREE.ConeGeometry(.3,.42,4),C.vang,{r:[Math.PI,0,0],low:1}).box(.24,.4,.24,C.vang,{p:[0,.38,0],low:1});guide.add(b.mesh(undefined,false));scene.add(guide);}
 // ---- Flying cubes for rewards and joy ----------------------------------------------
 const bits=new THREE.InstancedMesh(new THREE.BoxGeometry(.13,.13,.13),new THREE.MeshStandardMaterial({roughness:.5}),90),fly=[],o=new THREE.Object3D(),tint=new THREE.Color();bits.frustumCulled=false;for(let i=0;i<90;i++)bits.setColorAt(i,tint.set(0xffffff));bits.count=0;scene.add(bits);
 function burst(p,colours,n=26,up=4){for(let i=0;i<n&&fly.length<90;i++)fly.push({p:[p.x,p.y,p.z],v:[(Math.random()-.5)*4,up*(.6+Math.random()*.7),(Math.random()-.5)*4],c:colours[i%colours.length],t:1.3+Math.random()*.6});}
 // ---- A lesson: blocks hang in the air beside whoever asked ---------------------------
 const board=new THREE.Group();scene.add(board);let tiles=[];
 const word=(text,w)=>{const t=canvas(512,128,x=>{x.fillStyle='#fff3d8';x.fillRect(0,0,512,128);x.fillStyle='#2b211c';x.font='800 '+(text.length>10?58:74)+'px "Baloo 2",system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,256,68);},{repeat:false}),side=new THREE.MeshStandardMaterial({color:0xffc02e,roughness:.5}),front=new THREE.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.42}),m=new THREE.Mesh(new THREE.BoxGeometry(w,w/4,.26),[side,side,side,side,front,side]);m.castShadow=true;return m;};
 function clear(){for(const m of tiles){board.remove(m);m.geometry.dispose();for(const x of [m.material].flat()){x.map?.dispose();x.dispose();}}tiles=[];}
 function lesson(f,key){const L=lessons[key],q=L.list[done[key]%L.list.length];learn={f,key,L,q,lock:false};mode='hoc';clear();
  const p=f.g.position,a=f.hoc??f.turn??0,d=tall()?8.2:6.6;f.g.rotation.y=a;hero.position.set(p.x+Math.sin(a+1.25)*1.35,hero.position.y,p.z+Math.cos(a+1.25)*1.35);face(hero,a+.25,1);
  shot({eye:[p.x+Math.sin(a)*d,p.y+2.5,p.z+Math.cos(a)*d],aim:[p.x,p.y+(tall()?.55:1.15),p.z]});board.position.set(p.x+Math.sin(a)*.55,p.y+1.95,p.z+Math.cos(a)*.55);board.rotation.y=a;
  if(q.fill)for(let i=0;i<q.of;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshStandardMaterial({color:0xf4ead6,emissive:0xf4ead6,emissiveIntensity:.38,roughness:.5}));m.position.set((i%4-1.5)*.62,1.0-Math.floor(i/4)*.62,0);m.castShadow=true;m.userData.on=false;tiles.push(m);}
  else q.words.forEach((t,i)=>{const m=word(t,2.05);m.position.set(0,1.22-i*.6,0);tiles.push(m);});
  tiles.forEach((m,i)=>{m.userData.i=i;m.userData.y=m.position.y;m.userData.pop=-i*.12;m.scale.setScalar(.01);board.add(m);});
  $('#hoc small').textContent=f.name+' nhờ · '+L.subject;$('#hoc p').textContent=q.ask;$('#hoc output').textContent=q.fill?'Đã tô 0/'+q.of+' giỏ':'Chạm vào khối em chọn';$('#hoc output').className='';$('#xong').hidden=!q.fill;$('#tiep').hidden=true;hud();}
 const tell=(t,c)=>{$('#hoc output').textContent=t;$('#hoc output').className=c;};
 function answer(ok,m){if(ok){learn.lock=true;const {L,key,f,q}=learn;own[L.slot]+=L.gain;done[key]++;(m?[m]:tiles.filter(x=>x.userData.on)).forEach(x=>x.userData.win=1);f.g.userData.cheer();hero.userData.cheer();const w=new THREE.Vector3();board.getWorldPosition(w);w.y+=.6;burst(w,[wallet[L.slot].colour,'#ffffff'],30);purse();tell('Đúng rồi! '+q.why+' +'+L.gain+' '+wallet[L.slot].name.toLowerCase(),'dung');$('#xong').hidden=true;$('#tiep').hidden=false;$('#tiep').textContent=quests[quest].ok()?'Xong việc':'Câu nữa';}
  else{tell('Chưa phải. '+learn.q.hint,'sai');if(m)m.userData.no=.5;}}
 function touch(m){if(!learn||learn.lock)return;if(learn.q.fill){m.userData.on=!m.userData.on;m.material.color.set(m.userData.on?0xf07a28:0xf4ead6);m.material.emissive.copy(m.material.color);m.userData.no=.18;tell('Đã tô '+tiles.filter(x=>x.userData.on).length+'/'+learn.q.of+' giỏ','');}else answer(m.userData.i===learn.q.pick,m);}
 $('#xong').onclick=()=>answer(tiles.filter(x=>x.userData.on).length===learn.q.fill);
 $('#tiep').onclick=()=>{const {f,key}=learn;if(quests[quest].ok())home();else lesson(f,key);};
 // ---- Building ------------------------------------------------------------------------
 const signs=plots.map((p,i)=>{const b=new Bo();b.brick(4.7,.08,4.7,0xf3d9a4,{p:[0,.03,0]});for(const [x,z] of [[-1,-1],[1,-1],[1,1],[-1,1]]){b.box(.18,.62,.18,C.goSang,{p:[x*2.3,.3,z*2.3]});}for(const s of [-1,1])b.brick(4.5,.06,.05,C.son,{p:[0,.48,s*2.3]}).brick(.05,.06,4.5,C.son,{p:[s*2.3,.48,0]});const m=b.mesh();m.position.set(p.x,height(p.x,p.z),p.z);m.userData.plot=i;scene.add(m);return m;});
 const landing=()=>{const m=painted(),old=m.onBeforeCompile,u={value:0};m.onBeforeCompile=s=>{old(s);s.uniforms.uLand=u;s.vertexShader=('attribute float land;uniform float uLand;\n'+s.vertexShader).replace('#include <begin_vertex>','#include <begin_vertex>\nfloat lk=clamp((uLand-land)/.14,0.,1.);transformed.y+=(1.-lk)*(1.-lk)*5.;if(lk<=0.)transformed*=0.;');};m.userData.u=u;return m;};
 const model=(id,moving)=>{const b=new Bo(),l=new Bo(),g=new THREE.Group();buildings[id].blocks(b,l);const m=moving?landing():undefined,mesh=moving?b.rising(m):b.mesh();g.add(mesh);if(l.list.length){const lamp=l.mesh(lampMaterial,false);lamp.visible=!moving;g.add(lamp);}g.userData.u=m?.userData.u;return g;};
 const cards=$('#khay div');for(const [id,b] of Object.entries(buildings)){const c=make('button');c.dataset.id=id;const pic=make('img');pic.alt='';pic.width=132;pic.height=96;const price=make('span');b.cost.forEach((n,i)=>{if(n){const s=make('i',n);s.style.setProperty('--mau',wallet[i].colour);price.append(s);}});c.append(pic,make('b',b.name),make('small',b.note),price);c.onclick=()=>choose(id);cards.append(c);}
 function pictures(){const s=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1.375,.1,50),sun=new THREE.DirectionalLight(0xfff0d8,1.7);sun.position.set(4,7,6);s.background=new THREE.Color(0xbfe6ee);s.add(sun,new THREE.HemisphereLight(0xdff0ff,0x99b070,.95));cam.position.set(6,5.4,9.4);cam.lookAt(0,1.1,0);const rt=new THREE.WebGLRenderTarget(264,192,{samples:4});rt.texture.colorSpace=THREE.SRGBColorSpace;
  for(const c of cards.children){const g=model(c.dataset.id);s.add(g);renderer.setRenderTarget(rt);renderer.render(s,cam);const px=new Uint8Array(264*192*4);renderer.readRenderTargetPixels(rt,0,0,264,192,px);s.remove(g);g.traverse(x=>x.geometry?.dispose());const k=document.createElement('canvas');k.width=264;k.height=192;const x=k.getContext('2d'),im=x.createImageData(264,192);for(let y=0;y<192;y++)im.data.set(px.subarray((191-y)*1056,(192-y)*1056),y*1056);const lift=v=>Math.round(255*(v/255)**.4545);for(let i=0;i<im.data.length;i+=4){for(let q=0;q<3;q++)im.data[i+q]=lift(im.data[i+q]);im.data[i+3]=255;}x.putImageData(im,0,0);c.querySelector('img').src=k.toDataURL();}renderer.setRenderTarget(null);rt.dispose();}
 const can=id=>buildings[id].cost.every((n,i)=>own[i]>=n),freePlot=()=>plots.findIndex((_,i)=>!built.some(b=>b.plot===i));
 function tray(){if(freePlot()<0){view.note('Ba khu đất của bản thử đã xây hết.');return;}mode='khay';for(const c of cards.children){const id=c.dataset.id,lack=buildings[id].cost.map((n,i)=>n-own[i]).map((n,i)=>n>0?n+' '+wallet[i].name.toLowerCase():'').filter(Boolean);c.disabled=lack.length>0;c.querySelector('small').textContent=lack.length?'Còn thiếu '+lack.join(', '):buildings[id].note;}hud();}
 function choose(id){mode='dat';const i=freePlot();plan={id,plot:i,turn:plots[i].r,g:model(id)};plan.g.traverse(m=>{if(m.isMesh){m.material=m.material.clone();if(m.material.onBeforeCompile&&m.material.vertexColors)m.material.onBeforeCompile=()=>{};m.material.transparent=true;m.material.opacity=.72;m.castShadow=false;}});scene.add(plan.g);place(i);$('#dat b').textContent=buildings[id].name;hud();}
 function place(i){const p=plots[i];plan.plot=i;plan.turn=p.r;plan.g.position.set(p.x,height(p.x,p.z)+.04,p.z);plan.g.rotation.y=plan.turn;const k=tall()?1.5:1;shot({eye:[p.x+Math.sin(p.r)*8*k,7.4*k,p.z+Math.cos(p.r)*8*k],aim:[p.x,tall()?-.6:.6,p.z]});}
 $('#xoay').onclick=()=>{plan.turn+=Math.PI/2;};$('#thoi').onclick=()=>{scene.remove(plan.g);plan=null;home();};$('#khac').onclick=()=>{let i=plan.plot;do i=(i+1)%plots.length;while(built.some(b=>b.plot===i));place(i);};
 $('#datxuong').onclick=()=>{const {id,plot,turn}=plan,p=plots[plot],g=model(id,true);buildings[id].cost.forEach((n,i)=>own[i]-=n);purse();scene.remove(plan.g);plan=null;g.position.set(p.x,height(p.x,p.z)+.04,p.z);g.rotation.y=turn;scene.add(g);signs[plot].visible=false;built.push({id,plot,g,t:0});walls.push({x:p.x,z:p.z,a:turn,w:2.1,d:id==='garden'?1.95:1.75});if(Math.max(Math.abs(hero.position.x-p.x),Math.abs(hero.position.z-p.z))<3.4)hero.position.set(2,hero.position.y,1);mode='lap';hud();};
 const kids=[];function welcome(b){const p=plots[b.plot],looks={school:[{coat:C.son,hat:'hai',s:.8},{coat:C.cham,hat:'mu',hatColour:C.vang,s:.8},{coat:C.ngoc,hat:'hai',s:.78}],house:[{coat:0x8a5ac0,hat:'bui',skirt:true}],garden:[{coat:0x9a7a4a,hat:'non'}]}[b.id];looks.forEach((l,i)=>{const g=person(l),a=b.g.rotation.y,r=3.1;g.position.set(p.x+Math.sin(a)*r+Math.cos(a)*(i-1)*.9,0,p.z+Math.cos(a)*r-Math.sin(a)*(i-1)*.9);g.position.y=height(g.position.x,g.position.z);g.rotation.y=a;scene.add(g);kids.push(g);g.userData.cheer();});}
 // ---- The tour of present features -------------------------------------------------------
 function show(i){stop=(i+tour.length)%tour.length;mode='tham';const s=tour[stop];$('#tham small').textContent=(stop+1)+'/'+tour.length;$('#tham h2').textContent=s.name;$('#nay').textContent=s.now;$('#sau').textContent=s.then;const k=tall()?1.45:1;if(s.pet){hero.position.set(1.4,hero.position.y,2.2);pet.position.set(2.7,pet.position.y,3.5);const p=pet.position,a=Math.atan2(p.x-hero.position.x,p.z-hero.position.z);pet.rotation.y=a;shot({eye:[p.x+Math.sin(a)*3.6*k,p.y+1.7,p.z+Math.cos(a)*3.6*k],aim:[p.x,p.y+(tall()?-.1:.3),p.z]});}else{const [x,y,z]=s.at,[a,b,c]=s.from;shot({eye:[x+(a-x)*k,y+(b-y)*k,z+(c-z)*k],aim:[x,y-(tall()?1.1:.5),z]});}hud();}
 $('#truoc').onclick=()=>show(stop-1);$('#toi').onclick=()=>show(stop+1);$('#tinhnang').onclick=()=>show(0);$('#xay').onclick=tray;
 function hud(){if(mode&&mode!=='lap')$('#noi').hidden=true;document.body.dataset.che=mode;next();}
 function home(){mode='';learn=null;clear();shot(null);hud();}
 document.querySelectorAll('[data-dong]').forEach(b=>b.onclick=home);
 $('#viec').onclick=()=>{const t=quests[quest].to();if(t)view.walk(t);};
 const lines={math:'Mầm',vi:'Bà Thu',en:'Anna'};
 pictures();hud();
 return {get mode(){return mode;},own,built,label:f=>{const k=Object.keys(lines).find(k=>lines[k]===f.name);return k?'Giúp '+f.name+' · '+lessons[k].subject:'';},
  talk(f){const k=Object.keys(lines).find(k=>lines[k]===f.name);if(!k)return false;lesson(f,k);return true;},
  // True when a tap was meant for a block or a plot.
  tap(ray){if(mode==='hoc'){const h=ray.intersectObjects(tiles)[0];if(h)touch(h.object);return true;}if(mode==='dat'){const h=ray.intersectObjects(signs.filter(s=>s.visible))[0];if(h)place(h.object.userData.plot);return true;}if(mode)return true;const h=ray.intersectObjects(signs.filter(s=>s.visible))[0];if(h&&h.distance<16){tray();return true;}return false;},
  key(n){if(mode==='hoc'&&tiles[n])touch(tiles[n]);},
  tick(dt,t){const to=quests[quest].to();guide.visible=!!to&&!mode;if(to){guide.position.set(to.x,(to.y??height(to.x,to.z))+(quest===3?1.6:2.75)+.16*Math.sin(t*4),to.z);guide.rotation.y=t*1.6;}
   for(const m of tiles){const u=m.userData;u.pop=Math.min(1,u.pop+dt*3.2);const k=clamp(u.pop),s=k*(1+.35*Math.sin(k*Math.PI));u.no=Math.max(0,(u.no||0)-dt);m.scale.setScalar(Math.max(.01,s*(u.win?1.14:1)));m.position.y=u.y+.03*Math.sin(t*2+u.i)+(u.win?.09*Math.abs(Math.sin(t*6)):0);m.rotation.z=u.no?Math.sin(u.no*40)*.08:0;m.rotation.y=u.win&&!Array.isArray(m.material)?t*3:0;if(u.win&&Array.isArray(m.material))(m.material[4].color.set(0x8fe36a),m.material[4].emissive.set(0x8fe36a));}
   if(plan){plan.g.rotation.y=lerp(plan.g.rotation.y,plan.turn,Math.min(1,dt*12));plan.g.position.y=height(plan.g.position.x,plan.g.position.z)+.1+.06*Math.sin(t*4);}
   signs.forEach((s,i)=>{s.position.y=height(plots[i].x,plots[i].z)+(quest===3?.03*Math.sin(t*4):0);});
   for(const b of built)if(b.t<1){b.t=Math.min(1,b.t+dt/3.4);b.g.userData.u.value=b.t*1.02;if(b.t===1){b.g.children[1]&&(b.g.children[1].visible=true);const p=b.g.position;burst({x:p.x,y:3,z:p.z},['#ffc02e','#d23a2a','#23a596','#ff94ab','#ffffff'],70,5);welcome(b);hero.userData.cheer();view.note(b.id==='school'?'Trường làng đã mở! Trẻ trong làng kéo đến lớp.':buildings[b.id].name+' đã xong!');b.rest=2.6;}}else if(b.rest>0&&(b.rest-=dt)<=0&&mode==='lap')home();
   kids.forEach(k=>k.userData.move(0,dt,t,''));
   for(let i=fly.length-1;i>=0;i--){const f=fly[i];f.t-=dt;f.v[1]-=9*dt;for(let k=0;k<3;k++)f.p[k]+=f.v[k]*dt;if(f.t<0)fly.splice(i,1);}bits.count=fly.length;fly.forEach((f,i)=>{o.position.set(...f.p);o.rotation.set(f.t*6,f.t*4,0);o.scale.setScalar(Math.min(1,f.t*2));o.updateMatrix();bits.setMatrixAt(i,o.matrix);bits.setColorAt(i,tint.set(f.c));});bits.instanceMatrix.needsUpdate=true;if(bits.instanceColor)bits.instanceColor.needsUpdate=true;}};
}

// Puts the corner of the village together: light through the day, walking, meeting people,
// and a meter that tells how smoothly this device runs it.
import {THREE,time,glow,lampMaterial,C,clamp,lerp,smooth} from './bo.js';
import {ground,river,waterfall,cliffs,hills,sky,height,shore,riverX} from './dat.js';
import {planting,lotus} from './cay.js';
import {village,walls} from './nha.js';
import {person,threeHorn,buffalo,hen,mark} from './nguoi.js';
import {play} from './choi.js';

const $=s=>document.querySelector(s),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const step=async(text,share)=>{$('#cho p').textContent=text;$('#cho i').style.width=share+'%';await new Promise(r=>setTimeout(r,30));};
export async function start(){
 const view=$('#canh'),r=new THREE.WebGLRenderer({canvas:view,antialias:true,powerPreference:'high-performance'});
 r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;
 const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,1,.1,400);scene.fog=new THREE.Fog(0xffffff,34,125);
 const sun=new THREE.DirectionalLight(0xffffff,3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{near:1,far:110,left:-21,right:21,top:21,bottom:-21});sun.shadow.bias=-.0004;sun.shadow.normalBias=.05;sun.shadow.radius=3.5;
 const air=new THREE.HemisphereLight(0xffffff,0x88aa55,1.4),dome=sky();scene.add(sun,sun.target,air,dome);
 await step('Đắp đất, đào sông…',12);scene.add(ground(),river());const fall=waterfall();scene.add(fall,cliffs(),hills());
 await step('Dựng đình, dựng nhà…',38);const {g:town,bridge,boat}=village();scene.add(town);
 await step('Trồng đa, trồng tre…',62);scene.add(planting());
 const pads=[];for(const [z,o,s,f] of [[11,-1.9,1,1],[12.1,-2.3,.8,0],[12.6,-1.3,1.1,0],[13.4,-2,.9,1],[10.2,1.9,.9,1],[9.4,2.3,.7,0],[17,1.6,1,1],[18,2.1,.8,0],[18.6,1.4,.9,1],[-6,-1.9,1,1],[-7,-2.2,.8,0],[-5,1.9,.8,0]])pads.push([riverX(z)+o,-.39,z,s,f]);scene.add(lotus(pads));
 await step('Mời mọi người ra sân…',84);
 const lights=[[3,2.6,-9.4],[-2,2.4,5],[8,2.4,3],[2.6,2.6,19.6]].map(p=>{const l=new THREE.PointLight(0xffc070,0,12,1.8);l.position.set(...p);scene.add(l);return l;});

 // ---- People ---------------------------------------------------------------------
 const hero=person({coat:C.cham,trim:C.vang,hat:'khan',hatColour:0x23455a});hero.position.set(2.2,0,7.5);hero.rotation.y=Math.PI;scene.add(hero);
 const pet=threeHorn();pet.scale.setScalar(.82);pet.position.set(3.7,0,8.3);scene.add(pet);
 const folk=[
  {name:'Bà Thu',at:[1.2,-6.2],look:{coat:0x7d5a86,hat:'bui',hair:0xd9d2c8,skirt:true},say:['Thị trưởng ra đình đấy à? Vào đi, trống mới căng da, tiếng vang lắm!','Cây đa kia già hơn cả bà. Ngồi dưới gốc nghe gió, mát rười rượi.'],turn:.4},
  {name:'Mầm',at:[-3.9,7.6],look:{coat:0xe08a3c,trim:C.la,hat:'non',skirt:true},say:['Cà rốt vừa nhổ sáng nay! Thị trưởng nếm thử một củ nhé?','Chở hàng qua cầu là em thích nhất. Đứng giữa cầu nhìn thấy cả thác!'],mood:'chao',turn:1.6,hoc:2.25},
  {name:'Chú Sơn',at:[-2.2,-2.1],look:{coat:0x4a7a6a,hat:'khan',hatColour:C.son,s:1.08},say:['Nước giếng trong veo. Chú múc hộ một gàu nhé!','Mái đình lợp bằng ngói mũi hài đấy. Chú lợp mất cả tháng.'],mood:'lam',turn:-2.2},
  {name:'Tí',at:[5.6,5.4],look:{coat:C.son,hat:'hai',s:.82},say:['Ba sừng chạy nhanh lắm! Thị trưởng đuổi kịp không?','Tối đèn lồng sáng hết luôn. Bấm nút mặt trăng mà xem!'],walk:[[5.6,5.4],[3,8.2],[-.6,5.6],[.6,-.4],[5,-.6]]},
  {name:'Cô Lụa',at:[7.6,9.6],look:{coat:0xe58aa0,trim:C.kem,hat:'bui',skirt:true},say:['Vải mới phơi, màu cánh sen. Đẹp không?','Qua nhà cô chơi, mái xanh bên kia đường ấy.'],turn:-.8},
  {name:'Anna',at:[.4,13.2],look:{coat:0xffffff,trim:0x3f9be0,legs:0x3f6fae,hair:0xc98a3a,hat:'mu',hatColour:0x3f9be0},say:['Hello!'],mood:'chao',turn:1.2,hoc:1.75},
  {name:'Bác Lúa',at:[-20.6,3.2],look:{coat:0x9a7a4a,hat:'non'},say:['Lúa năm nay tốt lắm! Con trâu nhà bác cũng béo ra.'],turn:1.2}];
 for(const f of folk){f.g=person(f.look);f.g.position.set(f.at[0],0,f.at[1]);f.g.rotation.y=f.turn??0;f.next=1;f.wait=1;f.told=0;scene.add(f.g);f.m=mark();scene.add(f.m);}
 const cow=buffalo();cow.position.set(-21.4,height(-21.4,6.4),6.4);cow.rotation.y=2.3;scene.add(cow);
 const hens=[[10.4,-4.4],[11,-3.6],[9.9,-3.9],[16,8.2]].map(([x,z],i)=>{const h=hen(i%2?0xc9713a:0xfff4e0);h.position.set(x,height(x,z),z);h.userData={x,z,p:i*2};scene.add(h);return h;});

 // ---- The day ---------------------------------------------------------------------
 const days={
  sang:{sun:[-26,34,24],c:0xfff4dc,k:3.1,sky:0x2f9bea,low:0xcdeeff,up:0xd6ecff,down:0x9cc070,a:1.75,fog:0xcdeaf5,e:1.0,g:0},
  chieu:{sun:[-36,17,10],c:0xffb765,k:3.7,sky:0x5c8fc9,low:0xffd3a1,up:0xffdcc0,down:0xa08a5a,a:1.2,fog:0xf6d2ab,e:1.04,g:.3},
  dem:{sun:[22,32,-14],c:0x9cc0ff,k:1.25,sky:0x0c1c45,low:0x33507e,up:0x6f95cc,down:0x30483c,a:1.0,fog:0x223a5e,e:1.12,g:1}};
 const col=new THREE.Color();let day=days.sang,first=true;const sunAt=new THREE.Vector3(...day.sun);
 function light(dt){const k=first?1:Math.min(1,dt*1.8);first=false;const to=(c,h)=>c.lerp(col.set(h),k);sunAt.lerp(new THREE.Vector3(...day.sun),k);to(sun.color,day.c);sun.intensity=lerp(sun.intensity,day.k,k);to(air.color,day.up);to(air.groundColor,day.down);air.intensity=lerp(air.intensity,day.a,k);to(scene.fog.color,day.fog);const u=dome.material.uniforms;to(u.uTop.value,day.sky);to(u.uLow.value,day.low);to(u.uSunC.value,day.c);u.uSun.value.copy(sunAt);r.toneMappingExposure=lerp(r.toneMappingExposure,day.e,k);glow.value=lerp(glow.value,day.g,k);lampMaterial.emissiveIntensity=.2+glow.value*.75;lights.forEach(l=>l.intensity=glow.value*11);}
 document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{day=days[b.dataset.day];document.querySelectorAll('[data-day]').forEach(x=>x.setAttribute('aria-pressed',x===b));});

 // ---- Walking ---------------------------------------------------------------------
 const floor=(x,z)=>{const b=bridge.top(x);if(Math.abs(z-4)<1.15&&b>-5)return b;let y=height(x,z);if(Math.abs(x-3)<5.9&&z<-9.6&&z>-17.2)y=lerp(y,height(3,-13.4)+.73,smooth(-9.0,-10.4,z)*smooth(5.95,5.6,Math.abs(x-3)));return y;};
 function blocked(x,z){if(Math.hypot(x,z)>31)return true;if(shore(x,z)<.35&&!(Math.abs(z-4)<1.05&&bridge.top(x)>-5))return true;if(bridge.top(x)>.35&&Math.abs(Math.abs(z-4)-1.25)<.3)return true;if(x>-3.2&&x<9.2&&z<-9.9&&z>-10.9&&Math.abs(x-3)>1.7)return true;if(x<-19.2&&z>7.6&&z<22)return true;
  return walls.some(w=>{const dx=x-w.x,dz=z-w.z;if(w.r)return dx*dx+dz*dz<(w.r+.3)**2;const c=Math.cos(w.a),s=Math.sin(w.a);return Math.abs(c*dx-s*dz)<w.w+.28&&Math.abs(s*dx+c*dz)<w.d+.28;});}
 const go=(g,dx,dz)=>{const {x,z}=g.position;if(!blocked(x+dx,z+dz)){g.position.x+=dx;g.position.z+=dz;return true;}if(!blocked(x+dx,z)){g.position.x+=dx;return true;}if(!blocked(x,z+dz)){g.position.z+=dz;return true;}return false;};
 const face=(g,a,k)=>{let d=(a-g.rotation.y+Math.PI)%(Math.PI*2)-Math.PI;if(d<-Math.PI)d+=Math.PI*2;g.rotation.y+=d*k;};
 let yaw=.35,tilt=.3,zoom=6.6,wide=false,near=null,frameTo=null;const tall=()=>innerWidth<innerHeight;const stick={x:0,y:0},keys=new Set();let goal=null;
 const pad=$('#can'),knob=$('#can i');let padId=null;
 const padMove=e=>{const b=pad.getBoundingClientRect(),R=b.width/2;let x=(e.clientX-b.left-R)/R,y=(e.clientY-b.top-R)/R;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}stick.x=x;stick.y=y;knob.style.transform=`translate(${x*R*.55}px,${y*R*.55}px)`;};
 pad.onpointerdown=e=>{padId=e.pointerId;pad.setPointerCapture(padId);padMove(e);goal=null;e.preventDefault();};pad.onpointermove=e=>{if(e.pointerId===padId)padMove(e);};pad.onpointerup=pad.onpointercancel=()=>{padId=null;stick.x=stick.y=0;knob.style.transform='';};
 // One finger looks around, a tap walks there, two fingers bring the view closer.
 const touch=new Map();let moved=0,pinch=0;const ray=new THREE.Raycaster();
 view.onpointerdown=e=>{touch.set(e.pointerId,[e.clientX,e.clientY]);view.setPointerCapture(e.pointerId);moved=0;pinch=0;};
 view.onpointermove=e=>{const p=touch.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];touch.set(e.pointerId,[e.clientX,e.clientY]);if(touch.size===1){moved+=Math.abs(dx)+Math.abs(dy);yaw-=dx*.0055;tilt=clamp(tilt+dy*.004,.06,1.15);}else{const [a,b]=[...touch.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom=clamp(zoom*pinch/d,3.4,34);pinch=d;moved=99;}};
 view.onpointerup=view.onpointercancel=e=>{const tap=touch.size===1&&moved<9&&e.type==='pointerup';touch.delete(e.pointerId);pinch=0;if(!tap)return;const b=view.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),cam);if(game.tap(ray))return;const o=ray.ray.origin,d=ray.ray.direction;for(let t=1;t<90;t+=.25){const x=o.x+d.x*t,z=o.z+d.z*t;if(o.y+d.y*t<=floor(x,z)){goal=[x,z];break;}}};
 view.onwheel=e=>{e.preventDefault();zoom=clamp(zoom*(1+e.deltaY*.001),3.4,34);};
 addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.key.startsWith('Arrow')||e.key===' ')e.preventDefault();if((e.key==='Enter'||e.key===' ')&&near&&!game.mode&&e.target===document.body)talk();if(/^[1-8]$/.test(e.key))game.key(e.key-1);});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));addEventListener('blur',()=>keys.clear());
 $('#rong').onclick=()=>{wide=!wide;$('#rong').setAttribute('aria-pressed',wide);$('#rong').textContent=wide?'Đi dạo':'Toàn cảnh';zoom=wide?25:6.6;tilt=wide?.82:.3;};
 const say=$('#noi');let until=0;
 function talk(){if(!near)return;const f=near;if(game.talk(f)){say.hidden=true;return;}say.querySelector('b').textContent=f.name;say.querySelector('p').textContent=f.say[f.told++%f.say.length];say.hidden=false;f.m.visible=false;until=performance.now()+6500;}
 const note=t=>{say.querySelector('b').textContent='Làng Trạng';say.querySelector('p').textContent=t;say.hidden=false;until=performance.now()+5000;};
 const game=play({scene,renderer:r,hero,pet,folk,face,tall,shot:s=>{frameTo=s;goal=null;},view:{note,walk:t=>{goal=[t.x,t.z];yaw=Math.atan2(hero.position.x-t.x,hero.position.z-t.z);}}});
 $('#nut').onclick=()=>$('#them').showModal();$('#them .dong').onclick=()=>$('#them').close();
 $('#gap').onclick=talk;say.onclick=()=>{say.hidden=true;};

 // ---- Smoothness ------------------------------------------------------------------
 const best=Math.min(devicePixelRatio||1,2);let ratio=best,frames=0,since=0,slow=0,fps=0,worst=999;const seen=[];
 const size=()=>{const w=innerWidth,h=innerHeight;r.setPixelRatio(ratio);r.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?52:42;cam.updateProjectionMatrix();};addEventListener('resize',size);size();
 function meter(dt){frames++;since+=dt;if(since<1.5)return;fps=Math.round(frames/since);frames=since=0;seen.push(fps);if(seen.length>2)worst=Math.min(worst,fps);
  // Give up sharpness before giving up smoothness.
  if(fps<44&&ratio>1&&!document.hidden){if(++slow>1){ratio=Math.max(1,ratio-.3);size();slow=0;}}else slow=0;
  $('#do b').textContent=fps+' hình/giây';}
 $('#do').onclick=()=>{$('#them').close();const a=seen.slice(2),mean=a.length?Math.round(a.reduce((x,y)=>x+y,0)/a.length):fps,gl=r.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info'),name=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'không rõ',i=r.info.render;
  $('#bang dl').replaceChildren(...[['Trung bình',mean+' hình/giây'],['Lúc chậm nhất',(worst===999?fps:worst)+' hình/giây'],['Độ nét',Math.round(ratio/best*100)+'%'],['Màn hình',innerWidth+' × '+innerHeight],['Chip đồ họa',name],['Mỗi hình',i.calls+' lượt vẽ, '+Math.round(i.triangles/1000)+' nghìn tam giác']].flatMap(([k,v])=>{const t=document.createElement('dt'),d=document.createElement('dd');t.textContent=k;d.textContent=v;return [t,d];}));$('#bang h2').textContent=mean>=50?'Máy này chạy mượt':mean>=32?'Chạy được, hơi khựng':'Máy này cần chế độ nhẹ';$('#bang').showModal();};
 $('#bang button').onclick=()=>$('#bang').close();

 const eye=new THREE.Vector3(),aim=new THREE.Vector3(),want=new THREE.Vector3(),head=new THREE.Vector3();let last=performance.now(),open=false,stuck=0;
 function frame(now,fixed){
  const dt=fixed??Math.min(.05,(now-last)/1000);last=now;time.value+=dt;const t=time.value;
  const busy=!!game.mode;let ix=stick.x+(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0),iy=stick.y+(keys.has('s')||keys.has('arrowdown')?1:0)-(keys.has('w')||keys.has('arrowup')?1:0),l=busy?0:Math.hypot(ix,iy),speed=0,ang=0;if(busy)goal=null;
  if(l>.12){goal=null;speed=Math.min(1,l)*3.9;ang=Math.atan2(ix,iy)+yaw;}
  else if(goal){const dx=goal[0]-hero.position.x,dz=goal[1]-hero.position.z,d=Math.hypot(dx,dz);if(d<.35)goal=null;else{speed=3.6;ang=Math.atan2(dx,dz);}}
  if(speed){const ok=go(hero,Math.sin(ang)*speed*dt,Math.cos(ang)*speed*dt);face(hero,ang,Math.min(1,dt*11));if(!ok&&goal&&++stuck>20){goal=null;stuck=0;}if(l>.12&&!touch.size&&Math.abs(ix)>.25)yaw-=ix*dt*.75;}
  hero.position.y=lerp(hero.position.y,floor(hero.position.x,hero.position.z),Math.min(1,dt*14));hero.userData.move(speed,dt,t);
  {const dx=hero.position.x-pet.position.x,dz=hero.position.z-pet.position.z,d=Math.hypot(dx,dz),v=d>1.9?Math.min(5,(d-1.5)*2.6):0;if(d>9){pet.position.x=hero.position.x-Math.sin(hero.rotation.y)*2;pet.position.z=hero.position.z-Math.cos(hero.rotation.y)*2;}if(v)go(pet,dx/d*v*dt,dz/d*v*dt);if(game.mode!=='tham')face(pet,Math.atan2(dx,dz),Math.min(1,dt*(v?8:2)));pet.position.y=lerp(pet.position.y,floor(pet.position.x,pet.position.z),Math.min(1,dt*12));pet.userData.move(v,dt,t);}
  near=null;let close=2.5;
  for(const f of folk){let v=0;const dx=hero.position.x-f.g.position.x,dz=hero.position.z-f.g.position.z,d=Math.hypot(dx,dz);if(d<close&&!busy){close=d;near=f;}
   if(d<2.5&&!busy)face(f.g,Math.atan2(dx,dz),Math.min(1,dt*6));else if(f.walk){f.wait-=dt;if(f.wait<0){const [gx,gz]=f.walk[f.next],ex=gx-f.g.position.x,ez=gz-f.g.position.z,q=Math.hypot(ex,ez);if(q<.2){f.next=(f.next+1)%f.walk.length;f.wait=1+f.next%3;}else{v=1.9;f.g.position.x+=ex/q*v*dt;f.g.position.z+=ez/q*v*dt;face(f.g,Math.atan2(ex,ez),Math.min(1,dt*8));}}}else face(f.g,f.turn??0,Math.min(1,dt*2));
   f.g.position.y=floor(f.g.position.x,f.g.position.z);f.g.userData.move(v,dt,t,d<2.5&&!busy&&f.mood!=='lam'?'chao':d>=2.5?f.mood:'');f.m.position.set(f.g.position.x,f.g.position.y+2.2*(f.look.s||1)+.06*Math.sin(t*3),f.g.position.z);f.m.visible=!busy&&(say.hidden||near!==f)&&f.m.position.distanceTo(cam.position)>3.2;}
  if(open!==!!near){open=!!near;$('#gap').hidden=!open;}if(near)$('#gap').textContent=game.label(near)||'Nói chuyện với '+near.name;if(!say.hidden&&now>until)say.hidden=true;
  hens.forEach(h=>{const u=h.userData,k=Math.sin(t*.35+u.p);h.position.set(u.x+k*.8,height(u.x,u.z),u.z+Math.cos(t*.27+u.p)*.7);h.rotation.y=t*.2+u.p;h.rotation.x=Math.max(0,Math.sin(t*4+u.p))*.35;});
  const bz=9.5-((t*.45)%34)+17;boat.position.set(riverX(bz-9)+.5,-.24+.04*Math.sin(t*1.6),bz-9);boat.rotation.set(.03*Math.sin(t*1.3),Math.PI/2+.25*Math.sin(t*.4),0);boat.visible=Math.abs(bz-13)>0;
  game.tick(dt,t);fall.userData.tick(t);light(dt);
  // The camera slides along the ground and never dips into a hill.
  head.copy(hero.position);head.y+=wide?.4:1.25;const c=Math.cos(tilt);want.set(head.x-Math.sin(yaw)*c*-zoom,head.y+Math.sin(tilt)*zoom,head.z-Math.cos(yaw)*c*-zoom);want.y=Math.max(want.y,height(want.x,want.z)+.45);
  // Come closer when a wall, a stall or a trunk would stand between us and the mayor.
  if(!wide)for(let i=2;i<=16;i++){const u=i/16,x=lerp(head.x,want.x,u),z=lerp(head.z,want.z,u),y=lerp(head.y,want.y,u);if(y<4.2&&walls.some(w=>{const dx=x-w.x,dz=z-w.z;if(w.r)return w.r>1&&dx*dx+dz*dz<(w.r+.25)**2;const a=Math.cos(w.a),b=Math.sin(w.a);return Math.abs(a*dx-b*dz)<w.w+.45&&Math.abs(b*dx+a*dz)<w.d+.55;})){want.lerpVectors(head,want,Math.max(.22,(i-1.4)/16));want.y+=.25;break;}}
  if(frameTo){want.set(...frameTo.eye);head.set(...frameTo.aim);want.y=Math.max(want.y,height(want.x,want.z)+.5);}
  const k=fixed?1:Math.min(1,dt*(frameTo?3.2:7));eye.lerp(want,k);aim.lerp(head,fixed?1:Math.min(1,dt*(frameTo?3.6:10)));cam.position.copy(eye);cam.lookAt(aim);dome.position.copy(eye);
  const f=wide||game.mode==='tham'?1.35:1;sun.target.position.set(Math.round(aim.x),0,Math.round(aim.z));sun.position.copy(sunAt).multiplyScalar(f).add(sun.target.position);if(sun.shadow.camera.right!==21*f){Object.assign(sun.shadow.camera,{left:-21*f,right:21*f,top:21*f,bottom:-21*f});sun.shadow.camera.updateProjectionMatrix();}
  r.render(scene,cam);meter(dt);
 }
 eye.set(6,4,14);aim.copy(hero.position);await step('Mở cổng làng…',96);frame(performance.now(),.016);
 $('#cho').classList.add('xong');setTimeout(()=>$('#cho').remove(),700);
 const api={game,folk,hero,cam,days,frame,scene,r,set:o=>{if(o.at){hero.position.set(o.at[0],floor(...o.at),o.at[1]);pet.position.set(o.at[0]+1.3,0,o.at[1]+.5);}if(o.yaw!==undefined)yaw=o.yaw;if(o.tilt!==undefined)tilt=o.tilt;if(o.zoom)zoom=o.zoom;if(o.turn!==undefined)hero.rotation.y=o.turn;if(o.day){day=days[o.day];first=true;}if(o.wide!==undefined)wide=o.wide;},stop:false};
 if(location.hash==='#thu'){self.lang=api;return;}
 let hidden=false;document.addEventListener('visibilitychange',()=>{hidden=document.hidden;last=performance.now();if(!hidden)requestAnimationFrame(loop);});
 function loop(now){if(hidden)return;frame(now);requestAnimationFrame(loop);}requestAnimationFrame(loop);void calm;
}

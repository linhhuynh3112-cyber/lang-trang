// Everything that grows. Crowns are sprays of leaves turned outward from round clouds, so
// light rolls over them as over one soft shape.
import {THREE,Bo,C,chance,lerp,clamp,spray,time,solid,mergeGeometries} from './bo.js';
import {height,pathAt,shore} from './dat.js';

const wind=(s,amount)=>{s.uniforms.uTime=time;s.vertexShader='uniform float uTime;attribute float sway;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
#ifdef USE_INSTANCING
vec3 wo=(instanceMatrix*vec4(transformed,1.)).xyz;
#else
vec3 wo=(modelMatrix*vec4(transformed,1.)).xyz;
#endif
transformed.x+=sway*${amount}*(sin(uTime*1.5+wo.x*.6+wo.z*.4)+.5*sin(uTime*3.7+wo.x*2.+wo.y));transformed.z+=sway*${amount}*.6*sin(uTime*1.9+wo.z*.8);`);};
const materials={};
function leafMaterial(kind){
 if(materials[kind])return materials[kind];
 const map=spray(kind),m=new THREE.MeshStandardMaterial({map,alphaTest:.45,side:THREE.DoubleSide,vertexColors:true,roughness:.9});
 m.onBeforeCompile=s=>{wind(s,kind==='tre'?'.07':'.045');
  // Cards keep the normal of their cloud on both faces, and let some sun through.
  s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*vec3(.30,.28,.08);\n#include <opaque_fragment>');};
 const d=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:.45,side:THREE.DoubleSide});
 return materials[kind]={m,d};
}
function crown(clouds,{size=.9,n=60,low,high,seed=1,droop=0}){
 const rnd=chance(seed),P=[],N=[],U=[],K=[],S=[],a=new THREE.Color(low),b=new THREE.Color(high),q=new THREE.Quaternion(),z=new THREE.Vector3(0,0,1),dir=new THREE.Vector3(),v=new THREE.Vector3(),spin=new THREE.Quaternion();
 const top=Math.max(...clouds.map(c=>c[1]+c[3])),bot=Math.min(...clouds.map(c=>c[1]-c[3]));
 for(const [cx,cy,cz,r] of clouds)for(let i=0;i<Math.round(n*r*r);i++){
  dir.set(rnd()*2-1,rnd()*1.8-.7,rnd()*2-1).normalize();const k=r*(.72+rnd()*.34),px=cx+dir.x*k,py=cy+dir.y*k*.82,pz=cz+dir.z*k;
  q.setFromUnitVectors(z,v.set(dir.x+(rnd()-.5)*.9,dir.y+(rnd()-.5)*.9+droop,dir.z+(rnd()-.5)*.9).normalize()).multiply(spin.setFromAxisAngle(z,rnd()*6.28));
  const s=size*(.75+rnd()*.5),light=clamp(lerp(.1,1,(py-bot)/(top-bot))*.7+.3*(dir.y*.5+.5)+(rnd()-.5)*.22),c=a.clone().lerp(b,light);
  for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){v.set(x*s/2,y*s/2,0).applyQuaternion(q);P.push(px+v.x,py+v.y,pz+v.z);N.push(dir.x,dir.y+.25,dir.z);U.push(x/2+.5,y/2+.5);K.push(c.r,c.g,c.b);S.push(1);}
 }
 const g=new THREE.BufferGeometry();for(const [name,list,w] of [['position',P,3],['normal',N,3],['uv',U,2],['color',K,3],['sway',S,1]])g.setAttribute(name,new THREE.Float32BufferAttribute(list,w));return g;
}
function plant(kind,crowns,wood){
 const g=new THREE.Group();if(wood)g.add(wood.mesh());
 if(crowns){const {m,d}=leafMaterial(kind),l=new THREE.Mesh(Array.isArray(crowns)?mergeGeometries(crowns):crowns,m);l.customDepthMaterial=d;l.castShadow=true;l.userData.leaf=true;g.add(l);}
 return g;
}
const copies=(proto,spots)=>{const out=new THREE.Group(),o=new THREE.Object3D();for(const mesh of proto.children){const im=new THREE.InstancedMesh(mesh.geometry,mesh.material,spots.length);im.customDepthMaterial=mesh.customDepthMaterial;im.castShadow=mesh.castShadow;im.receiveShadow=!mesh.userData.leaf;spots.forEach(([x,z,s=1,r=0],i)=>{o.position.set(x,height(x,z)-.05,z);o.rotation.y=r;o.scale.setScalar(s);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.computeBoundingSphere();out.add(im);}return out;};

export function banyan(){
 const b=new Bo(),rnd=chance(12);
 b.turn([[1.75,0],[1.25,.35],[.98,1.1],[.92,2.2],[1.05,3.2],[.7,4.2]],C.go,{n:18,low:.6});
 for(let i=0;i<9;i++){const a=i*.7+rnd()*.3,l=1.9+rnd()*1.2;b.rope([[Math.cos(a)*.6,1.2,Math.sin(a)*.6],[Math.cos(a)*1.15,.45,Math.sin(a)*1.15],[Math.cos(a)*l,-.12,Math.sin(a)*l]],.27,C.go,{low:.62});}
 const ends=[];for(let i=0;i<7;i++){const a=i*.9+.3,l=2.7+rnd()*1.4,y=5+rnd()*1.3;b.rope([[0,2.7,0],[Math.cos(a)*l*.45,4,Math.sin(a)*l*.45],[Math.cos(a)*l,y,Math.sin(a)*l]],.3,C.go,{low:.7});ends.push([Math.cos(a)*l,y,Math.sin(a)*l]);}
 for(let i=0;i<17;i++){const e=ends[i%7],a=rnd()*6.28,x=e[0]*.95+Math.cos(a)*.9,z=e[2]*.95+Math.sin(a)*.9,l=1.4+rnd()*2.7;b.rope([[x,e[1],z],[x+.08,e[1]-l*.5,z],[x-.05,e[1]-l,z+.06]],.035,C.goSang,{n:5});}
 // A red cloth and little lamps, as on the old tree of a real village.
 b.ring(1.0,.13,C.son,{p:[0,2.05,0],r:[Math.PI/2,0,0]});
 const clouds=[[0,7.6,0,2.7],...ends.map(([x,y,z])=>[x*1.12,y+.9,z*1.12,1.95])];
 return plant('tron',crown(clouds,{size:1.5,n:34,low:0x3c7a25,high:0xc9e04c,seed:3}),b);
}
function tree(seed,low,high,kind='tron'){const b=new Bo(),rnd=chance(seed);b.rope([[0,-.1,0],[.1,.9,.05],[-.05,1.8,0]],.19,C.go,{low:.6});b.rope([[0,1.2,0],[.5,1.8,.2]],.1,C.go);b.rope([[0,1.3,0],[-.5,1.9,-.2]],.1,C.go);const cl=[[0,2.9,0,1.15],[.75,2.4,.25,.8],[-.75,2.45,-.2,.85],[.1,2.3,-.75,.7]].map(c=>[c[0]+(rnd()-.5)*.2,c[1],c[2],c[3]]);return plant(kind,crown(cl,{size:kind==='hoa'?.72:.92,n:kind==='hoa'?95:62,low,high,seed}),b);}
function bamboo(){const b=new Bo(),rnd=chance(8),cl=[];for(let i=0;i<9;i++){const a=rnd()*6.28,r=rnd()*.65,h=4.4+rnd()*2.1,x=Math.cos(a)*r,z=Math.sin(a)*r,lx=x*2.2+(rnd()-.5)*.5,lz=z*2.2+(rnd()-.5)*.5;b.rope([[x,-.1,z],[x*1.15,h*.5,z*1.15],[lx,h,lz]],.07,i%2?0x9fae45:0xb9b152,{n:6});for(let k=1;k<6;k++){const t=k/6;b.ring(.075,.018,0x7d8a35,{p:[lerp(x,lx,t*t),h*t,lerp(z,lz,t*t)],r:[Math.PI/2,0,0],n:8});}cl.push([lx,h*.93,lz,.62],[lerp(x,lx,.5),h*.66,lerp(z,lz,.5),.45]);}return plant('tre',crown(cl,{size:1.05,n:72,low:0x5d9030,high:0xd5e468,seed:5,droop:-.5}),b);}
// Long drooping blades for palms and bananas.
function blades(list,wide,c1,c2){const P=[],N=[],K=[],S=[],a=new THREE.Color(c1),b=new THREE.Color(c2);
 for(const [ox,oy,oz,ang,len,rise] of list){const n=7,row=i=>{const t=i/n,d=len*t,y=oy+rise*Math.sin(t*2.5)*len-.35*len*t*t,w=wide*Math.sin(Math.PI*Math.min(1,.08+t*.96))**.7,cx=ox+Math.cos(ang)*d,cz=oz+Math.sin(ang)*d;return [[cx-Math.sin(ang)*w,y-.25*w,cz+Math.cos(ang)*w],[cx,y,cz],[cx+Math.sin(ang)*w,y-.25*w,cz-Math.cos(ang)*w],t];};
  for(let i=0;i<n;i++){const p=row(i),q=row(i+1),c=a.clone().lerp(b,.25+.75*i/n);for(const [A,B] of [[0,1],[1,2]])for(const v of [p[A],q[A],p[B],p[B],q[A],q[B]]){P.push(...v);N.push(Math.cos(ang)*.35+(v===p[0]||v===q[0]?-.2:.2),1,Math.sin(ang)*.35);K.push(c.r,c.g,c.b);S.push(v===p[0]||v===p[1]||v===p[2]?i/n:(i+1)/n);}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setAttribute('sway',new THREE.Float32BufferAttribute(S,1));return g;}
const bladeMaterial=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.7});bladeMaterial.onBeforeCompile=s=>wind(s,'.05');
function withBlades(b,g){const out=new THREE.Group();out.add(b.mesh());const m=new THREE.Mesh(g,bladeMaterial);m.castShadow=m.receiveShadow=true;out.add(m);return out;}
function areca(){const b=new Bo(),rnd=chance(6);b.rope([[0,-.1,0],[.06,2.6,0],[0,5.2,.05]],.11,0xc0ad8a,{n:8});for(let i=1;i<9;i++)b.ring(.115,.02,0x9a8a68,{p:[0,i*.55,0],r:[Math.PI/2,0,0],n:10});b.tube(.1,.13,.7,C.la,{p:[0,5.4,.05]});for(let i=0;i<12;i++){const a=i*.7;b.ball(.085,0xe89a38,{p:[Math.cos(a)*.24,5+.09*(i%3),Math.sin(a)*.24],n:8});}
 return withBlades(b,blades(Array.from({length:10},(_,i)=>[0,5.65,.05,i*.628+rnd()*.2,1.5+rnd()*.5,.22+rnd()*.16]),.17,0x4d7e28,0xa9c647));}
function banana(){const b=new Bo(),rnd=chance(16);b.tube(.13,.2,1.7,0xa9b56a,{p:[0,.8,0]});b.tube(.1,.14,1.2,0xa9b56a,{p:[.42,.55,.2]});for(let i=0;i<10;i++)b.ball(.08,0xf0cf4a,{p:[.2+Math.cos(i)*.13,1.35-.07*Math.floor(i/3),.12+Math.sin(i)*.13],s:[1,1.7,1],n:8});b.ball(.14,0x9a3550,{p:[.22,1.02,.12],s:[1,1.6,1]});
 return withBlades(b,blades([...Array.from({length:7},(_,i)=>[0,1.6,0,i*.9,1.55+rnd()*.4,.42]),...Array.from({length:5},(_,i)=>[.42,1.1,.2,i*1.25+.4,1.0,.4])],.27,0x5a8f2c,0xb9d350));}
export function planting(){
 const out=new THREE.Group(),rnd=chance(44),free=(x,z,gap)=>pathAt(x,z)>gap&&shore(x,z)>gap*.8;
 const big=banyan();big.position.set(-6.2,height(-6.2,-9),-9);out.add(big);
 const ring=(n,r0,r1,gap)=>{const l=[];let guard=0;while(l.length<n&&guard++<4000){const a=rnd()*6.28,r=r0+rnd()*(r1-r0),x=Math.cos(a)*r,z=Math.sin(a)*r;if(!free(x,z,gap)||z<-24&&Math.abs(x+15)<11||x<-18&&z>6&&z<26||l.some(q=>Math.hypot(q[0]-x,q[1]-z)<2.3))continue;l.push([x,z,.85+rnd()*.7,rnd()*6]);}return l;};
 const near=[[8.2,-13.6],[-2.4,-14.8],[19.6,-1.2],[18.6,10],[6.4,18.6],[-2.2,20],[15.6,18],[-20.4,-3],[-9.4,12.4]].map(p=>[...p,1.05+rnd()*.35,rnd()*6]);
 out.add(copies(tree(1,0x4a8a2a,0xcbe352),[...ring(30,23,37,2),...near.filter((_,i)=>i%2)]));
 out.add(copies(tree(2,0x33804a,0xa2da68),[...ring(30,24,38,2),...near.filter((_,i)=>i%2===0)]));
 out.add(copies(tree(3,0xe0708a,0xffd6d8,'hoa'),[[-.8,-6.6,.95,1],[9.6,-1.5,.9,2],[21,6,1.2,3],[-21.5,1.4,1.1,4],[5.8,22,1.1,2]]));
 out.add(copies(bamboo(),[[-9.6,17.6,1,0],[-8.2,19.6,1.1,2],[-7.4,-15.6,1.1,1],[-4.8,-17.4,1,3],[10.6,-14.8,1.1,2],[13.2,-13.4,1,4],[22.4,12.6,1.1,1],[-21.8,-9,1.1,1],[-23.4,-6.6,1,2]]));
 out.add(copies(areca(),[[-1.4,-9.8,.92,0],[7.6,-10.4,.95,2],[17.4,-8.6,1,1],[19.6,1.4,1,3],[13.8,15.8,.95,2],[-1.6,14,1,1],[-19.6,7,.95,1]]));
 out.add(copies(banana(),[[16.2,-9.8,1.2,0],[20.4,7.4,1.3,2],[8,16.6,1.15,1],[-3.6,16.6,1.1,4],[-19.4,-.6,1.2,3]]));
 out.add(shrubs(rnd,free),grass(rnd,free),flowers(rnd,free),rice());
 return out;
}
function shrubs(rnd,free){const p=plant('tron',crown([[0,.38,0,.55],[.42,.28,.1,.4],[-.36,.26,.16,.38]],{size:.6,n:105,low:0x4a8628,high:0xb9dc4a,seed:9})),l=[];while(l.length<90){const x=rnd()*60-30,z=rnd()*60-30,d=pathAt(x,z);if(!free(x,z,.55)||d>3.4&&rnd()<.6||x<-18&&z>6&&z<26)continue;l.push([x,z,.55+rnd()*.6,rnd()*6]);}return copies(p,l);}
function grass(rnd,free){
 const P=[],N=[],S=[],K=[];for(let i=0;i<6;i++){const a=i*1.05,x=Math.cos(a)*.1,z=Math.sin(a)*.1,h=.2+.1*(i%3),w=.028,dx=-Math.sin(a)*w,dz=Math.cos(a)*w;for(const [vx,vy,vz,s] of [[x-dx,0,z-dz,0],[x+dx,0,z+dz,0],[x*2.1,h,z*2.1,1]]){P.push(vx,vy,vz);N.push(0,1,0);S.push(s);K.push(...(s?[1,1,1]:[.62,.66,.5]));}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('sway',new THREE.Float32BufferAttribute(S,1));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));
 const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:1});m.onBeforeCompile=s=>{wind(s,'.05');s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');};
 const n=9000,im=new THREE.InstancedMesh(g,m,n),o=new THREE.Object3D(),c=new THREE.Color();let i=0,guard=0;
 while(i<n&&guard++<90000){const x=rnd()*58-29,z=rnd()*58-29;if(!free(x,z,.12)||x<-19&&x>-33&&z>8&&z<24)continue;o.position.set(x,height(x,z)-.02,z);o.rotation.y=rnd()*6;o.scale.setScalar(.7+rnd()*.9);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.setRGB(.24+rnd()*.16,.42+rnd()*.12,.045+rnd()*.04));i++;}
 im.count=i;im.receiveShadow=true;im.frustumCulled=false;return im;
}
function flowers(rnd,free){
 const b=new Bo();b.tube(.012,.012,.26,C.la,{p:[0,.13,0],n:5});for(let i=0;i<5;i++)b.ball(.05,0xffffff,{p:[Math.cos(i*1.257)*.055,.27,Math.sin(i*1.257)*.055],s:[1,.55,1],n:7,low:.9});b.ball(.035,0xffd34d,{p:[0,.29,0],n:7,low:1});
 const mesh=b.mesh(solid,false),n=520,im=new THREE.InstancedMesh(mesh.geometry,solid.clone(),n),o=new THREE.Object3D(),c=new THREE.Color(),tints=[0xff9fb4,0xffd35c,0xffffff,0xc79bf0,0xff8a5c];im.material.onBeforeCompile=solid.onBeforeCompile;
 let i=0;while(i<n){const cx=rnd()*52-26,cz=rnd()*52-26,t=tints[Math.floor(rnd()*5)];if(!free(cx,cz,.5)||pathAt(cx,cz)>4)continue;for(let k=0;k<9&&i<n;k++){const x=cx+(rnd()-.5)*1.7,z=cz+(rnd()-.5)*1.7;if(!free(x,z,.1))continue;o.position.set(x,height(x,z),z);o.rotation.set((rnd()-.5)*.4,rnd()*6,(rnd()-.5)*.4);o.scale.setScalar(.8+rnd()*.8);o.updateMatrix();im.setMatrixAt(i,o.matrix);im.setColorAt(i,c.set(t));i++;}}
 im.receiveShadow=true;im.frustumCulled=false;return im;
}
// Four flooded paddies on the far bank.
function rice(){
 const g=new THREE.Group(),b=new Bo(),o=new THREE.Object3D(),P=[],N=[],S=[],K=[];
 for(let i=0;i<5;i++){const a=i*1.26,h=.42+.1*(i%2);for(const [r,y,s] of [[.03,0,0],[.05,0,0],[.2,h,1]]){const t=a+(r===.05?.7:0);P.push(Math.cos(t)*r,y,Math.sin(t)*r);N.push(0,1,0);S.push(s);K.push(...(s?[.86,.84,.22]:[.36,.55,.12]));}}
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));geo.setAttribute('sway',new THREE.Float32BufferAttribute(S,1));geo.setAttribute('color',new THREE.Float32BufferAttribute(K,3));
 const spots=[];for(const [cx,cz] of [[-22.6,11.4],[-28.6,11.4],[-22.6,18.2],[-28.6,18.2]]){const y=height(cx,cz)+.1;for(const s of [-1,1]){b.box(5.9,.42,.42,0x9a8a4a,{p:[cx,y,cz+s*3.2]});b.box(.42,.42,6.8,0x9a8a4a,{p:[cx+s*2.9,y,cz]});}
  const w=new THREE.Mesh(new THREE.PlaneGeometry(5.6,6.2),new THREE.MeshStandardMaterial({color:0x6fb0a6,roughness:.12}));w.rotation.x=-Math.PI/2;w.position.set(cx,y+.08,cz);g.add(w);for(let i=0;i<12;i++)for(let j=0;j<14;j++)spots.push([cx-2.4+i*.44,y+.05,cz-2.8+j*.43]);}
 const im=new THREE.InstancedMesh(geo,bladeMaterial,spots.length);spots.forEach(([x,y,z],i)=>{o.position.set(x,y,z);o.rotation.y=i;o.scale.setScalar(.95+(i%5)*.07);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.receiveShadow=true;g.add(b.mesh(),im);return g;
}
export function lotus(spots){const b=new Bo();for(const [x,y,z,s,f] of spots){b.tube(.42*s,.38*s,.035,0x6da23e,{p:[x,y,z],n:16,low:.95});if(f){for(let ring=0;ring<2;ring++)for(let i=0;i<7;i++){const a=i*.9+ring*.45,r=(.16-.05*ring)*s;b.ball(.13*s,ring?0xffd0d8:0xf28fa6,{p:[x+Math.cos(a)*r,y+(.17+.07*ring)*s,z+Math.sin(a)*r],r:[0,-a,.9-.4*ring],s:[.4,1.25,.7],n:8,low:.9});}b.ball(.07*s,0xffd34d,{p:[x,y+.22*s,z],n:8});}}return b.mesh();}

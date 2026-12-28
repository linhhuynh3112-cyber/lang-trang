// Shared tools: seeded chance, one painted material for everything solid, a builder that
// folds many small shapes into a single mesh, and the textures, all painted here.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';

export const chance=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const time={value:0},glow={value:0};
export const C={go:0x9a5f38,goSam:0x6d3f28,goSang:0xc99058,son:0xb5402f,vang:0xf0b53c,kem:0xfff0d2,vach:0xf6d79c,da:0xbfb6a4,daSang:0xded5c0,daSam:0x8f8878,la:0x6fa33a,laSam:0x47772f,ngoc:0x3f9d8f,cham:0x2d5f7c,hong:0xf09aa6,tre:0xb9b152,ngoi:0xc65a38,dat:0xb8794a,rom:0xe9bd58};

// Brush marks, a little warmth at the edges and lamps that wake up at night.
export function painted(options={}){
 const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.82,metalness:0,...options});
 m.onBeforeCompile=s=>{
  s.uniforms.uGlow=glow;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;uniform float uGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
float brush=n3(vWP*vec3(5.,1.7,5.))*.6+n3(vWP*17.)*.4;diffuseColor.rgb*=.86+.28*brush;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.1,1.02,.88),n3(vWP*.9));`)
  .replace('#include <opaque_fragment>',`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vec3(.34,.27,.18)*(1.-uGlow*.7);
#include <opaque_fragment>`);
 };
 return m;
}
export const solid=painted();
const col=new THREE.Color();
export class Bo{
 constructor(){this.list=[];}
 // p position, r rotation, s scale. low is how dark the foot of the shape gets.
 add(g,c,{p=[0,0,0],r=[0,0,0],s=1,low=.74,top=1.06}={}){
  g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
  g.computeBoundingBox();const {min,max}=g.boundingBox,h=max.y-min.y||1,a=g.attributes.position,out=new Float32Array(a.count*3);col.set(c);
  for(let i=0;i<a.count;i++){const k=lerp(low,top,(a.getY(i)-min.y)/h);out[i*3]=col.r*k;out[i*3+1]=col.g*k*lerp(.96,1,k);out[i*3+2]=col.b*k*lerp(.93,1,k);}
  g.setAttribute('color',new THREE.BufferAttribute(out,3));
  const sc=typeof s==='number'?[s,s,s]:s;g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(...sc)));
  this.list.push(g);return this;
 }
 box(w,h,d,c,o={}){return this.add(new RoundedBoxGeometry(w,h,d,2,Math.min(w,h,d)*(o.soft??.22)),c,o);}
 tube(r1,r2,h,c,o={}){return this.add(new THREE.CylinderGeometry(r1,r2,h,o.n??14,o.rows??1,!!o.open),c,o);}
 ball(r,c,o={}){return this.add(new THREE.SphereGeometry(r,o.n??16,Math.ceil((o.n??16)*.7)),c,o);}
 ring(r,t,c,o={}){return this.add(new THREE.TorusGeometry(r,t,8,o.n??24,o.arc??Math.PI*2),c,o);}
 turn(points,c,o={}){return this.add(new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),o.n??20),c,o);}
 rope(points,r,c,o={}){return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),o.steps??points.length*5,r,o.n??8),c,o);}
 put(other,{p=[0,0,0],r=0,s=1}={}){const m=new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,r,0)),new THREE.Vector3(s,s,s));for(const g of other.list)this.list.push(g.clone().applyMatrix4(m));return this;}
 mesh(material=solid,shadow=true){const m=new THREE.Mesh(mergeGeometries(this.list),material);m.castShadow=shadow;m.receiveShadow=true;return m;}
}
export const lampMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,emissive:0xff9a3c,emissiveIntensity:.25});

// ---- Textures ------------------------------------------------------------------------
export function canvas(w,h,draw,{repeat=true,srgb=true}={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Rounded paving stones. The alpha channel keeps each stone's height, so grass can grow
// into the joints where a path ends.
export function paving(size=512,cells=8){
 const rnd=chance(7),seeds=[],px=size/cells;
 for(let y=0;y<cells;y++)for(let x=0;x<cells;x++){const t=rnd();seeds.push({x:(x+.5+(rnd()-.5)*.62)*px,y:(y+.5+(rnd()-.5)*.62)*px,c:mix(mix([236,203,164],[214,172,142],t),[246,226,190],rnd()*.55),k:.94+rnd()*.12});}
 const c=document.createElement('canvas');c.width=c.height=size;const x2=c.getContext('2d'),img=x2.createImageData(size,size),H=new Float32Array(size*size),near=new Uint8Array(size*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const cx=Math.floor(x/px),cy=Math.floor(y/px);let d1=1e9,d2=1e9,id=0;
  for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const gx=(cx+i+cells)%cells,gy=(cy+j+cells)%cells,s=seeds[gy*cells+gx],dx=s.x+(cx+i-gx)*px-x,dy=s.y+(cy+j-gy)*px-y,d=Math.hypot(dx,dy);if(d<d1){d2=d1;d1=d;id=gy*cells+gx;}else if(d<d2)d2=d;}
  H[y*size+x]=smooth(2,11,d2-d1);near[y*size+x]=id;
 }
 const grain=chance(3);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=y*size+x,h=H[i],s=seeds[near[i]],a=H[((y+2)%size)*size+(x+2)%size],b=H[((y-2+size)%size)*size+(x-2+size)%size],light=1+(a-b)*.2,g=(grain()-.5)*9,v=mix([139,112,78],s.c.map(n=>n*s.k*light+g),h);
  img.data.set([v[0],v[1],v[2],255],i*4);
 }
 x2.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;
 const hd=new Uint8Array(size*size);for(let i=0;i<hd.length;i++)hd[i]=H[i]*255;const ht=new THREE.DataTexture(hd,size,size,THREE.RedFormat);ht.wrapS=ht.wrapT=THREE.RepeatWrapping;ht.minFilter=THREE.LinearMipmapLinearFilter;ht.magFilter=THREE.LinearFilter;ht.generateMipmaps=true;ht.flipY=true;ht.needsUpdate=true;
 return {t,ht};
}
// Round-ended roof tiles in overlapping rows.
export function tiles(base,dark,light){
 const rnd=chance(21);
 const paint=grey=>(x,w,h)=>{x.fillStyle=grey?'#222':dark;x.fillRect(0,0,w,h);const n=8,rw=w/n,rh=h/8;
  for(let r=8;r>=-1;r--)for(let i=-1;i<=n;i++){const px=(i+(r&1?.5:0))*rw,py=r*rh,k=rnd(),g=x.createLinearGradient(0,py,0,py+rh*1.45);
   if(grey){g.addColorStop(0,'#444');g.addColorStop(1,'#fff');}else{const c=new THREE.Color(base).lerp(new THREE.Color(k<.5?dark:light),Math.abs(k-.5)*.8);g.addColorStop(0,'#'+c.clone().multiplyScalar(.62).getHexString());g.addColorStop(.75,'#'+c.getHexString());g.addColorStop(1,'#'+c.clone().lerp(new THREE.Color(light),.6).getHexString());}
   x.beginPath();x.moveTo(px+1.5,py-rh);x.lineTo(px+1.5,py+rh*.82);x.arc(px+rw/2,py+rh*.82,rw/2-1.5,Math.PI,0,true);x.lineTo(px+rw-1.5,py-rh);x.closePath();x.save();x.shadowColor=grey?'#000':'rgba(50,14,8,.75)';x.shadowBlur=grey?3:7;x.shadowOffsetY=4;x.fillStyle=g;x.fill();x.restore();}};
 // Lower rows are drawn first and covered by the row above, as on a real roof.
 return {map:canvas(512,512,paint(false)),bump:canvas(512,512,paint(true),{srgb:false})};
}
export const thatch=()=>{const f=grey=>(x,w,h)=>{const rnd=chance(5);x.fillStyle=grey?'#555':'#b98436';x.fillRect(0,0,w,h);for(let r=0;r<5;r++){for(let i=0;i<520;i++){const px=rnd()*w,py=r*h/5+rnd()*18,l=h/5+14+rnd()*16,k=rnd();x.strokeStyle=grey?`hsl(0 0% ${35+k*60}%)`:`hsl(${38+k*8} ${58+k*18}% ${44+k*26}%)`;x.lineWidth=1.5+rnd()*2.2;x.beginPath();x.moveTo(px,py);x.lineTo(px+(rnd()-.5)*12,py+l);x.stroke();}const g=x.createLinearGradient(0,(r+1)*h/5-6,0,(r+1)*h/5+22);g.addColorStop(0,'rgba(70,38,10,0)');g.addColorStop(.35,'rgba(70,38,10,.55)');g.addColorStop(1,'rgba(70,38,10,0)');x.fillStyle=g;x.fillRect(0,(r+1)*h/5-6,w,28);}};return {map:canvas(512,512,f(false)),bump:canvas(512,512,f(true),{srgb:false})};};
// A spray of leaves on a clear ground, one card of many in a crown.
export const spray=(kind='tron')=>canvas(256,256,(x,w)=>{const rnd=chance(kind==='tre'?9:4);x.clearRect(0,0,w,w);x.translate(w/2,w/2);
 const n=kind==='tre'?26:kind==='hoa'?15:13;
 for(let i=0;i<n;i++){const a=rnd()*Math.PI*2,r=Math.sqrt(rnd())*w*(kind==='tre'?.2:.31),l=kind==='tre'?62+rnd()*26:kind==='hoa'?21:52+rnd()*16,b=kind==='tre'?10:kind==='hoa'?20:29+rnd()*8,k=205+Math.floor(rnd()*50);
  x.save();x.translate(Math.cos(a)*r,Math.sin(a)*r);x.rotate(kind==='tre'?a:a+rnd());
  if(kind==='hoa'){x.fillStyle=`rgb(${k},${k},${k})`;for(let j=0;j<5;j++){x.beginPath();x.ellipse(Math.cos(j*1.257)*11,Math.sin(j*1.257)*11,11.5,9.5,j*1.257,0,7);x.fill();}x.fillStyle='#fff';x.beginPath();x.arc(0,0,5,0,7);x.fill();}
  else{const g=x.createLinearGradient(-l/2,0,l/2,0);g.addColorStop(0,`rgb(${k*.8|0},${k*.8|0},${k*.8|0})`);g.addColorStop(1,`rgb(${k},${k},${k})`);x.fillStyle=g;x.beginPath();x.moveTo(-l/2,0);x.quadraticCurveTo(0,-b,l/2,0);x.quadraticCurveTo(0,b,-l/2,0);x.fill();x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.6;x.beginPath();x.moveTo(-l/2,0);x.lineTo(l/2,0);x.stroke();}
  x.restore();}},{repeat:false});
export {THREE,mergeGeometries,RoundedBoxGeometry};

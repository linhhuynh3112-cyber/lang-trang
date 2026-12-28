// Shared tools: seeded chance, one painted material for everything solid, a builder that
// folds many small shapes into a single mesh, and the textures, all painted here.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const chance=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};
export const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
export const time={value:0},glow={value:0};
export const C={go:0xa0622f,goSam:0x6b3d22,goSang:0xd99a55,son:0xd23a2a,vang:0xffc02e,kem:0xfff3d8,vach:0xffd98c,da:0xb9b7b0,daSang:0xdcd9cf,daSam:0x8d8b86,la:0x57b53a,laSam:0x35862f,ngoc:0x23a596,cham:0x2273b0,hong:0xff94ab,tre:0xb7c24a,ngoi:0xdd5530,dat:0xb8743c,rom:0xf2c04c};

// Brush marks, a little warmth at the edges and lamps that wake up at night.
export function painted(options={}){
 const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.55,metalness:0,...options});
 m.onBeforeCompile=s=>{
  s.uniforms.uGlow=glow;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;uniform float uGlow;
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
float brush=n3(vWP*vec3(5.,1.7,5.))*.6+n3(vWP*17.)*.4;diffuseColor.rgb*=.965+.07*brush;`)
  .replace('#include <opaque_fragment>',`float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.);outgoingLight+=diffuseColor.rgb*rim*vec3(.2,.17,.12)*(1.-uGlow*.7);
#include <opaque_fragment>`);
 };
 return m;
}
export const solid=painted();
// A block with its edges cut at a slant: 44 triangles.
export function chamfer(w,h,d,e){
 const W=w/2,H=h/2,D=d/2,P=[],a=new THREE.Vector3(),b=new THREE.Vector3(),tri=(p,q,r)=>{a.subVectors(q,p);b.subVectors(r,p);a.cross(b);if(a.dot(p)+a.dot(q)+a.dot(r)<0)[q,r]=[r,q];for(const v of [p,q,r])P.push(v.x,v.y,v.z);},quad=(p,q,r,s)=>{tri(p,q,r);tri(p,r,s);};
 const at=(k,x,y,z)=>new THREE.Vector3(x*(k===0?W:W-e),y*(k===1?H:H-e),z*(k===2?D:D-e)),S=[-1,1];
 for(const s of S){quad(at(0,s,-1,-1),at(0,s,1,-1),at(0,s,1,1),at(0,s,-1,1));quad(at(1,-1,s,-1),at(1,1,s,-1),at(1,1,s,1),at(1,-1,s,1));quad(at(2,-1,-1,s),at(2,1,-1,s),at(2,1,1,s),at(2,-1,1,s));}
 for(const s of S)for(const t of S){quad(at(0,s,t,-1),at(0,s,t,1),at(1,s,t,1),at(1,s,t,-1));quad(at(1,-1,s,t),at(1,1,s,t),at(2,1,s,t),at(2,-1,s,t));quad(at(0,s,-1,t),at(0,s,1,t),at(2,s,1,t),at(2,s,-1,t));for(const u of S)tri(at(0,s,t,u),at(1,s,t,u),at(2,s,t,u));}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.computeVertexNormals();return g;
}
const col=new THREE.Color();
export class Bo{
 constructor(){this.list=[];}
 // p position, r rotation, s scale. low is how dark the foot of the shape gets.
 add(g,c,{p=[0,0,0],r=[0,0,0],s=1,low=.82,top=1.04}={}){
  const q=g.parameters||{};let keep=false;
  // Toy blocks: whole spheres and boulders become cubes, cones become pyramids.
  if(g.type==='SphereGeometry'&&q.thetaLength>3.1&&q.phiLength>6.2||g.type==='DodecahedronGeometry'){const w=q.radius*1.66;g=w<.16?new THREE.BoxGeometry(w,w,w):chamfer(w,w,w,w*.09);keep=true;}
  else if(g.type==='ConeGeometry'&&!q.openEnded)g=new THREE.ConeGeometry(q.radius*1.2,q.height,4).rotateY(Math.PI/4);
  g=g.index?g.toNonIndexed():g.clone();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);
  if(!keep)g.computeVertexNormals();g.computeBoundingBox();const {min,max}=g.boundingBox,h=max.y-min.y||1,a=g.attributes.position,out=new Float32Array(a.count*3);col.set(c);
  for(let i=0;i<a.count;i++){const k=lerp(low,top,(a.getY(i)-min.y)/h);out[i*3]=col.r*k;out[i*3+1]=col.g*k*lerp(.96,1,k);out[i*3+2]=col.b*k*lerp(.93,1,k);}
  g.setAttribute('color',new THREE.BufferAttribute(out,3));
  const sc=typeof s==='number'?[s,s,s]:s;g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),new THREE.Vector3(...sc)));
  this.list.push(g);return this;
 }
 box(w,h,d,c,o={}){return this.add(Math.max(w,h,d)<.2?new THREE.BoxGeometry(w,h,d):chamfer(w,h,d,Math.min(w,h,d)*.12),c,o);}
 // Thin round things become square posts, wide ones keep eight sides.
 tube(r1,r2,h,c,o={}){const wide=Math.max(r1,r2)>.4;return this.add(wide?new THREE.CylinderGeometry(r1,r2,h,8,1,!!o.open).rotateY(Math.PI/8):new THREE.CylinderGeometry(r1*1.25,r2*1.25,h,4,1,!!o.open).rotateY(Math.PI/4),c,o);}
 brick(w,h,d,c,o={}){return this.add(new THREE.BoxGeometry(w,h,d),c,o);}
 ball(r,c,o={}){return this.add(new THREE.SphereGeometry(r,o.n??16,Math.ceil((o.n??16)*.7)),c,o);}
 ring(r,t,c,o={}){return this.add(new THREE.TorusGeometry(r,t*1.15,4,8,o.arc??Math.PI*2),c,o);}
 turn(points,c,o={}){return this.add(new THREE.LatheGeometry(points.map(p=>new THREE.Vector2(...p)),8).rotateY(Math.PI/8),c,o);}
 rope(points,r,c,o={}){return this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),Math.max(3,Math.ceil((o.steps??points.length*5)/3)),r*1.15,4),c,o);}
 put(other,{p=[0,0,0],r=0,s=1}={}){const m=new THREE.Matrix4().compose(new THREE.Vector3(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(0,r,0)),new THREE.Vector3(s,s,s));for(const g of other.list)this.list.push(g.clone().applyMatrix4(m));return this;}
 // Every block remembers when it lands, for buildings that put themselves together.
 rising(material){let top=.1;for(const g of this.list){g.computeBoundingBox();top=Math.max(top,g.boundingBox.min.y);}this.list.forEach((g,i)=>{const k=clamp(g.boundingBox.min.y/top)*.72+((i*37)%19)/19*.1,n=g.attributes.position.count;g.setAttribute('land',new THREE.BufferAttribute(new Float32Array(n).fill(k),1));});return this.mesh(material);}
 mesh(material=solid,shadow=true){const m=new THREE.Mesh(mergeGeometries(this.list),material);m.castShadow=shadow;m.receiveShadow=true;return m;}
}
export const lampMaterial=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6,emissive:0xff9a3c,emissiveIntensity:.25});

// ---- Textures ------------------------------------------------------------------------
export function canvas(w,h,draw,{repeat=true,srgb=true}={}){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
// Square-cut paving in a running bond, with the height of each slab kept for the joints.
export function paving(size=512){
 const rnd=chance(7),rows=6,cols=4,rh=size/rows,cw=size/cols,seeds=Array.from({length:rows*cols},()=>({c:mix([228,205,168],[206,178,142],rnd()),k:.95+rnd()*.1}));
 const c=document.createElement('canvas');c.width=c.height=size;const x2=c.getContext('2d'),img=x2.createImageData(size,size),H=new Float32Array(size*size),near=new Uint8Array(size*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){const j=Math.floor(y/rh),sx=(x+(j%2)*cw/2)%size,i=Math.floor(sx/cw),d=Math.min(sx-i*cw,(i+1)*cw-sx,y-j*rh,(j+1)*rh-y);H[y*size+x]=smooth(1.5,6,d);near[y*size+x]=j*cols+i;}
 const grain=chance(3);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const i=y*size+x,h=H[i],s=seeds[near[i]],a=H[((y+2)%size)*size+(x+2)%size],b=H[((y-2+size)%size)*size+(x-2+size)%size],light=1+(a-b)*.2,g=(grain()-.5)*9,v=mix([139,112,78],s.c.map(n=>n*s.k*light+g),h);
  img.data.set([v[0],v[1],v[2],255],i*4);
 }
 x2.putImageData(img,0,0);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;
 const hd=new Uint8Array(size*size);for(let i=0;i<hd.length;i++)hd[i]=H[i]*255;const ht=new THREE.DataTexture(hd,size,size,THREE.RedFormat);ht.wrapS=ht.wrapT=THREE.RepeatWrapping;ht.minFilter=THREE.LinearMipmapLinearFilter;ht.magFilter=THREE.LinearFilter;ht.generateMipmaps=true;ht.flipY=true;ht.needsUpdate=true;
 return {t,ht};
}
export {THREE,mergeGeometries};

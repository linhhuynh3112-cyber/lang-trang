// The ground, the paths, the river with its fall, the far hills and the sky.
import {THREE,Bo,C,chance,lerp,clamp,smooth,paving,time,glow,painted} from './bo.js';

export const riverX=z=>-14.5+2.6*Math.sin(z*.13+.6)+1.1*Math.sin(z*.31),riverHalf=z=>3.1+.5*Math.sin(z*.4+1)+.9*smooth(-20,-25,z);
const paths=[[[2,2],[2.4,-4],[3,-9]],[[2,2],[8,3.4],[15,3]],[[9,3],[11,-2],[13,-5]],[[2,2],[3,10],[2.6,24]],[[3,11],[7,12.6],[10,13]],[[2,2],[-5,4.4],[-9.5,4]],[[-19,4],[-24,5],[-29,8]],[[2,2],[-3,-.4]]];
const seg=(x,z,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz));return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t);};
export function pathAt(x,z){let d=Math.min(Math.hypot(x-2,(z-2)*1.12)-6.4,Math.max(Math.abs(x-3)-6,Math.abs(z+9.2)-1.7));for(const p of paths)for(let i=1;i<p.length;i++)d=Math.min(d,seg(x,z,p[i-1],p[i])-1.45);return d+.25*Math.sin(x*1.7+z*.9)+.2*Math.sin(z*2.3-x);}
// Ground kept clear for what the mayor builds.
export const plots=[{x:7,z:-4.9,r:-.35},{x:14.2,z:8.9,r:-1.9},{x:-10,z:-5,r:.9}];
export const plotAt=(x,z)=>Math.min(...plots.map(p=>Math.max(Math.abs(x-p.x),Math.abs(z-p.z))-2.5));
const bump=(x,z)=>.34*Math.sin(x*.16+1)*Math.cos(z*.14)+.12*Math.sin(x*.43+z*.31);
export const shore=(x,z)=>Math.abs(x-riverX(z))-riverHalf(z);
export function height(x,z){
 const s=shore(x,z),far=smooth(24,36,Math.hypot(x,z*.96)),flat=Math.max(smooth(2.4,-1,pathAt(x,z)),smooth(2.2,.2,plotAt(x,z)));
 let h=lerp(bump(x,z),.02,flat)+far*far*3.4;
 h=lerp(-1.35,h,smooth(-1.7,1.15,s));
 // The cliff behind the waterfall.
 h+=6.2*smooth(-24.6,-27.4,z)*smooth(13,7,Math.abs(x+15));
 return h;
}
export function ground(){
 const N=1024,span=88,data=new Uint8Array(N*N*4);
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=(i/N-.5)*span,z=(j/N-.5)*span,k=(j*N+i)*4;data[k]=clamp(.5-pathAt(x,z)*.45)*255;data[k+1]=clamp(.5+shore(x,z)*.2)*255;data[k+2]=(x<-19&&x>-33&&z>8&&z<24?1:0)*255;data[k+3]=255;}
 const mask=new THREE.DataTexture(data,N,N);mask.minFilter=mask.magFilter=THREE.LinearFilter;mask.needsUpdate=true;
 const {t,ht}=paving(),g=new THREE.PlaneGeometry(span,span,200,200);g.rotateX(-Math.PI/2);
 const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,height(p.getX(i),p.getZ(i)));g.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({roughness:.95});
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,{uMask:{value:mask},uStone:{value:t},uStoneH:{value:ht}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>','#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vWP;uniform sampler2D uMask,uStone,uStoneH;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`)
  .replace('#include <map_fragment>',`vec2 q=vWP.xz,cell=(floor(q*2.)+.5)/2.;vec4 k=texture2D(uMask,cell/${span}.+.5);
float big=n2(cell*.22),mid=n2(cell*1.3+4.),fine=h21(cell*7.3);
vec3 grass=mix(vec3(.105,.37,.055),vec3(.20,.52,.075),big*.65+mid*.35);grass=mix(grass,vec3(.33,.58,.09),smoothstep(.62,.95,mid)*.45);grass*=.93+.12*fine;
vec3 dirt=mix(vec3(.40,.23,.09),vec3(.53,.33,.145),mid)*(.88+.24*fine);
vec3 stone=texture2D(uStone,q/5.2).rgb*vec3(.96,.88,.77)*(.86+.2*big);float sh=texture2D(uStoneH,q/5.2).r;
float road=k.r+(mid-.5)*.16;
float worn=smoothstep(.34,.52,road+(fine-.5)*.12);
vec3 c=mix(grass,dirt,worn);c=mix(c,stone,smoothstep(.48,.6,road+(sh-.55)*.30));
float wet=k.g;vec3 sand=mix(vec3(.62,.45,.24),vec3(.74,.57,.33),mid)*(.93+.14*fine);
c=mix(sand,c,smoothstep(.56,.72,wet+(mid-.5)*.14));c=mix(vec3(.16,.36,.36),c,smoothstep(.28,.5,wet));
float cliff=1.-smoothstep(.55,.8,normalize(cross(dFdx(vWP),dFdy(vWP))).y*-1.*-1.);
vec3 rock=mix(vec3(.36,.31,.25),vec3(.56,.49,.39),n2(vec2(q.x+q.y,vWP.y*2.2)*.8))*(.85+.3*fine);
c=mix(c,rock,clamp(cliff,0.,1.)*step(.6,vWP.y));
diffuseColor.rgb*=c;`);
 };
 const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;return mesh;
}
const waterCommon=`uniform float uTime,uGlow;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}`;
export function river(){
 const pos=[],uv=[],idx=[],rows=150,cols=10,z0=-25.2,z1=43;
 for(let j=0;j<=rows;j++){const z=lerp(z0,z1,j/rows),w=riverHalf(z)+1.1;for(let i=0;i<=cols;i++){const u=i/cols*2-1;pos.push(riverX(z)+u*w,-.42,z);uv.push(u*w,z);if(j<rows&&i<cols){const a=j*(cols+1)+i;idx.push(a,a+cols+1,a+1,a+1,a+cols+1,a+cols+2);}}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.MeshStandardMaterial({roughness:.18,transparent:true});
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uTime:time,uGlow:glow});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vR;varying vec3 vWP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=uv;vWP=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vR;varying vec3 vWP;\n'+waterCommon).replace('#include <map_fragment>',`float half_=3.1+.5*sin(vR.y*.4+1.);float edge=half_-abs(vR.x)+.18*sin(vR.y*2.1+uTime*.7)+.15*sin(vR.y*5.3-uTime);
vec2 f=vec2(vR.x*.9,vR.y*.55-uTime*.75);float a=n2(f*1.5),b=n2(f*3.4+vec2(3.,-uTime*.35));
vec3 deep=vec3(.045,.40,.50),pale=vec3(.30,.74,.70);vec3 w=mix(pale,deep,smoothstep(.1,2.1,edge));w+=(a-.5)*vec3(.05,.12,.12);
float lines=smoothstep(.035,.0,abs(a-b+.02))*.55;w=mix(w,vec3(.86,.98,.95),lines*smoothstep(0.,.9,edge));
float foam=smoothstep(.42,.05,edge+.22*(b-.5));w=mix(w,vec3(.96,1.,.97),foam*.85);
float fall=smoothstep(-19.5,-24.5,vR.y);w=mix(w,vec3(.95,1.,1.),fall*smoothstep(.35,.62,b+fall*.25));
diffuseColor.rgb*=w;diffuseColor.a*=smoothstep(-.55,-.1,edge)*mix(.8,.96,smoothstep(.2,1.6,edge));`)
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+vec3((a-.5)*.35,0.,(b-.5)*.35));');};
 const mesh=new THREE.Mesh(g,m);mesh.receiveShadow=true;return mesh;
}
export function waterfall(){
 const group=new THREE.Group(),pts=[];for(let i=0;i<=26;i++){const t=i/26,z=lerp(-28.2,-24.9,smooth(0,.55,t)),y=t<.3?6.0-.25*t:lerp(5.9,-.5,((t-.3)/.7)**1.25);pts.push([z,y]);}
 const pos=[],uv=[],idx=[];pts.forEach(([z,y],j)=>{for(let i=0;i<=8;i++){const u=i/8*2-1;pos.push(riverX(-25)+u*(2.6+.5*j/26),y+.12*Math.cos(u*4),z+.35*(1-u*u));uv.push(u,j/26);if(j<26&&i<8){const a=j*9+i;idx.push(a,a+9,a+1,a+1,a+9,a+10);}}});
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 const m=new THREE.ShaderMaterial({transparent:true,uniforms:{uTime:time,uGlow:glow},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec2 v;'+waterCommon+`void main(){float s=n2(vec2(v.x*7.,v.y*3.-uTime*1.9)),t=n2(vec2(v.x*19.,v.y*5.-uTime*2.7));vec3 c=mix(vec3(.30,.72,.76),vec3(.93,1.,1.),smoothstep(.35,.75,s*.6+t*.4+v.y*.22));c*=mix(1.,.34,uGlow);float e=smoothstep(1.,.86,abs(v.x)+.12*(s-.5));gl_FragColor=vec4(c,e*.94);
#include <colorspace_fragment>
}`});
 group.add(new THREE.Mesh(g,m));
 // Mist at the foot.
 const mist=new THREE.InstancedMesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.5,roughness:1,depthWrite:false}),14),o=new THREE.Object3D(),rnd=chance(2),puffs=Array.from({length:14},()=>[rnd()*6-3,rnd()*2,rnd()*6]);
 group.userData.tick=t=>{puffs.forEach(([x,z,p],i)=>{const k=(t*.35+p)%1;o.position.set(riverX(-24)+x,-.3+k*1.1,-24.2+z);o.scale.setScalar(.25+.55*Math.sin(k*Math.PI));o.updateMatrix();mist.setMatrixAt(i,o.matrix);});mist.instanceMatrix.needsUpdate=true;};group.add(mist);
 return group;
}
export function cliffs(){
 const b=new Bo(),rnd=chance(17);
 for(let i=0;i<34;i++){const side=i%2?1:-1,x=-15+side*(3.7+rnd()*7.5),z=-25.4-rnd()*3.6,h=2+rnd()*4.4;b.add(new THREE.DodecahedronGeometry(1,1),rnd()<.5?C.da:C.daSang,{p:[x,h*.5-.5,z],r:[rnd()*.4,rnd()*3,rnd()*.3],s:[1.2+rnd()*1.1,h*.62,1.1+rnd()*.8],low:.6});}
 for(let i=0;i<26;i++){const z=-22+rnd()*52,s=rnd()<.5?-1:1,x=riverX(z)+s*(riverHalf(z)+.1+rnd()*.5);if(Math.abs(z-4)<3)continue;b.add(new THREE.DodecahedronGeometry(1,1),rnd()<.5?C.da:C.daSang,{p:[x,-.2,z],r:[rnd(),rnd()*3,rnd()],s:[.3+rnd()*.5,.25+rnd()*.35,.3+rnd()*.5],low:.62});}
 return b.mesh();
}
// Limestone hills around the valley, paler with distance.
export function hills(){
 const b=new Bo(),rnd=chance(31),near=new THREE.Color(0x5fae45),pale=new THREE.Color(0x9cc6a6);
 for(let i=0;i<44;i++){const a=i/44*Math.PI*2+rnd()*.1,far=48+rnd()*38,h=8+rnd()*15*(far/60),w=8+rnd()*9,c=near.clone().lerp(pale,(far-48)/38).getHex(),turn=rnd()*3,n=4+Math.floor(rnd()*2);let x=Math.cos(a)*far,z=Math.sin(a)*far;
  for(let k=0;k<n;k++){const q=1-k/n*.72,hh=h/n;b.brick(w*q,hh*1.06,w*q*(.8+rnd()*.3),c,{p:[x,-1+hh*(k+.5),z],r:[0,turn+rnd()*.25,0],low:.86,top:1.1});x+=(rnd()-.5)*w*.16;z+=(rnd()-.5)*w*.16;}}
 const m=b.mesh(painted({roughness:1}),false);m.receiveShadow=false;return m;
}
export const sky=()=>{
 const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{uTime:time,uTop:{value:new THREE.Color()},uLow:{value:new THREE.Color()},uSun:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color()},uGlow:glow},
  vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 v;uniform vec3 uTop,uLow,uSun,uSunC;'+waterCommon+`float fb(vec2 p){return n2(p)*.5+n2(p*2.1)*.27+n2(p*4.3)*.15+n2(p*8.7)*.08;}
void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(uLow,uTop,pow(y,.55));vec2 p=d.xz/(y+.16)*1.1+vec2(uTime*.006,0.);float k=fb(p);float cl=smoothstep(.52,.68,k)*smoothstep(.02,.2,y);vec3 white=mix(vec3(1.,.99,.95),uLow,.25+.45*smoothstep(.62,.85,k));c=mix(c,white*mix(1.,.24,uGlow),cl*.9);
float s=max(dot(d,normalize(uSun)),0.);c+=uSunC*(pow(s,700.)*3.+pow(s,14.)*.16);vec2 g=floor(d.xz/(y+.3)*90.);float st=step(.9965,h21(g))*uGlow*smoothstep(.05,.3,y)*(1.-cl);c+=st*(.5+.5*sin(uTime*2.+g.x));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
 const s=new THREE.Mesh(new THREE.SphereGeometry(180,32,18),m);s.renderOrder=-1;return s;
};

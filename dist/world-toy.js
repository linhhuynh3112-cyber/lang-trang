// The village as a set of toy blocks, lit by Three.js. It takes the same meshes, view and
// light as world-gl.js, so the camera, taps, walks and saves know nothing of the change.
import * as T from './vendor/three.js';
import {lightField} from './earth-light.js';

const side=2048;
// Map coordinates are x, y and height. Three.js looks from a right-handed world with y up.
const upright=new T.Matrix4().set(1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1);
const shared=`
 uniform float clock,night,detail,range;uniform bool earth;uniform sampler2D lightMap;uniform vec4 lightUV;uniform vec2 lamps[6];
 varying vec3 vPaint,vMap;varying float vKind,vPick;
 float bitAt(float value,float mask){return mod(floor(value/mask),2.);}
 float cellNoise(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y*7.13);}
 vec3 linear(vec3 c){return pow(max(c,0.),vec3(2.2));}
 vec3 stream(vec3 code){
  vec3 data=floor(code*255.+.5);
  vec2 parity=vec2(bitAt(data.g,16.),bitAt(data.g,32.));
  vec2 p=mod(vMap.xy-parity+1.,2.)-1.,d=.5-abs(p);
  float x=p.x<0.?1.:2.,y=p.y<0.?1.:4.;
  float shore=min(d.x+1.-bitAt(data.g,x),d.y+1.-bitAt(data.g,p.y<0.?4.:8.));
  shore=min(shore,length(d)+1.-bitAt(data.b,x*y));
  vec2 q=vMap.xy;
  float bend=sin(q.y*6.+q.x*2.-clock*.85),ripple=sin(q.x*7.+q.y*3.+clock*.6)+bend*.64;
  shore+=.02*ripple;
  vec3 water=mix(vec3(.05,.50,.83),vec3(.27,.80,.90),1.-smoothstep(.04,.40,shore));
  float lines=abs(sin(q.x*5.1+bend*.9+clock*.35)+sin(q.y*5.7-ripple*.5-clock*.28));
  water+=vec3(.20,.17,.10)*(1.-smoothstep(.0,.11,lines))*(.35+.65*detail);
  float foam=.052+.018*sin(q.x*9.+q.y*11.+clock*1.3);
  water=mix(vec3(.93,.99,1.),water,smoothstep(foam-.012,foam+.012,shore));
  if(data.r>0.){
   vec2 pier=abs(data.r==1.?p:p.yx)-vec2(.29,.3);float r=length(pier);
   water+=vec3(.3,.25,.2)*detail*smoothstep(.6,1.,sin(r*57.-clock*3.))*(1.-smoothstep(.06,.2,r));
  }
  return water;
 }`;
const vertexHead=`
 attribute vec3 paint;attribute float plot;uniform float clock,selected,tracked;uniform bool earth;
 varying vec3 vPaint,vMap;varying float vKind,vPick;`;
const vertexBody=`
 vec3 transformed=position;
 vKind=floor(paint.r/256.);vPaint=vec3(mod(paint.r,256.),paint.gb)/255.;vPick=selected==plot?1.:0.;
 if(vKind==3.)transformed.x+=.016*sin(2.*clock+position.y*3.+position.z);
 if(!earth&&vKind==1.)transformed.z+=.014*sin(clock*2.+position.x*2.+position.y);
 vMap=transformed;`;
const colour=`
 vec3 rgb=vPaint;
 if(vKind==1.){
  if(earth)rgb=stream(vPaint);
  else rgb+=vec3(.32,.25,.2)*smoothstep(1.28,2.,sin(15.*vMap.x+clock*1.4+sin(6.*vMap.y))+sin(21.*vMap.y-clock));
 }else if(vKind==4.){
  // Lawn made of small squares, two greens to a plot, like a laid baseboard.
  float broad=sin(vMap.x*.9+sin(vMap.y*.7))+sin(vMap.y*.8-vMap.x*.35);
  rgb=mix(vec3(.31,.65,.27),vec3(.49,.77,.31),clamp(.5+.28*broad,0.,1.));
  float board=mod(floor(vMap.x+.5)+floor(vMap.y+.5),2.);
  rgb*=1.-.045*board+.06*(cellNoise(floor(vMap.xy*4.)+.5)-.5)*(.4+.6*detail);
 }else{
  float grey=dot(rgb,vec3(.3,.59,.11));rgb=max(mix(vec3(grey),rgb,1.16),0.);
 }
 rgb+=vPick*vec3(.13,.10,.03);
 diffuseColor.rgb=linear(rgb);`;
const glow=`
 {
  vec3 bright=diffuseColor.rgb;
  if(vKind==2.)totalEmissiveRadiance+=bright*mix(.55,1.55,night);
  if(vKind==1.)totalEmissiveRadiance+=bright*.12;
  if(vKind==5.)totalEmissiveRadiance+=bright*mix(.26,.20,night);
  if(night>0.){
   if(earth){
    vec3 field=texture2D(lightMap,(vMap.xy-lightUV.xy)*lightUV.zw).rgb;
    float dz=vMap.z-field.b*3./max(.01,field.r+field.g);
    float fall=(1.-smoothstep(.25,.72,abs(dz)))*(vKind==9.?.12:1.);
    float pulse=1.+detail*(.032*sin(clock*4.)+.018*sin(clock*7.));
    totalEmissiveRadiance+=vec3(1.,.56,.20)*(.05+bright)*night*fall*(.95*field.r+2.0*field.g*pulse);
   }else{
    float sum=0.;for(int i=0;i<6;i++){vec2 away=vMap.xy-lamps[i];sum+=max(0.,1.-dot(away,away)*.53)*.6;}
    totalEmissiveRadiance+=vec3(1.,.6,.25)*bright*sum*night;
   }
  }
 }`;
const edge=`
 if(max(abs(vMap.x),abs(vMap.y))>range+.5)gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.50,.66,.72),.42*(1.-.6*night));`;

export function createWorldToy(canvas){
 const wish={alpha:true,antialias:true,depth:true,powerPreference:'high-performance'};
 const gl=canvas.getContext('webgl2',wish);if(!gl)return null;
 let sick=false;
 const r=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
 r.debug.onShaderError=(g,program,v,f)=>{sick=true;console.warn('world-toy',g.getShaderInfoLog(v),g.getShaderInfoLog(f));};
 r.setClearColor(0,0);r.sortObjects=false;r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.NeutralToneMapping;
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,1,160);cam.matrixAutoUpdate=false;
 const sun=new T.DirectionalLight(0xffffff,3),air=new T.HemisphereLight(0xffffff,0x88aa55,1.5);
 sun.castShadow=true;sun.shadow.mapSize.set(side,side);sun.shadow.bias=-.0006;sun.shadow.radius=2.6;scene.add(sun,sun.target,air);
 const blank=new T.DataTexture(new Uint8Array(4),1,1);blank.needsUpdate=true;
 const u={clock:{value:0},night:{value:0},detail:{value:0},range:{value:9},earth:{value:true},lightMap:{value:blank},lightUV:{value:new T.Vector4(0,0,1,1)},lamps:{value:Array.from({length:6},()=>new T.Vector2(1e5,1e5))}};
 const skin=(selected,tracked)=>{const m=new T.MeshStandardMaterial({roughness:.62,metalness:0,flatShading:true});m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u,{selected,tracked});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>'+vertexHead).replace('#include <beginnormal_vertex>','vec3 objectNormal=vec3(0.,0.,1.);').replace('#include <begin_vertex>',vertexBody)
   // Someone being followed stays in sight through doorways.
   .replace('#include <project_vertex>','#include <project_vertex>\n if(plot==tracked){gl_Position.z=gl_Position.z*.08-.88;vPaint+=vec3(.12,.09,.03);}');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>'+shared).replace('#include <color_fragment>',colour)
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=vKind==1.?.28:vKind==4.||vKind==3.||vKind==8.?.92:roughness;').replace('#include <emissivemap_fragment>',glow)
   .replace('#include <dithering_fragment>',edge);};return m;};
 const attributes=(g,data,usage)=>{const b=new T.InterleavedBuffer(data,7);if(usage)b.setUsage(usage);g.setAttribute('position',new T.InterleavedBufferAttribute(b,3,0));g.setAttribute('paint',new T.InterleavedBufferAttribute(b,3,3));g.setAttribute('plot',new T.InterleavedBufferAttribute(b,1,6));return b;};
 const solid=(selected,tracked)=>{const m=new T.Mesh(new T.BufferGeometry(),skin(selected,tracked));m.matrixAutoUpdate=false;m.matrix.copy(upright);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;scene.add(m);return m;};
 const picked={value:-1},nobody={value:-1},followed={value:-1},land=solid(picked,nobody),crowd=solid({value:-1},followed);
 // Soft contact under feet and walls, multiplied over what is already lit.
 const blot=new T.Mesh(new T.BufferGeometry(),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,toneMapped:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,
  vertexShader:'attribute vec3 paint;varying vec3 v;void main(){v=paint;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'varying vec3 v;void main(){float a=v.z*.8*(1.-smoothstep(.03,1.,dot(v.xy,v.xy)));gl_FragColor=vec4(1.-vec3(.9,.84,.7)*a,1.);}'}));
 blot.matrixAutoUpdate=false;blot.matrix.copy(upright);blot.frustumCulled=false;blot.renderOrder=2;scene.add(blot);
 let uploaded,stream,capacity=0,blots=null,sunKey='',turn=0,texture=blank;
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),warm=new T.Color(),day=new T.Color(0xfff3d6),late=new T.Color(0xffb066),moon=new T.Color(0x9db8ff);
 function render(fixed,moving,view,lighting,selected=-1){
  if(gl.isContextLost()||sick)return false;
  if(uploaded!==fixed){
   land.geometry.dispose();land.geometry=new T.BufferGeometry();attributes(land.geometry,fixed.vertices);
   const map=lightField(lighting.earth?fixed.lights:[]);if(texture!==blank)texture.dispose();
   texture=new T.DataTexture(map.bytes,map.width,map.height);texture.minFilter=texture.magFilter=T.LinearFilter;texture.needsUpdate=true;u.lightMap.value=texture;u.lightUV.value.set(...map.uv);
  }
  const ground=uploaded!==fixed;uploaded=fixed;
  crowd.visible=!!moving?.used;
  if(crowd.visible){
   // The crowd is rebuilt every frame in one long array. It is only replaced when it grows.
   if(moving.buffer.length!==capacity||stream.array!==moving.buffer){crowd.geometry.dispose();crowd.geometry=new T.BufferGeometry();stream=attributes(crowd.geometry,moving.buffer,T.DynamicDrawUsage);capacity=moving.buffer.length;}
   else{stream.clearUpdateRanges();stream.addUpdateRange(0,moving.used);stream.needsUpdate=true;}
   crowd.geometry.setDrawRange(0,moving.used/7);
  }
  const spots=lighting.earth?fixed.contacts.length+(moving?.contacts.length||0):0;blot.visible=spots>0;
  if(spots){
   if(!blots||blots.array.length<spots){blot.geometry.dispose();blot.geometry=new T.BufferGeometry();blots=attributes(blot.geometry,new Float32Array(Math.ceil(spots*1.5/7)*7),T.DynamicDrawUsage);}
   blots.array.set(fixed.contacts);if(moving)blots.array.set(moving.contacts,fixed.contacts.length);blots.needsUpdate=true;blot.geometry.setDrawRange(0,spots/7);
  }
  // The same parallel camera as every other part of the map.
  const {width,height,right,down,near,center,span}=view,unit=Math.hypot(right[0],right[1],right[2]);
  X.set(right[0],right[2],right[1]).divideScalar(unit);Y.set(-down[0],-down[2],-down[1]).divideScalar(unit);Z.set(near[0],near[2],near[1]);
  const far=span+12;cam.matrix.makeBasis(X,Y,Z).setPosition(center[0]+Z.x*far,Z.y*far,center[1]+Z.z*far);cam.matrixWorldNeedsUpdate=true;
  cam.left=(-width*.49)/unit;cam.right=(width*.51)/unit;cam.top=(height*.49)/unit;cam.bottom=(-height*.51)/unit;cam.near=1;cam.far=far*2+12;cam.updateProjectionMatrix();
  const {night}=lighting,[a,b]=lighting.sun,clear=Math.min(1,lighting.shadow/.3),dusk=Math.max(0,Math.min(1,(b-a)*.65))*(1-night);
  warm.copy(day).lerp(late,dusk*.75).lerp(moon,night);sun.color.copy(warm);sun.intensity=(1.5+1.75*clear)*(1-night)+1.7*night;sun.shadow.intensity=(.55+.4*clear)*(1-.25*night);
  air.color.set(0xe6f1ff).lerp(warm.set(0x7f9ae6),night);air.groundColor.set(0xd2c79a).lerp(warm.set(0x4a5688),night);air.intensity=(2.6-.4*clear)*(1-night)+2.5*night;r.toneMappingExposure=1-.04*night;
  // Snap the shadow grid to whole texels, or edges shimmer while the map is dragged.
  Z.set(-a,1,-b).normalize();X.set(0,1,0).cross(Z).normalize();Y.copy(Z).cross(X);const texel=2*span/side,cx=center[0],cz=center[1];
  const p=Math.round((X.x*cx+X.z*cz)/texel)*texel,q=Math.round((Y.x*cx+Y.z*cz)/texel)*texel,w=Z.x*cx+Z.z*cz;
  sun.target.position.set(X.x*p+Y.x*q+Z.x*w,X.y*p+Y.y*q+Z.y*w,X.z*p+Y.z*q+Z.z*w);sun.position.copy(sun.target.position).addScaledVector(Z,span+10);
  const box=sun.shadow.camera;if(box.right!==span){box.left=box.bottom=-span;box.right=box.top=span;box.near=1;box.far=2*span+20;box.updateProjectionMatrix();}
  // Villagers walk slowly, so their shadows refresh on every other frame, or every fourth on a slow phone.
  const key=[p,q,span,a,b].join();if(ground||key!==sunKey||++turn%(lighting.ink?2:4)===0){r.shadowMap.needsUpdate=true;sunKey=key;turn=0;}
  u.clock.value=lighting.time;u.night.value=night;u.detail.value=lighting.detail??0;u.range.value=lighting.range;u.earth.value=!!lighting.earth;u.lamps.value.forEach((v,i)=>v.set(lighting.lamps[i*2],lighting.lamps[i*2+1]));
  picked.value=selected;followed.value=moving?moving.tiles.findIndex(o=>o.tracked):-1;
  r.setSize(canvas.width,canvas.height,false);r.render(scene,cam);
  return !sick&&!gl.isContextLost();
 }
 function dispose(){for(const m of [land,crowd,blot]){m.geometry.dispose();m.material.dispose();}texture.dispose();blank.dispose();sun.dispose();r.dispose();r.forceContextLoss();}
 return {render,dispose};
}

// Cache a small orthographic view for the construction menu and 2D map.
// These canvases never replace the depth-tested meshes in the 3D views.
import {Mesh} from './world-geometry.js';
import {campModel,heritageModel} from './model.js';
import {canvasModel} from './model-render.js';
import {isCamp} from './camp.js';
import {periodIndex} from './human-history.js';

const cache=new Map();
// style: {period,planet,race}. The menu, the light map and the tabletop all
// show the same building the child will find in the village.
export function structureArt(type,{period=0,planet='earth',race='human',level=1,gate=1,guild='',plot=null}={}){
 // Doorstep goods repeat every six plots, so six drawings cover a village.
 const x=plot?((plot.x*3+plot.y*5)%6+6)%6:0,starter=!!plot?.starter;
 const key=[type,period,planet,race,level,gate,guild&&[guild,x,starter]].join();
 if(cache.has(key))return cache.get(key);
 // A child can visit several villages in one sitting. Keep recent ones only.
 if(cache.size>90)cache.delete(cache.keys().next().value);
 const canvas=document.createElement('canvas');
 const width=canvas.width=192,height=canvas.height=240;
 const view={width,height,right:[96,-96,0,96],down:[48,48,-96*Math.sqrt(1.5),192],near:[1,1,Math.sqrt(2/3)]};
 const angle=(gate-1)*Math.PI/2,b={type,level,x:0,y:-x,starter:!!guild&&starter},mesh=new Mesh();
 const data=isCamp(type,planet,race,period)?campModel(mesh,b,{guild},angle,false):
  heritageModel(mesh,b,{period:Math.max(1,period),planet,race,guild},angle);
 const renderer=canvasModel(canvas);
 renderer.draw(data,view,-1);
 renderer.dispose();
 cache.set(key,canvas);
 return canvas;
}

// The same drawing as an address for <img> and CSS, trimmed to what is drawn.
const addresses=new Map();
export function modelSrc(type,style={}){
 if(typeof document==='undefined'||!document.createElement)return '';
 const key=JSON.stringify([type,style.period??0,style.planet||'',style.race||'']);
 if(addresses.has(key))return addresses.get(key);
 let src='';
 try{
  const from=structureArt(type,style),{width,height}=from,bytes=from.getContext('2d').getImageData(0,0,width,height).data;
  let l=width,r=0,t=height,b=0;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++)if(bytes[(y*width+x)*4+3]>8){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y;}
  if(r>l){const cut=document.createElement('canvas');cut.width=r-l+3;cut.height=b-t+3;cut.getContext('2d').drawImage(from,1-l,1-t);src=cut.toDataURL();}
 }catch{}
 addresses.set(key,src);return src;
}
export const villageStyle=s=>({period:periodIndex(s),planet:s.active,race:s.race});

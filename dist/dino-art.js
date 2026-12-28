// Small still pictures of the same solid models, for panels and the light map.
import {Mesh} from './world-geometry.js';
import {shade} from './model.js';
import {canvasModel} from './model-render.js';
import {dinoMesh,eggMesh} from './dino-mesh.js';
const cache=new Map();
export function dinoArt(stage,{plough=false,robe=false,rider=null,flip=false}={}){
 const key=[stage,plough,robe,flip,rider&&[rider.skin,rider.hair]].join();
 if(cache.has(key))return cache.get(key);
 const canvas=document.createElement('canvas'),width=canvas.width=320,height=canvas.height=320;
 const k={egg:300,baby:225,young:215,adult:rider?178:plough?168:205}[stage];
 const view={width,height,right:[k*.72,-k*.72,0,160],down:[k*.36,k*.36,-k*.92,rider?272:234],near:[1,1,.9]};
 const mesh=new Mesh(65536),part=mesh.part({},0,0,0,flip?-Math.PI*.52:Math.PI*.02);
 if(stage==='egg')eggMesh(part);else dinoMesh(part,stage,{plough,robe,rider});
 const r=canvasModel(canvas);r.draw(shade(mesh.vertices),view,-1);r.dispose();
 cache.set(key,canvas);return canvas;
}

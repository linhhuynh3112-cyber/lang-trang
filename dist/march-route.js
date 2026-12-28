import {key,terrainAt,inVillage} from './world.js';

const open=new Set(['path','plaza']);
export const plazaOf=v=>Object.values(v.buildings).find(b=>b.type==='plaza'&&b.starter)||null;
function clear(v,x,y,h){
 const b=v.buildings[key(x,y)],t=terrainAt(v,x,y);
 return inVillage(v,x,y)&&(!b||open.has(b.type))&&!t.wet&&t.height===h&&!(t.vegetation&&Math.abs(x)+Math.abs(y)>5);
}
// A level ring of open ground around the plaza. Dragons do not climb steps.
export function ring(v){
 const p=plazaOf(v);
 if(!p)return null;
 const h=terrainAt(v,p.x,p.y).height;
 let best=null;
 for(let w=2;w<=4;w++)for(let d=2;d<=4;d++)for(let i=0;i<=w;i++)for(let j=0;j<=d;j++){
  const x0=p.x-i,y0=p.y-j,x1=x0+w,y1=y0+d;
  let ok=true;
  for(let x=x0;x<=x1&&ok;x++)ok=clear(v,x,y0,h)&&clear(v,x,y1,h);
  for(let y=y0+1;y<y1&&ok;y++)ok=clear(v,x0,y,h)&&clear(v,x1,y,h);
  if(!ok)continue;
  const inside=i>0&&i<w&&j>0&&j<d;
  const score=(inside?100:0)-Math.abs(2*(w+d)-10)*4-Math.abs(x0+x1-2*p.x)-Math.abs(y0+y1-2*p.y);
  if(!best||score>best.score)best={x0,x1,y0,y1,score};
 }
 const points=[];
 if(best){
  const {x0,x1,y0,y1}=best,r=.62;
  const corner=(cx,cy,a)=>{for(let i=0;i<=6;i++){const t=a+i*Math.PI/12;points.push([cx+r*Math.cos(t),cy+r*Math.sin(t)]);}};
  corner(x1-r,y1-r,0);corner(x0+r,y1-r,Math.PI/2);corner(x0+r,y0+r,Math.PI);corner(x1-r,y0+r,-Math.PI/2);
 }else for(let i=0;i<32;i++)points.push([p.x+.86*Math.cos(i*Math.PI/16),p.y+.86*Math.sin(i*Math.PI/16)]);
 const steps=[0];
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length];
  steps.push(steps[i]+Math.hypot(b[0]-a[0],b[1]-a[1]));
 }
 const length=steps.at(-1);
 function at(d,side=0){
  d=((d%length)+length)%length;
  let i=0;while(steps[i+1]<=d&&i<points.length-1)i++;
  const a=points[i],b=points[(i+1)%points.length],span=steps[i+1]-steps[i]||1,f=(d-steps[i])/span;
  const dx=(b[0]-a[0])/span,dy=(b[1]-a[1])/span;
  return {x:a[0]+(b[0]-a[0])*f+dy*side,y:a[1]+(b[1]-a[1])*f-dx*side,dx,dy};
 }
 return {length,at,height:h,plaza:p,wide:!!best};
}
// The pole stands beside the plaza on ground nobody has built on.
export function poleSpot(v){
 const p=plazaOf(v);
 if(!p)return null;
 const h=terrainAt(v,p.x,p.y).height;
 for(const [dx,dy] of [[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]]){
  const x=p.x+dx,y=p.y+dy;
  if(!v.buildings[key(x,y)]&&clear(v,x,y,h))return {x,y,b:null};
 }
 return {x:p.x-.34,y:p.y-.34,b:p};
}
const gapFor=(r,n)=>Math.min(1.95,(r.length-.5)/n);
export const speed={show:.62,stroll:.27};
// Leader first. Negative distance walks behind it.
export const places=(r,n,distance)=>Array.from({length:n},(_,i)=>distance-i*gapFor(r,n));
// Neighbours step back from the procession instead of standing inside it.
export function stepAside(people,r,spots,show=false){
 // On the evening itself the square belongs to the troupes. Those already
 // outside the ring stay and watch.
 if(show)return people.filter(p=>Math.min(...spots.map(d=>Math.hypot(p.x-r.at(d).x,p.y-r.at(d).y)))>.8&&Math.hypot(p.x-r.plaza.x,p.y-r.plaza.y)>r.length*.2+.35);
 return people.map(p=>{
  let push=0,from=null;
  for(const d of spots)for(const back of [0,.45,.9]){
   const q=r.at(d-back),far=Math.hypot(p.x-q.x,p.y-q.y),need=.62-far;
   if(need>push){push=need;from=q;}
  }
  if(!from)return p;
  const c=r.plaza,out=Math.hypot(from.x-c.x,from.y-c.y)||1;
  const side=Math.hypot(p.x-c.x,p.y-c.y)>=out?1:-1;
  return {...p,x:p.x+side*push*(from.x-c.x)/out,y:p.y+side*push*(from.y-c.y)/out};
 });
}

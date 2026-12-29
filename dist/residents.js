import {chooseActivity} from './resident-life.js';
import {capacity, directions, inVillage, key, terrainAt} from './world.js';

const openSpace = new Set(['path','bridge','plaza']);
const workTypes = {
 garden:'farmer', greenhouse:'farmer', pond:'farmer',
 library:'pupil', school:'pupil', centre:'pupil'
};

function passable(v,x,y){
 if(!inVillage(v,x,y)) return false;
 const b=v.buildings[key(x,y)];
 if(b) return openSpace.has(b.type);
 const t=terrainAt(v,x,y);
 return !t.wet && !(t.vegetation && Math.abs(x)+Math.abs(y)>5);
}
function canStep(v,a,b){
 const dx=b[0]-a[0];
 for(const [x,y] of [a,b]){
  const cell=v.buildings[key(x,y)];
  if(cell?.type==='bridge' && (cell.direction==='x')!==Boolean(dx)) return false;
 }
 return Math.abs(terrainAt(v,...a).height-terrainAt(v,...b).height)<=1;
}
const exits=[[1,0],[0,1],[-1,0],[0,-1]];
const automatic=[exits[1],exits[0],exits[2],exits[3]];
function doors(v,b){
 if(b.type==='plaza') return [[b.x,b.y]];
 const choices=b.gate===undefined?automatic:[exits[b.gate]];
 return choices.map(([dx,dy])=>[b.x+dx,b.y+dy]).filter(([x,y])=>v.buildings[key(x,y)]?.type!=='bridge'&&passable(v,x,y)&&canStep(v,[b.x,b.y],[x,y]));
}

// The village lays out its streets once for everyone. The farthest house gets a road to the
// square first, which becomes the main street; every other house joins it by the shortest
// spur. Turning, climbing and running beside an existing street all cost extra, so the plan
// stays straight and never doubles up. Rules never depend on it: grass is still walkable.
const plans=new WeakMap();
export function roads(v){
 const sites=Object.values(v.buildings),sig=v.radius+'|'+sites.map(b=>b.type+b.x+','+b.y+':'+(b.gate??'')+(b.direction??'')).join('|'),kept=plans.get(v);
 if(kept?.sig===sig)return kept.net;
 const net=new Map(),link=(a,b)=>{for(const [p,q] of [[a,b],[b,a]]){const k=key(...p);if(!net.has(k))net.set(k,new Map());net.get(k).set(key(...q),q);}};
 plans.set(v,{sig,net});
 // Paving the child has laid is already street.
 for(const b of sites)if(b.type==='path'){
  net.set(key(b.x,b.y),net.get(key(b.x,b.y))??new Map());
  for(const [dx,dy] of exits){const n=v.buildings[key(b.x+dx,b.y+dy)];if(n&&(n.type==='path'||n.type==='plaza'||n.type==='bridge'&&canStep(v,[b.x,b.y],[n.x,n.y])))link([b.x,b.y],[n.x,n.y]);}
 }
 const homes=sites.filter(b=>!openSpace.has(b.type)&&b.type!=='pond'),centre=sites.find(b=>b.type==='plaza'&&b.starter)??sites.find(b=>b.type==='plaza')??homes[0];
 if(!centre)return net;
 const hub=centre.type==='plaza'?[centre.x,centre.y]:doors(v,centre)[0];if(!hub)return net;
 if(!net.has(key(...hub)))net.set(key(...hub),new Map());
 const reach=[0,1].map(i=>[Math.min(...sites.map(b=>i?b.y:b.x))-3,Math.max(...sites.map(b=>i?b.y:b.x))+3]),far=b=>Math.abs(b.x-hub[0])+Math.abs(b.y-hub[1]);
 const squares=sites.filter(b=>b.type==='plaza'&&b!==centre);
 for(const b of [...homes,...squares].sort((a,c)=>far(c)-far(a)||a.x-c.x||a.y-c.y)){
  const ends=doors(v,b).map(p=>key(...p));if(!ends.length)continue;
  const joined=new Set([key(...hub)]),grow=[key(...hub)];for(const k of grow)for(const n of net.get(k)?.keys()??[])if(!joined.has(n)&&passable(v,...n.split(',').map(Number))){joined.add(n);grow.push(n);}
  const queue=frontier(),best=new Map(),prev=new Map(),id=(p,d)=>key(...p)+'/'+d;
  for(const k of joined){const p=k.split(',').map(Number);best.set(id(p,4),0);queue.add([p,4],0);}
  let last=null;
  while(queue.length){
   const {p:[at,dir],cost}=queue.pop(),here=id(at,dir);if(best.get(here)!==cost)continue;
   if(ends.includes(key(...at))){last=here;break;}
   exits.forEach(([dx,dy],d)=>{
    const n=[at[0]+dx,at[1]+dy],nk=key(...n);if(!passable(v,...n)||!canStep(v,at,n)||n.some((c,i)=>c<reach[i][0]||c>reach[i][1]))return;
    const beside=net.has(nk)?0:exits.filter(([a,c])=>{const k=key(n[0]+a,n[1]+c);return k!==key(...at)&&net.has(k);}).length;
    const next=cost+(net.has(nk)?.3:1)+(dir<4&&dir!==d?1.6:0)+beside*1.1+(terrainAt(v,...at).height!==terrainAt(v,...n).height?.8:0);
    if((best.get(id(n,d))??Infinity)<=next)return;best.set(id(n,d),next);prev.set(id(n,d),here);queue.add([n,d],next);
   });
  }
  if(!last)continue;
  const steps=[];for(let k=last;k;k=prev.get(k))steps.push(k.split('/')[0].split(',').map(Number));
  for(let i=1;i<steps.length;i++)link(steps[i-1],steps[i]);
  if(b.type!=='plaza')link(steps[0],[b.x,b.y]);
 }
 return net;
}

// Dijkstra on the pedestrian network. The cost of a paved street is lower
// than grass. Solid buildings, water, and the sides of bridges are barriers.
export function findWalk(v,home,job){
 const from=doors(v,home),to=doors(v,job);
 if(!from.length||!to.length) return [];
 const targets=new Map(to.map((p,i)=>[key(...p),i*.18]));
 return walkTo(v,from,targets);
}

// Binary min-heap, stable for ties so the route does not change on reload.
function frontier(){
 const heap=[];
 let order=0;
 const less=(a,b)=>a.cost<b.cost||a.cost===b.cost&&a.order<b.order;
 return {
  get length(){return heap.length;},
  add(p,cost){
   const entry={p,cost,order:order++};
   let i=heap.length;
   while(i>0){
    const parent=(i-1)>>1;
    if(!less(entry,heap[parent]))break;
    heap[i]=heap[parent];i=parent;
   }
   heap[i]=entry;
  },
  pop(){
   const top=heap[0],last=heap.pop();
   if(heap.length){
    let i=0;
    while(2*i+1<heap.length){
     let child=2*i+1;
     if(child+1<heap.length&&less(heap[child+1],heap[child]))child++;
     if(!less(heap[child],last))break;
     heap[i]=heap[child];i=child;
    }
    heap[i]=last;
   }
   return top;
  }
 };
}
function walkTo(v,starts,targets){
 const queue=frontier(),prev=new Map(),best=new Map(),streets=roads(v);
 starts.forEach((p,i)=>{best.set(key(...p),i*.18);queue.add(p,i*.18);});
 let goal=null,goalCost=Infinity;
 while(queue.length){
  const {p,cost}=queue.pop(),k=key(...p);
  if(cost>goalCost) break;
  if(best.get(k)!==cost) continue;
  if(targets.has(k) && cost+targets.get(k)<goalCost){goal=k;goalCost=cost+targets.get(k);}
  for(const [dx,dy] of directions){
   const n=[p[0]+dx,p[1]+dy],nk=key(...n);
   if(!passable(v,...n)||!canStep(v,p,n)) continue;
   const type=v.buildings[nk]?.type;
   const road=type==='path'||type==='bridge'||streets.get(k)?.has(nk);
   const next=cost+(road ? .45 : 1);
   if((best.get(nk)??Infinity)<=next) continue;
   best.set(nk,next);prev.set(nk,k);queue.add(n,next);
  }
 }
 const path=[];
 while(goal){path.push(goal.split(',').map(Number));goal=prev.get(goal);}
 return path.reverse();
}

// Round turns inside the current walkable tile.
function roundedRoute(points){
 const result=[points[0]];
 for(let i=1;i<points.length-1;i++){
  const a=points[i-1],b=points[i],c=points[i+1];
  const ab=Math.hypot(a[0]-b[0],a[1]-b[1]),bc=Math.hypot(c[0]-b[0],c[1]-b[1]);
  const r=Math.min(.22,ab/3,bc/3);
  if(!r){result.push(b);continue;}
  const before=b.map((n,k)=>n+(a[k]-n)*r/ab),after=b.map((n,k)=>n+(c[k]-n)*r/bc);
  for(let j=0;j<=4;j++){const t=j/4;result.push(b.map((n,k)=>(1-t)**2*before[k]+2*(1-t)*t*n+t*t*after[k]));}
 }
 result.push(points.at(-1));return result;
}
function doorstep(building,p,amount){
 const dx=building.x-p[0],dy=building.y-p[1];
 return [p[0]+dx*amount,p[1]+dy*amount];
}
export function makeResidents(v,race){
 const places=Object.values(v.buildings);
 const homes=places.filter(b=>b.type==='house').slice(0,18);
 const jobs=places.filter(b=>b.type!=='house'&&capacity(b,race)>0).slice(0,50);
 const residents=[],routes=new Map(),workSlots=new Map();
 const route=(home,job)=>{
  const id=key(home.x,home.y)+'/'+key(job.x,job.y);
  if(!routes.has(id))routes.set(id,findWalk(v,home,job));
  return routes.get(id);
 };
 for(let slot=0;slot<5;slot++){
  for(const [h,home] of homes.entries()){
   if(slot>=capacity(home,race)||!jobs.length||residents.length>=38) continue;
   const id=h*5+slot;
   let job,steps;
   for(let k=0;k<jobs.length;k++){
    job=jobs[(slot+h+k)%jobs.length];steps=route(home,job);
    if(steps.length)break;
   }
   if(!steps.length) continue;
   const role=workTypes[job.type]||'trader',lane=((id*7)%13-6)*.017;
   const jobKey=key(job.x,job.y),seat=workSlots.get(jobKey)||0;
   workSlots.set(jobKey,seat+1);
   const dest=steps.at(-1),work=doorstep(job,dest,.30);
   const spread=(seat%3-1)*.24;
   work[0]+=(dest[1]-job.y)*spread;work[1]-=(dest[0]-job.x)*spread;
   if(job.type==='plaza'){
    work[0]+=(1-Math.floor(seat/3)%3)*.29;work[1]+=(seat%3-1)*.29;
   }
   const start=doorstep(home,steps[0],.31),front=steps[0],space=(slot%3-1)*.24;
   start[0]+=(front[1]-home.y)*space;start[1]-=(front[0]-home.x)*space;
   const crossings=[];
   const via=steps.map(([x,y])=>{
    if(v.buildings[key(x,y)]?.type==='bridge'){
     crossings.push({x,y});return [x,y];
    }
    return [x+lane,y-lane];
   });
   const points=roundedRoute([start,...via,work]);
   const lengths=[],total=points.reduce((sum,p,i)=>{
    if(i) sum+=Math.hypot(p[0]-points[i-1][0],p[1]-points[i-1][1]);
    lengths.push(sum);return sum;
   },0);
   if(total<.03)continue;
   const speed=.24+(id*11%9)*.012,pause=!crossings.length&&total>2.2&&id%3===1?1.6:0,travel=total/speed+pause;
   const rest=6+id*3%11,workTime=13+id*7%19,period=2*travel+rest+workTime;
   residents.push({id,role,crossings,home,job,steps,points,lengths,total,speed,rest,travel,pause,workTime,period,offset:((id*.61803398875+.32)%1)*period});
  }
 }
 return residents;
}
// Rejoin a changed pedestrian route from the position already on screen.
export function connectResidents(v,oldWalkers,newWalkers,now,traffic){
 const oldById=new Map(oldWalkers.map(w=>[w.id,w]));
 for(const w of newWalkers){
  const old=oldById.get(w.id);
  if(!old){w.offset=-now;continue;}
  const actual=traffic?.get(w.id);
  if((!old.transfer||now-(actual?.delay||0)>=old.transfer.start+old.transfer.duration)&&old.job.type===w.job.type&&old.points.length===w.points.length&&old.points.every((p,i)=>p[0]===w.points[i][0]&&p[1]===w.points[i][1])){
   w.offset=old.offset-(actual?.delay||0);continue;
  }
  const pose=actual?.pose??poseAt(old,now),start=[Math.round(pose.x),Math.round(pose.y)],door=w.steps[0];
  const cells=passable(v,...start)?walkTo(v,[start],new Map([[key(...door),0]])):[];
  const points=[[pose.x,pose.y],...cells,w.points[0]],lengths=[0];
  for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  const duration=cells.length?lengths.at(-1)/w.speed:1+lengths.at(-1)/w.speed;
  w.transfer={start:now,duration,points,lengths,pose,blocked:!cells.length,covered:!passable(v,...start)};
  w.offset=-now-duration;
 }
}
// Pick a stopping place only when the trip changes. Keep the original
// entrance in the route. At work, spread out along the front of the shop
// or around the hearth. Never cross a wall or a bridge to make room.
function stoppingPlace(v,w,steps,goal,occupied){
 const door=steps.at(-1),[x,y]=door;
 const work=goal==='work',square=work&&w.job.type==='plaza';
 const preferred=work?w.points.at(-1):goal==='home'?w.points[0]:[x+.32,y+.32];
 let best=-Infinity,spot,extra;
 function consider(path,a,b){
  // Prefer separation in both camera diagonals. Once clear, stay close
  // to the original door. Stable candidate order breaks ties on reload.
  let space=1;
  for(const [px,py] of occupied){
   const dx=Math.abs(a-px),dy=Math.abs(b-py);
   if(dx>1.5||dy>1.5)continue;
   space=Math.min(space,(dx-dy)**2+.25*(dx+dy)**2);
  }
  if(space<.0001)return;
  const cost=square?Math.abs(Math.hypot(a-x,b-y)-.85):Math.hypot(a-preferred[0],b-preferred[1]);
  const score=space-.04*cost-.03*path.length;
  if(score>best){best=score;spot=[a,b];extra=path;}
 }
 if(!square)consider([],...preferred);
 // Search only the eight cells circling the site, starting at the
 // assigned entrance. A directed gate confines workers to its frontage.
 const routes=[[]],seen=new Set([key(x,y)]);
 for(const path of routes){
  const cell=path.at(-1)||door;
  for(const dx of [0,-.36,.36])for(const dy of [0,-.36,.36]){
   const a=cell[0]+dx,b=cell[1]+dy;
   if(square&&Math.hypot(a-x,b-y)<.4)continue;
   if(work&&Math.hypot(a-w.job.x,b-w.job.y)>(square?1.52:1.72))continue;
   consider(path,a,b);
  }
  if(!work||best>=.95||path.length>=(w.job.gate===undefined?4:1))continue;
  for(const [dx,dy] of exits){
   const next=[cell[0]+dx,cell[1]+dy],id=key(...next);
   if(seen.has(id)||Math.abs(next[0]-w.job.x)>1||Math.abs(next[1]-w.job.y)>1)continue;
   const tile=v.buildings[id];
   if(tile&&tile.type!=='path'||!passable(v,...next)||!canStep(v,cell,next))continue;
   seen.add(id);
   routes.push([...path,next]);
  }
 }
 // Even a single enclosed doorway can serve more than nine people.
 if(!spot){
  for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++)consider([],x+i*.13,y+j*.13);
 }
 steps.push(...extra);
 return spot;
}

// One trip from the current feet to an assigned door or the nearest reachable
// square. Use the same graph as ordinary walks, including bridge directions.
export function dailyTrip(v,w,from,goal,squares,occupied=[],site){
 const cell=from.map(Math.round);
 if(!passable(v,...cell))return null;
 const door=goal==='home'?w.steps[0]:w.steps.at(-1);
 const targets=goal==='plaza'?squares:goal==='site'?new Map(doors(v,site).map((p,i)=>[key(...p),i*.18])):new Map([[key(...door),0]]);
 if(!targets.size)return null;
 const steps=walkTo(v,[cell],targets);
 if(!steps.length)return null;
 // Nobody needs elbow room behind a closed door.
 const dest=occupied?stoppingPlace(v,w,steps,goal,occupied):w.points[0];
 const via=steps.length===1?[]:steps;
 const points=roundedRoute([from,...via,dest]),lengths=[0];
 for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
 const total=lengths.at(-1),travel=total/w.speed;
 const crossings=steps.filter(p=>v.buildings[key(...p)]?.type==='bridge');
 return {id:w.id,role:w.role,job:w.job,steps,points,lengths,total,travel,crossings,
  pause:0,rest:0,offset:0,period:w.period};
}
export function poseAt(w,seconds){
 const transfer=w.transfer;
 if(transfer&&seconds<transfer.start+transfer.duration){
  const t=Math.max(0,seconds-transfer.start);
  if(transfer.blocked){
   // If construction covers the walker, hide it immediately. Never draw the
   // straight-line fallback through walls or allow it to receive a tap.
   const ratio=Math.max(0,Math.min(1,(t-.5)/(transfer.duration-1)));
   const [x,y]=w.points[0],a=transfer.pose;
   const opacity=t<.5&&!transfer.covered?1-t*2:Math.max(0,1-2*(transfer.duration-t));
   return {...a,x:a.x+(x-a.x)*ratio,y:a.y+(y-a.y)*ratio,time:seconds,walking:false,working:false,opacity};
  }
  const distance=t*w.speed;
  let i=1;
  while(i<transfer.points.length-1&&transfer.lengths[i]<=distance)i++;
  const a=transfer.points[i-1],b=transfer.points[i],dx=b[0]-a[0],dy=b[1]-a[1];
  const ratio=Math.min(1,(distance-transfer.lengths[i-1])/(transfer.lengths[i]-transfer.lengths[i-1]||1));
  return {...transfer.pose,x:a[0]+dx*ratio,y:a[1]+dy*ratio,dx,dy,walking:true,working:false,returning:true,phase:transfer.pose.phase+13.4*distance,time:seconds,opacity:1};
 }
 // A scheduled trip ends at its destination until the next decision.
 const clock=w.plan?Math.max(0,seconds+w.offset):((seconds+w.offset)%w.period+w.period)%w.period;
 const atHome=clock<w.rest,arrived=w.rest+w.travel;
 const working=clock>=arrived && (!!w.plan||clock<arrived+w.workTime);
 const returning=!w.plan&&clock>=arrived+w.workTime;
 const travelling=!atHome&&!working;
 const t=atHome?0:working?w.travel:returning?clock-arrived-w.workTime:clock-w.rest;
 const moveTime=w.travel-(w.pause||0),stopAt=moveTime*(.45+.05*(w.id%3));
 const easing=(time,duration)=>{
  const ramp=Math.min(.7,duration/3);
  const eased=time<ramp?time*time/(2*ramp):time>duration-ramp?duration-ramp-(duration-time)**2/(2*ramp):time-ramp/2;
  return Math.max(0,Math.min(1,eased/(duration-ramp)));
 };
 const paused=travelling&&w.pause>0&&t>=stopAt&&t<stopAt+w.pause;
 let progress;
 if(!moveTime)progress=1;
 else if(!w.pause)progress=easing(t,moveTime);
 else if(t<=stopAt)progress=easing(t,stopAt)*stopAt/moveTime;
 else progress=(stopAt+easing(Math.max(0,t-stopAt-w.pause),moveTime-stopAt)*(moveTime-stopAt))/moveTime;
 const walking=travelling&&!paused;
 const distance=(returning?1-progress:progress)*w.total;
 let i=1;
 while(i<w.lengths.length-1&&distance>w.lengths[i]) i++;
 const [a,b]=[w.points[i-1],w.points[i]],ratio=(distance-w.lengths[i-1])/(w.lengths[i]-w.lengths[i-1]||1);
 const x=a[0]+(b[0]-a[0])*ratio,y=a[1]+(b[1]-a[1])*ratio;
 let dx=(b[0]-a[0])*(returning?-1:1),dy=(b[1]-a[1])*(returning?-1:1);
 const magnitude=Math.hypot(dx,dy)||1;dx/=magnitude;dy/=magnitude;
 if(w.plan?.inside&&working)return {x,y,dx,dy,walking:false,working:false,returning:false,phase:0,time:seconds,
  role:w.role,id:w.id,job:w.job.type,plan:w.plan,activity:w.plan.need,beat:0,opacity:0};
 if(w.plan?.need==='errand'&&working){
  const at=w.plan.site;
  return {x,y,dx:at.x-x||dx,dy:at.y-y||dy,walking:false,working:false,returning:false,phase:0,time:seconds,
   role:w.role,id:w.id,job:w.job.type,plan:w.plan,errand:true,activity:'pack',beat:((clock-arrived)/4)%1};
 }
 if(w.plan&&working&&w.plan.need!=='work'){
  return {x,y,dx:w.id%2?-1:1,dy:.4,walking:false,working:false,returning:false,
   phase:0,time:seconds,role:w.role,id:w.id,job:w.job.type,plan:w.plan,
   activity:w.plan.need,beat:((clock-arrived)/4)%1};
 }
 if(working&&w.job.type!=='plaza'){dx=w.job.x-x;dy=w.job.y-y;}
 if(working&&w.job.type==='plaza'){dx=w.id%2?-1:1;dy=-dx*.4;}
 const life=paused?{activity:'look',beat:(t-stopAt)/w.pause}:!walking&&w.id>=0?chooseActivity(w.job.type,working,w.id,working?clock-arrived:clock,Math.floor((seconds+w.offset)/w.period)):{};
 return {...life,plan:w.plan,errand:w.plan?.need==='errand',x,y,dx,dy,walking,working,returning,phase:(returning?w.total-distance:distance)*(12+w.id%4*.6)+w.id,time:seconds,role:w.role,id:w.id,job:w.job.type};
}

// Economic activity uses the same bridge directions, slopes and entrances as pedestrians.
export const connectedWorkplaces=v=>connectedSites(v,true);
export const connectedHomes=v=>connectedSites(v,false);
function connectedSites(v,fromHomes){
 const sites=Object.values(v.buildings),waiting=new Map(),queue=[],visited=new Set(),open=new Set();
 const add=p=>{const id=key(...p);if(!visited.has(id)){visited.add(id);queue.push(p);}};
 for(const b of sites){
  const id=key(b.x,b.y),entrances=doors(v,b);
  if(b.type==='path'||b.type==='bridge')continue;
  if((b.type==='house')===fromHomes){
   if(entrances.length){open.add(id);entrances.forEach(add);}
   continue;
  }
  for(const p of entrances){
   const d=key(...p);if(!waiting.has(d))waiting.set(d,[]);waiting.get(d).push(id);
  }
 }
 for(let i=0;i<queue.length&&waiting.size;i++){
  const p=queue[i],d=key(...p);
  for(const id of waiting.get(d)||[])open.add(id);
  waiting.delete(d);
  for(const [dx,dy] of directions){
   const n=[p[0]+dx,p[1]+dy];
   if(!visited.has(key(...n))&&passable(v,...n)&&canStep(v,p,n))add(n);
  }
 }
 return open;
}

// A guided visit uses the same doors, terrain and rounded turns as everyday walks.
export function workVisit(v,building,walkers,race){
 const places=Object.values(v.buildings);
 if(['path','bridge'].includes(building.type)){
  const crossing=walkers.find(w=>w.id>=0&&w.steps?.some(([x,y])=>x===building.x&&y===building.y));
  return crossing?{...crossing,transfer:null,rest:0,offset:0}:null;
 }
 const fromHome=building.type==='house';
 const candidates=places.filter(b=>fromHome?b.type!=='house'&&capacity(b,race)>0:b.type==='house');
 const distance=b=>Math.abs(b.x-building.x)+Math.abs(b.y-building.y);
 candidates.sort((a,b)=>distance(a)-distance(b));
 for(const b of candidates){
  const home=fromHome?building:b,job=fromHome?b:building,steps=findWalk(v,home,job);
  if(!steps.length)continue;
  const points=roundedRoute([doorstep(home,steps[0],.28),...steps,doorstep(job,steps.at(-1),.28)]);
  const lengths=[0];
  for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]));
  const total=lengths.at(-1),travel=Math.max(.5,total/.48);
  return {id:120,home,job,steps,points,lengths,total,role:workTypes[job.type]||'trader',travel,rest:0,pause:0,workTime:9,period:travel*2+9,offset:0};
 }
 return null;
}

// A bridge is one pedestrian wide. Reserve the approaches too, so the next
// walker waits on the bank, and pause only that walker's local route clock.
function crossingAt(v,p){
 const x=Math.round(p.x),y=Math.round(p.y);
 for(const [a,b] of [[x,y],[x+Math.sign(p.x-x),y],[x,y+Math.sign(p.y-y)]]){
  const bridge=v.buildings[key(a,b)];
  if(bridge?.type!=='bridge')continue;
  const horizontal=bridge.direction==='x';
  const along=horizontal?p.x-a:p.y-b,across=horizontal?p.y-b:p.x-a;
  if(Math.abs(along)<.72&&Math.abs(across)<.14)return key(a,b);
 }
 return null;
}

export function pedestrianFrame(walkers,seconds,v,traffic,obstacles=[]){
 const owners=new Map(),actors=[];
 const entries=walkers.map(w=>{
  const old=traffic.get(w.id);
  const delay=old?.delay||0;
  const pose=poseAt(w,seconds-delay);
  const crossing=pose.walking&&(w.crossings?.length||w.transfer)?crossingAt(v,pose):null;
  if(crossing&&old?.crossing===crossing)owners.set(crossing,w.id);
  return {w,old,delay,pose,crossing,waiting:old?.waiting??seconds};
 });
 // Preserve array order for drawing, while assigning free decks in arrival order.
 for(const entry of entries.filter(e=>e.crossing).sort((a,b)=>a.waiting-b.waiting||a.w.id-b.w.id)){
  const {crossing,old,w}=entry;
  if(!owners.has(crossing))owners.set(crossing,w.id);
  if(owners.get(crossing)===w.id)continue;
  if(old){
   entry.delay+=Math.max(0,seconds-old.seconds);
  }else{
   // A scene may open halfway through two opposing trips.
   for(let i=0;i<100&&crossingAt(v,poseAt(w,seconds-entry.delay));i++)entry.delay+=.1;
  }
  entry.pose={...poseAt(w,seconds-entry.delay),walking:false,activity:'look',beat:0,waiting:true};
  entry.crossing=null;
 }
 for(const entry of entries)actors.push(entry.pose);
 passingLanes(actors,v,traffic,seconds,obstacles);
 for(const {w,pose,delay,crossing,waiting} of entries){
  traffic.set(w.id,{seconds,delay,crossing,waiting:pose.waiting?waiting:null,pose:{...pose}});
 }
 return actors;
}

// Relax nearby foot positions in isometric screen space. Keep corrections
// inside each actor's walkable tile, including on turns next to solid walls.
export function passingLanes(actors,world,traffic,seconds,obstacles=[]){
 const bodies=[];
 for(const p of actors){
  if(p.id>=120||p.opacity===0)continue;
  const old=traffic?.get(p.id);
  const dt=old?Math.max(0,Math.min(.1,seconds-old.seconds)):0;
  const x=Math.round(p.x),y=Math.round(p.y);
  const fixed=world.buildings[key(x,y)]?.type==='bridge'||(traffic&&crossingAt(world,p));
  const body={p,old,dt,x,y,bx:p.x,by:p.y,fixed};
  bodies.push(body);
  if(old&&!fixed&&old.pose.opacity!==0){
   const keep=Math.exp(-dt*5);
   p.x+=(old.pose.x-old.pose.baseX)*keep;
   p.y+=(old.pose.y-old.pose.baseY)*keep;
  }
 }
 // Guides and the story cart keep their scripted interaction points.
 const movingCount=bodies.length;
 for(const p of obstacles)bodies.push({p,fixed:true});
 for(let pass=0;pass<3;pass++){
  for(let i=0;i<bodies.length;i++){
   const a=bodies[i];
   for(let j=i+1;j<bodies.length;j++){
    const b=bodies[j];
    const dx=a.p.x-b.p.x,dy=a.p.y-b.p.y;
    if(Math.abs(dx)>.43||Math.abs(dy)>.43||a.fixed&&b.fixed)continue;
    const gap=Math.hypot(dx-dy,(dx+dy)*.5);
    if(gap>=.34)continue;
    // Break perfect ties consistently, including two people on one doorstep.
    const sign=a.p.id<b.p.id?1:-1;
    const amount=(.34-gap)*.52;
    let ox=amount*(gap>.001?dx/gap:sign*.5),oy=amount*(gap>.001?dy/gap:-sign*.5);
    // A straight approach to a stationary worker needs a lateral nudge.
    // Pure radial repulsion otherwise pushes both along the same line.
    if(!a.fixed&&!b.fixed&&a.p.walking!==b.p.walking){
     const walker=a.p.walking?a.p:b.p;
     const side=dy*walker.dx-dx*walker.dy;
     if(Math.abs(side)<.09){
      const nudge=(Math.sign(side)||sign)*amount;
      ox-=walker.dy*nudge;
      oy+=walker.dx*nudge;
     }
    }
    if(!a.fixed){a.p.x+=ox;a.p.y+=oy;}
    if(!b.fixed){b.p.x-=ox;b.p.y-=oy;}
   }
  }
 }
 bodies.length=movingCount;
 for(const {p,old,dt,x,y,bx,by,fixed} of bodies){
  if(traffic){p.baseX=bx;p.baseY=by;}
  if(!fixed){
   // Taper the displacement as the feet approach the next tile.
   const margin=Math.max(0,.5-Math.max(Math.abs(bx-x),Math.abs(by-y)));
   let limit=Math.min(.26,margin*.94);
   // Fade steering on each bank before the planks. A waiting walker must
   // never be pushed onto a deck that another walker has reserved.
   if(world.buildings[key(x+Math.sign(bx-x),y)]?.type==='bridge')
    limit=Math.min(limit,Math.max(0,.28-Math.abs(bx-x)));
   if(world.buildings[key(x,y+Math.sign(by-y))]?.type==='bridge')
    limit=Math.min(limit,Math.max(0,.28-Math.abs(by-y)));
   const factor=Math.min(1,limit/(Math.hypot(p.x-bx,p.y-by)||1));
   p.x=bx+(p.x-bx)*factor;p.y=by+(p.y-by)*factor;
  }
  if(!old||old.pose.opacity===0||p.opacity===0)continue;
  const last=old.pose;
  const dx=p.x-last.x,dy=p.y-last.y;
  const distance=Math.hypot(dx,dy);
  const step=Math.min(1,dt*.78/(distance||1));
  p.x=last.x+dx*step;p.y=last.y+dy*step;
  if(p.walking&&distance>.00001){
   p.dx=dx/distance;p.dy=dy/distance;
  }
 }
}

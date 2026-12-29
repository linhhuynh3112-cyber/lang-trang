import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,key} from '../dist/world.js';
import {makeResidents} from '../dist/residents.js';
import {dayFrame,describeDay} from '../dist/resident-routines.js';
import {activityNames,meetNeighbours} from '../dist/resident-life.js';
import {eraActivity} from '../dist/period-life.js';
import {crowdLimit,shifts,gather,errandStop} from '../dist/village-shifts.js';
import {motions,posture} from '../dist/work-mesh.js';
import {actorMesh} from '../dist/world-actors.js';
import {Mesh,stature} from '../dist/world-geometry.js';
import {forecast} from '../dist/village-economy.js';
import {makeVillage,TERRAINS,terrainAt} from '../dist/world.js';
import {addMayor} from '../dist/mayor-map.js';

function busy(){
 const s=newGame('earth','valley','human','female',82),v=s.worlds.earth;
 for(const x of [-4,-3,-1,0,1])v.buildings[key(x,2)]={type:'house',x,y:2,level:2};
 return {s,v,walkers:makeResidents(v,'human')};
}
const run=(v,w,t,d,traffic=new Map())=>dayFrame(w,t,v,traffic,[],{sky:'sun',reduce:false,...d});
const seen=a=>a.filter(p=>p.id>=0&&p.opacity!==0);

test('làng đông chỉ có một phần ra ngoài, làng nhỏ giữ đủ mọi người, dân số và sản lượng không đổi',()=>{
 const {s,v,walkers}=busy(),before=structuredClone(s),made=forecast(s);
 assert.equal(walkers.length,31);
 for(const [hour,sky,n] of [[0,'sun',16],[1,'sun',16],[2,'wind',16],[2,'rain',9],[0,'snow',9],[3,'night',4]]){
  walkers.forEach(w=>delete w.daily);
  const all=run(v,walkers,0,{hour,second:10,sky});
  assert.equal(all.length,31);assert.equal(seen(all).length,n,sky);
 }
 for(let n=1;n<=8;n++)assert.equal(crowdLimit(n,0,'rain'),n);
 assert.deepEqual(s,before);assert.deepEqual(forecast(s),made);
});
test('mỗi nơi làm tối đa ba người, đổi ca từng nhóm nhỏ và ai cũng tới lượt',()=>{
 const {walkers}=busy(),met=new Set();let last;
 for(let hour=0;hour<3;hour++)for(let second=0;second<300;second+=5){
  const out=shifts(walkers,hour,second,'sun'),at={};
  for(const w of walkers)if(out.get(w.id)==='work'){const k=key(w.job.x,w.job.y);at[k]=(at[k]||0)+1;assert.ok(at[k]<=(w.job.type==='plaza'?2:3));}
  const names=[...out.keys()];names.forEach(id=>met.add(id));
  if(last&&second)assert.ok(names.filter(id=>!last.has(id)).length<=4);
  last=new Set(names);
  assert.ok([...out.values()].filter(k=>k==='errand').length>=4);
 }
 assert.equal(met.size,walkers.length);
});
test('người gánh hàng đi lại giữa các nơi, người trong nhà không chắn đường và không bắt chuyện',()=>{
 const {v,walkers}=busy(),traffic=new Map(),stops=new Set();let walked=0,frames=0;
 for(let i=0;i<30*130;i++){
  const t=i/30,a=run(v,walkers,t,{hour:0,second:Math.floor(t)},traffic);
  for(const p of a)if(p.errand){frames++;if(p.walking)walked++;else stops.add(p.id+':'+p.plan.site.x+','+p.plan.site.y);}
  if(i%60===0){
   const inside=a.filter(p=>p.opacity===0);
   meetNeighbours(a);gather(a,t);
   for(const p of inside){assert.notEqual(p.activity,'chat');assert.match(describeDay(p,'Vườn').action,/trong nhà/);}
  }
 }
 assert.ok(walked/frames>.3,walked/frames);assert.ok(stops.size>6);
 for(const w of walkers)for(let s=0;s<300;s+=30)assert.ok(errandStop(v,w,s).name);
});
test('không ai hiện ra hoặc nhảy chỗ giữa đường khi đổi ca',()=>{
 const {v,walkers}=busy(),traffic=new Map();let last;
 for(let i=0;i<20*290;i++){
  const t=i/20,a=run(v,walkers,t,{hour:0,second:Math.floor(t)},traffic);
  if(last)a.forEach((p,j)=>{
   const q=last[j];
   if(p.opacity!==0&&q.opacity!==0)assert.ok(Math.hypot(p.x-q.x,p.y-q.y)<=.08);
   if((p.opacity===0)!==(q.opacity===0)){
    const [x,y]=walkers[j].points[0];
    assert.ok(Math.hypot(p.x-x,p.y-y)<.35,'đi qua cửa nhà mình');
   }
  });
  last=a;
 }
});
test('đá cầu quay mặt vào nhau, bữa cơm chung một mâm',()=>{
 const base={walking:false,job:'plaza',time:0};
 const a={...base,id:1,x:0,y:0,activity:'shuttle'},b={...base,id:2,x:1,y:0,activity:'shuttle'},c={...base,id:3,x:5,y:5,activity:'shuttle'};
 gather([a,b,c],.4);
 assert.deepEqual([a.dx,b.dx],[1,-1]);assert.ok(a.flight&&!b.flight&&c.flight);
 const table=[[0,0],[.8,0],[.4,.7]].map(([x,y],i)=>({...base,id:10+i,x,y,activity:'meal'}));
 gather(table,1);
 assert.equal(table.filter(p=>p.host).length,1);
 for(const p of table)assert.ok(p.dx*(.4-p.x)+p.dy*(.233-p.y)>0);
});
test('mọi hoạt động có dáng 3D riêng, cử động theo giờ và đứng yên khi giảm chuyển động',()=>{
 for(const id of Object.keys(activityNames))if(id!=='sleep')assert.ok(motions[id],id);
 for(let era=0;era<8;era++)for(const role of ['pupil','farmer','trader'])assert.ok(motions[eraActivity(era,role)]);
 const s={v:{planet:'earth'},race:'human',period:0,reduce:false,yaw:0,weather:{sky:'sun'}},shapes=new Set();
 const draw=(activity,time,extra={})=>{const m=new Mesh();actorMesh(m,{...s,...extra},{id:3,x:0,y:0,dx:1,dy:0,role:'trader',activity,working:true,walking:false},0,time,false);return m;};
 for(const [activity,kind] of Object.entries(motions)){
  for(let t=0;t<9;t+=.23){
   const p=posture(kind,t,{id:3});
   assert.ok(p.hands.flat().every(Number.isFinite)&&p.hands.every(([y,z])=>z>.05&&z<.75&&Math.abs(y)<.4),kind);
  }
  const m=draw(activity,1);assert.ok(m.vertices.every(Number.isFinite));shapes.add(m.vertices.join());
  assert.notDeepEqual([...m.vertices],[...draw(activity,1.6).vertices],kind);
  assert.deepEqual([...draw(activity,1,{reduce:true}).vertices],[...draw(activity,5,{reduce:true}).vertices],kind);
 }
 assert.ok(shapes.size>=16);
});
test('mưa thì người đang làm đội nón, chỉ người đi đường che ô',()=>{
 const s={v:{planet:'earth'},race:'human',period:0,reduce:true,yaw:0};
 const top=(walking,sky)=>{const m=new Mesh();actorMesh(m,{...s,weather:{sky}},{id:3,x:0,y:0,dx:1,dy:0,role:'trader',activity:'pack',walking},0,1,false);let z=0;for(let i=2;i<m.used;i+=7)z=Math.max(z,m.vertices[i]);return z;};
 assert.ok(top(true,'rain')>1.1*stature);assert.ok(top(false,'rain')<1.05*stature);assert.ok(top(false,'sun')<.95*stature);
});
test('ba trợ lý mỗi người một góc, tránh bếp lửa, ruộng, cửa nhà và nước ở mọi địa hình',async()=>{
 globalThis.Image??=class{};globalThis.document??={baseURI:'http://x/'};
 const {mapGuides}=await import('../dist/guide-map.js');
 for(const terrain of Object.keys(TERRAINS))for(let seed=1;seed<40;seed++){
  const v=makeVillage('earth',terrain,seed);
  for(const x of [-4,-3,-1,0,1])v.buildings[key(x,2)]={type:'house',x,y:2,level:2};
  const list=mapGuides(v,'human'),cells=list.map(g=>[Math.round(g.x),Math.round(g.y)]);
  assert.equal(list.length,3);assert.deepEqual(list.map(g=>g.guide),[0,1,2]);
  cells.forEach(([x,y],i)=>{
   assert.ok(!terrainAt(v,x,y).wet&&!v.buildings[key(x,y)]);
   assert.ok(Math.hypot(x+1,y)>=2);
   for(const [a,b] of cells.slice(0,i))assert.ok(Math.hypot(a-x,b-y)>=3);
  });
 }
 // Every dry lawn is taken: they fall back to the lanes instead of vanishing.
 const full=makeVillage('earth','valley',82);
 for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++)full.buildings[key(x,y)]??={type:(x+y)%2?'path':'house',x,y,level:1};
 assert.equal(mapGuides(full,'human').length,3);
});
test('trợ lý nấu bếp, cầm thư, gảy đàn; thị trưởng đi con đường dài nhất ngoài sân chung',()=>{
 const s={v:{planet:'earth'},race:'human',period:0,reduce:false,yaw:0,weather:{sky:'sun'}},shapes=new Set();
 for(const guide of [0,1,2]){
  const draw=t=>{const m=new Mesh();actorMesh(m,s,{guide,id:-1-guide,x:0,y:0},0,t,false);assert.ok(m.vertices.every(Number.isFinite));return m.vertices.join();};
  assert.notEqual(draw(1),draw(1.7));shapes.add(draw(1));
 }
 assert.equal(shapes.size,3);
 const {walkers}=busy(),far=Math.max(...walkers.filter(w=>w.job.type!=='plaza').map(w=>w.total));
 addMayor(walkers);assert.equal(walkers.at(-1).total,far);assert.notEqual(walkers.at(-1).job.type,'plaza');
});

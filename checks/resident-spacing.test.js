import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,key,terrainAt} from '../dist/world.js';
import {dayFrame} from '../dist/resident-routines.js';
import {makeResidents,dailyTrip} from '../dist/residents.js';
import {addMayor} from '../dist/mayor-map.js';
import {forecast} from '../dist/village-economy.js';

function village(extra){
 const s=newGame('earth','valley','human','female',82);
 if(extra)s.counts.math=17;
 for(const x of extra===5?[-4,-3,-1,0,1]:extra===6?[-4,-3,-2,-1,0,1]:[]){
  s.worlds.earth.buildings[key(x,2)]={type:'house',x,y:2,level:2};
 }
 return s;
}
const guides=[{id:-1,x:-1.92,y:-.88},{id:-2,x:1.08,y:.12},{id:-3,x:-.92,y:1.12}];
const gap=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);

test('LT-018 · separate hearth workers and keep distinct work stops across shifts and reloads',()=>{
 for(const extra of [0,5,6]){
  const s=village(extra),v=s.worlds.earth,before=structuredClone(s),production=forecast(s);
  for(const sky of ['sun','rain']){
   const morning={hour:sky==='sun'?0:2,second:0,sky,reduce:false};
   const workers=makeResidents(v,s.race),traffic=new Map();
   addMayor(workers);
   const assignments=structuredClone(workers.map(w=>[w.id,w.job,w.home,w.steps]));
   const frame=(t,day)=>dayFrame(workers,t,v,traffic,guides,day).filter(p=>p.id>=0);
   const first=frame(0,morning);
   // The sixth house blocks the exit of another home in the stress fixture.
   assert.equal(first.length,extra?31:6);
   const stops=workers.slice(0,-1).filter(w=>!w.daily.plan.inside).map(w=>w.daily.points.at(-1).join(','));
   assert.equal(new Set(stops).size,stops.length);
   const restored=makeResidents(structuredClone(v),s.race);
   addMayor(restored);
   const reload=dayFrame(restored,4,v,new Map(),guides,{...morning,reduce:true});
   // Couriers may be nudged aside at a shared door. Everyone else is exact.
   reload.slice(0,-1).forEach((p,i)=>assert.ok(gap(p,first[i])<=(p.errand?.1:0)));
   let last=first;
   for(let i=1;i<=1200;i++){
    const t=i/10,day={...morning,hour:t<60?morning.hour:1,second:Math.floor(t%60)};
    const now=frame(t,day);
    const [hearth,other]=[2,6].map(id=>now.find(p=>p.id===id));
    if(!extra&&t<60&&hearth.working&&other.working)assert.ok(gap(hearth,other)>.75);
    for(let j=0;j<now.length;j++){
     const p=now[j],x=Math.round(p.x),y=Math.round(p.y),tile=v.buildings[key(x,y)];
     // Stepping through a door is not a visible jump.
     if(p.opacity!==0&&last[j].opacity!==0)assert.ok(gap(p,last[j])<=.079);
     assert.ok(tile?['plaza','path'].includes(tile.type):!terrainAt(v,x,y).wet);
     if(p.opacity===0)continue;
     for(let k=0;k<j;k++){
      if(now[k].opacity===0)continue;
      const distance=gap(p,now[k]);
      if(p.working&&now[k].working)assert.ok(distance>.3);
      if(!extra)assert.ok(distance>.2);
     }
    }
    last=now;
   }
   assert.deepEqual(workers.map(w=>[w.id,w.job,w.home,w.steps]),assignments);
  }
  assert.deepEqual(s,before);
  assert.deepEqual(forecast(s),production);
 }
});

test('LT-018 · an enclosed entrance cannot spill onto a bridge, house or water',()=>{
 const v=village(0).worlds.earth,w=makeResidents(v,'human')[0];
 const [x,y]=w.steps.at(-1);
 v.buildings[key(x-1,y)]={type:'bridge',direction:'x',x:x-1,y};
 v.buildings[key(x+1,y)]={type:'house',x:x+1,y};
 const taken=[];
 for(let i=0;i<16;i++){
  const trip=dailyTrip(v,w,[x,y],'work',null,taken);
  assert.deepEqual(trip.steps,[[x,y]]);
  const spot=trip.points.at(-1);
  assert.deepEqual(spot.map(Math.round),[x,y]);
  assert.ok(!taken.some(([a,b])=>spot[0]===a&&spot[1]===b));
  taken.push(spot);
 }
});

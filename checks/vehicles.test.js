import test from 'node:test';
import assert from 'node:assert/strict';
import {makeVillage,PLANETS,TERRAINS,key,terrainAt} from '../dist/world.js';
import {vehicles,fleetFor,travelIn,makeFleet,driveFleet,laneLoop,alongLoop,streetRuns} from '../dist/vehicles.js';
import {vehicleMesh} from '../dist/vehicle-mesh.js';
import {Mesh} from '../dist/world-geometry.js';

test('Mỗi thời kỳ, mỗi hành tinh có phương tiện riêng, có lời giải thích',()=>{
 for(const planet of Object.keys(PLANETS))for(let period=0;period<8;period++){const f=fleetFor(planet,period);for(const k of [...f.road,...f.air,f.water])assert.ok(vehicles[k].name&&vehicles[k].fact.length>30,k);assert.ok(f.road.length);}
 assert.ok(travelIn('earth',5).includes('Xe đạp'));assert.ok(!travelIn('earth',4).includes('Xe hơi'));assert.notDeepEqual(fleetFor('moon',3).road,fleetFor('mars',3).road);
 const used=new Set();for(const planet of Object.keys(PLANETS))for(let p=0;p<8;p++){const f=fleetFor(planet,p);[...f.road,...f.air,f.water].forEach(k=>used.add(k));}assert.deepEqual(Object.keys(vehicles).filter(k=>!used.has(k)),[]);
});
test('Xe chỉ chạy trên đường bằng, không vào nhà, sân hay bậc; thuyền chỉ ở dưới nước',()=>{
 for(const planet of Object.keys(PLANETS))for(const terrain of Object.keys(TERRAINS))for(const seed of [5,82]){
  const v=makeVillage(planet,terrain,seed),raw=JSON.stringify(v),fleet=makeFleet(v,5);assert.ok(fleet.length<=6);
  for(let i=0;i<900;i++){driveFleet(fleet,.1);for(const c of fleet){const kind=vehicles[c.kind],x=Math.round(c.x),y=Math.round(c.y);assert.ok(Number.isFinite(c.x+c.y+c.dx+c.dy));if(kind.air)continue;assert.equal(terrainAt(v,x,y).wet,!!kind.water,c.kind);const b=v.buildings[key(x,y)];assert.ok(!b||b.type==='path',c.kind+' '+b?.type);}}
  assert.equal(JSON.stringify(v),raw);
  for(const run of streetRuns(v))assert.equal(new Set(run.map(([x,y])=>terrainAt(v,x,y).height)).size,1);
 }
});
test('Xe đi bên phải, vòng khép kín, và dừng cho người qua rồi mới đi tiếp',()=>{
 const loop=laneLoop([[0,0],[1,0],[2,0],[3,0]],.125);const p=alongLoop(loop,1.2);assert.ok(p.dx>.99&&p.y>.1&&p.y<.15);
 const a=alongLoop(loop,loop.total-1e-6),b=alongLoop(loop,0);assert.ok(Math.hypot(a.x-b.x,a.y-b.y)<.001);
 const car={kind:'oto',loop,at:.5,wait:0,roll:0,...alongLoop(loop,.5)},person={x:car.x+.5,y:car.y};
 for(let i=0;i<10;i++)driveFleet([car],.1,[person]);const near=person.x-car.x;assert.ok(near>.25,near);
 for(let i=0;i<60;i++)driveFleet([car],.1,[person]);assert.ok(car.x>person.x);
});
test('Mọi xe dựng được hình, bánh quay theo quãng đường',()=>{
 for(const kind of Object.keys(vehicles))for(const mayor of [false,true]){const m=new Mesh();vehicleMesh(m.part({},0,0,0),{kind,roll:.3,mayor},1.3);assert.ok(m.used>21*20&&m.used<21*1500,kind+' '+m.used/21);assert.ok(m.vertices.every(Number.isFinite),kind);
  for(let i=0;i<m.used;i+=7)assert.ok(Math.abs(m.buffer[i])<.36&&Math.abs(m.buffer[i+1])<.85,kind);}
 const at=roll=>{const m=new Mesh();vehicleMesh(m.part({},0,0,0),{kind:'dap',roll},0);return m.vertices.slice();};assert.notDeepEqual(at(0),at(.1));
});

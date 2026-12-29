import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,makeVillage,TERRAINS,key,terrainAt} from '../dist/world.js';
import {roads,findWalk,makeResidents} from '../dist/residents.js';
const town=(terrain='valley',seed=82)=>{const v=makeVillage('earth',terrain,seed),types=['house','school','market','library','garden','workshop'];let i=0;
 for(const [x,y] of [[2,1],[2,-3],[-3,3],[-4,-1],[0,3],[3,3],[-2,3],[4,-1],[-1,4],[1,-4]])if(!v.buildings[key(x,y)]&&!terrainAt(v,x,y).wet)v.buildings[key(x,y)]={type:types[i++%6],x,y,level:1,starter:false};return v;};
const turns=net=>[...net].filter(([,n])=>n.size===2).filter(([,n])=>{const [a,b]=[...n.values()];return a[0]!==b[0]&&a[1]!==b[1];}).length;

test('Every reachable building stands on one connected street plan, the same after a reload',()=>{
 for(const terrain of Object.keys(TERRAINS))for(const seed of [3,82,137]){
  const v=town(terrain,seed),net=roads(v),seen=new Set(['-1,0']),queue=['-1,0'];
  for(const k of queue)for(const n of net.get(k)?.keys()??[])if(!seen.has(n)){seen.add(n);queue.push(n);}
  const plaza=v.buildings['-1,0'];
  for(const b of Object.values(v.buildings))if(!['path','pond','bridge','plaza'].includes(b.type)&&findWalk(v,b,plaza).length)assert.ok(seen.has(key(b.x,b.y)),terrain+seed+b.type+key(b.x,b.y));
  assert.deepEqual([...roads(structuredClone(v)).keys()],[...net.keys()]);
 }
});
test('Streets do not double up and residents keep to them',()=>{
 for(const terrain of Object.keys(TERRAINS)){
  const v=town(terrain),net=roads(v),open=k=>net.has(k)&&(!v.buildings[k]||v.buildings[k].type==='path');let blocks=0;
  for(const k of net.keys()){const [x,y]=k.split(',').map(Number);if([[0,0],[1,0],[0,1],[1,1]].every(([a,b])=>open(key(x+a,y+b))))blocks++;}
  // Terraces leave few ways up, so two walks may touch there.
  assert.ok(blocks<=(terrain==='plateau'?2:1),terrain+' có '+blocks+' chỗ đường dày');assert.ok(turns(net)<=net.size*.3,terrain+' '+turns(net)+'/'+net.size);
  let on=0,all=0;for(const w of makeResidents(v,'human'))for(const p of w.steps){all++;if(net.has(key(...p)))on++;}
  assert.ok(on/all>.85,terrain+' '+on/all);
 }
});
test('A new building joins the plan without touching the save',()=>{
 const s=newGame('earth','valley','human','female',82),v=s.worlds.earth,before=JSON.stringify(v);roads(v);assert.equal(JSON.stringify(v),before);
 v.buildings['3,-3']={type:'house',x:3,y:-3,level:1,starter:false};assert.ok(roads(v).has('3,-3'));
});

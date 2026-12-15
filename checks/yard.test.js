import test from 'node:test';
import assert from 'node:assert/strict';
import {initialTrip,cartMove,trip,validTrip} from '../dist/cart-journey.js';
import {cartPanel} from '../dist/cart-view.js';
import {newGame} from '../dist/world.js';
function garden(task,pieces){
 const s=newGame('earth','valley','human','female',82);
 s.worlds.earth.cartTrip={...initialTrip(),stage:'arrived',delivered:true,dish:0,task,pieces};
 return s;
}
const move=(s,op,value='')=>cartMove(s,'earth',trip(s).rev,op,String(value));
for(const task of ['water','portions']){
 const extra=task==='water'?0:1;
 test(task+' · remove one from either order and reject stale input',()=>{
  for(const order of [[0,0,0,1,1,1],[1,1,1,0,0,0],[0,1,1,0,0,1]]){
   const s=garden(task,order.slice()),rev=trip(s).rev;
   const expected=order.slice();
   expected.splice(order.lastIndexOf(extra),1);
   assert.equal(move(s,'take',extra),'');
   assert.ok(cartMove(s,'earth',rev,'take',String(extra)));
   assert.deepEqual(trip(s).pieces,expected);
   assert.ok(validTrip(trip(s)));
   move(s,'check');
   assert.deepEqual(trip(s).done,[task]);
  }
 });
 test(task+' · transfer reverses a mismatch without new stock',()=>{
  const s=garden(task,[extra,extra,extra,1-extra,1-extra]);
  const {wallet,supplies}=structuredClone(s);
  move(s,'check');assert.equal(trip(s).task,task);
  move(s,'transfer',extra);
  assert.equal(trip(s).pieces.length,5);
  move(s,'check');
  assert.deepEqual(trip(s).done,[task]);
  assert.deepEqual(s.wallet,wallet);assert.deepEqual(s.supplies,supplies);
 });
 test(task+' · empty and full limits, labelled controls',()=>{
  const s=garden(task,[]);
  for(const op of ['take','transfer'])for(const value of ['0','1','2',''])assert.ok(move(s,op,value));
  assert.equal(trip(s).rev,0);
  for(let i=0;i<12;i++)move(s,'piece',0);
  assert.ok(move(s,'piece',1));
  assert.equal(trip(s).pieces.length,12);
  const labels=[...cartPanel(s).body.matchAll(/aria-label="([^"]*)"/g)].map(m=>m[1]);
  for(const i of [1,2])assert.equal(labels.filter(x=>x.includes(' · '+(task==='water'?'Luống ':'Bàn ')+i+',')).length,2);
  assert.ok(validTrip(trip(s)));
 });
}
test('targeted controls do not edit other tasks',()=>{
 const s=garden('shelf',[1]);
 for(const op of ['take','transfer'])assert.ok(move(s,op,0));
 assert.deepEqual(trip(s).pieces,[1]);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {cartMove,trip,dishes} from '../dist/cart-journey.js';
import {cartPanel} from '../dist/cart-view.js';
import {mealPose} from '../dist/meal-scene.js';
import {encodeSave,usable} from '../dist/store.js';

const move=(s,op,arg='')=>assert.equal(cartMove(s,'earth',trip(s).rev,op,arg),'');
function balance(s){
 const {kg}=trip(s).balance.at(-1);
 kg.forEach((v,i)=>move(s,'place',i+','+(v===Math.max(...kg)?-1:1)));
}
function journey(full,path){
 const s=newGame('earth','valley','human','female',82);
 if(full)s.worlds.earth.shipments={1:{food:6}};
 s.supplies={food:4,books:2,craft:3};
 move(s,'start');
 for(const v of ['0,-1','1,-1','2,1'])move(s,'place',v);
 move(s,'depart');move(s,'path',path);
 return s;
}
for(const full of [false,true])for(const [route,steps] of [['bridge',[2,3]],['bank',[1,2,3]],['along',[3]]]){
 test(route+' sends exactly one crate to '+(full?'supplies':'project'),()=>{
  const s=journey(full,route==='bank'?1:0),wallet=structuredClone(s.wallet);
  const count=()=>[s.worlds.earth.shipments?.[1]?.food||0,s.supplies.food];
  for(const n of steps){
   const old=trip(s).rev;
   move(s,'push',route==='along'?'along':'');
   assert.equal(trip(s).steps,n);
   assert.deepEqual(count(),[full?6:Number(n===3),4+Number(full&&n===3)]);
   const stored=encodeSave(s);
   assert.ok(cartMove(s,'earth',old,'push','along'));
   assert.equal(encodeSave(s),stored);
   assert(usable(JSON.parse(stored)));
  }
  const after=count();
  for(const k of ['basket','table']){
   move(s,'dish',2);move(s,'promise',k);move(s,'replay');move(s,'guess','1');move(s,'place','0,1');
   const saved=JSON.parse(encodeSave(s));
   assert(cartPanel(saved).body.includes(dishes[2]));
   assert(cartPanel(saved).body.includes('|keep|'+k));
   const slots=trip(s).slots.slice();move(s,'keep',k);
   assert.deepEqual(trip(s).slots,slots);
   assert.ok(cartMove(s,'earth',trip(s).rev,'keep',k));
   balance(s);move(s,'depart');move(s,'push','along');
   assert.deepEqual(count(),after);
  }
  assert.deepEqual(trip(s).keepsakes,['basket','table']);
  assert.deepEqual(s.wallet,wallet);
 });
}
test('motion follows distance then unloads and serves without writing a save',()=>{
 const s=journey(false,1);move(s,'push','along');
 const before=encodeSave(s),t=trip(s),phases=new Set();
 let last=0;
 for(let ms=0;ms<6900;ms+=50){
  const p=mealPose(t,0,ms);
  assert(p.d>=last);last=p.d;phases.add(p.phase);
  if(p.phase!=='roll')assert.equal(p.s,3);
 }
 assert(last>9);
 assert.deepEqual([...phases],['roll','meet','carry','set','serve','meal']);
 assert.equal(encodeSave(s),before);
 assert.match(cartPanel(s).body,/Sân chung. Vừng đã nhận rau/);
});

test('old delivered trips and a pending appointment need no new trip or migration',()=>{
 const s=journey(false,1);move(s,'push','along');
 delete trip(s).feedback;delete trip(s).balance;
 assert(usable(s));assert.match(cartPanel(s).body,/Vừng mời em đặt tên/);
 move(s,'promise','table');move(s,'replay');move(s,'guess','1');
 balance(s);
 move(s,'depart');move(s,'path',1);move(s,'push');
 assert.match(cartPanel(s).body,/Lắp chân bàn/);
 move(s,'keep','table');assert.equal(trip(s).steps,1);
 move(s,'push','along');assert.equal(trip(s).stage,'arrived');
 assert.equal(s.worlds.earth.shipments[1].food,1);
 for(const planet of ['moon','mars']){
  const other=newGame(planet,'valley','human','female',82);
  other.worlds[planet].cartTrip=structuredClone(trip(s));
  assert.doesNotMatch(cartPanel(other).body,/meal-view|meal-promise/);
 }
});

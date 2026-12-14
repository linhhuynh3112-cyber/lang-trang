import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame,makeVillage} from '../dist/world.js';
import {encodeSave,decodeSave,usable} from '../dist/store.js';
import {cartMove,initialTrip,trip,cartMemory} from '../dist/cart-journey.js';
import {cartPanel} from '../dist/cart-view.js';
import {supper,noteFor,reply} from '../dist/supper.js';

function village(seed=82){
 const s=newGame('earth','valley','human','female',seed);
 s.worlds.earth.cartTrip={...initialTrip(),stage:'arrived',steps:3,delivered:true,dish:1};
 s.worlds.earth.shipments={1:{food:1}};
 return s;
}
function move(s,op,val,ok=true,rev=trip(s).rev){
 const before=encodeSave(s);
 assert.equal(!cartMove(s,'earth',rev,op,val),ok);
 if(!ok)assert.equal(encodeSave(s),before);
 assert.ok(usable(JSON.parse(encodeSave(s))));
}
for(const first of ['basket','table'])for(const seed of [82,83]){
 test('Supper · '+first+' first, village '+seed,()=>{
  let s=village(seed);
  const second=first==='basket'?'table':'basket';
  const choice=first==='basket'?1-seed%2:seed%2;
  const friend=first==='basket'?'Mầm':'Vừng';
  const result=first==='basket'?/thuyền giấy/:/Ăn cùng/;
  const other=first==='basket'?'Tía Tô':'Gạo';
  const before=structuredClone(s);
  move(s,'supper','0',false);
  move(s,'promise',first);
  move(s,'promise',second,false);
  move(s,'keep',second,false);
  assert.match(reply(trip(s),friend),/đan lại|chân bàn/);
  move(s,'keep',first);
  assert.doesNotMatch(cartMemory(trip(s),first==='basket'?'seed':'ladle',other),/quai|bàn/);
  assert.equal(noteFor(s,trip(s)).target,choice);
  move(s,'supper','',false);
  move(s,'supper',String(1-choice));
  s=decodeSave(encodeSave(s));
  assert.match(cartPanel(s).body,/supper-hint/);
  if(seed===83){
   move(s,'promise',second);move(s,'keep',second);
   assert.equal(supper(trip(s)).first,first);
  }
  const old=trip(s).rev;
  move(s,'supper',String(choice));
  move(s,'supper',String(choice),false,old);
  move(s,'supper',String(choice),false);
  if(seed===82){move(s,'promise',second);move(s,'keep',second)}
  assert.match(reply(trip(s),'Mực'),result);
  assert.match(reply(trip(s),friend),first==='basket'?/thuyền/:/Mực đã ăn/);
  assert.deepEqual(trip(s).keepsakes,[first,second]);
  assert.match(cartPanel(s).body,result);
  assert.equal(supper(trip(s)).done,true);
  s.worlds.earth.cartTrip=before.worlds.earth.cartTrip;
  assert.deepEqual(s,before);
 });
}
test('Supper · existing repairs survive a world switch, malformed endings are rejected',()=>{
 const s=village(),t=trip(s);
 t.supper='shared';assert.ok(!usable(s));
 t.keepsakes=['table','basket'];t.supper='invalid';assert.ok(!usable(s));
 delete t.supper;assert.ok(usable(s));
 assert.match(cartPanel(s).body,/Vừng mời Mực lúc nào/);
 s.worlds.moon=makeVillage('moon','coast',25);s.era=3;s.active='moon';
 assert.equal(supper(trip(s)),null);
 move(s,'supper','0',false,t.rev);
 s.active='earth';move(s,'supper','0');
 assert.equal(supper(t).done,true);
});

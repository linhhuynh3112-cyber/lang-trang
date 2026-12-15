import test from 'node:test';
import assert from 'node:assert/strict';
import {cartPanel} from '../dist/cart-view.js';
import {newGame} from '../dist/world.js';
import {decodeSave,encodeSave} from '../dist/store.js';
import {cartMove,initialTrip,shelfReading,targetDepth,trip,validTrip} from '../dist/cart-journey.js';

function village(seed=82){
 const s=newGame('earth','valley','human','female',seed);
 s.worlds.earth.cartTrip={...initialTrip(),stage:'arrived',delivered:true,steps:3};
 s.supplies={food:1,books:0,craft:0};
 return s;
}
function move(s,op,n=''){
 assert.equal(cartMove(s,'earth',trip(s).rev,op,String(n)),'');
}
const reload=s=>decodeSave(encodeSave(s));

test('Kệ cũ giữ miếng chêm, đọc mốc đầu rồi mở lại',()=>{
 let s=village();
 Object.assign(trip(s),{task:'shelf',pieces:[3],feedback:'Mực kê thước sát chân kệ. Hãy nhìn khoảng trống dưới chân ngắn.'});
 s=reload(s);
 assert.match(cartPanel(s).body,/Dò từ đường sàn/);
 assert.deepEqual(shelfReading(trip(s)),{wedge:3,origin:1,ends:0,second:0});
 move(s,'check');
 assert.deepEqual(trip(s).done,[]);
 move(s,'mark',1);
 s=reload(s);
 move(s,'mark',3);
 assert.match(trip(s).feedback,/thấp/);
 assert.deepEqual(trip(s).pieces,[3,1,1,0]);
 move(s,'mark',4);
 move(s,'undo');
 assert.deepEqual(trip(s).pieces,[0,1,2,0]);
 move(s,'piece',3);
 move(s,'check');
 assert.deepEqual(trip(s).done,['shelf']);
});

test('Khe 2–4 cm giữ nguyên khi dịch thước, không dùng lại hai dấu cũ',()=>{
 for(const seed of [81,82,83]){
  const s=village(seed),gap=seed-79;
  move(s,'activity','shelf');
  move(s,'piece',gap);
  for(const origin of [1,2,0]){
   assert.equal(targetDepth(s),gap);
   move(s,'check');
   assert.equal(trip(s).task,'shelf');
   move(s,'mark',origin+1);
   assert.match(trip(s).feedback,/cao/);
   move(s,'mark',origin);
   move(s,'mark',origin+gap);
   assert.deepEqual(trip(s).pieces,[gap,origin,2,0]);
   move(s,'slide');
   assert.deepEqual(trip(s).pieces,[gap,(origin+1)%3,0,0]);
  }
 }
});

test('Kệ thứ hai đổi chiều cao, không lặp dấu hoàn thành hay thưởng',()=>{
 for(const seed of [81,82,83]){
  let s=village(seed);
  const before=structuredClone([s.wallet,s.supplies,s.counts]);
  for(const second of [0,1]){
   move(s,'activity','shelf');
   const gap=2+(seed+second)%3,origin=1+second;
   move(s,'mark',origin);
   move(s,'mark',origin+gap);
   s=reload(s);
   for(const wrong of [1,5,second?seed-79:5]){
    move(s,'piece',wrong);
    move(s,'check');
    assert.match(trip(s).feedback,wrong>gap?/cao/:/thấp/);
   }
   move(s,'piece',gap);
   const rev=trip(s).rev;
   move(s,'check');
   assert.match(cartMove(s,'earth',rev,'check',''),/thay đổi/);
   assert.equal(trip(s).task,'');
   assert.deepEqual(trip(s).done,['shelf']);
   assert.deepEqual([s.wallet,s.supplies,s.counts],before);
  }
 }
});

test('Chặn dấu không hợp lệ và thao tác thước ở việc khác',()=>{
 const s=village();
 move(s,'activity','shelf');
 for(const pieces of [[6],[1,2],[1,3,0,1],[1,1,3,0],[1,1,2,2]])
  assert.equal(validTrip({...trip(s),pieces}),false);
 for(const value of ['','7','0.5','-1'])assert.ok(cartMove(s,'earth',trip(s).rev,'mark',value));
 move(s,'back');
 move(s,'activity','water');
 const original=structuredClone(s);
 for(const op of ['mark','slide'])assert.ok(cartMove(s,'earth',trip(s).rev,op,'1'));
 assert.deepEqual(s,original);
});

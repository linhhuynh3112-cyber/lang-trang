import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave} from '../dist/store.js';
import {cartPanel} from '../dist/cart-view.js';
import {cartMove,initialTrip,trip,validTrip} from '../dist/cart-journey.js';
import {plan} from '../dist/wood.js';

function afterDinner(){
 const s=newGame('earth','valley','human','female',82);
 s.worlds.earth.cartTrip={...initialTrip(),delivered:true,steps:3,stage:'arrived',done:['shelf']};
 s.worlds.earth.shipments={1:{food:1}};
 s.supplies={food:1,books:0,craft:0};
 return s;
}
function move(s,op,value=''){
 assert.equal(cartMove(s,'earth',trip(s).rev,op,String(value)),'');
}
const read=s=>plan(s.seed,trip(s));
const reload=s=>decodeSave(encodeSave(s));

test('Xưởng chỉ mở sau kệ đơn, không thay đổi việc dở hoặc dấu hoàn thành',()=>{
 const s=afterDinner(),t=trip(s);
 t.done=[];
 assert.ok(cartMove(s,'earth',0,'workshop',''));
 assert.doesNotMatch(cartPanel(s).body,/data-workshop/);
 move(s,'activity','shelf');move(s,'piece',3);
 assert.ok(cartMove(s,'earth',t.rev,'workshop',''));
 move(s,'mark',1);move(s,'mark',4);move(s,'check');
 assert.match(cartPanel(s).body,/data-workshop/);
 move(s,'workshop');
 assert.ok(cartMove(s,'earth',t.rev,'check',''));
 move(s,'back');move(s,'activity','shelf');
 assert.deepEqual(t.pieces,[0,2,0,1]);
 assert.equal(t.wood,undefined);
});

test('Mỗi cặp kệ chỉ nhận một cách chia trong 25 dự đoán, phải thử mới thấy kết quả',()=>{
 const s=afterDinner();
 move(s,'workshop');
 for(const [left,right] of [[3,4],[4,3],[4,2],[2,4],[2,3],[3,2]]){
  for(let a=1;a<=5;a++)for(let b=1;b<=5;b++){
   const draft=reload(s);
   move(draft,'sen',a);move(draft,'tre',b);
   assert.equal(read(draft).cut,false);
   assert.doesNotMatch(cartPanel(draft).body,/Vừa khít|Mực xếp/);
   move(draft,'saw');
   assert.equal(read(draft).cut,a+b===left+right);
   assert.equal(read(draft).passed,a===left&&b===right);
   if(a+b!==left+right)assert.match(cartPanel(draft).body,a+b>left+right?/Thiếu/:/Còn dư/);
  }
  move(s,'sen',left);move(s,'tre',right);move(s,'saw');
  assert.match(cartPanel(s).body,/Mực xếp/);
  move(s,'new-pair');
 }
 assert.deepEqual(trip(s).wood,[0,0,0,0]);
});

test('Đổi chỗ sau khôi phục, chặn lệnh cũ, sửa từng cm không tăng kho hay thưởng',()=>{
 let s=afterDinner();
 const before=structuredClone(s);
 move(s,'workshop');move(s,'sen',4);move(s,'tre',3);move(s,'saw');
 s=reload(s);
 const rev=trip(s).rev;
 move(s,'flip');
 assert.ok(cartMove(s,'earth',rev,'flip',''));
 assert.equal(read(s).passed,true);
 move(s,'new-pair');move(s,'sen',3);move(s,'tre',4);move(s,'saw');
 assert.equal(read(s).passed,false);
 move(s,'recut','sen');assert.equal(read(s).passed,true);
 move(s,'new-pair');move(s,'sen',1);move(s,'tre',5);move(s,'saw');
 assert.ok(cartMove(s,'earth',trip(s).rev,'recut','tre'));
 move(s,'recut','sen');move(s,'recut','sen');
 assert.deepEqual(trip(s).wood,[2,3,3,1]);
 assert.doesNotMatch(cartPanel(s).body,/Đổi chỗ/);
 move(s,'recut','sen');assert.equal(read(s).passed,true);
 move(s,'back');
 Object.assign(trip(before),{rev:trip(s).rev,feedback:''});
 assert.deepEqual(s,before);
});

test('Từ chối số đo ngoài miền, bản nháp sai và thao tác ở làng khác',()=>{
 const s=afterDinner();
 move(s,'workshop');
 const t=trip(s);
 for(const wood of [[6,2,3,1],[0,6,1,1],[1,1,0,1],[0,1.5,2,0],[1],null])
  assert.equal(validTrip({...t,wood}),false);
 for(const value of ['-1','1.2','6','03',''])assert.ok(cartMove(s,'earth',t.rev,'sen',value));
 assert.ok(cartMove(s,'moon',t.rev,'sen','2'));
 assert.ok(cartMove(s,'earth',t.rev,'saw',''));
 assert.deepEqual(t.wood,[0,0,0,0]);
});

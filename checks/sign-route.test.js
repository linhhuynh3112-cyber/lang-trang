import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave} from '../dist/store.js';
import {cartMove,initialTrip,trip,validTrip} from '../dist/cart-journey.js';
import {cartPanel} from '../dist/cart-view.js';
import {journey} from '../dist/sign-route.js';

function village(){
 const s=newGame('earth','valley','human','female',80);
 s.worlds.earth.cartTrip={...initialTrip(),delivered:true,steps:3,stage:'arrived',done:['sign'],sign:1};
 s.supplies={food:1,books:0,craft:0};
 return s;
}
const move=(s,op,value='')=>assert.equal(cartMove(s,'earth',trip(s).rev,op,String(value)),'');
const reload=s=>decodeSave(encodeSave(s));

test('Dẫn khách chỉ mở sau khi gắn biển và không ghi đè việc đang làm',()=>{
 const s=village(),t=trip(s);
 t.done=[];delete t.sign;
 assert.ok(cartMove(s,'earth',t.rev,'guide',''));
 assert.doesNotMatch(cartPanel(s).body,/data-guide/);
 move(s,'activity','sign');move(s,'piece',0);move(s,'piece',1);move(s,'check');
 assert.match(cartPanel(s).body,/data-guide/);
 move(s,'activity','sign');move(s,'piece',0);
 assert.ok(cartMove(s,'earth',t.rev,'guide',''));
 assert.deepEqual(trip(reload(s)).pieces,[0]);
});

test('Tám lời nhờ, bốn đường mỗi lời, chỉ đúng đích mới hiện hai căn cứ',()=>{
 const s=village();
 move(s,'guide');
 const answers=[[1,1],[2,1],[2,2],[1,2],[1,1],[2,1],[1,2],[2,2]];
 for(const [i,[a,b]] of answers.entries()){
  assert.deepEqual(trip(s).route,[i,0,0,0]);
  for(const x of [1,2])for(const y of [1,2]){
   const d=reload(s);
   move(d,'roof',y);move(d,'fork',x);
   assert.doesNotMatch(cartPanel(d).body,/<mark>/);
   move(d,'walk');
   assert.equal(journey(trip(d)).arrived,x===a&&y===b);
   const html=cartPanel(d).body;
   if(x===a&&y===b)assert.equal(html.match(/<mark>/g)?.length,2);
   else{
    assert.doesNotMatch(html,/<mark>/);
    assert.match(html,x===a?/Đúng lối/:y===b?/Đúng mái/:/Cả lối/);
    assert.ok(cartMove(d,'earth',trip(d).rev,'guest',''));
   }
  }
  move(s,'fork',a);move(s,'roof',b);move(s,'walk');move(s,'guest');
 }
 assert.deepEqual(trip(s).route,[0,0,0,0]);
});

test('Mở lại giữ cả hai dòng. Sửa lối giữ mái, qua lượt không tăng thưởng',()=>{
 let s=village();
 const before=structuredClone(s);
 move(s,'guide');move(s,'fork',2);move(s,'roof',1);move(s,'walk');
 s=reload(s);
 const rev=trip(s).rev;
 assert.deepEqual(trip(s).route,[0,2,1,1]);
 move(s,'fork',1);
 assert.deepEqual(trip(s).route,[0,1,1,0]);
 assert.ok(cartMove(s,'earth',rev,'walk',''));
 move(s,'walk');move(s,'guest');move(s,'fork',1);move(s,'roof',1);move(s,'walk');
 assert.equal(journey(trip(s)).arrived,false);
 move(s,'back');
 Object.assign(trip(before),{rev:trip(s).rev,feedback:''});
 assert.deepEqual(s,before);
});

test('Chặn lệnh sai làng, lệnh thiếu dữ kiện và bản nháp hỏng',()=>{
 const s=village();move(s,'guide');
 for(const route of [null,[],[8,1,2,0],[0,0,1,1],[1,-1,0,0],[2,2,3,1],[0,1,1,.5]])
  assert.equal(validTrip({...trip(s),route}),false);
 for(const op of ['check','walk','guest','piece','fork','roof','workshop'])
  assert.ok(cartMove(s,'earth',trip(s).rev,op,''));
 assert.ok(cartMove(s,'moon',trip(s).rev,'fork','1'));
 assert.deepEqual(trip(s).route,[0,0,0,0]);
});

test('Đổi cảnh giữ lời nhờ và đảo cả hai mốc. Dùng lại vị trí cũ sẽ đi sai',()=>{
 let s=village();
 const before=structuredClone(s);
 move(s,'guide');
 for(let i=0;i<8;i++){
  const {guest,flipped}=journey(trip(s));
  assert.ok(cartMove(s,'earth',trip(s).rev,'remap',''));
  move(s,'fork',guest.place);move(s,'roof',guest.roof);move(s,'walk');
  const rev=trip(s).rev;
  move(s,'remap');
  assert.ok(cartMove(s,'earth',rev,'remap',''));
  s=reload(s);
  const j=journey(trip(s));
  assert.equal(j.guest,guest);
  assert.equal(j.flipped,!flipped);
  assert.deepEqual(trip(s).route,[i,0,0,0]);
  assert.doesNotMatch(cartPanel(s).body,/<mark>/);
  move(s,'fork',3-guest.place);move(s,'roof',3-guest.roof);move(s,'walk');
  assert.match(cartPanel(s).body,/Cả lối/);
  move(s,'fork',guest.place);s=reload(s);
  assert.equal(journey(trip(s)).roof,3-guest.roof);
  move(s,'roof',guest.roof);move(s,'walk');
  assert.ok(journey(trip(s)).arrived);
  move(s,'guest');assert.equal(trip(s).mirror,undefined);
 }
 move(s,'back');
 Object.assign(trip(before),{rev:trip(s).rev,feedback:''});
 assert.deepEqual(s,before);
});

test('Từ chối bố cục hỏng, nhận hành trình cũ và dọn bố cục khi về sân',()=>{
 const s=village();
 trip(s).mirror=true;
 assert.ok(validTrip(trip(s)));
 move(s,'guide');
 assert.equal(trip(s).mirror,undefined);
 assert.equal(validTrip({...trip(s),mirror:'false'}),false);
 move(s,'fork',1);move(s,'roof',1);move(s,'walk');move(s,'remap');
 assert.match(cartPanel(s).body,/ao sen và cây bàng/);
 move(s,'back');
 assert.ok(validTrip(trip(s)));
 assert.equal(trip(s).mirror,undefined);
});

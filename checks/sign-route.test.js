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

test('Kiểm biển qua tám lời nhờ, hai căn cứ và bốn kiểu biển, không thưởng lại',()=>{
 let s=village();
 const before=structuredClone(s),errors=new Set(),changes=new Set();
 move(s,'guide');
 for(let i=0;i<8;i++){
  const {guest,layout}=journey(trip(s));
  assert.ok(cartMove(s,'earth',trip(s).rev,'remap',''));
  move(s,'fork',guest.place);move(s,'roof',guest.roof);move(s,'walk');
  const rev=trip(s).rev;
  move(s,'remap');
  assert.ok(cartMove(s,'earth',rev,'remap',''));
  s=reload(s);
  const j=journey(trip(s));
  assert.equal(j.guest,guest);
  changes.add(j.layout^layout);errors.add([j.way,j.home].join());
  assert.doesNotMatch(cartPanel(s).body,/<mark>/);
  for(const word of [...guest.clues,...guest.distractors.map(d=>d[0])])
   assert.ok(guest.note.includes(word));
  move(s,'walk');assert.equal(trip(s).route[3],0);
  move(s,'clue',1);move(s,'clue',2);move(s,'walk');
  assert.ok(trip(s).feedback.includes(guest.distractors[0][1]));
  assert.equal(trip(s).route[3],0);
  move(s,'clue',0);s=reload(s);
  assert.deepEqual(trip(s).signCheck.picks,[1,2]);
  move(s,'clue',2);move(s,'clue',0);move(s,'walk');
  assert.equal(journey(trip(s)).arrived,j.way&&j.home);
  if(!j.way)move(s,'fork',guest.place);
  s=reload(s);assert.equal(journey(trip(s)).roof,j.roof);
  if(!j.home)move(s,'roof',guest.roof);
  if(!j.home||!j.way)move(s,'walk');
  assert.ok(journey(trip(s)).arrived);
  assert.ok(cartMove(s,'earth',trip(s).rev,'clue','0'));
  const fresh=reload(s);move(fresh,'inspect');
  assert.equal(trip(fresh).route[0],(i+1)%8);
  assert.deepEqual(trip(fresh).signCheck.picks,[]);
  assert.doesNotMatch(cartPanel(fresh).body,/<mark>/);
  move(s,'guest');assert.equal(trip(s).signCheck,undefined);
 }
 assert.equal(errors.size,4);
 assert.deepEqual(changes,new Set([1,2,3]));
 move(s,'back');
 Object.assign(trip(before),{rev:trip(s).rev,feedback:''});
 assert.deepEqual(s,before);
});

test('Giữ bản đảo hai phía 0.8.9, từ chối căn cứ giả, thiếu hoặc trùng',()=>{
 const s=village();move(s,'guide');trip(s).mirror=true;
 assert.equal(journey(trip(reload(s))).layout,3);
 move(s,'fork',1);move(s,'roof',1);move(s,'walk');move(s,'remap');
 for(const signCheck of [null,{layout:4,picks:[]},{layout:0,picks:[0,0]},
  {layout:0,picks:[2,4]},{layout:0,picks:[0,1,2]},{layout:0,picks:['0']}])
  assert.equal(validTrip({...trip(s),signCheck}),false);
 assert.equal(validTrip({...trip(s),route:[0,1,1,1]}),false);
 for(const [op,value] of [['clue','4'],['clue',''],['guest',''],['inspect','']])
  assert.ok(cartMove(s,'earth',trip(s).rev,op,value));
 move(s,'back');assert.equal(trip(s).signCheck,undefined);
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

test('Hỏi khách qua hai vòng, chọn đủ nhà rồi mới hỏi, đổi bên mà giữ nghĩa',()=>{
 let s=village();
 const before=structuredClone(s),layouts=[];
 move(s,'guide');move(s,'fork',1);move(s,'roof',1);move(s,'walk');
 // Each row specifies the question, all possible houses, then the actual destination.
 const cases=[['roof',[3,4],3],['place',[2,4],4],['roof',[1,2],2],['place',[1,3],1],
  ['ready',[3],3],['roof',[1,2],2],['place',[2,4],4],['ready',[1],1]];
 for(let round=0;round<2;round++)for(const [i,[need,homes,target]] of cases.entries()){
  move(s,'talk');
  const {layout}=trip(s).talk;
  if(round)assert.equal(layout,layouts[i]^3);
  else layouts.push(layout);
  assert.doesNotMatch(cartPanel(s).body,/sign-answer|<mark>/);
  assert.ok(cartMove(s,'earth',trip(s).rev,'walk',''));
  for(const id of [...homes].reverse()){
   move(s,'ask',need);assert.equal(trip(s).talk.answered,false);
   move(s,'mark',id);
  }
  const extra=[1,2,3,4].find(id=>!homes.includes(id));
  move(s,'mark',extra);move(s,'ask',need);assert.equal(trip(s).talk.answered,false);
  move(s,'mark',extra);
  for(const key of ['place','roof','ready'])if(key!==need){
   move(s,'ask',key);assert.equal(trip(s).talk.answered,false);
  }
  const rev=trip(s).rev;
  move(s,'ask',need);s=reload(s);
  assert.ok(cartMove(s,'earth',rev,'ask',need));
  assert.match(cartPanel(s).body,/sign-answer/);
  assert.deepEqual(trip(s).talk.marked,[...homes].reverse());
  if(homes.length===2){
   move(s,'walk');assert.equal(trip(s).route[3],0);
   move(s,'mark',target);move(s,'walk');s=reload(s);
   assert.equal(journey(trip(s)).arrived,false);
   move(s,'mark',target);move(s,'mark',homes.find(id=>id!==target));
  }
  move(s,'walk');s=reload(s);
  assert.ok(journey(trip(s)).arrived);
  assert.ok(cartMove(s,'earth',trip(s).rev,'walk',''));
 }
 move(s,'back');
 Object.assign(trip(before),{rev:trip(s).rev,feedback:''});
 assert.deepEqual(s,before);
});

test('Nháp kiểm biển cũ, lệnh sai làng và lựa chọn nhà hỏng',()=>{
 const s=village();move(s,'guide');move(s,'fork',1);move(s,'roof',1);move(s,'walk');
 move(s,'remap');move(s,'clue',1);
 assert.deepEqual(trip(reload(s)).signCheck.picks,[1]);
 move(s,'clue',0);move(s,'walk');move(s,'talk');
 assert.equal(trip(s).signCheck,undefined);
 assert.ok(cartMove(s,'moon',trip(s).rev,'mark','3'));
 for(const [op,v] of [['mark','0'],['mark','5'],['ask',''],['fork','1'],['clue','0'],['guest','']])
  assert.ok(cartMove(s,'earth',trip(s).rev,op,v));
 for(const data of [{marked:[1,1]},{layout:4},{marked:[0]},{answered:1},{answered:true,marked:[1]}])
  assert.equal(validTrip({...trip(s),talk:{...trip(s).talk,...data}}),false);
 assert.equal(validTrip({...trip(s),route:[1,2,1,1]}),false);
 move(s,'mark',3);move(s,'mark',4);move(s,'ask','roof');move(s,'mark',4);move(s,'walk');
 move(s,'guest');assert.equal(trip(s).talk,undefined);
});

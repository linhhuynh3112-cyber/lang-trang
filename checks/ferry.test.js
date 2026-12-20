import test from 'node:test';
import assert from 'node:assert/strict';
import {lesson,fairs,times,piers,itinerary,recollect,rounds,reasons} from '../dist/ferry-grade4.js';
import {begin,restore,advance,problem,mistake} from '../dist/ferry-game.js';

test('12 vé đò, chọn căn cứ và thử toàn bộ giờ, bến, lời kể',()=>{
 assert.deepEqual([lesson.grade,lesson.subject,lesson.unit],[4,'vi',13]);
 const answers=new Set();
 for(const id of fairs.keys()){
  const trips=new Set();
  for(let r=0;r<rounds;r++){
   const q=itinerary(id,r),s=begin(r),card=recollect(id,r,q);
   const save=()=>assert.deepEqual(restore(id,JSON.stringify(s)),s);
   assert.notEqual(q.passengers[0][0],q.passengers[1][0]);
   assert.match(reasons[q.change],q.change?/đổi bến/:/lùi giờ/);
   trips.add(JSON.stringify(q.legs.map(l=>l.goal)));
   for(const [i,l] of q.legs.entries()){
    assert.ok(l.words.every(Boolean));
    assert.deepEqual([...l.order].sort(),[0,1,2]);
    if(i===3){
     assert.deepEqual(s.choice,q.legs[2].goal);
     assert.equal(s.choice[1-q.change],l.goal[1-q.change]);
     assert.notEqual(s.choice[q.change],l.goal[q.change]);
     assert.equal(l.ask,q.change);
    }else if(i)assert.ok(l.goal[0]>q.legs[i-1].goal[0]);
    for(const proof of [null,0,1,2])for(const t of [null,...times.keys()])for(const p of [null,...piers.keys()]){
     s.proof=proof;s.choice=[t,p];
     assert.equal(!problem(q,s),proof===l.ask&&t===l.goal[0]&&p===l.goal[1]);
     save();
    }
    s.proof=l.ask;s.choice=l.goal.slice();advance(s);save();
   }
   assert.equal(s.stamp,null);
   assert.equal(new Set(card.pool).size,4);
   assert.deepEqual([...card.deck].sort(),[0,1,2,3]);
   answers.add(card.answer.join());
   assert.notEqual(card.answer[0]%2,q.legs[card.which].order[0]);
   for(const a of [null,...card.deck])for(const b of [null,...card.deck]){
    s.parts=[a,b];save();
    assert.equal(!mistake(card,s.parts),a===card.answer[0]&&b===card.answer[1]);
   }
   s.parts=card.answer.slice();advance(s);save();
   assert.equal(s.stamp,r);
   assert.equal(begin((r+1)%rounds,s.stamp).stamp,r);
  }
  assert.equal(trips.size,rounds);
 }
 assert.equal(answers.size,4);
});
test('Phiếu hỏng không tạo chuyến hoàn tất, giữ kỉ vật cũ khi bản dở lỗi',()=>{
 for(const raw of [null,'{','{}',JSON.stringify({...begin(),step:5}),JSON.stringify({...begin(),parts:[1,'2']})]){
  assert.deepEqual(restore(0,raw),begin());
 }
 assert.deepEqual(restore(2,JSON.stringify({...begin(2,1),choice:[0,6]})),begin(0,1));
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {cartMove,initialTrip,trip,validTrip} from '../dist/cart-journey.js';
import {directions,mailReport} from '../dist/mail.js';
import {letters} from '../dist/mail-lesson.js';
import {SKILLS} from '../dist/questions.js';
import {newGame} from '../dist/world.js';
import {encodeSave,decodeSave,startPractice,questionFrom,submitLesson,usable} from '../dist/store.js';

function game(){
 const s=newGame('earth','valley','human','female',82);
 s.worlds.earth.cartTrip={...initialTrip(),delivered:true,steps:3,stage:'arrived'};
 return s;
}
const move=(s,op,v='')=>assert.equal(cartMove(s,'earth',trip(s).rev,op,String(v)),'');
const put=(s,...pieces)=>pieces.forEach(i=>move(s,'piece',i));
test('Each isolated fragment gets contextual feedback and never sends the letter',()=>{
 for(let i=0;i<4;i++){
  const s=game();move(s,'activity','message');put(s,i);move(s,'check');
  const t=trip(s);
  assert.equal(t.mail.stop,0);
  assert.ok(t.feedback);
  if(i===2)assert.match(t.feedback,/Đúng mốc cạnh cây bàng/);
  if(i===3)assert.match(t.feedback,/chọn mốc bên bờ ao/);
  move(s,'hint');
  if(i===2)assert.match(t.feedback,/lời yêu cầu/);
  assert.deepEqual(t.done,[]);
 }
});
test('A restored draft can change just the landmark. Replaying never pays again',()=>{
 let s=game();const wallet={...s.wallet};
 move(s,'activity','message');put(s,0,1);move(s,'check');
 assert.match(trip(s).feedback,/dấu mốc/);
 put(s,3);move(s,'check');assert.equal(trip(s).mail.stop,3);
 move(s,'back');s=decodeSave(encodeSave(s));move(s,'activity','message');
 assert.deepEqual(trip(s).pieces,[0,1,3]);assert.match(trip(s).feedback,/dừng bên bờ ao/);
 put(s,2);assert.deepEqual(trip(s).pieces,[0,1,2]);
 const rev=trip(s).rev;
 move(s,'check');
 assert.ok(cartMove(s,'earth',rev,'check',''));
 assert.match(mailReport(s),/tự sửa đúng/);
 for(let i=0;i<9;i++){
  move(s,'activity','message');
  const t=trip(s),l=letters[t.mail.index];
  const skill=SKILLS[l.subject].find(k=>k.id===l.skill);
  assert.equal(skill.source,l.source);assert.equal(skill.rank,l.rank);
  assert.deepEqual(l.bank.slice().sort(),[0,1,2,3]);
  put(s,0,1,2);assert.ok(directions(t));
  for(let j=0;j<3;j++)move(s,'remove',0);
  for(let j=0;j<3;j++)move(s,'hint');
  assert.match(t.feedback,/Đọc mẫu/);
  put(s,...l.order);move(s,'check');
  assert.ok(t.mail.receipt);
  s=decodeSave(encodeSave(s));
 }
 assert.match(mailReport(s),/đã xem mẫu/);
 assert.equal(trip(s).mail.history.length,6);
 assert.deepEqual(trip(s).done,['message']);assert.deepEqual(s.wallet,wallet);
});
test('Legacy replays keep the old fragment meanings and reject malformed mail records',()=>{
 const s=game(),t=trip(s);t.done=['message'];t.task='message';t.pieces=[0,1];
 put(s,2);move(s,'check');assert.ok(t.mail.receipt);assert.equal(t.mail.index,0);
 for(const patch of [{stop:3},{tries:-2},{help:4},{history:[null]},{index:99},{draft:[-1]}])
  assert.equal(validTrip({...t,mail:{...t.mail,...patch}}),false);
});
test('English keeps only the latest submitted option for this question',()=>{
 let s=game();startPractice(s,'en','en-present');
 const q=questionFrom(s),a={en:8},wrong=q.options.filter(o=>o!==q.answer);
 for(const w of wrong.slice(0,2)){
  assert.equal(submitLesson(s,q.id,w,a).attemptSaved,true);
  s=decodeSave(encodeSave(s));assert.equal(questionFrom(s).options[s.pending.wrongChoice],w);
 }
 const bad=structuredClone(s);bad.pending.wrongChoice=-1;assert.equal(usable(bad),false);
 const before=s.wallet.en;
 assert.equal(submitLesson(s,q.id,q.answer,a).correct,true);
 assert.ok(submitLesson(s,q.id,q.answer,a).error);
 assert.equal(s.wallet.en,before+8);assert.equal(s.pending,null);
});

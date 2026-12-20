import test from 'node:test';
import assert from 'node:assert/strict';
import {task,floats} from '../dist/rescue-grade4.js';
import {fresh,restore,act} from '../dist/rescue-game.js';
import {point,sea} from '../dist/rescue-art.js';

test('Hai tháp cùng xác định đúng một phao. Trôi dọc một tia và đổi gốc tia đó',()=>{
 for(const pair of floats){
  const [x,y]=point(pair);
  for(const i of [0,1]){
   const a=Math.atan2(360-y,Math.abs(x-(i?490:150)))*180/Math.PI;
   assert.ok(Math.abs(a-pair[i])<1e-7);
   assert.equal(floats.filter(v=>v[i]===pair[i]).length,2);
  }
  assert.equal(floats.filter(v=>v.every((a,i)=>a===pair[i])).length,1);
 }
 for(let id=0;id<8;id++)for(let r=0;r<4;r++){
  const q=task(id,r);
  assert.notDeepEqual(q.pair,task(id,(r+1)%4).pair);
  assert.equal(q.drift.filter((a,i)=>a===q.pair[i]).length,1);
  for(let i=0;i<2;i++)assert.equal(q.pair[i]===q.drift[i],q.flip[i]!==q.after[i]);
 }
});
test('Đảo thứ tự, giữ số đúng, đọc ngược, sửa và mở lại đủ 32 chuyến',()=>{
 for(let id=0;id<8;id++)for(let r=0;r<4;r++){
  const q=task(id,r),s=fresh(r);
  const go=k=>{
   const note=act(q,s,k);
   assert.deepEqual(restore(id,JSON.stringify(s)),s);
   return note;
  };
  const input=n=>[...String(n)].forEach(go);
  const i=r%2,j=1-i;
  const aim=k=>go(k+(q.pair[k]===30?'-':'+'));
  aim(i);assert.match(go('find'),/Giữ tia/);
  aim(j);go('find');assert.equal(s.phase,1);
  const answers=q.drift.map((a,k)=>q.after[k]?180-a:a);
  go(i?'B':'A');input(answers[i]);
  go(j?'B':'A');input(180-answers[j]);
  assert.match(go('send'),/ngược/);
  assert.equal(s.active,j);
  assert.equal(+s.digits[i],answers[i]);
  for(let n=0;n<3;n++)go('erase');
  input(answers[j]);go('send');assert.equal(s.phase,2);
  assert.doesNotMatch(sea(id,q,s,false),/animate|NaN/);
  assert.match(sea(id,q,s,true),/animateTransform/);
 }
});
test('Nháp hỏng và trạng thái chưa đủ dữ kiện không thành công',()=>{
 for(const patch of [{phase:1},{rays:[15,35]},{round:-1},{digits:['<','']},{phase:2,rays:[30,60],digits:['60','60']}]){
  assert.deepEqual(restore(0,JSON.stringify({...fresh(),...patch})),fresh());
 }
 assert.deepEqual(restore(0,'{'),fresh());
});

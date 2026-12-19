import test from 'node:test';
import assert from 'node:assert/strict';
import {initial,recover,move,fromRight,reverse} from '../dist/light-game.js';
import {mission} from '../dist/light-grade4.js';
import {seascape} from '../dist/light-art.js';

test('Đo và chiếu từ hai phía, đổi góc, dựng mọi trạng thái và phục hồi',()=>{
 for(let id=0;id<8;id++)for(let round=0;round<8;round++){
  const get=r=>mission(id,r),q=get(round),s=initial(q,round);
  const check=()=>{
   assert.deepEqual(recover(JSON.stringify(s),get),s);
   assert.match(seascape(id,q,s,false),/<svg/);
  };
  const act=k=>move(q,s,k);
  assert.notEqual(q.measure,get((round+1)%8).measure);
  assert.notEqual(fromRight(q.origin,q.measure),fromRight(reverse(q.origin),q.aim));
  check();
  assert.match(act('fit'),/Tâm lệch/);
  act(q.tower>s.center?'east':'west');
  act(reverse(q.origin));assert.match(act('fit'),/0°/);
  assert.equal(s.center,q.tower);check();
  act(q.origin);act('fit');assert.equal(s.phase,'read');
  act('3');assert.ok(act('test'));act('erase');
  for(const d of String(q.measure))act(d);
  check();act('test');assert.equal(s.phase,'aim');
  assert.ok(act('shine'));check();
  const target=fromRight(reverse(q.origin),q.aim);
  for(let i=0;i<Math.abs(target-90)/10;i++)act(target>90?'ccw':'cw');
  act('shine');assert.equal(s.phase,'home');check();
  assert.doesNotMatch(seascape(id,q,s,false),/<animate/);
  assert.match(seascape(id,q,s,true),/animateTransform/);
 }
});
test('Không nhận nháp sai, kết quả không khớp và tia ngoài thước',()=>{
 const get=r=>mission(0,r),s=initial(get(0));
 for(const patch of [{round:-1},{phase:'read'},{phase:'home',center:1,zero:'right',digits:'70'},{digits:'4'},{beam:181},{zero:'<i>'}]){
  assert.deepEqual(recover(JSON.stringify({...s,...patch}),get),s);
 }
 assert.deepEqual(recover('{',get),s);
});

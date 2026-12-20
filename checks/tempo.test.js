import test from 'node:test';
import assert from 'node:assert/strict';
import {program,shows,rounds,lesson} from '../dist/tempo-grade4.js';
import {duration,restore,fresh,advance,plan,problem} from '../dist/tempo-game.js';
import {bookReference} from '../dist/grade4-pages.js';

test('Hai vai, ba lịch mỗi hội, sửa một mốc và đổi đơn vị',()=>{
 const ref=bookReference(lesson.skills[0],'giây');
 assert.equal(ref.lesson,lesson.unit);
 assert.ok(lesson.pages.includes(ref.page));
 for(const id of shows.keys())for(let r=0;r<rounds;r++)for(const lead of [0,1]){
  const q=program(id,r),s=fresh(r);
  assert.notEqual(q.players[0],q.players[1]);
  assert.notEqual(q.lengths[0],q.lengths[1]);
  s.lead=lead;
  const t=q.lengths[lead],end=t+q.lengths[1-lead],all=end+q.extra;
  for(const [i,answer] of [[t,end],[t+q.extra,all],[Math.floor(all/60),all%60]].entries()){
   assert.equal(s.step,i);
   assert.deepEqual(plan(q,s).answer,answer);
   for(const k of [0,1]){
    s.values=answer.map(String);s.values[k]=String(answer[k]+1);
    const raw=JSON.stringify(s);
    assert.equal(advance(q,s).slot,k);
    assert.deepEqual(restore(id,raw),s);
    assert.equal(s.badge,false);
    s.values[k]='';
    assert.equal(problem(q,s).slot,k);
   }
   s.values=answer.map(String);
   assert.equal(advance(q,s),null);
   assert.deepEqual(restore(id,JSON.stringify(s)),s);
  }
  assert.equal(s.step,3);assert.ok(s.badge);
  assert.equal(advance(q,s),null);
  assert.equal(s.step,3);
 }
});

test('Giây lẻ, lịch lỗi và huy hiệu khi chơi lại',()=>{
 assert.equal(duration(60),'1 phút');
 assert.equal(duration(75),'1 phút 15 giây');
 const s={...fresh(0,true),lead:0,step:2,values:['2','80']};
 assert.match(problem(program(2,0),s).text,/60 giây/);
 assert.deepEqual(restore(2,JSON.stringify({...s,step:3})),fresh(0,true));
 assert.deepEqual(restore(2,JSON.stringify({...s,values:['2','-2']})),fresh(0,true));
 assert.deepEqual(restore(2,'{'),fresh());
});

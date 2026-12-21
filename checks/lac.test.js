import test from 'node:test';
import assert from 'node:assert/strict';
import {topic,lands,flight} from '../dist/lac-grade4.js';
import {fresh,next,restore,position,result,spans,legAt} from '../dist/lac-game.js';
import {bookReference} from '../dist/grade4-pages.js';

test('Cánh Lạc · mỗi miền, mỗi lượt có ba lối vào, giữ trống khi đổi gió',()=>{
 const book=bookReference(topic.skills[0],'giây');
 assert.equal(book.lesson,topic.unit);
 assert.ok(topic.pages.includes(book.page));
 for(const id of lands.keys())for(const round of [0,1]){
  const q=flight(id,round);
  const ways=[[],[]];
  assert.notEqual(q.drum,flight(id,1-round).drum);
  for(const step of [0,1])for(const a of [0,1,2])for(const b of [0,1,2])for(const c of [0,1,2]){
   const path=[a,b,c],s={...fresh(round),path,step};
   const times=spans(q,path,step);
   const pass=times[0]+times[1]===q.drum&&q.drum+times[2]===q.moon;
   assert.equal(Boolean(result(q,s).ok),pass);
   if(!pass)continue;
   ways[step].push(path);
   assert.deepEqual(position(times,path,q.drum),[65,50]);
   assert.deepEqual(position(times,path,q.moon),[95,50]);
   assert.deepEqual(restore(id,JSON.stringify(s)),s);
  }
  for(const paths of ways){
   assert.equal(paths.length,3);
   for(const i of [0,1])assert.equal(new Set(paths.map(p=>p[i])).size,3);
  }
  const s=fresh(round);s.path=ways[0][0];next(s);
  assert.match(result(q,s).msg,/muộn/);
  s.path[2]=ways[1][0][2];assert.ok(result(q,s).ok);next(s);
  assert.match(result(q,s).msg,/riêng/);
  s.path=ways[1][2];assert.ok(result(q,s).ok);next(s);
  assert.deepEqual(restore(id,JSON.stringify(s)),s);
  next(s);assert.equal(s.step,3);assert.equal(s.earned,true);
 }
});
test('Cánh Lạc · không nhận đường sai hoặc bản ghi thiếu, giữ dấu cũ',()=>{
 const s=fresh(0,true);
 for(const change of [{step:2},{step:3,first:[0,1,1]},{path:[0,1,9]},{round:3},{first:{}}])
  assert.deepEqual(restore(0,JSON.stringify({...s,...change})),s);
 assert.deepEqual(restore(1,'!'),fresh());
 assert.match(result(flight(0,0),s).msg,/chặng 1/);
});

test('Vịnh ngọc · hai đàn khác chặng khi tua, cùng qua trống và chịu gió',()=>{
 const q=flight(2,1);
 const blue=spans(q,[1,2,1],true),gold=spans(q,[0,1,1],true);
 assert.deepEqual(legAt(blue,0),{leg:1,elapsed:0,total:60});
 assert.deepEqual(legAt(blue,56),{leg:1,elapsed:56,total:60});
 assert.deepEqual(legAt(gold,56),{leg:2,elapsed:26,total:55});
 for(const route of [blue,gold]){
  assert.equal(legAt(route,route[0]).leg,1);
  assert.equal(legAt(route,route[0]+1).elapsed,1);
  assert.equal(legAt(route,q.drum).leg,2);
  assert.deepEqual(legAt(route,86),{leg:3,elapsed:1,total:55});
  assert.deepEqual(legAt(route,q.moon),{leg:3,elapsed:55,total:55});
 }
});

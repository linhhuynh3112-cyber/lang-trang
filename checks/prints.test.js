import test from 'node:test';
import assert from 'node:assert/strict';
import {stories,roles} from '../dist/print-grade4.js';
import {printScene} from '../dist/print-art.js';
import {draft,checkPrint,restorePrint} from '../dist/print-game.js';
import {markets} from '../dist/cloud-grade4.js';

test('Hai tin mỗi bản, đủ bốn vai trò và chuyển sang yêu cầu khác',()=>{
 assert.deepEqual(stories.map(s=>s.village),markets.flatMap(([name])=>[name,name]));
 assert.deepEqual(roles.map(r=>r.skill),['vi-time','vi-place','vi-subject','vi-predicate']);
 for(const key of ['change','proof'])
  for(let i=0;i<4;i++)assert.equal(stories.filter(s=>s[key]===i).length,2);
 for(const q of stories){
  assert.notEqual(q.proof,q.change);
  assert.equal(new Set(q.clues).size,4);
  for(const p of [q.first,q.final])assert.ok(p.every((n,i)=>roles[i].words[n]));
  assert.deepEqual(q.first.map((n,i)=>n===q.final[i]),roles.map((_,i)=>i!==q.change));
 }
});

test('Mỗi tổ hợp từ đổi tranh. Dấu khác nhau cho tám bưu ảnh',()=>{
 const frames=new Set();
 for(let n=0;n<81;n++)frames.add(printScene(roles.map((_,i)=>Math.floor(n/3**i)%3)));
 assert.equal(frames.size,81);
 assert.equal(new Set(stories.map((_,i)=>printScene([0,0,0,0],i))).size,8);
});

test('Không in trước khi dựng đúng, tìm căn cứ và sửa tin. Giữ phần đúng khi sai',()=>{
 for(const q of stories){
  const s=draft(q);
  assert.equal(checkPrint(q,s),0);
  for(let i=0;i<4;i++){
   s.picks[i]=q.first[i];
   assert.equal(checkPrint(q,s),i===3?undefined:i+1);
  }
  assert.equal(s.stage,1);
  for(let j=0;j<4;j++)if(j!==q.proof){
   assert.equal(checkPrint(q,s,j),j);assert.equal(s.stage,1);
  }
  checkPrint(q,s,q.proof);
  assert.equal(s.stage,2);
  const old=JSON.stringify(s);
  assert.equal(checkPrint(q,s),q.change);
  assert.equal(JSON.stringify(s),old);
  const resumed=restorePrint(q,old);
  resumed.picks[q.change]=q.final[q.change];
  checkPrint(q,resumed);
  checkPrint(q,resumed);
  assert.deepEqual(resumed,{picks:q.final,stage:3});
  assert.deepEqual(restorePrint(q,JSON.stringify(resumed)),resumed);
 }
});

test('Bỏ bản nháp hỏng và kết quả không khớp dữ kiện',()=>{
 const q=stories[0];
 for(const raw of [null,'{','{}','{"stage":3,"picks":[1,2,0,0]}','{"stage":1,"picks":[0,0,0,0]}',
  '{"stage":4,"picks":[0,0,0,0]}','{"stage":0,"picks":[0,9,0,0]}'])
  assert.deepEqual(restorePrint(q,raw),draft(q));
});

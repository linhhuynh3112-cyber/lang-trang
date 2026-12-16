import test from 'node:test';
import assert from 'node:assert/strict';
import {acts,plays,traits,question} from '../dist/puppet-grade4.js';
import {decode,rehearsalHint} from '../dist/puppet.js';

test('Tám hồi có chi tiết vai, nguyên nhân và mục đích khác nhau',()=>{
 assert.equal(acts.length,plays.length*2);
 const keys=[0,3,5,6];
 for(const [i,a] of acts.entries()){
  assert.ok(a.story.includes(traits[a.actor]));
  assert.match(a.story,/vì/i);assert.match(a.story,/để/i);
  const q=question(i);
  assert.equal(new Set(q.options).size,3);
  assert.equal(q.answer,keys.includes(i)?a.cause:a.goal);
  assert.ok(q.options.includes(q.answer)&&q.options.includes(q.other));
  assert.notEqual(q.other,q.answer);
  if(i<4){
   assert.notEqual(a.actor,acts[i+4].actor);
   assert.notEqual(a.cue,acts[i+4].cue);
   assert.ok(!acts[i+4].story.includes(['gõ trống','chèo thuyền','treo đèn'][acts[i+4].cue]));
  }
 }
});
test('Giữ riêng vai và việc kể cả khi mới chọn một phần',()=>{
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)assert.deepEqual(decode(''+i+j),[i,j]);
 for(const raw of [null,'-1','07','312','<b>'])assert.deepEqual(decode(raw),[3,3]);
});

test('Đọc lại cảnh dở dang có đúng lời nhắc của từng hồi, giữ phần đúng',()=>{
 for(const [id,a] of acts.entries()){
  for(let actor=0;actor<4;actor++)for(let cue=0;cue<4;cue++){
   const pair=decode(''+actor+cue);
   const hint=rehearsalHint(id,pair);
   if(actor===3||cue===3)assert.match(hint,/Chọn/);
   else if(actor!==a.actor)assert.ok(hint.includes(traits[a.actor]));
   else if(cue!==a.cue)assert.equal(hint,'Đúng vai rồi. '+a.clue);
   else assert.equal(hint,'');
   assert.deepEqual(pair,[actor,cue]);
  }
 }
});

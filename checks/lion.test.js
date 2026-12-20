import test from 'node:test';
import assert from 'node:assert/strict';
import {score,shows} from '../dist/lion-grade4.js';
import {start,choose,hint,restore,performanceSteps,explain,total} from '../dist/lion-game.js';

test('Mỗi phố có bốn bài, nhiều cách đi, giữ đúng ô và chỉ kết một lần',()=>{
 for(const id of shows.keys()){
  const answers=new Set();
  for(let r=0;r<4;r++){
   const q=score(id,r);
   answers.add(total(q));
   let valid=0;
   for(let n=0;n<27;n++){
    const s=start(r);
    for(const x of [n%3,Math.floor(n/3)%3,Math.floor(n/9)])choose(s,x);
    const beats=s.steps.map(x=>x+2);
    const fits=beats.reduce((a,b)=>a+b)===q.beats&&s.steps[q.slot]===q.move;
    assert.equal(!hint(q,s),fits);
    if(!fits)continue;
    valid++;
    const expected=[];
    for(let j=0;j<q.times;j++)beats.forEach((b,i)=>expected.push(...Array(b).fill(i)));
    expected.push(...Array(q.end).fill(3));
    assert.deepEqual(performanceSteps(s,q),expected);
    for(let v=1;v<=99;v++)assert.equal(!explain(q,String(v)),v===expected.length);
    s.stage=2;s.digits=String(expected.length);
    assert.deepEqual(restore(JSON.stringify(s),()=>q),s);
   }
   assert.ok(valid>=2);
  }
  assert.equal(answers.size,4);
 }
});
test('Sửa từng động tác và phục hồi dở dang, bỏ dữ liệu hỏng',()=>{
 const s=start(),q=score(0,0),read=v=>restore(JSON.stringify(v),()=>q);
 [0,1,0].forEach(x=>choose(s,x));
 assert.match(hint(q,s),/Thiếu 1/);
 choose(s,1);assert.deepEqual(s.steps,[0,1,1]);
 s.stage=1;s.digits='1';assert.deepEqual(read(s),s);
 assert.match(explain(q,'16'),/Còn 3/);
 assert.match(explain(q,'22'),/một lần/);
 for(const patch of [{digits:'<b>'},{stage:2},{steps:[0,2,1]},{steps:[null,1,1]},{round:4},{active:-1}]){
  assert.deepEqual(read({...s,...patch}),start());
 }
 assert.deepEqual(restore('bad',()=>q),start());
});

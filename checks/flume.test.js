import {hillside} from '../dist/flume-art.js';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {field,begin,options,install,release,complete,recover,length} from '../dist/flume-game.js';

test('Bốn bản, hai thứ tự, bốn vụ. Mỗi bước có đường đi, mỗi yêu cầu chỉ một lời giải',()=>{
 for(let id=0;id<8;id++)for(let round=0;round<4;round++){
  const q=field(id,round);
  assert.match(hillside(q,begin(round)),/mt-wheel/);
  assert.equal(q.total,field((id+4)%8,round).total);
  assert.notDeepEqual(q.costs,field(id,(round+1)%4).costs);
  function solve(s){
   assert.deepEqual(recover(id,JSON.stringify(s)),s);
   if(complete(s)){
    assert.ok(new Set([...s.built,...s.path]).size>=6);
    assert.equal(length(q,[...new Set([...s.built,...s.path])],[]),q.total);
    assert.equal(release(q,s),false);
    return 1;
   }
   if(s.path.length===4){
    if(!release(q,s))return 0;
    if(!complete(s)){
     assert.deepEqual(recover(id,JSON.stringify(s)),s);
     assert.equal(install(q,s,1),false);
     s.answer=String(q.total-q.costs[0]);s.ready=true;
    }
    return solve(s);
   }
   assert.ok(options(q,s).length);
   return options(q,s).reduce((n,x)=>{
    const t=structuredClone(s);
    assert.ok(install(q,t,x));
    return n+solve(t);
   },0);
  }
  assert.equal(solve(begin(round)),1);
 }
});

test('Từ chối nhảy bậc, nhập lại máng cũ, bản hỏng và kết quả giả',()=>{
 const q=field(1,0),s=begin();
 assert.equal(install(q,s,3),false);
 for(const x of [1,3,6,9])assert.ok(install(q,s,x));
 assert.ok(release(q,s));
 s.answer='12';s.ready=true;
 assert.equal(install(q,s,0),false);assert.ok(install(q,s,1));
 for(const data of [{done:true},{answer:'11'},{ready:false},{path:[0,3]},{built:[0,2,5,9]},{round:4}]){
  assert.deepEqual(recover(1,JSON.stringify({...s,...data})),begin());
 }
 assert.deepEqual(recover(1,'{'),begin());
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {request,routes,topic} from '../dist/tre-grade4.js';
import {fresh,restore,select,proof,gap,lengths,span,explain} from '../dist/tre-game.js';

for(const [id,[place]] of routes.entries())for(const variant of [0,1]){
 test(place+' · hai chuyến, đề '+(variant+1),()=>{
  let last;
  for(const second of [false,true]){
   const q=request(id,variant,second);
   const d=q.marks.slice(1).map((v,i)=>v-q.marks[i]);
   assert.ok(q.marks[0]>0&&d.every(n=>n>=2));
   assert.equal(d.reduce((a,b)=>a+b),q.total);
   const valid=[];
   for(let a=1;a<q.total;a++)for(let b=a+1;b<q.total;b++){
    const s={...fresh(variant),a,b};
    const pieces=lengths(s,q);
    assert.equal(pieces.reduce((sum,n)=>sum+n),q.total);
    const i=gap(s,q);
    if(i===-1)valid.push(pieces);
    else{
     assert.equal(i,pieces.findIndex((v,k)=>v!==d[k]));
     assert.ok(explain(s,q,i).includes(pieces[i]<span(q,i)?'thiếu':'thừa'));
    }
   }
   assert.deepEqual(valid,[d]);
   const pins=[q.ask+1,q.ask];
   const s={...fresh(variant,second),phase:second?4:1,a:d[0],b:d[0]+d[1],pins:second?pins:[]};
   assert.deepEqual(restore(JSON.stringify(s),id),s);
   assert.deepEqual(restore(JSON.stringify({...s,a:1}),id),fresh());
   if(second){
    assert.notEqual(gap(last,q),-1);
    assert.equal(s[q.joint?'a':'b'],last[q.joint?'a':'b']);
    for(let i=0;i<4;i++)for(let j=0;j<4;j++)
     assert.equal(proof([i,j],q),Math.min(i,j)===q.ask&&Math.abs(i-j)===1);
    assert.deepEqual(restore(JSON.stringify({...s,pins:[]}),id),fresh());
   }
   last=s;
  }
 });
}
test('Mốc có thể sửa riêng, khôi phục an toàn',()=>{
 assert.equal(topic.grade,4);
 assert.deepEqual(select([1,2],1),[2]);
 assert.deepEqual(select([1,2],0),[1,2]);
 assert.deepEqual(select([2],0),[2,0]);
 for(const raw of ['{',null,...[{a:0},{b:12},{b:3},{pins:[2,2]},{phase:3},{variant:4},{phase:2},{won:'1'}].map(v=>JSON.stringify({...fresh(),...v}))])
  assert.deepEqual(restore(raw,0),fresh());
});

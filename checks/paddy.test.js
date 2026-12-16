import test from 'node:test';
import assert from 'node:assert/strict';
import {season,begin,restore,valid,fits,area,fence,hamlets} from '../dist/paddy-grade4.js';

test('LT-037 · cả bốn mùa đều dời được bờ, có tre dư và không cần thêm đất',()=>{
 assert.equal(hamlets.length,4);
 for(let id=0;id<4;id++){
  const starts=new Set(),answers=new Set();
  for(let round=0;round<4;round++){
   const q=season(id,round);
   starts.add(q.start.join());
   assert.ok(q.tiles<q.goal);
   assert.ok(!fits(q,q.start,1));
   const solutions=[[],[]];
   for(let x=1;x<=9;x++)for(let y=1;y<=6;y++){
    const p=[x,y];
    if(fits(q,p,0))solutions[0].push(p);
    if(fits(q,p,1)){
     assert.equal(area(p),q.tiles);
     const left=q.bamboo-fence(p);
     assert.ok(left>=1&&left<=6);
     answers.add(left);solutions[1].push(p);
    }
   }
   for(const [step,plots] of solutions.entries()){
    assert.ok(plots.length);
    for(const plot of plots){
     const s={round,plot,step,last:null};
     assert.deepEqual(restore(id,JSON.stringify(s)),s);
     if(step===0){
      let [w,h]=q.start;
      while(w!==plot[0]){
       const d=Math.sign(plot[0]-w);
       w+=d;h-=d;
       assert.ok(valid(q,[w,h],0));
      }
      assert.equal(h,plot[1]);
     }
    }
   }
  }
  assert.equal(starts.size,4);
  assert.deepEqual(answers,new Set([2,4]));
 }
});
test('LT-037 · lùi sau tải lại, phục hồi bước chia tre và loại dữ liệu hỏng',()=>{
 const s={round:0,step:0,plot:[3,5],last:[4,4]};
 assert.deepEqual(restore(0,JSON.stringify(s)),s);
 for(const step of [2,3]){
  const done={round:0,step,plot:[3,4],last:null};
  assert.deepEqual(restore(0,JSON.stringify(done)),done);
 }
 for(const change of [{round:4},{step:4},{plot:[3,3]},{last:[9,7]},{last:[0,8]},{step:3,last:null},{plot:['3',5]}]){
  assert.deepEqual(restore(0,JSON.stringify({...s,...change})),begin(0));
 }
 assert.deepEqual(restore(0,'{'),begin(0));
});

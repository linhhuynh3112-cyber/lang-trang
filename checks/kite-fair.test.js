import test from 'node:test';
import assert from 'node:assert/strict';
import {field,measure,restore,costs,reel,predictions,succeeds} from '../dist/kite-route.js';

test('Có đường thiếu, dư, vừa đủ. Chỉ cần đổi một cổng sau gió',()=>{
 for(let i=0;i<4;i++)for(let r=0;r<168;r++){
  const run=field(i,r),choices=predictions(run);
  assert.ok(choices[0]<0&&choices.includes(0)&&choices.at(-1)>0);
  for(let path=0;path<8;path++){
   const {rest,legs,stop,fraction}=measure(run,path);
   assert.equal(rest,run.spool-legs[0]-legs[1]-legs[2]);
   assert.ok(choices.includes(rest));
   assert.equal(succeeds(run,rest,rest),rest>=0);
   assert.equal(succeeds(run,rest,rest+1),false);
   if(rest<0){
    assert.ok(stop>=0&&fraction>=0&&fraction<1);
    assert.equal(legs.slice(0,stop).reduce((a,b)=>a+b,0)+legs[stop]*fraction,run.spool);
    continue;
   }
   assert.equal(stop,-1);
   const wind=field(i,r,path);
   assert.ok(measure(wind,path).rest<0);
   const changed=path^(1<<wind.gust);
   assert.equal(measure(wind,changed).rest,0);
   costs(wind.pairs,changed).forEach((cost,j)=>{
    if(j!==wind.gust)assert.equal(cost,legs[j]);
   });
  }
 }
});
test('Săn sao cần ba số đo cộng dồn, thay đường giữa các lần chơi',()=>{
 for(let i=0;i<4;i++){
  const winners=new Set();
  for(let r=0;r<168;r++){
   const run=field(i,r,null,true);
   let count=0;
   for(let path=0;path<8;path++){
    const {rest,legs}=measure(run,path);
    if(rest!==0){assert.ok(!succeeds(run,rest,rest));continue;}
    winners.add(path);count++;
    let m=0;
    for(let j=0;j<3;j++){
     const {start,target,choices}=reel(run,path,j);
     assert.equal(start,m);
     m+=legs[j];
     assert.equal(target,m);assert.ok(choices.includes(m));
     assert.equal(new Set(choices).size,4);
    }
    assert.equal(m,run.spool);
   }
   assert.ok(count>0);
  }
  assert.equal(winners.size,8);
 }
});
test('Khôi phục chỉ nhận các chặng hợp lệ',()=>{
 const draft={path:1,round:0,previous:null,won:true,passed:0};
 const read=(data,stars=false)=>restore(JSON.stringify({...draft,...data}),0,stars);
 assert.deepEqual(read({}),draft);
 assert.equal(read({path:0}).won,false);
 for(const bad of [{round:10000},{path:9},{previous:0},{passed:-1},{passed:2}])assert.equal(read(bad),undefined);
 assert.equal(read({path:7,passed:1},true).won,false);
 assert.equal(read({path:7,passed:3},true).won,true);
 assert.equal(restore('{',1,false),undefined);
});

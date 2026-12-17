import test from 'node:test';
import assert from 'node:assert/strict';
import {trips,stations} from '../dist/rail-grade4.js';
import {stories} from '../dist/print-grade4.js';
import {amount,begin,move,restore,side,values} from '../dist/rail-game.js';
import {railway} from '../dist/rail-art.js';

const routes=[[2,4],[3,4],[1,4],[2,7],[3,6],[5,6],[3,4],[1,4]];
function enter(q,s,n){
 for(const k of String(n))move(q,s,k);
 return move(q,s,'send');
}
test('Bốn ga khớp bưu ảnh. Mỗi chuyến có đúng hai đường, đi được theo cả hai thứ tự',()=>{
 assert.equal(trips.length,8);
 trips.forEach((q,i)=>{
  assert.equal(stories[i].village,stations[q.station][0]);
  const all=Array.from({length:8},(_,j)=>j);
  assert.deepEqual(all.filter(j=>amount(q,j)===q.target),routes[i]);
  assert.equal(new Set(all.map(path=>railway(q,{...begin(),path},false))).size,8);
  const [x,y]=routes[i];
  assert.notEqual(side(x,q.gate),side(y,q.gate));
  for(const pair of [[x,y],[y,x]]){
   const s=begin();
   for(const path of pair){
    if(s.step==='stop'){
     move(q,s,'detour');
     const now=s.path;
     assert.match(move(q,s,'r'+q.gate),/đang sửa/);
     assert.equal(s.path,now);
    }
    for(let j=0;j<3;j++)if(side(path,j)!==side(s.path,j))move(q,s,'r'+j);
    const [a,b,c]=values(q,path);
    assert.ok(move(q,s,q.grouped?'mul':'add'));
    assert.equal(s.step,'plan');
    move(q,s,q.grouped?'add':'mul');
    assert.ok(enter(q,s,q.target));
    assert.equal(s.step,'part');
    s.digits='';
    enter(q,s,q.grouped?a+b:b*c);
    assert.equal(s.step,'count');
    enter(q,s,q.target);
    assert.equal(s.step,path===pair[0]?'stop':'won');
    assert.deepEqual(restore(q,JSON.stringify(s)),s);
   }
   assert.equal(move(q,s,'send'),'');
   assert.equal(s.step,'won');
  }
 });
});

test('Không gửi sai số thư. Gạt một ghi giữ hai ghi khác và bỏ kết quả cũ',()=>{
 const q=trips[0],s=begin();
 move(q,s,'mul');enter(q,s,9);
 assert.ok(enter(q,s,14));move(q,s,'erase');
 assert.match(enter(q,s,1),/thiếu 3/);
 assert.deepEqual(s,begin());
 move(q,s,'mul');move(q,s,'9');
 assert.deepEqual(restore(q,JSON.stringify(s)),s);
 move(q,s,'r2');
 assert.deepEqual(s,{...begin(),path:4});
});

test('Bỏ bản nháp hỏng, đường bị khóa và vé không hợp lệ',()=>{
 for(const raw of ['{',null,'{}',...[
  {path:8},{first:3},{digits:'<img>'},{step:'won',path:4,first:4},
  {step:'won',path:2},{step:'stop',path:4,first:2},{step:'part',digits:'123'}
 ].map(d=>JSON.stringify({...begin(),...d}))])
  assert.deepEqual(restore(trips[0],raw),begin());
});

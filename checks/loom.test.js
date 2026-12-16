import {test} from 'node:test';
import assert from 'node:assert/strict';
import {unit,orders,readPattern,encode,assess} from '../dist/loom-grade4.js';

test('Tám mẫu dệt nhận mọi vị trí sợi đúng, chấm theo diện tích phần giao',()=>{
 assert.equal(unit.grade,4);
 assert.equal(orders.length,8);
 for(const [i,o] of orders.entries()){
  assert.equal(o.inverse,i>=4);
  let ways=0;
  for(let cols=0;cols<2**o.w;cols++)for(let rows=0;rows<2**o.h;rows++){
   let flowers=0;
   for(let x=0;x<o.w;x++)for(let y=0;y<o.h;y++)
    if((cols&1<<x)&&(rows&1<<y))flowers++;
   const p={cols,rows,num:String(flowers),den:String(o.w*o.h)};
   const {area,hint}=assess(o,p);
   assert.equal(area,flowers);
   assert.deepEqual(readPattern(o,encode(p)),p);
   const pass=flowers===o.x*o.y&&cols.toString(2).replaceAll('0','').length===o.x;
   assert.equal(!hint,pass);
   if(pass)ways++;
   assert.ok(assess(o,{...p,den:'0'}).hint);
   assert.ok(assess(o,{...p,num:''}).hint);
  }
  assert.ok(ways>1);
 }
});
test('Phân biệt đáp án tương đương, nhầm tử mẫu và dữ liệu hỏng',()=>{
 const o=orders[0];
 assert.match(assess(o,readPattern(o,'3.3.1.3')).hint,/bằng nhau/);
 assert.match(assess(o,readPattern(o,'3.3.4.7')).hint,/Mẫu số/);
 assert.match(assess(o,readPattern(o,'3.3.5.12')).hint,/giao nhau/);
 for(const bad of [null,'-1.200.4.12','99.3.4.12','3.3.<b>.12','3.3.4.0'])
  assert.ok(assess(o,readPattern(o,bad)).hint);
});

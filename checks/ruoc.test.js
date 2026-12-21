import test from 'node:test';
import assert from 'node:assert/strict';
import {night} from '../dist/ruoc-grade4.js';
import {fresh,restore,obstacle,hint,solve,lengths,error} from '../dist/ruoc-game.js';

for(let i=0;i<4;i++)for(let j=0;j<2;j++)test('Rước rồng '+i+' thế '+j+' có nhiều độ dài',()=>{
 const s=fresh(i,j),q=night(i,j),totals=new Set();
 function visit(p){
  const last=p.at(-1);
  if(last===q.goal){
   const [m,n,total]=lengths(q,p);
   assert.ok(m>0&&n>0);
   assert.equal(m+q.beat+n,total);
   assert.equal(new Set(p).size,p.length);
   assert.ok(p.every(k=>!q.pond.includes(k)));
   const won={...s,done:true,won:true,path:p,values:[m,n,total].map(String)};
   assert.equal(error(q,won),null);
   assert.deepEqual(restore(i,JSON.stringify(won)),won);
   for(const k of [0,1,2]){
    const values=won.values.slice();values[k]='0';
    assert.equal(error(q,{...won,values})[0],k);
    assert.deepEqual(restore(i,JSON.stringify({...won,values})),fresh(i));
   }
   totals.add(total);return;
  }
  for(const cell of [last-5,last+5,last-1,last+1]){
   if(!obstacle(q,p,cell))visit([...p,cell]);
  }
 }
 visit(s.path);
 assert.ok(totals.size>1);
 assert.ok(solve(q,s.path));
});

test('Đi lạc, giữ tới chỗ rẽ. Không xuyên ao, đi chéo, quay vòng hay tới trống sớm',()=>{
 const q=night(0,0);
 assert.match(obstacle(q,[15,16,11],12),/Ao/);
 assert.match(obstacle(q,[15],11),/sát/);
 assert.match(obstacle(q,[15,10],15),/thân/);
 assert.match(obstacle(q,[15,16,17,18],19),/trống/);
 assert.match(obstacle(q,[15,16,17,18,13,8,9],4),/Đèn 1/);
 assert.deepEqual(hint(q,[15,16,11,10,5,0,1,6]),{back:1});
 assert.equal(hint(q,[15,10,5,0,1]).next,2);
 assert.match(obstacle(night(0,1),[4,9,14,13,12,11],10),/sớm 2/);
 assert.match(obstacle(q,[15,10,5,0,1,2,3],8),/Hết/);
});

test('Đường dở và ấn đã có còn nguyên khi trở lại. Loại dữ liệu sai',()=>{
 const s={...fresh(0,0,true),path:[15,16,11]};
 assert.deepEqual(restore(0,JSON.stringify(s)),s);
 for(const v of [{path:[15,0]},{path:[15,16,11,12]},{path:[15,10,15]},{path:[15,16.5]},
  {variant:2},{values:['<b>','','']},{done:true},{path:null}]){
  assert.deepEqual(restore(0,JSON.stringify({...s,...v})),fresh(0));
 }
 assert.deepEqual(restore(0,'{'),fresh(0));
});

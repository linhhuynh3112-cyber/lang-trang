import test from 'node:test';
import assert from 'node:assert/strict';
import {Mesh} from '../dist/world-geometry.js';
import {heritage,ornament,heritageTypes} from '../dist/heritage.js';
import {BUILDINGS,RACES} from '../dist/world.js';

const build=(type,period,planet='earth',level=1,race='human',extra)=>{
 const m=new Mesh(),b={type,level,ornament:extra},part=m.part(b,0,0,0,0);
 heritage(part,b,{period,planet,race});if(extra)ornament(part,b);return m;
};
// Occupied cells seen from the front and from above, ignoring colour.
const outline=m=>{const seen=new Set();for(let i=0;i<m.used;i+=7)seen.add(Math.round(m.buffer[i]*14)+','+Math.round(m.buffer[i+2]*14));return seen;};
const alike=(a,b)=>{let n=0;for(const k of a)if(b.has(k))n++;return n/(a.size+b.size-n);};
const first={library:5,market:5,workshop:5,dock:5,pond:5,hall:6,centre:6,greenhouse:6,station:7};
const styles=[];
for(const type of heritageTypes){
 for(let p=first[type]||1;p<8;p++)styles.push([type,p,'earth']);
 for(const planet of ['moon','mars'])styles.push([type,7,planet]);
}
test('mọi công trình nằm gọn trong ô, chạm đất, đúng số cho cả ba cấp và mọi hướng trang trí',()=>{
 assert.deepEqual([...heritageTypes].sort(),Object.keys(BUILDINGS).filter(t=>!BUILDINGS[t].infra||t==='pond').sort());
 for(const [type,period,planet] of styles){
  let last=0;
  for(let level=1;level<4;level++)for(const extra of [undefined,'flag','lantern','flowers']){
   const m=build(type,period,planet,level,'human',extra);let low=9,top=0;
   for(let i=0;i<m.used;i+=7){
    const [x,y,z]=m.buffer.subarray(i,i+3);
    assert.ok(Math.abs(x)<=.58&&Math.abs(y)<=.58&&z>=-1e-6&&z<2,[type,period,planet,level,x,y,z].join());
    low=Math.min(low,z);top=Math.max(top,z);
   }
   assert.ok(low<.03,type);assert.ok(m.used/7<16000,type+' '+period+' '+m.used/7);
   if(!extra){if(!['garden','plaza','dock','pond'].includes(type))assert.ok(top>=last,type);last=top;}
  }
 }
});
test('cùng thời kỳ thì mỗi loại một dáng, cùng loại thì mỗi thời kỳ và hành tinh một dáng',()=>{
 const shapes=styles.map(s=>[s,outline(build(...s))]);
 for(const [i,[a,m]] of shapes.entries())for(const [b,n] of shapes.slice(0,i)){
  const comparable=a[0]===b[0]||a[1]===b[1]&&a[2]===b[2];
  if(!comparable)continue;
  if(a[0]==='pond'&&b[0]==='pond')continue;
  assert.ok(alike(m,n)<.82,a+' giống '+b+' '+alike(m,n).toFixed(2));
 }
});
test('sáu dân tộc có dấu riêng trên mái và trước nhà',()=>{
 const seen=new Set(Object.keys(RACES).map(r=>{const m=build('house',4,'earth',1,r);return m.used+':'+m.vertices.reduce((a,b)=>a+b,0).toFixed(1);}));
 assert.equal(seen.size,6);
});

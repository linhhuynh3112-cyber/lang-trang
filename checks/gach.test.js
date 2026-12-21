import test from 'node:test';
import assert from 'node:assert/strict';
import {garden,unit} from '../dist/gach-grade4.js';
import {fresh,check,path,covered,cells,place,lake,restore} from '../dist/gach-game.js';

for(let i=0;i<4;i++)for(const v of [0,1]){
 test('Sân '+i+' đề '+v+' · đo, ghép, đổi đơn vị, lưu',()=>{
  const q=garden(i,v),other=garden(i,1-v);
  const {w,h,left,top,area,answer}=q;
  assert.ok(left>0&&top>0);
  assert.notEqual(answer,other.answer);
  assert.notEqual(q.label,other.label);
  const values=[w,h,answer].map(String);
  assert.equal(check(q,values),null);
  assert.equal(check(q,[w+left,h,answer])[0],0);
  assert.equal(check(q,[w,h+top,answer])[0],1);
  assert.equal(check(q,[w,h,w*h])[0],2);
  assert.equal(check(q,[w,h,q.label==='m²'?area*100:area])[0],2);
  const plan=path(q,[]);
  assert.equal(covered(q,plan),area);
  const used=new Set(plan.flatMap(t=>cells(q,t)));
  let alternatives=0;
  for(let j=0;j<w*h;j++){
   assert.equal(used.has(j),!lake(q,j));
   assert.ok(place(q,plan,[j,0]));
   for(const k of [0,1,2]){
    const t=[j,k];
    if(!place(q,[],t)&&path(q,[t]))alternatives++;
   }
  }
  assert.ok(alternatives>plan.length);
  const s={...fresh(v),phase:1,values,tiles:plan.slice(1)};
  const read=a=>restore(JSON.stringify(a),i);
  assert.deepEqual(read(s),s);
  assert.deepEqual(read({...s,tiles:plan.concat(plan)}),fresh());
  assert.deepEqual(read({...s,won:true,phase:2}),fresh());
  const done={...s,won:true,phase:2,tiles:plan};
  assert.deepEqual(read(done),done);
 });
}
test('Không ghi nhận hồ bị lát, vết ngoài sân, số sai và chuỗi lạ',()=>{
 assert.equal(unit.grade,4);
 const q=garden(2,0);
 assert.match(place(q,[],[4,0]),/hồ/);
 assert.match(place(q,[],[3,0]),/vượt/);
 assert.match(place(q,[[0,0]],[1,0]),/chồng/);
 assert.equal(path(q,[[1,0],[4,1]]),null);
 for(const bad of ['{','null',...[{tiles:[[5,0]]},{tiles:[[-1,1]]},{tiles:[[0,3]]},{values:['4','4','<']},{variant:2},{phase:2},{cut:4}].map(x=>JSON.stringify({...fresh(),values:['4','4','12'],phase:1,...x}))])
  assert.deepEqual(restore(bad,2),fresh());
});

import {guide} from '../dist/gach-game.js';
test('Gợi ý cứu sân bị kẹt mà không nhấc hộ, giữ viên đặt sau',()=>{
 const q=garden(2,0),tiles=[[1,0],[4,1],[7,1]];
 assert.deepEqual(guide(q,tiles),{lift:[1,0]});
 assert.deepEqual(tiles,[[1,0],[4,1],[7,1]]);
 assert.deepEqual(guide(q,tiles.slice(1)),{put:[0,0]});
 assert.equal(guide(q,path(q,[])),null);
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newGame,makeVillage,activeVillage} from '../dist/world.js';
import {grove,grovePanel} from '../dist/grove.js';
import {applyPlan,startPlan} from '../dist/plot-plan.js';
import {openShift} from '../dist/shift-planner.js';
import {observe,behaviour} from '../dist/wildlife.js';
import {celebratePeriod} from '../dist/human-history.js';
import {encodeSave,decodeSave} from '../dist/store.js';
const village=()=>newGame('earth','valley','human','female',82);
const panel=s=>grovePanel(s,'Vườn',a=>a).body;
test('A walk saves the wallet, a connected garden changes reserves, both keep the sign',()=>{
 for(const build of [false,true]){
  let s=village();s.counts.math=4;
  const copy=structuredClone(s),{site,index,tile,steps,before,after}=grove(s);
  assert.deepEqual(tile,{x:-4,y:1});
  assert.equal(steps,2);
  assert.match(panel(s),/Còn thiếu 1 giỏ thực phẩm/);
  assert.deepEqual(s,copy);
  if(build)assert.equal(applyPlan(s,startPlan(s,'garden'),tile),'');
  assert.equal(observe(s,{...site,index,planet:'earth',rev:0}),'');
  assert.equal(!!behaviour(activeVillage(s),site,{hour:0,sky:'sun'}).feeding,build);
  const token='earth/0/0/food/plain/1/one';
  assert.equal(openShift(s,token).sent,1);
  assert.match(openShift(s,token),/xử lý/);
  s=decodeSave(encodeSave(s));
  assert.deepEqual(s.supplies,(build?after:before).one.after);
  assert.equal(s.supplies.food,build?3:1);
  assert.equal(!!celebratePeriod(s,1),!build);
  assert.equal(s.supplies.food,1);
  assert.equal(s.wallet.math,build?14:28);
  assert.ok(celebratePeriod(s,1));
 }
});
test('Old villages, changed planet, lost budget and stale plans',()=>{
 const s=village();delete s.history;
 assert.match(panel(s),/Làng thời trung đại|Trung đại|trung đại/);
 const draft=startPlan(s,'garden'),{tile}=grove(s);
 s.worlds.moon=makeVillage('moon','coast',25);
 s.active='moon';s.wallet.math=0;
 assert.ok(applyPlan(s,draft,tile));
 assert.doesNotMatch(panel(s),/grove-plan/);
 assert.match(panel(s),/Mặt Trăng/);
 assert.equal(grove(s).before.one.after.food,1);
 s.active='earth';s.rev++;
 assert.ok(applyPlan(s,draft,tile));
});
test('Technology, eight base periods and four interleaved inventions remain distinct',()=>{
 const s=village();
 for(const [era,lessons,pattern] of [[0,0,/Săn bắt/],[0,4,/Làng nông nghiệp/],[0,14,/Cối xay/],[0,27,/Xe hàng/],[1,70,/Lò bánh/],[2,164,/Kho tuần hoàn/],[3,228,/liên hành tinh/]]){
  s.era=era;s.counts.math=lessons;
  assert.match(panel(s),pattern);assert.match(panel(s),new RegExp('Cấp kỹ thuật '+(era+1)+'/4'));
 }
});
test('A blocked sign does not entice a purchase, no shift can be replayed after depletion',()=>{
 const s=village(),{site}=grove(s);
 for(let x=site.x-2;x<=site.x+2;x++)for(let y=site.y-2;y<=site.y+2;y++)activeVillage(s).buildings[x+','+y]={type:'path',x,y,level:1};
 assert.equal(grove(s).tile,undefined);
 assert.match(panel(s),/Không có ô/);
 const fresh=village();
 assert.equal(openShift(fresh,'earth/0/0/food/plain/1/max').sent,2);
 assert.match(panel(fresh),/Hết lượt/);
 assert.doesNotMatch(panel(fresh),/grove-serve/);
});

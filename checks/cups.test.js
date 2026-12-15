import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {cartMove,initialTrip,trip} from '../dist/cart-journey.js';
import {cartPanel} from '../dist/cart-view.js';
import {encodeSave,decodeSave} from '../dist/store.js';

function counter(round,pieces=[]){
 const s=newGame('earth','valley','human','female',82);
 s.worlds.earth.cartTrip={...initialTrip(),round,stage:'arrived',delivered:true,task:'order',pieces};
 return s;
}
const move=(s,op,value='')=>assert.equal(cartMove(s,'earth',trip(s).rev,op,String(value)),'');
test('swap one cup in any position after reopening, without submitting or paying twice',()=>{
 for(const round of [0,1])for(let i=0;i<2+round;i++){
  const pieces=Array(2+round).fill(0);
  pieces[i]=1;
  const s=counter(round,pieces);
  move(s,'check');
  assert.match(trip(s).feedback,new RegExp('số '+(i+1)+' còn lớn'));
  const reopened=decodeSave(encodeSave(s));
  const rev=trip(reopened).rev;
  move(reopened,'swap',i);
  assert.ok(cartMove(reopened,'earth',rev,'swap',String(i)));
  assert.deepEqual(trip(reopened).pieces,Array(2+round).fill(0));
  assert.deepEqual(trip(reopened).done,[]);
  move(reopened,'check');
  assert.ok(cartMove(reopened,'earth',rev+1,'check',''));
  move(reopened,'activity','order');
  for(let n=0;n<2+round;n++)move(reopened,'piece',0);
  move(reopened,'check');
  assert.deepEqual(trip(reopened).done,['order']);
  assert.deepEqual(reopened.wallet,s.wallet);
  assert.deepEqual(reopened.supplies,s.supplies);
 }
});
test('show countable models only on request, preserve them during packing and vary button order',()=>{
 for(const round of [0,1,2,3]){
  const s=counter(round);
  const html=()=>cartPanel(s).body;
  assert.doesNotMatch(html(),/cup-sample/);
  assert.equal(html().match(/\|piece\|(\d)/)[1],String(round%2));
  move(s,'hint');
  assert.deepEqual(trip(s).pieces,[]);
  move(s,'piece',0);
  const sample=html().match(/class="cup-sample">(.*?)<\/div>/s)[1];
  assert.equal(sample.match(/<svg/g).length,2+round%2);
  assert.ok(sample.includes((2+round%2)+' cốc nhỏ'));
  move(s,'check');
  assert.match(trip(s).feedback,/thiếu/);
  assert.doesNotMatch(html(),/cup-sample/);
 }
});
test('remove just one, reject stale, out-of-range and cross-task changes',()=>{
 const s=counter(0,[0,1,0,0]);
 for(const op of ['swap','remove'])for(const value of ['','-1','0.5','4','x']){
  assert.ok(cartMove(s,'earth',0,op,value));
 }
 move(s,'remove',1);
 assert.ok(cartMove(s,'earth',0,'remove','1'));
 assert.deepEqual(trip(s).pieces,[0,0,0]);
 move(s,'check');
 assert.match(trip(s).feedback,/thừa/);
 move(s,'remove',0);
 move(s,'check');
 assert.equal(trip(s).task,'');
 move(s,'activity','sign');
 move(s,'piece',0);
 assert.ok(cartMove(s,'earth',trip(s).rev,'swap','0'));
 assert.deepEqual(trip(s).pieces,[0]);
});
test('old feedback is consistent with the contents of the bag',()=>{
 const s=counter(1,[1,0]);
 trip(s).feedback='Khách nhấc chiếc cốc lớn ra: “Small, please.”';
 assert.match(cartPanel(s).body,/Cốc số 1 còn lớn/);
 trip(s).feedback='Khách chỉ vào chiếc cốc nhỏ, rồi giơ từng ngón tay.';
 assert.match(cartPanel(s).body,/3 cốc nhỏ/);
});

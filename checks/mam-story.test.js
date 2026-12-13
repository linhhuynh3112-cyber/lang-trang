import test from 'node:test';
import assert from 'node:assert/strict';
import {mamEnd,mamPose} from '../dist/mam-story.js';
import {cartResident} from '../dist/cart-map.js';
import {initialTrip} from '../dist/cart-journey.js';

test('Mầm carries, drops, points, looks up and waits without looping',()=>{
 const poses=[0,.83,2.28,2.9,3.55,12].map(t=>mamPose(t));
 assert.deepEqual(poses.map(p=>p.phase),['carry','drop','point','look-up','wait','wait']);
 assert.ok(poses[0].carrot.z>poses[1].carrot.z);
 assert.ok(poses[1].carrot.y<poses[2].carrot.y);
 assert.ok(poses[2].gaze>poses[4].gaze);
 assert.equal(poses[4].carrot.z,.035);
 assert.deepEqual(poses[4],poses[5]);
 assert.deepEqual(mamPose(0,{reduce:true}),mamPose(mamEnd));
 assert.equal(mamPose(2,{reply:true}).phase,'reply');
});

test('visual state reuses the gardener identity, never changes the trip, and does not replay on reload',()=>{
 const old=globalThis.sessionStorage;
 const store=new Map();
 globalThis.sessionStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 try {
  const v={planet:'earth',terrain:'valley',seed:82,cartTrip:initialTrip()};
  const snapshot=structuredClone(v);
  const init=()=>({v,cartWalk:[[0,0],[0,1],[0,2]],walkers:[{id:0,job:{type:'garden'}}]});
  const scene=init(),first=cartResident(scene,10);
  assert.equal(first.id,0);
  assert.equal(first.mam.phase,'carry');
  assert.equal(cartResident(scene,2350).mam.phase,'point');
  assert.equal(cartResident(init(),100).mam.phase,'wait');
  assert.deepEqual(v,snapshot);
  v.cartTrip.stage='load';assert.equal(cartResident(scene,3000),null);
  v.cartTrip.stage='arrived';v.cartTrip.promise='basket';
  assert.equal(cartResident(scene,3000).mam.phase,'reply');
  assert.equal(cartResident({...scene,guestView:true},3010),null);
 } finally {
  if(old===undefined)delete globalThis.sessionStorage;
  else globalThis.sessionStorage=old;
 }
});

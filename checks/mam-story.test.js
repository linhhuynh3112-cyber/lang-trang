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
 assert.equal(poses[4].carrot.z,.055);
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
  const init=()=>({v,cartWalk:[[0,0],[0,1],[0,2]],mamWalker:{id:0,job:{type:'garden'}}});
  const scene=init(),first=cartResident(scene,10);
  assert.equal(first.id,0);
  assert.equal(first.mam.phase,'carry');
  assert.equal(cartResident(scene,2350).mam.phase,'point');
  assert.equal(cartResident(init(),100).mam.phase,'wait');
  assert.deepEqual(v,snapshot);
  v.cartTrip.stage='load';assert.equal(cartResident(scene,3000),null);
  v.cartTrip.stage='arrived';v.cartTrip.promise='basket';
  assert.equal(cartResident(scene,3000).mam.phase,'repair');
  assert.equal(cartResident({...scene,guestView:true},3010),null);
 } finally {
  if(old===undefined)delete globalThis.sessionStorage;
  else globalThis.sessionStorage=old;
 }
});

test('the reply uses scene time and never replaces Vừng at the table',()=>{
 const v={planet:'earth',seed:91,terrain:'valley',cartTrip:initialTrip()};
 const scene={v,cartWalk:[[0,0],[0,1]],mamWalker:{id:0}};
 cartResident(scene,0);
 Object.assign(scene.mamScene,{answered:true,replyUntil:1100});
 v.cartTrip.stage='load';
 assert.equal(cartResident(scene,500).mam.phase,'reply');
 assert.equal(cartResident(scene,1100),null);
 v.cartTrip.stage='arrived';
 v.cartTrip.promise='table';
 assert.equal(cartResident(scene,2000).mam,null);
 v.cartTrip.promise='basket';
 assert.equal(cartResident(scene,3000).id,0);
 assert.equal(cartResident(scene,4000).mam.carrot.shown,false);
});

test('switching villages mid-drop cannot reset an already seen scene',()=>{
 const old=globalThis.sessionStorage;
 const store=new Map();
 globalThis.sessionStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 try{
  const scene={v:{planet:'earth',seed:82},cartWalk:[[0,0],[0,1]],mamWalker:{id:0}};
  cartResident(scene,0);
  assert.equal(cartResident(scene,900).mam.phase,'drop');
  scene.v={planet:'earth',seed:83};
  assert.equal(cartResident(scene,901).mam.phase,'carry');
  scene.v={planet:'earth',seed:82};
  assert.equal(cartResident(scene,902).mam.phase,'wait');
  scene.reduce=true;
  assert.deepEqual(cartResident(scene,970).mam,mamPose(mamEnd));
 }finally{
  if(old===undefined)delete globalThis.sessionStorage;
  else globalThis.sessionStorage=old;
 }
});

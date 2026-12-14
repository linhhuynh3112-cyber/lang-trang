import test from 'node:test';
import assert from 'node:assert/strict';
import {newGame} from '../dist/world.js';
import {balancePose,cargoPositions} from '../dist/cart-yard.js';
import {dropCommand,overview} from '../dist/cart-load.js';
import {cartPanel} from '../dist/cart-view.js';
import {cartMove,trip,tilt,weights} from '../dist/cart-journey.js';

const fresh=(planet='earth')=>newGame(planet,'valley','human','female',82);
function move(s,op,v=''){
 assert.equal(cartMove(s,s.active,trip(s).rev,op,v),'');
}

test('only Earth loading uses the close courtyard and the original journey confirms departure',()=>{
 for(const planet of ['earth','mars','moon']){
  const s=fresh(planet);
  assert.doesNotMatch(cartPanel(s).body,/yard-view/);
  move(s,'start');
  assert.equal(cartPanel(s).body.includes('yard-view'),planet==='earth');
 }
 for(const k of [-1,1]){
  const s=fresh(),wallet={...s.wallet};
  move(s,'start');
  move(s,'place','0,'+k);move(s,'place','1,'+-k);move(s,'depart');
  assert.equal(trip(s).stage,'load');assert.match(overview(s).label,/Còn 1 giỏ/);
  move(s,'place','2,'+-k);move(s,'depart');
  assert.equal(trip(s).stage,'load');
  assert.equal(overview(s).delta,-4*k);
  assert.match(overview(s).label,k<0?/Phải nặng hơn/:/Trái nặng hơn/);
  const rev=trip(s).rev;
  move(s,'place','1,'+k);
  const saved=structuredClone(s);
  for(const op of ['place','depart']){
   assert.ok(cartMove(s,'earth',rev,op,'1,'+-k));assert.deepEqual(s,saved);
  }
  assert.match(overview(s).label,/Trái 3 kg, phải 3 kg. Xe đã cân/);
  assert.equal(trip(s).stage,'load');
  move(s,'depart');
  assert.equal(trip(s).stage,'road');assert.doesNotMatch(cartPanel(s).body,/yard-view/);
  assert.deepEqual(s.wallet,wallet);assert.equal(s.worlds.earth.shipments,undefined);
 }
});

test('all 27 placements share one pivot with equal arms for first and later loads',()=>{
 const s=fresh();move(s,'start');
 for(let round=0;round<12;round++)for(let n=0;n<27;n++){
  const slots=[1,3,9].map(d=>Math.floor(n/d)%3-1);
  Object.assign(trip(s),{round,slots});
  const {delta,left,right}=overview(s),pose=balancePose(delta);
  assert.equal(delta,right-left);assert.equal(delta,tilt(s,trip(s)));
  assert(Math.abs(pose.angle)<.25);
  assert(Math.abs(Math.hypot(pose.x,pose.drop)-1.96)<1e-8);
  assert.equal(Math.sign(pose.drop),Math.sign(delta));
  const points=cargoPositions(slots,pose);
  assert.equal(new Set(points.map(String)).size,weights(s,trip(s)).length);
  for(let i=0;i<3;i++)for(let j=0;j<i;j++){
   if(slots[i]===slots[j])assert.equal(points[i][2],points[j][2]);
   else if(slots[i]&&slots[j])assert(Math.abs(points[i][2]-points[j][2]+2*slots[i]*pose.drop)<1e-8);
  }
 }
});

test('drag belongs to one pointer, revision and tray, never to a cancelled or stale drag',()=>{
 const start={id:8,i:1,rev:12};
 assert.equal(dropCommand(start,8,12,-1),'earth|12|place|1,-1');
 assert.equal(dropCommand(start,8,12,1),'earth|12|place|1,1');
 for(const args of [[null,8,12,1],[start,9,12,1],[start,8,13,1],[start,8,12,0]]){
  assert.equal(dropCommand(...args),null);
 }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {voyage,canFinish} from '../dist/voyage.js';
import {shoal} from '../dist/fish-run.js';
import {ruler} from '../dist/ruler.js';
import {festivalMesh,lanternPositions} from '../dist/river-lights.js';
import {Mesh} from '../dist/world-geometry.js';
import {newGame} from '../dist/world.js';
import {yardView} from '../dist/yard-view.js';
import {questions} from '../dist/extra-grade4.js';

test('each river course offers distinct flowers and an achievable sum',()=>{
 for(let i=0;i<4;i++)for(let round=0;round<250;round++){
  const {count,numbers,goal,answers,q}=voyage(i);
  assert.equal(new Set(numbers).size,6);
  assert.equal(count,i<2?2:3);
  assert.ok(canFinish(numbers,count,goal));
  assert.equal(answers.filter(x=>x===q.answer).length,1);
  assert.notEqual(voyage(i,q.id).q.id,q.id);
  assert.equal(['Tiếng Việt','Toán','Tiếng Anh'].indexOf(q.subject),i===3?-1:i);
 }
});
test('hints handle a full wrong boat and do not reuse a chosen lotus',()=>{
 assert.equal(canFinish([4,6,7],0,2),false);
 assert.equal(canFinish([4,6,7],2,8),false);
 assert.equal(canFinish([4,6,7],2,13),true);
 assert.equal(canFinish([4,6,7],-1,0),false);
});
test('question choices have one correct answer and are plain text',()=>{
 assert.equal(questions.length,100);
 for(const q of questions){
  assert.equal(new Set(q.choices).size,3);
  assert.ok(q.choices.includes(q.answer));
  for(const value of [q.prompt,q.skill,q.subject,q.explanation,...q.choices])assert.doesNotMatch(value,/<[a-z!]/i);
 }
});
test('8 turns, one divisible fish per turn and a moving target',()=>{
 for(let game=0;game<250;game++){
  let prev=-1;
  for(let turn=0;turn<8;turn++){
   const {factor,fish,winning}=shoal(turn,prev);
   assert.equal(fish.length,3);
   assert.notEqual(winning,prev);
   assert.equal(fish.filter(n=>n%factor===0).length,1);
   assert.equal(fish[winning]%factor,0);
   prev=winning;
  }
 }
});
test('moving the ruler never changes the distance on a shelf or a lantern stand',()=>{
 for(const gap of [2,3,4])for(const start of [1,2,3]){
  const diagram=ruler(gap,start);
  assert.ok(diagram.includes('vạch '+(start+2)+' và '+(start+2+gap)+' xăng-ti-mét'));
  assert.ok(diagram.includes('M'+(91+34*gap)+' 27V99'));
  const origin=start-1;
  const s=yardView({task:'shelf',pieces:[0,origin,0,0]},()=>'',gap);
  assert.ok(s.includes('mặt sàn ở vạch '+origin+' cm, đáy chân phải ở vạch '+(origin+gap)+' cm'));
  assert.ok(s.includes('Chọn vạch ngang sàn'));
 }
});
test('festival markers respect the plaza, reduced motion and focused tasks',()=>{
 const state=newGame('earth','valley','human','female',82);
 const before=JSON.stringify(state),mesh=new Mesh();
 const s={v:state.worlds.earth,riverLights:4,reduce:true,tile:()=>({height:0})};
 const pose=t=>{const out=[];lanternPositions(s,t,(...args)=>out.push(args));return out;};
 assert.deepEqual(pose(0),pose(1));
 festivalMesh(mesh,s,1);
 assert.equal(mesh.tiles.length,4);
 assert.ok(mesh.tiles.every(t=>t.b.type==='plaza'));
 assert.ok(mesh.vertices.every(Number.isFinite));
 s.mamFocus=true;assert.equal(pose(0).length,0);
 assert.equal(JSON.stringify(state),before);
});

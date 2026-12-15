import test from 'node:test';
import assert from 'node:assert/strict';
import {scenes} from '../dist/evidence-grade4.js';
import {questions} from '../dist/extra-grade4.js';
import {decks,hint,start,valid,current,move,explorationBook} from '../dist/exploration.js';
import {newGame} from '../dist/world.js';
import {startPractice,encodeSave} from '../dist/store.js';

test('All grade 4 cards have exactly one answer, a hint, a source and one reachable deck',()=>{
 assert.equal(questions.length,100);
 assert.deepEqual(decks.flatMap(d=>d.items.map(q=>q.id)).sort(),Array.from({length:100},(_,i)=>'LT4-'+String(i+1).padStart(3,'0')));
 assert.deepEqual([0,1,2,3].map(group=>decks.filter(d=>d.group===group).flatMap(d=>d.items).length),[42,20,22,16]);
 assert.deepEqual(decks.filter(d=>d.mission).map(d=>d.items.length),[4,4,4,4]);
 assert.equal(questions.filter(q=>q.difficulty.startsWith('A2')).length,6);
 for(const q of questions){
  assert.equal(q.grade,4);
  assert.ok(q.source&&q.skill&&q.prompt&&q.explanation&&hint(q),q.id);
  assert.equal(new Set(q.choices).size,3);
  assert.equal(q.choices.filter(x=>x===q.answer).length,1);
 }
});

test('First 24 arithmetic keys are independently derived from the story numbers',()=>{
 for(const [i,q] of questions.slice(0,24).entries()){
  const [a,b,c]=q.prompt.match(/\d+/g).map(Number);
  assert.equal(Number(q.answer),[a+b,b-a,a*b,a/b-c][i%4],q.id);
 }
});

test('Every deck can be corrected, resumed and finished once, with just missed cards to review',()=>{
 for(const d of decks){
  let s=start(d);
  const first=s.order[0];
  for(const id of s.order){
   const q=current(d,s);
   const right=id+'-'+q.choices.indexOf(q.answer),wrong=id+'-'+q.choices.findIndex(x=>x!==q.answer);
   const next=id+'-next';
   assert.equal(move(d,s,next),s);
   if(id===first){
    s=move(d,s,wrong);
    assert.equal(move(d,s,wrong),s);
    assert.ok(valid(d,JSON.parse(JSON.stringify(s))));
   }
   s=move(d,s,right);
   assert.ok(s.solved&&valid(d,s));
   assert.equal(move(d,s,right),s);
   if(scenes[id]){
    assert.equal(move(d,s,next),s);
    for(const part of ['apply','clue-'+scenes[id].key,'reason-0','check-'+scenes[id].key+'-0']){
     s=move(d,s,id+'-'+part);
     assert.ok(valid(d,s));
    }
    assert.ok(s.proof.done);
   }
   s=move(d,s,next);
   assert.equal(move(d,s,next),s);
   assert.ok(valid(d,s));
  }
  assert.deepEqual(start(d,s.missed).order,[first]);
  assert.equal(current(d,s),undefined);
  assert.equal(valid(d,{...s,choices:[1,1,2]}),false);
  assert.equal(valid(d,{...s,order:['unknown']}),false);
 }
});

test('Exploration leaves pending work, saved balances and the main revision unchanged',t=>{
 const data=new Map();
 const memory={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 Object.defineProperty(globalThis,'localStorage',{value:memory,configurable:true});
 t.after(()=>delete globalThis.localStorage);
 const s=newGame('earth','valley','human','female',82);
 startPractice(s,'math','m-add');
 const original=encodeSave(s);
 const d=decks[0],one=explorationBook(s),two=explorationBook(s);
 one.action(d.id);two.action(d.id);
 const read=()=>JSON.parse([...data.values()][0]);
 for(const id of read().run.order){
  const q=current(d,read().run);
  one.action(id+'-'+q.choices.indexOf(q.answer));
  two.action(id+'-next');
  one.action(id+'-next');
 }
 assert.equal(data.size,1);
 assert.ok(read().stamp);
 two.action('again');
 assert.ok(read().stamp);
 assert.equal(encodeSave(s),original);
});

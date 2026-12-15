import {test} from 'node:test';
import assert from 'node:assert/strict';
import {scenes} from '../dist/evidence-grade4.js';
import {decks,start,current,valid,move} from '../dist/exploration.js';
import {evidenceBody,evidenceSummary} from '../dist/evidence.js';

function trial(id){
 const d=decks.find(d=>d.items.some(q=>q.id===id));
 const original=start(d,[id]),q=current(d,original);
 const card=move(d,original,id+'-'+q.choices.indexOf(q.answer));
 return {d,q,card,s:move(d,card,id+'-apply')};
}

test('Grade 4 transfer scenes cover exactly six passages and three equal-unit models',()=>{
 const ids=decks.filter(d=>['LT4-039','LT4-092'].includes(d.id)).flatMap(d=>d.items.map(q=>q.id));
 assert.deepEqual(Object.keys(scenes),ids);
 for(const [id,c] of Object.entries(scenes)){
  const {q,s}=trial(id);
  assert.equal(q.grade,4);
  assert.notEqual(c.task,q.prompt);
  assert.equal(new Set(c.reasons).size,3);
  assert.ok(c.hint&&c.why);
  if(!c.parts){
   assert.equal(new Set(c.clues).size,3);
   assert.deepEqual(s.proof.clues,[0,1,2]);
   continue;
  }
  const html=evidenceBody(q,s.proof,()=>'', '');
  assert.equal((html.match(/<i /g)||[]).length,3*c.total);
  assert.equal((html.match(/class="ink"/g)||[]).length,c.parts.reduce((a,b)=>a+b));
  assert.deepEqual(c.parts.filter(n=>id==='LT4-092'?n===Math.max(...c.parts):
   id==='LT4-093'?n===Math.min(...c.parts):n>2&&n<5),[c.parts[c.key]]);
 }
});

test('Only a matching pair advances, including after a wrong reason, reload and a delayed check',()=>{
 for(const [id,c] of Object.entries(scenes)){
  const {d,s}=trial(id);
  for(const i of [0,1,2])for(const j of [0,1,2]){
   const picked=move(d,move(d,s,id+'-clue-'+i),id+'-reason-'+j);
   const checked=move(d,picked,id+'-check-'+i+'-'+j);
   assert.ok(valid(d,checked));
   assert.equal(checked.proof.done,i===c.key&&j===0);
   assert.equal(move(d,checked,id+'-check-'+i+'-'+j),checked);
   let done=checked;
   if(!checked.proof.done){
    assert.equal(move(d,checked,id+'-next'),checked);
    done=JSON.parse(JSON.stringify(checked));
    if(i!==c.key)done=move(d,done,id+'-clue-'+c.key);
    if(j!==0)done=move(d,done,id+'-reason-0');
    assert.equal(move(d,done,id+'-check-'+i+'-'+j),done);
    done=move(d,done,id+'-check-'+c.key+'-0');
   }
   const end=move(d,done,id+'-next');
   assert.equal(end.index,1);
   assert.ok(valid(d,end));
   assert.equal(end.results[id],checked.proof.done?'alone':'guided');
   assert.deepEqual(end.missed,checked.proof.done?[]:[id]);
   assert.equal(move(d,end,id+'-next'),end);
  }
 }
});

test('Old finished runs stay finished and old solved cards open a scene without awarding a result',()=>{
 const {card,d,s}=trial('LT4-039');
 const legacy={...card,index:1,solved:false};
 assert.ok(valid(d,legacy)&&valid(d,card));
 assert.equal(evidenceSummary(legacy),'');
 assert.equal(move(d,card,'LT4-039-next'),card);
 assert.equal(valid(d,{...s,proof:{...s.proof,done:true}}),false);
 assert.equal(valid(d,{...s,proof:{...s.proof,reasons:[1,1,0]}}),false);
 assert.equal(valid(d,{...s,results:{'LT4-039':'alone'}}),false);
});

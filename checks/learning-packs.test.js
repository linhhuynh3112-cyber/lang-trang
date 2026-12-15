import test from 'node:test';
import assert from 'node:assert/strict';
import {createQuestionBank} from '../dist/question-bank.js';
import {learningCoverage} from '../dist/learning-coverage.js';
import {generate,SKILLS} from '../dist/questions.js';
import {newGame} from '../dist/world.js';
import {startPractice,questionFrom,submitLesson,encodeSave,decodeSave} from '../dist/store.js';
import {reviewQueue} from '../dist/skill-reviews.js';

test('coverage enumerates each actual skill, no unnamed groups and no unverified SGK attribution',()=>{
 for(const [subject,skills] of Object.entries(SKILLS)){
  const rows=learningCoverage(subject);
  assert.deepEqual(rows.map(r=>r.id),skills.map(r=>r.id));
  for(const r of rows){
   assert.notEqual(r.group,'Chưa phân nhóm');
   assert.equal(r.lesson,null);
   assert.deepEqual(r.difficulties,['Cơ bản','Nâng cao']);
   for(const difficulty of ['standard','advanced']){
    const q=generate(subject,82,17,2,r.id,difficulty);
    assert.equal(q.skill,r.id);
    for(const x of [q.prompt,q.answer,q.hint,q.explain])assert.ok(x.trim());
    assert.equal(new Set(q.options).size,4);
    assert.ok(q.options.includes(q.answer));
   }
  }
 }
});

test('unpublished grade 5 fixture has its own IDs and never changes grade 4 save, review or pending question',()=>{
 const fixture={math:[{id:'m-add',name:'Mẫu kiểm thử',source:'synthetic',rank:0,
  generate:()=>({prompt:'Mẫu dữ liệu thử',answer:'5',wrong:['2','3','4'],explain:'2 + 3 = 5',hint:'Cộng hai số.'})}]};
 const s=newGame('earth','valley','human','female',82);
 const awards={math:12,vi:10,en:8};
 for(const [subject,skill] of [['math','m-add'],['vi','vi-noun'],['en','en-present']]){
  assert.equal(startPractice(s,subject,skill,true),'');
  const q=questionFrom(s),wrong=q.options.find(x=>x!==q.answer);
  const initialWallet={...s.wallet};
  assert.equal(submitLesson(s,q.id,wrong,awards).correct,false);
  assert.deepEqual(s.wallet,initialWallet);
  assert.equal(submitLesson(s,q.id,q.answer,awards).correct,true);
  assert.ok(s.wallet[subject]>initialWallet[subject]);
  assert.ok(submitLesson(s,q.id,q.answer,awards).error);
  const first=[q.prompt,q.passage,q.answer];
  assert.equal(startPractice(s,subject,skill,true),'');
  const again=questionFrom(s);
  assert.notDeepEqual([again.prompt,again.passage,again.answer],first);
 }
 const due=Date.now()+2*86400000;
 const check=questionFrom(s),before=encodeSave(s),review=reviewQueue(s,due);
 const g5=createQuestionBank(fixture,{},'g5-test');
 const other=g5.generate('math',82,1,0,'g5-test:m-add');
 assert.equal(other.id,'g5-test:math-1');
 assert.equal(other.skill,'g5-test:m-add');
 assert.throws(()=>g5.generate('math',82,1,0,'m-add'),/không thuộc bộ/);
 assert.equal(startPractice(s,'math',other.skill,true),'Em hãy chọn lại kỹ năng.');
 assert.deepEqual(questionFrom(decodeSave(before)),check);
 assert.deepEqual(reviewQueue(s,due),review);
 assert.equal(encodeSave(s),before);
 assert.ok(!JSON.stringify(SKILLS).includes('g5-test'));
});

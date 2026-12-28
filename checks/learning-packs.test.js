import {bookReference} from '../dist/grade4-pages.js';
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
   if(subject==='en'){
    assert.equal(r.lesson,null);
    assert.equal(r.reference,null);
   }else{
    const {volume,page,lesson,scope}=r.reference;
    assert.ok(volume===1||volume===2);
    // Later maths lessons name the lesson only: their printed page is unverified.
    assert.ok(page===null?volume===2&&!r.reference.label.includes('trang'):Number.isInteger(page)&&page>0&&page<147);
    assert.ok(Number.isInteger(lesson)&&lesson>0&&scope.trim());
    assert.equal(r.lesson,lesson);
   }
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

test('LT-017 keeps submitted English pieces separate from edits and choice retries',async()=>{
 const {pieces,challenge}=await import('../dist/challenges.js');
 const {usable}=await import('../dist/store.js');
 for(const skill of ['en-present','en-continuous']){
  const s=newGame('earth','valley','human','female',82),awards={en:8};
  startPractice(s,'en',skill,true,skill==='en-present'?'standard':'advanced');
  const q=questionFrom(s),kind=challenge(q),bank=pieces(q,kind);
  assert.equal(kind,skill==='en-present'?'spell':'tiles');
  const ids=[0];
  assert.equal(submitLesson(s,q.id,bank[0],awards,true,ids).attemptSaved,true);
  ids.push(1);
  const copy=decodeSave(encodeSave(s));
  assert.deepEqual(copy.pending.wrongPieces,[0]);
  for(const bad of [[0,0],[-1],[bank.length],[],['0'],null]){
   const broken=structuredClone(copy);
   broken.pending.wrongPieces=bad;
   assert.equal(usable(broken),false);
  }
  const wrong=q.options.find(x=>x!==q.answer);
  submitLesson(copy,q.id,wrong,awards);
  assert.equal(copy.pending.wrongPieces,undefined);
  submitLesson(copy,q.id,bank[1],awards,true,[1]);
  assert.equal(copy.pending.wrongChoice,undefined);
  assert.deepEqual(copy.pending.wrongPieces,[1]);
  assert.equal(copy.wallet.en,8);
  assert.equal(submitLesson(copy,q.id,q.answer,awards,true).correct,true);
  assert.equal(copy.pending,null);
  assert.ok(submitLesson(copy,q.id,q.answer,awards,true).error);
 }
});

test('present simple revisits change the correct verb while in-progress questions stay fixed',()=>{
 for(const level of ['standard','advanced']){
  for(let seed=1;seed<=100;seed++){
   const s=newGame('earth','valley','human','female',seed);
   startPractice(s,'en','en-present',true,level);
   const first=questionFrom(s);
   assert.equal(submitLesson(s,first.id,first.answer,{en:8}).correct,true);
   startPractice(s,'en','en-present',true,level);
   const next=questionFrom(s);
   assert.equal(next.skill,first.skill);
   assert.notEqual(next.answer,first.answer);
   assert.deepEqual(questionFrom(decodeSave(encodeSave(s))),next);
  }
 }
});

test('LT-022 fraction distractors vary the correct rank without changing the task',()=>{
 for(const id of ['m-fraction-add','m-fraction-multiply'])for(const mode of ['standard','advanced']){
  const counts=[0,0,0,0];
  for(let seed=1;seed<=1000;seed++){
   const args=['math',seed,1,2,id,mode];
   const {options,...q}=generate(...args),{options:original,...old}=generate(...args,true);
   assert.deepEqual(q,old);
   assert.equal(options.indexOf(q.answer),original.indexOf(q.answer));
   assert.equal(new Set(options).size,4);
   const [top,den]=q.answer.split('/').map(Number);
   let rank=0;
   for(const choice of options){
    const [a,b]=choice.split('/').map(Number);
    assert.equal(b,den);
    assert.ok(a>0&&a<b);
    if(a<top)rank++;
   }
   counts[rank]++;
  }
  assert.ok(counts.every(n=>n>150&&n<350),id+' '+mode+' '+counts);
 }
});

test('LT-022 old fraction choices survive a reload and new wrong choices survive retries',()=>{
 for(const legacy of [true,false]){
  const s=newGame('earth','valley','human','female',3);
  s.era=2;
  startPractice(s,'math','m-fraction-multiply',true,'standard');
  if(legacy)delete s.pending.fractionChoices;
  const q=questionFrom(s),awards={math:12};
  assert.deepEqual(q,generate('math',3,1,2,q.skill,'standard',legacy));
  const wrong=q.options.find(v=>v!==q.answer),wallet={...s.wallet};
  assert.equal(submitLesson(s,q.id,wrong,awards).correct,false);
  const copy=decodeSave(encodeSave(s));
  assert.deepEqual(questionFrom(copy),q);
  assert.equal(q.options[copy.pending.wrongChoice],wrong);
  assert.deepEqual(copy.wallet,wallet);
  assert.equal(submitLesson(copy,q.id,q.answer,awards).correct,true);
  assert.ok(submitLesson(copy,q.id,q.answer,awards).error);
  assert.equal(copy.wallet.math,wallet.math+12);
  startPractice(copy,'math',q.skill,true,'advanced');
  assert.equal(copy.pending.fractionChoices,2);
 }
});

test('printed Grade 4 pages are keyed by skill, including partial matches and repeated lesson numbers',()=>{
 const rows=[...learningCoverage('math'),...learningCoverage('vi')];
 const ref=id=>rows.find(row=>row.id===id).reference;
 assert.equal(rows.filter(r=>r.reference).length,59);
 assert.equal(ref('m-fraction-add').label,'Tập 2 · Bài 60 · trang 74');
 assert.equal(ref('m-fraction-multiply').label,'Tập 2 · Bài 63 · trang 86');
 assert.match(ref('m-round').scope,/hàng chục/);
 assert.equal(ref('vi-noun').page,9);
 assert.equal(ref('vi-topic').page,10);
 assert.equal(ref('vi-predicate').volume,2);
});

test('printed references follow actual units and omit unverified variants',()=>{
 const seen=new Set();
 for(const level of ['standard','advanced'])for(let seed=1;seed<=120;seed++){
  for(const id of ['m-round','m-unit']){
   const q=generate('math',seed,1,2,id,level);
   const ref=bookReference(id,q.prompt);
   const page=id==='m-round'?(q.prompt.includes('hàng chục')?21:null):
    q.prompt.includes('m²')?61:q.prompt.includes('giây')?66:q.prompt.includes('giờ')?113:
    /yến|tạ/.test(q.prompt)?56:q.prompt.includes('kg')?125:null;
   assert.equal(ref?.page??null,page,q.prompt);
   seen.add(page);
  }
 }
 assert.equal(seen.size,7);
 assert.equal(bookReference('grade5:m-add'),null);
});

test('LT-023 reading varies the purpose, keeps all four plausible choices and uses past events',()=>{
 const reasons=new Map(),scenes=new Set(),choices=new Set();
 for(let seed=1;seed<=1000;seed++){
  const basic=generate('vi',seed,1,1,'vi-reading','standard');
  assert.doesNotMatch(basic.passage,/Ngày mai/);
  assert.ok(basic.passage.includes('đến '+basic.answer+'.'));
  assert.ok(basic.passage.includes(basic.prompt.split(' ')[0]+' mang'));
  assert.equal(new Set(basic.options).size,4);
  const q=generate('vi',seed,1,1,'vi-reading','advanced');
  assert.equal(new Set(q.options).size,4);
  assert.ok(q.options.includes(q.answer));
  choices.add(q.options.slice().sort().join('|'));
  scenes.add(q.passage);
  reasons.set(q.answer,(reasons.get(q.answer)||0)+1);
 }
 assert.equal(choices.size,1);
 assert.equal(scenes.size,8);
 assert.equal(reasons.size,4);
 assert.ok([...reasons.values()].every(n=>n>150&&n<350));
 assert.equal(bookReference('vi-reading').label,'Tập 2 · Bài 3 · trang 17');
});

test('LT-023 both versions survive a reload, journal reconstruction, self-correction and review',()=>{
 for(const mode of ['standard','advanced'])for(const legacy of [true,false]){
  const s=newGame('earth','valley','human','female',7),skill='vi-reading',awards={vi:10};
  s.era=1;startPractice(s,'vi',skill,true,mode);
  if(legacy)delete s.pending.readingVersion;
  const first=questionFrom(s),before=s.wallet.vi;
  if(legacy&&mode==='standard')assert.match(first.passage,/^Ngày mai, Hoa/);
  if(legacy&&mode==='advanced')assert.match(first.answer,/thời tiết/);
  const wrong=first.options.find(v=>v!==first.answer);
  assert.equal(submitLesson(s,first.id,wrong,awards).correct,false);
  const copy=decodeSave(encodeSave(s));
  assert.deepEqual(questionFrom(copy),first);
  assert.equal(first.options[copy.pending.wrongChoice],wrong);
  assert.equal(copy.wallet.vi,before);
  assert.ok(submitLesson(copy,first.id,first.answer,awards).correct);
  assert.ok(submitLesson(copy,first.id,first.answer,awards).error);
  assert.equal(copy.wallet.vi,before+(mode==='advanced'?16:10));
  const [r]=copy.practiceHistory;
  assert.equal(r.readingVersion,legacy?undefined:2);
  assert.deepEqual(generate('vi',copy.seed,r.serial,r.level,skill,mode,r.readingVersion!==2),first);
  startPractice(copy,'vi',skill,true,mode);
  assert.equal(copy.pending.readingVersion,2);
  assert.notEqual(questionFrom(copy).answer,first.answer);
 }
});

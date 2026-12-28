import test from 'node:test';
import assert from 'node:assert/strict';
import {generate,SKILLS} from '../dist/questions.js';
import {hk2Math} from '../dist/hk2-math.js';
import {hk2Vi} from '../dist/hk2-vi.js';
import {hk2En} from '../dist/hk2-en.js';
import {guidedStep} from '../dist/guided-step.js';

const nums=s=>(s.replace(/(\d) (?=\d{3}(?!\d))/g,'$1').match(/\d+/g)||[]).map(Number);
const one=s=>{const [a,b=1]=s.replaceAll(' ','').split('/').map(Number);return a/b;};
const each=(id,level,run)=>{for(let i=0;i<300;i++)run(generate('math',41+i,i,2,id,level));};
const near=(a,b,q)=>assert.ok(Math.abs(a-b)<1e-9,q.prompt+' → '+q.answer);

test('second term maths answers are recomputed from the numbers a child can see',()=>{
 const check={
  'm-powers':[q=>{const [a,b]=nums(q.prompt);return q.prompt.includes('×')?a*b:a/b;},q=>{const [a,b,c]=nums(q.prompt);return a*b-c;}],
  'm-two-digit':[q=>{const [a,b]=nums(q.prompt);return a*b;},q=>{const [a,b,c]=nums(q.prompt);return a*b+c;}],
  'm-divide-two':[q=>{const [a,b]=nums(q.prompt);return a/b;},q=>{const [a,b]=nums(q.prompt);return Math.ceil(a/b);}],
  'm-estimate':[q=>{const [a,b]=nums(q.prompt);return Math.round(a/10)*Math.round(b/10)*100;},q=>{const [a,b]=nums(q.prompt);return Math.round(a/1000)*1000*b;}],
  'm-unit-rate':[q=>{const [a,b,c]=nums(q.prompt);return b/a*c;},q=>{const [a,b,c]=nums(q.prompt);return c/(b/a);}],
  'm-fraction-division':[q=>{const [a,b]=nums(q.prompt);return a/b;},q=>{const [a,b]=nums(q.prompt);return a/b;}],
  'm-fraction-equal':[q=>{const [a,b]=nums(q.prompt);return a/b;},q=>{const [a,b,d]=nums(q.prompt);return a*d/b;}],
  'm-fraction-simplify':[q=>{const [a,b]=nums(q.prompt);return a/b;},q=>{const [a,b]=nums(q.prompt);return b/a;}],
  'm-fraction-sum':[q=>{const [a,b,c,d]=nums(q.prompt);return a/b+c/d;},q=>{const [a,b,c,d]=nums(q.prompt);return a/b+c/d;}],
  'm-fraction-subtract':[q=>{const [a,b,c,d]=nums(q.prompt);return a/b-c/d;},q=>{const [a,b,c,d]=nums(q.prompt);return a/b-c/d;}],
  'm-fraction-divide':[q=>{const [a,b,c,d]=nums(q.prompt);return a*d/(b*c);},q=>{const [a,b,c]=nums(q.prompt);return a/(b/c);}],
  'm-fraction-of':[q=>{const [a,b,c]=nums(q.prompt);return c*a/b;},q=>{const [c,a,b]=nums(q.prompt);return c-c*a/b;}]
 };
 for(const [id,pair] of Object.entries(check))pair.forEach((expected,hard)=>each(id,hard?'advanced':'standard',q=>{
  near(one(q.answer),expected(q),q);
  // No other choice may be worth the same, even written differently.
  for(const o of q.options)if(o!==q.answer)assert.ok(Math.abs(one(o)-expected(q))>1e-9,q.prompt+' cũng đúng: '+o);
 }));
});
test('a simplified fraction is fully simplified and expressions have one equal choice',()=>{
 const g=(a,b)=>b?g(b,a%b):a;
 for(const level of ['standard','advanced'])each('m-fraction-simplify',level,q=>{const [a,b]=nums(q.answer);assert.equal(g(a,b),1);});
 const value=e=>Function('return '+e.replaceAll('×','*'))();
 for(const id of ['m-properties','m-distribute'])each(id,'standard',q=>{
  const goal=value(id==='m-properties'?q.prompt.match(/tính (.*?) nhanh/)[1]:q.prompt.match(/^(.*?) bằng/)[1]);
  assert.deepEqual(q.options.filter(o=>value(o)===goal),[q.answer]);
 });
 each('m-fraction-order','standard',q=>{
  const [a,b,c,d]=nums(q.prompt);assert.equal(q.answer.includes('>'),a/b>c/d);
 });
 each('m-fraction-common','standard',q=>{
  const [a,b,c,d]=nums(q.prompt),right=q.options.filter(o=>{const [w,x,y,z]=nums(o);return x===z&&w/x===a/b&&y/z===c/d;});
  assert.deepEqual(right,[q.answer]);
 });
 each('m-chart','advanced',q=>{const v=nums(q.prompt).slice(0,4);assert.equal(nums(q.answer)[0],v.reduce((a,b)=>a+b));});
});
test('every new skill has a lesson, a first step and several different questions',()=>{
 for(const [subject,pack] of [['math',hk2Math],['vi',hk2Vi],['en',hk2En]])for(const id of Object.keys(pack)){
  assert.ok(SKILLS[subject].some(s=>s.id===id));
  for(const level of ['standard','advanced']){
   const seen=new Set();
   for(let i=0;i<150;i++){
    const q=generate(subject,7+i,i,2,id,level);
    seen.add(q.prompt+q.passage+q.answer+q.options);
    const step=guidedStep(q);
    assert.ok(step.options.includes(step.right));
    const told=q.options.filter(o=>q.hint.includes('“'+o+'”'));
    assert.ok(told.length!==1||told[0]!==q.answer||subject==='vi',id+': '+q.hint);
   }
   assert.ok(seen.size>=12,id+' '+level+' '+seen.size);
  }
 }
});

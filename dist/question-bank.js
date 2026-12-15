// Stateless question engine. Additional packs must use a distinct namespace;
// only the original pack may use the existing, unprefixed Grade 4 save IDs.
export function hash(value) {
  let h=2166136261;
  for(const ch of String(value)) h=Math.imul(h^ch.codePointAt(0),16777619);
  return h>>>0;
}
export function random(seed) {
  let state=seed>>>0;
  return () => {
    state=(state+0x6D2B79F5)>>>0;
    let x=Math.imul(state^(state>>>15),state|1);
    x^=x+Math.imul(x^(x>>>7),x|61);
    return ((x^(x>>>14))>>>0)/4294967296;
  };
}
export function createQuestionBank(tasks,variants={},namespace=''){
 if(namespace&&!/^[a-z][a-z0-9-]*$/.test(namespace))throw new Error('Mã bộ học liệu không hợp lệ.');
 const prefix=namespace?namespace+':':'';
 const catalog=Object.fromEntries(Object.entries(tasks).map(([subject,entries])=>{
  if(!entries.length||new Set(entries.map(t=>t.id)).size!==entries.length)throw new Error('Bộ học liệu thiếu hoặc trùng kỹ năng.');
  return [subject,entries.map(row=>({...row}))];
 }));
 const skills=Object.freeze(Object.fromEntries(Object.entries(catalog).map(([subject,entries])=>[subject,
  Object.freeze(entries.map(({id,name,source,rank})=>Object.freeze({id:prefix+id,name,source,rank})))])));
 function generate(subject,seed,serial,level=0,requestedSkill='',difficulty='standard'){
  const rng=random(hash(`${prefix}${seed}|${subject}|${serial}`));
  const n=(min,max)=>min+Math.floor(rng()*(max-min+1));
  const p=(array)=>array[n(0,array.length-1)];
  const shuffle=(array)=>{
   const result=[...array];for(let i=result.length-1;i>0;i--){const j=n(0,i);[result[i],result[j]]=[result[j],result[i]];}
   return result;
  };
  const available=Object.hasOwn(catalog,subject)?catalog[subject]:null;
  if(!available)throw new Error('Môn học không hợp lệ.');
  const eligible=available.filter(t=>t.rank<=Math.min(2,level+1));
  const requested=available.find(t=>prefix+t.id===requestedSkill);
  if(namespace&&requestedSkill&&!requested)throw new Error('Kỹ năng không thuộc bộ này.');
  const entry=requested??eligible[serial%eligible.length];
  if(!entry)throw new Error('Chưa có kỹ năng cho mức này.');
  const params={n,p,shuffle,level};
  const advanced=difficulty==='advanced';
  const {wrong,...value}=advanced&&variants[subject]?variants[subject](entry.id,params):entry.generate(params);
  if(advanced&&variants[subject])value.difficulty='advanced';
  const options=shuffle([value.answer,...new Set(wrong.filter(x=>x!==value.answer))]).slice(0,4);
  if(options.length!==4||!options.includes(value.answer))throw new Error(`Phương án chưa hợp lệ: ${entry.id}`);
  return {...value,options,subject,skill:prefix+entry.id,skillName:entry.name,source:entry.source,id:`${prefix}${subject}-${serial}`};
 }
 return Object.freeze({skills,generate});
}

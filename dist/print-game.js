export const draft=q=>({stage:0,picks:q.first.map((v,i)=>(v+1+(i+q.proof+q.change+1)%2)%3)});
const mismatch=(picks,target)=>target.findIndex((n,i)=>picks[i]!==n);
export function restorePrint(q,raw){
 try{
  const {stage,picks}=JSON.parse(raw);
  if([0,1,2,3].includes(stage)&&Array.isArray(picks)&&picks.length===4&&
     picks.every(v=>[0,1,2].includes(v))&&
     (stage!==1||mismatch(picks,q.first)<0)&&(stage!==3||mismatch(picks,q.final)<0))
   return {stage,picks};
 }catch{/* Use a fresh sheet if the local draft is unreadable. */}
 return draft(q);
}
export function checkPrint(q,s,proof){
 if(s.stage===3)return;
 if(s.stage===1){
  if(proof!==q.proof)return proof;
 }else{
  const wrong=mismatch(s.picks,s.stage===2?q.final:q.first);
  if(wrong>=0)return wrong;
 }
 s.stage++;
}

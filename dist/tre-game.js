import {request} from './tre-grade4.js';
export const fresh=(variant=0,won=false)=>({variant,won,phase:0,a:3,b:7,pins:[]});
export const lengths=(s,q)=>[s.a,s.b-s.a,q.total-s.b];
export const span=(q,i)=>q.marks[i+1]-q.marks[i];
export const gap=(s,q)=>lengths(s,q).findIndex((n,i)=>n!==span(q,i));
export const proof=(pins,q)=>pins.length===2&&[q.ask,q.ask+1].every(i=>pins.includes(i));
export function restore(raw,id){
 try{
  const s=JSON.parse(raw);
  if(![0,1].includes(s.variant)||![0,1,2,3,4].includes(s.phase)||typeof s.won!=='boolean')return fresh();
  const q=request(id,s.variant,s.phase>=2);
  if(!Number.isInteger(s.a)||!Number.isInteger(s.b)||s.a<1||s.a>=s.b||s.b>=q.total)return fresh();
  if(!Array.isArray(s.pins)||s.pins.length>2||s.pins.some(i=>![0,1,2,3].includes(i))||new Set(s.pins).size!==s.pins.length)return fresh();
  if(s.phase>=3&&!proof(s.pins,q)||s.phase===4&&!s.won)return fresh();
  if((s.phase===1||s.phase===4)&&gap(s,q)!==-1)return fresh();
  if(s.phase===2&&gap(s,request(id,s.variant,false))!==-1)return fresh();
  return s;
 }catch{return fresh()}
}
export function select(pins,i){
 if(pins.includes(i))return pins.filter(n=>n!==i);
 return pins.length<2?[...pins,i]:pins;
}
export function explain(s,q,i){
 const delta=lengths(s,q)[i]-span(q,i);
 return 'Nhịp '+(i+1)+(delta<0?' thiếu ':' thừa ')+Math.abs(delta)+' m. '+(i===0?'Dời vết A.':i===1?'Giữ A, dời B.':'Dời vết B.');
}

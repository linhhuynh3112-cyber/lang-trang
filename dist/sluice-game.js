import {plan} from './sluice-grade4.js';

export const begin=(id,round=0)=>({round,step:0,answers:["",""],active:0,ready:false,depth:plan(id,round).initial,size:1});
export function recover(id,raw){
 try{
  const s=JSON.parse(raw);
  if(![0,1,2,3].includes(s.round)||![0,1,2].includes(s.step)||![1,3].includes(s.size)||
   !Array.isArray(s.depth)||s.depth.length!==3||!s.depth.every(n=>Number.isInteger(n)&&n>=0&&n<=12))return begin(id);
  if(![0,1].includes(s.active)||typeof s.ready!=='boolean'||!Array.isArray(s.answers)||
    s.answers.length!==2||!s.answers.every(a=>typeof a==='string'&&/^\d{0,2}$/.test(a)))return begin(id);
  const q=plan(id,s.round);
  if(s.ready&&(!s.step||errorIndex(q,s)!==-1))return begin(id);
  if(s.step===1&&!s.ready&&q.first.some((n,i)=>n!==s.depth[i]))return begin(id);
  if(s.step===2){
   if(!s.ready)return begin(id);
   if(!plan(id,s.round).final.every((n,i)=>s.depth[i]===n))return begin(id);
  }else if(s.depth.reduce((a,b)=>a+b)!==21)return begin(id);
  return s;
 }catch{return begin(id);}
}
export function pump(s,from,to){
 if((s.step===1&&!s.ready)||s.step===2||Math.abs(from-to)!==1||![from,to].every(i=>[0,1,2].includes(i)))return false;
 if(s.depth[from]<s.size||s.depth[to]+s.size>12)return false;
 s.depth[from]-=s.size;s.depth[to]+=s.size;
 return true;
}
export const forecast=(q,s)=>s.depth.map((d,i)=>d+(s.step===1?q.change[i]:0));
export function testFlow(q,s){
 if(s.step===2||(s.step===1&&!s.ready))return false;
 const expected=s.step?q.final:q.first;
 const next=forecast(q,s);
 if(next.some((v,i)=>v!==expected[i]))return false;
 s.depth=next;s.step++;s.size=1;
 return true;
}

export function errorIndex(q,s){
 return [0,2].findIndex((i,j)=>Number(s.answers[j])+q.change[i]!==q.final[i]);
}
export function predict(q,s){
 const i=errorIndex(q,s);
 if(i<0)s.ready=true;
 else s.active=i;
 return i;
}

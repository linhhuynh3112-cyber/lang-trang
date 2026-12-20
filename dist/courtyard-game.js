import {jobs,pairs,tales} from './courtyard-grade4.js';

export const begin=(round=0,star=false)=>({round,star,at:null,stage:[0,0],first:null,complete:false,parts:[null,null]});
const valid=(i,n)=>Number.isInteger(i)&&i>=0&&i<n;
export const ready=s=>s.stage.every(x=>x===3);
export const won=s=>ready(s)&&s.parts[0]===0&&s.parts[1]===1&&s.star&&s.complete;
export function restore(raw){
 let star=false;
 try{
  const s=JSON.parse(raw);
  star=s.star===true;
  if(typeof s.complete!=="boolean"||(s.complete&&!won(s))||!valid(s.round,2)||typeof s.star!=='boolean'||![s.at,s.first].every(i=>i===null||valid(i,2))||
   ![s.stage,s.parts].every(a=>Array.isArray(a)&&a.length===2)||!s.stage.every(i=>valid(i,4))||
   !s.parts.every(i=>i===null||valid(i,4))||(!ready(s)&&s.parts.some(i=>i!==null))||
   (s.first===null?s.stage.includes(3):s.stage[s.first]!==3)||
   (s.at!==null&&s.stage[s.at]===3))return begin(0,star);
  return s;
 }catch{return begin(0,star)}
}
export function scene(id,s){
 const pair=pairs[id][s.round],i=(id+2*s.round)%4;
 const [action,cause,goal]=tales[i];
 const order=(id+s.round)%2?[1,0]:[0,1];
 return {pair,action,order,words:[cause,goal,...tales[(i+1)%4].slice(1)]};
}
export function help(pair,s,n){
 const i=pair[s.at],j=jobs[i],step=s.stage[s.at];
 if(step===1&&n!==i)return jobs[n].tool+' chưa giải quyết được việc này. '+j.sign;
 if(step!==1&&n!==2*i+step/2){
  if(n%2!==step/2)return step===0?'Đó là điều bạn muốn đạt được. Tìm điều đã xảy ra.':'Đó là nguyên nhân. Bạn làm thế để làm gì?';
  return 'Chi tiết này thuộc về '+jobs[Math.floor(n/2)].who+'. '+j.who+' nói gì nhỉ?';
 }
 s.stage[s.at]++;
 if(step===2){s.first??=s.at;s.at=null;}
 return '';
}
export function finish(s){
 const k=s.parts.findIndex((n,i)=>n!==i);
 if(k<0){s.star=true;s.complete=true;return null;}
 return k;
}

import {trip} from './chart-grade4.js';

export const start=(round=0)=>({round,leg:0,route:[null,null],digits:['',''],active:0});
export const levels=([d,h],tide)=>[d+tide,h-tide];
export function obstacle(q,s,row){
 const side=s.route[row];
 if(side===null)return -2;
 const now=levels(q.gates[row][side],s.leg?q.change:0);
 return now.findIndex((v,i)=>v<q.need[i]);
}
export function restore(id,raw){
 try{
  const s=JSON.parse(raw);
  const pair=(a,test)=>Array.isArray(a)&&a.length===2&&a.every(test);
  if(!Number.isInteger(s.round)||s.round<0||s.round>11||![0,1,2].includes(s.leg)||
    !pair(s.route,v=>[null,0,1].includes(v))||![0,1].includes(s.active)||
    !pair(s.digits,v=>typeof v==='string'&&/^\d{0,2}$/.test(v)))return start();
  if(s.leg===2){
   const q=trip(id,s.round);
   if([0,1].some(i=>obstacle(q,s,i)!==-1)||wrongGauge(q,s)!==-1)return start();
  }
  return s;
 }catch{return start();}
}
function wrongGauge(q,s){
 return levels(q.gates[1][s.route[1]],q.change).findIndex((v,i)=>v!==Number(s.digits[i]));
}
export function sail(q,s){
 if(s.leg===2)return {arrived:false};
 const row=(s.leg?[1,0]:[0,1]).find(i=>obstacle(q,s,i)!==-1);
 if(row!==undefined)return {row,problem:obstacle(q,s,row)};
 if(s.leg===1){
  const i=wrongGauge(q,s);
  if(i!==-1){s.active=i;return {gauge:i};}
 }
 s.leg++;
 return {arrived:true};
}

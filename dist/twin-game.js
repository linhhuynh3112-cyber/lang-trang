import {journey} from './twin-grade4.js';

export const fresh=(round=0,earned=false)=>({mask:21,phase:0,round,earned});
export const aboard=(mask,i)=>Boolean(mask & (1<<i));
export function times(q,s){
 const drift=s.phase?q.tide:0;
 const rowing=[q.dragon+drift,q.lotus-drift],totals=rowing.slice();
 q.lights.forEach((n,i)=>{totals[aboard(s.mask,i)?0:1]+=n});
 return {rowing,totals,ok:totals.every(v=>v===q.goal)};
}
export function restore(id,raw){
 try{
  const s=JSON.parse(raw);
  if(!s||![0,1].includes(s.round)||![0,1,2].includes(s.phase)||
     !Number.isInteger(s.mask)||s.mask<0||s.mask>63||typeof s.earned!=='boolean')return fresh();
  if(s.phase===2&&(!s.earned||!times(journey(id,s.round),s).ok))return fresh();
  return s;
 }catch{return fresh()}
}
export function report(q,s){
 const {totals,ok}=times(q,s);
 if(ok)return s.phase?'Cả hai kịp trống!':'Cùng tới đúng giờ!';
 const delta=totals[0]-q.goal;
 return (delta>0?'Rồng muộn, Sen sớm':'Sen muộn, Rồng sớm')+' '+Math.abs(delta)+' giây. Chuyển bớt việc từ thuyền muộn.';
}
export function finish(q,s){
 if(s.phase===2||!times(q,s).ok)return false;
 s.phase++;
 if(s.phase===2)s.earned=true;
 return true;
}

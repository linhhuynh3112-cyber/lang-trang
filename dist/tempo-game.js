import {rounds,program} from './tempo-grade4.js';
export const fresh=(round=0,badge=false)=>({round,badge,lead:null,step:0,values:['','']});
export const duration=n=>n<60?n+' giây':Math.floor(n/60)+' phút'+(n%60?' '+n%60+' giây':'');
export function plan(q,s){
 const first=q.lengths[s.lead],second=q.lengths[1-s.lead];
 const change=first+(s.step?q.extra:0),end=change+second;
 return {first,second,change,end,answer:s.step<2?[change,end]:[Math.floor(end/60),end%60]};
}
export function restore(id,raw){
 let badge=false;
 try{
  const s=JSON.parse(raw);
  badge=s.badge===true;
  if(typeof s.badge!=='boolean'||!Number.isInteger(s.round)||s.round<0||s.round>=rounds||
    ![0,1,2,3].includes(s.step)||![0,1,null].includes(s.lead)||!Array.isArray(s.values)||
    s.values.length!==2||!s.values.every(v=>typeof v==='string'&&/^(?:0|[1-9]\d{0,2})?$/.test(v))||
    (s.lead===null&&(s.step||s.values.some(Boolean))))return fresh(0,badge);
  if(s.step===3&&(!badge||problem(program(id,s.round),s)))return fresh(0,badge);
  return s;
 }catch{return fresh(0,badge)}
}
export function problem(q,s){
 const {answer}=plan(q,s),slot=s.values.findIndex((v,i)=>v!==String(answer[i]));
 if(slot<0)return null;
 const v=s.values[slot],delta=Number(v)-answer[slot];
 if(!v)return {slot,text:'Điền số vào ô đang sáng.'};
 if(s.step>=2){
  if(slot&&Number(v)>=60)return {slot,text:'Đủ 60 giây phải đổi thành 1 phút nữa.'};
  return {slot,text:(slot?'Giây lẻ':'Số phút')+(delta>0?' đang thừa.':' còn thiếu.')+' Mỗi vòng kim là 60 giây.'};
 }
 return {slot,text:(slot?'Hạ màn ': 'Bạn sau vào ')+(delta<0?'sớm':'muộn')+' '+Math.abs(delta)+' giây. '+
  (slot?'Tính cả hai tiết mục.':delta<0?'Hai màn bị chồng.':'Sân khấu bị trống.')};
}
export function advance(q,s){
 const error=problem(q,s);
 if(error)return error;
 if(s.step<3)s.step++;
 if(s.step===2)s.values=['',''];
 if(s.step===3)s.badge=true;
 return null;
}

import {itinerary,recollect,rounds,times,piers,questions} from './ferry-grade4.js';

export const begin=(round=0,stamp=null)=>({round,stamp,step:0,choice:[null,null],proof:null,parts:[null,null]});
const valid=(n,length)=>Number.isInteger(n)&&n>=0&&n<length;
export function problem(q,s){
 const {ask,goal}=q.legs[s.step];
 if(s.proof===null)return 'Chọn cụm từ trả lời “'+questions[ask]+'” trên vé.';
 if(s.proof!==ask)return (s.proof===2?'Đó là phần kể ai làm gì.':'Cụm ấy trả lời “'+questions[s.proof]+'”.')+' Tìm '+(ask?'nơi chốn.':'thời gian.');
 const errors=goal.map((v,i)=>v!==s.choice[i]);
 if(!errors.some(Boolean))return '';
 if(s.step===3&&errors[1-q.change])return q.change?'Giữ giờ cũ. Chỉ bến hẹn thay đổi.':'Giữ bến cũ. Chỉ giờ hẹn thay đổi.';
 if(errors.every(Boolean))return 'Đọc cả hai trạng ngữ để chọn giờ và bến.';
 return errors[0]?'Đúng bến rồi! Xem lại lúc nào.':'Đúng giờ rồi! Xem lại ở đâu.';
}
export function advance(s){
 s.step++;
 if(s.step===5)s.stamp=s.round;
 else if(s.step===4)return;
 else {
  s.proof=null;
  if(s.step!==3)s.choice=[null,null];
 }
}
export function restore(id,raw){
 let stamp=null;
 try{
  const s=JSON.parse(raw);
  if(valid(s.stamp,rounds))stamp=s.stamp;
  if(!valid(s.round,rounds)||!valid(s.step,6)||!Array.isArray(s.choice)||s.choice.length!==2||
     !s.choice.every((x,i)=>x===null||valid(x,i?piers.length:times.length))||
     !(s.proof===null||valid(s.proof,3)))return begin(0,stamp);
  if(!Array.isArray(s.parts)||s.parts.length!==2||!s.parts.every(x=>x===null||valid(x,4)))return begin(0,stamp);
  const q=itinerary(id,s.round);
  if(s.step>=4&&problem(q,{...s,step:3}))return begin(0,stamp);
  if(s.step===5&&(stamp!==s.round||mistake(recollect(id,s.round,q),s.parts)))return begin(0,stamp);
  return {round:s.round,step:s.step,choice:s.choice,proof:s.proof,stamp,parts:s.parts};
 }catch{return begin(0,stamp);}
}

export const wrongSlot=(card,parts)=>card.answer.findIndex((v,i)=>parts[i]!==v);
export function mistake(card,parts){
 const i=wrongSlot(card,parts);
 if(i!==-1){
  const word=parts[i],target=card.answer[i];
  const slot='Ô '+(i+1);
  if(word===null)return slot+' còn trống. Chọn cụm trả lời “'+questions[target%2]+'”';
  if(word%2!==target%2)return slot+' cần '+(target%2?'nơi chốn.':'thời gian.');
  return slot+' kể lần đón bạn khác. So lại '+(target%2?'bến bên bờ.':'ánh sáng trên sông.');
 }
 return '';
}

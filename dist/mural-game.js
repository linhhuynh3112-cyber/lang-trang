import {people,actions,roles,wishes,script} from './mural-grade4.js';
export const sentence=([a,b])=>people[a]+' '+actions[b]+'.';
export const begin=(id,round=0)=>({round,step:0,pair:script(id,round).scenes[0].slice(),cut:0});
export const equal=(p,q)=>p.every((v,i)=>v===q[i]);
export function target(q,step){
 const [a,b]=q.scenes[step];
 return (step===1?q.first:1-q.first)
  ?'Giữ chủ ngữ. Hãy '+wishes[b]+'.'
  :'Giữ vị ngữ. Đến lượt '+roles[a]+'.';
}
export function error(q,s){
 const {step,pair,cut}=s;
 if(step===0){
  const n=people[pair[0]].split(' ').length;
  if(!cut)return 'Chọn tiếng cuối của phần trả lời “Ai?”.';
  if(cut<n)return 'Em còn bỏ sót tiếng trong phần trả lời “Ai?”.';
  if(cut>n)return 'Em lấy cả phần kể việc. “'+actions[pair[1]]+'” trả lời “Làm gì?”.';
 }else if(step<3){
  const goal=q.scenes[step],keep=step===1?1-q.first:q.first;
  if(pair[keep]!==goal[keep])return keep?'Việc phải giữ nguyên. Xem lại vị ngữ của câu trước.':'Người phải giữ nguyên. Xem lại chủ ngữ của câu trước.';
  if(!equal(pair,goal))return keep?'Ai đến lượt? Đổi chủ ngữ theo lời nhờ.':'Làm gì? Đổi vị ngữ cho đúng việc được nhờ.';
 }else if(step===3&&equal(pair,q.scenes[2]))return 'Đổi người hoặc việc để kể tiếp nhé.';
 return '';
}
export function restore(id,raw){
 const fallback=()=>({draft:begin(id),print:null});
 try{
  const {draft:s,print}=JSON.parse(raw);
  const valid=p=>Array.isArray(p)&&p.length===2&&p.every(x=>[0,1,2,3].includes(x));
  if(![0,1,2].includes(s.round)||![0,1,2,3,4].includes(s.step)||!valid(s.pair)||
   !Number.isInteger(s.cut)||s.cut<0)return fallback();
  const q=script(id,s.round),n=people[q.scenes[0][0]].split(' ').length;
  if(s.cut>sentence(q.scenes[0]).split(' ').length)return fallback();
  if(s.step===0?!equal(s.pair,q.scenes[0]):s.cut!==n)return fallback();
  if(s.step===4&&(!valid(print)||!equal(s.pair,print)||equal(s.pair,q.scenes[2])))return fallback();
  return {draft:s,print:valid(print)?print:null};
 }catch{return fallback();}
}

import {signs} from './sign-lesson.js';
const count=signs.visits.length;
export function canGuide(t){
 return t.stage==='arrived'&&t.delivered&&t.done.includes('sign')&&!t.task&&!t.mail?.receipt;
}
// A draft is optional. 0.8.7 can still open the old sign activity.
export function guiding(t){
 return t.task==='sign'&&t.route!==undefined&&t.pieces.length===0;
}
export function validRoute(t){
 if(t.route===undefined)return true;
 const r=t.route;
 return Array.isArray(r)&&r.length===4&&r.every(n=>Number.isInteger(n)&&n>=0)&&
  r[0]<count&&r[1]<=2&&r[2]<=2&&(r[3]===0||r[3]===1&&r[1]>0&&r[2]>0);
}
export function journey(t){
 const [index,place,roof,tried]=t.route,guest=signs.visits[index];
 const way=place===guest.place,home=roof===guest.roof;
 return {guest,place,roof,tried,way,home,arrived:!!tried&&way&&home};
}
export function guide(t,seed,op,value){
 if(op==='guide'&&canGuide(t)){
  t.task='sign';t.pieces=[];t.route=[seed%count,0,0,0];
 }else if(!guiding(t))return 'Em hãy gắn biển tới lớp trước nhé.';
 else{
  const {arrived,place,roof}=journey(t);
  if(op==='back'){delete t.route;t.task='';}
  else if(op==='guest'&&arrived)t.route=[(t.route[0]+1)%count,0,0,0];
  else if(!arrived&&['fork','roof'].includes(op)&&['1','2'].includes(value)){
   t.route[op==='fork'?1:2]=Number(value);t.route[3]=0;
  }else if(!arrived&&op==='walk'&&place&&roof)t.route[3]=1;
  else if(!arrived&&op==='hint'){
   t.feedback='Tìm từ tả lối đi trước, rồi đọc lại chi tiết về mái nhà. Em có thể đổi từng dòng trên biển.';
   return '';
  }else return 'Em hãy xem lại biển chỉ đường.';
 }
 t.feedback='';return '';
}

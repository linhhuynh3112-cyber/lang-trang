import {woodLesson,shelfPair} from './wood-lesson.js';
const rounds=woodLesson.pairs.length*2;
export function canBuild(t){
 return !t.task&&t.stage==='arrived'&&t.delivered&&t.done.includes('shelf')&&!t.mail?.receipt;
}
// Optional shelf draft. Older versions can open it as an ordinary empty shelf.
export function inWorkshop(t){
 return t.task==='shelf'&&t.wood!==undefined&&t.pieces.length===0;
}
export function validWood(t){
 if(t.wood===undefined)return true;
 if(!Array.isArray(t.wood)||t.wood.length!==4||!t.wood.every(n=>Number.isSafeInteger(n)&&n>=0))return false;
 const [round,a,b,tried]=t.wood;
 return round<rounds&&[a,b].every(n=>!n||woodLesson.choices.includes(n))&&
  (tried===0||tried===1&&a>0&&b>0);
}
export function plan(seed,t){
 const [round,a,b,tried]=t.wood;
 const [left,right]=shelfPair(seed,round),total=left+right;
 const cut=!!tried&&a+b===total;
 return {round,a,b,left,right,total,cut,passed:cut&&a===left,origin:1+round%2};
}

export function woodMove(seed,t,op,value){
 if(op==='workshop'&&canBuild(t)){
  t.task='shelf';t.pieces=[];t.wood=[0,0,0,0];return '';
 }
 if(!inWorkshop(t))return 'Hãy kê xong kệ của Mực trước nhé.';
 const {round,a,b,total,cut,passed}=plan(seed,t);
 if(op==='back'){t.task='';delete t.wood;return '';}
 if(op==='new-pair'&&passed){t.wood=[(round+1)%rounds,0,0,0];return '';}
 if(!passed){
  if((op==='sen'||op==='tre')&&woodLesson.choices.some(n=>String(n)===value)){
   t.wood[op==='sen'?1:2]=Number(value);
   t.wood[3]=0;
  }else if(op==='saw'&&a&&b){
   t.wood[3]=1;
  }else if(op==='flip'&&cut&&a!==b){
   t.wood=[round,b,a,1];
  }else if(op==='recut'&&cut&&['sen','tre'].includes(value)){
   const step=value==='sen'?1:-1;
   if(![a+step,b-step].every(n=>woodLesson.choices.includes(n)))return 'Mỗi miếng phải dài từ 1 đến 5 cm.';
   t.wood=[round,a+step,b-step,1];
  }else if(op==='hint'){
   t.feedback=cut?'Kệ nào thấp? Cắt lại cho bên ấy dài thêm. Bên kia sẽ ngắn đi bấy nhiêu.':
    'Dò hai vạch ở mỗi khe. Lấy số trên trừ số dưới. Hai miếng cộng lại phải vừa '+total+' cm.';
   return '';
  }else return 'Chọn độ dài cho mỗi kệ rồi thử cắt nhé.';
  return '';
 }
 return 'Chọn cặp kệ khác để thử tiếp nhé.';
}

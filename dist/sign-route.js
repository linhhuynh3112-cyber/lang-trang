import {signs,dialogues} from './sign-lesson.js';
const count=signs.visits.length;
export function canGuide(t){
 return t.stage==='arrived'&&t.delivered&&t.done.includes('sign')&&!t.task&&!t.mail?.receipt;
}
export function guiding(t){
 return t.task==='sign'&&t.route!==undefined&&t.pieces.length===0;
}
function supported(picks){
 return picks.length===2&&picks.includes(0)&&picks.includes(1);
}
// House IDs describe the two landmarks and two roofs, independent of screen order.
export function houseId(place,roof){
 return (place-1)*2+roof;
}
function possible(guest,need,id){
 const place=id<=2?1:2,roof=id%2?1:2;
 return (need==='place'||guest.place===place)&&(need==='roof'||guest.roof===roof);
}
function validTalk(t){
 const {marked,answered,layout}=t.talk??{},[index,place,roof,tried]=t.route;
 if(![0,1,2,3].includes(layout)||t.signCheck!==undefined||t.mirror!==undefined||typeof answered!=='boolean'||
  !Array.isArray(marked)||marked.length>4||marked.length!==new Set(marked).size||
  !marked.every(id=>[1,2,3,4].includes(id)))return false;
 const need=dialogues[index].need;
 if(answered&&!marked.every(id=>possible(signs.visits[index],need,id)))return false;
 return tried?answered&&marked.length===1&&marked[0]===houseId(place,roof):!place&&!roof;
}
function question(t,op,value){
 const {marked,answered}=t.talk;
 const [index]=t.route,guest=signs.visits[index],{need}=dialogues[index];
 const fits=id=>possible(guest,need,id);
 const known=need==='place'?'Tớ đã nói màu mái. Hai lối đều có mái ấy.':
  need==='roof'?'Tớ đã kể lối đi. Lối ấy có hai nhà.':'Tớ đã kể cả lối đi lẫn màu mái.';
 if(op==='mark'&&['1','2','3','4'].includes(value)){
  const id=Number(value);
  if(answered&&!fits(id))return 'Nhà này khác lời nhờ ban đầu. Em xem lại dấu đã chọn nhé.';
  if(marked.includes(id))marked.splice(marked.indexOf(id),1);
  else marked.push(id);
  t.route=[index,0,0,0];
 }else if(op==='ask'&&!answered&&['ready','place','roof'].includes(value)){
  if(!marked.length)return 'Chạm những mái nhà có thể đúng trước khi quyết định.';
  if(!marked.every(fits))return 'Có nhà khác lời nhờ. Đọc lại rồi chạm nhà ấy để bỏ dấu.';
  if(marked.length!==(need==='ready'?1:2))return 'Còn một nhà cũng hợp lời nhờ. Em tìm thêm nhé!';
  if(value!==need)return known+(need==='ready'?' Em đã biết nhà nào chưa?':' Em cần hỏi thêm điều gì?');
  t.talk.answered=true;
 }else if(op==='walk'&&answered){
  if(marked.length!==1)return 'Giữ đúng một nhà theo cả hai chi tiết rồi hãy đi.';
  const [id]=marked;
  t.route=[index,id<=2?1:2,id%2?1:2,1];
 }else if(op==='hint'){
  return answered?'So lời đáp với từng nhà đã đánh dấu. Chạm lại nhà không khớp để bỏ dấu.':
   'Đọc từng chi tiết. Nếu hai nhà đều hợp, hãy hỏi điều giúp phân biệt chúng.';
 }else return null;
 return '';
}
export function validRoute(t){
 // Older clients can clear a draft while leaving optional layout fields.
 if(t.route===undefined)return true;
 if(t.mirror!==undefined&&t.mirror!==true)return false;
 const r=t.route,c=t.signCheck;
 if(!Array.isArray(r)||r.length!==4||!r.every(n=>Number.isInteger(n)&&n>=0)||
  r[0]>=count||r[1]>2||r[2]>2||r[3]>1||r[3]&&(!r[1]||!r[2]))return false;
 if(t.talk!==undefined)return validTalk(t);
 if(c===undefined)return true;
 return !!c&&Number.isInteger(c.layout)&&c.layout>=0&&c.layout<=3&&Array.isArray(c.picks)&&
  c.picks.length<=2&&new Set(c.picks).size===c.picks.length&&
  c.picks.every(n=>Number.isInteger(n)&&n>=0&&n<4)&&(!r[3]||supported(c.picks));
}
// Keep route values semantic, including when switching to the flat map.
export function sideOf(choice,flipped){
 return (choice===1?-1:1)*(flipped?-1:1);
}
export function journey(t){
 const [index,place,roof,tried]=t.route,guest=signs.visits[index],check=t.signCheck;
 const way=place===guest.place,home=roof===guest.roof;
 // 0.8.9 reversed both axes together. Bit 0 now orders landmarks, bit 1 roofs.
 const layout=t.talk?.layout??check?.layout??(Boolean(index%2)!==!!t.mirror?3:0);
 return {talk:t.talk,layout,flipped:!!(layout&1),roofFlipped:!!(layout&2),guest,place,roof,tried,way,home,
  arrived:!!tried&&way&&home&&(!check||supported(check.picks))};
}
function inspect(t,index,layout){
 const guest=signs.visits[index];
 delete t.mirror;
 t.signCheck={layout:layout^(1+index%3),picks:[]};
 t.route=[index,index&1?3-guest.place:guest.place,index&2?3-guest.roof:guest.roof,0];
}
function reason(guest,picks){
 if(picks.length!==2)return 'Chọn hai chi tiết cho biết lối đi và màu mái nhà.';
 const wrong=picks.find(n=>n>=2);
 if(wrong===undefined)return '';
 const [word,why]=guest.distractors[wrong-2];
 return '“'+word+'” '+why+'. Chạm lại để bỏ rồi chọn chi tiết chỉ đường.';
}
export function guide(t,seed,op,value){
 if(op==='guide'&&canGuide(t)){
  delete t.mirror;delete t.signCheck;delete t.talk;t.task='sign';t.pieces=[];t.route=[seed%count,0,0,0];
 }else if(!guiding(t))return 'Em hãy gắn biển tới lớp trước nhé.';
 else{
  const {arrived,place,roof,layout,guest}=journey(t),check=t.signCheck;
  const next=(t.route[0]+1)%count;
  if(op==='back'){delete t.route;delete t.mirror;delete t.signCheck;delete t.talk;t.task='';}
  else if(op==='guest'&&arrived){
   delete t.mirror;delete t.signCheck;delete t.talk;t.route=[next,0,0,0];
  }else if(op==='talk'&&arrived){
   delete t.mirror;delete t.signCheck;
   t.route=[next,0,0,0];t.talk={marked:[],answered:false,layout:layout^(1+next%3)};
  }else if(t.talk){
   const result=arrived?null:question(t,op,value);
   if(result===null)return 'Em hãy xem lại lời khách.';
   t.feedback=result;return '';
  }else if(op==='remap'&&arrived)inspect(t,t.route[0],layout);
  else if(op==='inspect'&&arrived&&check)inspect(t,next,layout);
  else if(!arrived&&check&&op==='clue'&&['0','1','2','3'].includes(value)){
   const n=Number(value),picks=check.picks;
   if(picks.includes(n))picks.splice(picks.indexOf(n),1);
   else if(picks.length<2)picks.push(n);
   else{t.feedback='Em đã chọn hai chi tiết. Chạm lại một chi tiết để bỏ chọn.';return '';}
   t.route[3]=0;
  }else if(!arrived&&['fork','roof'].includes(op)&&['1','2'].includes(value)){
   t.route[op==='fork'?1:2]=Number(value);t.route[3]=0;
  }else if(!arrived&&op==='walk'&&place&&roof){
   t.feedback=check?reason(guest,check.picks):'';
   t.route[3]=t.feedback?0:1;
   return '';
  }else if(!arrived&&op==='hint'){
   t.feedback=guest.hint||'Tìm từ tả lối đi trước, rồi đọc lại chi tiết về mái nhà. Em có thể đổi từng dòng trên biển.';
   return '';
  }else return 'Em hãy xem lại biển chỉ đường.';
 }
 t.feedback='';return '';
}

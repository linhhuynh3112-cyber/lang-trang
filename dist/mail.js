import {letters} from './mail-lesson.js';
export const currentLetter=t=>letters[t.mail?.index??0];
export const locationName=i=>i===2?'cạnh cây bàng':'bên bờ ao';
const validIndex=n=>Number.isInteger(n)&&n>=0&&n<letters.length;
const natural=n=>Number.isSafeInteger(n)&&n>=0;
const validRow=r=>r&&validIndex(r.index)&&natural(r.tries)&&natural(r.help)&&r.help<=3;
export function validMail(t){
 const m=t.mail;
 if(m===undefined)return true;
 return validRow(m)&&[0,2,3].includes(m.stop)&&typeof m.receipt==='boolean'&&
  (!m.receipt||(!t.task&&Array.isArray(t.done)&&t.done.includes('message')&&m.stop===letters[m.index].target))&&
  Array.isArray(m.history)&&m.history.length<=6&&m.history.every(r=>validRow(r)&&r.tries>0)&&
  Array.isArray(m.draft)&&m.draft.length<=12&&m.draft.every(n=>natural(n)&&n<8);
}
export function openLetter(t,legacy=false){
 t.mail??={index:!legacy&&t.done.includes('message')?1:0,tries:0,help:0,history:[],stop:0,receipt:false,draft:[]};
 if(t.mail.receipt){
  const {index,history}=t.mail;
  t.mail={index:index===letters.length-1?1:index+1,history,tries:0,help:0,stop:0,receipt:false,draft:[]};
 }
}
export function directions(t){
 const {order,target,who}=currentLetter(t),p=t.pieces;
 const place=p.find(i=>i>=2);
 if(!p.length)return 'Bác đang ở ngã ba. Chọn lời chỉ đường và một mốc nhé.';
 if(order.join()===p.join())return '';
 if(new Set(p).size!==p.length||p.filter(i=>i>=2).length>1)return 'Chỉ cần mỗi phần một lần và một nơi đến. Bỏ mảnh thừa nhé.';
 if(place!==undefined&&place!==target){
  return (p.length===3&&p.includes(0)&&p.includes(1)?'Bác dừng '+locationName(place)+'. ':'Em chọn mốc '+locationName(place)+'. ')+who+' đang đợi '+locationName(target)+'. Hãy đổi mốc.';
 }
 if(place===undefined)return 'Hai mái nhà giống nhau. Thêm dấu mốc cho biết '+who+' đợi ở đâu nhé.';
 const known='Đúng mốc '+locationName(place)+' rồi. ';
 if(order[0]===0)return known+(!p.includes(0)?'Thêm lời yêu cầu ở đầu câu.':!p.includes(1)?'Tả mái nhà sau lời yêu cầu.':'Xếp lời yêu cầu, nhà rồi đến mốc.');
 return known+(!p.includes(0)?'Thêm tên người nhận sau dấu phẩy.':!p.includes(1)?'Bạn ấy đang làm gì?':'Đặt nơi chốn trước tên người và hành động.');
}
export function tip(t){
 const letter=currentLetter(t),m=t.mail;
 m.help=Math.min(3,m.help+1);
 if(m.help===1){
  if(!t.pieces.includes(letter.target))return 'Tìm nơi '+letter.who+' đợi. Quan sát hai bên đường, rồi chọn mốc khớp với lời nhắn.';
  return directions(t)||'Đọc lại câu rồi đưa thư nhé.';
 }
 if(m.help===2)return letter.order[0]===0?'Bắt đầu bằng “Hãy đến”, rồi tả nhà. Kết thúc bằng mốc đã chọn.':'Tìm mảnh có dấu phẩy chỉ nơi chốn. Sau đó ghép tên bạn với việc bạn làm.';
 return 'Đọc mẫu rồi tự ghép lại · '+letter.order.map(i=>letter.words[i]).join(' ');
}
export function checkLetter(t){
 const m=t.mail,p=t.pieces,letter=currentLetter(t);
 m.tries++;
 m.stop=p.length===3&&p.includes(0)&&p.includes(1)?p.find(i=>i===2||i===3)||0:0;
 const reason=directions(t);
 if(reason)return reason;
 m.history=[...m.history,{index:m.index,tries:m.tries,help:m.help}].slice(-6);
 m.receipt=true;m.draft=[];
 return '';
}
export function mailReport(s){
 const history=Object.values(s.worlds).flatMap(v=>v.cartTrip?.mail?.history||[]);
 if(!history?.length)return '';
 return '<section><h3>Thư trong làng · Tiếng Việt 4</h3><p>Những thư gần nhất theo từng làng, ngoài bộ lọc luyện tập. Thư đầu tập phân biệt mốc, các thư sau luyện trạng ngữ chỉ nơi chốn.</p><ul>'+
  history.map(r=>'<li>'+letters[r.index].who+' · '+r.tries+' lần thử · '+(r.help===3?'đã xem mẫu':r.help?'có gợi ý bước '+r.help:r.tries===1?'tự làm đúng ngay':'tự sửa đúng')+'</li>').join('')+'</ul></section>';
}

import {notes} from './supper-lesson.js';

// Repair order is already durable, including for villages saved before 0.6.
export function supper(t){
 if(!t?.delivered)return null;
 const first=t.keepsakes[0]||t.promise;
 const ready=t.keepsakes.length>0,basket=first==='basket',done=t.supper==='shared';
 const outcome=basket?'Mầm mang cơm tới tận nơi. Mực gửi lại một thuyền giấy.':'Vừng giữ chỗ. Mực xếp xong sách và ra ăn cùng làng.';
 const pending=basket?'Cùng Mầm mang cơm':'Cùng Vừng mời Mực';
 const goal=t.promise?(t.promise==='basket'?'Mầm đợi bên chiếc giỏ':'Vừng đợi bên bàn ăn'):
  done?'Mực đã có phần cơm':ready?pending:'Để phần cho Mực';
 const log=t.keepsakes.map(k=>k==='basket'?'Đã sửa giỏ với Mầm':'Đã lắp bàn với Vừng');
 if(t.promise||!done)log.push(goal);
 return {first,ready,basket,done,goal,outcome,log:log.join(' → ')+(done?'. '+outcome:'')};
}

export function noteFor(s,t){
 const {first}=supper(t);
 return notes[first][s.seed%2];
}

export function reply(t,name){
 const story=supper(t);
 if(!story)return '';
 const {done,basket}=story;
 if(name==='Mực')return done?(basket?'Cảm ơn giỏ cơm! Tớ gấp thuyền giấy tặng cả bếp đấy.':'Cảm ơn em giữ chỗ. Ăn cùng cả làng vui hơn nhiều!'):'Tớ còn xếp sách. Nhớ để phần cơm cho tớ nhé!';
 if(name==='Mầm'){
  if(t.promise==='basket')return 'Quai giỏ còn đứt. Mình cùng đan lại nhé!';
  if(done&&basket)return 'Tớ mang cơm đến cho Mực bằng chiếc giỏ mình sửa. Nhìn thuyền bạn tặng kìa!';
  if(t.keepsakes.includes('basket'))return 'Quai giỏ mình đan chắc lắm. Rau không rơi nữa!';
 }
 if(name==='Vừng'){
  if(t.promise==='table')return 'Tớ để sẵn chân bàn rồi. Mình lắp cùng nhau nhé!';
  if(done&&!basket)return 'Mực đã ăn cùng mình ở chiếc bàn em lắp đấy!';
  if(t.keepsakes.includes('table'))return 'Tớ đặt bát lên bàn mình lắp rồi. Không còn chông chênh nữa!';
 }
 return '';
}

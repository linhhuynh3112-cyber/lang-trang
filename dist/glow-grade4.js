// Toán 4, Bài 19. Hai mốc lấy từ chuyến đua thực tế, cùng đơn vị giây.
import {aboard,times} from './twin-game.js';
import {duration} from './tempo-game.js';
export {topic} from './twin-grade4.js';
export function signals(q,s){
 const {rowing}=times(q,s);
 const names=['Rồng','Sen'],early=rowing[0]<rowing[1]?0:1;
 const cargo=names.map((_,i)=>q.lights.filter((n,k)=>aboard(s.mask,k)===!i));
 const i=cargo[early].length>1?early:1-early;
 return [
  {from:rowing[early],to:rowing[1-early],
   clue:names[early]+' chèo xong lúc '+duration(rowing[early])+'. '+names[1-early]+' chèo xong lúc '+duration(rowing[1-early])+'.'},
  {from:rowing[i]+cargo[i][0],to:q.goal,
   clue:names[i]+' chèo '+rowing[i]+' s rồi thắp đèn đầu mất '+cargo[i][0]+' s. Trống lúc '+duration(q.goal)+'.'}
 ];
}

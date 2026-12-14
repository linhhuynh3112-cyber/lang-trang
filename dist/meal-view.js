import {dishes} from './cart-journey.js';

export function appointment(t){
 if(!t.promise)return '';
 const basket=t.promise==='basket';
 const who=basket?'Mầm đợi bên chiếc giỏ':'Vừng đợi bên bàn ăn';
 const label=basket?'Đan quai vào đáy giỏ':'Lắp chân bàn';
 const action=t.task?'back|':'keep|'+t.promise;
 return '<aside class="meal-promise"><span><small>'+(dishes[t.dish]||'Bữa cơm đầu làng')+'</small><strong>'+who+'</strong></span>'+
  '<button type="button" class="cart-btn" data-act="cart-do" data-value="earth|'+t.rev+'|'+action+'">'+(t.task?'Cất đồ để về sân':label)+'</button></aside>';
}
export function mealView(t){
 const arrived=t.stage==='arrived';
 const label=arrived?'Sân chung. Vừng đã nhận rau bên bếp. '+(dishes[t.dish]||'Em chọn tên món nhé.')+(t.keepsakes.includes('table')?' Bát đã đặt trên bàn.':''):
  'Xe chở rau '+(t.path?'men bờ suối':'qua cầu')+', mốc '+t.steps+' trên 3.';
 return '<section class="meal-view"><canvas class="cart-scene" width="800" height="484" role="img" aria-label="'+label+'"></canvas>'+
  '<div class="meal-strip"><strong class="meal-caption"></strong><button type="button" class="meal-skip" hidden>Bỏ qua</button></div>'+
  '<div class="meal-route" aria-hidden="true">'+['Sân','1','2','3 · Bếp'].map((n,i)=>'<span data-stop="'+i+'">'+n+'</span>').join('')+'</div></section>';
}

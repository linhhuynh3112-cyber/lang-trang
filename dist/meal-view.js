import {supper,noteFor,reply} from './supper.js';
import {dishes} from './cart-journey.js';

export function appointment(t){
 if(!t.promise)return '';
 const basket=t.promise==='basket';
 const who=basket?'Mầm đợi bên chiếc giỏ':'Vừng đợi bên bàn ăn';
 const label=basket?'Đan lại quai giỏ':'Lắp chân bàn';
 const action=t.task?'back|':'keep|'+t.promise;
 return '<aside class="meal-promise"><span><small>'+(dishes[t.dish]||'Bữa cơm đầu làng')+'</small><strong>'+who+'</strong></span>'+
  '<button type="button" class="cart-btn" data-act="cart-do" data-value="earth|'+t.rev+'|'+action+'">'+(t.task?'Cất đồ để về sân':label)+'</button></aside>';
}
export function mealView(t){
 const arrived=t.stage==='arrived';
 const story=supper(t);
 const label=arrived?'Sân chung. Vừng đã nhận rau bên bếp. '+(dishes[t.dish]||'Em chọn tên món nhé.')+(t.keepsakes.includes('table')?' Bát đã đặt trên bàn.':'')+(t.keepsakes.includes('basket')?' Giỏ đã có quai.':'')+(story?.done?' '+story.outcome:''):
  'Xe chở rau '+(t.path?'men bờ suối':'qua cầu')+', mốc '+t.steps+' trên 3.';
 return '<section class="meal-view"><canvas class="cart-scene" width="800" height="484" role="img" aria-label="'+label+'"></canvas>'+
  '<div class="meal-strip"><strong class="meal-caption"></strong><button type="button" class="meal-skip" hidden>Bỏ qua</button></div>'+
  '<div class="meal-route" aria-hidden="true">'+['Sân','1','2','3 · Bếp'].map((n,i)=>'<span data-stop="'+i+'">'+n+'</span>').join('')+'</div></section>';
}

export function supperPanel(s,t,btn){
 const story=supper(t);
 if(!story)return '';
 const {ready,done,basket,first}=story;
 const choices=t.promise?'':['basket','table'].filter(k=>!t.keepsakes.includes(k)).map(k=>
  btn('promise',k==='basket'?'Sửa giỏ với Mầm':'Làm bàn với Vừng',k)).join('');
 let body='';
 if(done){
  body='<h3>✓ Mực đã có phần cơm</h3><p>'+story.outcome+'</p><strong>Mực</strong> “'+reply(t,'Mực')+'”';
 }else if(ready){
  const note=noteFor(s,t);
  body='<h3>'+(basket?'Mầm mang cơm đi đâu?':'Vừng mời Mực lúc nào?')+'</h3><p><strong>Mực nhắn</strong> “'+note.line+'”</p>'+
   (t.supper==='retry'?'<p class="supper-hint" role="status">'+note.hint+'</p>':'')+
   '<div>'+note.actions.map((a,i)=>btn('supper',a,i)).join('')+'</div>';
 }else if(first){
  body='<h3>'+(basket?'Mầm sẽ mang cơm đi':'Vừng sẽ giữ chỗ')+'</h3><p>'+
   (basket?'“Quai giỏ đứt mất rồi. Em giúp tớ đan lại để mang cơm cho Mực nhé!”':'“Bàn còn thiếu chân. Lắp xong, mình dành một chỗ cho Mực nhé!”')+'</p>';
 }else{
  body='<h3>Để phần cho Mực</h3><p>Mực bận xếp sách. Sửa giỏ trước để mang cơm đi, hoặc làm bàn trước để giữ chỗ cho bạn.</p>';
 }
 return '<section class="supper" tabindex="-1" aria-labelledby="supper-title"><small id="supper-title">Bếp làng · '+(done?'Đã giữ lời':ready?'3/3 · Lời nhắn':first?'2/3 · Cùng sửa':'1/3 · Hẹn bạn')+'</small>'+
  body+(choices?(ready?'<p>Giúp thêm một tay</p>':'')+'<div>'+choices+'</div>':'')+'</section>';
}

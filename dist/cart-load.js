import {current,forecast,pending} from './basket-record.js';
import {tilt,trip,weights} from './cart-journey.js';
import {openYard} from './cart-yard.js';

export const loadingHere=s=>s.active==='earth'&&trip(s).stage==='load'&&!trip(s).task;
const name=side=>side===-1?'Trái':side===1?'Phải':'Dưới đất';
export function overview(s){
 const t=trip(s),kg=weights(s,t),slots=t.slots,delta=tilt(s,t);
 const total=side=>kg.reduce((sum,w,i)=>sum+(slots[i]===side?w:0),0);
 const left=total(-1),right=total(1),missing=slots.filter(v=>!v).length;
 const direction=delta>0?'Phải nặng hơn':delta<0?'Trái nặng hơn':missing?'Hai khay trống':'Xe đã cân';
 const label='Bên xe. Trái '+left+' kg, phải '+right+' kg. '+direction+'.'+(missing?' Còn '+missing+' giỏ dưới đất.':'');
 return {slots,kg,delta,left,right,missing,direction,label};
}
export function loadPanel(s){
 const {label,kg}=overview(s);
 return {title:'Xếp xe cho Mầm',glyph:'leaf',style:'cart-panel load-panel',body:
  '<article class="cart-play yard"><div class="yard-view">'+
  '<canvas class="cart-scene" width="1008" height="728" role="img" aria-label="'+label+'"></canvas>'+
  kg.map((n,i)=>'<span data-label="'+i+'" aria-hidden="true">'+n+' kg</span>').join('')+
  '</div>'+
  '<div class="basket-question" hidden></div><div class="yard-controls"><button type="button" class="yard-turn" aria-label="Đổi góc nhìn xe">↻</button><p class="yard-goal">Cân hai khay với cả 3 giỏ.</p>'+
  '<p class="yard-guide">Kéo giỏ lên khay hoặc chọn giỏ rồi chọn bên.</p>'+
  '<div class="cart-baskets">'+kg.map((n,i)=>'<button type="button" data-cart-basket="'+i+'" class="cart-basket"><b>'+n+' kg</b><small></small></button>').join('')+'</div>'+
  '<div class="yard-sides">'+[-1,1].map(k=>'<button type="button" data-cart-side="'+k+'"></button>').join('')+'</div>'+
  '<p role="status" class="yard-status"></p><div class="yard-actions">'+
  '<button type="button" data-act="cart-do" data-op="hint">Gợi ý</button>'+
  '<button type="button" data-act="cart-do" data-op="depart">Thử cho xe lăn</button></div></div>'+
  '<span class="yard-ghost" aria-hidden="true" hidden></span></article>'};
}

// A drag owns the trip revision at pointer-down. Never adopt a newer tab's
// revision or commit a preview, even if the pointer comes back after cancel.
export function dropCommand(start,id,rev,side){
 if(!start||start.id!==id||start.rev!==rev||![-1,1].includes(side))return null;
 return ['earth',rev,'place',start.i+','+side].join('|');
}
export function mountLoad(dialog,s,eco,reduce,commit){
 const root=dialog.querySelector('.yard'),view=root.querySelector('.yard-view');
 const yard=openYard(root,eco,reduce,s.race),ghost=root.querySelector('.yard-ghost');
 const boxes=[...root.querySelectorAll('[data-cart-basket]')],sides=[...root.querySelectorAll('[data-cart-side]')];
 const labels=[...root.querySelectorAll('[data-label]')],status=root.querySelector('.yard-status');
 let rev,info,selected=-1,drag;
 const life=new AbortController();
 const listen=(el,type,fn)=>el.addEventListener(type,fn,{signal:life.signal});
 function select(i){
  selected=i;
  boxes.forEach((b,j)=>{
   b.setAttribute('aria-pressed',String(i===j));
   labels[j].classList.toggle('picked',i===j);
  });
  sides.forEach(b=>b.dataset.value='earth|'+rev+'|place|'+i+','+b.dataset.cartSide);
  root.classList.toggle('choosing',i>=0);
 }
 function cancel(){
  if(drag&&root.hasPointerCapture(drag.id))root.releasePointerCapture(drag.id);
  drag=null;ghost.hidden=true;delete root.dataset.preview;
  if(info)select(selected);
 }
 function update(state){
  const t=trip(state);
  cancel();rev=t.rev;info=overview(state);
  const {kg,slots,delta,left,right,missing,direction,label}=info;
  const row=current(t),ask=pending(row);
  const card=root.querySelector('.basket-question');
  card.hidden=!ask;
  root.querySelector('.yard-controls').hidden=ask;
  view.inert=ask;
  if(ask){
   card.innerHTML=forecast(row);
   for(const b of card.querySelectorAll('[data-guess]'))b.dataset.value='earth|'+rev+'|guess|'+b.dataset.guess;
  }else card.replaceChildren();
  const hint=root.querySelector('[data-op=hint]');
  hint.textContent=row?['Gợi ý 1','Gợi ý 2','Xem cách xếp','Xem lại'][row.help]:'Gợi ý';
  select(-1);
  boxes.forEach((b,i)=>{
   b.querySelector('b').textContent=labels[i].textContent=kg[i]+' kg';
   b.querySelector('small').textContent=name(slots[i]);
  });
  sides.forEach((b,i)=>{
   const k=Number(b.dataset.cartSide);
   b.textContent=name(k)+' · '+(i?right:left)+' kg'+(delta*k>0?' ↓':'');
  });
  for(const b of root.querySelectorAll('[data-op]'))b.dataset.value='earth|'+rev+'|'+b.dataset.op+'|';
  root.querySelector('canvas').setAttribute('aria-label',label);
  root.classList.toggle('level',!missing&&!delta);
  status.textContent=t.feedback||(missing?direction+' · Còn '+missing+' giỏ dưới đất.':delta?direction+'. Em thử chuyển một giỏ nhé.':'Xe đã cân! Hai bên cùng '+left+' kg.');
  yard.update(info);
 }
 function target(e){
  const el=document.elementFromPoint(e.clientX,e.clientY);
  if(!el||!root.contains(el)||el.closest('.yard-turn'))return 0;
  const side=el.closest('[data-cart-side]');
  if(side)return Number(side.dataset.cartSide);
  const r=view.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  if(x<.04||x>.96||y<.08||y>.67||Math.abs(x-.5)<.06)return 0;
  return x<.5?-1:1;
 }
 function place(i,side,command){
  if(i<0){status.textContent='Chọn một giỏ trước nhé.';return;}
  if(info.slots[i]===side){select(-1);status.textContent=info.label;return;}
  commit(command||['earth',rev,'place',i+','+side].join('|'));
 }
 function pick(i){select(i);status.textContent='Giỏ '+info.kg[i]+' kg. Em chọn khay trái hay phải?';}
 boxes.forEach((b,i)=>listen(b,'click',()=>pick(i)));
 sides.forEach(b=>listen(b,'click',()=>place(selected,Number(b.dataset.cartSide))));
 listen(root.querySelector('.yard-turn'),'click',()=>{cancel();yard.turn();});
 // The second finger can land on the backdrop, outside the article.
 document.addEventListener('pointerdown',e=>{
  if(drag&&drag.id!==e.pointerId){cancel();e.preventDefault();e.stopPropagation();}
 },{capture:true,signal:life.signal});
 listen(root,'pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return;
  const el=e.target.closest('[data-cart-basket],[data-label]');
  if(!el)return;
  const i=Number(el.dataset.cartBasket??el.dataset.label);
  drag={id:e.pointerId,i,x:e.clientX,y:e.clientY,rev,moved:false};
  root.setPointerCapture(e.pointerId);
 });
 listen(root,'pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
  drag.moved=true;
  const r=root.getBoundingClientRect(),side=target(e);
  ghost.textContent=info.kg[drag.i]+' kg'+(side?' → '+name(side):'');
  ghost.hidden=false;ghost.style.left=e.clientX-r.left+'px';ghost.style.top=e.clientY-r.top+'px';
  root.dataset.preview=String(side);
 });
 listen(root,'pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag,side=target(e);
  cancel();
  if(!d.moved&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<7){
   if(selected>=0&&side&&view.contains(document.elementFromPoint(e.clientX,e.clientY)))place(selected,side);
   else pick(d.i);
  }else{
   const command=dropCommand(d,e.pointerId,rev,side);
   if(command)place(d.i,side,command);
  }
 });
 listen(view,'click',e=>{
  if(selected<0||e.target.closest('button,[data-label]'))return;
  const side=target(e);if(side)place(selected,side);
 });
 for(const type of ['pointercancel','lostpointercapture'])listen(root,type,e=>{if(e.pointerId===drag?.id)cancel();});
 listen(window,'blur',cancel);listen(window,'resize',cancel);listen(document,'visibilitychange',cancel);
 listen(dialog,'keydown',e=>{if(e.key==='Escape'&&drag){e.preventDefault();cancel();}});
 update(s);
 return {update,dispose(){life.abort();cancel();yard.dispose();}};
}

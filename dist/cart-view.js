import {canGuide,guiding} from './sign-route.js';
import {signPanel} from './sign-view.js';
import {canBuild,inWorkshop} from './wood.js';
import {woodPanel} from './wood-view.js';
import {yardView} from './yard-view.js';
import {mailPanel} from './mail-view.js';
import {appointment,mealView,supperPanel} from './meal-view.js';
import {loadingHere,loadPanel} from './cart-load.js';
import {hint,taskFeedback,trip,weights,tilt,planets,dishes,loads,activities,yardTargets,targetDepth,orderSize,shelter,signTexts} from './cart-journey.js';
import {cartArt,messengerArt} from './cart-art.js';

export const names={portions:'Chia bữa ở sân làng',water:'Dẫn nước vào luống',shelf:'Chêm chân kệ của Mực',message:'Gửi lời chỉ đường',sign:'Viết biển tới lớp',order:'Chuẩn bị túi cho khách'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const english=(s,t)=>'May I have '+(orderSize(s,t)===2?'two':'three')+' small cups, please?';
export {english};
function toolsFor(s,t){
 return (op,label,value='',chosen=false,extra='')=>'<button type="button" class="cart-btn" data-act="cart-do" data-value="'+[s.active,t.rev,op,value].join('|')+'"'+(chosen?' aria-pressed="true"':'')+' '+extra+'>'+label+'</button>';
}
// Two sizes of the same glazed cup. Labels carry the meaning without colour.
function cup(size){
 return `<svg class="cup-art" width="${size?56:38}" height="${size?56:38}" viewBox="0 0 60 60" aria-hidden="true">
  <ellipse cx="30" cy="54" rx="21" ry="4" fill="#653616" opacity=".24"/>
  <g stroke="#594334" stroke-width="2" stroke-linejoin="round">
   <path fill="#93b4a6" d="M16 46v6q14 6 28 0v-6Z"/>
   <path fill="#fff7dd" d="M5 12l9 35q16 9 32 0l9-35Z"/>
   <ellipse cx="30" cy="12" rx="25" ry="7" fill="#aecac0"/>
  </g>
  <path d="M10 13q19-10 40 0Q29 20 10 13" fill="#52746e"/>
  <path d="M8 21q22 8 44 0M14 43q16 7 32 0" fill="none" stroke="#237571" stroke-width="3"/>
  <path d="M30 42q-10-6 0-15 10 9 0 15M28 42q-9 0-11-10 9 0 11 10M32 42q9 0 11-10-9 0-11 10" fill="#b24c33"/>
 </svg>`;
}
function cupCounter(s,t,btn,reminder){
 const count=orderSize(s,t),bag=t.pieces,word=n=>n?'lớn':'nhỏ';
 // Old saves may still narrate a removal or a hand gesture that never happened.
 const help=t.feedback===hint(s,t)||t.feedback==='Khách chỉ vào chiếc cốc nhỏ, rồi giơ từng ngón tay.';
 const message=t.feedback?.startsWith('Khách nhấc chiếc cốc lớn ra')?taskFeedback(s,t):t.feedback;
 const sample=help?`<div class="cup-sample"><b lang="en">${count===2?'two':'three'} small cups</b>
   ${cup(0).repeat(count)}<span>${count} cốc nhỏ</span></div>`:'';
 const add=n=>btn('piece',cup(n)+'Thêm cốc '+word(n),n,false,bag.length>=12?'disabled':'');
 const marked=!help&&message&&message===taskFeedback(s,t)?bag.findIndex(n=>n!==0):-1;
 const slots=bag.map((size,i)=>{
  const name='Cốc số '+(i+1)+' cỡ '+word(size);
  const flag=i===marked?'<em aria-hidden="true">!</em>':'';
  return '<div>'+btn('swap',flag+cup(size)+'<span>'+(i+1)+' · '+word(size)+'</span><b>Đổi cỡ</b>',i,false,
   'aria-label="'+name+(flag?'. Khách muốn cốc nhỏ':'')+'. Đổi cỡ thành '+word(!size)+'"')+
   btn('remove','Lấy ra',i,false,'aria-label="Lấy ra · '+name+'"')+'</div>';
 }).join('');
 return `<article class="cart-play cart-controls cup-shop">
  <div class="cup-call"><strong lang="en">${english(s,t)}</strong>
   <button type="button" data-act="cart-listen" class="cart-btn" aria-label="Nghe khách gọi món">♫ Nghe</button></div>
  ${sample}
  <div class="cup-pair">${(count===2?[0,1]:[1,0]).map(add).join('')}</div>
  <section aria-label="Túi của em" aria-live="polite" aria-atomic="true">
   <strong>Túi của em · ${bag.length} cốc</strong>
   <div class="cup-bag">${slots||'<span>Chọn cốc để xếp vào túi.</span>'}</div>
  </section>
  <p role="status" class="cart-feedback">${esc(help?hint(s,t):message||'Đủ số lượng và đúng cỡ chưa?')}</p>
  <div class="cup-pair">${btn('check','Thử xem')}${btn('hint','Nhờ một tay')}</div>
  ${reminder?'':btn('back','Cất cốc và về sân')}
 </article>`;
}
function workbench(s,t,btn){
 const p=t.pieces,add=(n,label)=>btn('piece',label,n);
 let text='',body='';
 if(t.task==='sign'){
  text='Hai ngôi nhà có cùng màu mái. Viết biển dẫn khách đến lớp dưới tán bàng bằng hai mảnh chữ.';
  body=messengerArt(p.includes(2)?[3]:p.includes(1)?[2]:[])+'<div class="cart-tray">'+(p.map(i=>signTexts[i]).join(' · ')||'Biển gỗ chưa có chữ')+'</div>'+[2,0,1].map(i=>add(i,signTexts[i])).join('');

 }
 return '<h3>'+names[t.task]+'</h3><p>'+text+'</p>'+body+'<div class="cart-actions">'+btn('undo','Bỏ vật cuối')+btn('check','Thử xem')+btn('hint','Nhờ một tay')+btn('back','Về sân chung')+'</div>';
}
export function cartPanel(s,selected=-1){
 const earth=s.active==='earth',reminder=earth?appointment(trip(s)):'';
 if(loadingHere(s)){
  const panel=loadPanel(s);
  panel.body=reminder+panel.body;
  return panel;
 }
 const t=trip(s),btn=toolsFor(s,t),kg=weights(s,t),tilted=tilt(s,t);
 if(guiding(t))return signPanel(t,btn,esc,reminder);
 if(inWorkshop(t))return woodPanel(s.seed,t,btn,esc,reminder);
 if(t.task==='order')return {title:names.order,glyph:'leaf',style:'cart-panel',body:reminder+cupCounter(s,t,btn,reminder)};
 if(t.task==='message'||t.mail?.receipt)return mailPanel(t,btn,esc);
 if(t.task==='shelf'||yardTargets(t.task)){
  // Older saves can still hold the previous hint about an empty gap.
  const feedback=t.task==='shelf'&&t.feedback?.startsWith('Mực kê thước')?hint(s,t):t.feedback;
  const yard=yardView(t,btn,targetDepth(s),yardTargets(t.task));
  return {title:names[t.task],glyph:'leaf',style:'cart-panel',
   body:reminder+'<article class="cart-play cart-controls yard-work">'+yard+
    '<p role="status" class="cart-feedback">'+esc(feedback||'Thử xem khi em đã sẵn sàng.')+'</p>'+
    '<div class="yard-tools">'+btn('check','Thử xem')+btn('hint','Nhờ một tay')+
    (reminder?'':btn('back','Về sân chung'))+'</div></article>'};
 }
 let content='';
 if(t.task)content=workbench(s,t,btn);
 else if(t.stage==='intro')content='<h3>Củ cà rốt chạy mất rồi!</h3><p>Mầm ôm chiếc giỏ thủng. “Tớ cứ tưởng hôm nay hái được ít. Hóa ra rau về làng trước cả tớ!”</p>'+btn('start','Nhặt củ cà rốt')+btn('start','Theo Mầm về vườn');
 else if(t.stage==='load'){
  const weightSide=side=>kg.reduce((sum,n,i)=>sum+(t.slots[i]===side?n:0),0);
  content='<h3>Xếp xe cho Mầm</h3><p>Chạm một giỏ rồi chạm bên xe, hoặc kéo thả giỏ vào thùng.</p><div class="cart-baskets">'+kg.map((n,i)=>'<button type="button" draggable="true" data-cart-basket="'+i+'" data-act="cart-select" data-value="'+i+'" class="cart-basket" aria-pressed="'+(i===selected)+'"><b>'+n+' kg</b><small>'+({'-1':'Bên trái',0:'Dưới đất',1:'Bên phải'})[t.slots[i]]+'</small></button>').join('')+'</div><div class="cart-houses">'+[-1,1].map(side=>btn('place',(side<0?'Trái':'Phải')+' · '+weightSide(side)+' kg',selected+','+side,false,'data-cart-side="'+side+'"')).join('')+'</div>'+btn('depart','Thử cho xe lăn')+btn('hint','Nhờ Mầm giữ cân');
 }else if(t.stage==='road'){
  if(s.active==='earth')content='<h3>'+(t.path?'Men bờ suối đến bếp':'Qua cầu đến bếp')+'</h3><p>Vừng đang chờ rau. Qua cầu đi được 2 mốc mỗi lần đẩy, men bờ suối đi được 1 mốc.</p>'+btn('path','Qua cầu',0,t.path===0)+btn('path','Men bờ suối',1,t.path===1)+'<p>Em tự đẩy xe hay đi cạnh Mầm?</p>'+btn('push','Đẩy xe một chặng')+btn('push','Đi cùng Mầm','along');
  if(s.active==='moon')content='<h3>Đón kiện qua miệng hố</h3><p>Cột 1 ở mép hố. Cột 2 và 3 là đất chắc. Chọn lực rồi đặt Neo ở cột đón.</p><p>Lực đẩy '+[1,2,3].map(n=>btn('force',n+' nấc',n,n===t.force)).join('')+'</p><p>Neo đứng ở '+[1,2,3].map(n=>btn('catcher','Cột '+n,n,n===t.catcher)).join('')+'</p>'+btn('push','Phóng kiện');
  if(s.active==='mars')content='<h3>Đi giữa gió đỏ</h3><p>Tường chắn nằm trên '+(shelter(s)?'đường vòng':'đường thẳng')+'. Buồm mở giúp xe đi hai chặng ở phía khuất gió. Xây xưởng ở nửa đông của làng sẽ che đường thẳng.</p><p>'+btn('path','Đường thẳng',0,t.path===0)+btn('path','Đường vòng',1,t.path===1)+'</p><p>'+btn('sail','Hạ buồm',0,!t.sail)+btn('sail','Giương buồm',1,!!t.sail)+'</p>'+btn('push','Cho xe chạy');
  content+=btn('hint','Quan sát cùng Mầm');
 }else{
  const cards=Object.values(s.worlds).filter(v=>v.cartTrip?.card);
  const supper=earth?supperPanel(s,t,btn):'';
  const invite=canBuild(t)?btn('workshop','Xưởng mộc · Một thanh gỗ, hai kệ','',false,'data-workshop'):'';
  const guide=canGuide(t)?btn('guide','Hai ngả đường làng · Dẫn khách','',false,'data-guide'):'';
  content=guide+invite+(t.dish>=0?supper:'')+'<h3>'+((t.dish<0)?'Vừng mời em đặt tên món':dishes[t.dish])+'</h3><p>“Nhìn củ cà rốt cong này! Đúng là rau Mầm trồng.”</p>'+dishes.map((name,i)=>btn('dish',name,i,t.dish===i)).join('')+
   (earth?(t.dish<0?supper:''):reminder?'':'<h3>Hẹn buổi sau</h3>'+(t.promise?'<p>'+(t.promise==='basket'?'Mầm đang chờ em đan lại đáy giỏ.':'Vừng để sẵn mặt bàn và chân gỗ.')+'</p>'+btn('keep',t.promise==='basket'?'Đan quai vào đáy giỏ':'Lắp chân bàn',t.promise):['basket','table'].filter(k=>!t.keepsakes.includes(k)).map(k=>btn('promise',k==='basket'?'Hẹn sửa giỏ với Mầm':'Hẹn làm bàn với Vừng',k)).join('')))+
   '<h3>Việc quanh sân</h3>'+activities.map(k=>btn('activity',(t.done.includes(k)?'✓ ':'')+names[k],k)).join('')+
   (s.active===s.origin&&Object.values(s.worlds).some(v=>v.planet!==s.origin&&!v.cartTrip?.card)?'<h3>Kiện quà tới làng mới</h3>'+Object.entries(loads).map(([k,n])=>btn('dispatch','Gửi 1 kiện '+n,k)).join(''):'')+
   (cards.length?'<h3>Bưu thiếp treo ở nhà</h3><div class="cart-postcards">'+cards.map(v=>'<span>'+({food:'🥕',books:'📚',craft:'🛠'})[v.cartTrip.card]+'<br>'+planets[v.planet]+' · '+loads[v.cartTrip.card]+'</span>').join('')+'</div>':'')+
   '<div class="cart-actions">'+btn('replay','Xếp lại xe với giỏ mới')+'<small>Chơi lại để thử cách xếp khác. Kiện đầu đã được ghi sổ.</small></div>';
 }
 const meal=earth&&!t.task&&['road','arrived'].includes(t.stage);
 const art=meal?mealView(t):cartArt(s.active,t,kg,tilted,shelter(s));
 return {title:meal&&t.stage==='arrived'&&!reminder?dishes[t.dish]||'Bữa cơm của làng':'Chuyến xe của Mầm',glyph:'leaf',style:'cart-panel',body:reminder+'<article class="cart-play"><header><span>'+planets[s.active]+'</span><span>'+({intro:'Ở vườn',load:'Bên xe',road:'Trên đường',arrived:'Sân chung'})[t.stage]+'</span></header>'+art+'<div class="cart-controls">'+(t.feedback?'<p role="status" class="cart-feedback">'+esc(t.feedback)+'</p>':'')+content+'</div></article>'};
}

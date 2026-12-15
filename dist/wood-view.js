import {plan} from './wood.js';
import {woodLesson} from './wood-lesson.js';

function rack(name,gap,origin,length,cut,passed){
 const sen=name==='Sen',color=sen?'#963d33':'#08645a';
 const top=gap+origin,base=150,step=15,foot=base-gap*step;
 const delta=cut?length-gap:0,shift=delta*step;
 const level=!cut?'Đo khe':delta===0?'Vừa khít':(delta>0?'Cao ':'Thấp ')+Math.abs(delta)+' cm';
 const ticks=Array.from({length:7},(_,i)=>{
  const y=base+step*(origin-i);
  return '<path d="M125 '+y+'h9" stroke="#744324" stroke-width="2"/><text x="145" y="'+(y+5)+'">'+i+'</text>';
 }).join('');
 const books=passed?
  '<path d="M23 70V39h11v31M49 70V32h12v38" fill="#b8392d"/><path d="M35 70V32h13v38M64 38l11 -4 9 34 -11 3Z" fill="#14766c"/><path d="M24 44h9m4-6h9m5-2h8M24 63h37" stroke="#ffd277" stroke-width="3"/>':
  '<path d="M20 62h39M25 52h31" stroke="'+color+'" stroke-width="10"/><path d="M25 62h34M30 52h26" stroke="#fff4c9" stroke-width="6"/>';
 return `<svg viewBox="0 0 165 216" role="img" aria-label="Kệ ${name}. Sàn ở vạch ${origin}, đáy chân khi giữ ngang ở vạch ${top} cm. ${level}." text-anchor="middle" font-size="14" font-weight="bold" fill="#42271c">
  <rect width="165" height="216" rx="10" fill="${sen?'#f9dbb4':'#c9e6cd'}"/>
  <circle cx="55" cy="72" r="48" fill="#fff4cb"/>
  <path d="M0 110Q18 93 39 110T109 98V150H0Z" fill="#889c62" opacity=".35"/>
  ${sen?`<ellipse cx="53" cy="143" rx="24" ry="5" fill="#63813c"/>
   <path d="M53 143Q36 127 53 113Q70 127 53 143" fill="#ac3652"/>
   <path d="M53 143Q34 144 31 123Q49 126 53 143Q57 126 75 123Q72 144 53 143" fill="#e87579"/>`:
   `<path d="M49 150l4-35m5 35 8-41" stroke="#4f763a" stroke-width="5"/>
   <path d="M50 127Q33 128 29 114Q45 114 50 127M62 126Q62 112 80 112Q75 125 62 126M61 137Q74 129 79 142Z" fill="#427544"/>
   <path d="M46 139h7m5-10h7M62 117h7" stroke="#ffdb87" stroke-width="2"/>`}
  <path d="M0 150H165V216H0Z" fill="#ce9251"/>
  <path d="M0 156H112M0 170H89M46 150l-9 35" stroke="#af733b" stroke-width="2"/>
  <rect x="8" y="5" width="77" height="22" rx="11" fill="${color}"/>
  <text x="46" y="21" fill="white">Kệ ${name}</text><text x="139" y="22">cm</text>
  <rect x="125" y="${base+step*origin-101}" width="35" height="111" rx="4" fill="#fff1bc" stroke="#875024"/>
  ${ticks}
  <path d="M13 150V73h12v77M89 ${foot-shift}V${73-shift}h12V${foot-shift}" fill="#733921"/>
  <path d="M15 147V78M92 ${foot-shift-2}V${78-shift}" stroke="#b6642f" stroke-width="3"/>
  <path d="M5 73H115" stroke="#67452c" stroke-dasharray="4 3"/>
  <g transform="rotate(${Math.atan2(-shift,76)*180/Math.PI} 19 73)">
   <rect x="4" y="67" width="107" height="13" rx="3" fill="#703621"/>
   <path d="M7 70H108" stroke="#cc7536" stroke-width="4"/>
   ${books}
  </g>
  ${cut?`<rect x="82" y="${base-step*length}" width="26" height="${step*length}" rx="2" fill="${color}"/>
   <text x="95" y="${base-7}" fill="white">${length}</text>`:
   `<path d="M88 ${foot}H125" stroke="#a23721" stroke-width="2" stroke-dasharray="3 2"/>
   <path d="M96 ${foot+3}V147m-4 -5 4 5 4-5M92 ${foot+8}l4-5 4 5" fill="none" stroke="#983923" stroke-width="2"/>`}
  <path d="M0 150H125" stroke="#184c40" stroke-width="3"/>
  <text x="25" y="166">Sàn</text>
  <rect y="188" width="165" height="28" rx="5" fill="${color}"/>
  <text x="82" y="207" fill="white">${!cut||passed?level:'Bên phải '+level.toLowerCase()}</text>
 </svg>`;
}

function picks(op,name,n,btn){
 return `<div class="wood-picks" role="group" aria-label="Kệ ${name}, chọn độ dài">
  <b>${name}</b>${woodLesson.choices.map(i=>btn(op,i,i,i===n,'aria-label="Kệ '+name+', '+i+' cm"' + (i===n?'':' aria-pressed="false"'))).join('')}
 </div>`;
}

export function woodPanel(seed,t,btn,esc,reminder){
 const {a,b,total,left,right,origin,cut,passed}=plan(seed,t);
 const other=3-origin,missing=total-a-b;
 const tiles=Array.from({length:total},(_,i)=>'<i class="'+(cut?(i<a?'wood-sen':'wood-tre'):'')+'">'+(cut?(i<a?'S':'T'):'')+'</i>').join('');
 let message='Dò từ sàn đến chân mỗi kệ. Mỗi ô gỗ dài 1 cm.';
 if(passed)message='Mực xếp sách lên cả hai kệ! Sen '+(left+origin)+' − '+origin+' = '+a+' cm. Tre '+(right+other)+' − '+other+' = '+b+' cm.';
 else if(cut)message='Đủ gỗ nhưng sách còn nghiêng. Cắt lại để tăng 1 cm cho kệ thấp và bớt 1 cm ở kệ kia.';
 else if(t.wood[3])message=a+' + '+b+' = '+(a+b)+' cm. '+(missing>0?'Còn dư '+missing:'Thiếu '+(-missing))+' cm gỗ. Sửa một số rồi thử lại.';
 else if(a&&b)message='Dự đoán xong chưa? Thử cắt để dựng hai miếng lên nhé.';
 else if(a||b)message='Chọn tiếp miếng cho kệ '+(a?'Tre':'Sen')+'.';
 const recut=(name,value,step)=>btn('recut',name+' +1 cm',value,false,
  [a+step,b-step].every(n=>woodLesson.choices.includes(n))?'':'disabled');
 const adjust=cut&&!passed?`<div class="yard-tools wood-adjust">${recut('Sen','sen',1)}${recut('Tre','tre',-1)}</div>`:'';
 const action=passed?btn('new-pair','Cặp kệ khác'):cut?(a===b?'':btn('flip','Đổi chỗ hai miếng')):
  btn('saw','Thử cắt','',false,a&&b?'':'disabled');
 return {title:'Xưởng mộc của Mực',glyph:'leaf',style:'cart-panel',body:reminder+`
 <article class="cart-play cart-controls yard-work wood-shop">
  <strong>Chia hết thanh gỗ ${total} cm để kê hai kệ.</strong>
  <div class="wood-racks">${rack('Sen',left,origin,a,cut,passed)}${rack('Tre',right,other,b,cut,passed)}</div>
  <div class="wood-strip" aria-hidden="true">${tiles}</div>
  <b>${a||'?'} + ${b||'?'} ${t.wood[3]?(cut?'=':'≠'):'→'} ${total} cm</b>
  ${passed?'':picks('sen','Sen',a,btn)+picks('tre','Tre',b,btn)}
  <p class="cart-feedback wood-result" role="status" tabindex="-1">${esc(t.feedback||message)}</p>
  ${adjust}<div class="yard-tools">${action}${passed?'':btn('hint','Gợi ý')}${reminder?'':btn('back','Về sân')}</div>
 </article>`};
}

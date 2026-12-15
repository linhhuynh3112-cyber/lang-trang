// The saved pieces are the only source of truth, including after a reload.
function plot(water,need,count){
 const slots=need+(count>need?1:0);
 const scale=slots===4 ? .78 : 1;
 const places=Array.from({length:slots},(_,i)=>{
  const filled=i<count,x=72+(i-(slots-1)/2)*44;
  const surplus=`<circle cy="3" r="15" fill="#962e15"/><text y="8" text-anchor="middle" font-size="14" font-weight="bold" fill="white">+${count-need}</text>`;
  const plant=`<ellipse cy="10" rx="19" ry="7" fill="${filled?'#684131':'#c68d54'}"/>
   <path d="M0 11V-3" stroke="#344f32" stroke-width="3"/>
   <path d="M0 3Q-15 4 -17 -11Q-2 -11 0 3" fill="#3f783d"/>
   <path d="M0 1Q0 -15 17 -17Q17 -2 0 1" fill="#77a338" stroke="#43612d"/>`;
  const mat='<ellipse cy="6" rx="20" ry="11" fill="#486442"/><path d="M-16 6H16" stroke="#adc873"/>';
  const drop='<path d="M0 -18Q-19 3 0 5Q19 3 0 -18" fill="#47c6f1" stroke="#155371" stroke-width="2"/><path d="M-4 -5v3" stroke="white" stroke-width="3"/>';
  const bowl='<ellipse cy="-6" rx="13" ry="8" fill="#fffbe2"/><path d="M-15 -6Q-12 9 0 9Q12 9 15 -6Z" fill="#f9eed5" stroke="#304e67" stroke-width="2"/><path d="M-12 -2H12" stroke="#40729b" stroke-width="3"/>';
  const empty='<ellipse rx="15" ry="10" stroke="#674530" stroke-width="2" stroke-dasharray="4 3" fill="#fff5d2"/>';
  return `<g transform="translate(${72+(x-72)*scale} 31) scale(${scale} 1)">${i>=need?surplus:water?plant:mat}<g transform="translate(0 34)">${filled?(water?drop:bowl):empty}</g></g>`;
 }).join('');
 return `<svg viewBox="0 0 144 86" aria-hidden="true">
  <rect width="144" height="86" rx="10" fill="${water?'#f8d792':'#edd2a2'}"/>
  <rect y="18" width="144" height="31" rx="7" fill="${water?'#955734':'#bc7744'}"/>
  <path d="M3 48H141" stroke="#704429" stroke-width="3"/>${places}</svg>`;
}

function station(t,btn,need,i){
 const water=t.task==='water',unit=water?'gáo':'bát',name=(water?'Luống ':'Bàn ')+(i+1);
 const count=t.pieces.filter(n=>n===i).length,diff=count-need;
 const state=diff>0?'Thừa '+diff:diff<0?'Thiếu '+(-diff):'Vừa đủ';
 const control=(op,label,empty)=>btn(op,label,i,false,
  `aria-label="${label} · ${name}${op==='transfer'?' sang '+(water?'luống ':'bàn ')+(2-i):''}, có ${count} ${unit}, cần ${need}"`+
  (empty?' aria-disabled="true"':''));
 return `<div role="group" aria-label="${name}">
  <strong>${name} · ${count}/${need} ${unit}</strong>
  ${plot(water,need,count)}
  <b class="${diff>0?'extra':diff<0?'short':'enough'}">${state}${diff?' '+unit:' ✓'}</b>
  ${control('piece',water?'Mở van +1':'Đặt bát +1',t.pieces.length>=12)}
  ${control('take',water?'Rút 1 gáo':'Bớt 1 bát',!count)}
  ${control('transfer',i?'← Chuyển 1':'Chuyển 1 →',!count)}
 </div>`;
}

function shelf(btn,gap,n){
 // Each centimetre is ten drawing units. The left foot stays planted.
 const delta=gap-n,angle=Math.atan2(delta*10,170)*180/Math.PI;
 const marks=Array.from({length:6},(_,i)=>`<path d="M250 ${110-10*i}h9" stroke="#553521" stroke-width="2"/>`).join('');
 return `<p>Mực nhờ em kê chân phải để sách đứng thẳng. Thử một miếng rồi nhìn xem bên nào thấp hơn.</p>
  <svg viewBox="0 -8 300 134" role="img" aria-label="Kệ ${delta>0?'thấp bên phải':delta<0?'cao bên phải':'đã cân bằng'}">
   <rect y="-8" width="300" height="134" rx="10" fill="#f6e6bc"/>
   <path d="M0 110H300V126H0" fill="#ba7947"/>
   <path d="M12 55H242" stroke="#926d41" stroke-dasharray="4 4"/>
   <path d="M48 110V55H62V110M218 ${110-n*10}V${55+delta*10}h14V${110-n*10}" fill="#754327"/>
   <g transform="rotate(${angle} 55 55)">
    <rect x="31" y="45" width="210" height="13" rx="3" fill="#8d502f"/>
    <path d="M32 48H239" stroke="#cb8a4e" stroke-width="4"/>
    <path d="M90 39h78" stroke="#215358" stroke-width="12"/>
    <path d="M96 27h66" stroke="#ad422c" stroke-width="12"/>
    <path d="M102 27h60M96 39h72" stroke="#fff8d9" stroke-width="6"/>
   </g>
   <rect x="211" y="${110-n*10}" width="28" height="${n*10}" fill="#217466"/>
   <path d="M250 110V60" stroke="#553521" stroke-width="2"/>${marks}
   <text x="264" y="65" font-size="13" fill="#553521">5</text>
   <text x="264" y="114" font-size="13" fill="#553521">0</text>
  </svg>
  <p>Thước đo khe hở · ${gap} cm. Miếng chêm · ${n} cm.</p>
  <div class="yard-wedges">${[1,2,3,4,5].map(i=>btn('piece',i+' cm',i,n===i)).join('')}</div>
  ${btn('undo','Gỡ miếng chêm')}`;
}

export function yardView(t,btn,gap,targets){
 if(t.task==='shelf')return shelf(btn,gap,t.pieces[0]||0);
 const goal=t.task==='water'?'Mầm nhờ em tưới mỗi cây một gáo.':'Vừng nhờ em đặt một bát cho mỗi lá chuối.';
 return `<p>${goal} Có thể chuyển một phần sang bên kia.</p>
  <div class="cart-houses">${targets.map((need,i)=>station(t,btn,need,i)).join('')}</div>`;
}

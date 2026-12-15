import {shelfReading} from './cart-journey.js';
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

function shelf(t,btn,gap){
 const {wedge,origin,ends,second}=shelfReading(t);
 // Both views share a floor and a scale of 15 drawing units per cm.
 const delta=gap-wedge,angle=Math.atan2(delta*15,127)*180/Math.PI;
 const floor=156,foot=floor-gap*15,base=floor-wedge*15,top=origin+gap;
 const tilt=delta>0?'Phải thấp':delta<0?'Phải cao':'Kệ ngang';
 const marks=Array.from({length:7},(_,n)=>{
  const selected=(ends>=1&&n===origin)||(ends===2&&n===top);
  return `<g transform="translate(283 ${floor+15*(origin-n)})">
   <path d="M0 0h13" stroke="#694626" stroke-width="2"/>
   ${selected?'<circle cx="24" r="8" fill="#125955"/>':''}
   <text x="24" y="5" fill="${selected?'white':'#47280e'}">${n}</text></g>`;
 }).join('');
 const prompt=ends===0?'Chọn vạch ngang sàn':ends===1?'Chọn vạch ngang đáy chân':delta?'Chọn miếng chêm':'Đã kê vừa';
 const formula=ends===2?top+' − '+origin+' = '+(delta?'?':wedge)+' cm':ends===1?'Sàn ở vạch '+origin:'';
 const desc=tilt+'. Khi Mực giữ kệ ngang, mặt sàn ở vạch '+origin+' cm, đáy chân phải ở vạch '+top+' cm.';
 const keys=ends<2?`<div class="measure-keys" role="group" aria-label="${prompt}">${Array.from({length:7},(_,i)=>btn('mark',i,i,false,'aria-label="Vạch '+i+' cm"')).join('')}</div>`:'';
 return `<div class="shelf-lab">
  <strong>${second?'Kệ thứ hai':'Kệ của Mực'} · Đo khe bên phải để kê sách.</strong>
  <svg viewBox="0 0 330 201" role="img" aria-label="${desc}" font-size="14" font-weight="bold" text-anchor="middle" fill="#482f20">
   <rect width="330" height="201" rx="12" fill="#f4deae"/>
   <rect x="186" width="144" height="201" rx="12" fill="#dbeadb"/>
   <path d="M0 156H186v45H0Z" fill="#ae693c"/>
   <path d="M8 76H180" stroke="#8a6948" stroke-dasharray="4 3"/>
   <path d="M63 156h95" stroke="#603920" stroke-width="6" opacity=".3"/>
   <path d="M24 156V76h13v80M151 ${base}V${76+15*delta}h13V${base}" fill="#714026"/>
   <g transform="rotate(${angle} 30 76)">
    <rect x="13" y="66" width="161" height="14" rx="4" fill="#754127"/>
    <path d="M16 69H171" stroke="#d28c56" stroke-width="5"/>
    <path d="M56 59h73M67 33h48" stroke="#185753" stroke-width="13"/>
    <path d="M61 46h66" stroke="#aa442b" stroke-width="13"/>
    <path d="M61 59h68M66 46h61M72 33h43" stroke="#fff7d7" stroke-width="7"/>
    <path d="M75 31h31M69 47h42M63 58h54" stroke="#bca277"/>
    <path d="M96 42h6v11l-3-2-3 2Z" fill="#cc5326"/>
   </g>
   <rect x="143" y="${base}" width="29" height="${wedge*15}" rx="2" fill="#11665c"/>
   <text x="91" y="183" fill="white">${tilt} · ${wedge?'chêm '+wedge+' cm':'chưa kê'}</text>
   <text x="257" y="21">Giữ kệ ngang</text>
   <text x="306" y="42">cm</text>
   <path d="M209 76H225V${foot}H209Z" fill="#774128"/>
   <rect x="194" y="62" width="55" height="14" rx="3" fill="#a95a2d"/>
   <path d="M198 65H244" stroke="#efb571" stroke-width="3"/>
   <rect x="283" y="${floor+origin*15-101}" width="39" height="112" rx="4" fill="#ffe69e" stroke="#855828"/>
   ${marks}
   <path d="M202 ${foot}H283" stroke="#9b3720" stroke-width="2" stroke-dasharray="5 2"/>
   <path d="M193 156H283" stroke="#165655" stroke-width="3"/>
   <path d="M245 ${foot+2}V154m-5 -5 5 5 5-5M240 ${foot+7}l5-5 5 5" fill="none" stroke="#a33e22" stroke-width="2"/>
   <text x="216" y="176">Sàn</text>
  </svg>
  <div class="shelf-step"><b>${prompt}</b> <span>${formula}</span></div>${keys}
  <div class="yard-wedges" role="group" aria-label="Độ dày miếng chêm">${[1,2,3,4,5].map(i=>btn('piece',i+' cm',i,wedge===i)).join('')}</div>
  <div class="shelf-adjust">${btn('slide','Dịch thước')}${btn('undo','Gỡ miếng chêm')}</div>
 </div>`;
}

export function yardView(t,btn,gap,targets){
 if(t.task==='shelf')return shelf(t,btn,gap);
 const goal=t.task==='water'?'Mầm nhờ em tưới mỗi cây một gáo.':'Vừng nhờ em đặt một bát cho mỗi lá chuối.';
 return `<p>${goal} Có thể chuyển một phần sang bên kia.</p>
  <div class="cart-houses">${targets.map((need,i)=>station(t,btn,need,i)).join('')}</div>`;
}

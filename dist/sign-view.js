import {signs,dialogues} from './sign-lesson.js';
import {journey,sideOf,houseId} from './sign-route.js';

function cottage(x,red){
 const roof=red?'#ae3e29':'#206350',tile=red?'#ef834a':'#509c68';
 return `<g transform="translate(${x} 0)">
  <ellipse cy="52" rx="35" ry="9" fill="#476337" opacity=".5"/>
  <path d="M-25 25H25V50H-25Z" fill="#ffe2a1"/>
  <path d="M-26 28H26V33H-26ZM-26 48H26V52H-26Z" fill="#b9743d"/>
  <path d="M-7 50V34H7V50M-21 44V35H-13V44M13 44V35H21V44" fill="#673728"/>
  <path d="M-34 28L-20 7H20L34 28Z" fill="${roof}" stroke="#553523" stroke-width="2"/>
  <path d="M-21 7H21M-25 15H25M-31 24H31" stroke="${tile}" stroke-width="4"/>
  <rect x="-19" y="10" width="38" height="18" rx="5" fill="${roof}"/>
  <text y="24" fill="white">${red?'Đỏ':'Xanh'}</text>
  <path d="M-25 36v12m50-12v12" stroke="#914f2d" stroke-width="3"/>
 </g>`;
}
// Mark the two supporting phrases only once the trip succeeds.
function evidence(guest,esc){
 let rest=guest.note,html='';
 for(const part of guest.clues){
  const at=rest.indexOf(part);
  if(at<0)return esc(guest.note);
  html+=esc(rest.slice(0,at))+'<mark>'+esc(part)+'</mark>';
  rest=rest.slice(at+part.length);
 }
 return html+esc(rest);
}
const gifts={
 'Mực':'<rect x="4" y="-16" width="12" height="11" fill="#f6da80" stroke="#462b2a"/><path d="M7 -15v9" stroke="#ad3a22" stroke-width="2"/>',
 'Mầm':'<path d="M7 -18h6l-1 3Q22 -2 10 -4Q0 -2 8 -15Z" fill="#fae09d" stroke="#623621"/><path d="M7 -15h7" stroke="#185234" stroke-width="2"/>',
 'Vừng':'<path d="M2 -14h16q-8 18-16 0" fill="#ffefd2" stroke="#503626"/><path d="M3 -13h14" stroke="#296376" stroke-width="2"/>',
 'Mây':'<path d="M10 -27L21 -19L12 -7L1 -19Z" fill="#ffbf33" stroke="#683022"/><path d="M10 -27L12 -7l5 5m-16-17h20" stroke="#aa2d41" fill="none"/>'
};
function map({place,roof,tried,guest,flipped,roofFlipped},esc){
 const fork=170+85*sideOf(place,flipped),x=fork+42*sideOf(roof,roofFlipped);
 const where=tried?'qua '+signs.places[place-1]+', đến nhà mái '+signs.roofs[roof-1]:'ở sân';
 const roads=[85,255].map(n=>'M170 189V163L'+n+' 123V91l-42-38m42 38 42-38').join('');
 const track='M170 189V163L'+fork+' 123V91L'+x+' 53';
 const person=`<g>
  <ellipse rx="13" ry="4" fill="#493418" opacity=".4"/>
  <path d="M-4 -8v7m8-7v7" stroke="#423020" stroke-width="5"/>
  <path d="M-10 -6L-6 -22H6L10 -6Z" fill="#ac3926" stroke="#753020" stroke-width="2"/>
  <circle cy="-23" r="10" fill="#ffcd8c" stroke="#583621" stroke-width="2"/>
  <path d="M-4 -24v3m8-3v3" stroke="#452b25" stroke-width="2.5"/>
  <path d="M-16 -26L0 -38L16 -26Q0 -22 -16 -26" fill="#ffe3a4" stroke="#915529" stroke-width="2"/>
  <path d="M-10 -12h20" stroke="#ffe682" stroke-width="3"/>
  ${gifts[guest.who]}
 </g>`;
 return `<svg viewBox="0 0 340 204" role="img" aria-label="${esc(guest.who+' '+where+'. Bên trái là '+signs.places[Number(flipped)]+'. Mỗi lối có mái '+signs.roofs[Number(roofFlipped)]+' bên trái.')}" text-anchor="middle" font-weight="bold" font-size="14">
 <rect width="340" height="204" fill="#a5ca71"/>
 <path d="M0 72Q62 52 105 88T220 93T340 53V204H0Z" fill="#80b264"/>
 <path d="M0 177Q65 144 126 166T260 184T340 154V204H0Z" fill="#609553"/>
 <path d="M170 0V104M174 0V104" stroke="#e6db92" stroke-width="2" stroke-dasharray="6 3"/>
 <path d="${roads}" fill="none" stroke="#c08846" stroke-width="24" stroke-linejoin="round"/>
 <path d="${roads}" fill="none" stroke="#ffe3a1" stroke-width="18" stroke-linejoin="round"/>
 ${[43,127,213,297].map((n,i)=>cottage(n,i%2===Number(roofFlipped))).join('')}
 <g transform="${flipped?'translate(340 0) scale(-1 1)':''}">
 <g transform="translate(37 114)">
  <ellipse rx="24" ry="6" fill="#527c42"/>
  <path d="M0 0v-36m0 23 -13-13M0 -21l14-12" stroke="#74482a" stroke-width="6"/>
  <path d="M-29-23Q-31-36-15-37Q-10-54 10-48Q24-46 22-36Q39-28 23-21Q-5-16-29-23" fill="#235b44"/>
  <ellipse cy="-40" rx="19" ry="9" fill="#48803f"/><ellipse cx="-7" cy="-44" rx="11" ry="5" fill="#a7c642"/>
 </g>
 <ellipse cx="299" cy="101" rx="35" ry="17" fill="#247d88" stroke="#c2eaaf" stroke-width="3"/>
 <path d="M273 98h17m11 12h16m-9-15h12" stroke="#81dcd8" stroke-width="3"/>
 <ellipse cx="297" cy="100" rx="14" ry="5" fill="#96bf4d"/>
 <path d="M297 99q-12-2-12-13l7 4 5-11 5 11 7-4q0 11-12 13" fill="#ffacc0" stroke="#bf4660"/>
 <g fill="#214e3a"><rect x="6" y="124" width="79" height="23" rx="8"/><rect x="263" y="124" width="70" height="23" rx="8"/></g>
 </g>
 <g fill="white"><text x="${flipped?295:45}" y="140">Cây bàng</text><text x="${flipped?42:298}" y="140">Ao sen</text></g>
 ${tried?`<path d="${track}" fill="none" stroke="#ac3619" stroke-width="5" stroke-dasharray="7 4"/>
 <g transform="translate(${x} 71)" class="sign-walk" style="--start:${170-x}px;--fork:${fork-x}px">${person}</g>`:
 '<g transform="translate(170 189)">'+person+'</g>'}
 </svg>`;
}
function feedback({guest,place,roof,tried,way,home,arrived}){
 if(arrived)return guest.end+' Đúng lối qua '+signs.places[place-1]+', đúng mái '+signs.roofs[roof-1]+'.';
 if(!tried)return !place?'Chọn lối đi theo lời nhờ của '+guest.who+'.':!roof?'Chọn mái nhà ở cuối đường.':'Đọc lại hai dòng rồi cho khách đi thử.';
 const here=guest.who+' tới nhà mái '+signs.roofs[roof-1]+' bên '+signs.places[place-1]+'. ';
 return here+(way?'Đúng lối rồi! Chỉ đổi màu mái nhé.':home?'Đúng mái rồi! Chỉ đổi lối đi nhé.':'Cả lối đi và màu mái đều khác lời nhờ.');
}
function board(j,btn){
 const {place,roof,tried,guest,arrived,flipped,roofFlipped}=j;
 const order=flipped?[2,1]:[1,2],houses=roofFlipped?[2,1]:[1,2];
 function target(op,n,label,x,selected,group=''){
  const name=group?'Nhà mái '+signs.roofs[n-1]+' bên '+signs.places[group-1]:label;
  const extra='aria-label="'+name+'" data-house="board'+group+'" style="left:'+x+'%" data-target="'+op+'"';
  return btn(op,'<span>'+label+'</span>',n,selected,extra+(selected?'':' aria-pressed="false"'));
 }
 const forks=order.map(n=>j.talk?
  '<span class="fork-tag" style="left:'+(50+sideOf(n,flipped)*36)+'%">'+(n===1?'Cây bàng':'Ao sen')+'</span>':target('fork',n,n===1?'Cây bàng':'Ao sen',50+sideOf(n,flipped)*36,n===place)).join('');
 const homes=order.map(k=>houses.map(n=>{
  const label=n===1?'Đỏ':'Xanh',x=50+24*sideOf(k,flipped)+12*sideOf(n,roofFlipped);
  if(j.talk){
   const id=houseId(k,n),on=j.talk.marked.includes(id);
   const name='Mái '+signs.roofs[n-1]+' bên '+signs.places[k-1];
   return btn('mark','<span>'+label+'</span>',id,on,'aria-label="'+name+'" data-target="roof" data-house="board'+k+'" style="left:'+x+'%"'+(on?'':' aria-pressed="false"'));
  }
  if(k!==place)return '<span class="roof-tag" style="left:'+x+'%">'+label+'</span>';
  return target('roof',n,label,x,n===roof,k);
 }).join('')).join('');
 const where=tried?' qua '+signs.places[place-1]+', tới nhà mái '+signs.roofs[roof-1]:' ở đầu đường';
 return `<div class="sign-board">
  <div class="sign-land">
   <canvas width="800" height="600" role="img" aria-label="${guest.who+where}. Từ trái sang phải là ${order.map(n=>signs.places[n-1]).join(' và ')}. Mỗi lối có mái ${houses.map(n=>signs.roofs[n-1]).join(' rồi mái ')}."></canvas>
   ${arrived?'':forks+homes}
  </div>
  ${arrived?`<div class="sign-path" aria-hidden="true">Qua ${signs.places[place-1]} → Nhà mái ${signs.roofs[roof-1]}</div>`:''}
 </div>`;
}
function details(t,guest,btn,esc){
 const {picks,layout}=t.signCheck;
 const words=[...guest.clues,...guest.distractors.map(([word])=>word)];
 const orders=[[0,2,1,3],[3,1,0,2],[2,0,3,1],[1,3,2,0],[3,2,1,0],[1,0,3,2]];
 const order=orders[(t.route[0]+2*layout)%orders.length];
 return `<div class="sign-proof" role="group" aria-label="Căn cứ kiểm biển">
  <b>Chọn chi tiết về lối đi và mái nhà · ${picks.length}/2</b>
  <div class="sign-options">${order.map(i=>btn('clue',esc(words[i]),i,picks.includes(i),
   picks.includes(i)?'':'aria-pressed="false"')).join('')}</div>
 </div>`;
}
function flatHomes(j,btn){
 const places=j.flipped?[2,1]:[1,2],roofs=j.roofFlipped?[2,1]:[1,2];
 return '<div class="sign-options" role="group" aria-label="Đánh dấu nhà">'+places.map(k=>roofs.map(n=>{
  const id=houseId(k,n),on=j.talk.marked.includes(id);
  return btn('mark',signs.places[k-1]+' · mái '+signs.roofs[n-1],id,on,on?'':'aria-pressed="false"');
 }).join('')).join('')+'</div>';
}
function conversation(t,j,btn,esc,reminder){
 const {guest,talk,arrived}=j,{line,reply}=dialogues[t.route[0]];
 const response=talk.answered?(reply||'Đúng rồi, em đã có đủ hai chi tiết!'):'';
 const instruction=j.tried&&!arrived?'Chạm nhà vừa đến để bỏ dấu rồi chọn lại theo lời đáp.':
  !talk.answered?'Chạm mọi mái nhà có thể đúng. Cần hỏi thêm gì?':
  !reply?'Giữ dấu ở nhà đúng rồi dẫn bạn đi nhé!':'Chạm lại để bỏ nhà không khớp lời đáp. Giữ một nhà rồi đi.';
 const decisions=btn('ask','Đi lối nào?','place')+btn('ask','Mái màu gì?','roof')+btn('ask','Đã đủ','ready');
 return {title:'Hỏi đường cùng bạn',glyph:'leaf',style:'cart-panel',body:reminder+`
 <article class="cart-play cart-controls yard-work sign-map sign-talk">
  <p class="sign-letter" tabindex="-1"><b>${guest.who}</b> “${esc(line)}”${response?'<span class="sign-answer">'+esc(response)+'</span>':''}</p>
  ${arrived?'':'<p class="sign-goal">'+instruction+'</p>'}
  ${map(j,esc)}
  ${arrived?'':flatHomes(j,btn)}
  ${board(j,btn)}
  <p role="status" class="cart-feedback sign-note" tabindex="-1">${esc(t.feedback||(j.tried?feedback(j):'Đã đánh dấu '+talk.marked.length+' nhà.'))}</p>
  ${talk.answered?'':'<div class="yard-tools sign-questions">'+decisions+'</div>'}
  ${arrived?btn('talk','Nghe lời nhờ tiếp theo'):''}
  <div class="yard-tools">${arrived?btn('guest','Dẫn khách như cũ'):(talk.answered?btn('walk','Đi thử'):'')+btn('hint','Gợi ý')}${reminder?'':btn('back','Về sân')}</div>
 </article>`};
}
export function signPanel(t,btn,esc,reminder){
 const j=journey(t),{guest,place,roof,arrived}=j;
 if(t.talk)return conversation(t,j,btn,esc,reminder);
 const review=t.signCheck&&!arrived;
 const message=review&&!j.tried?'Kiểm tra biển của bạn. Giữ phần đúng, chạm để sửa phần sai.':feedback(j);
 const choices=(op,list,prefix,selected,flip)=>(flip?[2,1]:[1,2]).map(n=>btn(op,prefix+list[n-1],n,selected===n,
  selected===n?'':'aria-pressed="false"')).join('');
 return {title:'Hai ngả đường làng',glyph:'leaf',style:'cart-panel',body:reminder+`
 <article class="cart-play cart-controls yard-work sign-map">
  <p class="sign-letter" tabindex="-1"><b>${guest.who}</b> “${arrived?evidence(guest,esc):esc(guest.note)}”</p>
  ${review?details(t,guest,btn,esc):''}
  ${map(j,esc)}
  ${arrived?'':`<div class="sign-options" role="group" aria-label="Dòng 1, chọn lối đi">${choices('fork',signs.places,'Qua ',place,j.flipped)}</div>
  <div class="sign-options" role="group" aria-label="Dòng 2, chọn nhà">${choices('roof',signs.roofs,'Nhà mái ',roof,j.roofFlipped)}</div>`}
  ${board(j,btn)}
  ${arrived?btn('talk','Hỏi khách trước khi dẫn đường'):''}
  ${arrived?(t.signCheck?btn('inspect','Kiểm biển cho bạn khác'):btn('remap','Đổi cảnh · kiểm tra biển')):''}
  <p role="status" class="cart-feedback sign-note" tabindex="-1">${esc(t.feedback||message)}</p>
  <div class="yard-tools">${arrived?btn('guest','Khách tiếp theo'):btn('walk','Đi thử','',false,place&&roof?'':'disabled')+btn('hint','Gợi ý')}${reminder?'':btn('back','Về sân')}</div>
 </article>`};
}

// Panels for the road to Trạng, the young three-horn and the village craft.
import {stops,exams,stopName,stopDone,nextStop,nextExam,examNeeds,rank,roadOf,dinoStage,dinoName,growth,cares,caresToday,guilds} from './road-rules.js';
import {riddles} from './riddle-rules.js';
import {toad} from './riddle-art.js';
import {print} from './folk-art.js';

const subject={math:'Toán',vi:'Tiếng Việt',en:'Tiếng Anh'};
const escape=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const canvas=(stage,extra='')=>`<canvas width="320" height="320" data-dino="${stage}" ${extra} aria-hidden="true"></canvas>`;
const stageName={egg:'Quả trứng',baby:growth[0].name,young:growth[1].name,adult:growth[2].name};
const short={math:'Toán',vi:'Tiếng Việt',en:'Tiếng Anh'};
export {taskCard} from './story-view.js';
export const inline=name=>name[0].toLocaleLowerCase('vi')+name.slice(1);
export function lacking(s,need){
 const rows=Object.entries(need.lessons).filter(([,n])=>n),all=rows.reduce((t,[,n])=>t+n,0);
 const study=rows.length===1?`${all} bài ${short[rows[0][0]]}`:all?all+' bài':'';
 return 'Còn '+[study,need.care?`chăm ${dinoName(s)} ${need.care} lần`:''].filter(Boolean).join(', ');
}
// The one thing to do now. The map, the mayor's book and the study page all read it here.
export function roadCall(s){
 const x=nextStop(s);
 if(!x)return null;
 if(x.kind==='riddle')return {small:'Trạng Cóc đố em',title:stopName(x),cta:'Thử ngay'};
 if(x.kind==='home')return {small:'Trạng nguyên về làng',title:stopName(x),cta:'Lên lưng Ba sừng'};
 const need=examNeeds(s,x.n);
 return {small:need.ready?'Khoa thi đã mở':'Để được đi '+inline(stopName(x)),title:stopName(x),ask:need.ready?'':lacking(s,need),cta:need.ready?'Vào trường thi':'Ôn bài',need};
}
function needs(s,need,button){
 if(need.ready)return '';
 const rows=Object.entries(need.lessons).filter(([,n])=>n).map(([k,n])=>button('study-subject',`${subject[k]} <b>${n} bài nữa</b>`,'button secondary',k));
 if(need.care)rows.push(button('dino',`Chăm ${escape(dinoName(s))} <b>${need.care} lần nữa</b>`,'button secondary'));
 return `<p>Trước khi đi thi, em cần:</p><div class="actions left">${rows.join('')}</div>`;
}
// The same card on every page that suggests something to do.
export function roadLead(s,button,study=false){
 const x=nextStop(s),call=roadCall(s);
 if(!x)return '';
 const waits=call.need&&!call.need.ready;
 const action=!waits?button('road-lead',call.cta,'button primary',x.id):study?(call.need.care?button('dino','Chăm '+escape(dinoName(s)),'button secondary'):''):button('learn','Tới Luyện tập','button primary')+(call.need.care?button('dino','Chăm '+escape(dinoName(s)),'button secondary'):'');
 const line=!waits?(x.kind==='riddle'?'Giải bằng cách thử trên đồ vật.':x.kind==='exam'?'Em đã ôn đủ bài. Vào thi thôi!':'Cả làng ra đón em ở cổng.'):'Một bài đúng hay một sao mới ở Toán, Tiếng Việt, Tiếng Anh đều tính là một.';
 return `<section class="road-now road-lead" aria-label="Việc tiếp theo của em">${toad(waits?'':'ok')}<div><small>Đường thành Trạng · ${rank(s)}</small><h3>${waits?escape(call.ask)+' để '+inline(stopName(x)):stopName(x)}</h3><p>${line}</p>${action?`<div class="actions left">${action}</div>`:''}</div></section>`;
}
export function roadPanel(s,button){
 const now=nextStop(s),call=roadCall(s),stage=dinoStage(s),r=roadOf(s),at=now?stops.indexOf(now):stops.length;
 const card=now?`<section class="road-now">${toad(call.need?.ready===false?'':'ok')}<div><small>${call.small}</small><h3>${call.title}</h3>
   <p>${now.kind==='riddle'?'Câu đố này giải bằng cách thử trên đồ vật. Thử sai bao nhiêu lần cũng được.':now.kind==='exam'?`Thi ở ${exams[now.n].place}: một bài thi tổng hợp, rồi một câu đố khó của Trạng Cóc.`:'Cả làng ra đón em ở cổng.'}</p>
   ${call.need&&!call.need.ready?needs(s,call.need,button):button('road-go',call.cta,'button primary',now.id)}</div></section>`:
  `<section class="road-now">${toad('ok')}<div><small>Trạng nguyên của làng</small><h3>Em đã đi trọn con đường</h3><p>Trạng Cóc vẫn thích đố lại. Chạm vào một câu đố bên dưới để chơi với số mới.</p>${button('road-parade','Xem lại lễ vinh quy','button secondary')}</div></section>`;
 return {title:'Đường thành Trạng',caption:'Danh hiệu: '+rank(s),glyph:'flag',style:'folk-page road-page',body:`
  ${card}
  ${stage?`<button type="button" class="road-dino" data-act="dino">${canvas(stage)}<span><strong>${escape(dinoName(s))}</strong><small>${stageName[stage]} · ${stage==='egg'?'Đang chờ nồi nước ấm':'Đã chăm '+s.dino.care+' lần'}</small></span></button>`:''}
  <ol class="road-line">${stops.map((x,i)=>{
   const done=stopDone(s,x),here=x===now,name=stopName(x);
   const label=done?(x.kind==='exam'?'Đỗ · '+exams[x.n].title:x.kind==='home'?'Đã về làng':'Đã giải · chơi lại'):here?'Đang ở đây':i===at+1?'Chặng kế tiếp':'';
   const body=`<i class="mile">${x.kind==='exam'?print('exam'+x.n):x.kind==='home'?print('home'):done||here?toad(done?'ok':''):'?'}</i><span><strong>${done||here||x.kind!=='riddle'?name:'Câu đố bí mật'}</strong><small>${label}</small></span>`;
   return `<li class="${x.kind}${done?' done':here?' here':''}">${done&&x.kind==='riddle'?button('road-again',body,'mile-button',x.id):`<div class="mile-button">${body}</div>`}</li>`;}).join('')}</ol>
  <details class="town-record"><summary>Chuyện thật về các khoa thi</summary>${exams.map(e=>`<p><b>${e.name}.</b> ${e.real}</p>`).join('')}<p>Người đỗ được làng tổ chức rước về, gọi là vinh quy. Trạng Cóc và Ba sừng là chuyện tưởng tượng.</p></details>`};
}
const careArt={feed:'Chia lá theo khẩu phần',read:'Đọc sổ để hiểu nó muốn gì',train:'Dạy nó nghe lệnh'};
export function dinoPanel(s,button,said){
 const stage=dinoStage(s);
 if(!stage)return roadPanel(s,button);
 const name=escape(dinoName(s)),done=caresToday(s),next=growth.find(g=>g.at>s.dino.care);
 return {title:s.dino.name?name:'Ba sừng của em',caption:stageName[stage],glyph:'leaf',style:'folk-page dino-page',body:`
  <div class="dino-stage">${canvas(stage,stage==='adult'?'data-plough="1"':'')}</div>
  ${said?`<p class="stall-note ok" role="status" tabindex="-1">${said}</p>`:''}
  ${stage==='egg'?`<p>Quả trứng còn ấm! Trạng Cóc bảo phải có đúng lượng nước ấm thì nó mới nở.</p>${button('road','Tới câu đố nồi nước','button primary')}`:`
  <form class="dino-name" data-dino-name><label>Tên của nó <input id="dino-name" maxlength="14" autocomplete="off" value="${escape(s.dino.name)}" placeholder="Ba sừng"></label>${button('dino-name','Đặt tên','button secondary')}</form>
  <h3>Hôm nay</h3><div class="care-row">${Object.entries(cares).map(([k,[sub,label]])=>done.includes(k)?`<div class="care done"><strong>${label}</strong><small>Xong rồi. Mai làm tiếp.</small></div>`:button('dino-care',`<strong>${label}</strong><small>${careArt[k]} · ${subject[sub]}</small>`,'care',k)).join('')}</div>
  <p>${next?`Chăm thêm ${next.at-s.dino.care} lần nữa thì ${name} lên bậc “${next.name}”.`:`${name} đã lớn: biết kéo cày, đi rước và chở em về vinh quy.`} Hôm nào em bận, ${name} tự đi chơi quanh ruộng và vẫn khỏe mạnh.</p>
  ${button('dino-find','Ra xem nó trong làng','button secondary')}`}
  <details class="town-record"><summary>Chuyện thật về khủng long ba sừng</summary><p>Tên khoa học là Triceratops. Nó sống khoảng 68 đến 66 triệu năm trước ở Bắc Mỹ, ăn cây cỏ, dài chừng 8 đến 9 mét, tức là dài hơn hai chiếc ô tô nối đuôi nhau.</p><p>Người và khủng long chưa từng sống cùng thời. Con vật trong làng này là chuyện tưởng tượng. Những gì ta biết về khủng long thật là nhờ xương hóa đá.</p></details>`};
}
export function guildPanel(s,button){
 const mine=s.worlds[s.active].guild;
 return {title:'Chọn nghề cho làng',caption:mine?guilds[mine].name:'Mỗi làng một nghề',glyph:'market',style:'folk-page guild-page',body:`
  <p>Nghề em chọn sẽ hiện trước cửa từng nhà, có hàng riêng ở sạp và một đoàn riêng trong đêm rước. Muốn đổi nghề lúc nào cũng được.</p>
  <div class="guild-grid">${Object.entries(guilds).map(([id,g])=>`<button type="button" class="guild-card" data-act="guild-pick" data-value="${id}" aria-pressed="${mine===id}">${print(id)}<strong>${g.name}</strong><small>${g.look}</small><small>Hàng riêng: ${g.ware} · Đoàn rước: ${g.fair}</small>${mine===id?'<em>Nghề của làng</em>':''}</button>`).join('')}</div>`};
}
export {riddles,nextExam};

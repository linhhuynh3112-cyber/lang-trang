import {currentLetter,locationName} from './mail.js';
export function mailPanel(t,btn,esc){
 const l=currentLetter(t),m=t.mail,won=m?.receipt,stop=m?.stop;
 const pieces=won?l.order:t.pieces;
 const pos=stop?'Bác đưa thư dừng '+locationName(stop):'Bác đưa thư chờ ở ngã ba';
 const side=[l.left,5-l.left];
 const labels=side.map(i=>locationName(i));
 const stamp=won?'<strong class="mail-seal">✓ Đã trao thư cho '+l.who+'</strong>':'';
 const caption=won?'Thư đã tới tay '+l.who:pos;
 const map='<div class="mail-stage"><canvas width="800" height="424" role="img" aria-label="Nhà trái '+labels[0]+', nhà phải '+labels[1]+'. '+caption+'."></canvas>'+
  (won?'':side.map((i,j)=>btn('piece',labels[j],i,pieces.includes(i),'data-house="'+j+'" aria-label="Chọn nhà '+labels[j]+'"')).join(''))+'</div>';
 const line=won?l.order.map(i=>l.words[i]).join(' '):pieces.map((i,j)=>btn('remove',l.words[i]||'…',j,false,'aria-label="Bỏ '+(l.words[i]||'mảnh cũ')+'"')).join('');
 const note=won?l.explain:esc(t.feedback)||'Chọn mảnh lời hoặc chạm nhà để thêm mốc. Chạm mảnh trong câu để bỏ.';
 const bank=l.bank.map(i=>btn('piece',l.words[i],i,pieces.includes(i))).join('');
 return {title:'Gửi lời chỉ đường',glyph:'journal',style:'cart-panel',body:'<article class="mail-card">'+
  '<p class="mail-goal">'+(won?stamp:l.goal)+'</p>'+map+
  '<p class="mail-note" tabindex="-1" role="status">'+note+'</p>'+
  '<div class="mail-line">'+(line||'Lời nhắn của em…')+'</div>'+
  (won?'<p>Một dấu thư trong sổ. Gửi thêm để luyện, không tăng số dấu.</p><div class="mail-actions">'+btn('activity','Gửi thư mới','message')+btn('mail-close','Về sân chung')+'</div>':
   '<div class="mail-bank">'+bank+'</div><div class="mail-actions">'+btn('check','Đưa thư đi')+btn('hint','Gợi ý · '+(m?.help||0)+'/3')+btn('undo','Bỏ mảnh cuối')+btn('back','Về sân chung')+'</div>')+'</article>'};
}

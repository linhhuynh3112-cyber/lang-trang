import {beds,puzzle,begin,restore,board,sum,predict,move} from './pond-grade4.js';
import {bank,lotus,leaf} from './pond-art.js';
import {preferences} from './preferences.js';

const cache=new Map(),key=k=>'lang-dom-v1-'+k;
const read=k=>cache.get(k)??preferences.getItem(key(k));
function write(k,v){
 preferences.setItem(key(k),v);
 if(preferences.getItem(key(k))===v)cache.delete(k);
 else cache.set(k,v);
}
const won=i=>read('flower'+i)==='1';
export const blooms=()=>beds.filter((_,i)=>won(i)).length;
const button=(k,label,attrs='')=>`<button data-dd="${k}" ${attrs}>${label}</button>`;
const tag=i=>'ABCD'[i];

export function openPond(port,audio,refresh,source='Chợ nổi'){
 const box=document.createElement('dialog');
 box.className='dd';box.setAttribute('aria-label','Đầm đom đóm');
 document.body.append(box);
 let id,s,q,from,note,garden,raw;
 function load(i){
  id=i;raw=read('bed'+id);s=restore(id,raw);q=puzzle(id,s.round);
  from=null;note='';garden=false;draw();
 }
 function field(){
  const a=board(q,s),k=s.step,target=k<2?q.mean:q.next;
  const [place,story,ending]=beds[id];
  const stage=['Dự đoán','Chia đều','Đón đàn','Soi lối','Đã nở hoa'][k];
  const task=[
   'Trung bình mỗi lá có mấy con?',
   'Chia đều cho 3 lá, mỗi lá '+target+' con.',
   'Muốn 4 lá có trung bình '+target+' con, cần đón thêm mấy con?',
   'Chia đều cho 4 lá, mỗi lá '+target+' con.',
   'Mỗi lá có '+target+' con. Vườn đã nở '+blooms()+'/4 hoa.'
  ][k];
  const prompt=k===0?'Cộng số con trên ba lá rồi chia cho 3.':k===2?'Lá D vừa mọc. Tìm tổng mới rồi trừ số con đang có.':
   k===4?'Ghé góc khác để cả đầm cùng sáng.':from===null?'Chọn lá gửi rồi chọn lá nhận một con.':'Đang gửi từ '+tag(from)+'. Chọn lá nhận hoặc chạm lại để hủy.';
  const pads=a.map((n,i)=>{
   const d=n-target;
   const status=k%2?(d===0?'đủ':(d>0?'thừa ':'thiếu ')+Math.abs(d)):'';
   const title='Lá '+tag(i)+' · '+n+(status?' · '+status:'');
   const art=leaf(n)+'<b>'+title+'</b>';
   return k%2?button('pad'+i,art,`aria-pressed="${from===i}" class="dd-pad"`):'<div class="dd-pad">'+art+'</div>';
  }).join('');
  const answer=k===0||k===2;
  return `<section class="dd-game">
  <div class="dd-goal"><small>${place} · ${stage}</small><h2 tabindex="-1">${k===4?ending:story}</h2><strong>${task}</strong></div>
  <div class="dd-water ${k===4?'dd-lit':''}">
   ${bank(id)}
   <div class="dd-pads">${pads}${a.length===3?'<div class="dd-bud">'+(k===2?leaf(0):lotus(id))+'<b>'+(k===2?'Lá D · chờ đàn':'Hoa sen')+'</b></div>':''}</div>
   <div class="dd-total">${a.join(' + ')} = ${k===0?'?':sum(a)} con${k===4?lotus(id):''}</div>
  </div>
  <div class="dd-panel">
   <p role="status" tabindex="-1">${note||prompt}</p>
   ${answer?'<div class="dd-nums">'+Array.from({length:10},(_,i)=>button('n'+(i+1),i+1,'aria-label="'+(i+1)+' con"')).join('')+'</div>':''}
   <div class="dd-nav">${k===4?button('again','Đổi đàn')+button('garden','Ngắm hoa'):
    (answer?'':button('undo','Lùi một bước',s.moves.length?'':'disabled'))+button('hint','Gợi ý')}</div>
  </div></section>`;
 }
 function draw(focus){
  box.innerHTML=`<header>${button('close','‹ '+source)}<b>Đầm đom đóm</b>${button(garden?'back':'garden',garden?'Về lá':'Vườn sen')}</header>
   ${cache.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   ${garden?`<section class="dd-garden"><h2 tabindex="-1">Vườn sen · ${blooms()}/4 hoa</h2>${bank(id)}<div>
   ${beds.map(([name,,ending],i)=>button('bed'+i,lotus(i)+'<b>'+name+'</b><small>'+(won(i)?ending:'Chưa nở')+'</small>',won(i)?'':'class="dd-wait"')).join('')}</div></section>`:field()}`;
  box.querySelector(focus?'[data-dd="'+focus+'"]':note&&!garden?'[role=status]':'h2')?.focus({preventScroll:true});
 }
 function fly(i,j){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||box.closest('.low-motion'))return;
  const pos=n=>box.querySelectorAll('.dd-pad')[n].getBoundingClientRect();
  const a=pos(i),b=pos(j),x=b.left-a.left,y=b.top-a.top;
  const bug=document.createElement('i');bug.className='dd-fly';
  bug.style.left=a.left+a.width/2+'px';bug.style.top=a.top+a.height/2+'px';
  box.append(bug);
  bug.animate([{transform:'translate(0,0)'},{transform:'translate('+x/2+'px,'+(y/2-30)+'px)'},{transform:'translate('+x+'px,'+y+'px)'}],{duration:580,easing:'ease-in-out'}).onfinish=()=>bug.remove();
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.dd;
  if(!k)return;
  if(k==='close'){box.close();return;}
  if(k==='garden'||k==='back'){garden=k==='garden';draw();return;}
  if(k.startsWith('bed')){load(+k.slice(3));return;}
  if(read('bed'+id)!==raw){load(id);note='Thẻ khác vừa chơi. Xem lại các lá nhé.';draw();return;}
  let focus,flight;
  note='';
  if(k==='hint'){
   note=s.step===0?q.start.join(' + ')+' = '+sum(q.start)+'. Chia tổng cho số lá.':
    s.step===2?'Cần '+q.next+' × 4 = '+q.next*4+' con. Đã có '+sum(q.start)+' con.':'Chọn lá thừa làm nơi gửi, lá thiếu làm nơi nhận. Giữ lá đủ.';
   draw();return;
  }
  if(k==='again'){s=begin((s.round+1)%12);q=puzzle(id,s.round);}
  else if(k==='undo'){flight=s.moves.pop().slice().reverse();from=null;note='Đã trả lại một con. Chọn lá gửi.';}
  else if(k.startsWith('n')){
   note=predict(q,s,+k.slice(1));audio.feedback(note?'wrong':'cheer');
  }else if(k.startsWith('pad')){
   const i=+k.slice(3);
   if(from===null||from===i){
    from=from===i?null:i;
    if(!board(q,s)[i]){from=null;note='Lá trống. Chọn lá có đom đóm.';}
    draw(k);return;
   }
   if(!move(q,s,from,i)){note='Lá này đã đầy. Chọn lá khác.';draw();return;}
   flight=[from,i];from=null;
   if(s.step===4){
    note=won(id)?'Hoa này đã nở.':'Một hoa mới trong vườn sen!';
    write('flower'+id,'1');audio.feedback('festival');
   }else if(s.step===2)audio.feedback('cheer');
   else focus=k;
  }
  raw=JSON.stringify(s);write('bed'+id,raw);write('last',String(id));draw(focus);
  if(flight)fly(...flight);
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=read('last');
 box.showModal();load(/^[0-3]$/.test(last)?Number(last):port);
}

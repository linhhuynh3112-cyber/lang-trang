import {preferences} from './preferences.js';
import {bays,task} from './rescue-grade4.js';
import {act,fresh,restore,reading} from './rescue-game.js';
import {sea,friend} from './rescue-art.js';
const key='lang-cuu-ho-v1-',memory=new Map();
const read=k=>memory.get(k)??preferences.getItem(key+k);
function write(k,v){
 preferences.setItem(key+k,v);
 if(preferences.getItem(key+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const won=i=>read('badge'+i)==='1';
const total=()=>Array.from({length:8},(_,i)=>won(i)).filter(Boolean).length;
const btn=(k,label,attrs='')=>`<button type="button" data-sea="${k}" ${attrs}>${label}</button>`;
const towers=['A','B'];
function pad(q,s){
 if(!s.phase)return ['Xoay để hai tia gặp nhau ở một phao','Tính từ cờ 0°. Mỗi nấc 15°. Nâng tia lên hoặc hạ xuống.',
  towers.map((t,i)=>`<div><strong>${t} · ${reading(q.pair[i],q.flip[i])}°</strong>${
   btn(i+'-','↓ Hạ','aria-label="Hạ '+t+'"')+btn(i+'+','↑ Nâng','aria-label="Nâng '+t+'"')}</div>`).join('')+btn('find','Soi phao')];
 if(s.phase===1)return ['Bạn trôi theo sóng! Báo hai góc mới cho thuyền','Cờ đã đổi bên ở một tháp. Đọc từ 0° đến tia liền.',
  '<div>'+towers.map((t,i)=>btn(t,t+' · '+(s.digits[i]||'…')+'°','aria-pressed="'+(s.active===i)+'"')).join('')+'</div>'+
  '<div class="duo-num">'+[1,2,3,4,5,6,7,8,9,0].map(n=>btn(n,n)).join('')+'</div><div>'+btn('erase','Gỡ số cuối')+btn('send','Đón bạn')+'</div>'];
 return [q.end,'A · '+s.digits[0]+'° và B · '+s.digits[1]+'° · '+total()+'/8 huy hiệu',
  '<div>'+btn('swap','Đổi dòng')+btn('next','Chuyến tiếp')+'</div>'];
}
export function rescue(refresh=()=>{},source='Đèn biển'){
 const el=document.createElement('dialog');
 el.className='pt duo';
 el.setAttribute('aria-label','Đôi đèn cứu hộ');
 document.body.append(el);
 let id,s,q,raw,note='',list=false;
 function load(i){
  id=i;raw=read(i);s=restore(i,raw);q=task(i,s.round);list=false;
  write('last',String(i));
 }
 function draw(focus,animate=false){
  const [title,hint,buttons]=pad(q,s);
  const motion=animate&&!document.documentElement.classList.contains('low-motion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.dataset.port=id%4;
  el.innerHTML=`<header>${btn('exit','‹ '+source)}<b>Cứu hộ</b>${list?btn('back','Trở lại'):btn('list','Sổ '+total()+'/8')}</header>
  ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
  ${list?`<section class="duo-book"><h2 tabindex="-1">Đàn bạn · ${total()}/8</h2>
  ${Array.from({length:8},(_,i)=>btn('go'+i,'<svg viewBox="-36 -30 72 60" aria-hidden="true">'+friend(i)+'</svg>'+(won(i)?'★ ':'')+bays[i%4][0]+' '+(i<4?1:2))).join('')}</section>`:
  `<section class="duo-body"><div><p>${q.bay} · ${s.phase===2?'Đã đón':'Tìm'} ${q.animal}</p>${sea(id,q,s,motion)}</div>
  <section class="pt-pad"><h2 tabindex="-1">${title}</h2><p role="status" tabindex="-1">${note||hint}</p>${buttons}</section></section>`}`;
  (el.querySelector(note?'[role=status]':focus?'[data-sea="'+focus+'"]':'h2')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function handle(k){
  note='';
  if(k==='exit'){el.close();return;}
  if(k==='list'||k==='back'){list=k==='list';draw();return;}
  if(k.startsWith('go')||k==='next'){load(k==='next'?(id+1)%8:+k.slice(2));draw();return;}
  if(read(id)!==raw){load(id);note='Thẻ khác vừa đổi chuyến. Đã mở bản mới.';draw();return;}
  const phase=s.phase;
  if(k==='swap'){s=fresh((s.round+1)%4);q=task(id,s.round);}
  else note=act(q,s,k);
  if(s.phase===2&&phase!==2)write('badge'+id,'1');
  raw=JSON.stringify(s);write(id,raw);write('last',String(id));
  draw(phase===s.phase?k:null,s.phase!==phase);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.sea;if(k)handle(k);};
 el.onkeydown=e=>{
  if(list||e.altKey||e.metaKey||e.ctrlKey)return;
  const k=e.key;
  if(!s.phase&&['ArrowUp','ArrowDown'].includes(k)){
   const t=e.target.dataset.sea;
   if(!/^[01][+-]$/.test(t))return;
   e.preventDefault();handle(t[0]+(k==='ArrowUp'?'+':'-'));
  }else if(s.phase===1&&(/^[0-9aAbB]$/.test(k)||k==='Backspace')){
   e.preventDefault();handle(k==='Backspace'?'erase':k.toUpperCase());
   el.querySelector('[data-sea=send]').focus();
  }
 };
 el.onclose=()=>{el.remove();refresh();};
 const last=read('last');
 load(/^[0-7]$/.test(last)?+last:0);
 el.showModal();draw();
}
export {total as rescueCount};

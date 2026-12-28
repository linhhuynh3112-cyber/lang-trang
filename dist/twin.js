import {guideSwarm,nest} from './glow.js';
import {preferences} from './preferences.js';
import {duration} from './tempo-game.js';
import {ports,quests,emblems,journey} from './twin-grade4.js';
import {restore,fresh,aboard,times,report,finish} from './twin-game.js';
import {river,ship,bunting} from './twin-art.js';

const key=i=>'lang-doi-thuyen-v1-'+i, memory=new Map();
const read=i=>memory.get(i)??preferences.getItem(key(i));
const lit=i=>restore(i,read(i)).earned;
export const collection=()=>ports.filter((_,i)=>lit(i)).length+'/4';
export const stageLights=()=>bunting(emblems.map((v,i)=>lit(i)&&v));
const btn=(k,label)=>'<button data-tw="'+k+'">'+label+'</button>';
const names=['Rồng','Sen'];
function scene(id,s,q){
 return '<section class="mt-hill">'+river(id)+names.map((name,i)=>
  '<div class="tw-craft">'+ship(i,s.mask,q.lights)+'<b>'+name+'</b></div>').join('')+
  '<strong class="tw-clock"></strong></section>';
}
function panel(id,q,s,note){
 const {rowing,totals}=times(q,s);
 const heading='<h2 tabindex="-1">'+ports[id]+' · Trống lúc '+duration(q.goal)+'</h2>';
 const instruction=s.phase===1?'Nước đổi! '+names[q.tide>0?0:1]+' chèo lâu hơn '+Math.abs(q.tide)+' giây, thuyền kia nhanh hơn bấy nhiêu.':'Chạm đèn để chuyển thuyền. Số trên đèn là số giây thắp. Cùng về đúng trống!';
 const status='<p role="status" tabindex="-1">'+(note||(s.phase===2?['Mầm mở hội','Lan múa hoa','Tí đã về vịnh','Cầu lụa sáng rồi'][id]+'! Nhận đèn '+emblems[id]+'.':instruction))+'</p>';
 const sums='<div class="tw-sums">'+names.map((name,i)=>{
  const lamps=q.lights.filter((_,k)=>aboard(s.mask,k)===!i);
  const total=s.phase===2?' = '+totals[i]+' s':'';
  return '<span>'+name+' chèo '+rowing[i]+' s'+(lamps.length?' + '+lamps.join(' + '):'')+total+'</span>';
 }).join('')+'</div>';
 if(s.phase===2)return heading+status+sums+btn('glow','Dẫn đom đóm về nhà'+(nest(id)?' ★':''))+'<input type="range" min="0" max="'+q.goal+'" value="'+q.goal+'" aria-label="Xem cuộc đua theo giây"><div>'+btn('replay','Đua lại')+btn('new','Đề khác')+'</div>';
 const grid='<div class="tw-lamps">'+q.lights.map((v,k)=>{
  const boat=aboard(s.mask,k)?0:1;
  return '<button data-tw="l'+k+'" data-boat="'+boat+'" aria-label="Đèn '+v+' giây trên '+names[boat]+', chuyển sang '+names[1-boat]+'">'+v+' s<br>'+names[boat]+'</button>';
 }).join('')+'</div>';
 return heading+status+sums+grid+'<div>'+btn('guide','Cách chia')+btn('go','Xuất phát')+'</div>';
}
export function regatta(audio,back){
 const el=document.createElement('dialog');
 el.className='mt tw';el.setAttribute('aria-label','Đôi thuyền rước đèn');document.body.append(el);
 let id=null,s,q,raw,frame,playing=false,last;
 const sky=new ResizeObserver(entries=>{
  for(const {target,contentRect:{width,height}} of entries){
   if(width)target.querySelector('.tw-moon').setAttribute('transform','scale('+(600*height/(520*width))+' 1)');
  }
 });
 function open(i){
  id=i;raw=read(i);s=restore(i,raw);q=journey(i,s.round);
 }
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)memory.delete(id);else memory.set(id,raw);
 }
 function show(t){
  const {totals,rowing}=times(q,s);
  el.querySelector('.tw-prize').style.visibility=t===q.goal&&s.phase===2?'visible':'hidden';
  el.querySelectorAll('.tw-craft').forEach((boat,i)=>{
   boat.style.left=(18+64*Math.min(1,t/totals[i]))+'%';
   boat.classList.toggle('tw-there',t>=totals[i]);
   const cargo=q.lights.filter((_,k)=>aboard(s.mask,k)===!i);
   let ready=rowing[i];
   boat.querySelectorAll('.tw-cargo').forEach((lamp,j)=>{
    ready+=cargo[j];
    lamp.classList.toggle('tw-wait',ready>t);
   });
   boat.querySelector('b').textContent=names[i]+(t>=totals[i]?' ✓':t>=rowing[i]?' · Thắp đèn':'');
  });
  const label=t+' s · '+(t===q.goal?'Trống vang':t?'Đang đua':'Bến xuất phát');
  el.querySelector('.tw-clock').textContent=label;
  const slider=el.querySelector('input');
  if(slider){
   slider.value=t;slider.setAttribute('aria-valuetext',label);
   const status=el.querySelector('[role=status]');
   if(!status.dataset.finish)status.dataset.finish=status.textContent;
   status.textContent=t===q.goal?status.dataset.finish:t===0?'Hai thuyền chưa rời bến.':
    names.map((name,i)=>name+(t<rowing[i]?' đang chèo':' đang thắp đèn')).join(' · ');
  }
 }
 function draw(note='',focus='',at){
  const menu=id===null;
  const head='<header>'+btn('back','‹ Sân hội')+(menu?'Đôi thuyền':btn('ports','Các bến'))+' ✦ '+collection()+'</header>';
  const cover=menu?scene(0,fresh(),journey(0,0)):scene(id,s,q);
  let body;
  if(menu)body='<h2 tabindex="-1">Đôi thuyền rước đèn</h2><p>Mầm nhờ em chia sáu đèn. Thuyền chèo rồi thắp từng đèn. Cả hai phải về đúng tiếng trống.</p><div>'+
   ports.map((name,i)=>btn('p'+i,name+(lit(i)?' · '+emblems[i]:'')+(nest(i)?' ★':'')).replace('<button ','<button class="'+(lit(i)?'tw-lit':'')+'" ')).join('')+'</div>';
  else if(playing)body='<h2 tabindex="-1">'+ports[id]+' · '+duration(q.goal)+'</h2><p>'+quests[id]+'</p>'+btn('end','Tới tiếng trống');
  else body=panel(id,q,s,note);
  el.innerHTML=head+(memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':'')+
   '<div class="mt-body">'+cover+'<section class="mt-panel">'+body+'</section></div>';
  sky.disconnect();sky.observe(el.querySelector('.mt-hill'));
  if(menu){el.querySelector('.tw-clock').textContent='Một dòng sông · Bốn đêm hội';el.querySelector('.tw-prize').remove()}
  else show(at??(s.phase===2&&!playing?q.goal:0));
  (el.querySelector('[data-tw="'+focus+'"]')||el.querySelector(note?'p':'h2')).focus();
 }
 function sync(){
  if(raw===read(id))return true;
  open(id);draw(s.phase===2?'Thẻ khác đã hoàn thành cuộc đua.':'Thẻ khác đã đổi cách chia. Xem lại nhé.');return false;
 }
 function stop(){
  cancelAnimationFrame(frame);playing=false;
 }
 function end(){
  stop();if(!sync())return;
  if(s.phase===2){draw();return}
  if(!times(q,s).ok){audio.feedback('wrong');draw(report(q,s),'',q.goal);return}
  finish(q,s);save();audio.feedback(s.phase===2?'festival':'cheer');
  draw(s.phase===1?'Đúng giờ! Nước đổi, '+names[q.tide>0?0:1]+' chậm hơn '+Math.abs(q.tide)+' giây, thuyền kia nhanh hơn bấy nhiêu. Chia lại nhé!':'');
 }
 function race(){
  playing=true;draw('','end');
  if(document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches){end();return}
  const start=performance.now();let previous=-1;
  function tick(now){
   if(!el.open||!playing)return;
   const t=Math.min(q.goal,Math.floor((now-start)/25));
   if(t!==previous){show(t);previous=t;if(t===q.goal)audio.feedback('wood')}
   if(now-start>=q.goal*25+480)end();else frame=requestAnimationFrame(tick);
  }
  tick(start);
 }
 el.oninput=e=>{if(sync())show(Number(e.target.value))};
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.tw;
  if(!k)return;
  if(last&&e.detail&&e.timeStamp-last.timeStamp<320&&Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)<14)return;
  last=e.detail?e:null;
  if(k==='back'){el.close();return}
  if(k==='ports'){stop();const old=id;id=null;draw('','p'+old);return}
  if(/^p[0-3]$/.test(k)){open(Number(k[1]));draw();return}
  if(playing){if(k==='end')end();return}
  if(!sync())return;
  if(k==='glow'&&s.phase===2){
   guideSwarm(id,q,s,audio,()=>raw===read(id),()=>{if(sync())draw('','glow')});return;
  }
  if(k==='new'){s=fresh(1-s.round,true);save();open(id);draw();return}
  if(k==='go'||k==='replay'){race();return}
  if(k==='guide'){
   draw('Đổi '+duration(q.goal)+' ra giây. Trừ thời gian chèo của từng thuyền để tìm tổng số giây thắp đèn cần chia.');return;
  }
  if(/^l[0-5]$/.test(k)&&s.phase<2){
   const i=Number(k[1]);s.mask^=1<<i;save();audio.feedback('wood');
   const boat=aboard(s.mask,i)?0:1;
   draw(names[boat]+' thêm '+q.lights[i]+' giây thắp đèn, '+names[1-boat]+' bớt từng ấy. Cùng về đúng trống nhé!',k);
  }
 };
 el.onclose=()=>{stop();sky.disconnect();el.remove();back()};
 el.showModal();draw();
}

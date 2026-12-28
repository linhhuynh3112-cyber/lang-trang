import {preferences} from './preferences.js';
import {ports} from './twin-grade4.js';
import {signals} from './glow-grade4.js';
import {begin,resume,judge} from './glow-game.js';
import {marsh} from './glow-art.js';

const memory=new Map();
const read=k=>memory.get(k)??preferences.getItem(k);
function write(k,value){
 preferences.setItem(k,value);
 if(preferences.getItem(k)===value)memory.delete(k);else memory.set(k,value);
}
const prize=id=>'lang-to-dom-v1-'+id;
export const nest=id=>read(prize(id))==='1';
const instructions=['Bật khi thuyền đầu chèo xong. Tắt khi thuyền kia chèo xong.','Bật khi đèn đầu ấy sáng. Tắt đúng tiếng trống.'];
const button=(id,text)=>'<button data-gl="'+id+'">'+text+'</button>';
function dial(key,label,min,max){
 return '<div class="gl-dial"><button data-gl="'+key+'-" aria-label="Giảm '+label+' 5 giây">−</button>'+
 '<label>'+label+' <span aria-hidden="true"></span><input type="range" min="'+min+'" max="'+max+'" step="5" data-key="'+key+'"></label>'+
 '<button data-gl="'+key+'+" aria-label="Tăng '+label+' 5 giây">+</button></div>';
}
export function guideSwarm(id,q,race,audio,valid,back){
 const challenges=signals(q,race);
 const key=['lang-dom-v1',id,race.round,race.mask].join('-');
 const el=document.createElement('dialog');
 el.className='mt gl';el.setAttribute('aria-label','Dẫn đom đóm về nhà');
 document.body.append(el);
 let raw=read(key),s=resume(raw,q.goal,challenges[1]),frame,running=false;
 function save(){raw=JSON.stringify(s);write(key,raw)}
 function sync(){
  if(!valid()){el.close();return false}
  if(read(key)===raw)return true;
  raw=read(key);s=resume(raw,q.goal,challenges[1]);draw('Thẻ khác vừa đổi lượt. Xem lại nhé.');return false;
 }
 function light(fraction,on,wake=false){
  const trail=el.querySelector('.gl-lit');
  const point=trail.getPointAtLength(fraction*trail.getTotalLength());
  trail.setAttribute('stroke-dasharray',fraction*100+' 101');
  el.querySelector('.gl-flies').setAttribute('transform','translate('+point.x+' '+point.y+')');
  el.classList.toggle('gl-on',on);
  el.classList.toggle('gl-wake',wake);
  el.classList.toggle('gl-home',fraction===1&&!wake&&!on);
 }
 function update(){
  for(const input of el.querySelectorAll('input')){
   const v=s[input.dataset.key];
   input.value=v;input.setAttribute('aria-valuetext',v+' giây');
   input.previousElementSibling.textContent=v+' s';
  }
  el.querySelector('.gl-window').textContent='Bật '+s.start+' s · Tắt '+(s.start+s.span)+' s';
 }
 function draw(note=''){
  const done=s.stage===2;
  const clue=done?'Hai đàn đã về! Tổ đom đóm sáng ở '+ports[id]+'.':challenges[s.stage].clue;
  const task=instructions[s.stage];
  const controls=done?button('reset','Dẫn lại'):
   dial('start','Lúc bật',0,q.goal)+dial('span','Sáng trong',5,q.goal)+
   '<div>'+button('hint','Gợi ý')+button('go','Dẫn đường')+'</div>';
  el.innerHTML='<header>'+button('back','‹ Đôi thuyền')+' '+ports[id]+' · '+Math.min(2,s.stage+1)+'/2</header>'+
   (memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':'')+
   '<div class="mt-body"><section class="mt-hill">'+marsh(id)+'<b class="gl-time"></b><b class="gl-window"></b></section>'+
   '<section class="mt-panel"><h2 tabindex="-1">'+clue+'</h2>'+
   '<p role="status" tabindex="-1">'+(note||(done?'Em đã dẫn cả hai đàn về tổ.':task))+'</p>'+controls+'</section></div>';
  update();light(done?1:0,false);
  el.querySelector('.gl-time').textContent=done?'Tổ đã sáng':s.stage?'Đàn thứ hai':'Giúp đàn về tổ';
  el.querySelector(note?'p':'h2').focus();
 }
 function play(){
  const challenge=challenges[s.stage],result=judge(s,challenge);
  const start=performance.now(),clock=el.querySelector('.gl-time');
  running=true;
  el.querySelectorAll('.mt-panel button,input').forEach(n=>n.disabled=true);
  const reduced=document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  function tick(now){
   if(!el.open)return;
   const t=reduced?result.stop:Math.min(result.stop,Math.floor((now-start)*result.stop/2150));
   const lit=t>=s.start&&t<s.start+s.span;
   const fraction=s.start===challenge.from?Math.max(0,(t-s.start)/(challenge.to-s.start)):0;
   clock.textContent=t+' s · '+(lit?'Đang sáng':'Đèn tắt');
   light(fraction,lit,t>=s.start&&s.start<challenge.from);
   if(t<result.stop){frame=requestAnimationFrame(tick);return}
   running=false;
   if(!sync())return;
   if(!result.ok){audio.feedback('wrong');
    el.querySelectorAll('.mt-panel button,input').forEach(n=>n.disabled=false);
    const status=el.querySelector('p');status.textContent=result.note;status.focus();
    return;
   }
   if(s.stage===0)s=begin(1);else s.stage=2;
   if(s.stage===2&&!nest(id))write(prize(id),'1');
   save();audio.feedback(s.stage===2?'festival':'cheer');
   if(s.stage===2)draw(result.note+' Cả đàn đã về!');
   else{
    el.querySelector('.mt-panel').innerHTML='<h2>Đàn đầu đã về!</h2><p>'+result.note+'</p>'+button('next','Đón đàn sau');
    el.querySelector('[data-gl=next]').focus();
   }
  }
  tick(start);
 }
 function change(input){
  s[input.dataset.key]=Number(input.value);save();update();light(0,false);
  el.querySelector('.gl-time').textContent='Đợi mở đèn';
  el.querySelector('p').textContent=instructions[s.stage];
 }
 el.oninput=e=>{if(!running&&sync())change(e.target)};
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.gl;
  if(!k)return;
  if(k==='back'){el.close();return}
  if(running||!sync())return;
  if(k==='next'){draw();return}
  if(k==='reset'){s=begin();save();draw();return}
  if(k==='go'){play();return}
  if(k==='hint'){
   el.querySelector('p').textContent='1 phút = 60 giây. Lấy lúc tắt trừ lúc bật để tìm thời gian sáng.';
   return;
  }
  const input=el.querySelector('[data-key="'+k.slice(0,-1)+'"]');
  if(k.endsWith('+'))input.stepUp();else input.stepDown();
  change(input);
 };
 el.onclose=()=>{cancelAnimationFrame(frame);el.remove();back()};
 el.showModal();draw();
}

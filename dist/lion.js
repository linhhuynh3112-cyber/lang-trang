import {openShadow,collection} from './shadow.js';
import {preferences} from './preferences.js';
import {shows,score} from './lion-grade4.js';
import {moves,choose,start,hint,sum,restore,performanceSteps,explain,total} from './lion-game.js';
import {theatre} from './lion-art.js';

const key='lang-lan-v1-',pending=new Map();
const read=k=>pending.get(k)??preferences.getItem(key+k);
function save(k,value){
 preferences.setItem(key+k,value);
 if(preferences.getItem(key+k)===value)pending.delete(k);
 else pending.set(k,value);
}
const lit=i=>read('lit'+i)==='1';
export const lights=()=>shows.filter((_,i)=>lit(i)).length;
const btn=(k,t,attr='')=>`<button data-lan="${k}" ${attr}>${t}</button>`;
const row=items=>'<div class="lan-three">'+items.join('')+'</div>';
function menu(){
 return `<h2 tabindex="-1">Đêm múa lân</h2><p>Xếp điệu, tính nhịp rồi biểu diễn. Thắp một đèn ở mỗi phố.</p>
 ${[0,2].map(n=>'<div>'+[n,n+1].map(i=>btn('go'+i,(lit(i)?'★ ':read(i)?'↪ ':'')+shows[i][0])).join('')+'</div>').join('')}`;
}
function panel(id,q,s,note,playing){
 const message=t=>'<p role="status" tabindex="-1">'+(note||t)+'</p>';
 const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
 if(playing)return title(s.stage===2?'Trống hội vang lên!':'Thử một lượt')
  +'<div class="lan-track">'+s.steps.map((x,i)=>'<span>'+(i+1)+' · '+moves[x]+'<br>'+'●'.repeat(x+2)+'</span>').join('')+'</div>'
  +'<b class="lan-turn"></b>'+btn('stop','Dừng xem');
 if(s.stage===2)return title(shows[id][0]+' đã lên đèn!')+message(q.beats+' × '+q.times+' + '+q.end+' = '+total(q)+' nhịp')
  +'<div>'+btn('replay','Xem lại')+btn('again','Đổi bài')+'</div>'+btn('next','Ghé '+shows[(id+1)%4][0])+btn('shadow','Đèn kéo quân · '+collection()+'/4');
 if(s.stage===1)return title('Diễn '+q.times+' lượt rồi kết '+q.end+' tiếng một lần.')
  +message('Cả buổi bao nhiêu nhịp?')
  +'<b>'+q.beats+' × a + '+q.end+' = '+(s.digits||'?')+' &nbsp; (a = '+q.times+')</b>'
  +'<div class="mt-keys">'+[1,2,3,4,5,6,7,8,9,0].map(x=>btn(x,x)).join('')+'</div>'
  +'<div>'+btn('erase','Gỡ số cuối')+btn('play','Biểu diễn')+'</div>';
 return title('Xếp '+q.beats+' nhịp · Ô '+(q.slot+1)+' cần '+moves[q.move])
  +message(shows[id][1]+' Chọn động tác cho ô sáng.')
  +row(s.steps.map((x,i)=>btn('slot'+i,(i+1)+' · '+(x===null?'…':moves[x]),'aria-pressed="'+(i===s.active)+'"')))
  +row(moves.map((m,i)=>btn('pick'+i,m+' '+(i+2))))
  +'<div>'+btn('try','Xem thử')+btn('check',sum(s)+' / '+q.beats+' · Duyệt điệu')+'</div>';
}
export function openLion(audio,refresh,initial=null){
 const el=document.createElement('dialog');
 el.className='mt lan';el.setAttribute('aria-label','Đêm múa lân');
 document.body.append(el);
 let id,s,q,raw,note='',timer,pulse,playing=false;
 function load(i){
  id=i;raw=read(i);s=restore(raw,r=>score(i,r));q=score(i,s.round);
 }
 function draw(focus){
  const hub=id===null;
  const back=initial===null?'‹ Hải đồ':'‹ Xe hàng';
  el.innerHTML=`<header>${hub||initial!==null?btn('exit',back):btn('list','‹ Các phố')}
   <b>${hub?'Đêm rằm':shows[id][0]+' · '+(s.round+1)+'/4'}</b><span>★ ${lights()}/4</span></header>
   ${pending.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill" aria-label="Sân lân">
   ${theatre(id??0,shows.map((_,i)=>lit(i)))}
   <b class="lan-count">${hub?'Bốn phố đón trăng':s.steps.map(x=>x===null?'…':moves[x]).join(' → ')}</b>
   </section><section class="mt-panel">${hub?menu():panel(id,q,s,note,playing)}</section></div>`;
  const target=note&&el.querySelector('[role=status]');
  (target||el.querySelector('[data-lan="'+focus+'"]')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function cancel(){
  clearTimeout(timer);clearTimeout(pulse);playing=false;
 }
 function perform(preview){
  const beats=performanceSteps(s,preview?{times:1,end:0}:q);
  playing=true;draw('stop');
  const stage=el.querySelector('.mt-hill'),label=el.querySelector('.lan-count');
  const slots=el.querySelectorAll('.lan-track span'),turn=el.querySelector('.lan-turn');
  let j=0;
  function tick(){
   if(!el.open)return;
   if(j===beats.length){cancel();draw(preview?'try':'replay');return;}
   const i=beats[j],move=i===3?3:s.steps[i];
   const caption=i===3?'Kết':'Ô '+(i+1)+' · '+moves[move];
   slots.forEach((slot,index)=>slot.classList.toggle('lan-current',index===i));
   turn.textContent=i===3?'Kết · '+(j-q.beats*q.times+1)+' / '+q.end:
    preview?'Một điệu · '+sum(s)+' nhịp':'Lượt '+(1+Math.floor(j/q.beats))+' / '+q.times;
   label.textContent=caption+' · '+(++j)+' / '+beats.length;
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('low-motion'))
    stage.dataset.motion=move;
   audio.feedback(move===1?'wood-level':move===0?'wood':move===2?'wheel':'good');
   pulse=setTimeout(()=>delete stage.dataset.motion,235);
   timer=setTimeout(tick,415);
  }
  tick();
 }
 function act(k){
  note='';
  if(k==='exit'){cancel();el.close();return;}
  if(k==='list'){cancel();const prev=id;id=null;draw('go'+prev);return;}
  if(k==='shadow'){openShadow(audio,()=>draw(k),id);return;}
  if(k==='next'){load((id+1)%4);draw();return;}
  if(k.startsWith('go')){load(+k.at(-1));draw();return;}
  if(k==='stop'){cancel();draw(s.stage===2?'replay':'try');return;}
  if(read(id)!==raw){load(id);note='Thẻ khác vừa đổi bài. Đã mở bản mới.';draw();return;}
  if(k==='try'||k==='replay'){
   if(s.steps.includes(null)){note='Chọn đủ ba động tác để xem thử.';draw();return;}
   perform(k==='try');return;
  }
  if(k==='again')s=start((s.round+1)%4);
  else if(k.startsWith('slot'))s.active=+k.at(-1);
  else if(k.startsWith('pick'))choose(s,+k.at(-1));
  else if(k==='check'){
   note=hint(q,s);
   if(!note)s.stage=1;
  }else if(k==='erase')s.digits=s.digits.slice(0,-1);
  else if(/^\d$/.test(k)){
   if(k==='0'&&!s.digits)note='Hãy nhập hàng chục trước.';
   else if(s.digits.length<2)s.digits+=k;
   else note='Gỡ số cuối trước khi đổi nhé.';
  }else if(k==='play'){
   note=explain(q,s.digits);
   if(!note){s.stage=2;save('lit'+id,'1');}
  }
  q=score(id,s.round);
  raw=JSON.stringify(s);save(id,raw);
  if(s.stage===2&&k==='play')perform(false);
  else draw(k);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.lan;if(k)act(k);};
 el.onkeydown=e=>{
  if(id===null||s.stage!==1||playing||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   if(!note)el.querySelector('[data-lan=play]')?.focus();
  }
 };
 el.onclose=()=>{cancel();el.remove();refresh();};
 if(initial!==null)load(initial);else id=null;
 el.showModal();draw();
}

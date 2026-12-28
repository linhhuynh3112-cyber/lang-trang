import {openMural,signed} from './mural.js';
import {preferences} from './preferences.js';
import {orders,plan} from './shadow-grade4.js';
import {start,restore,fit,tryBar,adjust,bar,range,frame} from './shadow-game.js';
import {picture} from './shadow-art.js';

const key='lang-keo-quan-v1-',memory=new Map();
const read=k=>memory.get(k)??preferences.getItem(key+k);
function save(k,v){
 preferences.setItem(key+k,v);
 if(preferences.getItem(key+k)===v)memory.delete(k);
 else memory.set(k,v);
}
function keepsake(i){
 const saved=restore(read('paper'+i),r=>plan(i,r));
 return saved.stage===2?saved.sides:null;
}
const earned=i=>!!keepsake(i);
export const collection=()=>orders.filter((_,i)=>earned(i)).length;
const btn=(k,label,attr='')=>`<button data-sd="${k}" ${attr}>${label}</button>`;
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
const status=t=>'<p tabindex="-1" role="status">'+t+'</p>';
const axis=['Ngang','Cao'];
function menu(){
 return title('Đèn kéo quân')+status('Chọn phố để viền mặt đèn. Đèn sáng là bóng đã sưu tầm.')
  +[0,2].map(n=>'<div>'+[n,n+1].map(i=>btn('go'+i,(earned(i)?'★ ':read(i)?'↪ ':'')+orders[i][0]+'<br>'+orders[i][1])).join('')+'</div>').join('');
}
function control(x,i){
 const step=d=>btn((d?'up':'down')+i,d?'＋':'−',
  'aria-label="'+(d?'Tăng ':'Giảm ')+axis[i].toLowerCase()+' 1 cm"'+(range[i][d]===x?' disabled':''));
 return '<div class="sd-side">'+step(0)+'<b>'+axis[i]+' '+x+' cm</b>'+step(1)+'</div>';
}
function panel(id,q,s,note,original){
 const [place,name,story]=orders[id];
 const [a,b]=s.sides;
 if(!s.stage)return title('Viền hết '+q.cord+' cm dây quanh bốn cạnh')
  +status(note||story+' Chỉnh ngang và cao.')
  +s.sides.map(control).join('')
  +'<div>'+btn('hint','Gợi ý')+btn('check','Thử viền')+'</div>';
 if(s.stage===1)return title('Đổi khung treo · Giữ '+q.cord+' cm dây')
  +status(note||'Khung cũ '+a+' × '+b+' cm. Tìm cạnh còn thiếu cho khung mới.')
  +'<b>'+axis[q.lock]+' '+bar(q,s)+' cm · '+axis[1-q.lock]+' '+(s.digits||'?')+' cm</b>'
  +'<div class="mt-keys">'+[1,2,3,4,5,6,7,8,9,0].map(n=>btn(n,n)).join('')+'</div>'
  +'<div>'+btn('erase','Gỡ số cuối')+btn('check','Thắp đèn')+'</div>';
 const [w,h]=frame(q,s);
 return title(name+' về '+place+'!')+status(note||'Hai khung '+a+' × '+b+' và '+w+' × '+h+' cm cùng chu vi '+q.cord+' cm.')
  +'<div>'+btn('turn','Dừng bóng')+btn('compare',original?'Khung treo':'Khung cũ')+'</div>'
  +'<div>'+btn('again','Đổi đơn')
  +btn('next','Ghé '+orders[(id+1)%4][0])+'</div>'+btn('mural','Tranh làng · '+signed()+'/4');
}
export function openShadow(audio,refresh,initial=null){
 const el=document.createElement('dialog');
 el.className='mt sd';el.setAttribute('aria-label','Đèn kéo quân');
 document.body.append(el);
 let id=null,q,s,raw,note='',turn=true,original=false;
 function load(i){
  original=false;
  id=i;raw=read(i);s=restore(raw,r=>plan(i,r));q=plan(i,s.round);turn=true;
 }
 function draw(focus){
  const hub=id===null;
  const from=initial===null?'‹ Hải đồ':'‹ Múa lân';
  const caption=hub?'Bộ bóng giấy':s.stage===1?'Khung mới · Hình minh họa':
   s.stage===2?(original?'Khung cũ':'Khung treo'):orders[id][1];
  el.innerHTML=`<header>${hub?btn('exit',from):btn('list','‹ Các phố')}
   <b>${hub?'Xưởng đèn':orders[id][0]+' · '+(s.round+1)+'/4'}</b><span>★ ${collection()}/4</span></header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill" aria-label="Khung đèn">
   ${picture(id,q,s,orders.map((_,i)=>keepsake(i)),hub||s.stage===2,original)}
   <b class="sd-caption">${caption}</b></section>
   <section class="mt-panel">${hub?menu():panel(id,q,s,note,original)}</section></div>`;
  if(!hub&&s.stage===2)motion();
  (note&&el.querySelector('[role=status]')||el.querySelector('[data-sd="'+focus+'"]:enabled')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function motion(){
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('low-motion');
  const button=el.querySelector('[data-sd=turn]');
  button.textContent=still?'Đổi vị trí bóng':turn?'Dừng bóng':'Cho bóng chạy';
  el.classList.toggle('sd-paused',!turn);
  el.classList.toggle('sd-step',still&&!turn);
 }
 function act(k){
  note='';
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;id=null;el.classList.remove('sd-paused','sd-step');turn=true;draw('go'+prev);return;}
  if(k.startsWith('go')||k==='next'){load(k==='next'?(id+1)%4:+k.at(-1));draw();return;}
  if(read(id)!==raw){load(id);note='Thẻ khác vừa thay khung. Đã mở bản mới.';draw();return;}
  if(k==='mural'){openMural(audio,()=>draw(k),id);return;}
  if(k==='turn'){turn=!turn;motion();return;}
  if(k==='compare'){original=!original;draw(k);return;}
  if(k==='hint'){note='Cộng ngang với cao rồi nhân 2. Thử thay một chiều.';draw();return;}
  if(k==='again'){original=false;s=start((s.round+1)%4);q=plan(id,s.round);turn=true;}
  else if(k.startsWith('up')||k.startsWith('down')){
   adjust(s,+k.at(-1),k.startsWith('up')?1:-1);audio.feedback('wood');
  }else if(k==='erase')s.digits=s.digits.slice(0,-1);
  else if(/^\d$/.test(k)){
   if(k==='0'&&!s.digits)note='Không viết số 0 ở đầu.';
   else if(s.digits.length===2)note='Gỡ một chữ số trước khi đổi.';
   else s.digits+=k;
  }else if(k==='check'){
   note=s.stage?tryBar(q,s):fit(q,s);
   if(!note){
    s.stage++;k=null;
    if(s.stage===2){save('paper'+id,JSON.stringify(s));audio.feedback('festival');}
    else audio.feedback('cheer');
   }else audio.feedback('wrong');
  }
  raw=JSON.stringify(s);save(id,raw);draw(k);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.sd;if(k)act(k);};
 el.onkeydown=e=>{
  if(id===null||s.stage!==1||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   if(!note)el.querySelector('[data-sd=check]')?.focus();
  }
 };
 el.onclose=()=>{el.remove();refresh();};
 if(initial!==null)load(initial);
 el.showModal();draw();
}

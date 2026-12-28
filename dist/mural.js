import {openFerry,tickets} from './ferry.js';
import {preferences} from './preferences.js';
import {people,actions,streets,script,endings} from './mural-grade4.js';
import {begin,sentence,target,error,restore} from './mural-game.js';
import {picture} from './mural-art.js';

const memory=new Map(),key=i=>'lang-tranh-ke-v1-'+i;
const read=i=>memory.get(i)??preferences.getItem(key(i));
const prints=()=>streets.map((_,i)=>restore(i,read(i)).print);
export const signed=()=>prints().filter(Boolean).length;
function save(i,doc){
 const raw=JSON.stringify(doc);
 preferences.setItem(key(i),raw);
 if(preferences.getItem(key(i))===raw)memory.delete(i);
 else memory.set(i,raw);
 return raw;
}
const button=(k,t,a='')=>`<button data-mu="${k}" ${a}>${t}</button>`;
const press=b=>'aria-pressed="'+b+'"';
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
const status=t=>'<p role="status" tabindex="-1">'+t+'</p>';
const row=(a,b)=>'<div>'+a+b+'</div>';
const ferry=()=>button('ferry','Đò hẹn ngày hội · '+tickets()+'/4');
function menu(all){
 const door=i=>button('go'+i,(all[i]?'★ ':read(i)?'↪ ':'')+streets[i]);
 return title('Tranh làng biết kể')+status('Mầm muốn treo tranh ngày hội. Ghép câu để tranh chuyển động, rồi kể đoạn kết của em.')+
  row(door(0),door(1))+row(door(2),door(3))+ferry();
}
function panel(q,s,note,page){
 const {step,pair,cut}=s;
 if(!step){
  const words=sentence(pair).split(' ');
  const chips=words.map((w,i)=>button('cut'+(i+1),w,press(i<cut)+' aria-label="Chọn đến '+w+'"')).join('');
  return title('Chọn tiếng cuối của chủ ngữ')+status(note||'Ai làm việc trong tranh? Chọn hết phần nêu người ấy.')+
   '<div class="mu-words">'+chips+'</div>'+
   row(button('hint','Gợi ý'),button('check','Tách câu'));
 }
 if(step===4){
  return title(page===3?'Tranh đã treo!':'Xem lại · Cảnh '+(page+1))+
   status(note||(page===3?endings[pair[1]]:'Đọc câu và so với cảnh tiếp theo.'))+
   row(button('page',page===3?'Xem từ đầu':'Cảnh sau'),button('edit','Đổi kết'))+
   row(button('again','Câu mới'),button('next','Ghé '+streets[(q.id+1)%4]))+ferry();
 }
 const choices=(arr,i)=>'<div class="mu-options">'+arr.map((_,j)=>{
  const n=(j+s.round+q.id+i)%4;
  return button((i?'v':'n')+n,arr[n],press(n===pair[i]));
 }).join('')+'</div>';
 return title(step===3?'Kể đoạn kết của em':target(q,step))+
  status(note||(step===3?'Thay ít nhất một phần để chọn cảnh cuối.':'Câu trước · '+sentence(q.scenes[step-1])))+
  '<b>Chủ ngữ · Ai?</b>'+choices(people,0)+'<b>Vị ngữ · Làm gì?</b>'+choices(actions,1)+
  row(button('undo','Về câu trước'),button('check',step===3?'Treo tranh':'Diễn tiếp'));
}
export function openMural(audio,refresh,initial=null){
 const el=document.createElement('dialog');
 el.className='mt mu';el.setAttribute('aria-label','Tranh làng biết kể');
 document.body.append(el);
 let id=null,q,doc,raw,note='',page=3;
 function load(i){
  id=i;raw=read(i);doc=restore(i,raw);q={id,...script(i,doc.draft.round)};page=3;
 }
 function draw(focus){
  const all=prints(),hub=id===null,s=hub?null:doc.draft;
  const pair=hub?null:s.step===4&&page<3?q.scenes[page]:s.pair;
  const caption=!pair?'Ngày hội bốn phố':s.step===0&&s.cut?
   sentence(pair).split(' ').map((w,i)=>(i===s.cut?' / ':'')+w).join(' '):sentence(pair);
  el.innerHTML=`<header>${hub?button('exit',initial===null?'‹ Hải đồ':'‹ Xưởng đèn'):button('list','‹ Phố')}
   <b>${hub?'Phòng tranh':streets[id]+' · '+(s.round+1)+'/3'}</b><span>★ ${all.filter(Boolean).length}/4</span></header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill">${picture(id,pair,all)}
    <b aria-live="polite">${caption}</b></section>
   <section class="mt-panel">${hub?menu(all):panel(q,s,note,page)}</section></div>`;
  (note&&el.querySelector('[role=status]')||el.querySelector('[data-mu="'+focus+'"]')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  note='';
  if(k==='ferry'){openFerry(audio,()=>draw(k),id);return;}
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;id=null;draw('go'+prev);return;}
  if(k.startsWith('go')||k==='next'){load(k==='next'?(id+1)%4:+k.at(-1));draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa sửa tranh. Đã mở bản mới.';draw();return;}
  const s=doc.draft;
  if(k==='page'){page=(page+1)%4;draw(k);return;}
  if(k==='hint'){note='Chủ ngữ nêu người. Vị ngữ kể việc người ấy làm.';draw();return;}
  if(k==='again'){doc.draft=begin(id,(s.round+1)%3);q={id,...script(id,doc.draft.round)};}
  else if(k==='edit'){s.step=3;page=3;}
  else if(k==='undo')s.pair=q.scenes[s.step-1].slice();
  else if(k.startsWith('cut'))s.cut=+k.at(-1);
  else if(/^[nv][0-3]$/.test(k)){s.pair[k[0]==='n'?0:1]=+k[1];audio.feedback('wood');}
  else if(k==='check'){
   note=error(q,s);
   if(!note){
    s.step++;k=null;
    if(s.step===4){doc.print=s.pair.slice();page=3;audio.feedback('festival');}
    else audio.feedback('cheer');
   }else audio.feedback('wrong');
  }
  raw=save(id,doc);draw(k);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.mu;if(k)act(k);};
 el.onclose=()=>{el.remove();refresh();};
 if(initial!==null)load(initial);
 el.showModal();draw();
}

import {rescue,badges} from "./courtyard.js";
const gate=()=>button("rescue","Đội cứu hội · "+badges()+"/4");
import {preferences} from './preferences.js';
import {itinerary,recollect,times,piers,fairs,gifts,reasons,questions,rounds} from './ferry-grade4.js';
import {begin,mistake,wrongSlot,restore,problem,advance} from './ferry-game.js';
import {river} from './ferry-art.js';

const memory=new Map(),key=i=>'lang-do-hen-v1-'+i;
const read=i=>memory.get(i)??preferences.getItem(key(i));
const earned=()=>fairs.map((_,i)=>i).filter(i=>restore(i,read(i)).stamp!==null);
export const tickets=()=>earned().length;
function save(i,s){
 const raw=JSON.stringify(s);
 preferences.setItem(key(i),raw);
 if(preferences.getItem(key(i))===raw)memory.delete(i);
 else memory.set(i,raw);
 return raw;
}
const button=(k,t,pressed,cls='')=>`<button class="${cls}" data-fy="${k}"${pressed===undefined?'':' aria-pressed="'+pressed+'"'}>${t}</button>`;
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
const status=t=>'<p tabindex="-1" role="status">'+t+'</p>';
const pair=(a,b)=>'<div>'+a+b+'</div>';
const location=([t,p])=>(times[t]||'Chọn giờ')+' · '+(piers[p]||'Chọn bến');
const line=l=>l.order.map(i=>l.words[i]).join(', ')+'.';
function menu(stamps){
 const door=i=>button('go'+i,(read(i)&&restore(i,read(i)).step<5?'↪ ':'')+fairs[i]+(stamps.includes(i)?' ★':''));
 return title('Đò hẹn ngày hội')+status('Giúp Mầm đón hai bạn mang đồ diễn, rồi đưa cả nhóm tới hội. Đọc vé để chọn giờ và bến.')+
  pair(door(0),door(1))+pair(door(2),door(3))+gate();
}
function panel(id,q,s,note,page,slot){
 if(s.step===4){
  const card=recollect(id,s.round,q);
  const box=i=>{
   const word=card.pool[s.parts[i]];
   const label=word?(i?word.toLowerCase():word)+',':questions[card.answer[i]%2];
   return button('box'+i,label,slot===i,'fy-slot');
  };
  return title('Kể lại lần đón bạn '+(card.which?'thứ hai':'đầu'))+
   pair(box(0),box(1))+'<b>'+card.subject+'.</b>'+
   status(note||'Chọn cụm cho ô '+(slot+1)+' · '+questions[card.answer[slot]%2]+' Chạm ô để sửa.')+
   '<div>'+card.deck.map(i=>button('w'+i,card.pool[i])).join('')+'</div>'+
   button('check','Ghi vào sổ');
 }
 if(s.step===5){
  return title(page===null?'Đến hội! Kỉ vật · '+gifts[id]:'Nhật kí · '+['Bạn thứ nhất','Bạn thứ hai','Hẹn cũ','Hẹn mới'][page])+
   status(note||(page===null?'Hai bạn đã kịp giờ diễn. Kể lại chuyến đi của em nhé!':line(q.legs[page])))+
   pair(button('page',page===null?'Xem hành trình':page===3?'Về đích':'Trang sau'),button('again','Vé khác'))+
   pair(button('shelf','Xem các kỉ vật'),gate());
 }
 const {words,order,ask}=q.legs[s.step];
 const heading=['Đón bạn thứ nhất','Đón bạn thứ hai','Tìm điểm diễn',reasons[q.change]][s.step];
 const chips=order.map(i=>button('c'+i,words[i]+(i===2?'.':','),s.proof===i)).join('');
 const options=(list,k,index)=>'<div class="fy-'+k+'">'+list.map((x,i)=>button(k+i,x,s.choice[index]===i)).join('')+'</div>';
 return title(heading+' · '+questions[ask])+
  '<div class="fy-note">'+chips+'</div>'+
  status(note||(s.step===3?'Hẹn cũ · '+location(q.legs[2].goal)+'. Chọn căn cứ mới.':'Chọn cụm trả lời câu hỏi, rồi chọn giờ và bến.'))+
  options(times,'t',0)+options(piers,'p',1)+
  button('check',['Đón bạn','Đón bạn','Xem tin mới','Cập bến'][s.step]);
}
export function openFerry(audio,refresh,initial){
 const el=document.createElement('dialog');
 el.className='mt fy';el.setAttribute('aria-label','Đò hẹn ngày hội');
 document.body.append(el);
 let id=null,s,raw,q,note='',page=null,slot=0;
 function load(i){
  id=i;raw=read(i);s=restore(i,raw);q=itinerary(i,s.round);page=null;slot=s.parts[0]===null?0:1;
 }
 function draw(focus,arrive=false){
  const stamps=earned(),hub=id===null,won=!hub&&s.step===5;
  const scene=hub?null:s.step===4?recollect(id,s.round,q).which:page;
  const choice=hub?[3,2]:scene===null?s.choice:q.legs[scene].goal;
  const previous=hub?[3,2]:q.legs[s.step-1]?.goal??[0,1];
  const passengers=hub?[]:q.passengers.slice(0,scene===null?s.step:scene+1);
  const prizes=hub?stamps:won&&page===null?[id]:[];
  const caption=hub?stamps.map(i=>gifts[i]).join(' · ')||'Bến hội':location(choice)+' · '+passengers.length+'/2 bạn';
  el.innerHTML=`<header>${hub?button('exit','‹ Tranh'):button('list','‹ Tuyến')}
   <b>${hub?'Sổ kỉ vật':fairs[id]+' · Vé '+(s.round+1)}</b><span>★ ${stamps.length}/4</span></header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill">
   <div class="${arrive?'fy-arrive':''}">${river(choice[0]??previous[0],choice[1]??previous[1],passengers,prizes)}</div>
   <b aria-live="polite">${caption}</b></section>
   <section class="mt-panel">${hub?menu(stamps):panel(id,q,s,note,page,slot)}</section></div>`;
  (note&&el.querySelector('[role=status]')||el.querySelector('[data-fy="'+focus+'"]')||el.querySelector('h2')).focus();
 }
 function act(k){
  note='';
  if(k==='rescue'){rescue(audio,()=>draw(k),id);return;}
  if(k==='exit'){el.close();return;}
  if(k==='list'||k==='shelf'){const prev=id;id=null;draw('go'+prev);return;}
  if(k.startsWith('go')){load(+k.at(-1));draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa đổi vé. Đã mở bản mới.';draw();return;}
  if(k==='page'){page=page===null?0:page===3?null:page+1;draw(k);return;}
  if(k.startsWith('box')){slot=+k[3];draw(k);return;}
  if(k==='again'){
   s=begin((s.round+1)%rounds,s.stamp);q=itinerary(id,s.round);page=null;k=null;
  }else if(k==='check'){
   if(s.step===4){
    const card=recollect(id,s.round,q);
    note=mistake(card,s.parts);
    if(note)slot=wrongSlot(card,s.parts);
   }else note=problem(q,s);
   if(note){audio.feedback('wrong');draw();return;}
   advance(s);slot=0;audio.feedback(s.step===5?'festival':'cheer');k=null;
  }else{
   if(k[0]==='w'){s.parts[slot]=+k[1];slot=1-slot;}
   else if(k[0]==='c')s.proof=+k[1];
   else s.choice[k[0]==='t'?0:1]=+k[1];
   audio.feedback('wood');
  }
  raw=save(id,s);draw(k,k===null);
 }
 // Nút mới có thể nằm dưới ngón tay vừa xác nhận vé.
 let last=null;
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.fy;
  if(!k)return;
  if(last&&e.detail&&last.pointer===e.pointerType&&e.timeStamp-last.time<350&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<14)return;
  const before=s?.step;
  act(k);
  last=k==='check'&&e.detail&&s.step!==before?{pointer:e.pointerType,time:e.timeStamp,x:e.clientX,y:e.clientY}:null;
 };
 el.onclose=()=>{el.remove();refresh();};
 if(initial!==null)load(initial);
 el.showModal();draw();
}

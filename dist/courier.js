import {openLion,lights} from './lion.js';
import {preferences} from './preferences.js';
import {streets,trip} from './courier-grade4.js';
import {start,deliver,explain,returning,verify,won,restore} from './courier-game.js';
import {town} from './courier-art.js';

const prefix='lang-xe-mua-v1-',temp=new Map();
const read=k=>temp.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)temp.delete(k);
 else temp.set(k,v);
}
const earned=i=>read('stamp'+i)==='1';
export const stamps=()=>Array.from({length:8},(_,i)=>i).filter(earned).length;
const btn=(k,title,attrs='')=>`<button data-xe="${k}" ${attrs}>${title}</button>`;
const selected=b=>'aria-pressed="'+b+'"';
function menu(){
 return `<h2 tabindex="-1">Chở gì nhiều hơn?</h2><p>Mỗi xe có ba kiện. Tìm nhà bị mờ số.</p>
 ${streets.map(([name],i)=>`<div>${[i,i+4].map(j=>btn('go'+j,(earned(j)?'★ ':read(j)?'↪ ':'')+name+'<br>'+(j<4?'2 gạo · 1 sen':'2 sen · 1 gạo'))).join('')}</div>`).join('')}`;
}
function houses(q,s,bad){
 return (s.back?q.home:q.out).map((v,i)=>{
  const j=q.missing.indexOf(i);
  const lit=s.back?s.fixed[j]:s.sent.includes(q.stops.indexOf(i));
  const blind=s.back?j>=0:!!(i%4&&i%4!==3);
  const title=lit?'✓ '+v:blind?s.back?(j?'B':'A')+' '+(s.digits[j]||'?'):'?':v;
  const active=s.back&&j===s.active&&!lit;
  const label=(i<4?'Dãy trên':'Dãy dưới')+', nhà thứ '+(i%4+1)+' từ trái, '+(title==='?'?'mờ số':title);
  return btn('h'+i,title,`aria-label="${label}" class="xe-house ${bad===i?'xe-bad':lit?'xe-lit':''}"
   style="left:${12.5+i%4*25}%;top:${i<4?22:76}%" ${selected(active)}
   ${lit||(s.back?j<0:returning(s))?'disabled':''}`);
 }).join('');
}
function panel(q,s,note){
 const [,story,gift]=streets[q.place];
 if(won(s))return `<h2 tabindex="-1">${gift} đã về bản!</h2><p role="status">${note||'Đã sửa hai biển số'} · ${stamps()}/8 dấu</p>
 ${btn('lion','Múa lân · '+lights()+'/4')}<div>${btn('other','Đổi hàng')}${btn('again','Chuyến mới')}</div>${btn('exit','Về Máng tre')}`;
 if(s.back)return `<h2 tabindex="-1">Sửa biển A và B để nhận ${gift.toLowerCase()}</h2>
 <p role="status">${note||'Đoạn phố mới, đã quay xe. Xem lại chiều tăng của mỗi dãy.'}</p>
 <div>${[0,1].map(i=>btn('a'+i,(i?'B':'A')+' · '+(s.digits[i]||'…')+(s.fixed[i]?' ✓':''),s.fixed[i]?'disabled':selected(s.active===i))).join('')}</div>
 <div class="mt-keys">${[1,2,3,4,5,6,7,8,9,0].map(i=>btn(i,i)).join('')}</div>
 <div>${btn('erase','Gỡ số cuối')}${btn('check','Treo biển')}</div>`;
 if(returning(s))return `<h2 tabindex="-1">Cả ba nhà đã nhận hàng!</h2><p>${story} Giúp phố bên sửa hai biển số để nhận quà.</p>${btn('back','Quay xe')}`;
 const address=q.out[q.stops[s.box]];
 return `<h2 tabindex="-1">${q.cargo[s.box]} đến nhà ${address} · Đã giao ${s.sent.length}/3</h2>
 <p role="status">${note||story+' Chọn cửa ?. Cùng dãy cách nhau 2.'}</p>
 <div class="xe-load">${q.stops.map((d,i)=>btn('box'+i,(s.sent.includes(i)?'✓ ':'')+q.cargo[i]+' '+q.out[d],s.sent.includes(i)?'disabled':selected(s.box===i))).join('')}</div>
 ${btn('hint','Nhìn số tận cùng')}`;
}
export function openCourier(audio,refresh,initial){
 const el=document.createElement('dialog');
 el.className='mt xe';el.setAttribute('aria-label','Xe hàng mùa gặt');
 document.body.append(el);
 let id=null,q=trip(0,0),s=start(),raw,note='',bad;
 function load(i){
  id=i;raw=read(id);s=restore(id,raw);q=trip(id,s.round);
 }
 function draw(focus,from){
  const hub=id===null;
  el.classList.toggle('xe-menu',hub);
  el.innerHTML=`<header>${hub?btn('exit','‹ Máng tre'):btn('list','‹ Các phố')}
    <b>${hub?'Xe hàng mùa gặt':streets[q.place][0]}</b><span>★ ${stamps()}/8</span></header>
   ${temp.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill" aria-label="Hai dãy nhà">${town(q,s,from)}${hub?'':houses(q,s,bad)}</section>
   <section class="mt-panel">${hub?menu():panel(q,s,note)}</section></div>`;
  const status=el.querySelector('[role=status]');
  if(note&&status){status.tabIndex=-1;status.focus({preventScroll:true});return;}
  (el.querySelector('[data-xe="'+focus+'"]:enabled')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  note='';bad=null;
  if(k==='lion'){openLion(audio,()=>draw(k),q.place);return;}
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;id=null;draw('go'+prev);return;}
  if(k.startsWith('go')||k==='other'){load(k==='other'?(id+4)%8:+k.at(-1));draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa đổi chuyến. Đã mở bản mới.';draw();return;}
  let from;
  if(k==='again'){s=start((s.round+1)%8);q=trip(id,s.round);}
  else if(k==='back')s.back=true;
  else if(k==='hint')note='Tận cùng 0, 2, 4, 6, 8 là chẵn. Còn lại là lẻ. Tìm dãy cùng loại.';
  else if(k.startsWith('box'))s.box=+k.at(-1);
  else if(k.startsWith('h')){
   const door=+k.at(-1);
   if(s.back)s.active=q.missing.indexOf(door);
   else{
    const target=q.out[q.stops[s.box]],last=s.sent.at(-1);
    if(deliver(q,s,door)){
     from=last===undefined?50:50+100*(q.stops[last]%4);
     note='Nhà '+target+' đã nhận. Tìm cửa tiếp theo.';
     audio.feedback('cheer');
    }else{
     bad=door;audio.feedback('wrong');
     note=q.out[door]%2!==target%2?explain(q.out,door,target):
      'Đúng dãy. Cửa này là '+q.out[door]+'. '+explain(q.out,door,target);
    }
   }
  }else if(k==='a0'||k==='a1')s.active=+k[1];
  else if(k==='erase')s.digits[s.active]=s.digits[s.active].slice(0,-1);
  else if(/^\d$/.test(k)){
   if(s.digits[s.active].length<3)s.digits[s.active]+=k;
  }else if(k==='check'){
   verify(q,s);
   if(won(s)){
    note=earned(id)?'Đã có dấu này':'Thêm một dấu mới';
    write('stamp'+id,'1');audio.feedback('festival');
   }else{
    bad=q.missing[s.active];
    const value=s.digits[s.active];
    note=(s.active?'B':'A')+' · '+(!value?'Chưa ghi số.':value.startsWith('0')?'Không viết số 0 ở đầu.':explain(q.home,bad,+value));
   }
  }
  raw=JSON.stringify(s);write(id,raw);draw(k,from);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.xe;if(k)act(k);};
 el.onkeydown=e=>{
  if(id===null||!s.back||won(s)||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   el.querySelector('[data-xe=check]')?.focus();
  }
 };
 el.onclose=()=>{el.remove();refresh();};
 if(initial!==null)load(initial);
 el.showModal();draw();
}

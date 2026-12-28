import {preferences} from './preferences.js';
import {villages,plan} from './sluice-grade4.js';
import {begin,recover,pump,predict,testFlow,forecast} from './sluice-game.js';
import {landscape} from './sluice-art.js';

const prefix='lang-cong-nuoc-v1-',ram=new Map();
const read=k=>ram.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)ram.delete(k);
 else ram.set(k,v);
}
const won=i=>read('star'+i)==='1';
export const marks=()=>Array.from({length:8},(_,i)=>i).filter(won).length;
const btn=(key,title,on)=>`<button data-lock="${key}" ${on===undefined?'':'aria-pressed="'+on+'"'}>${title}</button>`;
const labels=['Ghe','Hồ','Ruộng'];
const planning=s=>s.step===1&&!s.ready;
function book(){
 return `<h2 tabindex="-1">Em giúp ai trước?</h2><p>Ba khoang có đáy bằng nhau. Bơm sang bên nào, bên ấy dâng lên.</p>
 ${villages.map(([name],i)=>`<div>${[i,i+4].map(j=>btn('go'+j,(won(j)?'★ ':read(j)?'↪ ':'')+name+'<br>'+ (j<4?'Ghe trước':'Ruộng trước'))).join('')}</div>`).join('')}`;
}
function controls(s){
 if(s.step===2)return '<div>'+btn('other','Đảo thứ tự')+btn('again','Vụ mới')+'</div>'+btn('exit','Về Hải đồ');
 if(planning(s))return '<div>'+s.answers.map((v,i)=>btn('set'+i,labels[2*i]+' '+(v||'…')+' dm',i===s.active)).join('')+'</div>'+
 '<div class="sl-pad">'+[1,2,3,4,5,6,7,8,9,0].map(n=>btn(n,n)).join('')+'</div><div>'+btn('erase','Gỡ số cuối')+btn('check','Thử dự báo')+'</div>';
 return '<div>'+[1,3].map(v=>btn('size'+v,'Bơm '+v+' dm',s.size===v)).join('')+'</div>'+
 '<div>'+btn('10','Ghe ← Hồ')+btn('12','Hồ → Ruộng')+'</div><div>'+btn('01','Ghe → Hồ')+btn('21','Hồ ← Ruộng')+'</div>'+
 btn('test',s.step?'Đón con nước':'Mở cống');
}
function task(q,s,note){
 if(s.step===2)return `<h2 tabindex="-1">Ghe qua bến, đồng đủ nước!</h2><p role="status">${note||q.name} · ${marks()}/8 dấu</p>`+controls(s);
 const rain=q.change[0]>0;
 const message=planning(s)?'Tính mực nước cần có trước khi '+(rain?'mưa.':'nước rút.'):
 s.ready?'Bơm theo dự tính. Vạch vàng là đích sau khi nước đổi.':'Bơm đến vạch vàng. Một bên giảm, bên kia tăng bằng ấy.';
 return `<h2 tabindex="-1">${q.stories[s.step]}</h2>
 ${s.step?`<strong>${rain?'Mưa thêm':'Rút bớt'} · Ghe ${Math.abs(q.change[0])} dm · Ruộng ${Math.abs(q.change[2])} dm</strong>`:''}
 ${s.ready?`<b>Trước khi đổi nước · Ghe ${s.answers[0]} · Ruộng ${s.answers[1]} dm</b>`:''}
 <p tabindex="-1" role="status">${note||message}</p>${controls(s)}`;
}
export function openLocks(audio,refresh){
 const el=document.createElement('dialog');
 el.className='sl';el.setAttribute('aria-label','Cống nước Bến Tre');
 document.body.append(el);
 let id=null,s,q,raw,note='',bad=[];
 function load(i){
  id=i;raw=read(i);s=recover(i,raw);q=plan(i,s.round);
 }
 function draw(focus,old){
  const menu=id===null;
  const state=menu?begin(0):s,job=menu?plan(0,0):q;
  const move=!!old&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('low-motion');
  const target=state.step?job.final:job.first;
  el.innerHTML=`<header>${menu?btn('exit','‹ Hải đồ'):btn('list','‹ Các xóm')}<b>${menu?'Cống nước Bến Tre':q.name}</b>★ ${marks()}/8</header>
  ${ram.size?'<small>Máy chưa lưu. Giữ thẻ này mở nhé.</small>':''}
  <div class="sl-body"><section class="sl-scene">${landscape(job,state,old||state.depth,move,bad)}
   <div>${labels.map((l,i)=>`<span>${l}<br>${menu?'':state.depth[i]+' → '+target[i]}</span>`).join('')}</div></section>
   <section class="sl-controls">${menu?book():task(q,s,note)}</section></div>`;
  (el.querySelector(note?'[role=status]':focus?'[data-lock="'+focus+'"]':'h2')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  note='';bad=[];
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;id=null;draw('go'+prev);return;}
  if(k.startsWith('go')||k==='other'){load(k==='other'?(id+4)%8:+k.at(-1));draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa đổi mực nước. Đã mở bản mới.';draw();return;}
  let old;
  if(k==='again'){s=begin(id,(s.round+1)%4);q=plan(id,s.round);}
  else if(k.startsWith('size'))s.size=+k.at(-1);
  else if(k.startsWith('set'))s.active=+k.at(-1);
  else if(k==='erase')s.answers[s.active]=s.answers[s.active].slice(0,-1);
  else if(/^\d$/.test(k)){
   if(s.answers[s.active].length<2)s.answers[s.active]+=k;
  }else if(k==='check'){
   const index=predict(q,s);
   if(index>=0){
    const i=index*2,v=s.answers[index];bad=[i];
    note=!v?'Còn thiếu số ở '+labels[i]+'.':
     +v+q.change[i]<0?labels[i]+' chỉ có '+v+' dm, không đủ rút '+Math.abs(q.change[i])+' dm.':
     labels[i]+' · '+v+(q.change[i]>0?' + ':' − ')+Math.abs(q.change[i])+' = '+(+v+q.change[i])+', cần '+q.final[i]+'. Sửa mực ban đầu.';
   }
  }else if(k==='test'){
   old=[...s.depth];
   if(testFlow(q,s)){
    if(s.step===2){
     note=won(id)?'Đã có dấu này':'Thêm một dấu mới';
     write('star'+id,'1');
    }
    audio.feedback(s.step===2?'festival':'cheer');
   }else{
    old=null;audio.feedback('wrong');
    const expected=s.step?q.final:q.first;
    const projected=forecast(q,s);
    bad=[0,2,1].filter(i=>projected[i]!==expected[i]);
    const i=bad[0],delta=projected[i]-expected[i];
    note=labels[i]+(s.step?' sau đổi nước':'')+(delta>0?' thừa ':' thiếu ')+Math.abs(delta)+' dm. '+(bad.includes(0)&&bad.includes(2)?'Xem hai bên bờ.':'Giữ bên '+labels[2-i]+'.');
   }
  }else if(/^\d\d$/.test(k)){
   old=[...s.depth];
   if(!pump(s,+k[0],+k[1])){old=null;note='Không đủ nước hoặc sẽ tràn. Vạch cao nhất là 12 dm.';}
   else audio.feedback('wood');
  }
  raw=JSON.stringify(s);write(id,raw);
  draw(k,old);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.lock;if(k)act(k);};
 el.onkeydown=e=>{
  if(id===null||!planning(s)||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   el.querySelector('[data-lock=check]')?.focus();
  }
 };
 el.onclose=()=>{el.remove();refresh();};
 el.showModal();draw();
}

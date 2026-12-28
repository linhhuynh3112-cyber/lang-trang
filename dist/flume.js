import {openCourier,stamps} from './courier.js';
import {preferences} from './preferences.js';
import {hamlets} from './flume-grade4.js';
import {field,begin,options,install,planning,complete,length,release,recover} from './flume-game.js';
import {hillside,points} from './flume-art.js';

const prefix='lang-mang-tre-v1-',ram=new Map();
const read=k=>ram.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)ram.delete(k);
 else ram.set(k,v);
}
const won=i=>read('star'+i)==='1';
export const stars=()=>Array.from({length:8},(_,i)=>i).filter(won).length;
const btn=(k,title,attrs='')=>`<button data-mt="${k}" ${attrs}>${title}</button>`;
const crops=['Lúa','Sen'];
function menu(){
 return `<h2 tabindex="-1">Chia tre tưới hai thửa. Tưới gì trước?</h2>${btn('bike','Xe hàng mùa gặt · '+stamps()+'/8')}
 ${hamlets.map(([name],i)=>`<div>${[i,i+4].map(j=>btn('go'+j,(won(j)?'★ ':read(j)?'↪ ':'')+name+'<br>'+crops[Number(j>=4)]+' trước')).join('')}</div>`).join('')}`;
}
function nodes(q,s){
 const next=options(q,s);
 const active=!planning(s)&&!complete(s);
 const reset=active&&s.path.length?btn('reset','↶','class="mt-reset" aria-label="Về guồng, gỡ tuyến đang lắp"'):'';
 return reset+points.map(([x,y],i)=>{
  const paid=s.built.includes(i)||(complete(s)&&s.path.includes(i)),chosen=!complete(s)&&s.path.includes(i),lit=active&&next.includes(i);
  const label=i>8?crops[i-9]+' ':'';
  const cost=paid&&active?0:q.metres[i];
  const desc=(paid?'Đã tưới. ':'')+(chosen?'Đã nối. ':lit?'Nối được. ':'');
  return btn('n'+i,label+(lit?'＋':paid?'✓':'')+cost,
   `class="mt-node ${paid?'wet':''} ${lit?'next':''}" style="left:${x/4}%;top:${y/5}%"
    aria-label="${desc}Bậc ${(y-90)/71}, cọc ${i+1}. ${label}${cost} mét" aria-pressed="${chosen}" ${active?'':'disabled'}`);
 }).join('');
}
function task(q,s,note){
 if(complete(s))return `<h2 tabindex="-1">Lúa chín, sen nở!</h2><p role="status">${note||hamlets[q.place][0]} · ${stars()}/8 dấu</p>
 <div>${btn('other','Đảo thứ tự')}${btn('again','Vụ mới')}</div><div>${btn('bike','Chở mùa về')}${btn('exit','Về Hải đồ')}</div>`;
 const target=crops[q.targets[Number(!!s.built.length)]];
 if(planning(s))return `<h2 tabindex="-1">${crops[q.first]} đã đủ nước. Còn bao nhiêu tre cho ${target}?</h2>
 <strong>${q.total} − ${q.costs[0]} = ${s.answer||'…'} m</strong>
 <p role="status">${note||'Lấy số mét ban đầu trừ số mét đã dùng.'}</p>
 <div class="mt-keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>btn(n,n)).join('')}</div>
 <div>${btn('erase','Gỡ số cuối')}${btn('check','Chia tre')}</div>`;
 const hint=s.ready?'Máng cũ dùng chung tính 0 m. Đi theo dấu +, đã rẽ thì đi riêng.':hamlets[q.place][1]+' Chọn dấu + từ trên xuống.';
 return `<h2 tabindex="-1">Đến ${target} · Dùng đúng ${q.costs[Number(s.ready)]} m</h2>
 <strong>${s.path.length?s.path.map(i=>s.built.includes(i)?0:q.metres[i]).join(' + ')+' m':'Từ guồng qua 4 bậc · Số đo bằng mét'}</strong>
 <p tabindex="-1" role="status">${note||hint}</p>
 <div>${btn('undo','Gỡ đoạn cuối')}${btn('water','Dẫn nước')}</div>`;
}
export function openFlume(audio,refresh){
 const el=document.createElement('dialog');
 el.className='mt';el.setAttribute('aria-label','Máng tre bản Mây');
 document.body.append(el);
 let id=null,q=field(0,0),s=begin(),raw,note='';
 function load(i){
  id=i;raw=read(i);s=recover(i,raw);q=field(i,s.round);
 }
 function draw(focus,watered=false){
  const hub=id===null;
  el.innerHTML=`<header>${hub?btn('exit','‹ Hải đồ'):btn('list','‹ Các bản')}
   <b>${hub?'Máng tre bản Mây':hamlets[q.place][0]}</b><span>★ ${stars()}/8</span></header>
   ${ram.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill" aria-label="Đường máng">${hillside(q,s,watered)}${hub?'':nodes(q,s)}</section>
   <section class="mt-panel">${hub?menu():task(q,s,note)}</section></div>`;
  const status=el.querySelector('[role=status]');
  if(note&&status){status.tabIndex=-1;status.focus({preventScroll:true});return;}
  (el.querySelector('[data-mt="'+focus+'"]:enabled')||el.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  note='';
  if(k==='bike'){openCourier(audio,()=>draw('bike'),id);return;}
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;id=null;draw('go'+prev);return;}
  if(k.startsWith('go')||k==='other'){load(k==='other'?(id+4)%8:+k.at(-1));draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa đổi máng. Đã mở bản mới.';draw();return;}
  let watered=false;
  if(k==='again'){s=begin((s.round+1)%4);q=field(id,s.round);}
  else if(k==='erase')s.answer=s.answer.slice(0,-1);
  else if(/^\d$/.test(k)){
   if(s.answer.length<2)s.answer+=k;
  }else if(k==='check'){
   if(+s.answer===q.costs[1])s.ready=true;
   else note=!s.answer?'Điền số mét còn lại.':s.answer+' + '+q.costs[0]+' = '+(+s.answer+q.costs[0])+', '+(+s.answer>q.costs[1]?'vượt':'chưa đủ')+' '+q.total+' m.';
  }else if(k==='reset'){
   s.path=[];note='Đã về guồng. Chọn dấu + để nối lại.';
  }else if(k==='undo'){
   if(!s.path.length)note='Chưa có đoạn mới để gỡ.';
   else s.path.pop();
  }else if(k.startsWith('n')){
   const x=Number(k.slice(1));
   if(s.path.includes(x))s.path.splice(s.path.indexOf(x)+1);
   else if(!install(q,s,x))note='Nối chéo xuống một bậc theo dấu +. Chạm cọc đã nối để quay lại đó.';
   else audio.feedback('wood');
  }else if(k==='water'){
   const d=length(q,s.path,s.built)-q.costs[Number(s.ready)];
   if(release(q,s)){
    watered=true;
    if(complete(s)){
     note=won(id)?'Đã có dấu này':'Thêm một dấu mới';
     write('star'+id,'1');
    }
    audio.feedback(complete(s)?'festival':'cheer');
   }else note=(audio.feedback('wrong'),s.path.length<4)?'Cần nối đủ 4 bậc tới thửa.':
    (d>0?'Dài hơn ':'Ngắn hơn ')+Math.abs(d)+' m. Chạm cọc để giữ đến đó hoặc ↶ về guồng.';
  }
  raw=JSON.stringify(s);write(id,raw);draw(k,watered);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.mt;if(k)act(k);};
 el.onkeydown=e=>{
  if(id===null||!planning(s)||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   el.querySelector('[data-mt=check]')?.focus();
  }
 };
 el.onclose=()=>{el.remove();refresh();};
 el.showModal();draw();
}

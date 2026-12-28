import {initial,restore,request,lights,feedback,boats} from './parade-grade4.js';
import {river,barge} from './parade-art.js';
import {preferences} from './preferences.js';
import {lesson} from './market-grade4.js';

const prefix='lang-ruoc-v1-',memory=new Map();
const get=k=>memory.get(k)??preferences.getItem(prefix+k);
function put(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const won=i=>get('star'+i)==='1';
const routes=Array.from({length:8},(_,i)=>i);
export const paradeCount=()=>routes.filter(won).length;
const btn=(k,title,attrs='')=>`<button type="button" data-rr="${k}" ${attrs}>${title}</button>`;
const name=i=>lesson.ports[i%4][0];
const progress=()=>paradeCount()+'/8 sao';
function festival(){
 return `<section class="rr-list"><h2 tabindex="-1">Hội thuyền · ${progress()}</h2>
 ${[0,1].map(k=>`<h3>${k?'Đêm hai · Đổi khoảng cách':'Đêm đầu · Đổi thuyền dẫn'}</h3>
 <div>${routes.slice(4*k,4*k+4).map(i=>btn('go'+i,barge(i%2,won(i)?6:0)+name(i)+(won(i)?' ★':''),won(i)?'class="lit"':'')).join('')}</div>`).join('')}
 </section>`;
}
function difference(ns){
 const delta=ns[0]-ns[1];
 return delta?boats[delta>0?0:1]+' hơn '+Math.abs(delta):'Bằng nhau';
}
function scene(q,s){
 const ns=lights(q,s);
 const base=lights(q,{...s,step:0});
 const flotilla=routes.filter(won).map(i=>barge(i%2,4+i%4)).join('');
 return `<div class="rr-view ${s.step===2?'rr-sail':''}">
 ${s.step===2?`<div class="rr-fleet" aria-hidden="true">${flotilla}</div>`:''}
 ${[0,1].map(i=>`<div class="rr-row">
  <b>${boats[i]} · ${s.step&&ns[i]!==base[i]?base[i]+' → ':''}${ns[i]} đèn</b>
  ${barge(i,ns[i],!s.step&&s.side===i?q.gap:0)}
 </div>`).join('')}
 <div class="rr-count">Tổng ${ns[0]+ns[1]} · ${difference(ns)}${!s.step&&s.side===null?' · Chờ '+q.gap+' đèn':''}</div></div>`;
}
function controls(q,s,note){
 const moving=s.step===1,selected=moving?s.to:s.side,num=moving?s.amount:s.pairs;
 const base=lights(q,{...s,step:0});
 const hint=moving?'Ban đầu Sen '+base[0]+', Sao '+base[1]+'. Chọn nơi nhận rồi thử số đèn.':'Chọn thuyền giữ '+q.gap+' đèn có dấu +. Mỗi đôi chia đều cho hai thuyền.';
 return `<div class="rr-pad">
 <p role="status" tabindex="-1">${note||hint}</p>
 <div class="rr-actions">${boats.map((b,i)=>btn('side'+i,b+(moving?' nhận':' giữ phần hơn'),'aria-pressed="'+(selected===i)+'"')).join('')}</div>
 <b>${moving?'Chuyển bao nhiêu đèn?':'Chia bao nhiêu đôi đèn?'}</b>
 <div class="rr-numbers ${moving?'rr-six':''}">${Array.from({length:moving?6:10},(_,i)=>btn('n'+(i+1),i+1,`aria-pressed="${num===i+1}" aria-label="${i+1} ${moving?'đèn':'đôi'}"`)).join('')}</div>
 <div class="rr-actions">${btn('help','Gợi ý')+btn('check',moving?'Xuất phát':'Thắp đèn')}</div>
 </div>`;
}
export function openParade(port,audio,refresh,source="Hoa tiêu"){
 const box=document.createElement('dialog');
 box.className='rr';box.setAttribute('aria-label','Đoàn rước trên sông');
 document.body.append(box);
 let id,s,q,note,list,snapshot;
 function load(i){
  id=i;list=false;note='';snapshot=get('run'+id);s=restore(id,snapshot);q=request(id,s.round);
  if(s.step===1&&s.amount&&s.to!==null&&s.amount>lights(q,{...s,step:0})[1-s.to])note=feedback(q,s);
  draw();
 }
 function draw(focus){
  const done=s.step===2,who=boats[s.step?q.last:q.first];
  const goal=done?'Đã về bến · '+progress():'Tổng '+q.total+' đèn · '+who+' nhiều hơn '+(s.step?q.end:q.gap)+' đèn';
  box.innerHTML=`${river(id%4)}
  <header>${btn('exit','‹ '+source)}<b>Đoàn rước</b>${btn(list?'back':'list',list?'Về sông':'Hội thuyền')}</header>
  ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
  ${list?festival():`<section class="rr-game"><div class="rr-order">
   <small>${name(id)} · Đêm ${id<4?1:2} · ${['Chia đèn','Chuyển đèn','Đã rước'][s.step]}</small>
   <h2 tabindex="-1">${q.story[s.step]}</h2><strong>${goal}</strong></div>
   ${scene(q,s)}
   ${done?`<div class="rr-pad"><p tabindex="-1" role="status">${note||'Đổi số đèn và thử lại nhé.'}</p>
    <div class="rr-actions">${btn('again','Đổi đề')+btn('list','Xem đoàn')}</div></div>`:controls(q,s,note)}
  </section>`}`;
  box.querySelector(focus?'[data-rr="'+focus+'"]':note&&!list?'[role=status]':'h2')?.focus({preventScroll:true});
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.rr;
  if(!k)return;
  if(k==='exit'){box.close();return;}
  if(k==='list'||k==='back'){list=k==='list';draw();return;}
  if(k.startsWith('go')){load(+k.slice(2));return;}
  if(get('run'+id)!==snapshot){
   load(id);note='Thẻ khác vừa đổi chuyến. Xem lại hai thuyền.';draw();return;
  }
  note='';
  if(k==='help'){
   note=s.step?'Mỗi lần chuyển 1, thuyền gửi bớt 1, thuyền nhận thêm 1. So hai hàng đèn.':
    'Tách '+q.gap+' đèn. Còn '+(q.total-q.gap)+' đèn. Hai đèn thành một đôi.';
   draw();return;
  }
  let focus;
  if(k==='again'){
   s=initial((s.round+1)%10000);q=request(id,s.round);
  }else if(k==='check'){
   note=feedback(q,s);
   if(note)audio.feedback('wrong');
   else if(s.step===0){
    s.step=1;audio.feedback('cheer');
   }else{
    s.step=2;
    note=won(id)?'Chuyến này đã có sao.':'Thêm một sao vào Hội thuyền!';
    put('star'+id,'1');audio.feedback('festival');
   }
  }else{
   if(k.startsWith('side'))s[s.step?'to':'side']=+k.at(-1);
   else s[s.step?'amount':'pairs']=+k.slice(1);
   if(s.step&&s.to!==null&&s.amount>lights(q,{...s,step:0})[1-s.to])note='Thuyền gửi không đủ đèn. Chưa chuyển.';
   focus=k;
  }
  snapshot=JSON.stringify(s);put('run'+id,snapshot);put('last',String(id));draw(focus);
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=get('last');
 box.showModal();load(/^[0-7]$/.test(last)?Number(last):port);
}

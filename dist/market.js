import {conduct} from "./tempo.js";
import {openChart,chartLink} from "./chart.js";
import {harvest,openPaddy} from './paddy.js';
import {stork} from './paddy-art.js';
import {openPond,blooms} from './pond.js';
import {lotus} from './pond-art.js';
import {openParade,paradeCount} from './parade.js';
import {barge} from './parade-art.js';
import {openPilot,signal} from "./pilot.js";
import {showPuppets} from "./puppet.js";
import {preferences} from './preferences.js';
import {soundButton,toggleChimes} from './festival-art.js';
import {lesson,request} from './market-grade4.js';
import {order,pack,check,recover,fresh} from './market-order.js';
import {product,hull,ferry,shore,sampan} from './market-art.js';

const prefix='lang-chonoi-v1-',memory=new Map();
const read=k=>memory.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const {ports,goods,colours}=lesson;
const won=k=>read('flag'+k)==='1';
const total=()=>ports.reduce((n,_,i)=>n+Number(won(i))+Number(won(i+4)),0);
export function marketEntry(home){
 const n=total();
 return `<button class="${home?'fair-play':'fm-invite'} fm-open" data-act="market">${ferry(n%4,1)}${signal()}<span>Chợ nổi${n?' '+n+'/8':''}</span></button>`;
}
const btn=(key,html,attrs='')=>`<button type="button" data-fm="${key}" ${attrs}>${html}</button>`;
const prompts=['Chọn hàng theo thứ tự giỏ 1, 2, 3.','Chạm giỏ cần đổi rồi chọn món mới.','Chạm thuyền đúng màu cờ và số đèn.'];
export function openMarket(audio,scene){
 if(document.querySelector('dialog.fm'))return;
 const el=document.createElement('dialog');
 el.className='fm';el.setAttribute('aria-label','Chợ nổi');
 document.body.append(el);
 const saved=scene&&[scene.paused,scene.eventsPaused];
 if(scene){scene.paused=true;scene.eventsPaused=true;}
 let key,port,hard,state,job,snapshot,selected,info,wrong,miss,map=false;
 const save=()=>{
  snapshot=JSON.stringify(state);
  write('trip'+key,snapshot);write('last',String(key));
 };
 function clear(){
  info='';wrong=[];miss=-1;
 }
 function load(k,replay=false){
  map=false;key=k;port=k%4;hard=k>3;
  state=recover(read('trip'+k),port,hard);
  if(replay&&state.phase===3)state=fresh((state.round+1)%10000);
  job=order(port,state.round,hard);
  selected=state.slots.indexOf(null);clear();save();draw();
 }
 function yard(){
  return `<section class="fm-map"><h2 tabindex="-1">Cờ trên sông · ${total()}/8</h2>
   <p>Chọn bến để tiếp tục hoặc thử đơn hàng mới.</p>
   ${['Chợ sáng','Thử sức · Đọc manh mối'].map((label,k)=>`<h3>${label}</h3><div>${ports.map(([name],i)=>btn('port'+(i+4*k),ferry(i,k+1)+name+(won(i+4*k)?' ✓':''),won(i+4*k)?'class="fm-flagged"':'')).join('')}</div>`).join('')}
   </section>`;
 }
 function play(){
  const {slots,phase}=state;
  const [name,who,quest,end]=ports[port];
  const loaded=phase>=2,done=phase===3;
  const [shade,lamps]=job.boats[job.target];
  const letter=done?end:request(job,phase,hard);
  const boat=job.boats.map(([c,n],i)=>{
   const flag=colours[c],desc=n===1?'one lamp':'two lamps';
   return btn('boat'+i,ferry(c,n)+'<span lang="en">'+flag+' · '+desc+'</span>',miss===i?'class="fm-error"':'');
  }).join('');
  const next=ports.map((_,i)=>i+(hard?4:0)).find(i=>!won(i));
  return `<section class="fm-trip">
   <div class="fm-ticket"><small>${name} · ${hard?'Thử sức':'Chợ sáng'} · ${['1/3 Xếp giỏ','2/3 Đổi hàng','3/3 Giao hàng','Đã giao'][phase]}</small>
    <h2 tabindex="-1">${done?'Cờ '+name:who+' · '+quest}</h2>
    <p lang="${done?'vi':'en'}">${letter}</p></div>
   <div class="fm-water">${shore}<div class="fm-quests">${chartLink()}${btn("tempo","Sân hội")}${btn("parade",barge(0,paradeCount())+"Đoàn rước",'class="rr-open"')}${btn("rice",stork+"Ruộng"+(harvest()?" "+harvest()+"/4":""),'class="rc-entry"')}${btn("pond",lotus(port)+"Đom đóm"+(blooms()?" "+blooms()+"/4":""),'class="dd-entry"')}</div><div class="fm-sampan">${sampan}</div>
    <div class="fm-boat ${done?'fm-arrive':''}">
    ${done?'<div class="fm-banner" aria-hidden="true">★</div>':''}
    <div class="fm-slots">${slots.map((v,i)=>btn('slot'+i,'<b>'+ (i+1) + (wrong.includes(i)?' ?':'')+'</b>'+product(v),`aria-label="Giỏ ${i+1}, ${goods[v]??'trống'}" aria-pressed="${selected===i}" ${loaded?'disabled':''} class="${wrong.includes(i)?'fm-error':''}"`)).join('')}</div>
    ${hull}</div></div>
   <div class="fm-pad">
    <p role="status" tabindex="-1">${done?'Đã treo cờ ở '+name+'. '+(hard?'Thử sức':'Chợ sáng')+' · '+total()+'/8':info||prompts[phase]}</p>
    ${done?'<div class="fm-winner">'+ferry(shade,lamps)+'</div>':loaded?'<div class="fm-fleet">'+boat+'</div>':'<div class="fm-stock">'+job.stock.map(v=>btn('item'+v,product(v)+'<span lang="en">'+goods[v]+'</span>',slots.includes(v)?'class="fm-aboard"':'')).join('')+'</div>'}
    <div class="fm-actions">${done?btn('again','Đơn mới')+btn(next===undefined?'map':'port'+next,next===undefined?'Xem cờ':'Bến tiếp'):btn('hint','Gợi ý')+(loaded?'':btn('send','Kiểm hàng'))}</div>
   </div></section>`;
 }
 function draw(focus){
  el.dataset.port=port;
  el.innerHTML=`<header>${btn('exit','×','aria-label="Rời chợ nổi"')}${map?btn('back','Về thuyền'):btn('map','Các bến')}<button class="rp-link" data-fm="show">Rối nước</button><button data-fm="pilot">Hoa tiêu${signal()}</button><span>${total()}/8 cờ</span>${soundButton(audio)}</header>
  ${map?yard():play()}${memory.size?'<small>Máy chưa lưu được. Giữ thẻ này mở nhé.</small>':''}`;
  el.querySelector(focus?'[data-fm="'+focus+'"]':info&&!map?'[role=status]':'h2')?.focus({preventScroll:true});
 }
 el.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b.disabled)return;
  if(b.dataset.act==='chimes'){
   toggleChimes(audio);b.outerHTML=soundButton(audio);el.querySelector('[data-act=chimes]').focus();return;
  }
  const a=b.dataset.fm;
  if(!a)return;
  if(a==="tempo"){conduct(audio,()=>draw("tempo"));return;}
  if(a==="chart"){openChart(port,audio,()=>draw("chart"));return;}
  if(a==="show"){showPuppets(port,audio);return;}
  if(a==="rice"){openPaddy(port,audio,()=>draw("rice"));return;}
  if(a==="pond"){openPond(port,audio,()=>draw("pond"));return;}
  if(a==="parade"){openParade(port,audio,()=>draw("parade"),"Chợ nổi");return;}
  if(a==="pilot"){openPilot(port,audio,()=>draw("pilot"));return;}
  if(a==='exit'){el.close();return;}
  if(a==='map'){map=true;draw();return;}
  if(a==='back'){load(key);return;}
  const n=Number(a.at(-1));
  if(a.startsWith('port')){load(n,true);return;}
  if(read('trip'+key)!==snapshot){
   load(key);info='Thẻ khác đã đổi hàng. Xem lại thuyền nhé.';draw();return;
  }
  if(a==='again'){load(key,true);return;}
  const {phase,slots}=state;
  clear();
  if(a==='hint'){
   info=phase===2?'flag là cờ, lamp là đèn. '+(hard?'Does not have là không có.':'Đọc cả màu và số đèn.'):
    phase===1?(hard?'Keep là giữ lại. Chọn giỏ còn lại.':'Replace A with B là lấy B thay cho A.'):
    hard?'Between, middle chỉ ở giữa. After là sau, before là trước. Not first là không đứng đầu.':'First là đầu tiên, then là tiếp theo. Before là trước, after là sau, last là cuối.';
  }else if(a.startsWith('slot')){
   selected=n;info='Giỏ '+(n+1)+'. Chọn món mới hoặc món đã xếp để đổi chỗ.';draw(a);return;
  }else if(a.startsWith('item')){
   if(selected<0){info='Chạm giỏ muốn sửa trước nhé.';draw();return;}
   state.slots=pack(slots,selected,n);
   selected=state.slots.indexOf(null);
   info=selected<0?'Kiểm hàng hoặc chạm một giỏ để sửa.':'Chọn món cho giỏ '+(selected+1)+'.';
   save();audio.feedback('wood');draw(a);return;
  }else if(a==='send'){
   const result=check(job,phase,slots);
   if(result.missing)info='Còn giỏ trống. Mỗi món chỉ có một phần.';
   else if(!result.ok){
    wrong=result.bad;audio.feedback('wrong');
    const extra=slots.find(x=>!(phase?job.delivery:job.order).includes(x));
    info=extra!==undefined?'Xem lại '+goods[extra]+'. '+(phase?'Khách đổi món. Đọc lại lời nhờ mới.':'Món này không có trong thư.'):
     'Đủ món, sai thứ tự. Chọn giỏ có dấu ? rồi chọn món để đổi chỗ.';
   }else{
    state.phase++;selected=-1;save();audio.feedback('cheer');draw();return;
   }
  }else if(a.startsWith('boat')){
   if(n===job.target){
    state.phase=3;save();write('flag'+key,'1');audio.feedback('festival');
   }else{
    miss=n;
    info=job.boats[n][0]===job.boats[job.target][0]?'Đúng màu cờ. Đếm lại đèn trên thuyền nhé.':'Đúng số đèn. Đọc lại màu cờ nhé.';
    audio.feedback('wrong');
   }
  }
  draw();
 };
 el.onclose=()=>{
  el.remove();
  if(scene)[scene.paused,scene.eventsPaused]=saved;
  const entry=document.querySelector('[data-act=market]');
  if(entry){entry.outerHTML=marketEntry(!scene);document.querySelector('[data-act=market]').focus({preventScroll:true});}
  const sound=document.querySelector('.sky [data-act=chimes]');
  if(sound)sound.outerHTML=soundButton(audio);
  audio.sync();
 };
 const k=Number(read('last'));
 el.showModal();load(Number.isInteger(k)&&k>=0&&k<8?k:0);
}
export {total as marketCount};

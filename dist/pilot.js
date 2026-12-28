import {openLight} from "./light.js";
import {openParade,paradeCount} from "./parade.js";
import {journeys,challenge,judge} from './pilot-grade4.js';
import {lesson} from './market-grade4.js';
import {preferences} from './preferences.js';
import {flags} from './loom.js';
import {beacon,lagoon} from './pilot-art.js';

const prefix='lang-hoa-tieu-v1-',memory=new Map();
const read=k=>memory.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const won=i=>read('lamp'+i)==='1';
const count=()=>journeys.filter((_,i)=>won(i)).length;
const portName=i=>lesson.ports[i%4][0];
const btn=(key,label,attr='')=>`<button type="button" data-pilot="${key}" ${attr}>${label}</button>`;
export const signal=()=>`<i class="pt-signal" aria-hidden="true">${beacon}${count()||'✦'}</i>`;
const fresh=round=>({round,stage:0,point:null,reason:null,hint:false});
// Các chặng lẻ là lúc vừa cập bến. Không nhận trạng thái đã tới nếu lời giải sai.
export function restore(id,raw){
 try{
  const {round,stage,point,reason,hint}=JSON.parse(raw);
  if(Number.isInteger(round)&&round>=0&&round<10000&&[0,1,2,3].includes(stage)
   &&[null,0,1,2].includes(point)&&[null,0,1,2,3].includes(reason)&&typeof hint==='boolean'
   &&(!(stage%2)||!judge(challenge(id,round,stage>>1),point,reason)))return {round,stage,point,reason,hint};
 }catch{/* Máy chưa có chuyến này. */}
 return fresh(0);
}
export function openPilot(port,audio,refresh,source='Chợ nổi'){
 const box=document.createElement('dialog');
 box.className='pt';box.setAttribute('aria-label','Hoa tiêu nhí');
 document.body.append(box);
 let id,state,snapshot,note='',list=false;
 function save(){
  snapshot=JSON.stringify(state);
  write('route'+id,snapshot);write('last',String(id));
 }
 function load(i){
  id=i;list=false;note='';snapshot=read('route'+id);state=restore(id,snapshot);
  if(state.hint&&state.point!==null&&state.reason!==null&&!(state.stage%2))note=judge(challenge(id,state.round,state.stage>>1),state.point,state.reason);
  draw();
 }
 function chart(){
  return `<section class="pt-chart"><h2 tabindex="-1">Đèn dẫn đường · ${count()}/8</h2>
   ${['Lượt đi · Tìm góc','Lượt về · Đoán tên góc'].map((name,k)=>`<h3>${name}</h3><div>${lesson.ports.map((_,i)=>{
    const n=i+4*k;
    return btn('go'+n,beacon+portName(n)+(won(n)?' ✓':''),won(n)?'class="pt-lit"':'');
   }).join('')}</div>`).join('')}</section>`;
 }
 function trip(){
  const {stage,round,point,reason,hint}=state,leg=stage>>1,landed=stage%2,done=stage===3;
  const task=challenge(id,round,leg),story=journeys[id],cloth=flags(id%4);
  const next=journeys.findIndex((_,i)=>!won(i));
  const msg=done?story[2]:landed?story[1]:story[0];
  return `<section class="pt-trip">
   <div class="pt-card"><small>${portName(id)} · ${id<4?'Đi':'Về'} · ${leg+1}/2</small>
    <h2 tabindex="-1">${msg}</h2>
    <strong>${landed?(done?'Đã thắp đèn '+portName(id):'Đã qua cửa thứ nhất'):task.goal}</strong></div>
   ${lagoon(task,id%4,point,hint,landed,btn,cloth)}
   <div class="pt-pad">
    <p role="status" tabindex="-1">${note||(landed?(done?'Đổi hướng để chơi lại.':'Sắp đổi hướng mốc!'):'Từ mốc '+(task.start||12)+' giờ, chọn phao rồi '+(task.inverse?'gọi tên góc.':'chọn lý do.'))}</p>
    ${landed?`<div class="pt-reward">${beacon}${count()}/8 đèn</div>`:
    `<div class="pt-answers">${task.choices.map(i=>btn('r'+i,task.labels[i],`aria-pressed="${i===reason}"`)).join('')}</div>`}
    <div class="pt-run">${done?btn('again','Đổi luồng')+btn(next<0?'list':'go'+next,next<0?'Xem đèn':'Chuyến tiếp'):
     landed?btn('next','Sang cửa thứ hai'):btn('hint',hint?'Cất ê ke':'Đặt ê ke')+btn('sail','Chèo đi')}</div>
   </div></section>`;
 }
 function draw(focus){
  box.dataset.port=id%4;
  box.innerHTML=`<header>${btn('exit','‹ '+source)}${btn('light','Đèn biển')}${btn("parade","Đoàn rước"+(paradeCount()?" "+paradeCount()+"★":""))}${btn(list?'back':'list',list?'Về thuyền':'Bản đồ đèn')}</header>
  ${memory.size?'<small>Máy chưa lưu được. Giữ thẻ này mở nhé.</small>':''}${list?chart():trip()}`;
  box.querySelector(focus?'[data-pilot="'+focus+'"]':note&&!list?'[role=status]':'h2')?.focus({preventScroll:true});
 }
 box.onclick=e=>{
  const target=e.target.closest('button');
  if(target?.disabled)return;
  const action=target?.dataset.pilot;
  if(!action)return;
  if(action==='exit'){box.close();return;}
  if(action==='light'){openLight(id);return;}
  if(action==="parade"){openParade(id%4,audio,()=>draw("parade"));return;}
  if(action==='list'||action==='back'){list=action==='list';draw();return;}
  if(action.startsWith('go')){load(+action.at(-1));return;}
  if(read('route'+id)!==snapshot){
   load(id);note='Thẻ khác vừa đổi luồng. Xem lại thuyền nhé.';draw();return;
  }
  let focus;
  note='';
  if(action==='again')state=fresh((state.round+1)%10000);
  else if(action==='next')state={...fresh(state.round),stage:2};
  else if(action==='hint'){
   state.hint=!state.hint;
   if(state.hint)note='Từ mốc '+(challenge(id,state.round,state.stage>>1).start||12)+' giờ, góc vuông rộng 3 khoảng giờ.';
   focus=action;
  }else if(action==='sail'){
   note=judge(challenge(id,state.round,state.stage>>1),state.point,state.reason);
   if(note){state.hint=true;audio.feedback('wrong');}
   else{
    state.stage++;state.hint=false;
    if(state.stage===3){
     note=won(id)?'Chuyến này đã có đèn.':'Đèn mới đã sáng ở chợ!';
     write('lamp'+id,'1');
    }
    audio.feedback(state.stage===3?'festival':'cheer');
   }
  }else{
   state[action[0]==='p'?'point':'reason']=+action.at(-1);
   focus=action;
  }
  save();draw(focus);
 };
 box.onclose=()=>{box.remove();refresh();};
 box.showModal();
 const last=read('last');
 load(/^[0-7]$/.test(last)&&Number(last)%4===port?Number(last):port);
}
export {count as pilotCount};

import {openMural,signed} from './mural.js';
import {openShadow,collection} from './shadow.js';
import {openLion,lights} from './lion.js';
import {openFlume,stars} from './flume.js';
import {openLocks,marks} from "./sluice.js";
import {openParade,paradeCount} from './parade.js';
import {openPaddy,harvest} from './paddy.js';
import {openPond,blooms} from './pond.js';
import {openPilot,pilotCount} from './pilot.js';
import {openLight,lightCount} from './light.js';
import {rescue,rescueCount} from './rescue.js';
import {preferences} from './preferences.js';
import {deliveries,trip} from './chart-grade4.js';
import {levels,sail,start,restore} from './chart-game.js';
import {water,emblem} from './chart-art.js';

const ports=[
 ['Ruộng cò',harvest,4,openPaddy],['Đom đóm',blooms,4,openPond],
 ['Đoàn rước',paradeCount,8,openParade],['Hoa tiêu',pilotCount,8,openPilot],
 ['Đèn biển',lightCount,8,(p,a,done,from)=>openLight(p,done,from)],
 ['Cứu hộ',rescueCount,8,(p,a,done,from)=>rescue(done,from)]
];
const prefix='lang-hai-do-v1-',temp=new Map();
const read=k=>temp.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)temp.delete(k);
 else temp.set(k,v);
}
const won=i=>read('flag'+i)==='1';
const total=()=>deliveries.filter((_,i)=>won(i)).length;
export const chartLink=()=>`<button data-fm="chart">${emblem}Hải đồ${total()?' ★'+total():''}</button>`;
const btn=(k,label,attr='')=>`<button data-chart="${k}" ${attr}>${label}</button>`;
const pressed=b=>'aria-pressed="'+b+'"';
const names=['Ruộng','Sen','Hội','Tháp'];
function directory(){
 const counts=ports.map(p=>p[1]());
 return `<section class="hc-map">${water(counts)}
 ${ports.map(([name,,max],i)=>btn('visit'+i,name+' '+counts[i]+'/'+max,`style="top:${21+32*Math.floor(i/2)}%;left:${i%2?76:24}%"`)).join('')}</section>
 <section class="hc-pad"><h2 class="mu-doors" tabindex="-1">${btn('flume','Máng tre bản Mây · '+stars()+'/8')}${btn('mural','Tranh làng · '+signed()+'/4')}</h2><div class="sd-doors">${btn('lion','Đêm múa lân · '+lights()+'/4')}${btn('shadow','Đèn kéo quân · '+collection()+'/4')}</div>
 <div>${deliveries.map(([name],i)=>btn('trip'+i,(won(i)?'★ ':'')+name+(restore(i,read(i)).leg===1?' · Về':''))).join('')}</div></section>`;
}
function voyage(q,s,note,blocked,move,id){
 const home=!!s.leg,done=s.leg===2;
 const tide='Nước '+(q.change>0?'lên ':'rút ')+Math.abs(q.change)+' dm';
 const gauges=['Sâu','Trống'];
 const label=done?q.end:home?'Đã giao · '+tide:q.request;
 const cells=q.gates.map((pair,r)=>pair.map((v,i)=>{
  const selected=s.route[r]===i;
  const [d,h]=levels(v,done?q.change:0);
  const title=(selected?(blocked===r?'! ':'✓ '):'')+(r?'B':'A')+' · '+names[2*r+i];
  return btn('dock'+(2*r+i),title+'<br>Sâu '+d+' · Trống '+h,
   `style="top:${r?70:37}%;left:${i?76:24}%" ${pressed(selected)} ${done?'disabled':''} ${blocked===r&&selected?'class="hc-bad"':''}`);
 }).join('')).join('');
 const hint=home?'Số và vạch trắng lúc đi. Chọn lại đường rồi nhập hai số mới tại B.':'Chọn một A và một B. Trống là khoảng từ mặt nước đến cầu.';
 return `<section class="hc-map">${water(null,s,move,blocked,id,q.change)}${cells}</section>
 <section class="hc-pad"><h2 tabindex="-1">${label}</h2>
 ${done?'':`<strong>Ghe cần sâu từ ${q.need[0]} dm · Trống từ ${q.need[1]} dm</strong>`}
 <p tabindex="-1" role="status">${note||(done?'Số mới khi về · '+total()+'/4 cờ':hint)}</p>
 ${done?'<div>'+btn('replay','Đổi con nước')+btn('next','Chuyến tiếp')+'</div>':
 (home?'<div>'+gauges.map((g,i)=>btn('g'+i,'B · '+g+' '+(s.digits[i]||'…')+' dm',pressed(s.active===i))).join('')+'</div>'+
 '<div class="hc-nums">'+[1,2,3,4,5,6,7,8,9,0].map(i=>btn(i,i)).join('')+'</div>':'')+
 '<div>'+(home?btn('erase','Gỡ số cuối'):btn('hint','Xem gợi ý'))+btn('sail',home?'Về nhà':'Giao hàng')+'</div>'}
 </section>`;
}
export function openChart(port,audio,refresh){
 const box=document.createElement('dialog');
 box.className='hc';box.setAttribute('aria-label','Hải đồ con nước');
 document.body.append(box);
 let id=null,s,q,raw,note='',blocked;
 function load(i){
  id=i;raw=read(id);s=restore(id,raw);q=trip(id,s.round);
 }
 function draw(focus,arrived=false){
  const hub=id===null;
  const move=arrived&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('low-motion');
  box.dataset.stage=hub?'map':s.leg;
  box.innerHTML=`<header>${hub?btn('exit','‹ Chợ nổi'):btn('map','‹ Hải đồ')}
   <b>${hub?'Hải đồ':q.name}</b>${hub?btn('locks','Cống nước '+marks()+'/8'):''}<span>★ ${total()}/4</span></header>
   ${temp.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="hc-body">${hub?directory():voyage(q,s,note,blocked,move,id)}</div>`;
  (box.querySelector(note?'[role=status]':focus?'[data-chart="'+focus+'"]':'h2')||box.querySelector('h2')).focus({preventScroll:true});
 }
 function handle(k){
  note='';blocked=null;
  if(k==='mural'){openMural(audio,()=>draw(k));return;}
  if(k==='shadow'){openShadow(audio,()=>draw(k));return;}
  if(k==='lion'){openLion(audio,()=>draw(k));return;}
  if(k==='flume'){openFlume(audio,()=>draw('flume'));return;}
  if(k==='locks'){openLocks(audio,()=>draw('locks'));return;}
  if(k==='exit'){box.close();return;}
  if(k==='map'){const key='trip'+id;id=null;draw(key);return;}
  if(k.startsWith('visit')){
   ports[+k.at(-1)][3](port,audio,()=>draw(k),'Hải đồ');return;
  }
  if(k.startsWith('trip')||k==='next'){
   load(k==='next'?(id+1)%deliveries.length:+k.at(-1));draw();return;
  }
  if(read(id)!==raw){load(id);note='Thẻ khác vừa đổi chuyến. Đã mở bản mới.';draw();return;}
  let arrived=false;
  if(k==='replay'){s=start((s.round+1)%12);q=trip(id,s.round);}
  else if(k==='hint')note='Chọn nơi cả hai số đều bằng hoặc lớn hơn mức ghe cần.';
  else if(k.startsWith('dock')){
   const i=+k.at(-1),r=i>>1;
   if(r===1&&s.route[r]!==i%2){s.digits=['',''];s.active=0;}
   s.route[r]=i%2;
  }else if(k==='g0'||k==='g1')s.active=+k[1];
  else if(k==='erase')s.digits[s.active]=s.digits[s.active].slice(0,-1);
  else if(/^\d$/.test(k)){
   if(s.digits[s.active].length<2)s.digits[s.active]+=k;
  }else if(k==='sail'){
   const result=sail(q,s);
   if(result.row!==undefined){
    blocked=result.row;audio.feedback('wrong');
    const corner=blocked?'B':'A';
    note=result.problem===-2?'Chọn thêm một cửa '+corner+'.':
     corner+(result.problem?' · Vướng cầu!':' · Mắc cạn!')+(s.leg?' Nước lên thì sâu hơn nhưng ít chỗ dưới cầu. Nước rút thì ngược lại.':' So lại số '+(result.problem?'Trống.':'Sâu.'));
   }else if(result.gauge!==undefined){
    const depth=result.gauge===0;audio.feedback('wrong');
    note='B · '+(depth?'Sâu':'Trống')+' cần '+(depth===(q.change>0)?'cộng ':'trừ ')+Math.abs(q.change)+' dm so với lúc đi.';
   }else{
    arrived=true;
    if(s.leg===2)write('flag'+id,'1');
    audio.feedback(s.leg===2?'festival':'cheer');
   }
  }
  raw=JSON.stringify(s);write(id,raw);
  draw(arrived?null:k,arrived);
 }
 box.onclick=e=>{const k=e.target.closest('button')?.dataset.chart;if(k)handle(k);};
 box.onkeydown=e=>{
  if(id===null||s.leg!==1||e.altKey||e.metaKey||e.ctrlKey)return;
  if(/^\d$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();handle(e.key==='Backspace'?'erase':e.key);
   box.querySelector('[data-chart=sail]').focus();
  }
 };
 box.onclose=()=>{box.remove();refresh();};
 box.showModal();draw();
}
export {total as chartCount};

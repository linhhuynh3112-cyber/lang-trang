import {preferences} from './preferences.js';
import {soundButton,toggleChimes,motes} from './festival-art.js';
import {flightMath} from './kite-lessons.js';
import {field,measure,reel,costs,predictions,balance,succeeds,restore} from './kite-route.js';
import {sail,sky,course} from './kite-fair-art.js';

const fields=flightMath.fields;
const local=new Map();
const read=k=>local.get(k)??preferences.getItem('lang-dieu-v1-'+k);
function put(k,v){
 const key='lang-dieu-v1-'+k;
 preferences.setItem(key,v);
 if(preferences.getItem(key)===v)local.delete(k);
 else local.set(k,v);
}
const has=i=>read('prize'+i)==='1';
const count=()=>fields.filter((_,i)=>has(i)).length;
const btn=(id,name,cls='')=>`<button type="button" class="${cls}" data-kd="${id}">${name}</button>`;
export function kiteEntry(home){
 const n=count(),skin=fields.findLastIndex((_,i)=>has(i));
 return `<button class="${home?'fair-play kd-home':'kd-invite'}" data-act="kiteFair">${sail(Math.max(0,skin))}<span>Hội diều${n?' '+n+'/4':''}</span></button>`;
}
export function openKites(audio,scene){
 if(document.querySelector('dialog.kd'))return;
 const el=document.createElement('dialog');
 el.className='kd';el.setAttribute('aria-label','Hội diều bốn gió');
 document.body.append(el);
 const paused=scene?.paused,events=scene?.eventsPaused;
 if(scene){scene.paused=true;scene.eventsPaused=true;}
 const find=q=>el.querySelector(q);
 const focus=q=>find(q)?.focus({preventScroll:true});
 let i,t,stars=false,atlas=false,snapshot,report,guess,notice='';
 const id=()=> (stars?'star':'run')+i;
 function persist(){
  snapshot=JSON.stringify(t);put(id(),snapshot);put('resume',String(i+(stars?4:0)));
 }
 function load(index,bonus=false,replay=false){
  i=index;stars=bonus;atlas=false;
  snapshot=read(id());
  t=restore(snapshot,i,stars)??{path:0,round:0,previous:null,passed:0,won:false};
  if(replay&&t.won)t={path:0,previous:null,round:(t.round+1)%10000,passed:0,won:false};
  persist();
  report=null;guess=undefined;notice='';
  render();
 }
 function frame(content){
  el.dataset.sky=i;
  el.style.setProperty('--land','url(./assets/'+['thung-lung','field-garden','voxel-valley','hoi/night'][i]+'.webp)');
  el.innerHTML=`<div class="kd-decor">${sky}<div class="kd-orb"></div><i class="kd-cloud"></i><i class="kd-cloud far"></i>${motes(15)}</div>
   <header><button data-kd="leave" aria-label="Rời hội diều">×</button>
   ${atlas?btn('back','Bay tiếp'):btn('map','Bốn miền')}
   <span>${count()}/4 diều</span>${soundButton(audio)}</header>
   ${content}${local.size?'<small>Máy chưa lưu được. Giữ thẻ này mở nhé.</small>':''}`;
 }
 function map(hunt=false){
  atlas=true;
  frame(`<section class="kd-map"><h2 tabindex="-1">${hunt?'Săn sao · Chọn miền':count()===4?'Đàn diều về hội!':'Hội diều bốn gió'}</h2>
   <p>${hunt?'Thả hết dây. Tính tổng số mét tại từng cổng.':'Bay qua ba cổng. Sửa đường khi gió đổi để nhận diều.'}</p>
   <div>${fields.map((s,j)=>btn((hunt?'hunt':'field')+j,sail(j)+'<strong>'+s.name+'</strong><br>'+(hunt?(read('spark'+j)==='1'?'Đường mới':'Bắt đầu'):has(j)?'✓ '+s.prize:'Đón gió')+(read('spark'+j)==='1'?' ★':''))).join('')}</div>
   ${hunt?btn('map','Trở về hội diều','kd-go'):btn('stars','★ Săn sao · Dùng hết dây','kd-go')}
   <p>Chọn đường vừa đủ dây để thắp sao ở từng miền.</p></section>`);
  focus('h2');
 }
 function render(keep,animate=false){
  const s=fields[i],wind=t.previous!==null;
  const run=field(i,t.round,t.previous,stars);
  const legs=costs(run.pairs,t.path);
  if(t.won||t.passed)report=measure(run,t.path);
  const {html,end}=course(run,t.path,report);
  const exact=stars&&measure(run,t.path).rest===0;
  const pilot=exact&&!t.won&&report;
  const wheel=pilot?reel(run,t.path,t.passed):null;
  const sum=legs.join(' + '),total=legs.reduce((a,b)=>a+b,0);
  let msg=notice||(stars?'Tìm đường vừa đủ, không để dư dây.':wind?'Gió đổi! So lại cặp cổng có dấu ↝.':'Chạm cổng để đổi đường. Dự đoán rồi thả.');
  if(report&&!notice){
   const {rest,stop}=report;
   msg=(!stars&&guess!==rest?'Tính lại nhé. ':!stars&&stop>=0?'Đoán đúng! Chọn đường ngắn hơn. ':'')+(stop>=0?'Dừng ở chặng '+(stop+1)+'. ':stars&&rest?'Cần dùng hết dây. ':'')+
    sum+' = '+total+' m. '+balance(rest)+'.';
  }
  if(pilot&&!notice)msg='Đã thả '+wheel.start+' m. Qua cổng '+(t.passed+1)+', tổng dây đã thả là bao nhiêu?';
  const reward=stars?'★ Sao '+s.name:wind?'Diều '+s.prize:'Đã tới đích!';
  const next=fields.findIndex((_,j)=>stars?read('spark'+j)!=='1':!has(j));
  const forward=!stars&&!wind?btn('wind','Đón gió đổi','kd-go'):next<0?btn('collection','Xem hội','kd-go'):btn('next'+next,'Miền tiếp','kd-go');
  frame(`<section class="kd-game"><div class="kd-goal">
   <small>${s.name} · ${stars?'★ Săn sao':wind?'Gió đổi · 2/2':'Đón gió · 1/2'}</small>
   <h2 tabindex="-1">${s.friend} · Cuộn dây ${run.spool} m</h2>
   <p>${stars?'Qua ba cổng, không dư một mét!':s.task}</p></div>
   <div class="kd-course">${html}<div class="kd-reel">${stars?'★ '.repeat(t.passed)+'☆ '.repeat(3-t.passed):'◉ '+run.spool+' m'}</div><div class="kd-flier">${sail(i)}</div></div>
   <div class="kd-pad">
   ${t.won?`<h3 tabindex="-1">${reward}</h3><p>${sum} = ${total} m · ${balance(report.rest)}</p>
    <p>${stars?'Một ngôi sao sáng trên bản đồ!':wind?s.end:'Gió sắp đổi. Giữ đường vừa bay nhé!'}</p>
    <div class="kd-actions">${btn('again','Đổi đường')}${forward}</div>`:
    `<strong>(${sum}) m · Dây ${run.spool} m</strong>
    <p role="status" tabindex="-1">${msg}</p>
    ${pilot?`<div class="kd-picks">${wheel.choices.map(v=>btn('reel'+v,v+' m')).join('')}</div>`:stars?'':`<div class="kd-picks" aria-label="Dự đoán dây">${predictions(run).map(v=>`<button aria-pressed="${guess===v}" data-guess="${v}">${balance(v)}</button>`).join('')}</div>`}
    <div class="kd-actions">${btn('hint','Gợi ý')}${pilot?btn('reset','Chọn lại'):btn('send','Thả diều','kd-go')}</div>`}
   </div></section>`);
  if(t.won||pilot)el.querySelectorAll('[data-gate]').forEach(b=>b.disabled=true);
  const bird=find('.kd-flier');
  const coords=pilot?end.slice(0,t.passed+1):report?end:[[6,54]];
  const frames=coords.map(([x,y])=>({left:x+'%',top:y+'%'}));
  if(report?.stop===-1&&!pilot)frames.push({left:'93%',top:'13%'});
  if(stars&&t.passed)frames.splice(0,t.passed-1);
  if(pilot||report?.stop>=0)bird.classList.add('kd-stopped');
  Object.assign(bird.style,frames.at(-1));
  if(animate&&frames.length>1&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!el.closest('.low-motion')){
   bird.animate(frames,{duration:1150,easing:'ease-in-out'});
  }
  focus(keep||(t.won?'h3':report||notice?'[role=status]':'h2'));
 }
 el.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||!el.contains(b))return;
  const {kd,gate,guess:value,act}=b.dataset;
  if(kd==='leave'){el.close();return;}
  if(act==='chimes'){toggleChimes(audio);b.outerHTML=soundButton(audio);focus('[data-act=chimes]');return;}
  if(kd==='map'||kd==='collection'){map();return;}
  if(kd==='back'){load(i,stars);return;}
  if(kd==='stars'){map(true);return;}
  if(kd?.startsWith('hunt')){load(Number(kd.at(-1)),true,true);return;}
  if(kd?.startsWith('field')){load(Number(kd.at(-1)));return;}
  if(read(id())!==snapshot){
   load(i,stars);
   const status=find('[role=status]');
   if(status)status.textContent='Đã cập nhật đường bay từ thẻ khác. Kiểm tra lại nhé.';
   return;
  }
  if(t.won){
   if(kd==='again')load(i,stars,true);
   if(kd==='wind'){t.previous=t.path;t.won=false;persist();report=null;guess=undefined;render();}
   if(kd?.startsWith('next'))load(Number(kd.at(-1)),stars);
   return;
  }
  notice='';report=null;
  if(kd?.startsWith('reel')){
   const run=field(i,t.round,null,true);
   const wheel=reel(run,t.path,t.passed);
   const n=Number(kd.slice(4));
   report=measure(run,t.path);
   if(wheel.target!==n){
    notice='Vạch '+n+' m '+(n>wheel.target?'quá xa.':'chưa tới.')+' Cộng '+wheel.start+' m với '+report.legs[t.passed]+' m nhé.';
    audio.feedback('wood');render();return;
   }
   t.passed++;
   t.won=t.passed===3;
   if(t.won)put('spark'+i,'1');
   audio.feedback(t.won?'festival':'cheer');persist();render(null,true);
  }else if(kd==='reset'){
   t.passed=0;persist();render();
  }else if(gate!==undefined){
   const j=Math.floor(Number(gate)/2);
   t.path=(t.path&~(1<<j))|((Number(gate)%2)<<j);
   guess=undefined;persist();audio.feedback('wood');render('[data-gate="'+gate+'"]');
  }else if(value!==undefined){
   guess=Number(value);notice='Dự đoán · '+balance(guess)+'. Bấm Thả diều để thử.';
   render('[data-guess="'+value+'"]');
  }else if(kd==='hint'){
   const run=field(i,t.round,t.previous,stars);
   if(stars&&measure(run,t.path).rest===0){
    report=measure(run,t.path);
    notice='Cộng số mét đã thả với số trên cổng '+(t.passed+1)+'. Đừng tính riêng đoạn mới.';render();return;
   }
   const [a,d]=costs(run.pairs,t.path);
   notice='Hai chặng đầu dùng '+a+' + '+d+' = '+(a+d)+' m. Cộng chặng cuối rồi so với cuộn dây.';
   render();
  }else if(kd==='send'){
   if(!stars&&guess===undefined){notice='Dự đoán dây còn hay thiếu bao nhiêu mét nhé.';render();return;}
   const run=field(i,t.round,t.previous,stars);
   report=measure(run,t.path);
   if(stars&&report.rest===0){audio.feedback('cheer');render();return;}
   t.won=succeeds(run,report.rest,guess);
   if(t.won){
    if(t.previous!==null)put('prize'+i,'1');
    persist();
   }
   audio.feedback(t.won?'festival':'wood');render(null,true);
  }
 };
 el.onclose=()=>{
  el.remove();
  if(scene){scene.paused=paused;scene.eventsPaused=events;}
  const entry=document.querySelector('[data-act=kiteFair]');
  if(entry){entry.outerHTML=kiteEntry(!scene);document.querySelector('[data-act=kiteFair]').focus({preventScroll:true});}
  const chime=document.querySelector('.sky [data-act=chimes]');
  if(chime)chime.outerHTML=soundButton(audio);
  audio.sync();
 };
 el.showModal();
 const start=Number(read('resume'));
 if(Number.isInteger(start)&&start>=0&&start<8)load(start%4,start>=4);
 else load(0);
}
export {count as kiteCount};

import {ruler} from './ruler.js';
import {fishRun} from './fish-run.js';
import {routes,voyage,canFinish} from './voyage.js';
import {item,motes,skiff,soundButton,toggleChimes} from './festival-art.js';
import {preferences} from './preferences.js';
import {icon} from './icons.js';
import {toggleFullscreen,syncFullscreen} from './fullscreen.js';

const key=i=>'lang-hoi-den-v1-'+i;
const session=new Set();
const lit=i=>session.has(i)||preferences.getItem(key(i))==='1';
export const litCount=()=>routes.filter((_,i)=>lit(i)).length;
const button=(act,label,cls='river-btn',more='')=>`<button type="button" class="${cls}" data-go="${act}" ${more}>${label}</button>`;
const coords=[[14,23],[50,15],[86,23],[25,66],[53,62],[79,71]];
const medals=[8,7,6,5];
const burst=()=>'<div aria-hidden="true" class="shower">'+Array.from({length:44},(_,i)=>
 `<i style="--x:${Math.cos(i*2.4)*(18+i%16)}vmin;--y:${Math.sin(i*2.4)*(18+i%16)}vmin;animation-delay:${.03*(i%7)}s;background:hsl(${i*37} 94% 68%)"></i>`).join('')+'</div>';
let resume=null;
const trips=new Map();
export function openFestival(audio,scene){
 if(document.querySelector('dialog.river'))return;
 const modal=document.createElement('dialog');
 modal.className='river';
 modal.setAttribute('aria-label','Hội đèn trăng');
 document.body.append(modal);
 const wasPaused=scene?.paused,events=scene?.eventsPaused;
 if(scene){scene.paused=true;scene.eventsPaused=true;}
 const first=routes.findIndex((_,i)=>!lit(i));
 let run=resume||voyage(first<0?0:first);
 let stage=run.stage||0,chosen=run.chosen||[],notice='',solved=!!run.solved,wrong=run.wrong||[],hint=false;

 let stopRace;
 const sound=audio.feedback;
 const find=s=>modal.querySelector(s);
 const active=()=>chosen.map(i=>run.numbers[i]);
 const sum=()=>active().reduce((a,b)=>a+b,0);
 const focus=s=>find(s)?.focus({preventScroll:true});
 function head(){
  const dots=routes.map(([name],i)=>button('route'+i,item(medals[i])+`<span>${lit(i)?'✓ ':''}${name}</span>`,'route',`aria-pressed="${run.i===i}" aria-label="${name}${lit(i)?', đã thắp':''}"`)).join('');
  return `<header>${button('leave',icon('close'),'fair-round','aria-label="Rời hội đèn"')}
    <nav aria-label="Chọn bến">${dots}</nav>${soundButton(audio)}
    ${button('screen',icon('fullscreen'),'fair-round','aria-label="Toàn màn hình" data-act="fullscreen"')}</header>`;
 }
 function render(){
  stopRace?.();stopRace=null;
  const {i,count,goal,gap,offset,q,answers,numbers}=run;
  const [name,,story]=routes[i];
  const caption=stage<3?`<small>Bến ${name} · Thử thách ${stage+1}/3</small>`:'';
  let body='';
  if(stage===0){
   body=`<section class="river-goal">${caption}
    <h2 tabindex="-1">Gom ${count} bông sen có tổng bằng <b>${goal}</b></h2>
    <p>${story}</p></section>
    <div class="water">${numbers.map((n,k)=>button('lotus'+k,item(8)+'<b>'+n+'</b>','lotus',`aria-label="Sen ${n}" style="left:${coords[k][0]}%;top:${coords[k][1]}%;--lag:-${k*.41}s"`)).join('')}
    ${skiff}</div>
    <footer><div class="sum"></div><p role="status"></p><div class="oars">
    ${button('hint','Gợi ý','river-btn blue')}
    ${button('undo','Bỏ sen','river-btn blue')}
    ${button('next','Cập bến')}
    ${button('race',item(7)+'Đua thuyền','river-btn race-launch')}</div></footer>`;
  }else if(stage===1){
   body=`<section class="river-card">${caption}<h2 tabindex="-1">Sửa giá đèn cho Mực</h2>
   <p>Hai đầu thanh gỗ chưa chạm nhau. Đọc hai vạch đỏ để chọn miếng chêm vừa khít.</p>
   <div class="scale">${ruler(gap,offset)}</div>
   <div class="answer-row">${[1,2,3,4,5].map(n=>button('cm'+n,n+' cm','river-choice')).join('')}</div>
   <p role="status"></p><div class="oars">${button('shift','Dịch thước','river-btn blue')}
   ${button('hint','Gợi ý','river-btn blue')}
   ${button('next','Qua cầu')}</div></section>`;
  }else if(stage===2){
   body=`<section class="river-card">${caption}<h2 tabindex="-1">Lời nhắn của Cá Chép</h2>
   <div class="question-skill">${item(7)}<b>${q.subject} · ${q.skill}</b></div><p class="prompt">${q.prompt}</p>
   <div class="river-answers">${answers.map((a,j)=>button('answer'+j,'<b>'+'ABC'[j]+'</b> '+a,'river-choice')).join('')}</div>
   <p role="status"></p><div class="oars">${button('hint','Xem cách làm','river-btn blue')}
   ${button('next','Thắp đèn')}</div></section>`;
  }else{
   const total=litCount();
   body=`<section class="river-win">${burst()}<div class="trophy">${item(medals[i])}</div>
   <h2 tabindex="-1">${total===4?'Cả làng mở hội!':'Đèn '+name+' sáng rồi!'}</h2>
   <p>${total===4?'Cả bốn ngọn đèn đã sáng. Trâu Trắng đưa đàn đom đóm về nhà!':`Đã thắp ${total}/4 đèn. Về sân làng xem đèn hoặc ghé bến tiếp theo nhé!`}</p>
   <div class="lights">${routes.map((r,k)=>`<div class="${lit(k)?'lit':''}">${item(5)}${r[0]}</div>`).join('')}</div>
   <div class="oars">${button('leave',scene?'Về làng':'Màn hình chính','river-btn blue')}
   ${button('continue',total===4?'Đi chuyến mới':'Bến tiếp theo')}</div></section>`;
  }
  modal.innerHTML=motes(18)+head()+'<div class="river-body stage-'+stage+'">'+body+'</div>';
  modal.scrollTop=0;focus('h2');syncFullscreen();refresh();
 }
 function refresh(){
  if(stage===3)return;
  const {count,numbers,goal,gap,offset,q,answers}=run;
  const msg=find('[role=status]');
  if(stage===0){
   const total=sum(),left=count-chosen.length;
   solved=left===0&&total===goal;
   const rest=numbers.filter((n,i)=>!chosen.includes(i));
   let advice='Chạm vào sen để Trâu Trắng chèo thuyền đến lấy.';
   if(solved)advice='Vừa đủ rồi! Cập bến để giúp Mực nhé.';
   else if(!left)advice=`${total>goal?'Thừa':'Thiếu'} ${Math.abs(total-goal)}. Chạm lại một bông để đổi.`;
   else if(chosen.length)advice=canFinish(rest,left,goal-total)?`Còn ${left} bông. Cần thêm ${goal-total} nữa.`:'Chưa ghép được tổng này. Em đổi một bông nhé!';
   if(hint&&!solved){
    const next=left>0&&rest.find(x=>canFinish(rest.filter(y=>y!==x),left-1,goal-total-x));
    advice=next?(left===1?`Tính ${goal} − ${total} để tìm bông cuối.`:`Thử lấy bông ${next}. Sau đó tính ${goal} − ${total+next}.`):'Bỏ một bông rồi thử ghép lại nhé.';
   }
   find('.sum').textContent=Array.from({length:count},(_,i)=>active()[i]??'?').join(' + ')+' = '+(left?goal:total);
   find('[data-go=undo]').hidden=!chosen.length;
   find('[data-go=race]').hidden=!!chosen.length;
   modal.querySelectorAll('.lotus').forEach((el,k)=>el.setAttribute('aria-pressed',String(chosen.includes(k))));
   const [x,y]=coords[chosen.at(-1)]||[48,87];
   const boat=find('.skiff');
   boat.style.left=(x+(x>50?-12:12)*(chosen.length?1:0))+'%';
   boat.style.top=(y+(chosen.length?14:0))+'%';
   msg.textContent=notice||advice;
  }else{
   const measure=stage===1;
   const start=offset+2,end=start+gap;
   const answer=measure?gap:answers.indexOf(q.answer);
   modal.querySelectorAll('.river-choice').forEach((el,k)=>{
    const n=measure?k+1:k;
    el.classList.toggle('miss',wrong.includes(n));
    el.classList.toggle('right',solved&&n===answer);
    el.setAttribute('aria-disabled',String(solved||wrong.includes(n)));
   });
   msg.textContent=solved?(measure?`Khít rồi! ${end} − ${start} = ${gap} cm.`:'Đúng rồi! '+q.explanation):
    hint?(measure?`Lấy số ở mép phải trừ số ở mép trái. Tính ${end} − ${start}.`:q.explanation):notice;
   if(measure){
    find('[data-go=shift]').disabled=solved;
    if(solved) find('.measure').insertAdjacentHTML('beforeend',
     `<rect x="91" y="38" width="${gap*34}" height="33" rx="3" fill="#149276" stroke="#005744" stroke-width="3"/>
      <text x="${91+gap*17}" y="61" text-anchor="middle" fill="white" font-size="18" font-weight="bold">${gap} cm</text>`);
   }
  }
  msg.classList.toggle('success',solved);
  find('[data-go=next]').hidden=!solved;
  find('[data-go=hint]').hidden=solved;
  if(solved&&stage!==0)focus('[data-go=next]');
 }
 function change(s){
  stage=s;solved=false;notice='';hint=false;chosen=[];wrong=[];render();
 }
 function saveTrip(){
  if(stage===3){trips.delete(run.i);return null;}
  const draft={...run,stage,chosen,solved,wrong};
  trips.set(run.i,draft);
  return draft;
 }
 function start(i){
  saveTrip();
  const held=trips.get(i);
  if(!held){run=voyage(i,run.q.id);change(0);return;}
  run=held;stage=held.stage;chosen=held.chosen;solved=held.solved;wrong=held.wrong;
  notice='';hint=false;render();
 }
 modal.addEventListener('close',()=>{
  stopRace?.();

  resume=saveTrip();
  modal.remove();
  const chime=document.querySelector('.sky [data-act=chimes]');
  if(chime)chime.outerHTML=soundButton(audio);
  if(scene){scene.riverLights=litCount();scene.eventsPaused=events;scene.paused=wasPaused;}
  audio.sync();
 });
 modal.onclick=e=>{
  const el=e.target.closest('button');if(!el||el.getAttribute('aria-disabled')==='true')return;
  const act=el.dataset.go;
  if(el.dataset.act==='chimes'){toggleChimes(audio);el.outerHTML=soundButton(audio);focus('[data-act=chimes]');return;}
  if(!act)return;
  if(act==='race'){
   stopRace=fishRun(find('.river-body'),sound,render);
   return;
  }
  if(act==='screen'){toggleFullscreen();return;}
  if(act==='leave'){modal.close();return;}
  const value=Number(act.at(-1));
  if(act.startsWith('route')){
   if(value!==run.i||stage===3)start(value);else if(stopRace)render();
   return;
  }
  if(act==='continue'){
   const other=routes.findIndex((_,k)=>!lit(k));start(other<0?(run.i+1)%4:other);return;
  }
  if(act==='next'&&solved){
   if(stage===2){
    session.add(run.i);preferences.setItem(key(run.i),'1');sound('festival');
   }else sound('cheer');
   change(stage+1);return;
  }
  notice='';hint=act==='hint';
  if(act==='undo'&&chosen.length)chosen.pop();
  if(act.startsWith('lotus')){
   if(chosen.includes(value))chosen=chosen.filter(n=>n!==value);
   else if(chosen.length<run.count)chosen.push(value);
   else notice='Thuyền đầy rồi. Chạm một bông đã lấy để trả lại.';
   sound(sum()===run.goal&&chosen.length===run.count?'festival':'soup');
  }
  if(act==='shift'){
   run.offset=run.offset%3+1;wrong=[];find('.scale').innerHTML=ruler(run.gap,run.offset);
   notice='Thước đã dịch. Khoảng cách giữa hai mép vẫn như cũ.';sound('wood');
  }
  if(act.startsWith('cm')||act.startsWith('answer')){
   solved=stage===1?value===run.gap:run.answers[value]===run.q.answer;
   if(!solved){
    wrong.push(value);
    notice=stage===1?(value<run.gap?'Miếng này còn ngắn.':'Miếng này dài quá.')+' Hãy đếm khoảng giữa hai vạch đỏ.':'Chưa đúng. Đọc lại lời nhắn hoặc xem cách làm nhé.';
    hint=wrong.length>=2;
   }
   sound(solved?'good':'oops');
  }
  refresh();
 };
 modal.onkeydown=e=>{
  if(stopRace||stage!==0||!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  e.preventDefault();
  const flowers=[...modal.querySelectorAll('.lotus')],idx=flowers.indexOf(document.activeElement);
  flowers[idx<0?0:(idx+6+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-3,ArrowDown:3})[e.key])%6].focus();
 };
 modal.showModal();render();
}

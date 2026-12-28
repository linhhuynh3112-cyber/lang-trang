import {crossing,count} from './tre.js';
import {regatta,collection,stageLights} from "./twin.js";
import {flock,featherCount} from "./lac.js";
import {parade,seals} from './ruoc.js';
import {preferences} from './preferences.js';
import {program,acts,shows,gifts,rounds} from './tempo-grade4.js';
import {plan,restore,duration,fresh,advance} from './tempo-game.js';
import {theatre} from './tempo-art.js';

const prefix='lang-nhac-hoi-v1-',memory=new Map();
const read=i=>memory.get(i)??preferences.getItem(prefix+i);
const stars=()=>shows.map((_,i)=>restore(i,read(i)).badge);
const button=(k,label,on)=>`<button data-nh="${k}"${on===undefined?'':' aria-pressed="'+on+'"'}>${label}</button>`;
const row=(a,b)=>'<div>'+a+b+'</div>';
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
const status=t=>'<p tabindex="-1" role="status">'+t+'</p>';
const keypad='<div class="nh-keys">'+[1,2,3,4,5,6,7,8,9,0].map(i=>button('n'+i,i)).join('')+'</div>';

function panel(id,q,s,slot,note){
 if(id===null)return title('Nhạc trưởng hội làng')+status('Mầm cần em xếp hai tiết mục nối liền nhau. Chọn sân diễn nhé!')+
  '<div>'+stars().map((v,i)=>button('g'+i,shows[i]+(v?' ★':''))).join('')+'</div>'+row(button('lac','Cánh Lạc · '+featherCount()+'/4'),button('twin','Đôi thuyền · '+collection()))+row(button('tre','Cầu tre chở quà · '+count()),button('ruoc','Rước rồng · '+seals()+'/4'));
 const act=i=>acts[q.players[i]];
 if(s.lead===null)return title('Ai sẽ mở màn?')+status('Người còn lại diễn ngay sau đó.')+
  row(...q.players.map((_,k)=>button('l'+k,act(k)+' · '+duration(q.lengths[k]))));
 const {first,second,end}=plan(q,s);
 if(s.step===3)return title('Huy hiệu · '+gifts[id])+status(act(s.lead)+' → Hoa đăng → '+act(1-s.lead)+'. Cả buổi '+duration(end)+'.')+
  '<input type="range" aria-label="Xem tới giây" min="0" max="'+end+'" value="'+end+'">'+
  row(button('play','Xem nhanh'),button('swap','Đảo vai'))+button('again','Lịch mới')+button('lac','Gọi chim Lạc');
 const labels=s.step===2?['Phút','Giây lẻ']:['Bạn sau vào','Hạ màn'];
 const box=i=>button('b'+i,labels[i]+' · '+(s.values[i]||'…')+(s.step===2?'':' s'),slot===i);
 const prompt=[
  act(s.lead)+' '+duration(first)+', '+act(1-s.lead)+' '+duration(second)+'.',
  'Thêm '+q.extra+' giây hoa đăng giữa hai màn. Dời cả hai mốc!',
  'Cả buổi '+end+' giây là mấy phút, mấy giây?'
 ][s.step];
 return title(prompt)+status(note||['Từ giây 0, đặt hai mốc bằng giây. 1 phút = 60 giây.',
  'Lịch cũ · '+first+' và '+(first+second)+' giây. Nhập lại từng mốc.',
  'Mỗi vòng kim dài 60 giây. Ghi số giây lẻ dưới 60.'][s.step])+
  row(box(0),box(1))+keypad+row(button('del','Xóa số cuối'),button('test',['Tập thử','Thử lịch mới','Khai hội'][s.step]));
}

// Dải trên là thời gian diễn thật, dải dưới là giờ vào và cờ hạ màn do trẻ đặt.
function strip(q,s,t){
 const {first,second,change,end}=plan(q,s);
 const cue=s.step>=2?change:Number(s.values[0]),stop=s.step>=2?end:Number(s.values[1]);
 const scale=Math.max(end,cue+second,stop);
 const pct=n=>100*n/scale+'%';
 const part=(x,w,c)=>`<i style="left:${pct(x)};width:${pct(w)};background:${c}"></i>`;
 return `<div class="nh-track" aria-hidden="true">
 <div>${part(0,first,'#ffb634')}${part(first,change-first,'#ff7390')}</div>
 <div>${s.values[0]||s.step>=2?part(cue,second,'#70e7cd'):''}</div>
 ${s.values[1]||s.step>=2?'<b style="left:'+pct(stop)+'"></b>':''}
 <em style="left:${pct(t)}"></em></div>`;
}
export function conduct(audio,back,initial=null){
 const el=document.createElement('dialog');
 el.className='mt nh';el.setAttribute('aria-label','Nhạc trưởng hội làng');document.body.append(el);
 let id,q,s,raw,note='',slot,replace,timer,previous;
 function load(i){
  id=i;raw=i===null?null:read(i);s=restore(i??0,raw);q=program(i??0,s.round);
  slot=s.values[0]&&!s.values[1]?1:0;replace=true;
 }
 function stage(t,moveOnly=false){
  const chosen=s.lead!==null;
  let active=[0,1],caption=id===null?'Bốn đêm trên sông':'Chọn vai mở màn',bar='';
  if(chosen){
   const {first,change,end}=plan(q,s);
   const cue=s.step>=2?change:Number(s.values[0]);
   const later=1-s.lead;
   if(s.step===3){
    active=t<first?[s.lead]:t<change?[2]:t<end?[later]:[0,1];
    caption=t===end?'Cả đoàn chào khán giả':active[0]===2?'Hoa đăng':acts[q.players[active[0]]];
   }else if(s.step===2){
    active=[0,1];caption='Giờ hạ màn';
   }else{
    active=[s.lead];caption=acts[q.players[s.lead]];
    if(slot===1&&s.values[1]){
     active=t<first?[s.lead]:t<change?[2]:t<end?[later]:t===end?[0,1]:[];
     caption=t<end?'Hạ màn sớm':t>end?'Hạ màn muộn':'Hạ màn đúng lúc';
    }else if(s.values[0]){
     active=cue<change?[cue<first?s.lead:2,later]:cue>change?[]:[later];
     caption=cue<change?'Chồng màn':cue>change?'Trống sân':acts[q.players[later]];
    }
   }
   caption=t+' giây · '+caption;
   if(moveOnly){
    el.querySelector('.nh-hand').setAttribute('transform','rotate('+t%60*6+')');
    el.querySelector('.nh-track em').style.left=100*t/end+'%';
    el.querySelector('strong').textContent=caption;
    return;
   }
   bar=strip(q,s,t);
  }
  el.querySelector('.mt-hill').innerHTML=theatre(id??0,q.players,active,t)+bar+'<strong>'+caption+'</strong>';
 }
 function draw(focus){
  clearInterval(timer);
  el.innerHTML=`<header>${button('exit',initial===null?'‹ Chợ':'‹ Cứu hội')}
   ${id===null?'Sân hội':button('list',shows[id]+' ▾')}<span>★ ${stars().filter(Boolean).length}/4</span></header>
   ${memory.size?'<small>Chưa lưu được. Hãy giữ thẻ này mở.</small>':''}
   <div class="mt-body"><section class="mt-hill"></section><section class="mt-panel">${panel(id,q,s,slot,note)}</section></div>`;
  stage(s.step>=2?plan(q,s).end:Number(s.values[slot]||s.values[0]));
  if(id===null)el.querySelector('.mt-hill').insertAdjacentHTML('beforeend',stageLights());
  (note&&el.querySelector('[role=status]')||el.querySelector('[data-nh="'+focus+'"]')||el.querySelector('h2')).focus();
 }
 function seek(t,moveOnly=false){
  const slider=el.querySelector('input');
  slider.value=t;stage(t,moveOnly);
  slider.setAttribute('aria-valuetext',el.querySelector('strong').textContent);
 }
 function play(){
  const {first,change,end}=plan(q,s);
  clearInterval(timer);
  const reduce=document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches;
  const frames=reduce?[0,first,change,end]:Array.from({length:51},(_,i)=>Math.round(i*end/50));
  let section=-1;
  function tick(){
   const t=frames.shift(),part=t<first?0:t<change?1:t<end?2:3;
   if(section!==part)audio.feedback(part===3?'festival':'wood');
   seek(t,section===part);section=part;if(!frames.length)clearInterval(timer);
  }
  tick();timer=setInterval(tick,reduce?1000:100);
 }
 function act(k){
  note='';
  const n=Number(k.at(-1));
  if(k==='exit'){el.close();return;}
  if(k==='ruoc'){clearInterval(timer);parade(audio,()=>draw('ruoc'));return}
  if(k==='tre'){clearInterval(timer);crossing(audio,()=>draw('tre'));return}
  if(k==='twin'){clearInterval(timer);regatta(audio,()=>draw('twin'));return}
  if(k==='lac'){clearInterval(timer);flock(audio,()=>draw('lac'),id);return}
  if(k==='list'){const prev=id;load(null);draw('g'+prev);return;}
  if(k[0]==='g'){load(n);draw();return;}
  if(read(id)!==raw){
   load(id);draw();const p=el.querySelector('[role=status]');p.prepend('Thẻ khác đã đổi lịch. Đã mở lịch mới. ');p.focus();return;
  }
  if(k==='play'){play();return;}
  let focus=null;
  if(k==='again'||k==='swap'){
   const lead=1-s.lead;
   s=fresh(k==='again'?(s.round+1)%rounds:s.round,s.badge);
   q=program(id,s.round);if(k==='swap')s.lead=lead;slot=0;replace=true;
  }else if(k[0]==='l')s.lead=n;
  else if(k[0]==='b'){slot=n;replace=true;focus=k;}
  else if(k==='del'){s.values[slot]=s.values[slot].slice(0,-1);replace=false;focus=k;}
  else if(k[0]==='n'){
   const v=replace?'':s.values[slot];
   if(v.length===3)note='Ô đã đủ ba chữ số. Chọn lại ô để nhập từ đầu.';
   else s.values[slot]=String(Number(v+n));
   replace=false;focus=k;
  }else if(k==='test'){
   const error=advance(q,s);
   slot=error?.slot??0;replace=true;note=error?.text??'';
  }
  raw=JSON.stringify(s);preferences.setItem(prefix+id,raw);
  if(preferences.getItem(prefix+id)===raw)memory.delete(id);else memory.set(id,raw);
  audio.feedback(k==='test'?note?'wrong':'cheer':'wood');draw(focus);
  if(s.step===3)play();
 }
 el.oninput=e=>{clearInterval(timer);seek(Number(e.target.value));};
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.nh;
  if(!k||previous&&e.detail&&e.timeStamp-previous.timeStamp<350&&Math.hypot(e.clientX-previous.clientX,e.clientY-previous.clientY)<14)return;
  act(k);previous=e.detail&&k==='test'&&!note?e:null;
 };
 el.onkeydown=e=>{
  if(s.lead===null||s.step===3||e.altKey||e.ctrlKey||e.metaKey)return;
  const k=/^[0-9]$/.test(e.key)?'n'+e.key:e.key==='Backspace'?'del':null;
  if(k){e.preventDefault();act(k);}
 };
 el.onclose=()=>{clearInterval(timer);el.remove();back();};
 load(initial);el.showModal();draw();
}
export const tempoCount=()=>stars().filter(Boolean).length;

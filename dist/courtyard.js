import {conduct} from "./tempo.js";
import {preferences} from './preferences.js';
import {begin,restore,scene,ready,won,help,finish} from './courtyard-game.js';
import {jobs,shows} from './courtyard-grade4.js';
import {yardScene} from './courtyard-art.js';

const memory=new Map(),key=i=>'lang-cuu-hoi-1-'+i;
const read=i=>memory.get(i)??preferences.getItem(key(i));
const stars=()=>shows.map((_,i)=>restore(read(i)).star);
export const badges=()=>stars().filter(Boolean).length;
const btn=(k,t,on)=>`<button data-rs="${k}"${on===undefined?'':' aria-pressed="'+on+'"'}>${t}</button>`;
const title=t=>'<h2 tabindex="-1">'+t+'</h2>';
const row=t=>'<div>'+t+'</div>';
const status=t=>'<p tabindex="-1" role="status">'+t+'</p>';
const ask=['Vì sao?','Để làm gì?'];
const decks=[[0,2,3,1],[1,3,0,2],[2,0,1,3],[3,1,2,0]];

function panel(id,s,q,note,slot){
 const {pair,words,order,action}=q;
 const lead=jobs[pair[s.first]];
 if(id===null)return title('Đội cứu hội')+status('Mưa rồi! Chọn một hội để giúp hai bạn kịp giờ diễn.')+
  row(stars().map((ok,i)=>btn('go'+i,shows[i]+(ok?' ★':''))).join(''));
 if(won(s))return title(lead.end+'!')+status('Dấu đình · '+shows[id]+'. '+order.map(i=>words[i]+', '+action+'.').join(' '))+
  row(btn('again','Đổi cảnh')+btn('replay','Đổi người mở màn'))+btn('tempo','Chỉ huy buổi diễn');
 if(ready(s)){
  const box=i=>btn('b'+i,ask[i]+' '+(words[s.parts[i]]||'…'),slot===i);
  const deck=decks[(id+s.round+2)%4];
  return title('Kể hai câu · “…, '+action+'.”')+
   row(order.map(box).join(''))+status(note||'Chọn cụm cho ô “'+ask[slot]+'” rồi ghép với phần trên.')+
   row(deck.map(i=>btn('w'+i,words[i])).join(''))+btn('check','Mở hội');
 }
 if(s.at===null)return title(s.first===null?'Em sẽ giúp ai trước?':lead.who+' đã sẵn sàng!')+
  status(s.first===null?'Chạm một vật trên sân. Bạn được giúp trước sẽ mở màn.':'Chạm vật còn lại trên sân để giúp bạn kia.');
 const i=pair[s.at],job=jobs[i],step=s.stage[s.at];
 const items=step===1?[0,1,2,3]:pair.flatMap(n=>[2*n,2*n+1]);
 // Tách hai đáp án liên tiếp để một lần chạm đúp không tự giải bước kế.
 const base=id+s.at+s.round;
 const deck=[...decks[(base+step)%4]];
 const pos=deck.indexOf(step===1?i:2*s.at+step/2);
 const target=(decks[base%4].indexOf(2*s.at)+step)%4;
 [deck[pos],deck[target]]=[deck[target],deck[pos]];
 const label=n=>step===1?jobs[n].tool:jobs[Math.floor(n/2)][n%2?'aim':'why'];
 return title(['Vì sao '+job.who+' cần giúp?',job.who+' cần dùng gì?',job.work+' để làm gì?'][step])+
  status(note||[job.sign,job.why+', '+job.who+' nhờ em giúp.',job.effect][step])+
  row(deck.map(j=>btn('a'+items[j],label(items[j]))).join(''));
}

export function rescue(audio,back,initial){
 const el=document.createElement('dialog');
 el.className='mt rs';el.setAttribute('aria-label','Đội cứu hội');
 document.body.append(el);
 let id,s,raw,slot,note='',last;
 function load(i){
  id=i;raw=i===null?null:read(i);s=restore(raw);
  slot=scene(id??1,s).order.find(j=>s.parts[j]===null)??0;
 }
 function draw(focus){
  const q=scene(id??1,s),done=won(s);
  const spots=id===null||ready(s)?'':q.pair.map((i,k)=>{
   const label=jobs[i].who+' · '+jobs[i].name;
   return s.stage[k]===3?'<b>✓ '+label+'</b>':btn('s'+k,'<span>'+label+'</span>',s.at===k);
  }).join('');
  el.innerHTML=`<header>${btn('exit','‹ Đò')}${id===null?'Sân đình':btn('list',shows[id]+' ▾')}<span>★ ${badges()}/4</span></header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   <div class="mt-body"><section class="mt-hill">
    ${yardScene(q.pair,s,done)}
    <div class="rs-spots">${spots}</div></section>
    <section class="mt-panel">${panel(id,s,q,note.startsWith('Thẻ khác')?'':note,slot)}</section></div>`;
  if(note.startsWith('Thẻ khác'))el.querySelector('[role=status]').prepend(note+' ');
  (note&&el.querySelector('[role=status]')||el.querySelector('[data-rs="'+focus+'"]')||el.querySelector('h2')).focus();
 }
 function act(k){
  note='';
  const n=Number(k.at(-1));
  if(k==='tempo'){conduct(audio,()=>draw(k),id);return;}
  if(k==='exit'){el.close();return;}
  if(k==='list'){const prev=id;load(null);draw('go'+prev);return;}
  if(k.startsWith('go')){load(n);draw();return;}
  if(raw!==read(id)){load(id);note='Thẻ khác vừa thay đổi sân. Đã mở bản mới.';draw();return;}
  const q=scene(id,s);
  let focus=null;
  if(k==='again'||k==='replay'){
   s=begin(k==='again'?1-s.round:s.round,s.star);slot=scene(id,s).order[0];
  }else if(k==='check'){
   const wrong=finish(s);
   if(wrong!==null){
    slot=wrong;
    const pick=s.parts[slot];
    note=ask[slot]+' '+(pick===null?'Ô này còn trống.':pick%2!==slot?'Em chọn cụm trả lời “'+ask[1-slot]+'”.':'Chi tiết ấy thuộc chuyện khác. Đọc lại việc đang làm.');
   }
  }else if(k[0]==='s')s.at=n;
  else if(k[0]==='a')note=help(q.pair,s,n);
  else if(k[0]==='b'){slot=n;focus=k;}
  else if(k[0]==='w'){s.parts[slot]=n;slot=1-slot;focus=k;}
  raw=JSON.stringify(s);
  preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)memory.delete(id);
  else memory.set(id,raw);
  audio.feedback(won(s)?'festival':k[0]==='a'?note?'wrong':'cheer':'wood');
  draw(focus);
 }
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.rs;
  if(!k||last&&e.detail&&last.pointerType===e.pointerType&&e.timeStamp-last.timeStamp<350&&Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY)<14)return;
  act(k);
  last=e.detail&&!note&&(k==='check'||k[0]==='a')?e:null;
 };
 el.onclose=()=>{el.remove();back();};
 load(initial);el.showModal();draw();
}

import {preferences} from './preferences.js';
import {soundButton,toggleChimes,motes} from './festival-art.js';
import {letters} from './post-lessons.js';
import {stage,region,makeLetter,label,note,interpret,restoreLetter} from './post-route.js';
import {airspace,swallow,kite,prop} from './post-art.js';
import {startRelay} from './post-relay.js';

const key='lang-canhen-v1-';
const memory=new Map();
function save(k,v){
 preferences.setItem(key+k,v);
 if(preferences.getItem(key+k)!==v)memory.set(k,v);
 else memory.delete(k);
}
const read=k=>memory.get(k)??preferences.getItem(key+k);
const complete=n=>read('seal'+n)==='1';
const done=i=>[0,1,2].every(j=>complete(i*3+j));
const total=()=>letters.stops.filter((_,i)=>done(i)).length;
const action=(id,title,extra='')=>`<button type="button" data-post="${id}" ${extra}>${title}</button>`;
const modes=['Soạn lời','Tự giao','Sửa thư'];
export function postEntry(home){
 return `<button type="button" data-act="post" class="${home?'fair-play post-launch':'post-invite'}">${total()===4?kite:swallow}<span>${home?'Bưu trạm Cánh Én':'Bưu trạm'}${total()?' '+total()+'/4':''}</span></button>`;
}
export function openPost(audio,scene){
 if(document.querySelector('dialog.post'))return;
 const modal=document.createElement('dialog');
 modal.className='post';modal.setAttribute('aria-label','Bưu trạm Cánh Én');
 document.body.append(modal);
 const paused=scene?.paused,events=scene?.eventsPaused;
 if(scene){scene.paused=true;scene.eventsPaused=true;}
 const sound=audio.feedback;
 let t,result,stop,snapshot,notice='';
 const focus=sel=>modal.querySelector(sel)?.focus({preventScroll:true});
 const point=id=>focus('[data-post="'+id+'"]');
 const resume=Number(read('resume'));
 const start=Number.isInteger(resume)&&resume>=0&&resume<12?resume:0;
 const draft=n=>restoreLetter(read('draft'+n),n)??makeLetter(n);
 function persist(){
  snapshot=JSON.stringify(t);save('draft'+t.n,snapshot);save('resume',String(t.n));
 }
 function frame(i,body,back='atlas'){
  stop?.();stop=null;
  modal.style.setProperty('--view','url(./assets/en/'+letters.stops[i].sky+'.webp)');
  modal.innerHTML=`${motes(16)}<header>${action('leave','×','aria-label="Rời bưu trạm"')}
   ${action(back,back==='atlas'?'Bản đồ thư':'Trở lại')}<span>${total()}/4 tem</span>${soundButton(audio)}</header>
   ${body}${memory.size?'<small class="post-warn">Máy không lưu được. Giữ thẻ này mở.</small>':''}`;
  modal.scrollTop=0;
 }
 function load(n,again=false){
  t=draft(n);
  if(again)t=makeLetter(n,(t.round+1)%10000);
  result=t.won?interpret(t,t.chosen):null;
  notice='';
  if(again||!read('draft'+n))persist();
  else{snapshot=read('draft'+n);save('resume',String(n));}
  render();
 }
 function atlas(){
  const all=total()===4;
  frame(0,`<section class="post-atlas"><div class="post-title">${all?kite:swallow}
   <h2 tabindex="-1">${all?'Diều sáo lên trời!':'Bưu trạm Cánh Én'}</h2>
   <p>${all?'Bốn món quà đã ghép thành diều. Cả làng nghe sáo gọi gió!':'Gửi lời mời, đi nhận quà rồi sửa thư chỉ đường về. Gom đủ bốn món để làm diều sáo!'}</p></div>
   <div class="post-album">${letters.stops.map((s,i)=>{
    const steps=[0,1,2].map(j=>complete(i*3+j));
    return action('stop-'+i,`${prop(s.sky)}<strong>${s.name}</strong><span>${done(i)?'✓ '+s.stamp:s.parcel+' · '+steps.filter(Boolean).length+'/3'}</span>`);
   }).join('')}</div>
   ${action('relay','Bay tiếp sức · 8 thư','class="post-gold"')}
   </section>`,'resume');
  focus('h2');
 }
 function render(keep){
  const {n,parts,won}=t;
  const i=region(n),s=letters.stops[i],step=stage(n),fly=step===1;
  const act=['Gửi lời mời','Đón quà · Chạm nhà','Sửa thư gửi về'][step];
  const phrase=x=>label(n,x);
  const draftText=[...parts].sort((a,b)=>b-a).map(x=>(x<2?'cạnh ':'')+phrase(x)).join(' ');
  const hint=fly?'Đọc lời nhắn rồi chạm vào nhà trên bản đồ.':
   step===2?'Chạm cụm sai để gỡ. Giữ lại cụm đúng.':'Giúp làng làm diều! Chọn một mốc và một kiểu nhà. Chạm lại để gỡ.';
  const next=step<2?n+1:letters.stops.findIndex((_,j)=>!done(j))*3;
  frame(i,`<section class="post-game"><div class="post-goal">
   <small>${s.name} · ${step+1}/3 · ${act}</small>
   <h2 tabindex="-1">${s.sender} · ${s.parcel}</h2><p>${note(t)}</p></div>
   ${airspace(t,result)}
   <div class="post-desk">
   ${won?`<h3 tabindex="-1">${step===2?'Tem '+s.stamp+'!':'Đã giao đúng!'}</h3>
    <p>${step===2?s.end:result.text}</p>
    <div>${action('again','Đổi chỗ')}${action(next<0?'atlas':'next-'+next,next<0?'Thả diều':step===2?'Miền tiếp':modes[step+1],'class="post-gold"')}</div>`:
   `${fly?'':`<b class="post-draft">✉ ${draftText||'Lời gửi Én…'}</b>
    <div class="post-parts">${t.order.map(x=>action('part-'+x,(parts.includes(x)?'✓ ':'')+phrase(x),'aria-pressed="'+parts.includes(x)+'"')).join('')}</div>`}
    <p tabindex="-1" role="status">${notice||result?.text||hint}</p>
    <div>${action('hint','Gợi ý')}${fly?'':action('send','Gửi Én','class="post-gold"')}</div>`}
   </div></section>`);
  if(keep)point(keep);
  else focus(won?'h3':result?'[role=status]':'h2');
 }
 function send(id){
  result=interpret(t,id);
  t.won=!!result.hit;t.chosen=id;
  if(t.won)save('seal'+t.n,'1');
  persist();render();sound(t.won?'festival':'wrong');
 }
 modal.addEventListener('close',()=>{
  stop?.();modal.remove();
  if(scene){scene.paused=paused;scene.eventsPaused=events;}
  const chime=document.querySelector('.sky [data-act=chimes]');
  if(chime)chime.outerHTML=soundButton(audio);
  const entry=document.querySelector('[data-act=post]');
  if(entry){entry.outerHTML=postEntry(!scene);document.querySelector('[data-act=post]').focus({preventScroll:true});}
  audio.sync();
 });
 modal.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||!modal.contains(b))return;
  if(b.dataset.act==='chimes'){
   toggleChimes(audio);b.outerHTML=soundButton(audio);focus('[data-act=chimes]');return;
  }
  const id=b.dataset.post;
  if(!id)return;
  const [op,index]=id.split('-'),v=Number(index);
  notice='';
  if(op==='leave')modal.close();
  else if(modal.querySelector('.post-game')&&read('draft'+t.n)!==snapshot){
   load(t.n);
   const status=modal.querySelector('[role=status]');
   if(status)status.textContent='Bạn đã đổi thư ở thẻ khác. Xem lại lời mới nhé.';
  }
  else if(op==='atlas')atlas();
  else if(op==='resume')load(t.n);
  else if(op==='relay'){
   frame(0,'<section class="post-relay"></section>');
   stop=startRelay(modal.querySelector('section'),sound);
  }else if(op==='stop'){
   const j=[0,1,2].find(k=>!complete(3*v+k));
   const n=3*v+(j??0);load(n,j===undefined&&draft(n).won);
  }else if(op==='next')load(v,complete(v)&&draft(v).won);
  else if(op==='again')load(t.n,true);
  else if(!t.won){
   if(op==='land')send(v);
   else if(op==='send')send();
   else if(op==='part'){
    const k=t.parts.indexOf(v);
    if(k>=0)t.parts.splice(k,1);
    else if(t.parts.length===2)notice='Đã có hai cụm. Chạm cụm muốn thay trước.';
    else t.parts.push(v);
    if(!notice){result=null;persist();sound('wood');}
    render(id);
   }else if(op==='hint'){
    notice=stage(t.n)===1?'Đọc kĩ “đừng” hoặc “tránh”. Loại hai nhà không khớp rồi so tiếp.':'So tên mốc dưới mỗi nhà trước. Hai nhà cùng mốc khác nhau ở mái nào?';
    render('hint');
   }
  }
 };
 modal.showModal();load(start);
}
export {total as postCount};

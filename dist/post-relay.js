import {swallow,prop} from './post-art.js';
import {makeLetter,relayLanes,note,region,address} from './post-route.js';
import {letters} from './post-lessons.js';

// Independent practice. The flock waits at a missed gate until the player retries.
export function startRelay(root,sound){
 let index=0,streak=0,hit=0,lane=1,timed=false,paused=false,miss=false;
 let t,lanes,deadline,timer,left,review=false;
 const pick=q=>root.querySelector(q);
 const focus=q=>pick(q)?.focus({preventScroll:true});
 const btn=(id,title)=>`<button data-flight="${id}">${title}</button>`;
 function intro(){
  root.innerHTML=`<div class="post-title">${swallow}<h2 tabindex="-1">Bay tiếp sức</h2>
  <p>Đọc tám lời nhắn. Đưa Én sang làn đúng rồi bấm Giao thư. Thử lại nếu lỡ đường.</p>
  <label class="relay"><input type="checkbox"> Gió đưa đi sau 10 giây</label>
  ${btn('go','Cất cánh')}</div>`;focus('h2');
 }
 function steer(j){
  lane=j;
  root.style.setProperty('--lane',j);
  root.querySelectorAll('[data-lane]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.lane)===lane)));
 }
 function freeze(){
  if(!timer||paused||review)return;
  clearInterval(timer);timer=null;paused=true;
  left=Math.max(1000,deadline-performance.now());
  pick('.post-flight').hidden=true;
  pick('output').textContent='Đã dừng. Đọc lại lời nhắn trước khi bay tiếp.';
  pick('footer').innerHTML=btn('resume','Bay tiếp');focus('footer button');
 }
 function start(){
  paused=false;
  pick('.post-flight').hidden=false;
  pick('output').textContent='Chọn làn hoặc dùng phím ← →.';
  pick('footer').innerHTML=(timed?btn('pause','Dừng'):'')+btn('send','Giao thư');
  focus('[data-lane="'+lane+'"]');
  if(timed){
   deadline=performance.now()+left;
   timer=setInterval(()=>{
    const remaining=deadline-performance.now();
    root.style.setProperty('--travel',Math.min(1,1-remaining/10000));
    pick('time').textContent=Math.max(0,Math.ceil(remaining/1000))+' s';
    if(remaining<=0)check();
   },100);
   if(document.hidden)freeze();
  }
 }
 function turn(){
  if(index===8){
   root.innerHTML=`<div class="post-title">${swallow}<h2 tabindex="-1">Đã giao đủ tám thư!</h2>
    <p>Đúng ngay ${hit}/8 · Chuỗi cuối ${streak} thư.</p>${btn('again','Bay lại')}</div>`;
   focus('h2');return;
  }
  miss=false;
  t=makeLetter(12+index,Math.floor(Math.random()*24));
  lanes=relayLanes(t);
  lane=1;
  root.closest('dialog').style.setProperty('--view','url(./assets/'+letters.stops[region(t.n)].sky+'.webp)');
  draw();
 }
 function draw(){
  review=false;left=10000;root.style.setProperty('--travel','0');
  const s=letters.stops[region(t.n)];
  root.innerHTML=`<div class="post-goal"><small>${s.name} · Thư ${index+1}/8 · Chuỗi ${streak} <time></time></small>
  <h2>${note(t)}</h2></div>
  <div class="post-flight">${lanes.map((id,i)=>`<button data-lane="${i}">${prop(s.art[id>>1])}${address(t.n,id)}</button>`).join('')}
  <div class="post-glide">${swallow}</div></div><div class="post-desk"><output></output><footer></footer></div>`;
  steer(lane);start();
 }
 function check(){
  if(review||paused)return;
  clearInterval(timer);timer=null;review=true;
  const diff=lanes[lane]^t.target;
  if(diff){streak=0;miss=true;}else if(!miss){streak++;hit++;}
  sound(diff?'wood':'cheer');
  root.style.setProperty('--travel','1');
  pick('output').textContent=diff?'Đến '+address(t.n,lanes[lane])+'. '+(diff===1?'Giữ mốc, đổi kiểu nhà.':'Giữ kiểu nhà, đổi mốc.'):'Đúng rồi! Thư đến '+address(t.n,t.target)+'.';
  pick('footer').innerHTML=diff?btn('retry','Thử lại'):btn('next',index===7?'Xem kết quả':'Thư tiếp');
  focus('footer button');
 }
 root.onclick=e=>{
  const b=e.target.closest('button');if(!b||!root.contains(b))return;
  if(b.dataset.lane&&!review&&!paused)steer(Number(b.dataset.lane));
  switch(b.dataset.flight){
   case 'go':timed=pick('input').checked;turn();break;
   case 'pause':freeze();break;
   case 'resume':start();break;
   case 'send':check();break;
   case 'next':index++;turn();break;
   case 'retry':draw();break;
   case 'again':index=hit=streak=0;intro();break;
  }
 };
 root.onkeydown=e=>{
  if(review||paused||!pick('.post-flight')||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();steer((lane+(e.key==='ArrowLeft'?2:1))%3);focus('[data-lane="'+lane+'"]');
 };
 const hide=()=>{if(document.hidden)freeze();};
 document.addEventListener('visibilitychange',hide);
 intro();
 return ()=>{clearInterval(timer);document.removeEventListener('visibilitychange',hide);};
}

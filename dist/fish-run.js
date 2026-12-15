import {item,skiff} from './festival-art.js';
import {preferences} from './preferences.js';

const pick=n=>Math.floor(Math.random()*n);
export function shoal(turn,last=-1){
 const factor=[2,5,3,4,6,7,8,9][turn];
 const winning=last<0?pick(3):(last+1+pick(2))%3;
 const value=factor*(2+pick(8));
 const fish=[value-1,value+1];
 if(pick(2))fish.reverse();
 fish.splice(winning,0,value);
 return {factor,fish,winning};
}
export function fishRun(host,sound,exit){
 const bestKey='lang-river-fish-best';
 let best=Number(preferences.getItem(bestKey))||0,score=0,streak=0,record=0;
 let turn=0,lane=1,wave,frame,elapsed=0,stamp=0,phase='ready';
 let timed=!document.documentElement.classList.contains('low-motion');
 const field=document.createElement('section');
 field.className='fish-field';
 host.replaceChildren(field);
 const find=s=>field.querySelector(s);
 const btn=(a,name,extra='')=>`<button type="button" class="river-btn ${extra}" data-fish="${a}">${name}</button>`;
 const place=()=>{field.querySelectorAll('.fish-lane').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===lane)));
  find('.skiff').style.left=(lane*2+1)*100/6+'%';};
 function intro(){
  phase='ready';
  field.innerHTML=`<div class="river-win">${item(7)}<h2 tabindex="-1">Đua thuyền đón cá</h2>
   <p>Chọn làn có số chia hết cho số màu vàng. Chạm vào làn hoặc dùng phím trái, phải. Bấm Đón cá hoặc chờ cá bơi tới thuyền.</p>
   <p>8 lượt · Kỷ lục ${best}/8</p>
   <label class="pace"><input type="checkbox" ${timed?'checked':''}> Đếm giờ mỗi lượt</label>
   <div class="oars">${btn('exit','Trở lại','blue')}${btn('start','Xuất phát')}</div></div>`;
  find('h2').focus({preventScroll:true});
 }
 function race(){
  phase='run';elapsed=0;stamp=0;
  wave=shoal(turn,wave?.winning);
  field.innerHTML=`<div class="river-goal">
   <small>Lượt ${turn+1}/8 · Đúng ${score} · Chuỗi ${streak}</small>
   <h2 tabindex="-1">Đón số chia hết cho <b>${wave.factor}</b></h2>
   <div class="tide" ${timed?'':'hidden'}><i></i></div></div>
   <div class="flow">${wave.fish.map((n,i)=>`<button class="fish-lane" aria-label="Làn ${i+1}, số ${n}" data-fish="${i}"><span>${item(7)}<b>${n}</b></span></button>`).join('')}${skiff}</div>
   <footer><p role="status">Chọn làn cho Trâu Trắng.</p><div class="oars">${btn('pause','Tạm dừng','blue')}${btn('catch','Đón cá')}</div></footer>`;
  place();find('h2').focus({preventScroll:true});
  if(timed)frame=requestAnimationFrame(tick);
 }
 function tick(now){
  if(phase!=='run'||!field.isConnected)return;
  if(!stamp)stamp=now;
  elapsed+=Math.min(100,now-stamp);stamp=now;
  const progress=Math.min(1,elapsed/(7800-350*turn));
  find('.flow').style.setProperty('--travel',progress*58+'%');
  find('.tide i').style.transform='scaleX('+(1-progress)+')';
  if(progress===1)catchFish();else frame=requestAnimationFrame(tick);
 }
 function catchFish(){
  if(phase!=='run')return;
  cancelAnimationFrame(frame);
  phase='feedback';
  const {winning,fish,factor}=wave,ok=winning===lane,n=fish[winning];
  streak=ok?streak+1:0;record=Math.max(record,streak);
  if(ok)score++;
  sound(ok?'good':'oops');
  find('.flow').style.setProperty('--travel','58%');
  field.querySelectorAll('.fish-lane').forEach((b,i)=>{
   b.disabled=true;b.classList.toggle('winning',i===winning);
  });
  find('small').textContent=`Lượt ${turn+1}/8 · Đúng ${score} · Chuỗi ${streak}`;
  find('[role=status]').textContent=(ok?'Đón trúng rồi! ':`${fish[lane]} chia ${factor} dư ${fish[lane]%factor}. `)+`${n} : ${factor} = ${n/factor}.`;
  find('.oars').innerHTML=btn('next',turn===7?'Xem kết quả':'Lượt tiếp');
  find('[data-fish=next]').focus({preventScroll:true});
 }
 function finish(){
  phase='done';best=Math.max(best,score);preferences.setItem(bestKey,String(best));
  field.innerHTML=`<div class="river-win">${item(7)}<h2 tabindex="-1">Đón được ${score}/8 chú cá!</h2>
  <p>Chuỗi dài nhất · ${record} lượt đúng</p><p>Kỷ lục trên máy · ${best}/8</p>
  <div class="oars">${btn('exit','Trở lại','blue')}${btn('again','Đua lại')}</div></div>`;
  sound('festival');find('h2').focus();
 }
 function pause(){
  if(phase!=='run')return;
  phase='pause';cancelAnimationFrame(frame);
  find('.oars').innerHTML=btn('exit','Rời cuộc đua','blue')+btn('resume','Tiếp tục');
  find('[role=status]').textContent='Đã tạm dừng.';
  find('[data-fish=resume]').focus();
 }
 function visibility(){if(document.hidden)pause();}
 function arrows(e){
  if(phase!=='run')return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();lane=Math.max(0,Math.min(2,lane+(e.key==='ArrowLeft'?-1:1)));place();
  }else if(e.key==='Enter'&&e.target.closest('.fish-lane,h2')){
   e.preventDefault();catchFish();
  }
 }
 field.onclick=e=>{
  const a=e.target.closest('[data-fish]')?.dataset.fish;
  if(!a)return;
  if(a==='exit'){exit();return;}
  if(a==='again'){turn=score=record=streak=0;intro();}
  if(a==='start'){timed=find('input').checked;race();}
  if(a==='pause')pause();
  if(a==='resume'){
   phase='run';stamp=0;find('[role=status]').textContent='Chọn làn cho Trâu Trắng.';
   find('.oars').innerHTML=btn('pause','Tạm dừng','blue')+btn('catch','Đón cá');
   find('h2').focus();if(timed)frame=requestAnimationFrame(tick);
  }
  if(a==='next'&&phase==='feedback'){turn++;if(turn===8)finish();else race();}
  if(a==='catch')catchFish();
  if(phase==='run'&&['0','1','2'].includes(a)){lane=Number(a);place();sound('soup');}
 };
 document.addEventListener('visibilitychange',visibility);
 field.addEventListener('keydown',arrows);
 intro();
 return ()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',visibility);};
}

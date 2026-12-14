import {icon} from './icons.js';
import {releases} from './releases.js';

const checkInterval=30*60*1000;

// A Home Screen app can resume without navigating or reconnecting.
export function onResume(check,page=document,host=window){
 const visible=()=>{if(!page.hidden)check();};
 page.addEventListener('visibilitychange',visible);
 host.addEventListener('pageshow',e=>{if(e.persisted)visible();});
 host.setInterval(visible,checkInterval);
}

// Only namespaced UI preferences. Never write a game save from the updater.
const seenKey='lang-trang:release:'+new URL('./',import.meta.url).pathname;

function request(worker,type,version){
 return new Promise(resolve=>{
  const {port1,port2}=new MessageChannel();
  const finish=answer=>{clearTimeout(timer);port1.close();resolve(answer);};
  const timer=setTimeout(()=>finish({error:'timeout'}),10000);
  port1.onmessage=e=>finish(e.data);
  try{worker.postMessage({type,version},[port2]);}
  catch{finish({error:'unavailable'});}
 });
}

function notice(release,installed){
 const box=document.createElement('dialog');
 box.className='game-update';
 box.setAttribute('aria-labelledby','update-title');
 box.innerHTML=`<header>${icon('leaf')}<h2 id="update-title"></h2></header>
  <div class="update-body"><p role="status"></p>
  <details><summary>Xem thay đổi</summary><h3></h3><ul></ul></details>
  <footer><button type="button" class="button primary"></button>
  <button type="button" class="button secondary">Để sau</button></footer></div>`;
 const [apply,later]=box.querySelectorAll('button');
 const details=box.querySelector('details'),status=box.querySelector('p');
 box.querySelector('h2').textContent=(installed?'Đã cập nhật · ':'Có bản mới · ')+release.version;
 box.querySelector('h3').textContent=release.title;
 for(const change of release.changes){
  const item=document.createElement('li');item.textContent=change;box.querySelector('ul').append(item);
 }
 apply.textContent=installed?'Tiếp tục chơi':'Cập nhật ngay';
 if(installed){
  status.remove();later.remove();details.open=true;
  apply.onclick=()=>box.close();
 }
 box.addEventListener('close',()=>box.remove(),{once:true});
 document.body.append(box);
 box.showModal();
 return {box,apply,later,details,status};
}

export function gameUpdates(canRestart,hasVillage){
 let waiting,info,popup,applying=false,reloading=false,deferUntil=0,idleSince=Date.now(),wake;
 const pointers=new Set();
 const active=()=>{idleSince=Date.now();};
 document.addEventListener('pointerdown',e=>{pointers.add(e.pointerId);active();},true);
 for(const event of ['pointerup','pointercancel']){
  document.addEventListener(event,e=>{pointers.delete(e.pointerId);active();},true);
 }
 for(const event of ['keydown','wheel','input'])document.addEventListener(event,active,true);
 window.addEventListener('blur',()=>pointers.clear());
 document.addEventListener('visibilitychange',()=>{
  active();pointers.clear();
  if(document.hidden&&!applying)popup?.close();
 });

 function presentNotes(){
  if(document.hidden){
   document.addEventListener('visibilitychange',presentNotes,{once:true});return;
  }
  try{
   const previous=localStorage.getItem(seenKey);
   if(previous===releases[0].version)return;
   localStorage.setItem(seenKey,releases[0].version);
   // An existing village predating the release marker is upgrading from 0.2.0.
   if(previous||hasVillage)notice(releases[0],true);
  }catch{ /* A blocked preference store must not prevent play. */ }
 }

 function safe(manual){
  return !document.hidden&&!pointers.size&&canRestart(manual);
 }
 function schedule(){
  clearTimeout(wake);
  if(!waiting||popup||applying)return;
  wake=setTimeout(()=>{
   if(!document.querySelector('dialog[open]')&&safe(false))open(false);
   else schedule();
  },Math.max(2000,idleSince+5000-Date.now(),deferUntil-Date.now()));
 }
 function pending(worker){
  if(worker===waiting)return;
  waiting=worker;info=null;deferUntil=0;
  if(!applying)popup?.close();
  schedule();
 }
 function changed(){
  if(!applying||reloading)return;
  reloading=true;
  location.reload();
 }
 async function open(manual=true){
  const worker=waiting;
  if(!worker||popup||applying)return;
  const data=info??await request(worker,'update-info');
  if(waiting!==worker||popup||applying)return;
  if(!manual&&(!safe(false)||Date.now()-idleSince<5000||document.querySelector('dialog[open]'))){
   schedule();return;
  }
  if(manual&&!document.querySelector('.offline-panel'))return;
  if(!data?.release){
   deferUntil=Date.now()+checkInterval;schedule();
   const label=document.querySelector('[data-info]');
   if(label)label.textContent='Chưa đọc được bản mới. Hãy thử lại hoặc đóng hết cửa sổ Làng Trạng rồi mở lại.';
   return;
  }
  info=data;
  const {box,apply,later,details,status}=notice(info.release,false);
  popup=box;
  let timer;
  function pause(){
   clearInterval(timer);timer=null;
   status.textContent='Làng đã lưu sẽ được giữ nguyên. Game sẽ mở lại khi em cập nhật.';
  }
  function defer(){
   deferUntil=Date.now()+checkInterval;
   box.close();
  }
  function failed(message){
   status.setAttribute('aria-live','polite');
   applying=false;apply.disabled=later.disabled=false;
   status.textContent=message;
   apply.textContent='Thử lại';
  }
  async function start(){
   clearInterval(timer);timer=null;
   if(applying||!box.open)return;
   if(waiting!==worker||!safe(manual)){
    failed('Chưa thể mở lại an toàn. Em chọn Để sau và hoàn tất việc đang làm nhé.');return;
   }
   applying=true;apply.disabled=later.disabled=true;
   status.textContent='Đang kiểm tra bản mới…';
   const result=await request(worker,'apply-update',data.release.version);
   if(reloading)return;
   if(result?.error==='windows'){
    failed('Làng còn mở ở cửa sổ khác. Hãy lưu và đóng các thẻ Làng Trạng khác rồi thử lại.');return;
   }
   if(!result?.activating){
    failed('Chưa cập nhật được. Em vẫn có thể chơi bản hiện tại.');return;
   }
   status.textContent='Đang mở lại Làng Trạng…';
   // Some engines deliver controllerchange before the message reply.
   if(navigator.serviceWorker.controller===worker)changed();
   else setTimeout(()=>{
    if(reloading)return;
    if(worker.state==='activated')changed();
    else failed('Chưa mở được bản mới. Hãy đóng các thẻ Làng Trạng rồi mở lại.');
   },8000);
  }
  box.oncancel=e=>{e.preventDefault();if(!applying)defer();};
  box.addEventListener('close',()=>{clearInterval(timer);popup=null;schedule();},{once:true});
  later.onclick=defer;
  apply.onclick=start;
  details.ontoggle=()=>{if(!applying&&timer)pause();};
  pause();
  if(!manual){
   // Do not announce every second to a screen reader.
   status.setAttribute('aria-live','off');
   let seconds=15;
   const tick=()=>{
    status.textContent='Game tự mở lại sau '+seconds+' giây. Làng đã lưu sẽ được giữ nguyên.';
    if(seconds--===0)start();
   };
   tick();timer=setInterval(tick,1000);
   box.addEventListener('keydown',()=>{if(timer)pause();},{once:true});
  }
 }
 return {pending,open,changed,presentNotes};
}

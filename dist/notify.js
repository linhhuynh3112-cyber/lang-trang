// Phone notices for the installed game. The phone keeps the words; the sender only
// learns an address to knock on and the times to knock.
import {icon} from './icons.js';
import {preferences} from './preferences.js';
import {sender} from './notify-config.js';
import {noticePlan,hours} from './notify-plan.js';

const KEY='lang-bao',shelf='lang-trang-bao';
const read=()=>{try{return {on:false,village:true,daily:true,hour:18,told:0,...JSON.parse(preferences.getItem(KEY)||'{}')};}catch{return {on:false,village:true,daily:true,hour:18,told:0};}};
const write=change=>{const next={...read(),...change};preferences.setItem(KEY,JSON.stringify(next));return next;};
const base=()=>(window.langBao||sender).replace(/\/$/,'');
const able=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const apple=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const installed=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const post=(path,body)=>fetch(base()+path,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body),keepalive:true}).then(r=>{if(!r.ok)throw Error('sender '+r.status);return r;});
const bytes=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));

export function noticeState(){
 if(!base())return 'none';
 if(apple()&&!installed())return 'install';
 if(!able())return 'unable';
 if(Notification.permission==='denied')return 'denied';
 return read().on&&Notification.permission==='granted'?'on':'off';
}
export function noticePanel(){
 const now=noticeState(),w=read();
 if(now==='none')return '';
 const row=(id,label,on)=>`<label class="setting-row motion-option"><input type="checkbox" data-bao="${id}" ${on?'checked':''}> ${label}</label>`;
 const body={
  install:`<p>Trên iPhone và iPad, thông báo chỉ chạy khi mở game từ Màn hình chính.</p><ol><li>Mở trang này bằng Safari.</li><li>Bấm Chia sẻ, chọn Thêm vào MH chính.</li><li>Mở Làng Trạng từ biểu tượng mới, vào lại mục này.</li></ol><p>Biểu tượng mới có sổ lưu riêng. Hãy tải bản lưu từ Sổ lưu làng trước, rồi mở tệp đó trong game vừa cài.</p>`,
  unable:'<p>Trình duyệt này chưa nhận được thông báo. Trên Android, hãy mở bằng Chrome rồi cài game.</p>',
  denied:'<p>Máy đang chặn thông báo của Làng Trạng. Bố mẹ mở Cài đặt của máy, tìm Làng Trạng trong mục Thông báo rồi cho phép.</p>',
  off:'<p>Nhờ bố mẹ bật giúp em. Máy báo khi làng xây xong và mời em học mỗi ngày một lần. Không báo từ 20 giờ 30 tới 6 giờ 30.</p><button type="button" class="button primary" data-act="notice-on">Bật thông báo</button>',
  on:`${row('village','Nhà xây xong, rau tới lúc hái',w.village)}${row('daily','Lời mời học mỗi ngày',w.daily)}<label class="setting-row"><span>Giờ mời học</span><select data-bao="hour">${hours.map(h=>`<option value="${h}" ${h===w.hour?'selected':''}>${h} giờ</option>`).join('')}</select></label><div class="actions"><button type="button" class="button secondary" data-act="notice-try">Gửi thử</button><button type="button" class="button secondary" data-act="notice-off">Tắt thông báo</button></div>`
 }[now];
 return `<section class="notice-panel" aria-labelledby="notice-title"><h3 id="notice-title">${icon('bell')} Thông báo trên điện thoại</h3>${body}<p class="notice-said" role="status"></p></section>`;
}

export function phoneNotices(getState,say){
 let last='';
 async function subscription(make){
  const reg=await navigator.serviceWorker.ready,old=await reg.pushManager.getSubscription();
  if(old||!make)return old;
  const {key}=await fetch(base()+'/khoa').then(r=>{if(!r.ok)throw Error('sender');return r.json();});
  return reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(key)});
 }
 // away: the child is leaving, so village work may call. While the game is open
 // its own toasts say it, and only the coming days stay with the sender.
 async function sync(away){
  if(noticeState()!=='on')return;
  const w=read(),now=Date.now(),fired=w.told<=now?w.told:w.before||0;
  const plan=noticePlan(getState(),{...w,village:w.village&&away},now,fired),times=plan.map(({at,kind})=>({at,kind})),same=JSON.stringify(times);
  if(same===last)return;
  const sub=await subscription(true);
  // The words stay in this phone's own cache, where offline.js finds them.
  await (await caches.open(shelf)).put(new URL('./bao.json',location.href.split(/[?#]/)[0]),new Response(JSON.stringify(Object.fromEntries(plan.map(({kind,title,body,open})=>[kind,{title,body,open}])))));
  await post('/dat',{sub:sub.toJSON(),nhac:times});
  last=same;write({told:plan.find(n=>n.kind==='lang')?.at||fired,before:fired});
 }
 let line=Promise.resolve();
 const quietly=away=>line=line.then(()=>sync(away)).catch(()=>{});
 const clear=()=>{navigator.clearAppBadge?.().catch(()=>{});if(able())navigator.serviceWorker.getRegistration().then(r=>r?.getNotifications?.()).then(all=>all?.forEach(n=>n.close())).catch(()=>{});};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)quietly(true);else{clear();quietly(false);}});
 clear();setTimeout(()=>quietly(document.hidden),8000);
 return {
  async on(){
   // Safari only shows its question straight after a tap, so ask before anything else.
   if(await Notification.requestPermission()!=='granted')return say(Notification.permission==='denied'?'Máy đang chặn thông báo.':'Em chưa cho phép thông báo.');
   try{await subscription(true);write({on:true});last='';await sync(false);say('Đã bật thông báo.');}
   catch{write({on:false});say('Chưa bật được. Kiểm tra mạng rồi thử lại nhé.');}
  },
  async off(){
   write({on:false});last='';
   try{const sub=await subscription(false);if(sub){await post('/xoa',{endpoint:sub.endpoint}).catch(()=>{});await sub.unsubscribe();}}catch{/* Off on this phone either way. */}
   say('Đã tắt thông báo.');
  },
  async test(){
   try{const sub=await subscription(true);await post('/thu',{sub:sub.toJSON()});say('Đã gửi. Thông báo tới sau vài giây.');}
   catch{say('Chưa gửi được. Đợi một phút rồi thử lại nhé.');}
  },
  change(el){
   write({[el.dataset.bao]:el.type==='checkbox'?el.checked:Number(el.value)});last='';quietly(false);
  }
 };
}

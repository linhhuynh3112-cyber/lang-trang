import {preferences} from './preferences.js';
import {flight,lands,gifts} from './lac-grade4.js';
import {flightRows,displayPath,arc,fresh,next,position,restore,result,spans,legAt} from './lac-game.js';
import {land,bird} from './lac-art.js';
import {duration} from './tempo-game.js';

const key=i=>'lang-canh-lac-v1-'+i,local=new Map();
const read=i=>local.get(i)??preferences.getItem(key(i));
const won=i=>restore(i,read(i)).earned;
export const featherCount=()=>lands.filter((_,i)=>won(i)).length;
const btn=(k,label)=>'<button data-lc="'+k+'">'+label+'</button>';
const marks=(q)=>'Trống sau '+duration(q.drum)+' · Trăng sau '+duration(q.moon);
const line=(i,r,style)=>'<path class="'+style+'" d="'+arc(i,r)+'"/>';
const pin=(x,label,name='')=>'<b class="'+name+'" style="left:'+x+'%">'+label+'</b>';
function chart(id,q,s,air,rows){
 const {step,path,first}=s;
 const moving=air||step===3;
 let trails='',nodes='';
 for(const [i,leg] of q.legs.entries()){
  for(const row of leg.keys()){
   const j=i===1?rows.indexOf(row):row,n=leg[j];
   trails+=line(i,j,'');
   const tag='Chặng '+(i+1)+', '+n+' giây';
   nodes+='<button style="left:'+(20+30*i)+'%;top:'+(26+24*row)+'%" data-lc="v'+i+j+'" aria-label="'+tag+'" aria-pressed="'+(path[i]===j)+'"'+(step===2&&i===2?' disabled':'')+'>'+n+' s</button>';
  }
  if(first)trails+=line(i,displayPath(first,rows)[i],'lc-old');
  if(path[i]!==null)trails+=line(i,displayPath(path,rows)[i],'lc-new');
 }
 return land(id,step,step===3||step===2&&air&&result(q,s).ok)+
  '<div class="lc-map"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">'+trails+'</svg>'+
  (moving?'':nodes)+pin(5,'↗')+pin(35,'◆')+pin(65,'🥁','lc-drum-pin')+pin(95,'☾','lc-moon-pin')+
  (moving?bird()+ (first?bird(true):''):'')+'</div>'+
  '<strong>'+(moving?'Cánh Lạc gọi trăng':'1 → 2 → Trống → 3 → Trăng')+'</strong>';
}
const guide=[
 'Chọn một số giây mỗi cột. Hết chặng 2 phải kịp trống, hết chặng 3 vừa lúc trăng lên.',
 'Đổi đường về để vẫn kịp trăng.',
 'Đàn vàng cần lối riêng ở chặng 1 và 2. Chặng 3 đã giữ sẵn.'
];
function hint(q,{step,path,first}){
 if(step===2){
  const a=q.legs[0][first[0]],b=q.legs[1][first[1]];
  return path[0]===first[0]
   ? 'Đàn trước đi '+a+' + '+b+' giây. Đổi chặng 1 rồi tìm chặng 2 sao cho tổng không đổi.'
   : 'Đàn trước đi '+a+' + '+b+' giây. Chặng 1 của em mất '+q.legs[0][path[0]]+' giây. Cộng thêm bao nhiêu để bằng nhau?';
 }
 if(step===1)return 'Đổi hai mốc ra giây. Lấy giờ trăng trừ giờ trống rồi trừ thời gian gió cản để tìm chặng 3.';
 return '1 phút = 60 giây. Cộng hai chặng đầu để so với giờ trống. Từ trống đến trăng còn bao nhiêu giây?';
}
export function flock(audio,back,initial=null){
 const el=document.createElement('dialog');
 el.className='mt lc';el.setAttribute('aria-label','Cánh Lạc gọi trăng');
 document.body.append(el);
 let id,q,s,rows,raw,air=false,frame=0,finish,last;
 function open(i){
  id=i;raw=i===null?null:read(i);s=restore(i??0,raw);q=flight(i??0,s.round);rows=flightRows(i??0,s.round);
 }
 function show(t){
  const map=el.querySelector('.lc-map');
  const view=map.dataset.view||'both';
  const solo=view!=='both';
  const birds=el.querySelectorAll('.lc-bird');
  for(const [i,b] of birds.entries()){
   const p=i?s.first:s.path;
   const [x,y]=position(spans(q,p,s.step>0),displayPath(p,rows),t);
   b.style.left=Math.min(92,Math.max(8,x))+'%';b.style.top=(y+(birds.length>1&&!solo?(i?-6:6):0))+'%';
  }
  const stage=t<q.drum?'start':t<q.moon?'drum':'moon';
  const hill=el.querySelector('.mt-hill');
  if(hill.dataset.stage!==stage)hill.dataset.stage=stage;
  const caption=t+' giây · '+(t<q.drum?'Chờ trống':t===q.drum?'Trống vang':t<q.moon?'Chờ trăng':t===q.moon?'Trăng lên':'Trăng đã lên');
  el.querySelector('strong').textContent=caption;
  const input=el.querySelector('input');
  if(input){
   let detail='';
   if(solo){
    const blue=view==='blue',path=blue?s.first:s.path;
    const {leg,elapsed,total}=legAt(spans(q,path,true),t);
    detail='Chặng '+leg+' · '+elapsed+'/'+total+' giây';
   }
   const pair=p=>spans(q,p,true).slice(0,2).join(' + ');
   const sum=el.querySelector('.lc-sum'),equation=(solo?pair(view==='blue'?s.first:s.path):pair(s.first)+' = '+pair(s.path))+' = '+q.drum+' giây.';
   if(sum.textContent!==equation)sum.textContent=equation;
   input.value=t;input.setAttribute('aria-valuetext',detail?caption+' · '+(view==='blue'?'Đàn xanh':'Đàn vàng')+' · '+detail:caption);
   const status=el.querySelector('.lc-phase');
   const label=detail||(stage==='start'?'Đang tới trống':stage==='drum'?'Đã qua trống':'Hai đàn cùng về!');
   if(status.textContent!==label)status.textContent=label;
  }
 }
 function draw(note='',focus=''){
  const menu=id===null,done=s.step===3;
  const header=btn('exit','‹ Sân hội')+(menu?'Cánh Lạc':btn('menu',lands[id]+' ▾'))+' ✦ '+featherCount()+'/4';
  let title,body,controls;
  if(menu){
   title='Cánh Lạc gọi trăng';body='Mầm nhờ em đưa hai đàn chim về thắp đèn. Chọn một miền để bay!';
   controls='<div>'+lands.map((name,i)=>btn('g'+i,name+(won(i)?' ✦':''))).join('')+'</div>';
  }else{
   title=marks(q);
   const wind=s.step===1?'Gió cộng '+q.wind+' giây vào chặng 3. ':'';
   if(air)body='Đang bay thử…';
   else if(done){
    body=(note?note+'<br>':'')+gifts[id]+' · <span class="lc-phase"></span><br><span class="lc-sum"></span><br>'+
     q.drum+' + '+q.legs[2][s.path[2]]+' + '+q.wind+' = '+q.moon+' giây.';
   }else body=wind+(note||guide[s.step]);
   controls=air?btn('end','Tới kết quả'):done?
    '<div class="lc-views" role="group" aria-label="Xem đường bay">'+
    [['both','Cả hai'],['blue','Đàn xanh'],['gold','Đàn vàng']].map(([mode,name])=>
     '<button data-lc="'+mode+'" aria-pressed="'+(mode==='both')+'">'+name+'</button>').join('')+'</div>'+
    '<input type="range" min="0" max="'+q.moon+'" aria-label="Xem chuyến bay theo giây"><div>'+btn('play','Bay lại')+btn('again','Gió mới')+'</div>':
    '<div>'+btn('help','Xem cách tính')+btn('fly',s.step===2?'Bay cùng nhau':'Bay thử')+'</div>';
  }
  el.innerHTML='<header>'+header+'</header>'+(local.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':'')+
   '<div class="mt-body"><section class="mt-hill">'+(menu?land(0,false,true)+bird():chart(id,q,s,air,rows))+
   '</section><section class="mt-panel"><h2 tabindex="-1">'+title+'</h2><p role="status" tabindex="-1">'+body+'</p>'+controls+'</section></div>';
  if(!menu&&done&&!air)show(q.moon);
  (el.querySelector('[data-lc="'+focus+'"]')||el.querySelector(note?'p':'h2')).focus();
 }
 function sync(){
  if(raw===read(id))return true;
  open(id);
  draw(s.step===3?'Thẻ khác đã hoàn thành chuyến bay.':'Thẻ khác đã đổi đường bay. Xem lại nhé.');
  return false;
 }
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)local.delete(id);else local.set(id,raw);
 }
 function fly(){
  const check=result(q,s);
  if(!check.stop){draw(check.msg);return}
  const stop=check.stop;air=true;draw('','end');
  finish=()=>{
   cancelAnimationFrame(frame);air=false;
   if(!sync())return;
   if(!check.ok){audio.feedback('wrong');draw(check.msg);return}
   if(s.step<3){next(s);save()}
   audio.feedback(s.step===3?'festival':'cheer');draw();
  };
  if(document.documentElement.classList.contains('low-motion')||matchMedia('(prefers-reduced-motion:reduce)').matches){finish();return}
  const start=performance.now();let prev=-1;
  function tick(now){
   if(!el.open)return;
   const t=Math.max(0,Math.min(stop,Math.floor((now-start)/24)));
   if(t!==prev){
    if(t>=q.drum&&prev<q.drum)audio.feedback('wood');
    show(t);prev=t;
   }
   if(now-start>=stop*24+450)finish();else frame=requestAnimationFrame(tick);
  }
  tick(start);
 }
 el.oninput=e=>{
  if(sync())show(Number(e.target.value));
 };
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.lc;
  if(!k||last&&last.key!==k&&e.detail&&e.timeStamp-last.at<360&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<14)return;
  last=e.detail?{key:k,at:e.timeStamp,x:e.clientX,y:e.clientY}:null;
  if(k==='exit'){el.close();return}
  if(k==='menu'){cancelAnimationFrame(frame);air=false;const old=id;open(null);draw('','g'+old);return}
  if(/^g[0-9]$/.test(k)){open(Number(k[1]));draw();return}
  if(k==='end'){if(air)finish();return}
  if(air||!sync())return;
  if(k==='both'||k==='blue'||k==='gold'){
   el.querySelector('.lc-map').dataset.view=k;
   for(const b of el.querySelectorAll('.lc-views button'))b.setAttribute('aria-pressed',String(b.dataset.lc===k));
   show(Number(el.querySelector('input').value));return;
  }
  if(k==='play'||k==='fly'){fly();return}
  if(k==='help'){draw(hint(q,s));return}
  if(k==='again'){s=fresh(1-s.round,true);save();open(id);draw();return}
  const i=Number(k[1]),j=Number(k[2]);
  s.path[i]=j;save();audio.feedback('wood');draw('',k);
 };
 el.onclose=()=>{cancelAnimationFrame(frame);el.remove();back()};
 open(initial);el.showModal();draw();
}

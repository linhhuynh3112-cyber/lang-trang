import {pave,flowers,bloomed} from './gach.js';
import {preferences} from './preferences.js';
import {request,routes} from './tre-grade4.js';
import {fresh,restore,lengths,gap,span,select,proof,explain} from './tre-game.js';
import {river} from './tre-art.js';

const memory=new Map();
const key=i=>'lang-cau-tre-v1-'+i;
const read=i=>memory.get(i)??preferences.getItem(key(i));
const earned=i=>restore(read(i),i).won;
export const count=()=>routes.filter((_,i)=>earned(i)).length+'/4';
const btn=(action,label,on)=>`<button data-tre="${action}"${on===undefined?'':' aria-pressed="'+on+'"'}>${label}</button>`;
const pair=(a,b)=>'<div>'+a+b+'</div>';
function dial(k,value,min,max){
 const title='Vết '+k.toUpperCase();
 return `<div class="tre-dial"><button aria-label="Lùi ${title} một mét" data-tre="${k}-">−</button>
 <label>${title} · ${value} m<input aria-label="${title}" type="range" aria-valuetext="${value} mét" min="${min}" max="${max}" value="${value}" data-cut="${k}"></label>
 <button aria-label="Tiến ${title} một mét" data-tre="${k}+">+</button></div>`;
}
export function crossing(audio,back){
 const el=document.createElement('dialog');
 el.className='mt tre';el.setAttribute('aria-label','Cầu tre chở quà');
 document.body.append(el);
 let id=null,s,raw,q;
 function load(i){
  id=i;raw=read(i);s=restore(raw,i);
 }
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)memory.delete(id);else memory.set(id,raw);
 }
 function sync(){
  if(raw===read(id))return true;
  load(id);draw('Thẻ khác vừa đổi cầu. Xem lại nhé.');return false;
 }
 function draw(note='',focus='',tested=false,animate=false){
  const menu=id===null,i=id??0,state=menu?fresh():s;
  q=request(i,state.variant,state.phase>=2);
  const {name,who,gift,end,marks,total,ask}=q;
  const phase=state.phase,passed=phase===1||phase===4;
  const trial=passed||tested;
  const at=trial?gap(state,q):0;
  let title,help,controls;
  if(menu){
   title='Cầu tre chở quà';
   help='Trâu cần qua suối hai lần. Chọn nơi em muốn mang quà tới.';
   controls='<div>'+routes.map(([place],j)=>btn('r'+j,place+(earned(j)?' ★':''))).join('')+'</div>';
  }else if(phase===2){
   title='Trụ và thước đã dời! Đo nhịp '+(ask+1)+' từ trái.';
   help='Chọn hai mốc ở hai đầu nhịp '+(ask+1)+'. Chạm lại để bỏ chọn.';
   controls='<div class="tre-pins">'+marks.map((m,j)=>btn('p'+j,m+' m',s.pins.includes(j))).join('')+'</div>'+btn('measure','Đo nhịp');
  }else if(passed){
   title=phase===1?'Đã đưa chuyến đầu sang!':who+' nhận '+gift+', '+end+'!';
   help=marks.slice(1).map((m,j)=>m+' − '+marks[j]+' = '+span(q,j)+' m').join(' · ');
   controls=phase===1?btn('next','Nước lên · Chở chuyến sau'):pair(btn('again','Đổi đề'),btn('routes','Chọn tuyến'));
  }else{
   title=who+' cần '+gift+' · Tre '+total+' m';
   help=phase===0?'Dời A và B để chia tre vừa ba nhịp. Lấy mốc phải trừ mốc trái.':
    'Nhịp '+(ask+1)+' dài '+marks[ask+1]+' − '+marks[ask]+' = '+span(q,ask)+' m. Sửa cầu cũ nhé!';
   controls=dial('a',s.a,1,s.b-1)+dial('b',s.b,s.a+1,total-1)+pair(btn('flip','Đảo đầu tre'),btn('go','Qua cầu'));
  }
  const caption=menu?'Ba nhịp · Một cây tre':('Mốc '+marks.join(', ')+' m. Ba đoạn '+lengths(s,q).join(', ')+' m.');
  if(menu||phase===4)controls+=btn('yard',menu?'Sân gạch hoa · ✿ '+flowers()+'/4':(bloomed(id)?'✿ ':'')+'Lát sân · '+name);
  el.innerHTML=`<header>${btn('exit','‹ Sân hội')}${menu?'Cầu tre':btn('list',name+' ▾')}<span>${menu?'★ '+count():phase<2?'Chuyến 1/2':'Chuyến 2/2'}</span></header>
  ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
  <div class="mt-body"><section class="mt-hill${animate?' tre-run':''}">
  ${river(i,state,q,at,trial)}<b>${caption}</b></section><section class="mt-panel">
  <h2 tabindex="-1">${title}</h2><p role="status" tabindex="-1">${note||help}</p>${controls}</section></div>`;
  const target=focus&&el.querySelector('[data-tre="'+focus+'"]');
  (target||el.querySelector(note?'p':'h2')).focus();
 }
 function edit(k,n){
  s[k]=n;save();
  const a=el.querySelector('[data-cut=a]'),b=el.querySelector('[data-cut=b]');
  a.max=s.b-1;b.min=s.a+1;
  for(const input of [a,b]){
   const name=input.dataset.cut;
   input.value=s[name];input.setAttribute('aria-valuetext',s[name]+' mét');
   input.previousSibling.textContent='Vết '+name.toUpperCase()+' · '+s[name]+' m';
  }
  const hill=el.querySelector('.mt-hill');
  hill.classList.remove('tre-run');
  hill.querySelector('svg').outerHTML=river(id,s,q,0,false);
  hill.querySelector('b').textContent='Mốc '+q.marks.join(', ')+' m. Ba đoạn '+lengths(s,q).join(', ')+' m.';
  el.querySelector('p').textContent='Ba đoạn '+lengths(s,q).join(' + ')+' = '+q.total+' m. Đã vừa từng nhịp chưa?';
 }
 el.oninput=e=>{if(e.target.dataset.cut&&sync())edit(e.target.dataset.cut,Number(e.target.value))};
 el.onclick=e=>{
  const k=e.target.closest('button')?.dataset.tre;
  if(!k)return;
  if(k==='exit'){el.close();return}
  if(k==='yard'){
   if(id===null){
    el.querySelector('.mt-panel').innerHTML='<h2 tabindex="-1">Sân gạch hoa</h2><p>Chọn nơi em muốn lát sân đón hội.</p><div>'+routes.map(([v],i)=>btn('y'+i,v+(bloomed(i)?' ✿':''))).join('')+'</div>'+btn('cancel','Về Cầu tre');
    el.querySelector('h2').focus();
   }else if(sync())pave(id,routes[id][0],audio,()=>draw('','yard'));
   return;
  }
  if(k==='cancel'){draw('','yard');return}
  if(/^y[0-3]$/.test(k)){
   const i=+k[1];pave(i,routes[i][0],audio,()=>draw('','yard'));return;
  }
  if(k==='list'||k==='routes'){const prev=id;id=null;draw('','r'+prev);return}
  if(/^r[0-3]$/.test(k)){load(+k[1]);draw();return}
  if(!sync())return;
  if(/^[ab][+-]$/.test(k)){
   const input=el.querySelector('[data-cut='+k[0]+']');
   if(k[1]==='+')input.stepUp();else input.stepDown();
   edit(k[0],Number(input.value));return;
  }
  if(k==='go'){
   const i=gap(s,q);
   if(i!==-1){audio.feedback('wrong');draw(explain(s,q,i),'',true,true);return}
   s.phase=s.phase===0?1:4;
   if(s.phase===4)s.won=true;
   save();draw('','',true,true);audio.feedback(s.phase===4?'festival':'cheer');return;
  }
  if(k==='flip'){
   [s.a,s.b]=[q.total-s.b,q.total-s.a];save();draw('Đã đổi hai đầu. Giữ nguyên đoạn giữa.','flip');return;
  }
  if(k==='next')s.phase=2;
  if(k==='again')s=fresh(1-s.variant,true);
  if(k.startsWith('p')){
   const next=select(s.pins,+k[1]);
   if(next===s.pins){draw('Chạm lại một mốc để bỏ chọn.',k);return}
   s.pins=next;save();draw('',k);return;
  }
  if(k==='measure'){
   if(!proof(s.pins,q)){
    draw(s.pins.length===2?'Hai mốc chưa kẹp đúng nhịp '+(q.ask+1)+'. Bỏ mốc sai và chọn lại.':'Cần chọn đủ hai mốc.');
    return;
   }
   s.phase=3;
  }
  save();draw();
 };
 el.onclose=()=>{el.remove();back()};
 el.showModal();draw();
}

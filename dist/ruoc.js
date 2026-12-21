import {preferences} from './preferences.js';
import {routes} from './tre-grade4.js';
import {night} from './ruoc-grade4.js';
import {fresh,restore,obstacle,hint,lengths,error,distance} from './ruoc-game.js';
import {dragon,skyline,seal} from './ruoc-art.js';

const memory=new Map();
const key=id=>'lang-ruoc-v1-'+id;
const read=id=>memory.get(id)??preferences.getItem(key(id));
export const stamped=id=>restore(id,read(id)).won;
export const seals=()=>routes.filter((_,i)=>stamped(i)).length;
const btn=(k,label,on)=>`<button data-rr="${k}"${on==null?'':' aria-pressed="'+on+'"'}>${label}</button>`;
const coord=i=>'hàng '+(1+Math.floor(i/5))+', cột '+(i%5+1);
const row=(...items)=>'<div>'+items.join('')+'</div>';
const endings=['Trà thơm đón khách','Sen sáng mặt hồ','Lò gốm lên lửa','Cờ bay trên bản'];

function stage(id,q,path,party,mark,active){
 const head=path.at(-1);
 const cells=Array.from({length:20},(_,i)=>{
  const name=i===q.a?'đèn 1':i===q.b?'đèn 2':i===q.goal?'trống':q.pond.includes(i)?'ao':'gạch';
  const state=i===head?'đầu rồng':path.includes(i)?'lùi về đây':'';
  const spot=i===mark?'rr-mark':distance(head,i)===1&&!path.includes(i)&&!q.pond.includes(i)?'rr-near':'';
  return `<button data-rr="c${i}" class="${spot}" aria-label="${coord(i)} · ${name} ${state}"></button>`;
 }).join('');
 return `<section class="rr-sky">${skyline(id,party)}
 <div class="rr-ground"><div class="rr-board"><div class="rr-picture">${dragon(id,q,path)}</div>
 ${active?'<div class="rr-grid">'+cells+'</div>':''}</div></div></section>`;
}

export function parade(audio,back,initial=null){
 const el=document.createElement('dialog');
 el.className='mt rr';el.setAttribute('aria-label','Rước rồng đêm hội');
 document.body.append(el);
 let id,s,q,raw,field,timer;
 function open(i){
  id=i;field=0;
  if(i!==null){raw=read(i);s=restore(i,raw);q=night(i,s.variant)}
  draw();
 }
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)memory.delete(id);else memory.set(id,raw);
 }
 function draw(note='',focus='',mark=-1){
  const menu=id===null,j=id??0,board=menu?night(j,0):q;
  const path=menu?[15,10,5,0,1,2]:s.path;
  const goal=!menu&&path.at(-1)===q.goal,done=goal&&s.done;
  let title,controls,help,info='';
  if(menu){
   title='Rước rồng đêm hội';
   help='Dẫn rồng qua hai đèn, nối dải lụa vừa đường tới trống. Chọn sân nhé!';
   controls=row(...routes.map(([name],i)=>btn('y'+i,name+(stamped(i)?seal(i)+' ★':''))));
  }else if(!goal){
   const a=path.indexOf(q.a),b=path.indexOf(q.b);
   title=routes[id][1]+' chờ em · '+(a<0?'Đến đèn 1':b<0?'Còn '+(q.beat-path.length+1)+' bước tới đèn 2':'Đến trống!');
   info='Đèn 1 → đèn 2 đúng '+q.beat+' bước · 1 m mỗi bước';
   help='Chạm ô sát đầu rồng hoặc dùng phím mũi tên. Đi ngang, dọc. Tránh ao và thân rồng.';
   controls=row(btn('undo','Lùi 1 bước'),btn('hint','Gợi ý'));
  }else{
   const [m,n,total]=lengths(q,path);
   if(done){
    title=seal(id)+' '+endings[id];
    help=m+' + '+q.beat+' + '+n+' = '+total+' m. Mỗi sân giữ một ấn rồng.';
    controls=row(btn('show','Xem rước'),btn('retry','Đi lối khác'),btn('swap','Đổi thế sân'),btn('list','Bốn sân'));
   }else{
    title='Đo lụa · m + '+q.beat+' + n (m)';
    info='Dây m từ '+q.m+' đến '+(q.m+m)+' m · Dây n từ '+q.n+' đến '+(q.n+n)+' m';
    help='m là đoạn tới đèn 1, n từ đèn 2 tới trống. Điền hai độ dài và tổng.';
    controls='<div class="rr-fields">'+['m','n','Tổng'].map((v,k)=>btn('f'+k,v+' = '+(s.values[k]||'?'),field===k)).join('')+'</div>'+
     '<div class="mt-keys">'+[1,2,3,4,5,6,7,8,9,0].map(i=>btn('n'+i,i)).join('')+'</div>'+
     '<div class="rr-fields">'+btn('undo','Sửa lối')+btn('erase','Xóa số')+btn('test','Gióng trống')+'</div>';
   }
  }
  el.innerHTML=`<header>${btn('exit',initial===null?'‹ Sân hội':'‹ Sân gạch')}${menu?'Đêm hội':btn('list',routes[id][0]+' ▾')}<span>★ ${seals()}/4</span></header>
   <div class="mt-body">${stage(j,board,path,done,mark,!goal&&!menu)}<section class="mt-panel">
   <h2 tabindex="-1">${title}</h2>${info?'<small>'+info+'</small>':''}
   <p role="status" tabindex="-1">${note||help}</p>${controls}
   ${memory.size?'<small>Chưa lưu được, giữ thẻ này mở nhé.</small>':''}</section></div>`;
  (focus&&el.querySelector('[data-rr="'+focus+'"]')||el.querySelector(note?'p':'h2')).focus();
 }
 function play(){
  draw('Rồng đang đi theo đường em vừa nối…');
  el.querySelector('.mt-panel>div').remove();
  el.querySelector('.mt-panel').insertAdjacentHTML('beforeend',btn('skip','Xem kết quả'));
  audio.feedback('festival');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('low-motion')){
   draw('', 'show');return;
  }
  const picture=el.querySelector('.rr-picture');
  let i=1;
  picture.innerHTML=dragon(id,q,s.path.slice(0,i));
  timer=setInterval(()=>{
   picture.innerHTML=dragon(id,q,s.path.slice(0,++i));
   if(i===s.path.length){clearInterval(timer);timer=null;draw('','show')}
  },240);
 }
 function act(k){
  if(k==='exit'){el.close();return}
  if(k==='list'){clearInterval(timer);timer=null;open(null);return}
  if(timer){clearInterval(timer);timer=null;draw('','show');return}
  if(id===null){if(k.startsWith('y'))open(+k.slice(1));return}
  if(raw!==read(id)){open(id);draw('Thẻ khác vừa đổi đường. Xem lại nhé.');return}
  const i=Number(k.slice(1)),p=s.path;
  let note='',focus=k;
  if(s.done){
   if(k==='show'){play();return}
   if(k!=='swap'&&k!=='retry')return;
   s=fresh(id,k==='swap'?1-s.variant:s.variant,true);
   q=night(id,s.variant);field=0;
  }else if(k==='undo'){
   if(p.length===1){draw('Đang ở cổng. Tìm đèn 1.',k);return}
   p.pop();field=0;focus='c'+p.at(-1);
   note='Lùi về '+coord(p.at(-1))+'.';
  }else if(p.at(-1)!==q.goal){
   if(k==='hint'){
    const {back,next}=hint(q,p);
    const j=back??next;
    draw((back==null?'Thử bước tới ':'Chạm để lùi về ')+coord(j)+'.','c'+j,j);return;
   }
   if(!k.startsWith('c'))return;
   if(p.includes(i)&&p.at(-1)!==i){
    p.splice(p.indexOf(i)+1);note='Giữ đường đến '+coord(i)+'.';
   }else{
    const problem=obstacle(q,p,i);
    if(problem){draw(problem,'c'+p.at(-1),i);return}
    p.push(i);
    if(i===q.a||i===q.b)audio.feedback('good');
    if(i===q.goal)focus='f0';
   }
  }else if(k.startsWith('f'))field=i;
  else if(k.startsWith('n')){
   if(s.values[field].length===2){draw('Chọn Xóa số rồi nhập lại nhé.',k);return}
   s.values[field]=String(Number(s.values[field]+i));
  }else if(k==='erase'){s.values[field]='';focus='f'+field}
  else if(k==='test'){
   const e=error(q,s);
   if(e){field=e[0];draw(e[1],'f'+field);return}
   s.won=s.done=true;save();play();return;
  }else return;
  save();draw(note,focus);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.rr;if(k)act(k)};
 el.onkeydown=e=>{
  if(e.metaKey||e.ctrlKey||e.altKey||id===null||s.done||e.repeat)return;
  if(s.path.at(-1)===q.goal){
   if(/^(\d|Backspace)$/.test(e.key)){e.preventDefault();act(e.key==='Backspace'?'erase':'n'+e.key)}
   return;
  }
  const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-5,ArrowDown:5}[e.key];
  if(d){e.preventDefault();const i=s.path.at(-1)+d;
   if(s.path.includes(i)){draw('Chạm thân hoặc chọn Lùi để sửa đường.','undo');return}
   act('c'+i);
  }
 };
 el.onclose=()=>{clearInterval(timer);el.remove();back()};
 el.showModal();open(initial);
}

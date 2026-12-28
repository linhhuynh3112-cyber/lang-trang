import {parade,stamped} from './ruoc.js';
import {preferences} from './preferences.js';
import {garden} from './gach-grade4.js';
import {fresh,restore,check,cells,lake,place,covered,path,guide,shapes} from './gach-game.js';
import {fish,gate,glaze} from './gach-art.js';

const memory=new Map();
const key=i=>'lang-gach-hoa-v1-'+i;
const read=i=>memory.get(i)??preferences.getItem(key(i));
export const bloomed=i=>restore(read(i),i).won;
export const flowers=()=>[0,1,2,3].filter(bloomed).length;
const stories=['Lan mở phiên trà','Tí rước đèn qua hồ','Mực mở chợ gốm','Mầm đón đoàn múa'];
const names=['Ngang','Dọc','Vuông'];
const btn=(k,label,on)=>`<button data-gh="${k}"${on==null?'':' aria-pressed="'+on+'"'}>${label}</button>`;
const coord=(q,i)=>'hàng '+(1+Math.floor(i/q.w))+', cột '+(i%q.w+1);

function yard(s,q,id,hint){
 const {w,h,x,y,pw,ph,left,top}=q;
 const rect=(x,y,w,h)=>`style="grid-area:${y+1}/${x+1}/span ${h}/span ${w}"`;
 const lit=s.tiles.find(t=>t[0]===hint);
 const marked=lit?cells(q,lit):[hint];
 const targets=Array.from({length:w*h},(_,i)=>{
  const t=s.tiles.find(a=>cells(q,a).includes(i));
  const label=coord(q,i)+(t?', nhấc viên '+names[t[1]]:' trống');
  return s.phase===1&&!lake(q,i)?`<button data-gh="c${i}" ${rect(i%w,Math.floor(i/w),1,1)} class="${marked.includes(i)?'gh-hint':''}" aria-label="${label}"></button>`:'';
 }).join('');
 const pieces=s.tiles.map(([i,k])=>`<span class="gh-piece gh-${k}" ${rect(i%w,Math.floor(i/w),...shapes[k])}>${glaze(k,id).repeat(k===2?4:2)}</span>`).join('');
 return `<section class="gh-yard ${s.phase===2?'gh-party':''}">
 ${gate(id,s.phase===2)}
 <div class="gh-ground"><div class="gh-board" style="--w:${w};--h:${h}">
 <b class="gh-row"><span>${left} m</span><span>${left+w} m</span></b>
 <b class="gh-col"><span>${top} m</span><span>${top+h} m</span></b>
 <div class="gh-grid"><span class="gh-lake" ${rect(x,y,pw,ph)}>${fish}</span>${pieces}</div>
 <div class="gh-grid gh-target">${targets}</div>
 </div></div></section>`;
}
export function pave(id,name,audio,back){
 const el=document.createElement('dialog');
 el.className='mt gh';el.setAttribute('aria-label','Sân gạch hoa');
 document.body.append(el);
 let raw=read(id),s=restore(raw,id),field=0;
 function save(){
  raw=JSON.stringify(s);preferences.setItem(key(id),raw);
  if(preferences.getItem(key(id))===raw)memory.delete(id);else memory.set(id,raw);
 }
 function draw(note='',focus='',hint=-1){
  const q=garden(id,s.variant);
  const n=covered(q,s.tiles);
  const story=stories[id];
  const desc='Ngang từ '+q.left+' đến '+(q.left+q.w)+' m. Dọc từ '+q.top+' đến '+(q.top+q.h)+' m.';
  let title,help,controls;
  if(s.phase===0){
   title=story+' · Hồ '+q.pond+' m²';
   help='Đo hai cạnh rồi tính phần sân ngoài hồ.'+(q.label==='dm²'?' 1 m² = 100 dm².':'');
   controls='<div class="gh-fields">'+['Ngang','Dọc','Lát'].map((v,i)=>btn('f'+i,v+'<br>'+(s.values[i]||'?')+' '+(i===2?q.label:'m'),i===field)).join('')+'</div>'+
    '<div class="mt-keys">'+[1,2,3,4,5,6,7,8,9,0].map(i=>btn('n'+i,i)).join('')+'</div><div>'+btn('erase','Xóa 1 chữ số')+btn('test','Nhận gạch')+'</div>';
  }else if(s.phase===1){
   title='Đã lát '+n+' / '+q.area+' m² · Hồ '+q.pond+' m²';
   help=n===q.area?'Đã kín sân! Có thể sửa hoa văn trước khi mở hội.':'Chọn viên rồi chạm ô góc trên trái. Chạm lại để nhấc.';
   controls='<div class="gh-fields">'+names.map((v,k)=>btn('k'+k,v+'<br>'+shapes[k].join(' × '),s.cut===k)).join('')+'</div><div>'+btn('hint','Gợi ý')+btn('finish','Mở hội')+'</div>';
  }else{
   title=story+' · Hoa đã nở!';
   help=q.w+' × '+q.h+' − '+q.pond+' = '+q.area+' m² = '+(q.area*100)+' dm². Mỗi nơi giữ một bông hoa.';
   controls=btn('ruoc','Rước rồng'+(stamped(id)?' ★':''))+'<div>'+btn('again','Đổi sân')+btn('close','Về cầu')+'</div>';
  }
  el.innerHTML=`<header>${btn('leave','‹ Cầu tre')}<strong>${name}</strong><span>✿ ${flowers()}/4</span></header>
   <div class="mt-body">${yard(s,q,id,hint)}<section class="mt-panel">
   <h2 tabindex="-1">${title}</h2>
   <small class="gh-read">${desc} Hồ ở ${coord(q,q.y*q.w+q.x)}, rộng ${q.pw} m, cao ${q.ph} m.</small>
   <p role="status" tabindex="-1">${note||help}</p>${controls}
   ${memory.has(id)?'<small>Chưa lưu được, giữ thẻ này mở nhé.</small>':''}</section></div>`;
  (focus&&el.querySelector('[data-gh="'+focus+'"]')||el.querySelector(note?'p':'h2')).focus();
 }
 function act(k){
  if(k==='leave'||k==='close'){el.close();return}
  if(raw!==read(id)){
   raw=read(id);s=restore(raw,id);field=0;draw('Thẻ khác vừa thay đổi sân. Xem lại nhé.');return;
  }
  const q=garden(id,s.variant),i=Number(k.slice(1));
  let note='',focus=k;
  if(s.phase===0){
   if(k[0]==='f')field=i;
   else if(k==='erase')s.values[field]=s.values[field].slice(0,-1);
   else if(k[0]==='n'){
    if(s.values[field].length>=4){draw('Tối đa bốn chữ số. Hãy xóa bớt.',k);return}
    s.values[field]+=i;
    note=['Ngang','Dọc','Lát'][field]+' '+s.values[field]+' '+(field===2?q.label:'m')+'. Chọn ô cần điền tiếp.';
   }else if(k==='test'){
    const error=check(q,s.values);
    if(error){field=error[0];draw(error[1],'f'+field);return}
    s.phase=1;note=q.w+' × '+q.h+' − '+q.pond+' = '+q.area+' m². Chạm ô trên trái để lát. Chạm lại để nhấc.';
   }else return;
  }else if(s.phase===1){
   if(k[0]==='k')s.cut=i;
   else if(k==='hint'){
    const result=guide(q,s.tiles);
    if(!result){draw('Sân đã kín. Chọn Mở hội.');return}
    if(result.lift){
     const [j,a]=result.lift;
     draw('Thử nhấc viên '+names[a]+' ở '+coord(q,j)+' để mở lối.','c'+j,j);return;
    }
    const [j,a]=result.put;
    s.cut=a;save();
    draw('Đã chọn viên '+names[a]+'. Thử '+coord(q,j)+'.','c'+j,j);return;
   }else if(k==='finish'){
    const left=q.area-covered(q,s.tiles);
    if(left){audio.feedback('wrong');draw('Còn trống '+left+' m². Mỗi ô là 1 m².');return}
    s.won=true;s.phase=2;audio.feedback('festival');
   }else if(k[0]==='c'){
    const t=s.tiles.findIndex(a=>cells(q,a).includes(i));
    if(t>=0){s.tiles.splice(t,1);note='Đã nhấc một viên. Các viên khác vẫn ở chỗ cũ.'}
    else{
     const tile=[i,s.cut],reason=place(q,s.tiles,tile);
     if(reason){draw(reason,k);return}
     s.tiles.push(tile);
     if(!path(q,s.tiles))note='Sân bị kẹt. Chọn Gợi ý để tìm viên cần nhấc.';
    }
   }else return;
  }else if(k==='ruoc'){parade(audio,()=>draw('','ruoc'),id);return}
  else if(k==='again'){s=fresh(1-s.variant,true);field=0}
  else return;
  save();draw(note,focus);
 }
 el.onclick=e=>{const k=e.target.closest('button')?.dataset.gh;if(k)act(k)};
 el.onkeydown=e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  if(!s.phase&&/^(\d|Backspace)$/.test(e.key)){e.preventDefault();act(e.key==='Backspace'?'erase':'n'+e.key)}
  const t=e.target.dataset.gh;
  if(s.phase!==1||!t?.startsWith('c')||!e.key.startsWith('Arrow'))return;
  e.preventDefault();
  const q=garden(id,s.variant),delta={ArrowLeft:-1,ArrowRight:1,ArrowDown:q.w,ArrowUp:-q.w}[e.key];
  let a=Number(t.slice(1)),next=a+delta;
  while(lake(q,next))next+=delta;
  if(Math.abs(delta)===1&&Math.floor(a/q.w)!==Math.floor(next/q.w))return;
  el.querySelector('[data-gh="c'+next+'"]')?.focus();
 };
 el.onclose=()=>{el.remove();back()};
 el.showModal();draw();
}

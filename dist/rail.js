import {stations,trips} from './rail-grade4.js';
import {begin,move,restore,formula,side,values} from './rail-game.js';
import {railway} from './rail-art.js';
import {preferences} from './preferences.js';

const memory=new Map();
const key=k=>'lang-rail-v1-'+k;
const read=k=>memory.get(k)??preferences.getItem(key(k));
function save(k,v){
 preferences.setItem(key(k),v);
 if(preferences.getItem(key(k))===v)memory.delete(k);
 else memory.set(k,v);
}
const won=i=>read('badge'+i)==='1';
const count=()=>trips.filter((_,i)=>won(i)).length;
const button=(k,label,attrs='')=>`<button type="button" data-rt="${k}" ${attrs}>${label}</button>`;
const labels=q=>q.grouped?['Thư đỏ','Thư xanh','Số túi']:['Thư lẻ','Thư mỗi túi','Số túi'];
function panel(q,s,note){
 const {step,path,first,digits}=s;
 const [a,b,c]=values(q,path);
 if(step==='stop')return `<h2 tabindex="-1">Đã giao lượt đầu!</h2>
  <p>Sửa đường ở ghi ${q.gate+1}. Gửi thêm ${q.target} thư bằng đường khác nhé.</p>
  ${button('detour','Chuyển đường')}`;
 if(step==='won')return `<h2 tabindex="-1">Hai lượt đủ thư · ${count()}/8 vé</h2>
  <p>${stations[q.station][2]}</p><b>${formula(q,first)} = ${formula(q,path)} = ${q.target}</b>
  <small>${memory.size?'Không thể lưu lâu dài trên máy này.':'Mỗi chuyến nhận một vé trên máy.'}</small>
  <div>${button('again','Chạy lại')+button('next','Chuyến tiếp')}</div>`;
 const switches=labels(q).map((name,i)=>{
  const locked=first!==null&&q.gate===i;
  const j=side(path,i);
  return button('r'+i,`${name}<br><b>${q.tracks[i][j]}</b> ${locked?'· Cố định':'⇄ '+q.tracks[i][1-j]}`,
   locked?'disabled':`aria-label="${name} ${q.tracks[i][j]}, đổi thành ${q.tracks[i][1-j]}"`);
 }).join('');
 const part=step==='part';
 const ops=[button('add',a+' + '+b),button('mul',b+' × '+c)];
 if((path+q.station)%2)ops.reverse();
 const hint=step==='plan'?'Chạm từng ô để đổi ray. Chọn phép tính làm trước.':
  part?'Nhập kết quả phép tính đầu tiên.':'Tính tiếp để tìm tổng số thư.';
 return `<h2 tabindex="-1">${step==='plan'?'Gạt ghi để chọn đường' :part?(q.grouped?'Một túi có bao nhiêu thư?':'Các túi có bao nhiêu thư?'):'Tất cả có bao nhiêu thư?'}</h2>
  <div class="rt-points">${switches}</div><p role="status">${note||hint}</p>
  ${step==='plan'?`<div>${ops.join('')}</div>`:
  `<div class="rt-pad">${[1,2,3,4,5,6,7,8,9,0].map(d=>button(d,d)).join('')}</div>
   <div>${button('erase','Gỡ số cuối')+button('send',(part?'Kiểm tra ':'Gửi ')+(digits||'…')+' thư')}</div>`}`;
}
export function openRail(start){
 const box=document.createElement('dialog');
 box.className='bp rt';box.setAttribute('aria-label','Tàu tre chở thư');
 document.body.append(box);
 let id,q,s,raw,map=false,note='';
 function load(i){
  id=i;q=trips[i];raw=read(id);s=restore(q,raw);
  map=false;note='';save('last',String(i));
 }
 function draw(focus,run=false){
  const moving=run&&!document.documentElement.classList.contains('low-motion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [name,story]=stations[q.station];
  const [a,b,c]=values(q,s.path);
  const cargo=q.grouped?`${c} túi, mỗi túi ${a} thư đỏ và ${b} thư xanh.`:`${a} thư lẻ và ${c} túi, mỗi túi ${b} thư.`;
  const expression=formula(q,s.path);
  const line=s.step==='part'?(q.grouped?a+' + '+b:b+' × '+c)+' = ?':
   s.step==='count'?(q.grouped?(a+b)+' × '+c:a+' + '+(b*c))+' = ?':
   expression+' = '+(s.step==='plan'?'?':q.target);
  box.innerHTML=`<header>${button('exit','‹ Bưu ảnh')}<b>Tàu tre</b>${map?button('back','Về tàu'):button('map','Vé · '+count()+'/8')}</header>`+
   (map?`<section class="bp-book"><h2 tabindex="-1">Vé tàu · ${count()}/8</h2><div class="bp-grid">
   ${trips.map((t,i)=>button('v'+i,`<span>${won(i)?'★':'◇'} ${t.target}</span>${stations[t.station][0]} · ${i%2+1}`,won(i)?'class="rt-ticket"':'')).join('')}</div></section>`:
   `<main><section><b>${name} · Lượt ${s.first===null||s.step==='stop'?1:2} · Cần ${q.target} thư</b>
   <p>${story}</p>${railway(q,s,moving)}
   <strong aria-live="polite">${line}</strong>
   <p>${cargo}</p></section><section class="bp-panel">${panel(q,s,note)}</section></main>`);
  if(!focus)box.scrollTop=0;
  const el=box.querySelector('[data-rt="'+focus+'"]')||box.querySelector('h2');
  el.focus({preventScroll:true});
  if(focus)el.scrollIntoView({block:'nearest'});
 }
 function act(k){
  if(k==='exit'){box.close();return;}
  if(k==='map'||k==='back'){map=k==='map';draw();return;}
  if(k.startsWith('v')){load(+k[1]);draw();return;}
  if(k==='next'){load((id+1)%trips.length);draw();return;}
  if(read(id)!==raw){
   load(id);note='Thẻ khác vừa đổi chuyến. Đã mở bản mới nhất.';draw();return;
  }
  const prev=s.step;
  if(k==='again'){s=begin();note='';}
  else note=move(q,s,k);
  const run=prev==='count'&&['stop','won'].includes(s.step);
  if(run&&s.step==='won')save('badge'+id,'1');
  raw=JSON.stringify(s);save(id,raw);save('last',String(id));
  draw(prev===s.step?k:null,run);
 }
 box.onclick=e=>{const k=e.target.closest('button')?.dataset.rt;if(k)act(k);};
 box.onkeydown=e=>{
  if(map||!['part','count'].includes(s.step)||e.altKey||e.ctrlKey||e.metaKey)return;
  if(/^[0-9]$/.test(e.key)||e.key==='Backspace'){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   box.querySelector('[data-rt=send]')?.focus();
  }
 };
 box.onclose=()=>box.remove();
 const last=read('last');
 load(start??(/^[0-7]$/.test(last)?+last:0));
 box.showModal();draw();
}
export {count as railCount};

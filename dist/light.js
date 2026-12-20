import {rescue} from './rescue.js';
import {preferences} from './preferences.js';
import {mission,ports} from './light-grade4.js';
import {initial,recover,move,clamp} from './light-game.js';
import {seascape,offset} from './light-art.js';

const prefix='lang-den-bien-v1-',temp=new Map();
const read=k=>temp.get(k)??preferences.getItem(prefix+k);
function write(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)temp.delete(k);
 else temp.set(k,v);
}
const earned=i=>read('star'+i)==='1';
const count=()=>Array.from({length:8},(_,i)=>earned(i)).filter(Boolean).length;
const btn=(k,label,extra='')=>`<button type="button" data-lt="${k}" ${extra}>${label}</button>`;
function controls(q,s){
 if(s.phase==='place')return [
  'Đặt tâm thước vào đèn','Dịch vòng trắng tới đèn. Chọn đầu 0° bên cầu có cờ.',
  `<div>${btn('west','← Dịch trái',s.center===-1?'disabled':'')+btn('east','Dịch phải →',s.center===1?'disabled':'')}</div>
   <div>${['left','right'].map(k=>btn(k,k==='left'?'0° bên trái':'0° bên phải','aria-pressed="'+(k===s.zero)+'"')).join('')}</div>${btn('fit','Kiểm tra thước')}`];
 if(s.phase==='read')return [
  'Từ cầu đến thuyền là bao nhiêu độ?','Đọc vạch tia nét đứt đi qua. Hai vạch dài liền nhau cách nhau 10°.',
  `<div class="lt-keys">${[1,2,3,4,5,6,7,8,9,0].map(n=>btn(n,n)).join('')}</div>
   <div>${btn('erase','Gỡ số cuối')+btn('test','Đo · '+(s.digits||'…')+'°')}</div>`];
 if(s.phase==='aim')return [
  'Cầu đổi phía · Chiếu đèn ở '+q.aim+'°',
  'Sương xuống! Tính từ 0° mới. Chạm thước hoặc xoay tia từng 10°.',
  `<div>${btn('ccw','↶ Sang trái')+btn('cw','Sang phải ↷')}</div>${btn('shine','Dẫn thuyền')}`];
 return [q.end,'Đo được '+q.measure+'° · Chiếu đúng '+q.aim+'° · '+count()+'/8 sao',
  `<div>${btn('again','Đổi góc')+btn('next','Chuyến tiếp')}</div>`];
}
export function openLight(port,refresh=()=>{},source='Hoa tiêu'){
 const box=document.createElement('dialog');
 box.className='pt lt';box.setAttribute('aria-label','Đèn biển');
 document.body.append(box);
 let id,q,s,raw,map=false,note='';
 function load(i){
  id=i;map=false;note='';raw=read(i);
  s=recover(raw,r=>mission(i,r));q=mission(i,s.round);
  write('last',String(i));
 }
 function draw(focus,run=false){
  const animate=run&&!document.documentElement.classList.contains('low-motion')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [title,hint,buttons]=controls(q,s);
  const position=s.center===q.tower?'Tâm ở đèn.':s.center<q.tower?'Tâm ở trái đèn.':'Tâm ở phải đèn.';
  box.dataset.port=id%4;
  box.innerHTML=`<header>${btn('exit','‹ '+source)}${btn('rescue','Cứu hộ')}${map?btn('back','Trở lại'):btn('list','★ '+count()+'/8')}</header>
  ${temp.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}`+
  (map?`<section class="lt-chart"><h2 tabindex="-1">Hải trình · ${count()}/8 sao</h2>
   ${Array.from({length:8},(_,i)=>btn('v'+i,(earned(i)?'★ ':'◇ ')+ports[i%4][0]+' · '+(i<4?1:2))).join('')}</section>`:
   `<section class="lt-trip">
    <div><b>${q.port} · ${id<4?1:2}</b><p>${q.story}</p>
    ${seascape(id,q,s,animate)}</div>
    <section class="pt-pad">
     <h2 tabindex="-1">${title}</h2>
     <p tabindex="-1" role="status"><span class="lt-a11y">${position}</span>${note||hint}</p>${buttons}
    </section></section>`);
  const el=box.querySelector(focus?'[data-lt="'+focus+'"]:enabled':note?'[role=status]':'h2')||box.querySelector('h2');
  el.focus({preventScroll:true});
 }
 function act(k,angle){
  if(k==='rescue'){rescue();return;}
  if(k==='exit'){box.close();return;}
  if(k==='list'||k==='back'){map=k==='list';note='';draw();return;}
  if(k.startsWith('v')){load(+k[1]);draw();return;}
  if(k==='next'){load((id+1)%8);draw();return;}
  if(read(id)!==raw){
   load(id);note='Thẻ khác vừa đổi lượt. Đã mở bản mới.';draw();return;
  }
  const prev=s.phase;
  if(k==='again'){
   const round=(s.round+1)%8;
   q=mission(id,round);s=initial(q,round);note='';
  }else if(k==='point'){s.beam=clamp(angle);note='';}
  else note=move(q,s,k);
  const arrived=prev==='aim'&&s.phase==='home';
  if(arrived)write('star'+id,'1');
  raw=JSON.stringify(s);write(id,raw);write('last',String(id));
  draw(s.phase===prev&&!note?k:null,arrived);
 }
 box.onclick=e=>{
  const k=e.target.closest('button')?.dataset.lt;
  if(k){act(k);return;}
  const svg=e.target.closest('svg');
  if(!svg||s.phase!=='aim')return;
  const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const dx=pt.x-offset(q.tower),dy=282-pt.y;
  if(dy>=0&&Math.hypot(dx,dy)>55)act('point',Math.atan2(dy,dx)*180/Math.PI);
 };
 box.onkeydown=e=>{
  if(map||e.altKey||e.ctrlKey||e.metaKey)return;
  if(s.phase==='read'&&(/^\d$/.test(e.key)||e.key==='Backspace')){
   e.preventDefault();act(e.key==='Backspace'?'erase':e.key);
   box.querySelector('[data-lt=test]')?.focus();
  }else if(s.phase==='aim'&&['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();act(e.key==='ArrowLeft'?'ccw':'cw');
  }
 };
 box.onclose=()=>{box.remove();refresh();};
 const last=read('last');
 load(/^[0-7]$/.test(last)?+last:port%4);
 box.showModal();draw();
}
export {count as lightCount};

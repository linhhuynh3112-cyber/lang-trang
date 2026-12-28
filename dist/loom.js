import {orders,readPattern,encode,assess} from './loom-grade4.js';
import {preferences} from './preferences.js';

const prefix='lang-det-co-v1-',memory=new Map();
const get=k=>memory.get(k)??preferences.getItem(prefix+k);
function put(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const sequence=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const colors=['#b42b58','#13649b','#c64224','#6735a1'];
const shapes=[
 'M0 12Q-16 12-16-6L-6-1Q-6-9 0-15Q6-9 6-1L16-6Q16 12 0 12',
 'M-17 7Q-7 6-4-5Q2-19 15-8Q3-9 6-1Q9 6 17 1Q8 14-1 5Q-8 14-17 7',
 'M-3 14Q-17 10-11-6L-5 1Q3-6 0-16Q20 2 8 12L4 4Z',
 'M0-17L5-6L17-5L8 4L10 16L0 10L-10 16L-8 4L-17-5L-5-6Z'
];
// Cả mẫu thu nhỏ và cờ trên sân dùng đúng vị trí từng sợi.
function cloth(i,p){
 const {w,h}=orders[i],color=colors[i%4];
 return `<svg aria-hidden="true" viewBox="0 0 ${w*40} ${h*40}" preserveAspectRatio="none" class="weave">
 ${sequence(h,r=>sequence(w,c=>{
  const a=p.cols&(1<<c),b=p.rows&(1<<r);
  return `<g transform="translate(${40*c+20} ${40*r+20})">
   <rect x="-20" y="-20" width="40" height="40" fill="${a&&b?color:a?'#48bdba':b?'#ffd077':'#fff0ce'}" stroke="#673727" stroke-width=".9"/>
   ${a&&b?`<path d="${shapes[i%4]}" fill="#fff4a8" stroke="#702634" stroke-width="1.2"/>`:
     a?'<path d="M-6-19V19M6-19V19" stroke="#147675" stroke-width="3"/>':
     b?'<path d="M-19-6H19M-19 6H19" stroke="#c6721e" stroke-width="3"/>':''}</g>`;
 }))}</svg>`;
}
// Viền gấm hai bên khung. Họa tiết nằm ngoài vùng đếm.
const brocade=`<svg aria-hidden="true" class="brocade" viewBox="0 0 120 800" preserveAspectRatio="none">
 <path d="M8 0V800H112V0" fill="#75203d" stroke="#f9b956" stroke-width="4"/>
 ${sequence(10,i=>`<g transform="translate(60 ${40+i*80})">
 <path d="M0-39L44 0L0 39L-44 0Z" fill="#13384e" stroke="#ef9944" stroke-width="3"/>
 <path d="${shapes[i%4]}" fill="#ffcf64"/>
 <path d="M-37-21l19-17M37-21L18-38M-37 21l19 17M37 21L18 38" stroke="#8bdcc4" stroke-width="4"/>
 </g>`)}
 </svg>`;
const shuttle=`<svg class="shuttle" aria-hidden="true" viewBox="0 0 130 36">
 <path d="M2 18Q65-14 128 18Q65 50 2 18" fill="#f5a44e" stroke="#672836" stroke-width="3"/>
 <rect x="34" y="9" width="62" height="18" rx="9" fill="#733131"/>
 <rect x="47" y="10" width="36" height="16" rx="4" fill="#4ccfbf"/>
 ${sequence(6,i=>`<path d="M${51+i*5} 11l2 14" stroke="#12647b" stroke-width="2"/>`)}
 </svg>`;
function finished(i){
 const p=readPattern(orders[i],get('flag'+i));
 return assess(orders[i],p).hint?null:p;
}
function current(port){
 return get('last'+port)===String(port+4)?port+4:port;
}
export function flags(port){
 const i=current(port),p=finished(i);
 return p?`<div class="rp-flags" role="img" aria-label="Cờ ${orders[i].name}">${cloth(i,p).repeat(2)}</div>`:'';
}
export function openLoom(port,audio,refresh){
 const el=document.createElement('dialog');
 el.className='loom';el.setAttribute('aria-label','Xưởng dệt cờ');document.body.append(el);
 let id,o,p,snapshot,view;
 const key=()=> 'draft'+id;
 const button=(action,label,attrs='')=>`<button data-thread="${action}" ${attrs}>${label}</button>`;
 const total=()=>orders.filter((_,i)=>finished(i)).length;
 function enter(i){
  id=i;o=orders[i];view='work';snapshot=get(key());
  p=readPattern(o,snapshot??get('flag'+id));
  draw(null,snapshot?(assess(o,p).hint||'Đã giữ mẫu. Em có thể đổi vị trí các sợi.'):'');
 }
 function toggle(axis,n){
  const col=axis==='cols',on=!!(p[axis]&(1<<n));
  return button(axis+n,n+1,`aria-label="${col?'Cột':'Hàng'} ${n+1}" aria-pressed="${on}"`);
 }
 function frame(){
  return `<div class="frame" style="--w:${o.w};--h:${o.h}">
   <div class="warp">${sequence(o.w,n=>toggle('cols',n))}</div>
   <div class="weft">${sequence(o.h,n=>toggle('rows',n))}</div>
   <div class="silk">${cloth(id,p)}${shuttle}</div></div>`;
 }
 function work(){
  const {x,y}=assess(o,p);
  const field=(k,label)=>`<input aria-label="${label}" data-part="${k}" maxlength="2" inputmode="numeric" autocomplete="off" placeholder="?" value="${p[k]}">`;
  return `<section class="weaver">
   <div class="request"><h2 tabindex="-1">${o.name} · ${o.inverse?'Tìm hàng':'Dệt theo mẫu'}</h2>
    <p>${o.story}</p><strong>Chọn ${o.x}/${o.w} số cột ${o.inverse?'để có '+o.x*o.y+' ô hoa.':'và '+o.y+'/'+o.h+' số hàng.'}</strong></div>
   ${frame()}
   <div class="answer"><p>Chạm số để chọn hoặc bỏ sợi.</p>
    <div class="equation"><b>${x}/${o.w} × ${y}/${o.h} =</b>
    <div>${field('num','Số ô hoa')}${field('den','Tổng số ô')}</div>
    <div>Ô hoa<hr>Tất cả ô</div></div>
    ${button('hang','Treo cờ')}<p role="status" tabindex="-1">Điền theo lưới, chưa rút gọn.</p></div></section>`;
 }
 function gallery(){
  return `<section class="collection"><h2 tabindex="-1">Bộ cờ của em</h2>
    ${orders.map((a,i)=>{
     const saved=finished(i);
     return button('order'+i,(saved?cloth(i,saved):'<b>◇</b>')+a.name+(saved?' ✓':''));
    }).join('')}</section>`;
 }
 function success(){
  return `<section class="raised"><h2 tabindex="-1">${o.name} · Đã treo cờ</h2>
   <div class="banner">${cloth(id,p)}</div>
   <p>${o.x}/${o.w} × ${o.y}/${o.h} = ${o.x*o.y}/${o.w*o.h} tấm vải</p>
   <p role="status"></p>
   ${button('next',o.inverse?'Dệt mẫu đầu':'Thử tìm hàng')}${button('edit','Đổi vị trí sợi')}${button('show','Xem cờ trên sân')}</section>`;
 }
 function draw(focus,msg){
  el.innerHTML=`${brocade.repeat(2)}<header>${button('exit','‹ Rối nước')}${button(view==='book'?'back':'book',view==='book'?'Về khung':'Bộ cờ')}<b>${total()}/8 cờ</b></header>
   ${memory.size?'<small>Chưa lưu được. Giữ thẻ này mở nhé.</small>':''}
   ${view==='book'?gallery():view==='win'?success():work()}`;
  if(focus?.startsWith('rows')){
   const tool=el.querySelector('.shuttle');
   tool.style.top=((+focus.at(-1)+.5)/o.h*100)+'%';
   tool.classList.add('moving');
  }
  if(msg)el.querySelector('[role=status]').textContent=msg;
  el.querySelector(focus?'[data-thread="'+focus+'"]':'h2').focus({preventScroll:true});
 }
 function stale(){
  if(snapshot===get(key()))return false;
  enter(id);el.querySelector('[role=status]').textContent='Thẻ khác vừa sửa. Kiểm tra lại mẫu nhé.';return true;
 }
 function save(){
  snapshot=encode(p);put(key(),snapshot);put('resume'+port,String(id));
 }
 el.oninput=e=>{
  const part=e.target.dataset.part;
  if(!part||stale())return;
  e.target.value=e.target.value.replace(/\D/g,'').slice(0,2);
  p[part]=e.target.value;save();
  el.querySelector('[role=status]').textContent='Điền theo lưới, chưa rút gọn.';
 };
 el.onclick=e=>{
  const action=e.target.closest('button')?.dataset.thread;
  if(!action)return;
  if(action==='show'){el.close('show');return;}
  if(action==='exit'){el.close();return;}
  if(action==='book'){view='book';draw();return;}
  if(action.startsWith('order')){enter(+action.at(-1));return;}
  if(action==='next'){enter((id+4)%8);return;}
  if(action==='edit'||action==='back'){enter(id);return;}
  if(stale())return;
  if(action==='hang'){
   const {hint}=assess(o,p);
   if(hint){
    const note=el.querySelector('[role=status]');note.textContent=hint;note.focus();return;
   }
   const repeat=finished(id);
   save();put('flag'+id,encode(p));put('last'+id%4,String(id));view='win';
   audio.feedback('festival');draw(null,(repeat?'Thay mẫu. ':'Cờ mới. ')+'Xem ở '+['Hội sen','Lớp dưới dừa','Bếp nhà bè','Rước trăng'][id%4]+'.');return;
  }
  p[action.slice(0,-1)]^=1<<Number(action.at(-1));save();
  audio.feedback('wood');draw(action,'Ô có hoa nằm ở chỗ hai sợi gặp nhau.');
 };
 el.onclose=()=>{el.remove();refresh(el.returnValue==='show'?id%4:null);};
 const resume=get('resume'+port);
 el.showModal();enter(/^[0-7]$/.test(resume)?+resume:current(port));
}
export const loomCount=()=>orders.filter((_,i)=>finished(i)).length;

import {openRail} from './rail.js';
import {preferences} from './preferences.js';
import {roles,stories} from './print-grade4.js';
import {draft,restorePrint,checkPrint} from './print-game.js';
import {printScene} from './print-art.js';

const memory=new Map();
function read(k){
 return memory.get(k)??preferences.getItem('lang-print-v1-'+k);
}
function write(k,v){
 preferences.setItem('lang-print-v1-'+k,v);
 if(preferences.getItem('lang-print-v1-'+k)===v)memory.delete(k);
 else memory.set(k,v);
}
const earned=i=>read('seal'+i)==='1';
const total=()=>stories.filter((_,i)=>earned(i)).length;
export const printEntry=()=>printScene(stories[1].final)+`<span>Bưu ảnh Chợ Mây<small>Kể bằng tranh · ${total()}/8 dấu</small></span>`;
const button=(k,label,attrs='')=>`<button type="button" data-bp="${k}" ${attrs}>${label}</button>`;
const order=(size,start)=>Array.from({length:size},(_,i)=>(start+i)%size);
const sentence=p=>p.map((v,i)=>roles[i].words[v]+[',',',','','.'][i]).join(' ');

export function openPrints(audio,refresh,start){
 const box=document.createElement('dialog');
 box.className='bp';box.setAttribute('aria-label','Bưu ảnh Chợ Mây');
 document.body.append(box);
 let id,q,s,raw,slot,note,album=false;
 function load(i){
  id=i;q=stories[i];raw=read(i);s=restorePrint(q,raw);
  slot=0;note='';album=false;write('last',String(i));
 }
 function panel(){
  const {stage,picks}=s;
  if(stage===3)return `<h2 tabindex="-1">Đã in dấu · ${total()}/8</h2>
   <p>${q.end}</p><small>${memory.size?'Máy chưa lưu được. Dấu chỉ giữ khi còn mở trang.':'Mỗi tranh có một dấu trên máy.'}</small>
   <div>${button('again','Kể lại')+button('next','Tin tiếp theo')}</div>`;
  if(stage===1)return `<h2 tabindex="-1">Chi tiết nào cho biết “${roles[q.proof].ask}”</h2>
   <div class="bp-grid">${order(4,id*3+1).map(i=>button('c'+i,q.clues[i])).join('')}</div>
   <p role="status">${note||'Chọn căn cứ trong lời kể.'}</p>`;
  const tabs=roles.map((r,i)=>button('s'+i,r.ask,'aria-pressed="'+(i===slot)+'"')).join('');
  const choices=order(3,id+slot+stage).map(v=>button('w'+v,roles[slot].words[v],'aria-pressed="'+(v===picks[slot])+'"')).join('');
  return `<h2 tabindex="-1">${stage?'Tin mới · Sửa một phần':'Ghép câu theo lời kể'}</h2>
   <div>${tabs}</div><div>${choices}</div>
   <p role="status">${note||'Chọn câu hỏi rồi đổi lời bên dưới. Tranh sẽ đổi theo.'}</p>
   ${button('check',stage?'In bưu ảnh':'So với lời kể')}`;
 }
 function draw(focus){
  const {stage,picks}=s;
  const caption=stage===2?q.news:stage===0?q.clues.join(' '):stage===1?'Đọc lại câu dưới tranh và tìm bằng chứng.':q.village+' · Tin '+(id%2+1);
  box.innerHTML=`<header>${button('exit','‹ Trở về')}${button('rail','Tàu tre')}${album?button('back','Về tranh'):button('album','Sổ · '+total()+'/8')}</header>`+
   (album?`<section class="bp-book"><h2 tabindex="-1">Sổ bưu ảnh · ${total()}/8 dấu</h2><div class="bp-grid">
    ${stories.map((t,i)=>button('v'+i,(earned(i)?printScene(t.final,i):'<span>✉</span>')+t.village+' · '+(i%2+1)+(earned(i)?' ✓':''))).join('')}
   </div></section>`:
   `<main><section><b>${q.title}</b><p>${stage===3?'':q.village+' · '}${caption}</p>
    ${printScene(picks,stage===3?id:null,true)}<strong aria-live="polite">${sentence(picks)}</strong></section>
    <section class="bp-panel">${panel()}</section></main>`);
  if(!focus)box.scrollTop=0;
  (box.querySelector('[data-bp="'+focus+'"]')||box.querySelector('h2')).focus({preventScroll:true});
 }
 function act(k){
  if(k==='rail'){openRail(!album&&s.stage===3?id:undefined);return;}
  if(k==='exit'){box.close();return;}
  if(k==='album'||k==='back'){album=k==='album';draw();return;}
  if(k[0]==='v'){load(+k[1]);draw();return;}
  if(read(id)!==raw){
   load(id);note='Thẻ khác vừa đổi tranh. Đã mở bản mới nhất.';draw();return;
  }
  if(k==='next'){load((id+1)%stories.length);draw();return;}
  const before=s.stage;let missed=false;
  note='';
  if(k==='again'){s=draft(q);slot=0;}
  else if(k[0]==='s'){
   slot=+k[1];note=roles[slot].part+' · '+roles[slot].ask;
  }else if(k[0]==='w')s.picks[slot]=+k[1];
  else{
   const wrong=checkPrint(q,s,k[0]==='c'?+k[1]:undefined);
   if(wrong!==undefined){
    missed=true;
    const r=roles[wrong];
    note=before===1?'Chi tiết này trả lời “'+r.ask+'” Hãy tìm “'+roles[q.proof].ask+'”':
     before===2?(wrong===q.change?'Đọc tin mới. Kiểm tra lại “'+r.ask+'”':
      'Tin mới không đổi phần “'+r.ask+'” '+q.clues[wrong]):'Xem lại “'+r.ask+'” '+q.clues[wrong];
   }else if(s.stage===2)slot=0;
   else if(s.stage===3)write('seal'+id,'1');
  }
  raw=JSON.stringify(s);write(id,raw);write('last',String(id));
  draw(before===s.stage?k:null);
  audio.feedback(s.stage===3?'festival':before===s.stage?missed?'wrong':'wood':'cheer');
 }
 box.onclick=e=>{const k=e.target.closest('button')?.dataset.bp;if(k)act(k);};
 box.onclose=()=>{box.remove();refresh();};
 const last=read('last');
 load(start??(/^[0-7]$/.test(last)?+last:0));
 box.showModal();draw();
}
export {total as printCount};

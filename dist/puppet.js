import {flags,openLoom} from './loom.js';
import {acts,cast,cues,traits,results,plays,question} from './puppet-grade4.js';
import {theatre,doll,props} from './puppet-art.js';
import {preferences} from './preferences.js';
import {soundButton,toggleChimes} from './festival-art.js';

const memory=new Map(),prefix='lang-roinuoc-v1-';
const get=k=>memory.get(k)??preferences.getItem(prefix+k);
function set(k,v){
 preferences.setItem(prefix+k,v);
 if(preferences.getItem(prefix+k)===v)memory.delete(k);
 else memory.set(k,v);
}
export function decode(raw){
 return /^[0-3][0-3]$/.test(raw)?[+raw[0],+raw[1]]:[3,3];
}
const won=i=>get('seal'+i)==='1';
const count=()=>acts.filter((_,i)=>won(i)).length;
const btn=(key,text,on)=>`<button data-rp="${key}" ${on===undefined?'':'aria-pressed="'+on+'"'}>${text}</button>`;
// Dựng lại lời nhắc từ chính vai và đạo cụ đang có, kể cả sau khi tải lại.
export function rehearsalHint(id,[actor,cue]){
 const a=acts[id];
 if(actor===3)return 'Chọn một bạn rối nhé.';
 if(cue===3)return 'Chọn việc cho '+cast[actor]+' nhé.';
 if(actor!==a.actor)return cast[actor]+' có '+traits[actor]+'. Tìm bạn có '+traits[a.actor]+'.';
 if(cue!==a.cue)return 'Đúng vai rồi. '+a.clue;
 return '';
}
export function showPuppets(port,audio){
 const box=document.createElement('dialog');
 box.className='rp';box.setAttribute('aria-label','Phường rối nước');
 document.body.append(box);
 let id,pair,snapshot,view,note,previous;
 function enter(i){
  id=i;set('last'+i%4,String(i));snapshot=get('draft'+i);
  pair=decode(snapshot);view='rehearse';
  note=snapshot?(rehearsalHint(id,pair)||'Đã giữ cảnh. Bấm Diễn thử nhé.'):'';
  paint();
 }
 function stage(){
  const [actor,cue]=pair;
  return `<div class="rp-water">${theatre}${flags(id%4)}
    ${view==='end'?`<div class="rp-guests">${[1,2].map(d=>doll((actor+d)%3)).join('')}</div>`:''}
    <div class="rp-actor move${cue}">${actor===3?'':doll(actor)}
    ${cue===3?'':'<div class="rp-prop">'+props[cue]+'</div>'}</div>
    ${view==='end'?'<div class="rp-confetti" aria-hidden="true">✦ ✧ ★ ✧ ✦</div>':''}
    </div>`;
 }
 function choices(){
  const q=question(id);
  if(view==='proof')return `<strong>${q.prompt}</strong>${q.options.map((v,i)=>btn('why'+i,v)).join('')}`;
  if(view==='end')return `<strong>Đã in dấu · ${plays[id%4]} · Hồi ${1+(id>>2)}</strong>
   <p>${acts[id].end}</p>${btn('other',id<4?'Diễn hồi hai':'Diễn hồi một')}${btn('list','Xem sổ dấu')}`;
  return `<strong>Ai làm gì? Chọn rối và việc.</strong>
   ${[cast,cues].map((arr,k)=>'<div class="rp-row">'+arr.map((v,i)=>btn((k?'cue':'role')+i,(k?props[i]:doll(i))+v,pair[k]===i)).join('')+'</div>').join('')}
   ${btn('test','Diễn thử')}`;
 }
 function paint(focus){
  const list=view==='list';
  box.innerHTML=`<header>${btn('exit','‹ Chợ nổi')}${btn(list?'back':'list',list?'Về sân khấu':'Sổ dấu')}${btn('loom','Dệt cờ')}<b>${count()}/8 dấu</b>${soundButton(audio)}</header>
  ${memory.size?'<small>Máy chưa lưu được, hãy giữ thẻ này mở.</small>':''}
  ${list?`<section class="rp-book"><h2 tabindex="-1">Phường rối nước</h2>
    <p>Chọn một hồi để diễn. Mỗi hồi có một dấu riêng.</p>
    ${plays.map((v,i)=>`<div class="rp-row">${[i,i+4].map(j=>btn('act'+j,(won(j)?doll(acts[j].actor):'<span class="rp-mystery">?</span>')+v+' · '+(j<4?'I':'II')+(won(j)?' ✓':''))).join('')}</div>`).join('')}</section>`:
   `<section class="rp-play">
    <div class="rp-story"><h2 tabindex="-1">${plays[id%4]} · Hồi ${1+(id>>2)}</h2><p>${acts[id].story}</p></div>
    ${stage()}
    <div class="rp-panel">${choices()}<p role="status" tabindex="-1">${note}</p></div></section>`}`;
  box.querySelector(focus?'[data-rp="'+focus+'"]':note&&!list?'[role=status]':'h2')?.focus({preventScroll:true});
 }
 box.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.dataset.act==='chimes'){
   toggleChimes(audio);b.outerHTML=soundButton(audio);box.querySelector('[data-act=chimes]').focus();return;
  }
  const key=b.dataset.rp,n=Number(key.at(-1));
  if(key==='loom'){
   openLoom(id%4,audio,target=>{
    if(target===null||target===id%4&&view!=='list')paint('loom');
    else enter(get('last'+target)===String(target+4)?target+4:target);
   });
   return;
  }
  if(key==='exit'){box.close();return;}
  if(key==='list'){previous=view;view='list';paint();return;}
  if(key.startsWith('act')){enter(n);return;}
  if(key==='back'){if(snapshot!==get('draft'+id))enter(id);else{view=previous;paint();}return;}
  if(key==='other'){enter((id+4)%8);return;}
  if(get('draft'+id)!==snapshot){
   enter(id);note='Thẻ khác vừa đổi cảnh. Xem lại nhé.';paint();return;
  }
  const a=acts[id];
  if(key.startsWith('role')||key.startsWith('cue')){
   pair[key.startsWith('cue')?1:0]=n;snapshot=pair.join('');set('draft'+id,snapshot);
   note=key.startsWith('cue')?results[n]+'.':cast[n]+' có '+traits[n]+'.';
   audio.feedback('wood');paint(key);return;
  }
  if(key==='test'){
   note=rehearsalHint(id,pair);
   if(!note){view='proof';note=results[pair[1]]+'. Đúng cảnh rồi!';audio.feedback('cheer');}else audio.feedback('wrong');
  }
  if(key.startsWith('why')){
   const q=question(id);
   if(q.options[n]!==q.answer)note=(q.options[n]===a.detail?'Đó là việc của người khác. ':q.other===a.goal?'Đó là mục đích. ':'Đó là nguyên nhân. ')+q.hint;
   else{
    const repeat=won(id);set('seal'+id,'1');view='end';
    note=repeat?'Hồi này đã có dấu.':'Dấu mới trong sổ!';audio.feedback('festival');
   }
  }
  paint();
 };
 box.onclose=()=>box.remove();
 box.showModal();enter(get('last'+port)===String(port+4)?port+4:port);
}
export {count as puppetCount};

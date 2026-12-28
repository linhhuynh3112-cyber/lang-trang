// The game's own way to ask and to choose. Trạng Cóc asks instead of the browser,
// and long lists open as a sheet of big buttons instead of a phone's form wheel.
import {toad} from './riddle-art.js';
import {icon} from './icons.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// Resolves to true only for the yes button. Escape and the way back mean no.
export function ask({title,text='',yes='Đồng ý',no='Để sau',danger=false}){
 return new Promise(done=>{
  const el=document.createElement('dialog');let answer=false;
  el.className='ask';el.setAttribute('aria-labelledby','ask-title');
  el.innerHTML=`<div class="ask-top">${toad()}<h2 id="ask-title" tabindex="-1">${esc(title)}</h2></div>
   ${text?`<div class="ask-text">${String(text).split('\n').filter(Boolean).map(t=>'<p>'+esc(t)+'</p>').join('')}</div>`:''}
   <div class="ask-row"><button type="button" data-ask="no">${esc(no)}</button><button type="button" data-ask="yes" class="${danger?'danger':'go'}">${esc(yes)}</button></div>`;
  el.onclick=e=>{const b=e.target.closest('[data-ask]');if(b){answer=b.dataset.ask==='yes';el.close();}};
  el.onclose=()=>{el.remove();done(answer);};
  document.body.append(el);el.showModal();el.querySelector('h2').focus({preventScroll:true});
 });
}
// The <select> stays in the page and keeps its events, so rules and tests that
// read it do not change. Only the list that opens is ours.
export function pickFrom(select){
 if(select.disabled||document.querySelector('dialog.picker'))return;
 const name=select.getAttribute('aria-label')||[...(select.labels?.[0]?.childNodes||[])].filter(n=>n!==select).map(n=>n.querySelector?.('strong')?.textContent||n.textContent).join(' ').trim()||'Em chọn';
 const el=document.createElement('dialog');el.className='picker';el.setAttribute('aria-labelledby','picker-title');
 el.innerHTML=`<header><h2 id="picker-title" tabindex="-1">${esc(name)}</h2><button type="button" data-pick="" aria-label="Đóng">${icon('close')}</button></header>
  <div class="picker-list">${[...select.options].map((o,i)=>`<button type="button" data-pick="${i}" aria-pressed="${o.selected}" ${o.disabled?'disabled':''}><span>${esc(o.textContent)}</span>${o.selected?icon('check'):''}</button>`).join('')}</div>`;
 el.onclick=e=>{
  const b=e.target.closest('[data-pick]');
  if(!b){if(e.target===el)el.close();return;}
  const i=b.dataset.pick;el.close();
  if(i!==''&&Number(i)!==select.selectedIndex&&select.isConnected){select.selectedIndex=Number(i);select.dispatchEvent(new Event('change',{bubbles:true}));}
 };
 el.onclose=()=>{el.remove();if(select.isConnected)select.focus({preventScroll:true});};
 document.body.append(el);el.showModal();
 (el.querySelector('[aria-pressed=true]')||el.querySelector('h2')).focus();
}
export function liveSelects(){
 const own=e=>{const s=e.target.closest?.('select');return s&&!s.multiple&&s.size<2?s:null;};
 let start=null;
 document.addEventListener('touchstart',e=>{const t=e.touches[0];start=own(e)&&{x:t.clientX,y:t.clientY};},{passive:true,capture:true});
 document.addEventListener('touchend',e=>{
  const s=own(e),t=e.changedTouches[0];
  if(!s||!start||Math.hypot(t.clientX-start.x,t.clientY-start.y)>10)return;
  e.preventDefault();pickFrom(s);
 },{passive:false,capture:true});
 document.addEventListener('mousedown',e=>{const s=own(e);if(s&&!e.button){e.preventDefault();pickFrom(s);}},true);
 document.addEventListener('keydown',e=>{const s=own(e);if(s&&(e.key===' '||e.key==='Enter'||e.altKey&&e.key==='ArrowDown')){e.preventDefault();pickFrom(s);}},true);
}

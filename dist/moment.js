// A few big days deserve the whole screen: an egg hatches, an exam is passed, the
// village enters a new age. One tap moves on, and nothing is lost by being quick.
import {drum} from './folk-art.js';
import {cannons} from './juice.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inks=['#c33d27','#e9b13c','#1f5a6b','#5c8a3f','#f7ecd2'];
const paper=n=>Array.from({length:n},(_,i)=>`<i style="--x:${(i*37%100)}%;--c:${inks[i%5]};--d:${(i*.17%2.2).toFixed(2)}s;--t:${(2.4+i%5*.35).toFixed(2)}s;--r:${i%2?-1:1}"></i>`).join('');
// art may be markup or an element such as a painted canvas.
export function moment({art,kicker,title,line='',cta='Đi tiếp',burst='hoi'}){
 document.querySelector('dialog.moment')?.close();
 return new Promise(done=>{
  const el=document.createElement('dialog');
  el.className='moment';el.setAttribute('aria-labelledby','moment-title');
  el.innerHTML=`<div class="moment-sky" aria-hidden="true"><div class="moment-rays"></div></div><div class="moment-paper" aria-hidden="true">${paper(34)}</div>
   <div class="moment-art" aria-hidden="true"><div class="moment-drum">${drum()}</div><div class="moment-pic"></div></div>
   <p class="moment-kicker">${esc(kicker)}</p><h2 id="moment-title" tabindex="-1">${esc(title)}</h2>${line?`<p>${esc(line)}</p>`:''}
   <button type="button">${esc(cta)}</button>`;
  const box=el.querySelector('.moment-pic');if(typeof art==='string')box.innerHTML=art;else if(art)box.append(art);
  // The tap that led here must not also close it.
  const born=performance.now();
  el.onclick=e=>{if(e.target.closest('button')||performance.now()-born>450)el.close();};
  el.onclose=()=>{el.remove();done();};
  document.body.append(el);el.showModal();cannons(burst,70);const more=setTimeout(()=>el.open&&cannons(burst,46),1500);el.addEventListener('close',()=>clearTimeout(more));el.querySelector('h2').focus({preventScroll:true});
 });
}

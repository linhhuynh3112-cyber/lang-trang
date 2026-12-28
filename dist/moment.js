// A few big days deserve the whole screen: an egg hatches, an exam is passed, the
// village enters a new age. One tap moves on, and nothing is lost by being quick.
import {drum} from './folk-art.js';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inks=['#c33d27','#e9b13c','#1f5a6b','#5c8a3f','#f7ecd2'];
const paper=n=>Array.from({length:n},(_,i)=>`<i style="--x:${(i*37%100)}%;--c:${inks[i%5]};--d:${(i*.17%2.2).toFixed(2)}s;--t:${(2.4+i%5*.35).toFixed(2)}s;--r:${i%2?-1:1}"></i>`).join('');
// art may be markup or an element such as a painted canvas.
export function moment({art,kicker,title,line='',cta='Đi tiếp'}){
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
  document.body.append(el);el.showModal();el.querySelector('h2').focus({preventScroll:true});
 });
}
// Paper scraps over one spot on the map, for a house that has just been finished.
export function scraps(x,y,calm){
 if(calm||!document.body.animate)return;
 for(let i=0;i<18;i++){
  const s=document.createElement('i');s.className='scrap';s.setAttribute('aria-hidden','true');
  s.style.cssText=`left:${x}px;top:${y}px;background:${inks[i%5]}`;document.body.append(s);
  const a=i*2.4,r=34+i%5*15;
  s.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r-46}px) rotate(${i*50}deg)`,opacity:1,offset:.45},{transform:`translate(${Math.cos(a)*r*1.3}px,${Math.sin(a)*r+52}px) rotate(${i*110}deg)`,opacity:0}],{duration:950+i%4*90,easing:'ease-out',fill:'forwards'}).finished.catch(()=>{}).then(()=>s.remove());
 }
}

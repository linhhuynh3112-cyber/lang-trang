// A held phone has room above and below a wide picture. Each game adds its own sky and
// ground there; the middle, where the puzzle is, keeps its size and is never cropped.
// The extra art is always there, and turning the phone only changes how much of it shows.
const phone=typeof matchMedia==='function'?matchMedia('(max-aspect-ratio:3/4) and (min-height:620px)'):null;
phone?.addEventListener('change',()=>{
 for(const el of document.querySelectorAll('svg[data-tall]')){
  el.classList.toggle('tall-scene',phone.matches);
  el.setAttribute('viewBox',phone.matches?el.dataset.tall:el.dataset.wide);
  el.setAttribute('preserveAspectRatio',phone.matches?'xMidYMid slice':'xMidYMid meet');
 }
});
export function stretch(svg,w,h,more,above,below){
 if(!phone)return svg;
 const held=phone.matches,wide=`0 0 ${w} ${h}`,tall=`0 ${-more} ${w} ${h+more*2}`;
 return svg.replace(`viewBox="${wide}"`,`class="${held?'tall-scene':''}" data-wide="${wide}" data-tall="${tall}" viewBox="${held?tall:wide}" preserveAspectRatio="xMidYMid ${held?'slice':'meet'}" style="--tall:${((h+more*2)/w).toFixed(3)}"`)
  .replace(/>/,()=>`>${above}${below}`);
}
export const puff=(x,y,k,c)=>`<path transform="translate(${x} ${y}) scale(${k})" d="M-90 26q-34-6-26-34 10-22 34-16 4-34 40-34 24 0 34 20 22-16 44 2 10-4 20 4 34-4 38 24 2 30-32 34z" fill="${c}"/>`;
export const waves=(w,y,h,c,n=18)=>Array.from({length:n},(_,i)=>`<path d="M${Math.round((i*.618034)%1*w)} ${Math.round(y+(i*.7548777)%1*h)}q12-9 24 0t24 0" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>`).join('');
export const koi=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})" stroke="#1b2f4d" stroke-width="4" stroke-linejoin="round"><path d="M-40 0q-20-18-34-14 8 14 0 28 16 2 34-14z" fill="${c}"/><path d="M-46 0q34-32 84-4 10 4 0 8-50 28-84-4z" fill="${c}"/><circle cx="22" cy="-3" r="3" fill="#1b2f4d" stroke="none"/><path d="M-10-14q8 14 0 28" fill="none" stroke="#fff3d6"/></g>`;

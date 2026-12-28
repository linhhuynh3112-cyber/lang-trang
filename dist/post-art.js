import {letters} from './post-lessons.js';
import {address,stage,region} from './post-route.js';

export const swallow=`<svg aria-hidden="true" viewBox="0 0 124 108" fill="#194370" stroke="#102945" stroke-width="3" stroke-linejoin="round">
 <path d="M42 51L2 32L20 57L2 90L51 68"/>
 <path fill="#206da2" d="M57 47Q41 34 39 5Q71 14 77 45"/>
 <path d="M21 56Q55 48 62 34C88 4 123 35 109 62Q85 102 21 56Z"/>
 <path d="M39 63Q74 56 81 45Q93 60 110 54C107 81 70 91 39 63Z" fill="#fff5d0" stroke="none"/>
 <path fill="#ff7140" stroke="none" d="M79 48Q99 61 110 50L103 66Q89 67 79 48"/>
 <path d="M107 41L123 48L106 54" fill="#ffce38"/>
 <circle cx="92" cy="40" r="9" fill="white"/><circle cx="95" cy="41" r="6" fill="#0c1930" stroke="none"/><circle cx="96" cy="38" r="2.5" fill="white" stroke="none"/>
 <path d="M65 59Q57 69 71 82" stroke="#c43530" stroke-width="8" fill="none"/>
 <g transform="translate(56 72) rotate(9)"><rect width="38" height="26" rx="3" fill="#fff9c9"/><path d="M1 2L19 16L37 2" fill="#ffce73"/><circle cx="19" cy="15" r="5" fill="#e84d2d" stroke="none"/></g>
 <g class="post-wing"><path fill="#2f78b9" d="M67 51Q54 16 8 12L22 30L15 29L30 43L21 42Q40 67 67 51Z"/>
 <path fill="none" d="M52 43L22 30M45 47L30 43" stroke="#93eaff"/></g></svg>`;
export const kite=`<svg class="post-kite" viewBox="0 0 160 130" aria-hidden="true" stroke="#9b3628" stroke-width="3" fill="#ffd65b">
 <path fill="none" stroke="#ffda69" stroke-width="6" d="M19 47Q13 89 64 94T98 126M143 47Q151 94 90 86T65 124"/>
 <path d="M3 20Q43 9 80 26Q119 7 157 20L128 68L80 55L32 68Z" fill="#ff5934"/>
 <path d="M3 20L80 41L157 20L128 68L80 55L32 68Z"/>
 <path d="M80 17L101 45L80 79L59 45Z" fill="#088598"/>
 <path d="M80 30L85 42H97L87 50L90 62L80 55L70 62L73 50L63 42H75Z" stroke="none"/>
 <rect x="55" y="10" width="50" height="9" rx="4"/></svg>`;
export const prop=name=>`<img alt="" draggable="false" src="./assets/en/${name}.webp">`;
const coords=[[24,23],[76,23],[24,78],[76,78]];
export function airspace(t,result){
 const {n,target,slots,won}=t;
 const s=letters.stops[region(n)],fly=stage(n)===1;
 const paths=[],homes=slots.map((id,i)=>{
  const [x,y]=coords[i],lit=result?.options.includes(id);
  if(lit)paths.push(`<path d="M50 51 Q50 ${y} ${x} ${y}"/>`);
  const aim=stage(n)===0&&target===id;
  const attrs=fly&&!won?`data-post="land-${id}" aria-label="${address(n,id)}"`:'';
  const tag=attrs?'button':'div';
  return `<${tag} ${attrs} style="left:${x}%;top:${y}%" class="post-isle${lit?' trail':''}${aim?' aim':''}">
   <span class="post-rock"></span>${prop(s.art[id>>1])}${prop(id%2?'wood-house':'library')}
   ${aim?'<em>★ Đích</em>':''}<span class="post-name">${address(n,id)}</span></${tag}>`;
 }).join('');
 const [x,y]=paths.length===1?coords[slots.indexOf(result.options[0])]:[50,51];
 return `<div class="post-board">${homes}
 <svg class="post-path" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">${paths.join('')}</svg>
 <div class="post-bird" style="--x:${x}%;--y:${y}%;--side:${x<50?-1:1}">${swallow}</div></div>`;
}

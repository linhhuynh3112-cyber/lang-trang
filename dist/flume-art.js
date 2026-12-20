import {complete} from './flume-game.js';

export const points=[[150,161],[250,161],[100,232],[200,232],[300,232],[50,303],[150,303],[250,303],[350,303],[100,374],[300,374]];
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const at=(x,y,art)=>`<g transform="translate(${x} ${y})">${art}</g>`;
const use=(key,x,y)=>`<use href="#mt-${key}" x="${x}" y="${y}"/>`;
const wheel=`<g class="mt-turn" stroke="#6b3026" fill="none">
 <circle r="39" stroke-width="9"/><circle r="39" stroke="#ffc35a" stroke-width="5"/>
 ${repeat(12,i=>`<g transform="rotate(${30*i})"><path d="M0 0V39" stroke-width="4"/><path d="M1 0V39" stroke="#f19839" stroke-width="2"/><path d="M-6 34h12v11H-6z" fill="#fead50" stroke-width="2"/></g>`)}
 <circle r="9" fill="#ffe28a" stroke-width="4"/></g>`;

function plot(x,lotus,wet,grow){
 const plants=repeat(3,r=>repeat(6,i=>{
  const px=22+27*i+7*(r%2),py=14+21*r;
  if(!wet)return at(px,py,'<path d="M-9 1l7 -3 5 5 6 -3" fill="none" stroke="#a06038" stroke-width="2"/>');
  if(!lotus)return use('rice',px,py);
  return at(px,py,`<ellipse rx="12" ry="6" fill="#238454" stroke="#a5d64c"/>${(r+i)%3?'':use('flower',0,0)}`);
 }));
 return at(x,409,`<rect width="190" height="90" rx="22" fill="#844527" stroke="#633322" stroke-width="5"/>
 <rect width="190" height="76" rx="22" fill="${wet?'url(#mt-water)':'#d4914a'}" stroke="#ffdc80" stroke-width="5"/>
 <g class="${grow?'mt-grow':''}">${plants}</g>`);
}
function pipe(path,wet){
 return path.map((n,i)=>{
  const [x,y]=points[n],[a,b]=i?points[path[i-1]]:[200,90];
  const d=`M${a} ${b}L${x} ${y}${i===3?'v59':''}`;
  return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#502f21" stroke-width="21"/>
   <path d="${d}" stroke="#ffd271" stroke-width="16"/><path d="${d}" stroke="${wet?'#0598c2':'#ad6626'}" stroke-width="10"/>
   ${wet?`<path class="mt-stream" d="${d}" stroke="#cbffff" stroke-width="5" stroke-dasharray="12 16"/>`:''}</g>`;
 }).join('');
}
export function hillside(q,s,watered){
 const done=complete(s),first=!!s.built.length;
 const irrigated=t=>done||(first&&q.first===t);
 const land=['#81ba43','#79ad53','#d9ab43','#93b941'][q.place];
 return `<svg aria-hidden="true" viewBox="0 0 400 500" preserveAspectRatio="none">
 <defs>
 <linearGradient id="mt-sky" x2="0" y2="1"><stop stop-color="${done?'#282559':first?'#ec8668':'#42c5df'}"/><stop offset="1" stop-color="${done?'#cd6387':'#ffe9ab'}"/></linearGradient>
 <linearGradient id="mt-water" x2="0" y2="1"><stop stop-color="#88f8ea"/><stop offset="1" stop-color="#018daa"/></linearGradient>
 <g id="mt-hut" stroke="#672e24" stroke-width="3"><path d="M-22 0v19m44 0V0M-24 0v-24h48V0z" fill="#ffbe56"/>
 <path d="M-32 -20l15 -25h33l16 25z" fill="#c84c2e"/><path d="M-27 -25h54M-23 -32h46" stroke="#ff9448"/>
 <path d="M-8 0v-14H8V0" fill="${done?'#ffef84':'#773425'}"/></g>
 <g id="mt-pine"><path stroke="#563728" stroke-width="4" d="M0 4v-31"/><path fill="#114e44" d="M-13 -6L0 -45 14 -6Z"/><path fill="#339363" d="M-13 -6L0 -45V-11Z"/></g>
 <g id="mt-rice" stroke="#28612d" fill="none" stroke-width="3"><path d="M0 0q-3 -13 -11 -16M0 0v-20M0 0q3 -14 10 -14"/><path stroke="#ffe45d" stroke-width="6" stroke-linecap="round" d="M-3 -20l-4 6m13 -3 2 6"/></g>
 <g id="mt-flower" stroke="#f9698e" stroke-width="2" fill="#ffe3ed"><path d="M0 0Q-12 0 -13 -14Q-5 -14 0 -9Q4 -14 13 -14Q12 0 0 0"/><path d="M0 0Q-10 -9 0 -23Q10 -9 0 0" fill="#ffadbf"/></g>
 </defs>
 <rect width="400" height="210" fill="url(#mt-sky)"/>
 <circle cx="${[66,308,88,333][q.place]}" cy="45" r="27" fill="#fff3ba"/>
 <g class="mt-cloud" fill="#fffde3" opacity=".72"><ellipse cx="117" cy="46" rx="60" ry="6"/><ellipse cx="98" cy="42" rx="24" ry="10"/><ellipse cx="276" cy="31" rx="45" ry="5"/></g>
 <path fill="#447582" d="M0 85L55 52 102 94 167 27 235 106 302 49 400 112V175H0Z"/>
 <path fill="#165c56" d="M0 56L127 116 243 60 320 101 400 44V193H0Z"/>
 <path fill="url(#mt-water)" d="M146 89l18 -58h8l-5 66 45 16z"/>
 <path fill="#387144" d="M0 114Q197 60 400 116V500H0Z"/>
 ${repeat(4,i=>at(0,102+71*i,`<path fill="#89482b" d="M0 9Q200 -24 400 9V89H0Z"/>
 <path fill="${land}" stroke="#ffdd75" stroke-width="4" d="M-5 13Q200 -20 405 13V75Q200 42 -5 75Z"/>
 <path fill="none" stroke="#487c39" stroke-width="3" d="M0 25Q200 -8 400 25M0 38Q200 5 400 38M0 51Q200 18 400 51"/>`))}
 ${[12,37,112,274,364,393].map(x=>use('pine',x,117)).join('')}
 ${q.place===1?at(256,24,'<path d="M0 0q-20 12 17 25T8 72" stroke="white" fill="none" stroke-width="2"/><path d="M-25 2Q0 -26 25 2L0 15Z" fill="#ed5342" stroke="#ffe171" stroke-width="3"/>'):''}
 ${q.place===2?repeat(8,i=>at(10+54*i,129+6*(i%2),'<circle r="14" fill="#246e44"/><circle r="5" fill="#e993ef"/><circle cx="8" cy="-6" r="4" fill="#c775da"/>')):''}
 ${q.place===3?repeat(7,i=>at(35+54*i,15+5*(i%2),'<path stroke="#ffd88f" stroke-width="3" d="M0 -24V23"/><ellipse rx="10" ry="13" fill="#cf3026" stroke="#ffcb5a" stroke-width="3"/>')):''}
 ${use('hut',73,115)}${use('hut',319,106)}
 ${repeat(7,i=>use('pine',i%2?17:384,158+i*25))}
 ${plot(5,false,irrigated(0),watered&&q.first===Number(done))}${plot(205,true,irrigated(1),watered&&q.first!==Number(done))}
 ${points.map(([x,y],i)=>[x-50,x+50].map(a=>points.some(([b,c])=>b===a&&c===y-71)||(i<2&&a===200)?`<path stroke="#603820" stroke-width="4" stroke-dasharray="5 5" d="M${a} ${y-71}L${x} ${y}"/>`:'').join('')).join('')}
 ${pipe(s.path,done)}${pipe(s.built,true)}
 ${done?repeat(24,i=>`<circle class="mt-fire" style="animation-delay:-${i/9}s" cx="${(i*83)%400}" cy="${(i*37)%120}" r="2" fill="#fff38b"/>`):''}
 </svg><svg class="mt-wheel" aria-hidden="true" viewBox="-48 -48 96 96">${wheel}</svg>`;
}

import {stretch,puff,waves,koi} from './tall-scene.js';
import {side} from './rail-game.js';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const palettes=[
 ['#51cbd5','#ffdb90','#ed537b','#e34844'],
 ['#f57b5b','#ffdf99','#98c543','#146956'],
 ['#224675','#fa9485','#ffc553','#007d93'],
 ['#242454','#b278ad','#ffd4a0','#af3455']
];
function valley(i){
 const [sky,light,leaves,roof]=palettes[i];
 return `<defs>
 <linearGradient id="rt-sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset=".42" stop-color="${light}"/></linearGradient>
 <linearGradient id="rt-lake" x2="0" y2="1"><stop stop-color="#39b7b0"/><stop offset="1" stop-color="#144165"/></linearGradient>
 </defs>
 <rect width="480" height="274" fill="url(#rt-sky)"/>
 <circle cx="358" cy="51" r="40" fill="#fff2b433"/><circle cx="358" cy="51" r="27" fill="#fff1be"/>
 ${i>1?repeat(22,n=>`<circle cx="${n*83%480}" cy="${n*13%74}" r="${1+n%2}" fill="white"/>`):
 '<path fill="#fff9d5" opacity=".77" d="M-5 46Q9 23 36 31Q64-17 93 31Q125 9 149 46ZM269 29Q287 10 301 20Q311 4 337 29Z"/>'}
 <path fill="#456485" d="M0 91L84 46L112 68L187 22L249 62L284 36L371 96L430 44L500 83V175H0Z"/>
 <path fill="#94b3b3" d="M187 22L204 56L182 48L149 70ZM284 36L305 67L287 57L270 62Z"/>
 <path fill="#205a66" d="M0 58Q54 53 148 123Q222 41 310 101Q391 43 480 79V197H0Z"/>
 <path fill="url(#rt-lake)" d="M0 130H480V274H0Z"/>
 ${repeat(38,n=>`<path d="M${n*113%480} ${165+n*17%110}h${9+n%5*4}" stroke="${n%3?'#7cdac4':'#ffd677'}" stroke-width="3" stroke-linecap="round" opacity=".6"/>`)}
 <path fill="#387855" d="M0 90L83 114L60 212L0 236ZM480 73L404 110L425 229L480 250Z"/>
 ${[0,407].map(x=>`<g transform="translate(${x} 57)" stroke="#542744" stroke-width="3">
 <path fill="#ffbb59" d="M13 42H63V88H13Z"/><path fill="#352345" d="M26 88V66Q38 48 50 66V88Z"/>
 <path fill="${roof}" d="M-2 26Q16 37 28 13H48Q58 37 78 26L64 48H12Z"/>
 <path fill="none" stroke="#ffd66b" d="M6 36H70"/>
 <path d="M38 13V-16"/><path fill="#ee383d" d="M38-16L65-9L38 1Z"/></g>`).join('')}
 ${repeat(12,n=>`<g transform="translate(${n*49%500} ${260+n%3*7})"><path stroke="#1a384a" stroke-width="6" d="M0 25V-15"/><circle cy="-6" r="23" fill="#124555"/>
 <circle cx="6" cy="-13" r="15" fill="${leaves}"/><circle cx="-9" cy="-18" r="8" fill="#fff5a7"/></g>`)}
 <path fill="none" stroke="#723839" stroke-width="10" d="M69 144V242M183 144V234M297 144V234M411 144V242"/>
 <path fill="none" stroke="#ec9a48" stroke-width="5" d="M69 218L183 144L297 218L411 144M69 144L183 218L297 144L411 218"/>`;
}
const engine=`<g stroke="#462039" stroke-width="3" stroke-linejoin="round">
 <path fill="#f5ae44" d="M-26-8V-43H2V-32H20Q32-27 26-8Z"/>
 <path fill="#d93233" d="M-31-39V-48H6V-39ZM-30-14H31L35-6H-30Z"/>
 <rect x="-20" y="-35" width="15" height="15" rx="3" fill="#9fe7db"/>
 <path fill="#167771" d="M11-32L7-47H23L19-32Z"/>
 <circle cx="27" cy="-24" r="6" fill="#fffab0"/>
 ${[-17,3,21].map(x=>`<circle cx="${x}" cy="-5" r="8" fill="#372749"/><circle cx="${x}" cy="-5" r="3" fill="#ffcf55" stroke="none"/>`).join('')}
 <path d="M-17-5H21" stroke="#ffc64a"/>
 <path fill="#fff4d9" stroke-width="1" d="M-22-32H-7V-21H-22ZM-22-32L-14-26L-7-32"/>
 </g>`;
const arc=bottom=>`c35 0 26 ${bottom?66:-66} 57 ${bottom?66:-66}s22 ${bottom?-66:66} 57 ${bottom?-66:66}`;
export function railway(q,s,moving){
 const arrived=s.step==='stop'||s.step==='won';
 const route='M38 144H69'+repeat(3,i=>arc(side(s.path,i)))+'H440';
 const track=(d,active)=>`<path d="${d}" stroke="#382b45" stroke-width="14"/><path d="${d}" stroke="${active?'#ffbc32':'#8f8ba1'}" stroke-width="9"/>
 <path d="${d}" stroke="${active?'#fff6b4':'#d4cac2'}" stroke-width="6" stroke-dasharray="3 7"/>`;
 const [top,,leaf]=palettes[q.station],svg=`<svg viewBox="0 0 480 274" aria-hidden="true">${valley(q.station)}
 <g fill="none" stroke-linejoin="round">
 ${repeat(3,i=>track('M'+(69+114*i)+' 144'+arc(!side(s.path,i)),false))}
 ${track(route,true)}</g>
 ${repeat(3,i=>repeat(2,j=>{
  const closed=s.first!==null&&s.step!=='stop'&&i===q.gate&&side(s.first,i)===j;
  const on=side(s.path,i)===j;
  return `<g transform="translate(${126+i*114} ${j?210:78})">
   <circle r="20" fill="${closed?'#aa2431':on?'#ffe481':'#383156'}" stroke="${on?'#663015':'#fff9dc'}" stroke-width="3"/>
   <text fill="${on?'#412339':'white'}" text-anchor="middle" y="9" font-size="26" font-weight="800">${closed?'×':q.tracks[i][j]}</text></g>`;
 }))}
 <g>${moving?`<animateMotion dur="2.6s" fill="freeze" path="${route}"/>`:
   ''}
 <g transform="translate(${moving?'0 0':arrived?'440 144':'38 144'})">${engine}</g></g></svg>`;
 return stretch(svg,480,274,190,
  `<rect y="-192" width="480" height="194" fill="${top}"/>${q.station>1?repeat(26,n=>`<circle cx="${n*83%480}" cy="${-8-n*37%176}" r="${1+n%2}" fill="white"/>`):puff(110,-70,.8,'#fff9d5cc')+puff(370,-104,.7,'#fff9d5cc')}`,
  `<rect y="272" width="480" height="194" fill="#144165"/>${waves(440,310,144,'#4fa9b5')}${koi(120,350,.8,'#f08a3c')}${koi(330,388,.65,'#fff3d6')}${[60,250,410].map((x,i)=>`<g transform="translate(${x} ${396-i%2*52})" stroke="#1a384a" stroke-width="3"><ellipse rx="34" ry="13" fill="#387855"/><path d="M0 4Q-26 0-24-18-8-14 0 0 8-14 24-18 26 0 0 4zM0 4Q-14-12 0-30 14-12 0 4z" fill="${leaf}"/></g>`).join('')}`);
}

import {stretch,puff} from './tall-scene.js';
// Original layered woodcut. The four sentence slots also drive the miniature.
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const flower=(x,y,r,c)=>`<g transform="translate(${x} ${y})">
 ${many(5,i=>`<circle transform="rotate(${72*i})" cy="-${r}" r="${r*.85}" fill="${c}"/>`)}
 <circle r="${r*.64}" fill="#ffda58"/></g>`;
const places=[
 `<path fill="#4ab6ba" d="M0 139Q103 114 245 150L400 134V217H0Z"/>
 ${many(10,i=>`<path stroke="#c5ffe8" stroke-linecap="round" stroke-width="4" d="M${i*44-12} ${153+i%3*16}h25"/>`)}
 <path fill="#576078" d="M4 168l12-24 37-4 12 24zM29 178l13-15 21-3 16 14zM322 173l12-24 37 4 16 23z"/>
 <path fill="#f77b37" d="M76 157q13-13 28 0l12-7v14l-12-7q-14 11-28 0"/>`,
 `<g stroke="#692f36" stroke-width="4" stroke-linejoin="round">
 <path fill="#b45931" d="M12 146V79H151V146Z"/><path fill="#ffbf5c" d="M21 129V84H145V129Z"/>
 <path fill="#492944" d="M65 128V91H103V128Z"/>
 <path fill="#bb3539" d="M0 90L37 41L129 41L175 90Z"/>
 <path fill="none" stroke="#ffae53" d="M2 83H166M20 65H147M30 53H136"/>
 <path stroke-width="10" d="M24 139V184M135 139V178"/>
 <path fill="#e39954" d="M67 130L104 130L84 183H32Z"/>
 <path d="M59 142h40M51 155h42M41 169h47"/></g>`,
 `<path fill="#572942" d="M2 195Q63 168 54 104L10 52L65 91L86 20L82 77L178 32L91 100Q57 169 105 191Z"/>
 ${many(23,i=>`<circle cx="${i*61%206}" cy="${12+i*13%52}" r="${21+i%3*6}" fill="${['#dd4567','#fe8e87','#ffa7aa'][i%3]}"/>`)}
 ${many(22,i=>flower(i*47%200,i*29%78,4,'#ffdfbf'))}
 <g class="bp-float">${many(8,i=>flower(12+i*43,90+i*39%79,3,'#ff8497'))}</g>`
];
function actor(x,blue,action){
 const robe=blue?'#2677ad':'#b42d55';
 return `<g transform="translate(${x} 157)">
 <ellipse cy="38" rx="39" ry="6" fill="#3b1438" opacity=".32"/>
 <g stroke="#371e38" stroke-width="3" stroke-linejoin="round">
 <path stroke-width="12" stroke-linecap="round" d="M-9 18l-3 15h-5M9 18l4 15h5"/>
 <path fill="${robe}" d="M-16 -16Q-24 1 -23 27H23L15 -16Z"/>
 <path fill="none" stroke="#ffd46d" stroke-width="5" d="M-19 13h38M-10-14L3 3L14-11"/>
 <path fill="#351f3b" d="M-28 -18Q-41 -66 0 -73Q40 -71 30 -18L33 1L13 -9H-16L-32 1Z"/>
 <ellipse cy="-36" rx="28" ry="24" fill="#ffbe85"/>
 <path fill="#351f3b" d="M-30-36Q-30-70 3-67L30-53L27-35L12-52L6-45L2-52Q-9-39-30-36Z"/>
 <path fill="${robe}" d="M-32-50L-29-66Q0-84 29-66L32-50Q0-64-32-50Z"/>
 <path fill="none" stroke="#ffdd84" d="M-29-58L-17-63L-10-60L0-67L10-60L17-63L29-58"/>
 <path stroke-width="5" stroke-linecap="round" d="M-11-35v5M11-35v5"/>
 <path fill="#eb5260" d="M-6-26h12Q0-16-6-26Z"/>
 <path stroke="#f77f67" stroke-linecap="round" stroke-width="5" d="M-20-26h4M16-26h4"/>
 <path stroke-width="12" stroke-linecap="round" stroke="${robe}" d="M-15 -5l-12 13M15 -5l15 4"/>
 <circle cx="-27" cy="8" r="6" fill="#ffbe85"/><circle cx="30" cy="-1" r="6" fill="#ffbe85"/>
 ${[
 `<g class="bp-beat"><path d="M-30 10l15-26M30 2L18-18" stroke-width="4"/><path stroke="#ffb538" stroke-width="8" stroke-linecap="round" d="M-15-16v1M18-18v1"/></g>
 <path fill="#bf2b32" d="M-20 2Q-25 14-19 24H19Q25 14 20 2Z"/><ellipse cy="3" rx="20" ry="7" fill="#ffde84"/>
 <path stroke="#ffd562" d="M-19 14l7 6 6-6 6 6 6-6 6 6 7-6" fill="none"/>`,
 `<path d="M28 3l19-75"/><g class="bp-float"><path stroke="#ffda60" d="M44-20V-8"/>
 <circle cx="44" cy="-44" r="32" fill="#ffbe3460" stroke="none"/>
 <rect x="29" y="-64" width="30" height="39" rx="12" fill="#f64c34"/><ellipse cx="44" cy="-45" rx="7" ry="18" fill="#ffdc58" stroke="none"/>
 <path stroke="#ffe48a" d="M30-53H58M30-36H58"/></g>`,
 `<path stroke-width="1.8" fill="none" d="M30 0Q67-67 35-120"/><g class="bp-float">
 <path stroke="#ffefaf" fill="none" d="M36-103Q63-99 59-78T79-59"/>
 <path fill="${blue?'#71f4e1':'#ffc348'}" d="M10-125L35-146L61-125L35-98Z"/><path fill="#ee5540" d="M10-125H61L35-98Z"/><path d="M35-146V-99"/></g>`
 ][action]}</g>${flower(-26,-56,5,'#ffe9c5')}</g>`;
}
// held: the postcard being made may fill a phone. Small ones in the album never do.
export function printScene([time,place,who,action],seal=null,held=false){
 const sky=['#5ecadb','#e0636b','#222651'][time];
 const svg=`<svg viewBox="0 0 400 218" aria-hidden="true">
 <rect width="400" height="218" fill="${sky}"/>
 <circle cx="337" cy="${[58,85,44][time]}" r="27" fill="#fff2ae"/>
 ${time===2?many(21,i=>`<circle cx="${19*i}" cy="${6+i*53%86}" r="1.8" fill="white"/>`):
 '<path d="M0 95Q39 59 60 81Q94 35 143 85L250 105Q300 83 400 76V144H0Z" fill="#ffecbb" opacity=".7"/>'}
 <path fill="#447084" d="M0 121L81 64L148 108L248 43L343 115L400 84V192H0Z"/>
 <path fill="#196460" d="M0 142Q58 69 171 130Q296 77 400 118V210H0Z"/>
 <path fill="#8bb24a" d="M0 130Q125 151 400 125V218H0Z"/>
 ${places[place]}
 <path fill="${time===2?'#28656a':'#528948'}" d="M0 193Q205 143 400 190V218H0Z"/>
 <ellipse cx="215" cy="193" rx="127" ry="19" fill="${time===2?'#49888b':'#eabe69'}"/>
 ${time===2?'<rect width="400" height="218" fill="#27215c" opacity=".34"/>':''}
 ${who===2?actor(154,false,action)+actor(264,true,action):actor(213,who===1,action)}
 ${many(17,i=>flower(i*83%395,202+i*23%19,3+i%3,i%2?'#ff9b81':'#fff9da'))}
 ${seal!==null?`<g class="bp-seal"><circle cx="52" cy="57" r="34" fill="${['#b62937','#006555','#204a87','#78247a'][Math.floor(seal/2)]}" stroke="#fff1a4" stroke-width="4"/>
 ${seal%2?'<path fill="#ffe899" d="M52 29L59 48L80 48L62 61L69 81L52 69L35 81L42 61L24 48L45 48Z"/>':flower(52,57,13,'#fff4be')}</g>`:''}</svg>`;
 if(!held)return svg;
 const land=time===2?'#1f4a5c':'#528948',path=time===2?'#3a6f7e':'#eabe69';
 return stretch(svg,400,218,160,
  `<rect y="-162" width="400" height="164" fill="${time===2?'#24204f':sky}"/>${time===2?many(24,i=>`<circle cx="${i*67%400}" cy="${-6-i*31%150}" r="1.8" fill="white"/>`):puff(90,-44,.6,'#ffecbbcc')+puff(300,-72,.5,'#ffecbbcc')}`,
  `<rect y="216" width="400" height="164" fill="${land}"/><path d="M150 216q90 30 40 60t30 110h70q-60-64-10-114t-40-58z" fill="${path}"/>${many(26,i=>flower(Math.round((i*.618)%1*390),Math.round(228+(i*.7549)%1*140),4+i%3,i%2?'#ff9b81':'#fff9da'))}`);
}

import {stretch,puff} from './tall-scene.js';
// Original miniature landscape. The trays stay vertical as the beam tilts.
const colors=['#f46b89','#76bc46','#ffb42f','#fff0be'];
const fruit=(id,x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="11" ry="12" fill="${colors[id]}" stroke="#793c23" stroke-width="2"/><path fill="#236850" d="M0 -9Q3 -23 16 -17Q14 -8 0 -9"/><circle cx="-4" cy="-4" r="3" fill="#fff" opacity=".6"/></g>`;
export const basket=id=>`<g>${[-22,0,22].map(x=>fruit(id,x,-18)).join('')}${fruit(id,-10,-31)}${fruit(id,12,-30)}
 <path fill="#d8863b" stroke="#713621" stroke-width="3" d="M-39 -12H39L30 23H-30Z"/>
 <path stroke="#ffce6f" stroke-width="5" d="M-40 -10H40M-34 2H34M-31 14H31"/>
 <path stroke="#893a27" stroke-width="3" d="M-24 -7L-20 21M24 -7L20 21M0 -7V21"/></g>`;
const hills=`<defs>
 <linearGradient id="cmSun" x2="0" y2="1"><stop stop-color="#64ccd2"/><stop offset=".63" stop-color="#ffdfa4"/></linearGradient>
 <linearGradient id="cmFields" x2="0" y2="1"><stop stop-color="#ffda66"/><stop offset="1" stop-color="#629639"/></linearGradient></defs>
 <rect width="600" height="304" fill="url(#cmSun)"/><circle cx="445" cy="68" r="46" fill="#fff5c0"/>
 <g fill="#ffffea" opacity=".75"><path d="M24 69q12 -25 52 -19q41 -67 87 0q48 -8 55 19Z"/><path d="M356 91q20 -25 51 -15q28 -30 58 0q50 -12 73 15Z"/></g>
 <path fill="#659da0" d="M0 133L96 77L151 117L265 37L345 121L404 88L600 166V304H0Z"/>
 <path fill="#357f72" d="M0 82Q74 76 184 166Q220 188 361 118T600 97V304H0Z"/>
 <path fill="url(#cmFields)" d="M0 148Q88 124 201 177T423 179Q502 127 600 128V304H0Z"/>
 ${Array.from({length:6},(_,i)=>`<path transform="translate(0 ${i*21})" d="M0 151Q96 135 185 181T416 190Q512 135 600 138" stroke="#366d46" fill="none" stroke-width="9"/><path transform="translate(0 ${i*21})" d="M0 146Q96 130 185 176T416 185Q512 130 600 133" stroke="#f4d24e" fill="none" stroke-width="4"/>`).join('')}
 ${[0,1,2,3].map(i=>`<g transform="translate(${[2,74,470,540][i]} ${[151,166,158,140][i]})"><path fill="#8a4430" d="M7 0H50V52H45V31H12V52H7Z"/><path fill="#ffcf78" d="M9 0H49V27H9Z"/><path fill="#532d31" d="M16 8H25V23H16ZM32 8H42V27H32Z"/><path fill="#a73730" stroke="#602738" stroke-width="3" d="M-3 2L13 -21H42L60 2Z"/></g>`).join('')}`;
const pan=(x,y,load)=>`<g transform="translate(${x} ${y})">
 <path d="M-73 106L0 0L73 106" fill="none" stroke="#502535" stroke-width="4"/>
 <path d="M-78 106H78Q66 129 0 129T-78 106" fill="#ae5329" stroke="#562839" stroke-width="4"/>
 <path d="M-76 106H76" stroke="#ffce6e" stroke-width="7"/>
 ${load}</g>`;
const weight=(n,i)=>Array.from({length:n},(_,j)=>{
 const w=[38,30,23][i],x=[-46,0,40][i],y=102-j*[13,11,9][i];
 return `<rect x="${x-w/2}" y="${y-[13,11,9][i]}" width="${w}" height="${[13,11,9][i]}" fill="${['#29375a','#b8382d','#ffd966'][i]}" stroke="#fff2bf" rx="3"/>`;
}).join('');
function host(id,done){
 const blossoms=Array.from({length:15},(_,i)=>`<circle cx="${(i*67)%108-46}" cy="${Math.sin(i*1.8)*18}" r="${7+i%6}" fill="${['#ffc6b3','#ffa3a4','#f98282'][i%3]}"/>`).join('');
 const color=['#ba3658','#007466','#aa4626','#543e86'][id];
 return `<g transform="translate(55 239)">
 <path d="M-20 45L-25 -12L-45 -30M-25 -1L7 -42" fill="none" stroke="#70382e" stroke-width="9"/>
 <g transform="translate(-13 -44)">${blossoms}</g></g>
 <g transform="translate(546 226)" stroke="#47283a" stroke-width="3">
 <ellipse cy="62" rx="55" ry="8" fill="#244037" opacity=".5" stroke="none"/>
 <path d="M-24 60L-19 40H18L23 60Z" fill="#182744"/>
 <path d="M-19 12L-42 35L-31 44L-22 38L-26 53H27L21 31L33 38L41 25L18 10Z" fill="${color}"/>
 <path d="M-17 16L3 31L15 19M-21 44H21" stroke="#ffd879" stroke-width="5" fill="none"/>
 <circle r="35" cy="-13" fill="#282236"/>
 <ellipse rx="31" ry="26" cy="-6" fill="#ffd093"/>
 <path fill="#292238" d="M-31 -4L-32 -25L24 -32L31 -5L14 -23Q1 -7 -31 -4Z"/>
 <path d="M-16 -3v5M12 -3v5M-7 7q6 8 12 0" stroke-width="4" stroke-linecap="round" fill="none"/>
 <path d="M-42 -24Q-31 -65 6 -53Q31 -49 38 -25L11 -29Z" fill="${color}"/>
 <path d="M-36 -30L-23 -38L-12 -31L0 -41L11 -33L19 -40L29 -31" fill="none" stroke="#ffe495" stroke-width="4"/>
 <circle cx="-37" cy="35" r="7" fill="#ffd093"/>
 <circle cx="38" cy="27" r="7" fill="#ffd093"/>
 ${done?`<g class="cm-flag"><path d="M38 36V-108" stroke-width="5"/><path d="M38 -106Q12 -121 -24 -105L-12 -86L-24 -65Q9 -79 38 -66Z" fill="${color}" stroke="#fff09e"/><path d="M7 -103L21 -91L7 -78L-6 -91Z" fill="#ffdd6f" stroke="none"/></g>`:''}</g>`;
}
export function picture(id,s,diff){
 const d=Math.sign(diff)*29;
 const load=`<g transform="translate(0 78)">${basket(id)}</g>`;
 const scale=`<path d="M255 269H345L315 249L307 70H293L285 249Z" fill="#a04a28" stroke="#582738" stroke-width="5"/>
 <path stroke="#562839" stroke-width="17" stroke-linecap="round" d="M137 ${76-d}L463 ${76+d}"/>
 <path stroke="#ffc456" stroke-width="7" d="M137 ${76-d}L463 ${76+d}"/>
 <circle cx="300" cy="76" r="15" fill="#ffb540" stroke="#73342e" stroke-width="6"/>
 ${pan(137,76-d,load)}${pan(463,76+d,s.w.map(weight).join(''))}`;
 const cable=`<path stroke="#3a2834" stroke-width="5" d="M0 98L600 18"/>
 <g class="${s.stage===3?'cm-arrival':''}"><g transform="translate(112 83)">
 <circle r="11" fill="#ffce72" stroke="#582738" stroke-width="5"/>
 <path d="M-98 134L0 0L98 134" stroke="#552539" stroke-width="5" fill="none"/>
 <g transform="translate(-47 30)">${load}</g>
 ${s.ids.map((i,j)=>`<rect x="0" width="71" y="${101-29*j}" height="28" rx="7" stroke="#703639" stroke-width="3" fill="#ffe0a0"/><text x="35" y="${121-29*j}" font-size="19" fill="#4d2732" text-anchor="middle">${String.fromCharCode(65+i)}</text>`).join('')}
 <path d="M-101 131H101L87 157H-87Z" fill="#b83f2b" stroke="#602638" stroke-width="5"/>
 <path d="M-91 142H91" stroke="#ffcc56" stroke-width="6"/></g></g>`;
 const svg=`<svg aria-hidden="true" viewBox="0 0 600 304">${hills}${s.stage<2?scale:cable}${host(id,s.stage===3)}</svg>`;
 return stretch(svg,600,304,210,
  `<rect y="-212" width="600" height="214" fill="#64ccd2"/>${puff(130,-60,.9,'#ffffeacc')}${puff(470,-96,.75,'#ffffeacc')}<g fill="none" stroke="#2b5d78" stroke-width="5" stroke-linecap="round"><path d="M270-40q12-14 24 0 12-14 24 0M330-74q9-11 18 0 9-11 18 0"/></g>`,
  `<rect y="302" width="600" height="214" fill="#629639"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M0 ${312+i*30}Q180 ${290+i*30} 330 ${316+i*30}T600 ${306+i*30}" stroke="#366d46" stroke-width="9" fill="none"/><path d="M0 ${306+i*30}Q180 ${284+i*30} 330 ${310+i*30}T600 ${300+i*30}" stroke="#f4d24e" stroke-width="4" fill="none"/>`).join('')}${[70,190,330,450,560].map((x,i)=>`<g transform="translate(${x} ${350+i%3*32})" stroke="#793c23" stroke-width="3"><circle r="20" cy="-12" fill="#f46b89"/><circle r="15" cx="-16" cy="2" fill="#ffa3a4"/><circle r="15" cx="16" cy="2" fill="#ffc6b3"/><path d="M0 10v24" stroke-width="7"/></g>`).join('')}`);
}

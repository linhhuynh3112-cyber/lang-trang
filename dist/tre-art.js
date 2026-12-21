import {lengths} from './tre-game.js';
const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const palettes=[['#1a696f','#ffe290','#529646'],['#39235b','#ff9585','#246071'],['#a54a42','#ffd57a','#267769'],['#224f79','#96e4de','#306d74']];
const lantern='<path d="M0-27v54" stroke="#ffb237" stroke-width="5"/><ellipse rx="16" ry="20" fill="#ff6242"/><ellipse rx="7" ry="19" fill="#ffce56"/>';
const calf=`<g stroke="#381e37" stroke-width="4" stroke-linejoin="round">
 <path d="M-17-36Q-57-45-54-20" fill="none"/><path d="M-57-26l9 2-6 9Z" fill="#392440"/>
 <path d="M-29-27v25h11l5-22M5-27v25h11l5-22" fill="#553555"/>
 <ellipse cx="-9" cy="-35" rx="33" ry="22" fill="#654969"/>
 <path d="M-33-51h34l-3 24-27-3Z" fill="#f25135" stroke="#ffc547"/>
 <path d="M18-53Q-8-48-10-81Q4-61 21-68M37-58Q59-55 64-79Q68-47 33-47" fill="#ffe8aa"/>
 <path d="M14-54Q-14-64-6-49T14-45M48-54Q72-64 65-49T43-45" fill="#d0797d"/>
 <rect x="4" y="-70" width="52" height="53" rx="23" fill="#745978"/>
 <ellipse cx="34" cy="-29" rx="25" ry="14" fill="#ffba99"/>
 <g fill="#241934" stroke="none"><ellipse cx="23" cy="-48" rx="6" ry="9"/><ellipse cx="48" cy="-48" rx="5" ry="8"/><circle cx="29" cy="-30" r="2.7"/><circle cx="44" cy="-30" r="2.7"/></g>
 <path d="M31-23q5 4 10 0" fill="none" stroke-width="2"/>
 <g fill="white" stroke="none"><circle cx="25" cy="-52" r="3"/><circle cx="49" cy="-51" r="3"/></g></g>`;
const cargo=[
 '<path d="M0 0Q-48-4-37-30Q-4-35 0 0Q0-43 38-48Q45-8 0 0" fill="#a6ed5b"/>',
 lantern,
 '<path d="M-34 6l34-25L34 6ZM-34-7l34-25L34-7Z" fill="#df4727" stroke="#ffaf4f" stroke-width="4"/>',
 '<path d="M0 12V-58" stroke="#faecae" stroke-width="5"/><path d="M2-58l43 18-43 15Z" fill="#ef4545" stroke="#ffcd59" stroke-width="4"/>'
];
export function river(id,s,q,at,trial){
 const [sky,light,hill]=palettes[id],unit=460/q.total;
 const x=q.marks.map(v=>70+(v-q.marks[0])*unit);
 const pieces=lengths(s,q),win=s.phase===4;
 const move=at<0?3:at;
 const skyDetail=repeat(10,i=>`<path transform="translate(${(i*281)%630} ${-35-i*45})" d="M-74 0q-4-20 23-19q24-54 61-10q44-9 48 17l21 12Z" fill="#fff8b7" opacity=".34"/>`);
 const lilies=repeat(9,i=>`<g transform="translate(${(84+i*247)%580} ${463+i*39})">
  <ellipse rx="58" ry="13" fill="#0b3754"/><ellipse cy="-7" rx="53" ry="14" fill="#5fba76"/>
  <path d="M0-6Q-41-8-43-38Q-17-38 0-6Q19-43 42-38Q39-9 0-6" fill="#ff87a5"/>
  <path d="M0-6Q-28-24 0-56Q27-26 0-6" fill="#ffdfcc"/><ellipse cy="-12" rx="10" ry="5" fill="#ffae24"/></g>`);
 return `<svg viewBox="0 0 600 420" aria-hidden="true">
 <defs><linearGradient id="tre-sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="${light}"/></linearGradient>
 <linearGradient id="tre-river" x2="0" y2="1"><stop stop-color="#168582"/><stop offset="1" stop-color="#102b51"/></linearGradient></defs>
 <rect x="-600" y="-540" width="1800" height="710" fill="${sky}"/><rect width="600" height="205" fill="url(#tre-sky)"/>
 ${skyDetail}
 <path d="M-20-78Q275 18 620-79" fill="none" stroke="#472032" stroke-width="5"/>
 ${repeat(9,i=>`<g transform="translate(${32+i*67} ${-10-2.65*(i-4)**2})">${lantern}</g>`)}
 <circle cx="370" cy="69" r="46" fill="#fff3af"/><path d="M0 90L93 29L162 113L268 45L335 113L444 75L600 135V200H0" fill="${hill}"/>
 ${repeat(5,i=>`<path d="M0 ${95+i*15}q110 -50 255 45T600 100" stroke="#b3d363" opacity=".55" fill="none" stroke-width="6"/>`)}
 <path d="M0 177Q130 146 210 164T420 146L600 122V215H0" fill="#123f4c"/>
 <rect x="-600" y="190" width="1800" height="760" fill="url(#tre-river)"/>
 ${repeat(80,i=>`<path d="M${i*47%600} ${194+i*29%440}h${14+i%32}" stroke="#85ebcc" stroke-width="3" opacity=".4"/>`)}
 ${lilies}
 <path fill="#ead18a" d="M448 149V74H556V149Z"/><path fill="#622941" d="M492 149v-50h26v50Z"/>
 <path fill="${win&&id===2?'#ff652e':'#512440'}" d="M425 79Q462 76 500 26Q534 74 581 76L548 92H455Z"/>
 <g transform="translate(465 118) scale(.57)">${lantern}</g>
 ${[0,600].map((a,i)=>`<g transform="translate(${a} 0) scale(${i?-1:1} 1)"><path d="M0 200h70v79L0 307" fill="#885035"/><path d="M0 196h73v17H0" fill="#aac948"/></g>`).join('')}
 ${x.map((a,i)=>`<g transform="translate(${a} 200)"><path d="M-12 0L-16 99H16L12 0Z" fill="#653544" stroke="#e99f49" stroke-width="4"/><path d="M-22 27L20 33M-22 39L20 45" stroke="#ffd47c" stroke-width="6"/>
 <rect x="-32" y="67" width="64" height="50" rx="10" fill="${s.pins.includes(i)?'#b03534':'#0b253c'}" stroke="#ffe7a0" stroke-width="3"/><text y="104" font-size="36">${q.marks[i]}</text></g>`).join('')}
 ${pieces.map((v,i)=>`<g transform="translate(${x[i]} 200)">
 <rect y="-5" width="${x[i+1]-x[i]}" height="20" fill="none" stroke="white" stroke-dasharray="5 6" stroke-width="3"/>
 ${trial&&(at===-1||i<=at)?`<rect y="-3" width="${v*unit}" height="20" rx="6" fill="${i===at?'#ff7455':'#e4ad45'}" stroke="#532e39" stroke-width="3"/>${repeat(v,j=>`<path d="M${unit*(j+.5)} 0v14" stroke="#fff39f" stroke-width="4"/>`)}`:''}
 <text x="${(x[i+1]-x[i])/2}" y="57" font-size="31">${i+1}</text></g>`).join('')}
 ${win?`<g class="tre-gift"><path d="M38 160Q198 116 345 162V182H38Z" fill="#173936"/>
 ${repeat(5,i=>`<g transform="translate(${65+64*i} ${146+(i-2)**2*4}) scale(.94)">${cargo[id]}</g>`)}</g>`:''}
 ${at>=0&&trial&&x[at]+pieces[at]*unit>x[at+1]?`<path d="M${x[at+1]} 195v26" stroke="#fff" stroke-width="6"/>`:''}
 <g class="tre-walk" style="--walk:${x[move]-70}px"><g transform="translate(70 194) scale(.96)">${calf}<g class="${win?'tre-drop':''}" transform="translate(-22 -58) scale(.7)">${cargo[id]}</g></g></g>
 <g transform="translate(70 350)">
 ${pieces.map((v,i)=>`<g transform="translate(${[0,s.a,s.b][i]*unit} 0)"><rect width="${v*unit}" height="44" rx="7" stroke="#241b39" stroke-width="3" fill="${['#a03442','#126556','#62479a'][i]}"/><text font-size="30" x="${v*unit/2}" y="33">${v}</text></g>`).join('')}
 ${[s.a,s.b].map((v,i)=>`<text x="${v*unit}" y="-4" font-size="28">${i?'B':'A'}</text>`).join('')}</g></svg>`;
}

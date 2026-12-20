import {shows} from './lion-grade4.js';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const eye=`<path fill="#fff3ce" d="M-38 1Q-30-54 12-40L36-50Q36-26 29-23A34 34 0 1 1-38 1"/>
 <circle r="27" fill="#36c5bd"/><circle r="20" fill="#251c39"/><circle cx="6" cy="-7" r="7" fill="white" stroke="none"/>
 <path d="M-22-31Q-4-49 20-36" fill="none" stroke="#ffc545" stroke-width="7"/>`;
export function theatre(id,lit){
 const color=shows[id][2];
 return `<svg viewBox="0 0 400 370" aria-hidden="true" stroke="#481e39" stroke-width="4" stroke-linejoin="round">
 <defs>
  <radialGradient id="lan-glow"><stop stop-color="#fff694"/><stop offset="1" stop-color="#ffc34c" stop-opacity="0"/></radialGradient>
  <linearGradient id="lan-moon" x2="0" y2="1"><stop stop-color="#fffdda"/><stop offset="1" stop-color="#ffbe57"/></linearGradient>
 </defs>
 <g stroke="none"><circle fill="url(#lan-glow)" cx="250" cy="78" r="135"/><circle fill="url(#lan-moon)" cx="250" cy="78" r="56"/>
 ${repeat(28,i=>`<circle cx="${i*173%394}" cy="${i*73%139}" r="${i%3+1}" fill="#ffe594"/>`)}
 <path fill="#43316a" d="M0 132Q45 44 111 117Q182 35 227 143Q330 56 400 123V265H0Z"/></g>
 ${repeat(5,i=>`<g transform="translate(${i*94-31} ${i%2?142:121})">
 <path d="M0 0H90V170H0Z" fill="#b4543f"/><path d="M-15 0Q0 3 11-28H78Q91 3 105 0L94 16H0Z" fill="#156172"/>
 <path d="M0 8H90" stroke="#ffc165"/><rect x="13" y="27" width="65" height="91" fill="#ffb646"/>
 <path d="M34 28V119M57 28V119M13 64H78M13 82H78"/></g>`)}
 <path d="M0 250L400 250V370H0Z" fill="#c75f47"/><path d="M0 270H400M0 302H400M0 345H400M96 250L0 370M324 250L400 370" stroke="#96374a" fill="none"/>
 <path d="M0 0Q200 100 400 0" fill="none"/>
 ${repeat(4,i=>`<g transform="translate(${40+i*106} ${i===0||i===3?42:74})">
 <path d="M0-26V41" stroke="#ffc14a" stroke-width="7"/>
 ${lit[i]?'<circle r="50" fill="url(#lan-glow)" stroke="none"/>':''}
 <ellipse rx="23" ry="19" fill="${lit[i]?'#fff394':'#db343b'}"/><ellipse rx="11" ry="18" stroke="#ffab4c" fill="none"/>
 <path d="M-11-19H11M-11 19H11" stroke-width="7"/></g>`)}
 <ellipse cx="180" cy="318" rx="128" ry="17" fill="#713244" stroke="none"/>
 <g class="lan-beast" fill="${color}">
 <path d="M90 245Q210 128 296 228L324 187Q360 246 302 278L289 310H244L229 273L156 274L138 310H95Z"/>
 <path d="M213 198Q216 229 253 247L242 254Q266 270 286 269M278 205Q279 237 308 241" fill="none" stroke="#ffdb73" stroke-width="12"/>
 <path fill="#fff3ce" d="M84 316Q83 291 129 298L146 316ZM228 316Q227 293 274 298L288 316Z"/>
 <g class="lan-head">
 <path d="M65 153Q12 139 38 94Q73 90 86 122M201 139Q223 80 256 103Q271 148 222 167"/>
 <path d="M48 180Q41 104 120 107Q144 64 169 109Q244 104 233 184L247 210L218 221L230 242L199 241L180 259H86L37 221L51 206L29 191Z"/>
 <path fill="#ffcf51" d="M121 128L141 94L164 128L142 150Z"/><circle cx="142" cy="126" r="8" fill="#1e989d"/>
 <path d="M70 224L207 220Q213 261 158 263L145 290L132 267L111 282L108 260Q77 256 70 224" fill="#fff4cd"/>
 <path d="M71 218Q136 252 208 214Q142 302 71 218" fill="#691735"/>
 <g transform="translate(90 173)">${eye}</g><g transform="translate(194 173) scale(-1 1)">${eye}</g>
 <path fill="#fff5ce" d="M65 214Q99 185 142 208Q193 187 220 211Q210 235 181 221L176 238L153 230L141 243L126 227L103 235L96 221Q74 230 65 214Z"/>
 <path fill="#fc9634" d="M108 201Q102 173 141 188Q180 174 177 199L143 219Z"/>
 <path d="M117 198L131 201M155 201L166 196" stroke-width="7"/></g></g>
 <g class="lan-drum"><path fill="#ba2535" d="M305 292H388V339Q346 358 305 339Z"/>
 <ellipse cx="346" cy="292" rx="42" ry="16" fill="#ffe7a4"/>
 <path d="M306 313Q346 329 387 313" stroke="#ffca49" stroke-width="6" fill="none"/>
 <path class="lan-stick" d="M387 244L338 282" stroke="#61243c" stroke-width="10" stroke-linecap="round"/>
 <circle cx="338" cy="282" r="10" fill="#ffa225"/></g></svg>`;
}

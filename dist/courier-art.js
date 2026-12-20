import {won} from './courier-game.js';

const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const at=(x,y,body)=>`<g transform="translate(${x} ${y})">${body}</g>`;
const lantern=`<path stroke="#442539" stroke-width="2" d="M0 -21V17"/><path stroke="#ffac39" stroke-width="4" d="M0 7V19"/>
 <ellipse rx="10" ry="13" fill="#e74737" stroke="#922d29" stroke-width="2"/><ellipse rx="5" ry="12" fill="#ffc95c"/>`;
function house(i,place,lit){
 const c=(i+place)%4;
 const wall=['#ffca56','#ee9570','#9fd9bc','#ffe6ad'][c];
 const roof=['#b93c26','#245980','#9a3749','#277268'][c];
 return at(50+i%4*100,i<4?169:427,`
 <ellipse cy="15" rx="49" ry="10" fill="#542939" opacity=".36"/>
 <path d="M-43 10V-77H43V10Z" fill="${wall}" stroke="#70302b" stroke-width="3"/>
 <path d="M-40 -70H40V-57H-40Z" fill="#4b2230" opacity=".3"/>
 <path d="M-48 -70L-29 -101H28L48 -70Z" fill="${roof}" stroke="#53262e" stroke-width="4"/>
 ${many(9,j=>`<path d="M${(j-4)*7} -98L${(j-4)*11} -72" stroke="#fff1af" opacity=".48" stroke-width="3"/>`)}
 <path d="M-47 -69H47M-32 -102H32" stroke="#ffca6d" stroke-width="4"/>
 <rect x="-18" y="-42" width="36" height="52" rx="5" fill="${lit?'#ffef9a':'#5c3440'}" stroke="#843622" stroke-width="4"/>
 ${[-31,31].map(x=>at(x,-28,`<rect x="-8" y="-10" width="16" height="25" fill="${lit?'#fff4a0':'#204d62'}" stroke="#873b2e" stroke-width="3"/><path d="M0 -9V14M-7 2H7" stroke="#ce7040" stroke-width="2"/>`)).join('')}
 <path d="M-33 10H33L39 17H-39Z" fill="#edc585" stroke="#7c422a" stroke-width="2"/>
 ${lit?at(29,-52,lantern)+`<g class="xe-wave"><path fill="#c03933" d="M-13 9V-7Q0 -17 13 -7V9Z"/><circle cy="-18" r="13" fill="#f8ae6c" stroke="#783a2d" stroke-width="2"/><path d="M-13 -18Q-17 -36 0 -35Q15 -35 14 -18L4 -25Z" fill="#332137"/><path d="M-7 -17h4m6 0h4" stroke="#322335" stroke-width="4"/><path d="M-4 -12Q0 -7 4 -12" stroke="#b24233" fill="none"/></g>`:''}
 ${at(-36,1,`<path d="M-6 0h13L4 10h-8Z" fill="#b45934"/><circle cy="-5" r="10" fill="#237458"/><circle cy="-9" r="5" fill="${['#ffe16b','#ff9cce','#ed6942','#ffd050'][c]}"/>`)}`);
}
const rider=`<ellipse cy="33" rx="46" ry="6" fill="#50273a" opacity=".28"/>
 ${[-23,23].map(x=>at(x,15,`<circle r="16" fill="none" stroke="#202b43" stroke-width="5"/><circle r="13" fill="none" stroke="#fff4d8" stroke-width="2"/>`)).join('')}
 <path d="M-23 15L-9 -6L1 15ZM1 15L18 -8L23 15M18 -8H-10" fill="none" stroke="#b83226" stroke-width="5"/>
 <path d="M-40 -13h21l-2 17h-17Z" fill="#ed9643" stroke="#64362e" stroke-width="3"/>
 <path d="M-18 -4L-11 -29H7L10 -4Z" fill="#148f90" stroke="#163d51" stroke-width="3"/>
 <path d="M-9 -4L5 1L1 14" stroke="#27274c" stroke-width="7" fill="none"/>
 <path d="M0 -20L15 -11H20" stroke="#ffc291" stroke-width="6" stroke-linecap="round" fill="none"/>
 <circle cy="-34" r="17" fill="#412637"/><circle cx="4" cy="-32" r="14" fill="#ffbc81"/>
 <path d="M1 -33h3m7 0h3" stroke="#2b2541" stroke-width="4"/>
 <path d="M-24 -40L-5 -58L23 -40Z" fill="#ffdd79" stroke="#9e5029" stroke-width="3"/>`;
const lotus='<path d="M-11 -10Q-6 -9 0 -16Q5 -9 11 -10Q0 10 -11 -10" fill="#ffb0c5"/>';
const rice='<path d="M-10 0Q-11 -10 0 -17Q11 -10 10 0Z" fill="#fff1b8" stroke="#ac521f" stroke-width="2"/>';
function bank(place){
 const boat='<path d="M-46 0Q0 10 46 0L30 13H-28Z" fill="#e79847" stroke="#502c33" stroke-width="3"/><path d="M-23 2Q-19 -25 14 -13L25 3Z" fill="#f8ce79"/>';
 const leaf='<path d="M-15 -7Q5 -19 10 0Q-3 11 -15 -7" fill="#8fcb5a" stroke="#245653" stroke-width="2"/>';
 return '<path d="M0 454H400" stroke="#1c706d" stroke-width="52"/>'+
  many(16,i=>at(i*28,459+6*(i%3),[
   '<ellipse rx="16" ry="7" fill="#76a747"/>'+(i%3?'':lotus),
   leaf+at(13,-12,leaf)+(i%4?'':lotus),
   i%5===2?boat:'<path d="M-10 9h15m-4 -12h12" stroke="#7ecbb8" stroke-width="3"/>',
   i%2?'':at(0,-6,lantern)
  ][place]));
}
export function town(q,s,from){
 const back=s.back,night=won(s);
 const arrivals=back?q.missing.filter((_,i)=>s.fixed[i]):s.sent.map(i=>q.stops[i]);
 const x=arrivals.length?50+100*(arrivals.at(-1)%4):back?350:50;
 const moving=from!=null&&from!==x;
 const sky=night?'#302553':back?'#e77652':'#589ec4';
 return `<svg aria-hidden="true" viewBox="0 0 400 480" preserveAspectRatio="none">
 <defs><linearGradient id="xe-sky" x2="0" y2="1"><stop stop-color="${sky}"/><stop offset="1" stop-color="#ffdd98"/></linearGradient></defs>
 <rect width="400" height="480" fill="${night?'#37516b':'#69af82'}"/>
 <rect width="400" height="124" fill="url(#xe-sky)"/><circle cx="${[320,74,235,168][q.place]}" cy="36" r="27" fill="#fff2b4"/>
 <path d="M0 62L62 22 102 57 158 32 241 71 293 49 400 72V110H0Z" fill="#457b71"/>
 <path d="M0 0Q200 54 400 0" fill="none" stroke="#462a37" stroke-width="3"/>
 ${many(8,i=>at(25+i*50,22+1.7*i*(7-i),lantern))}
 <path fill="${night?'#564056':'#ba7446'}" d="M0 173H400V331H0Z"/>
 <path fill="${night?'#805769':'#efae6c'}" d="M0 193H400V311H0Z"/>
 <path d="M0 288H400" stroke="#ffd498" stroke-width="4" stroke-dasharray="22 16"/>
 ${many(8,i=>house(i,q.place,arrivals.includes(i)))}
 ${bank(q.place)}
 ${night?many(36,i=>`<circle class="xe-glow" cx="${(i*43)%400}" cy="${(i*29)%300}" r="2.6" fill="#fff182" style="animation-delay:-${i/15}s"/>`):''}
 </svg>
 <svg class="xe-cart ${moving?"xe-roll":""}" style="left:${x/4}%;--from:${((from??x)-x)/4}%" viewBox="-50 -60 100 102" aria-hidden="true">
 <g transform="scale(${back?-1:1} 1)">${rider}
 ${!back&&s.sent.length<3?at(-30,-13,q.cargo[s.box]==='Sen'?lotus:rice):''}</g></svg>
 `;
}

const svg=(view,body)=>`<svg aria-hidden="true" viewBox="${view}">${body}</svg>`;
const lamp=`<path d="M0 -21V20" stroke="#ffbe42" stroke-width="4"/>
 <path d="M-7 -13H7V12H-7Z" fill="#712239"/>
 <ellipse rx="13" ry="11" fill="#ff593d" stroke="#ffdf65" stroke-width="2"/>
 <ellipse rx="6" ry="10" fill="#ffac24"/><ellipse rx="2" ry="7" fill="#fff796"/>`;
export const emblem=svg('-16 -22 32 44',lamp);
const scenes=[
 '<path fill="#a04c38" d="M-47 6H47L25 24H-21Z"/><path d="M-9 4V-40L30 1Z" fill="#ffea94"/>',
 '<path fill="#fff2bc" d="M0 -18Q-12 -30 -39 -23V13Q-13 8 0 21Q10 8 39 13V-23Q12 -30 0 -18Z"/><path d="M0 -18V21M-29 -10L-11 -6M9 -6L29 -10" fill="none"/>',
 '<path d="M-17 -35H17Q6 -24 21 -8Q43 6 15 23H-15Q-43 6 -21 -8Q-6 -24 -17 -35Z" fill="#70e7c4"/><path d="M-25 0Q-10 22 0 0Q8 -20 25 0" fill="none"/>',
 '<path fill="#ee484c" d="M-29 -14L-40 -32L-12 -26Q0 -40 12 -26L40 -32L29 -12L32 12Q0 35 -32 12Z"/><g fill="white"><circle cx="-16" cy="-8" r="13"/><circle cx="16" cy="-8" r="13"/></g><path d="M-16 -12V-4M16 -12V-4M-18 9Q0 20 18 9" stroke-width="7" fill="none"/>'
];
const icon=i=>'<g stroke="#562643" stroke-linejoin="round" stroke-width="3">'+scenes[i]+'</g>';
export const seal=i=>svg('-50 -44 100 75',icon(i));
const houses=[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${i*88} ${i%2*9})">
 <path fill="${['#b56368','#51748d','#d98352'][i%3]}" d="M5 75H85V151H5Z"/>
 <path fill="#31214b" stroke="#fd985d" stroke-width="3" d="M-4 79L20 51H67L93 79Z"/>
 <path stroke="#381e47" stroke-width="16" d="M23 96V124M44 96V124M65 96V124"/>
 <path class="pd-light" stroke-width="10" d="M23 96V124M44 96V124M65 96V124"/></g>`).join('');
// Draw one bar per string and one point per loose lamp on the moving cart.
function load([,,,t,u]){
 const bars=Array.from({length:t},(_,j)=>`<path stroke="#ffe66c" stroke-width="3" d="M${-58+j*6} 5v11"/>`).join('');
 const dots=Array.from({length:u},(_,j)=>`<circle cx="${-44+j*11}" cy="23" r="4" fill="#fff6ae"/>`).join('');
 return bars+dots;
}
const colors=['#434584','#2b6c77','#984968','#63307b'];
export function street(i,lit,p){
 return svg('0 0 600 182',`
  <rect width="600" height="151" fill="${colors[i]}" opacity=".52"/>
  <circle cx="470" cy="53" r="43" fill="#ffdc9140"/><circle cx="470" cy="53" r="34" fill="#ffeb99"/>
  <path fill="#565785" d="M0 60Q60 5 125 71Q190 -36 247 74L389 34L596 88V160H0Z"/>
  ${houses}
  <path d="M0 138H600V182H0Z" fill="#693851"/><path stroke="#feae74" stroke-width="4" d="M0 138H600M18 164H120M360 169H460M500 151H580"/>
  <path d="M0 0Q300 74 600 0" fill="none" stroke="#fecf72" stroke-width="3"/>
  ${Array.from({length:9},(_,j)=>`<g opacity="${lit?1:.46}" transform="translate(${30+67*j} ${52-2*(j-4)**2})">${lamp}</g>`).join('')}
  <g class="pd-cart"><g transform="translate(100 116)">
  <path fill="#d6753e" stroke="#54263d" stroke-width="5" d="M-69 0H69L59 31H-59Z"/>
  ${load(p)}
  <circle cx="-43" cy="36" r="13" fill="#ffd374" stroke="#442448" stroke-width="6"/><circle cx="43" cy="36" r="13" fill="#ffd374" stroke="#442448" stroke-width="6"/>
  <g transform="translate(0 -18)">${icon(i)}</g></g></g>
  ${lit?`<g transform="translate(135 104)"><g class="pd-prize">${icon(i)}</g></g>`:''}`);
}

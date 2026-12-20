import {orders} from './shadow-grade4.js';
import {frame,perimeter} from './shadow-game.js';
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
// Paper cutouts centred in an 88 × 84 window.
const cuts=[
 'M-30 16Q-43-1-30-4Q-10-25 4-12Q-23-48-8-40L11-22Q4-50 17-39L22-18Q51-2 23 6L18 15L36 25L32 29H8Q-3 21-12 28H-37Q-42 24-30 16Z',
 'M-29 0Q-12-24 6-18L-2-31Q20-28 21-16Q34-14 44 1Q31 20 9 18L5 28L-9 16Q-23 11-29 4L-44 20Q-36 2-44-19Z',
 'M-44 21L-18 4L-36-5L-22-9Q-39-29-32-38Q-11-26 0-6Q12-1 17-16Q19-28 28-22L46-19L27-16Q23 18-12 12L-41 25Z',
 'M-31-5Q-19-19 9-12Q-4-17-6-32Q7-20 21-23Q36-20 42-34Q43-21 34-15L43-13L33-7Q42 14 19 9L16 29H7L6 9L-14 11L-20 28H-29L-27 4L-39 19L-43 16Z'
];
const cut=i=>`<path fill="#462239" d="${cuts[i]}"/><circle cx="${[24,26,24,27][i]}" cy="${[-6,-5,-20,-7][i]}" r="2.4" fill="#fff297"/>`;
const sky=`<defs>
 <linearGradient id="sd-dusk" x2="0" y2="1"><stop stop-color="#111844"/><stop offset=".7" stop-color="#91445f"/><stop offset="1" stop-color="#ffc269"/></linearGradient>
 <radialGradient id="sd-light"><stop stop-color="#fffbd9"/><stop offset=".68" stop-color="#ffdc68"/><stop offset="1" stop-color="#ef8233"/></radialGradient>
 <radialGradient id="sd-halo"><stop stop-color="#ffcc6b" stop-opacity=".75"/><stop offset="1" stop-color="#ffc162" stop-opacity="0"/></radialGradient>
 </defs>
 <rect x="-220" y="-260" width="860" height="850" fill="url(#sd-dusk)"/>
 <circle cx="346" cy="68" r="37" fill="#ffedba"/>
 ${repeat(38,i=>`<circle r="${1+i%2}" cx="${i*157%420}" cy="${i*71%219}" fill="#fce1a9"/>`)}
 <path d="M-50 291Q10 194 92 247Q183 132 320 243Q410 181 475 253V440H-50Z" fill="#34254b"/>
 ${repeat(6,i=>`<g transform="translate(${i*86-39} ${i%2?278:258})">
 <rect width="81" height="100" fill="#6c303f"/><path d="M-11 2Q-2 2 9-17H70Q80 0 95 2L80 10H0Z" fill="#07374b" stroke="#13918e" stroke-width="3"/>
 ${repeat(4,j=>`<rect x="${9+17*j}" y="21" width="11" height="25" fill="#ffbc4e"/>`)}</g>`)}
 <rect x="-220" y="340" width="860" height="360" fill="#082e49"/>
 ${repeat(42,i=>`<path d="M${i*109%420} ${344+i*17%95}h${6+i%14}" stroke="${i%3?'#1c6575':'#ffc061'}" stroke-width="3"/>`)}`;
function lamp(id,w,h,on,turn,cordTop=-390){
 const x=-w/2,y=-h/2,c=orders[id][3];
 const scale=Math.min(h/102,w/150);
 return `<path d="M0 ${y}V${cordTop}" stroke="#ffc367" stroke-width="5"/>
 ${on?'<circle r="195" fill="url(#sd-halo)"/>':''}
 <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${on?'url(#sd-light)':'#eabe91'}" stroke="${c}" stroke-width="12"/>
 <clipPath id="sd-paper${id}"><rect x="${x+4}" y="${y+4}" width="${w-8}" height="${h-8}"/></clipPath>
 <g clip-path="url(#sd-paper${id})">
 ${repeat(8,i=>`<path d="M${x+i*w/8} ${y}v${h}" stroke="#98473e" opacity=".2" stroke-width="2"/>`)}
 <g style="--stride:${-w}px" class="${turn?'sd-spin':''}">${[-1,0,1,2].map(j=>`<g transform="translate(${j*w} 0) scale(${scale})">${cut(id)}</g>`).join('')}</g>
 </g>
 ${[-1,1].map(k=>`<g transform="translate(0 ${k*h/2})">
 <rect x="${x-12}" y="-14" width="${w+24}" height="28" rx="6" fill="${c}" stroke="#5d2137" stroke-width="3"/>
 <path d="M${x-7} -9H${-x+7}M${x-7} 9H${-x+7}" stroke="#ffba50" stroke-width="3"/>
 ${repeat(7,i=>`<path d="M${x+w*i/6} -6l6 6-6 6-6-6Z" fill="#ffeca4"/>`)}
 </g>`).join('')}
 ${[-1,1].map(k=>`<g transform="translate(${k*w*.4} ${h/2+20})"><path d="M0 0L-7 29H7Z" fill="#f54732"/><circle r="6" fill="#ffca44"/></g>`).join('')}`;
}
export function picture(id,q,s,owned,turn,original){
 let art;
 if(id===null){
  art=orders.map((_,i)=>{
   const [a,b]=owned[i]||[10,7],scale=Math.min(140/a,90/b);
   return `<g transform="translate(${i%2?305:115} ${i<2?90:260})" opacity="${owned[i]?1:.48}">${lamp(i,a*scale,b*scale,owned[i],owned[i]&&turn,i<2?-390:-92)}</g>`;}).join('');
 }else{
  const [a,b]=original?s.sides:frame(q,s),w=(a??s.sides[0])*19,h=(b??s.sides[1])*19;
  const d=q.cord-perimeter(s.sides);
  const rim=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" fill="none" stroke-width="6" `;
  art=`<g transform="translate(210 180)">
   ${lamp(id,w,h,s.stage===2,turn)}
   ${s.stage===0?rim+'stroke="#552135"/>'+rim+'stroke="#6bf5cf" stroke-dasharray="'+q.cord*19+' 1200"/>'+
    (d>0?`<path d="M${-w/2} ${-h/2}q-30 -19 -30 3t-23 12" stroke="#6bf5cf" fill="none" stroke-width="6"/>`:''):''}
   <g font-size="22" font-weight="bold" fill="#fffbcd" stroke="#331738" paint-order="stroke" stroke-width="5" text-anchor="middle">
   <text y="${-h/2-24}">${a??'?'} cm</text>
   <text x="${w/2+39}" y="8">${b??'?'} cm</text></g>
  </g>`;
 }
 return `<svg viewBox="0 0 420 380" aria-hidden="true" overflow="visible">${sky}${art}</svg>`;
}

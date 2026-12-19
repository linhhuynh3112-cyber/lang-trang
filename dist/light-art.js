import {reverse,fromRight} from './light-game.js';

const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
export const offset=i=>280+38*i;
function ray(deg,r){
 const a=deg*Math.PI/180;
 return [Math.cos(a)*r,-Math.sin(a)*r];
}
const boat=`<g stroke="#552b38" stroke-width="3" stroke-linejoin="round">
 <ellipse cy="10" rx="32" ry="6" fill="#143750" stroke="none"/>
 <path d="M-33-6Q1 3 34-7L20 8H-22Z" fill="#ff853a"/>
 <path d="M0 0V-51L19-45L0-40" fill="#ff5352"/>
 <path d="M-4-42Q-30-24-25-10H-4ZM5-34L22-11H5Z" fill="#ffdf8a"/>
 <path d="M-6-30H-15M-6-20H-21M6-21H13" stroke="#ce663d"/>
 <circle cx="-18" cy="-7" r="5" fill="#fff9ac"/></g>`;
const cargo=[
 `<ellipse rx="18" ry="10" fill="#ffcc49"/><circle cx="11" cy="-11" r="11" fill="#ffe387"/><path d="M19-9l11 3-11 3" fill="#ff7135"/><circle cx="14" cy="-14" r="2"/><path d="M-12-2q7 14 16 0" fill="#ed8630"/>`,
 `<path d="M-22-12Q-11-17 0-8Q11-17 22-12V13Q9 9 0 18Q-11 9-22 13Z" fill="#fff4bd" stroke="#f47843" stroke-width="4"/><path d="M0-8V16M5-3l12-3M-5 4l-12-3" stroke="#85403b" stroke-width="2"/>`,
 `<path d="M-11 0L-24-12V12ZM-14 0Q5-25 22 0Q6 25-14 0" fill="#7becec" stroke="#195678" stroke-width="2"/><circle cx="10" cy="-3" r="3"/><path d="M3-9q-7 9 0 18" fill="#027c96"/>`,
 `<rect x="-17" y="-11" width="34" height="27" rx="6" fill="#ef4a34" stroke="#ffdc70" stroke-width="3"/><ellipse cy="-10" rx="18" ry="7" fill="#ffdf87"/><path d="M-21-29L-6-10M21-29L6-10" stroke="#ffe483" stroke-width="5"/>`
];
function welcome(id,animate){
 return `<g>${animate?'<animate attributeName="opacity" values="0;0;1" keyTimes="0;0.74;1" dur="2.4s"/>':''}
 <path d="M0 24Q280 120 560 24" fill="none" stroke="#7a3035" stroke-width="4"/>
 ${repeat(9,i=>{
  const t=(i+1)/10;
  return `<g transform="translate(${560*t} ${24+192*t*(1-t)})">
   <circle cy="15" r="30" fill="url(#halo77)"/><path d="M0 0V42" stroke="#ffd66a" stroke-width="4"/>
   <rect x="-11" y="6" width="22" height="24" rx="9" fill="${i%2?'#ff743e':'#f43451'}" stroke="#ffce54" stroke-width="2"/>
   <ellipse cy="18" rx="5" ry="10" fill="#ffb546"/></g>`;
 })}
 ${repeat(3,i=>`<g transform="translate(${195+85*i} ${155-i%2*21}) scale(1.45)">
 <ellipse cy="17" rx="24" ry="4" fill="#002445" opacity=".6"/>${cargo[id%4]}</g>`)}
 </g>`;
}
function water(id){
 const [sky,haze,water]=[
  ['#231854','#f78c79','#056076'],['#063768','#f9bc71','#007c77'],
  ['#1d2757','#c68ec2','#225888'],['#101a46','#6d8ed3','#23386f']
 ][id%4];
 return `<defs>
  <linearGradient id="sea77" x2="0" y2="1">
   <stop stop-color="${sky}"/><stop offset=".28" stop-color="${haze}"/>
   <stop offset=".29" stop-color="${water}"/><stop offset="1" stop-color="#061e40"/>
  </linearGradient>
  <radialGradient id="halo77"><stop stop-color="#fff5a3"/><stop offset="1" stop-color="#ffbd3e" stop-opacity="0"/></radialGradient>
 </defs>
 <rect width="560" height="370" fill="url(#sea77)"/>
 ${repeat(38,i=>`<circle cx="${(i*103)%560}" cy="${(i*23)%75}" r="${i%3+0.5}" fill="#fff4c5" opacity=".8"/>`)}
 <circle cx="68" cy="54" r="48" fill="url(#halo77)"/><circle cx="68" cy="54" r="26" fill="#fff4bc"/>
 <path d="M0 94L99 50L144 78L201 38L355 90L450 43L560 94V112H0Z" fill="#433061" opacity=".55"/>
 <path d="M0 52Q27 18 44 80L90 102L149 113H0ZM560 36Q520 27 502 82L392 113H560Z" fill="#183451"/>
 ${repeat(52,i=>`<path stroke="${i%4?'#7bdaca':'#ffe295'}" opacity=".5" stroke-width="3" stroke-linecap="round" d="M${i*77%560} ${119+i*37%250}h${5+i%8*3}"/>`)}
 ${[15,515,76,470].map((x,i)=>`<g transform="translate(${x} ${89+i%3*9})">
 <path fill="#b65d49" d="M0 0H29V19H0Z"/><path d="M-6 2Q6-1 14-14Q23-1 35 2L30 7H0Z" fill="#55243b"/>
 <path d="M5 11h6m7 0h6" stroke="#ffdf71" stroke-width="7"/></g>`).join('')}`;
}
function ruler(s,zero){
 return `<g transform="translate(${offset(s.center)} 282)">
 <path d="M-196 0A196 196 0 0 1 196 0Z" fill="#02223b" fill-opacity=".83" stroke="#95f5eb" stroke-width="3"/>
 ${repeat(37,i=>`<path transform="rotate(${-5*i})" d="M194 0H${i%2?187:178}" stroke="${i%2?'#b4cbd7':'#fff2b0'}" stroke-width="${i%2?2:4}"/>`)}
 ${zero?repeat(19,i=>{
   const [x,y]=ray(i*10,i%2?122:160);
   return `<text x="${x}" y="${y+(i===0||i===18?-8:6)}" fill="${i%2?'#98ffef':'#fff2b0'}">${fromRight(zero,i*10)}</text>`;
 }):''}
 <circle r="15" fill="none" stroke="#fff" stroke-width="4"/></g>`;
}
export function seascape(id,q,s,animate){
 const done=s.phase==='home',fog=s.phase==='aim',second=done||fog;
 const origin=second?reverse(q.origin):q.origin;
 const x=offset(q.tower),side=origin==='left'?-1:1;
 const target=fromRight(origin,second?q.aim:q.measure);
 const [dx,dy]=ray(target,226);
 const line=second?s.beam:target;
 const [u,v]=ray(line,235);
 const end=side*117;
 const info=fog?'Tia cách mép phải '+(line/10)+' khoảng dài.':
  done?'Thuyền về cầu.':'Tia nét đứt cách mép phải '+(target/10)+' khoảng dài.';
 return `<svg viewBox="0 0 560 370" role="img" aria-label="Tháp đèn và cầu bên ${side>0?'phải':'trái'}. ${info}">
 ${water(id)}
 <g transform="translate(${x} 282)">
 <g transform="scale(${side} 1)">
 ${repeat(8,i=>`<path d="M${22+i*25} 0v30" stroke="#5f2b33" stroke-width="9"/>`)}
 <path d="M0 4H219" stroke="#ab5833" stroke-width="15"/>
 <path d="M0 0H219" stroke="#ffe177" stroke-width="6"/>
 <path d="M209 0V-54" stroke="#fff0b3" stroke-width="4"/><path fill="#ff4c41" d="M209-54L236-43L209-31Z"/>
 </g>
 <ellipse cy="67" rx="56" ry="12" fill="#0d233b"/>
 <path d="M-25 65L-14 5H14L25 65Z" fill="#fff2c7" stroke="#642632" stroke-width="4"/>
 <path d="M-21 43L-17 23L17 15L21 34Z" fill="#e44636"/>
 <path d="M-10 65V54Q0 40 10 54V65" fill="#572947"/>
 <path d="M-25 4H25M-21 11H21" stroke="#c5442e" stroke-width="7"/>
 </g>
 ${done?'':ruler(s,second?origin:s.zero)}
 <g transform="translate(${x} 282)">
 ${second?`<path d="M0 0L235 -19V19Z" transform="rotate(${-line})" fill="#ffe168" opacity=".45"/>`:''}
 <path d="M0 0L${u} ${v}" stroke="${second?'#fff6a7':'#ff9673'}" stroke-width="5" opacity=".85" stroke-dasharray="${second?'none':'9 7'}"/>
 <circle r="31" fill="url(#halo77)"/><circle r="9" fill="#fff782" stroke="#f88228" stroke-width="3"/>
 ${fog?repeat(5,i=>`<path d="M${i*95-x} ${-205-i%2*24}q36 -32 70 -8h44" fill="none" stroke="#ded9ed" opacity=".6" stroke-width="17" stroke-linecap="round"/>`):
 `<g transform="translate(${done?end:dx} ${done?-6:dy})">
 ${animate?`<animateTransform attributeName="transform" type="translate" values="${dx} ${dy};${dx*.65} ${dy*.65};${end} -6" dur="2.4s" fill="freeze"/>`:''}${boat}</g>`}
 </g>${done?welcome(id,animate):''}</svg>`;
}

import {stretch,puff,waves,koi} from './tall-scene.js';
import {floats} from './rescue-grade4.js';
import {reading} from './rescue-game.js';
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const rad=a=>a*Math.PI/180;
const polar=(a,r)=>[r*Math.cos(rad(a)),-r*Math.sin(rad(a))];
export function point([a,b]){
 const u=Math.tan(rad(a)),v=Math.tan(rad(b));
 const x=340*v/(u+v);
 return [150+x,360-u*x];
}
export function friend(id){
 const shape=[
 '<path fill="#7bdd98" d="M-9-4Q-28-23-24-4L-14 1Q-25 12-13 14L-5 6H6L13 14Q25 12 14 1L24-4Q28-23 9-4Z"/><ellipse rx="15" ry="13" fill="#20a27a"/><path d="M-9 0L0-8L9 0L0 8Z" fill="#ebee67"/><circle cy="-15" r="10" fill="#88ed93"/>',
 '<g fill="#b96232"><circle cx="-15" cy="-14" r="6"/><circle cx="15" cy="-14" r="6"/><ellipse rx="19" ry="16"/></g><ellipse cy="5" rx="13" ry="8" fill="#ffdea3"/><ellipse cy="2" rx="4" ry="3"/>',
 '<path fill="#f4fbff" d="M-8 5Q-27-17-32-6Q-24 11-7 12H7Q24 11 32-6Q27-17 8 5"/><ellipse rx="13" ry="17" fill="white"/><path d="M-7 1H7L0 9Z" fill="#ff8b27"/>',
 '<path fill="#76e2ff" d="M-5-14L0-24L8-13Q22-9 20 6L32 0L28 13L19 10Q7 20-11 12L-28 7L-15 1Q-14-10-5-14Z"/><path d="M-16 7Q0 16 14 7" fill="none"/>'
 ][id%4];
 return '<g stroke="#133754" stroke-width="2.4" stroke-linejoin="round" fill="#12213d">'+shape+
 '<g transform="translate(0 '+(id%4===0?-17:-4)+')"><circle cx="-5" r="1.4"/><circle cx="5" r="1.4"/></g></g>';
}
function dial(i,angle,flip){
 const sign=i?-1:1,origin=flip?-sign:sign;
 const [dx,dy]=polar(angle,126);
 return `<g transform="translate(${i?490:150} 360)">
 <path d="M-126 0A126 126 0 0 1 126 0Z" fill="#072744" fill-opacity=".9" stroke="#80e8fd" stroke-width="3"/>
 <path d="M0 0L${sign*dx} ${dy}" stroke="${i?'#72fff4':'#fff36a'}" stroke-width="6"/>
 ${times(13,j=>{
  const a=j*15;
  const [x,y]=polar(a,94);
  return `<path transform="rotate(${-a})" d="M126 0H${j%2?119:109}" stroke="#ffe393" stroke-width="4"/>`+
  (j%2?'':`<text x="${x}" y="${j===0||j===12?-8:y+7}">${reading(a,origin<0)}</text>`);
 })}
 <path d="M0 0h${origin*131}" stroke="#ffd158" stroke-width="7"/>
 <path d="M${origin*131} 0v-49" stroke="#fff2bb" stroke-width="4"/>
 <path d="M${origin*131} -49h${-origin*31}l${origin*9} 10l${-origin*9} 10h${origin*31}Z" fill="#ff672b"/>
 <path d="M-25 64L-13 1H13L25 64Z" fill="${i?'#26bdb9':'#e95836'}" stroke="#233350" stroke-width="4"/>
 <path d="M-19 38L18 24" stroke="#fff6c6" stroke-width="13"/>
 <circle r="10" fill="#fff795"/><text y="56" style="font-size:34px">${i?'B':'A'}</text>
 </g>`;
}
const raft='<path d="M-35-3Q0 4 35-3L22 12H-23Z" fill="#f78839" stroke="#542944" stroke-width="4"/><path d="M-28-4L-18-19H18L28-4Z" fill="#ffcd5e" stroke="#522844" stroke-width="3"/>';
export function sea(id,q,s,animate){
 const found=s.phase>0,home=s.phase===2;
 const rays=found?q.drift:s.rays,flags=found?q.after:q.flip;
 const start=point(q.pair),to=point(q.drift);
 const desc=rays.map((a,i)=>'Tháp '+(i?'B':'A')+', cờ bên '+((i===0)!==flags[i]?'phải':'trái')+', tia cách đường hướng vào giữa '+a/15+' khoảng').join('. ');
 const bg=['#067c89','#197456','#205da6','#754696'][id%4];
 const ride=animate&&home;
 const svg=`<svg viewBox="0 0 640 440" role="img" aria-label="${home?q.end:desc}">
 <defs><linearGradient id="bay78" x2="0" y2="1"><stop stop-color="#ffb881"/><stop offset=".14" stop-color="${bg}"/><stop offset="1" stop-color="#04234b"/></linearGradient></defs>
 <rect width="640" height="440" fill="url(#bay78)"/>
 <circle cx="92" cy="37" r="28" fill="#fff4b2"/>
 ${times(2,i=>`<g transform="translate(${i*640} 0) scale(${i?-1:1} 1)">
 <path d="M0 28Q45 7 89 46Q160 4 178 36L236 55H0" fill="#214661"/>
 <path d="M0 29L57 33L112 59H0" fill="#123b48"/>
 <path d="M0 165Q86 142 67 181L98 201L0 216" fill="#ffda88"/>
 <path d="M0 159Q47 115 60 172L81 189L0 202" fill="#168260"/>
 <path d="M39 176Q16 136 42 110" stroke="#873c34" stroke-width="8" fill="none"/>
 <path d="M40 113Q13 87 2 125L33 115Q9 121 19 147L41 116Q67 120 73 138Q79 105 45 111Q69 92 85 105Q60 70 40 113" fill="#95d852"/>
 </g>`)}
 ${times(60,i=>`<path d="M${i*137%640} ${65+i*47%370}q8 5 18 0t18 0" stroke="${i%4?'#74ebec':'#ffe6a0'}" fill="none" opacity=".45" stroke-width="3"/>`)}
 ${home?'':rays.map((a,i)=>{
  const [x,y]=polar(a,520);
  return `<path d="M${i?490:150} 360l${i?-x:x} ${y}" stroke="${i?'#62ffea':'#ffe146'}" stroke-width="18" opacity=".62"/>`;
 }).join('')}
 ${floats.filter(pair=>!found||pair!==q.pair).map(pair=>`<g transform="translate(${point(pair)})"><ellipse cy="6" rx="26" ry="15" fill="#122d4c"/><ellipse rx="22" ry="13" fill="#067a91" stroke="white" stroke-width="10"/><ellipse rx="22" ry="13" fill="none" stroke="#ff5836" stroke-dasharray="14 14" stroke-width="10"/></g>`).join('')}
 ${home?'':rays.map((a,i)=>{
  const [x,y]=polar(a,126),[u,v]=polar(a,520);
  return dial(i,a,flags[i])+`<path d="M${(i?490:150)+(i?-x:x)} ${360+y}L${(i?490:150)+(i?-u:u)} ${360+v}" stroke="${i?'#72fff4':'#fff36a'}" stroke-width="5" pointer-events="none"/>`;
 }).join('')}
 ${found&&!home?`<path d="M${start}L${to}" stroke="white" stroke-width="4" stroke-dasharray="7 8"/>`:''}
 ${home?`<g transform="translate(320 376) scale(1.75)">${friend(id)}</g>
 <g transform="translate(320 319)">${ride?`<animateTransform attributeName="transform" type="translate" values="320 414;${to};320 319" dur="3s" fill="freeze"/>`:''}${raft}</g>`:''}
 ${found?`<g transform="translate(${home?'320 302':to})">
 ${ride?`<animateTransform attributeName="transform" type="translate" values="${to};${to};320 302" dur="3s" fill="freeze"/>`:animate&&!home?`<animateTransform attributeName="transform" type="translate" from="${start}" to="${to}" dur="1.2s" fill="freeze"/>`:''}
 ${home?'':'<ellipse cy="9" rx="32" ry="16" stroke="#ff9e34" stroke-width="6" fill="#092743"/>'}
 ${friend(id)}</g>`:''}
 </svg>`;
 return stretch(svg,640,440,230,
  `<rect y="-232" width="640" height="234" fill="#ffb881"/>${puff(170,-56,.9,'#fff1cfcc')}${puff(500,-92,.75,'#fff1cfcc')}<g fill="none" stroke="#7a3f4a" stroke-width="5" stroke-linecap="round"><path d="M300-60q12-14 24 0 12-14 24 0M372-28q9-11 18 0 9-11 18 0"/></g>`,
  `<rect y="438" width="640" height="234" fill="#04234b"/>${waves(590,462,190,'#2f7f9c')}${koi(150,508,.9,'#f08a3c')}${koi(430,546,.75,'#7fd0c8')}<path d="M40 674q-14-40 6-70 10 30 22 0 14 36 2 70zM560 674q-14-50 8-84 8 36 22 6 16 40 0 78z" fill="#1b7a72" stroke="#0a1f3a" stroke-width="4"/>`);
}

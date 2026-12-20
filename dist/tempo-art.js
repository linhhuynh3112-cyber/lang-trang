import {actor} from './mural-art.js';
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const gold='#ffd169',ink='#391e45';
const path=(d,fill,stroke=ink,w=3)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`;
const group=(x,y,k,body)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
const lotus=`<ellipse rx="36" ry="6" fill="#fde491" opacity=".54"/>
 ${repeat(5,i=>`<g transform="rotate(${i*38-76})">${path('M0 0Q-17-16 0-34Q17-16 0 0',i%2?'#db3466':'#ff8b80',gold,2)}</g>`)}
 <circle cy="-8" r="8" fill="#fff8bc"/>`;
const dial=`<circle r="55" stroke="${gold}" stroke-width="5" fill="#142c49"/>
 ${repeat(60,i=>`<path transform="rotate(${i*6})" d="M0-50v${i%5?4:9}" stroke="#fff0aa" stroke-width="${i%5?1:3}"/>`)}
 <g font-size="15" text-anchor="middle" fill="#fff6d4"><text y="-26">60</text><text x="32" y="5">15</text><text y="37">30</text><text x="-32" y="5">45</text></g>`;
function background(id){
 const dusk=['#ed5b49','#975bc2','#3c90b3','#c03d73'][id];
 const curtain=path('M-80-240H190Q128 50 48 78Q80 104 46 235H-80Z','#972049',gold,5)+
  path('M14-82Q64 36 38 71M118-85Q105 40 38 71M35 77Q11 97 21 218','none','#d53a4d',13)+
  path('M16 70H57V85H16Z',gold);
 return `<defs><linearGradient id="nhSky" x2="0" y2="1"><stop stop-color="#14153a"/><stop offset="1" stop-color="${dusk}"/></linearGradient>
 <radialGradient id="nhSun"><stop stop-color="#fff7aa"/><stop offset="1" stop-color="#fff5a5" stop-opacity="0"/></radialGradient></defs>
 <path fill="url(#nhSky)" d="M-400-240H840V210H-400Z"/>
 ${repeat(30,i=>`<circle cx="${i*53%438}" cy="${i*37%181}" r="${i%3+1}" fill="#fff8bf"/>`)}
 <path d="M-400 190Q35 49 146 139T320 117T840 161V241H-400Z" fill="#245574"/>
 <path fill="#0b4259" d="M-400 193H840V600H-400Z"/>
 ${repeat(42,i=>path('M'+(i*89%600-100)+' '+(202+i*29%175)+'h'+(18+i%5*6),'none','#3d99a5',3))}
 ${curtain}<g transform="translate(440 0) scale(-1 1)">${curtain}</g>
 ${path('M0 0Q220 73 440 0','none',gold)}
 ${repeat(8,i=>group(70+i*43,38+13*Math.sin(i*Math.PI/7),.85,
 '<circle r="40" fill="url(#nhSun)"/><ellipse rx="13" ry="16" fill="#ef4041" stroke="#ffd260" stroke-width="3"/><ellipse rx="6" ry="13" fill="#ffb42c"/><path d="M0 15v14" stroke="#ffcd52" stroke-width="4"/>'))}
 ${path('M25 248H415L388 283Q220 321 52 283Z','#9d3042',gold,4)}
 <ellipse cx="220" cy="244" rx="199" ry="34" fill="#f18a4f" stroke="#ffc959" stroke-width="5"/>
 ${repeat(16,i=>group(62+21*i,274+12*Math.sin(i*Math.PI/15),1,'<circle r="5" fill="#ffee93"/>'))}
 ${repeat(6,i=>group(22+i*79,324+i%2*12,.76,lotus))}`;
}
export function theatre(id,players,active,time){
 const stars=players.map((p,k)=>{
  const performer=actor([[1,2,3,0][p],p]);
  const spot=path('M-7-188H7L81 0H-81Z','#fff3a344','none')+'<ellipse rx="78" ry="14" fill="#fff1a3"/>';
  return group(124+192*k,245,1,(active.includes(k)?spot:'')+
   group(0,0,active.includes(k)?.58:.4,performer));
 }).join('');
 const fleet=active.includes(2)?repeat(3,i=>group(180+i*40,226-i%2*18,.72,'<g class="nh-float"><circle cy="-17" r="53" fill="url(#nhSun)"/>'+lotus+'</g>')):'';
 return `<svg viewBox="0 0 440 350" overflow="visible" aria-hidden="true">
 ${background(id)}${stars}${fleet}
 ${group(220,79,.92,dial+`<g class="nh-hand" transform="rotate(${time%60*6})"><path d="M0 6V-43" stroke="#ff6c61" stroke-width="5"/></g><circle r="6" fill="${gold}"/>`)}
 </svg>`;
}

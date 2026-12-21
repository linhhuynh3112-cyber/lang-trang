// Tranh và vật diễn SVG riêng của đoàn rước, lưới 5 × 4.
const inks=['#38e4bc','#ff89a6','#78d6ff','#d3a6ff'];
const at=i=>[i%5*80+40,Math.floor(i/5)*80+40];
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rays=Array.from({length:12},(_,i)=>`<path transform="rotate(${i*30})" d="M0 -14v-20" stroke-width="4" stroke-linecap="round"/>`).join('');
export function seal(id){
 return `<svg aria-hidden="true" class="rr-seal" viewBox="-49 -49 98 98">
 ${circle(0,0,47,'#fcd975')+circle(0,0,42,'#932439')+face(inks[id])}</svg>`;
}
export function skyline(id,party){
 return `<svg aria-hidden="true" viewBox="0 0 400 108" preserveAspectRatio="xMidYMax meet">
 ${circle(200,52,49,'#ffe4a633')+circle(200,52,39,'#fff4bf')}
 <path fill="#284769" d="M0 68Q32 20 67 64T140 57Q168 48 220 85Q278 19 312 60Q369 16 400 54V108H0Z"/>
 ${[64,332].map(x=>`<g transform="translate(${x} 40)" stroke="${inks[id]}"><g class="rr-stars">${party?rays:circle(0,0,4,'#ffe488')}</g></g>`).join('')}
 ${[74,200,326].map((x,i)=>`<g transform="translate(${x} ${i===1?40:64})">
 <rect x="-45" y="24" width="90" height="45" fill="#ab3639"/>
 <path stroke="#ffc453" stroke-width="12" d="M-29 30v35M-10 30v35M10 30v35M29 30v35"/>
 <path d="M-62 7Q-46 26 -16 0H16Q46 26 62 7Q55 25 41 26H-41Q-55 25 -62 7Z" fill="#155065" stroke="#ffc664" stroke-width="3"/></g>`).join('')}
 <path d="M0 2Q95 54 183 2M217 2Q302 54 400 2" stroke="#ffd884" stroke-width="2" fill="none"/>
 ${[22,61,101,140,260,299,339,378].map((x,i)=>`<g transform="translate(${x} ${i%4===0||i%4===3?13:26})"><path d="M0 0v33" stroke="#ffcf36" stroke-width="3"/><rect x="-11" y="0" width="22" height="23" rx="9" fill="#ff553b" stroke="#ffce60" stroke-width="2"/><path d="M0 4v15" stroke="#ffcb4c" stroke-width="5"/></g>`).join('')}
 </svg>`;
}
function face(color){
 return `<g stroke="#56203b" stroke-width="2.5" stroke-linejoin="round">
 <path fill="#ffd445" d="M-23 0L-35 -35L-22 -27L-18 -39L0 -21L19 -39L22 -27L35 -35L23 0Z"/>
 <path fill="${color}" d="M-30 8Q-38 -16 -21 -23L-4 -18L0 -30L5 -18L21 -23Q38 -16 30 8L37 17L21 16Q0 46 -21 16L-37 17Z"/>
 ${[-15,15].map(x=>circle(x,-6,12,'white')+circle(x,-5,7,'#251c37')).join('')}
 <path fill="#a82240" d="M-17 12Q0 48 17 12Z"/>
 <path fill="white" d="M-14 12l5 10 4-10M14 12l-5 10-4-10"/>
 <rect x="-21" y="2" width="42" height="14" rx="7" fill="#ffaf43"/>
 <path stroke="#ffdb56" fill="none" stroke-width="4" d="M-10 10Q-40 4 -31 23M10 10Q40 4 31 23"/>
 </g>`;
}
function token(q,i,on){
 if(q.pond.includes(i))return `<rect x="-39" y="-39" width="78" height="78" rx="13" fill="#057794"/>
 <path d="M-34 19q17 9 34 0t34 0" stroke="#70e8ff" fill="none" stroke-width="4"/>
 <path fill="#96cd4e" d="M-10 0l19 -12a22 16 0 1 0 2 21Z"/>${circle(8,-8,9,'#ff96b5')+circle(8,-8,4,'#ffe047')}`;
 if(i===q.goal)return `<rect x="-27" y="-12" width="54" height="35" rx="8" fill="#b72543" stroke="#692341" stroke-width="4"/><ellipse cy="-11" rx="27" ry="16" fill="#ffe190" stroke="#862b37" stroke-width="4"/><path d="M-16 23v10M16 23v10M-7 -11l-23 -18M7 -11l23 -18" stroke="#5f1d2b" stroke-linecap="round" stroke-width="6"/>`;
 if(i!==q.a&&i!==q.b)return '';
 return `<path d="M0 -31v65" stroke="#923037" stroke-width="7"/><rect x="-23" y="-24" width="46" height="48" rx="17" fill="${on?'#ffe95a':'#9c2043'}" stroke="#55213e" stroke-width="4"/>
 <text y="12" text-anchor="middle" font-size="36" font-weight="900" fill="${on?'#582343':'white'}">${i===q.a?1:2}</text>`;
}
function ribbon(path,label,color){
 const [x,y]=at(path[0]),[u,v]=at(path[1]);
 return `<polyline points="${path.map(at).join(' ')}" stroke="${color}" stroke-width="14" fill="none" stroke-linejoin="round"/>
 <g transform="translate(${(x+u)/2} ${(y+v)/2})">${circle(0,0,18,color)}
 <text y="9" fill="white" text-anchor="middle" font-size="26" font-weight="900">${label}</text></g>`;
}
export function dragon(id,q,path){
 const color=inks[id],head=path.at(-1);
 const over=(i,body)=>`<g transform="translate(${at(i)})">${body}</g>`;
 const points=path.map(at).join(' ');
 return `<svg viewBox="0 0 400 320" aria-hidden="true">
 ${Array.from({length:20},(_,i)=>over(i,`<rect x="-39" y="-39" width="78" height="78" rx="9" fill="${i%2?'#ffd698':'#ffebbe'}"/><path d="M0 -28L28 0L0 28L-28 0Z" fill="none" stroke="#e3ad78" stroke-width="2"/>`)).join('')}
 ${['#5b2641','#ff7132',color].map((c,j)=>`<polyline points="${points}" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="${39-j*8}" stroke="${c}"/>`).join('')}
 ${path.slice(0,-1).map(i=>over(i,circle(0,0,14,'#c13331')+circle(0,0,10,'#ffdf56'))).join('')}
 ${head===q.goal?ribbon(path.slice(0,path.indexOf(q.a)+1),'m','#075968')+
 ribbon(path.slice(path.indexOf(q.b)),'n','#892552'):''}
 ${[q.a,q.b,q.goal,...q.pond].map(i=>over(i,token(q,i,path.includes(i)))).join('')}
 ${over(head,face(color))}</svg>`;
}

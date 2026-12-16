// Tranh sông và thuyền nguyên tác. Không dùng ảnh trong sách.
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const paint=['#fa4775','#0fc6bc','#ff7643','#a877ed'];
export function river(port){
 return `<svg aria-hidden="true" class="rr-land" viewBox="0 0 480 560" preserveAspectRatio="xMidYMin slice">
 <defs>
 <linearGradient id="rrSky" x2="0" y2="1"><stop stop-color="#13173f"/><stop offset="1" stop-color="${paint[port]}"/></linearGradient>
 <linearGradient id="rrLake" x2="0" y2="1"><stop stop-color="#176092"/><stop offset=".5" stop-color="#052747"/><stop offset="1" stop-color="#095c74"/></linearGradient>
 <g id="rrQuay">
 <path d="M0 132Q32 23 71 77T137 66Q178 27 209 120T348 89Q423-1 480 95V150H0" fill="#293358"/>
 ${repeat(11,i=>{
  const h=22+(i*17+port*13)%39;
  return `<g transform="translate(${i*45-8} ${142-h})" stroke="#291b3c" stroke-width="2">
  <path d="M1 0H45V${h}H1Z" fill="${['#b65748','#ec9751','#8b3c53'][i%3]}"/>
  <path d="M-4 1L8-15H36L49 1Z" fill="#233052" stroke="#f89f53"/>
  ${repeat(3,j=>`<rect x="${6+12*j}" y="6" width="9" height="14" rx="2" fill="#ffde77"/>`)}
  </g>`;
 })}
 </g></defs>
 <path d="M0 0H480V148H0Z" fill="url(#rrSky)"/>
 ${repeat(29,i=>`<circle cx="${i*113%480}" cy="${i*13%90}" r="${1+i%2}" fill="#ffefc8"/>`)}
 <circle cx="340" cy="52" r="46" fill="#ffdf9144"/><circle cx="340" cy="52" r="33" fill="#fff3bc"/>
 <use href="#rrQuay"/>
 <rect y="142" width="480" height="418" fill="url(#rrLake)"/>
 <use href="#rrQuay" transform="translate(0 284) scale(1 -1)" opacity=".38"/>
 <g class="rr-water">${repeat(72,i=>`<path d="M${(83*i)%480} ${144+i*5.7}h${14+i%32}" stroke="${i%4?'#95efff':'#ffd660'}" opacity=".35" stroke-width="3" stroke-linecap="round"/>`)}</g>
 </svg>`;
}

const figure=`<g stroke="#421f3b" stroke-width="3">
 <path d="M-21 24Q-24-4 0-6Q22-5 22 24" fill="#18beb0"/>
 <circle r="20" cy="-11" fill="#ffca87"/>
 <path d="M-28-16Q-26-25 0-39Q25-26 28-16Z" fill="#ffcb5a"/>
 <path d="M-8-10v3M8-10v3M-4-3q4 6 8 0" stroke-linecap="round" fill="none"/>
 <path d="M-14 9L39 43" stroke="#ffcf72" stroke-width="6"/>
 </g>`;
export function barge(side,count,extra=0){
 const color=side?'#177fc3':'#be304d',edge=side?'#65f3ee':'#ffc16f';
 return `<svg aria-hidden="true" class="rr-barge" viewBox="0 0 440 172">
 <ellipse cx="215" cy="151" rx="186" ry="15" fill="#03152d" opacity=".6"/>
 <path d="M83 124V16H387V124 M83 58H387" stroke="#ffa950" stroke-width="5" fill="none"/>
 <path d="M83 10V124M387 10V124" stroke="#fff0a4" stroke-width="3"/>
 <g transform="translate(54 82)">${figure}</g>
 <path d="M9 96Q177 118 398 100L406 65L398 48L423 61L435 80L420 82Q417 137 362 146H80Q27 144 9 96Z" fill="${color}" stroke="#422040" stroke-width="5"/>
 <circle cx="417" cy="72" r="4" fill="#fff"/>
 <path d="M16 101Q177 126 403 104M49 130Q60 136 84 137H356Q382 133 397 118" fill="none" stroke="${edge}" stroke-width="5"/>
 ${repeat(10,i=>`<path d="M${91+i*29} 126l9-5 9 5-9 5Z" fill="${edge}"/>`)}
 ${repeat(count,i=>{
  const more=i>=count-extra;
  return `<g class="rr-light" transform="translate(${100+(i%10)*30} ${i<10?36:78})">
  <path d="M0-20V20" stroke="#ffe183" stroke-width="3"/>
  <circle r="19" opacity=".23" fill="#ffff88"/>
  <path d="${side?'M0-16L14 0L0 16L-14 0Z':'M0-15C18-15 18 15 0 15C-18 15-18-15 0-15'}" stroke="#ffe5a2" stroke-width="2" fill="${more?'#2bb8af':'#fc5b26'}"/>
  ${more?'<path d="M0-8V8M-7 0H7" stroke="#fffbd3" stroke-width="4"/>':'<ellipse rx="6" ry="11" fill="#ffdf63"/>'}
  </g>`;
 })}
 <g opacity=".46" class="rr-water">${repeat(Math.min(count,10),i=>`<path d="M${94+i*30} 154h18m-10 8h18" stroke="#ffca53" stroke-width="4"/>`)}</g>
 </svg>`;
}

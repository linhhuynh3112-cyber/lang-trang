const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const put=(x,y,k,body)=>'<g transform="translate('+x+' '+y+') scale('+k+')">'+body+'</g>';
const roof='<path d="M-24 0h48v40h-48" fill="#b33c35"/><path d="M-38 0Q-18 1 0-22Q18 1 38 0L26 8H-26Z" fill="#192e48" stroke="#ffbb63" stroke-width="3"/>'+
 many(3,i=>'<rect x="'+(i*15-20)+'" y="12" width="10" height="22" rx="5" fill="#ffd96d"/>');
const lotus='<ellipse rx="32" ry="6" fill="#3db799"/>'+many(5,i=>'<path transform="rotate('+(i*35-70)+')" d="M0 0Q-15-13 0-30Q15-13 0 0" fill="'+(i%2?'#ff798e':'#ffb5a2')+'" stroke="#ffe594"/>');
const boat='<path d="M-43-6Q0 3 43-6L28 10H-29" fill="#963749" stroke="#ffdc83" stroke-width="3"/><path d="M-6-6V-70Q25-42 19-10Z" fill="#f29749"/><path d="M-11-12V-58L-31-15Z" fill="#ffda80"/>';
const lantern='<path d="M0-35V32" stroke="#ffc46a" stroke-width="4"/><ellipse rx="19" ry="22" fill="#e8493c" stroke="#ffac4f" stroke-width="2"/><ellipse rx="9" ry="22" fill="#ffad42"/><path d="M-10-22h20M-10 22h20" stroke="#fbd588" stroke-width="5"/>';
function shore(id){
 if(id===1)return many(7,i=>'<path d="M-20 '+(355+i*12)+'q105-46 236-21t290-5v130H-20Z" fill="'+(i%2?'#d89b3b':'#729344')+'" stroke="#ffde75" stroke-width="4"/>');
 if(id===3)return many(9,i=>put(6+60*i,354+(i%3)*12,1.15,roof)+put(30+60*i,387,.55,lantern));
 return many(7,i=>put(i*78,380+(i%3)*25,.65+i%4*.13,id===0?lotus:boat));
}
export function land(id,wind,win){
 return `<svg class="lc-land" viewBox="0 0 480 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
 <defs><linearGradient id="lc-sunset" x2="0" y2="1"><stop stop-color="#100f37"/><stop offset=".42" stop-color="${['#653a74','#953756','#195289','#473569'][id]}"/><stop offset=".82" stop-color="${['#ff955e','#ffbc56','#52c5b4','#f87271'][id]}"/></linearGradient></defs>
 <path d="M0 0H480V450H0Z" fill="url(#lc-sunset)"/>
 ${many(50,i=>'<circle cx="'+(i*71%489)+'" cy="'+(i*41%270)+'" r="'+(i%3+1)*.65+'" fill="#fffbd6"/>')}
 <g class="lc-moon"><circle cx="390" cy="257" r="89" fill="#ffdc7c" opacity=".18"/><circle cx="390" cy="257" r="68" fill="#ffefae"/></g>
 <path d="M0 300L96 212L200 321L258 260L330 310L408 238L480 310V450H0" fill="#503465" opacity=".6"/>
 <path d="M0 242Q90 310 155 315T300 350L439 286L480 269V450H0" fill="#19455c"/>
 ${put(125,306,.8,roof)}${put(80,280,1.3,roof)}
 <path d="M0 345H480V450H0" fill="#0d415c"/>
 ${many(38,i=>'<path d="M'+(i*71%480)+' '+(351+i*23%98)+'h'+(10+i%6*4)+'" stroke="'+(i%3?'#47b4be':'#ffe395')+'" stroke-width="2"/>')}
 ${shore(id)}
 ${wind?'<g class="lc-gust" stroke="#fff4d2" stroke-width="4" fill="none"><path d="M480 185h-94q-32-8-4-23M465 200h-112q-21 3-8 16M470 215h-81"/></g>':''}
 ${win?'<g class="lc-lights">'+many(10,i=>put(22+i*50,55+i*91%190,.65+i%3*.17,'<g class="lc-gust">'+lantern+'</g>'))+'</g>':''}
 </svg>`;
}
export function bird(blue=false){
 return `<svg class="lc-bird ${blue?'lc-blue':'lc-gold'}" viewBox="-60 -48 125 96" aria-hidden="true">
 <g stroke="#562447" stroke-width="2" stroke-linejoin="round" fill="${blue?'#66e2ef':'#ffb23d'}">
 <path d="M-10-3L-49-38L-17-31L12-8"/>
 <path d="M-17-8L-56-18L-31 0L-56 9Q-17 5-9 12Q18 17 31-9L60-14L34-19Q28-27 8-17L18-12Q4 0-17-8"/>
 <path d="M17-13L-1-34L23-20" fill="#ec534c"/>
 <circle cx="26" cy="-16" r="2.7" fill="#201f36"/>
 <path class="lc-wing" d="M8 0Q-6-13-35-7L-24 8L-31 8L-9 24L-17 24L4 41Q-2 17 8 0"/>
 <path d="M-24 0L-7 7L-12 0L0 3" fill="none" stroke="#fff5b4" stroke-width="4"/></g></svg>`;
}

const repeat=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const reed=(x,y,s)=>'<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0Q-30-47-21-109Q0-54 0-19Q7-76 36-80Q16-60 0 0" fill="#17867a"/><path d="M0 0Q12-80 7-127" stroke="#78d39d" fill="none" stroke-width="5"/><rect x="0" y="-157" width="15" height="48" rx="7" fill="#ffc081"/></g>';
const path='M75 313 C160 298 135 130 253 194 S404 323 517 130';
export function marsh(id){
 return `<svg viewBox="0 0 600 450" aria-hidden="true">
 <defs>
 <linearGradient id="gl-night" x2="0" y2="1"><stop stop-color="${['#292068','#461549','#023156','#5a214a'][id]}"/><stop offset=".6" stop-color="#248990"/><stop offset="1" stop-color="#061f3a"/></linearGradient>
 <radialGradient id="gl-halo"><stop stop-color="#fff7a5"/><stop offset="1" stop-color="#ffce32" stop-opacity="0"/></radialGradient>
 </defs>
 <rect x="-600" width="1800" y="-600" height="850" fill="${['#292068','#461549','#023156','#5a214a'][id]}"/>
 ${repeat(90,i=>'<circle cx="'+(i*139%600)+'" cy="-'+(i*73%410)+'" r="'+(1+i%3)+'" fill="#fff1a2" opacity=".65"/>')}
 <rect width="600" height="450" fill="url(#gl-night)"/>
 ${repeat(52,i=>'<circle cx="'+(i*139%600)+'" cy="'+(i*73%199)+'" r="'+(1+i%3)+'" fill="#fff1a2" opacity=".7"/>')}
 <circle cx="114" cy="78" r="67" fill="url(#gl-halo)"/><circle cx="114" cy="78" r="38" fill="#ffedb7"/>
 <path d="M0 205L74 121L124 158L210 84L308 179L350 118L433 181L559 55L600 120V260H0" fill="#13395c"/>
 <path d="M0 230Q120 180 251 229T600 215V275H0" fill="#0b535b"/>
 <path d="M-600 244H0Q144 258 350 241T600 245H1200V1020H-600" fill="#093b5e"/>
 ${repeat(126,i=>'<path d="M'+(i*79%600)+' '+(250+i*37%488)+'h'+(16+i%27)+'" stroke="#6dc3cb" stroke-width="3" opacity=".35"/>')}
 <path d="M600 32Q464 42 445 103L493 67Q571 52 600 78" fill="#3b243c"/>
 <path d="M517 54V116" stroke="#edbf69" stroke-width="5"/>
 <g class="gl-nest"><path d="M465 121Q471 82 517 80Q563 82 569 121V161H465Z" fill="#db7434" stroke="#ffd081" stroke-width="5"/>
 <path d="M462 119Q517 93 572 119M462 140Q517 114 572 140" stroke="#ffd581" stroke-width="8" fill="none"/>
 <ellipse cx="517" cy="144" rx="20" ry="24" fill="#462048"/></g>
 ${reed(78,618,1.2)}${reed(6,650,1.75)}${reed(492,598,.9)}${reed(566,615,1.25)}${reed(8,391,1.3)}${reed(544,449,1.1)}${reed(593,435,1.6)}
 <ellipse cx="77" cy="351" rx="73" ry="16" fill="#31bc83"/>
 <g transform="translate(270 366)">
 <ellipse rx="95" ry="18" fill="#168371"/><ellipse cy="-30" rx="56" ry="39" fill="#6fca67"/>
 <ellipse cy="-15" rx="37" ry="19" fill="#e4f698"/>
 ${[-30,30].map(x=>'<g transform="translate('+x+' -58)"><circle r="21" fill="#6fca67"/><circle r="14" fill="#fff6c9"/><circle class="gl-eye" r="9" fill="#242549"/><path d="M-12 0q12 11 24 0" fill="none" stroke="#242549" stroke-width="5"/></g>').join('')}
 <path d="M-12-34Q0-22 12-34" stroke="#273253" fill="none" stroke-width="4"/></g>
 <path d="${path}" fill="none" stroke="#b0f4e7" stroke-width="4" stroke-dasharray="7 10"/>
 <path class="gl-lit" d="${path}" pathLength="100" stroke="#ffdb4e" stroke-width="9" stroke-linecap="round" fill="none" stroke-dasharray="0 101"/>
 <g class="gl-flies" transform="translate(75 313)">${repeat(3,i=>'<g transform="translate('+(i===0?0:i===1?-34:28)+' '+(i?-31:0)+') scale('+(i ? .62 : 1)+')"><circle r="54" fill="url(#gl-halo)"/><ellipse cy="-19" rx="28" ry="10" fill="#a6faff"/><circle r="18" fill="#fff975" stroke="#ffb640" stroke-width="4"/><circle cy="-13" r="12" fill="#391f47"/><circle cx="5" cy="-14" r="3" fill="#fff"/></g>')}</g></svg>`;
}
